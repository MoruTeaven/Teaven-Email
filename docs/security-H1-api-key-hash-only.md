# [H-1] API Key 只存哈希，移除可逆加密

> 结论：`api_keys` 不再保存任何可还原的 API Key 副本。明文只在「创建」与「重新签发」的响应里出现一次；
> 需要再拿到可用 Key 时走 `POST /v1/api-keys/:id/rotate`，旧 Key 立即失效。
> `POST /v1/api-keys/:id/reveal` 返回 `410 Gone`。

## 一、问题（证据）

`migrations/006_api_key_encrypted.sql` 的注释写得很清楚：

> `api_key_encrypted: AES-256-GCM 加密的原始 Key（base64），允许用户在验证密码后随时重新查看/复制 API Key`

实现上（改造前）：

- `src/routes/api_keys.ts` 创建 Key 时用 `encryptApiKey(raw, JWT_SECRET)` 把**原始 Key 加密后落库**；
- `POST /v1/api-keys/:id/reveal` 校验登录密码后调用 `decryptApiKey()` 把原始 Key 回传给浏览器；
- `src/routes/setup.ts`（注册首位超管、`key-from-password` 登录）与 `src/routes/admin/users.ts`（超管建用户）
  同样写入密文；
- 加密密钥由 `JWT_SECRET` 经 PBKDF2 派生（固定盐 `teaven-email-key-enc`）。

## 二、威胁模型

这把"凭据库"变成了可逆保险箱。两条独立的入侵路径会汇合成同一个后果：

| 路径 | 拿到什么 | 后果 |
|---|---|---|
| D1 被拖库（C-1 已给出门）+ `JWT_SECRET` 泄露（同一台机器/同一份 CI secret/同一次入侵） | 全部 `api_key_encrypted` 可离线批量还原 | 冒用全平台发信、绕过配额、污染发信域名 SPF/DMARC 声誉、以平台名义定向钓鱼 |
| 仅泄露 `JWT_SECRET`（例如日志/CI 泄漏） | 配合任何一份 D1 备份即可解密 | 同上 |
| 会话被劫持（Cookie/`imp_` 令牌）+ 用户密码弱 | `reveal` 是密码验证 oracle，可被用来在线爆破 | 拿到长期 Key，脱离会话有效期 |

关键点：**发信 Key 的"可重看"收益极低（用户随时可以新建/轮换），而可逆存储的失守代价是全平台**。
因此按最小权限原则直接放弃可逆存储，而不是继续加固它。

## 三、处置（对应任务加固项）

| 加固项 | 落地 |
|---|---|
| ① 只存 SHA-256 摘要，仅创建时展示一次 | `createApiKey()` 不再写 `api_key_encrypted`；`GET /v1/api-keys` 只回前缀；创建响应里的明文是唯一一次 |
| ② 确需重看则强制重新签发，旧 Key 立即失效 | 新增 `POST /v1/api-keys/:id/rotate`：只更新 `api_key_hash`/`api_key_prefix`，认证每请求按 hash 查 D1（无 KV/isolate 缓存），旧 Key 当场失效 |
| ③ 若保留可逆方案：密钥分离、按用户派生、二次验证 + 审计 | 可逆方案**只保留给 Provider 凭据**（SMTP 密码必须能取回才能连上游，无替代）。API Key 路径上的 `JWT_SECRET` 依赖已全部删除。重新签发强制输入登录密码（二次确认），按用户 5 次失败限流（KV，15 分钟窗口），并写结构化审计日志（`event: api_key.audit`，不含任何密钥材料） |
| ④ IV/nonce、GCM tag、constant-time | 可逆加密仍用 12 字节随机 IV（每次加密新生成，无复用）、GCM tag 由 WebCrypto 校验（解密失败抛错）。API Key 认证是"按 SHA-256 等值查索引"，不做字符串比较，无比较时序面。旧 SHA-256 密码兼容路径的 `===` 已改为累计异或常量时间比较 |

## 四、数据库变更（migration 013 + 014）

`migrations/013_api_key_hash_only.sql`（关键处置，单独成文件）：

