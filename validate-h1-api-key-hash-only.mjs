// [H-1] 自检：API Key 只存哈希（migration 013 清空密文 + 014 触发器守护）+ 源码不再走可逆加密
// 运行：node validate-h1-api-key-hash-only.mjs   （Node 22+，用内置 node:sqlite，不连真实数据库）
// 覆盖：①013 清空 006 写入的存量密文、014 启用触发器；②触发器拒绝 INSERT/UPDATE 写回非 NULL 密文
//       （只存哈希的写入不受影响）；③创建路径（api_keys / setup / admin users / db）不再出现 encryptApiKey；
//       ④reveal 不再是"解密并回传"，且 rotate 端点存在；⑤前端不再调用 reveal、改用 rotate。
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert';

const root = dirname(fileURLToPath(import.meta.url));
const mig = (f) => readFileSync(join(root, 'migrations', f), 'utf8');
const src = (p) => readFileSync(join(root, 'src', p), 'utf8');

const db = new DatabaseSync(':memory:');
db.exec(mig('001_init.sql'));
db.exec(mig('005_auto_key_expiry.sql'));
db.exec(mig('006_api_key_encrypted.sql'));

db.prepare("INSERT INTO users (id, name, email, password_hash) VALUES ('u1','t','t@x.com','h')").run();
// 模拟 006 时期落库的存量密文
db.prepare(
  "INSERT INTO api_keys (id, user_id, name, api_key_hash, api_key_prefix, api_key_encrypted) " +
  "VALUES ('k1','u1','legacy','hash1','sk_legacy','AES256GCM-CIPHERTEXT')"
).run();

// ① 迁移 013：存量密文必须被清空（且不回填）；014：启用触发器守护
db.exec(mig('013_api_key_hash_only.sql'));
db.exec(mig('014_api_key_hash_only_guards.sql'));
assert.equal(
  db.prepare('SELECT api_key_encrypted FROM api_keys WHERE id = ?').get('k1').api_key_encrypted,
  null,
  '存量 api_key_encrypted 未被清空',
);

// ② 触发器：INSERT 写回密文必须被拒
assert.throws(
  () => db.prepare(
    "INSERT INTO api_keys (id, user_id, name, api_key_hash, api_key_prefix, api_key_encrypted) " +
    "VALUES ('k2','u1','new','hash2','sk_new','CIPHER')"
  ).run(),
  /H-1 violation/,
  '触发器未拦截 INSERT 写入可逆密文',
);

// 只存哈希的插入（新代码路径）必须成功
db.prepare(
  "INSERT INTO api_keys (id, user_id, name, api_key_hash, api_key_prefix) VALUES ('k3','u1','ok','hash3','sk_ok')"
).run();
assert.equal(db.prepare('SELECT COUNT(*) c FROM api_keys').get().c, 2, '只存哈希的插入被触发器误拦');

// ② 触发器：UPDATE 写回密文必须被拒
assert.throws(
  () => db.prepare("UPDATE api_keys SET api_key_encrypted = 'CIPHER' WHERE id = 'k3'").run(),
  /H-1 violation/,
  '触发器未拦截 UPDATE 写回可逆密文',
);

// 轮换路径（更新 hash/prefix + 顺带把密文置 NULL）必须成功
db.prepare(
  "UPDATE api_keys SET api_key_hash = 'hash4', api_key_prefix = 'sk_ro', api_key_encrypted = NULL WHERE id = 'k3'"
).run();
assert.equal(
  db.prepare('SELECT api_key_hash FROM api_keys WHERE id = ?').get('k3').api_key_hash,
  'hash4',
  '重新签发（hash/prefix 更新）失败',
);

// ③ 创建路径不得再加密落库
const createPaths = {
  'routes/api_keys.ts': src('routes/api_keys.ts'),
  'routes/setup.ts': src('routes/setup.ts'),
  'routes/admin/users.ts': src('routes/admin/users.ts'),
  'db.ts': src('db.ts'),
};
for (const [name, text] of Object.entries(createPaths)) {
  assert.ok(!text.includes('encryptApiKey'), `${name} 仍在调用 encryptApiKey（API Key 只允许存哈希）`);
}
assert.ok(
  !src('db.ts').includes('api_key_encrypted, permissions'),
  'db.createApiKey 的 INSERT 仍在写 api_key_encrypted 列',
);

// ④ 路由层：不再解密回传，改由重新签发满足"重看"诉求
const routesSrc = src('routes/api_keys.ts');
assert.ok(!routesSrc.includes('decryptApiKey'), 'routes/api_keys.ts 仍在解密 API Key');
assert.ok(routesSrc.includes("'/:id/rotate'"), '缺少 POST /:id/rotate 重新签发端点');
assert.ok(routesSrc.includes('410'), 'reveal 应返回 410 引导，而不是静默 404');
assert.ok(
  !/api_key_encrypted:\s*await/.test(routesSrc),
  'routes/api_keys.ts 仍在写入加密后的原始 Key',
);

// ⑤ 前端：复制/重看入口改为重新签发
const dashSrc = src('dashboard_html.ts');
assert.ok(!dashSrc.includes("'/reveal'"), 'dashboard_html.ts 仍在调用 reveal 接口');
assert.ok(dashSrc.includes("'/rotate'"), 'dashboard_html.ts 缺少重新签发调用');
assert.ok(!dashSrc.includes('showRevealApiKeyModal'), 'dashboard_html.ts 仍保留旧的 reveal 弹窗');

// ⑥ 加密函数用途收窄为 Provider 凭据
const authSrc = src('auth.ts');
assert.ok(
  authSrc.includes('禁止用于 API Key'),
  'auth.ts 的 encryptApiKey 缺少"仅限 Provider 凭据"的用途约束说明',
);

console.log('[ok] H-1 自检通过：');
console.log('  · migration 013 清空存量密文、014 触发器拒绝任何非 NULL 密文写入');
console.log('  · 创建路径（api_keys / setup / admin users / db）不再加密落库');
console.log('  · reveal 已移除（410），重新签发 /rotate 就位；前端不再调用 reveal');
