# M-1 部署鉴权处置手册：最小权限 API Token，禁止 OAuth 部署

> 任务：[安全][M-1] wrangler 登录 OAuth scope 为账号全量权限，部署链路泄露即整号接管
> 审计来源：SECURITY-AUDIT.md（M 类 = 部署链路）
> 首次处置日期：2026-10-31

## 一、结论先说

1. `wrangler login` 的 OAuth token 是**账号全量权限**：scope 含 workers:write、workers_kv:write、
   workers_routes:write、workers_scripts:write、d1:write、pages:write、zone:read、ssl_certs:write、
   ai:write、queues:write、secrets_store:write、containers:write、cloudchamber:write、
   connectivity:admin、email_routing:write、email_sending:write、browser:write、**offline_access**。
2. 这些 scope 全部出现在 OAuth authorize URL 里，会进终端回滚缓冲、wrangler 本地日志、AI 会话记录
   （与 C-2 是同一泄露面，但后果更重）：**offline_access 换到 refresh token，一次泄露 = 长期整号接管**——
   读/换 Worker 代码埋后门、改密钥、拖 D1 库、改 DNS/证书、改邮件路由。
3. 处置基线：**生产部署与远程迁移只认最小权限 API Token（`CLOUDFLARE_API_TOKEN`）**；
   OAuth 登录只留给人类本地交互调试，永不进入脚本、CI、AI 会话。

## 二、强制措施（已在仓库内落地）

| 措施 | 落地物 |
|---|---|
| 部署 / 远程迁移前置门禁 | `scripts/check-deploy-auth.mjs`：无 `CLOUDFLARE_API_TOKEN` 直接失败，**不会**回退到 OAuth；检测到 Global API Key（`CLOUDFLARE_API_KEY` / `CLOUDFLARE_EMAIL`）直接失败 |
| 接入部署脚本 | `package.json` 的 `deploy` 与 `db:migrate` 已前置该门禁 |
| 门禁防退化 | `node scripts/check-deploy-auth.mjs --ci` 校验 package.json 未绕过门禁；CI 已接入该步骤（github 仓库） |

## 三、创建最小权限部署 Token（一次性操作，人工执行）

Dashboard → 右上角头像 → **My Profile → API Tokens → Create Token → Custom token**：

| 项 | 值 |
|---|---|
| Permissions | Account · **Workers Scripts · Edit**（部署 + `wrangler secret put`） |
| | Account · **D1 · Edit**（D1 binding + `d1 migrations apply --remote`） |
| | Account · **Workers KV Storage · Edit**（KV binding） |
| | Account · **Email Routing Addresses · Edit**（`send_email` binding 部署校验需要） |
| Account Resources | Include → 本项目账号 |
| Zone Resources | 不加（本 Worker 未用 routes / custom domains；将来需要时再单独加 Zone · Workers Routes · Edit） |
| Client IP Address Filtering | 填部署机固定出口 IP（见第六节） |
| TTL | 设置过期时间（建议 ≤ 90 天），到期轮换 |

**不要勾选**任何其它权限——尤其 pages、queues、containers、cloudchamber、connectivity、
secrets_store、ssl_certs、ai。相比 OAuth 的 19 个 scope 收窄到 4 项，且**没有 offline_access**：
API Token 不含 refresh token，泄露窗口到吊销为止，不会自动续命。

> 若部署时报某资源权限不足（如 Email Routing），按报错补对应的最小权限即可，
> 不要为此退回 OAuth 或 Global API Key。

## 四、使用方式

```powershell
# PowerShell（会话级注入；不要写进 shell profile 明文，不要进任何文件）
$env:CLOUDFLARE_API_TOKEN = "<token>"
$env:WRANGLER_LOG = "error"

npm run deploy      # 门禁通过后执行 wrangler deploy src/index.ts
npm run db:migrate  # 门禁通过后执行 wrangler d1 migrations apply teaven-email-db --remote
```

```bash
# bash / CI（CI 从 repo secret 注入）
export CLOUDFLARE_API_TOKEN="<token>"
export WRANGLER_LOG=error
npm run deploy
```

- `npm run build`（`wrangler deploy --dry-run`）不需要凭据，门禁不拦。
- `wrangler dev` 默认本地模拟（miniflare），不触碰生产资源，不在本门禁范围；
  仅当需要远端资源（`--remote`）时才用人类 OAuth，见第五节。

## 五、人类 OAuth 的定位（处置②）

- `wrangler login` 的 OAuth **仅限人类本地交互调试**（如 `wrangler dev --remote`、首次资源引导）。
- **禁止**用于：任何脚本、`npm run deploy` / `db:migrate`（门禁已强制）、CI、AI 会话。
- 用完即 `wrangler logout`；必要时在 Dashboard → My Profile → Applications 里吊销会话。
- OAuth URL（含 scope / state / PKCE）会进本地日志与终端，日志卫生按 C-2 手册执行
  （`scripts/clean-wrangler-logs.mjs` + 每日计划任务）。

## 六、Token 轮换与来源 IP 限制（处置③）

- **轮换节奏**：与 C-2 一致，≤ 90 天；在 Dashboard 上 Roll（滚动换值）或删旧建新。
- **泄露应急**：Dashboard → My Profile → API Tokens → **Delete** 立即吊销（API Token 吊销即时生效），
  然后按 C-2 手册排查日志泄露面，重建最小 Token。
- **来源 IP 限制**：编辑 Token → Client IP Address Filtering 只放行部署机出口 IP。
  CI 场景 runner IP 段共享且多变：要么固定自建 runner 出口 IP，要么不在 GitHub Actions 上
  放部署 Token（本仓库 CI 只做检查、不做部署——维持现状即可）。
- **巡检**：Token 列表的 Last used 可发现异常使用；发现非预期 IP 立即吊销。

## 七、生产部署保护（处置④）

- **关键分支保护**（GitHub 仓库 Settings → Branches → main）：
  Require a pull request before merging + required status checks（CI 门禁），禁止 force push 与删除。
- **部署审计与回滚**：Dashboard → Workers & Pages → teaven-email → **Deployments**：
  每次部署都有版本记录，出问题一键 **Rollback**；可开启 **Gradual Deployments** 按百分比灰度。
- **最小爆炸半径**：即便部署 Token 泄露，攻击面 = 本账号 Workers（脚本/密钥）+ 本项目 D1/KV，
  不含 DNS / 证书 / 邮件路由 / queues / containers 等账号级资源——这正是"最小权限"的意义。

## 八、验收清单

- [ ] 最小权限 Token 已创建（4 项权限、无 offline_access、已设 TTL 与 IP 过滤）。
- [ ] `node scripts/check-deploy-auth.mjs --ci` 通过（deploy / db:migrate 均接入门禁）。
- [ ] 无 Token 时 `npm run deploy` 被门禁拒绝（退出码 1，wrangler 未执行）。
- [ ] CI 已加入 M-1 门禁步骤且通过。
- [ ] `wrangler login` 的 OAuth 未用于任何脚本 / CI（仓库内 grep 无引用）。
- [ ] 轮换计划已登记（≤ 90 天，纳入 C-2 轮换节奏）。