1. `UPDATE api_keys SET api_key_encrypted = NULL` —— 清空存量密文，**故意不回填**
   （明文从来不需要长期保存；需要时让用户重新签发）。

`migrations/014_api_key_hash_only_guards.sql`（数据库级不变量）：

2. 两个触发器把"只存哈希"变成硬约束：
   `trg_api_keys_hash_only_insert` / `trg_api_keys_hash_only_update`，
   任何写回非 NULL 密文的路径都会 `RAISE(ABORT)`。
3. 列本身保留（D1/SQLite 删列代价高且无收益），语义变为"恒为 NULL"。

> 拆成两个文件是有意的：触发器若在个别 D1 版本上不被接受，不会连带阻塞"删除可逆密文"
> 这一步。两个文件都可重复执行（`UPDATE ... WHERE IS NOT NULL` + `CREATE TRIGGER IF NOT EXISTS`）。

首次部署走 `ensureTables()` 的路径也建了同样的触发器，避免绕过 migrations 时少一层守护。

## 五、API 变更

| 端点 | 变更 |
|---|---|
| `GET /v1/api-keys` | 响应移除 `encrypted` 字段（已无意义）；仍只回 `prefix` |
| `POST /v1/api-keys` | 不变；`message` 改为"仅显示一次，丢失请重新签发" |
| `POST /v1/api-keys/:id/reveal` | **已移除**，返回 `410 Gone` + 迁移指引 |
| `POST /v1/api-keys/:id/rotate` | **新增**：`{ password }` → `{ api_key, prefix }`（明文仅此一次）。`auto_created=1` 的登录会话 Key 不可重新签发（会让当前会话立刻掉线） |
| `DELETE` / `PUT /:id/toggle` | 不变，补写审计日志 |

前端（`src/dashboard_html.ts`）把列表里的「复制」换成「重新签发」：弹窗明确提示"当前 Key 立即失效"，
验证密码后展示新 Key（一次性、可一键复制），并刷新列表。

## 六、验收（可执行）

```bash
node validate-h1-api-key-hash-only.mjs   # 迁移清空 + 触发器拦截 + 源码不变量
node scripts/check-secret-hygiene.mjs    # C-2 门禁
npm run typecheck                        # tsc --noEmit
```

`validate-h1-api-key-hash-only.mjs` 用 `node:sqlite` 在内存库里复现真实迁移序列，断言：

- 006 写入的密文在 013 之后全部为 NULL；
- `INSERT` 带非 NULL 密文被触发器拒绝；
- `UPDATE` 把密文改回非 NULL 被触发器拒绝；
- 源码里 `api_keys` / `setup` / `admin/users` 不再出现 `encryptApiKey`；
- 源码里没有 `/:id/reveal` 的"解密并返回"实现，且存在 `/:id/rotate`。

## 七、上线顺序（重要）

**先 `wrangler deploy`，后 `wrangler d1 migrations apply`。**

- 先部署：新代码不再写 `api_key_encrypted`，旧密文暂时留在库里（无人读取）。
- 后迁移：清空存量密文并启用触发器。
- 反过来做（先迁移后部署）：旧代码在窗口期仍会写密文，被触发器拒绝 → 创建 Key 接口 500。

回滚：代码可回滚，但 013 清空的密文**不可恢复**（这是有意的：这些明文本来就不该长期存在）。
回滚后需要重看 Key 的用户重新创建 Key 即可。

## 八、剩余风险

- 审计目前落在 Workers observability 日志里，没有独立的 `audit_log` 表；
  需要"按用户查历史签发记录"时再补表（数据量小，可随时加）。
- 存量 Key 已经分发到用户侧，无法枚举/强制轮换；`last_used_at` 可用于识别长期未用的 Key，
  如需强制治理可加"超过 N 天未使用提醒轮换"策略。
- Provider 凭据仍是可逆加密（业务必需）。它的加固方向是"按用户/用途派生 + KMS 托管密钥"，
  与本次 API Key 改造无关，见 `docs/security-C2-secret-rotation.md`。
