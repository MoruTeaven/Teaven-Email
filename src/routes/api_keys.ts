// Teaven Email - API Key 管理路由
//
// [H-1] API Key 只存 SHA-256 摘要（api_keys.api_key_hash），服务端不保存任何可还原的明文/密文：
//   - 明文只在「创建」和「重新签发」的响应里出现一次，前端提示立即保存；
//   - 需要再拿到一个可用的 Key 时走 POST /:id/rotate（重新签发），旧 Key 当场失效；
//   - 006 引入的 api_key_encrypted 已废弃（migration 013 清空存量密文 + 触发器守护恒为 NULL）。
// 设计说明见 docs/security-H1-api-key-hash-only.md。
import { Hono } from 'hono';
import { authMiddleware, getAuth, generateApiKey, hashPassword, verifyPassword } from '../auth';
import { getDB } from '../db';
import { uuidv7 } from '../uuid';
import { convertDBTimestamp } from '../utils';
import type { Permission } from '../types';

const apiKeyRouter = new Hono<{ Bindings: Env }>();

// 重新签发要求二次输入登录密码；限流避免被盗 Cookie 会话把它当成密码爆破 oracle。
// 只按 userId 计数（不按 IP）：攻击者换 IP 也无法绕过，正常用户 5 次足够。
const ROTATE_MAX_FAILURES = 5;
const ROTATE_WINDOW_SECONDS = 15 * 60;

function rotateGuardKey(userId: string): string {
  return `apikey-rotate:${userId}`;
}

async function isRotateRateLimited(kv: KVNamespace, userId: string): Promise<boolean> {
  try {
    const value = await kv.get(rotateGuardKey(userId));
    return (value ? parseInt(value, 10) : 0) >= ROTATE_MAX_FAILURES;
  } catch {
    return false; // KV 故障不阻塞业务（与登录限流同策略）
  }
}

async function recordRotateFailure(kv: KVNamespace, userId: string): Promise<void> {
  try {
    const key = rotateGuardKey(userId);
    const value = await kv.get(key);
    const count = (value ? parseInt(value, 10) : 0) + 1;
    await kv.put(key, String(count), { expirationTtl: ROTATE_WINDOW_SECONDS });
  } catch {}
}

async function clearRotateFailures(kv: KVNamespace, userId: string): Promise<void> {
  try { await kv.delete(rotateGuardKey(userId)); } catch {}
}

/**
 * 密钥生命周期审计：只记录"谁在什么时候对哪个 Key 做了什么"，不记录任何密钥材料。
 * Cloudflare Workers 的 observability 已开启（wrangler.jsonc），日志即审计留痕。
 */
function auditKeyEvent(action: string, userId: string, keyId: string, ip: string | undefined): void {
  console.log(JSON.stringify({
    event: 'api_key.audit',
    action,
    key_id: keyId,
    user_id: userId,
    ip: ip || null,
    at: new Date().toISOString(),
  }));
}

// GET /v1/api-keys - 获取 API Key 列表
apiKeyRouter.get('/', authMiddleware(), async (c) => {
  const auth = getAuth(c);
  const db = getDB(c.env.DB);

  // 懒清理：删除已过期的自动创建 key
  await db.cleanupExpiredKeys();

  const keys = await db.getApiKeysByUser(auth.userId);

  // 脱敏处理 - 只返回前缀，永远不回传明文/密文
  const safeKeys = keys.map(k => ({
    id: k.id,
    name: k.name,
    prefix: k.api_key_prefix,
    permissions: typeof k.permissions === 'string' ? JSON.parse(k.permissions) : k.permissions,
    enabled: k.enabled,
    last_used_at: convertDBTimestamp(k.last_used_at),
    created_at: convertDBTimestamp(k.created_at),
  }));

  return c.json({ success: true, data: safeKeys });
});

// POST /v1/api-keys - 创建 API Key（明文仅本次响应可见）
apiKeyRouter.post('/', authMiddleware(), async (c) => {
  const auth = getAuth(c);
  const db = getDB(c.env.DB);

  let body: {
    name: string;
    permissions?: Permission[];
  };
  try {
    body = await c.req.json();
  } catch {
    return c.json({ success: false, error: 'Invalid JSON body' }, 400);
  }

  if (!body.name) {
    return c.json({ success: false, error: 'name is required' }, 400);
  }

  // 验证权限
  const validPermissions: Permission[] = ['SEND_MAIL', 'MANAGE_TEMPLATE', 'READ_LOG', 'MANAGE_PROVIDER', 'VERIFY_CODE'];
  const permissions: Permission[] = body.permissions && body.permissions.length > 0 ? body.permissions : ['SEND_MAIL'];
  for (const p of permissions) {
    if (!validPermissions.includes(p)) {
      return c.json({ success: false, error: `Invalid permission: ${p}` }, 400);
    }
  }

  if (!auth.impersonated && !permissions.every(p => auth.permissions.includes(p))) {
    return c.json({
      success: false,
      error: 'Cannot create an API key with permissions not held by the current key',
    }, 403);
  }

  const { raw, hash, prefix } = await generateApiKey();

  const apiKey = {
    id: uuidv7(),
    user_id: auth.userId,
    name: body.name,
    api_key_hash: hash,
    api_key_prefix: prefix,
    permissions,
    enabled: 1,
    auto_created: 0,
    expires_at: null,
    last_used_at: null,
  };

  await db.createApiKey(apiKey);
  auditKeyEvent('create', auth.userId, apiKey.id, c.req.header('CF-Connecting-IP'));

  // 返回完整 key（仅创建时可见一次，服务端不留可还原副本）
  return c.json({
    success: true,
    data: {
      id: apiKey.id,
      name: apiKey.name,
      api_key: raw,
      prefix,
      permissions,
      message: 'This is the only time the full key is shown. Store it now — it cannot be retrieved later. If lost, rotate it.',
    },
  }, 201);
});

