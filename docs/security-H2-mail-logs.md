# H-2：`mail_logs.request_params` 脱敏与保留期

审计条目：[安全][H-2] mail_logs 原样保存 request_params，邮件正文/收件人/可能含验证码明文长期落库。

## 问题

`migrations/011_add_request_params.sql` 只做了 `ALTER TABLE mail_logs ADD COLUMN request_params TEXT;`，
而写入侧把整个请求体原样 `JSON.stringify` 进这一列：

| 端点 | 改造前写入的 request_params |
| --- | --- |
| `POST /v1/mail/send-template` | `{template, to, category, version, variables}` —— **variables 的值可能是验证码原文 / PII** |
| `POST /v1/mail/send` | `{to, subject, category, html:'***', text:'***'}` —— 收件人与主题重复落库 |

叠加 cron 每分钟一次、没有任何清理任务，等于把「收件人列表 + 正文/验证码」长期堆在一张表里：
单点泄露即批量内容泄露；再与 `admin/analytics`、`/v1/admin/logs` 这类读取端叠加，很容易变成
「统计/详情接口吐出原始请求体」的越权读取面；无 TTL 也不符合最小留存原则（GDPR / 个保法口径）。

## 处置

### ① 写入侧白名单（`src/routes/mail.ts`）

- `send-template`：只落 `{template, category, version, variable_keys}`。变量**值**一律不入库，
  只记键名，且键名截断（最多 50 个 × 64 字符）防止超长键撑大日志表。
- `send`：只落 `{category, has_html, has_text}`。`to` / `subject` 已有独立列，不再重复落库。
- `templates.ts`（测试发信）、`verification.ts`、`admin/providers.ts`（测试邮件）本就写 `request_params: null`，保持不变。

### ② 存量清洗（`migrations/012_mail_log_params_redact.sql`）

```sql
UPDATE mail_logs SET request_params = NULL WHERE request_params IS NOT NULL;
```

存量行无法按字段可靠区分敏感与否（VERIFY 变量与普通变量长得一样），因此直接清空；
该字段只是排障辅助，模板/分类/收件人/主题都能由列与 JOIN 还原。

**应用方式**：`npm run db:migrate`（D1 migrations，不直接操作生产库）。

### ③ 保留期（`src/db.ts` + `src/index.ts`）

- `db.cleanupOldMailLogs(retentionDays)`：**先删 `mail_queue` 子行**（`mail_log_id` 外键指向 `mail_logs`），
  再删超期的 `mail_logs` 主行，顺序不能反。
- `scheduled` 里用 `new Date().getUTCMinutes() === 0` 门控为**每小时整点**执行一次，
  避免 cron 每分钟对同一批已删空区间重复写 DELETE。
- 保留期常量 `MAIL_LOG_RETENTION_DAYS = 30`，集中在 `src/index.ts`；
  需要按分类/租户差异化时改从 `system_settings` 读（ponytail 注释已注明升级路径）。

### ④ 读取端（租户隔离 + 不吐原始参数）

- 用户侧 `db.getMailLogs(userId, ...)` 始终 `WHERE user_id = ?`，`/v1/mail/logs/:id` 只在本人最近 200 条里查找。
- `/v1/mail/logs`、`/v1/mail/logs/:id` 通过 `toPublicMailLog()` 投影，**不回传 `request_params`**。
- 管理端 `/v1/admin/logs`、`/v1/admin/logs/:id` 不再 `SELECT ml.*`，改为显式列列且不投影 `request_params`；
  管理后台详情弹窗也移除了「传入参数」原始 JSON 区块。

### ⑤ Cloudflare 可观测性（处置④的评估结论）

`wrangler.jsonc` 目前只有 `"observability": { "enabled": true }`。
Workers 配置里可用的旋钮只有 `head_sampling_rate` 与 `logs.{enabled, head_sampling_rate, invocation_logs}`，
**没有按字段剥离请求内容的能力**；同时 Workers 也不会自动把请求体写进日志。
真正把收件人等敏感值送进 Workers Logs 的是代码里的 `console.warn`（例如 `mail.ts` 打印 `to`），
属于 E-8 的处置范围，本任务不改。结论：此处保持 `enabled: true`（可观测性有价值），
敏感字段剥离交给 E-8 的日志收敛。

## 自检

```bash
node validate-h2-mail-logs.mjs   # 需要 Node 22+（用内置 node:sqlite，不连真实库）
```

覆盖：迁移 012 清空存量、保留期 DELETE 先子后主且 `datetime('now', ?)` 绑定参数确实生效、
写入侧白名单不回退、cron 整点门控存在、`getMailLogs` 仍带 `user_id` 过滤。

## 已知遗留

1. `migrations/012` 需要在生产库执行 `npm run db:migrate` 才会清洗存量明文。
2. `mail_queue.html` / `text_content` 是正文明文，只随其 `mail_logs` 超过 30 天一并清理；
   30 天内属排障所需，要更短需先评估重发能力。
3. `to_email` / `subject` 是业务必需列，30 天窗口内仍可读；要缩短改 `MAIL_LOG_RETENTION_DAYS` 一处。
4. `console.warn` 打印收件人（E-8）与 `provider_response` 原样回显（E-4）不在本任务范围。