// DELETE /v1/api-keys/:id - 删除 API Key
apiKeyRouter.delete('/:id', authMiddleware(), async (c) => {
  const auth = getAuth(c);
  const db = getDB(c.env.DB);

  const id = c.req.param('id')!;
  await db.deleteApiKey(id, auth.userId);
  auditKeyEvent('delete', auth.userId, id, c.req.header('CF-Connecting-IP'));

  return c.json({ success: true, message: 'API key deleted' });
});

// PUT /v1/api-keys/:id/toggle - 启用/禁用 API Key
apiKeyRouter.put('/:id/toggle', authMiddleware(), async (c) => {
  const auth = getAuth(c);
  const db = getDB(c.env.DB);

  const id = c.req.param('id')!;
  let body: { enabled: boolean };
  try {
    body = await c.req.json();
  } catch {
    return c.json({ success: false, error: 'Invalid JSON body' }, 400);
  }

  await db.toggleApiKey(id, auth.userId, body.enabled ? 1 : 0);
  auditKeyEvent(body.enabled ? 'enable' : 'disable', auth.userId, id, c.req.header('CF-Connecting-IP'));

  return c.json({ success: true, message: `API key ${body.enabled ? 'enabled' : 'disabled'}` });
});

// POST /v1/api-keys/:id/rotate - 重新签发：验证密码后作废旧 Key 并返回新 Key（仅一次）
apiKeyRouter.post('/:id/rotate', authMiddleware(), async (c) => {
  const auth = getAuth(c);
  const db = getDB(c.env.DB);
  const id = c.req.param('id') || '';

  let body: { password: string };
  try {
    body = await c.req.json();
  } catch {
    return c.json({ success: false, error: 'Invalid JSON body' }, 400);
  }

  if (!body.password) {
    return c.json({ success: false, error: 'password is required' }, 400);
  }
  if (!id) {
    return c.json({ success: false, error: 'Invalid API key ID' }, 400);
  }

  const apiKeyRecord = await db.getApiKeyById(id);
  if (!apiKeyRecord || apiKeyRecord.user_id !== (auth.userId || '')) {
    return c.json({ success: false, error: 'API key not found' }, 404);
  }

  // 登录会话 Key（auto_created=1）由 HttpOnly Cookie 承载，重新签发会让当前会话立刻掉线，
  // 且它本身就在有效期内、无需重看，直接拒绝。
  if (apiKeyRecord.auto_created === 1) {
    return c.json({ success: false, error: 'Login session keys cannot be rotated' }, 400);
  }

  if (await isRotateRateLimited(c.env.KV, auth.userId)) {
    return c.json({ success: false, error: 'Too many failed attempts. Please try again later.' }, 429);
  }

  // 二次验证：密码是重新签发前的强制确认（任务 H-1 加固项③）
  const user = await db.getUserById(auth.userId);
  if (!user) {
    return c.json({ success: false, error: 'User not found' }, 404);
  }

  const passwordResult = await verifyPassword(body.password, user.password_hash);
  if (!passwordResult.valid) {
    await recordRotateFailure(c.env.KV, auth.userId);
    auditKeyEvent('rotate_failed', auth.userId, id, c.req.header('CF-Connecting-IP'));
    return c.json({ success: false, error: 'Invalid password' }, 401);
  }
  await clearRotateFailures(c.env.KV, auth.userId);
  if (passwordResult.needsRehash) {
    await db.updateUserPasswordHash(user.id, await hashPassword(body.password));
  }

  const { raw, hash, prefix } = await generateApiKey();
  await db.rotateApiKey(id, auth.userId, hash, prefix);
  auditKeyEvent('rotate', auth.userId, id, c.req.header('CF-Connecting-IP'));

  // 旧 Key 已随 api_key_hash 更新而失效（认证每请求查库，无缓存）；新明文仅本响应可见一次
  return c.json({
    success: true,
    data: {
      id,
      api_key: raw,
      prefix,
      message: 'The previous key is now invalid. This is the only time the new key is shown — store it now.',
    },
  });
});

// POST /v1/api-keys/:id/reveal - 已移除
//
// [H-1] 旧行为：用 JWT_SECRET 派生的 AES 密钥解密 api_key_encrypted，把原始 Key 回传前端。
// 这等于把 D1 变成"凭据保险箱"：拖库 + 一次密钥泄露即可批量还原全平台发信 Key。
// 现在服务端不再保存可还原副本，重看诉求改由 /rotate（重新签发 + 旧 Key 立即失效）满足。
// 保留 410 让仍在调旧接口的客户端拿到明确指引，而不是 404 猜谜。
apiKeyRouter.post('/:id/reveal', authMiddleware(), (c) => c.json({
  success: false,
  error: 'API key reveal has been removed: the server no longer stores a recoverable copy of your key. ' +
    'Use POST /v1/api-keys/:id/rotate to issue a new key (the old one is invalidated immediately).',
}, 410));

export default apiKeyRouter;
