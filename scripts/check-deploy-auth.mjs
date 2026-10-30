#!/usr/bin/env node
// Teaven Email - 部署鉴权门禁（安全任务 M-1）
//
// 背景：`wrangler deploy` / `wrangler d1 migrations apply --remote` 在没有
// CLOUDFLARE_API_TOKEN 时会静默回退到本机 `wrangler login` 的 OAuth 凭据。
// 该 OAuth token 的 scope 是账号全量权限（workers_scripts:write、d1:write、
// workers_kv:write、workers_routes:write、zone:read、ssl_certs:write、
// secrets_store:write、queues:write、containers:write、cloudchamber:write、
// connectivity:admin、email_routing:write、email_sending:write、browser:write、
// offline_access …），且 offline_access 会签发 refresh token：部署链路（终端记录、
// wrangler 日志、AI 会话）一旦泄露该凭据，等同整号接管——读/换 Worker 代码埋后门、
// 改密钥、拖 D1 库、改 DNS/证书、改邮件路由。见 docs/security-M1-deploy-auth.md。
//
// 本门禁在 wrangler 触碰生产资源之前强制：
//   1. 必须显式设置 CLOUDFLARE_API_TOKEN —— 最小权限 API Token
//      （Workers Scripts:Edit + 本 Worker 所需 D1/KV/Email Routing 权限，无 offline_access）；
//   2. 必须未设置 CLOUDFLARE_API_KEY / CLOUDFLARE_EMAIL —— Global API Key 拥有账号
//      全量权限且永不轮换，任何场景都不得使用（wrangler 检测到会改用 Global Key 认证）；
//   3. 建议 WRANGLER_LOG=error —— 更低级别的日志会把绑定清单与 OAuth URL 写进本地日志（C-2）。
//
// 用法：
//   node scripts/check-deploy-auth.mjs        # 部署前置检查（package.json 的 deploy / db:migrate 已接入）
//   node scripts/check-deploy-auth.mjs --ci   # CI 模式：校验 package.json 的部署脚本仍引用本门禁（防退化）
//
// 退出码：0 = 通过；1 = 不通过（wrangler 不应继续执行）。

import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const GATE = 'node scripts/check-deploy-auth.mjs && ';
const GATED_SCRIPTS = ['deploy', 'db:migrate'];

function printAll(lines) {
  for (const line of lines) console.error(line);
}

// --ci：门禁防退化。任何人把 package.json 里的门禁前缀删掉，CI 直接红。
if (process.argv.includes('--ci')) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const bypassed = GATED_SCRIPTS.filter(
    (key) => typeof pkg.scripts?.[key] !== 'string' || !pkg.scripts[key].startsWith(GATE),
  );
  if (bypassed.length > 0) {
    printAll([
      '[fail] package.json 的以下脚本绕过了部署鉴权门禁（M-1）：' + bypassed.join('、'),
      ...bypassed.map((key) => '       ' + key + ' 必须以 "' + GATE + '" 开头'),
      '       规则见 docs/security-M1-deploy-auth.md。',
    ]);
    process.exit(1);
  }
  console.log('[ok] M-1 部署鉴权门禁已接入 ' + GATED_SCRIPTS.join(' / ') + '，未发现绕过。');
  process.exit(0);
}

// —— 部署前置检查 ——
const problems = [];
const warnings = [];

const token = process.env.CLOUDFLARE_API_TOKEN;
if (!token || !token.trim()) {
  problems.push(
    '[fail] 未设置 CLOUDFLARE_API_TOKEN。此时 wrangler 会回退到本机 `wrangler login` 的 OAuth 凭据（账号全量 scope + offline_access），M-1 明令禁止。',
    '       请创建最小权限 API Token（步骤见 docs/security-M1-deploy-auth.md），然后在当前会话注入：',
    '         PowerShell: $env:CLOUDFLARE_API_TOKEN = <token>',
    '         bash/CI:    export CLOUDFLARE_API_TOKEN=<token>',
  );
}

if (process.env.CLOUDFLARE_API_KEY || process.env.CLOUDFLARE_EMAIL) {
  problems.push(
    '[fail] 检测到 CLOUDFLARE_API_KEY / CLOUDFLARE_EMAIL（Global API Key 认证）。',
    '       Global API Key = 账号全量权限且永不轮换，任何场景都禁止使用；请移除这两个变量，改用最小权限 CLOUDFLARE_API_TOKEN。',
  );
}

const logLevel = process.env.WRANGLER_LOG;
if (logLevel && logLevel.trim().toLowerCase() !== 'error') {
  warnings.push(
    '[warn] WRANGLER_LOG=' + logLevel + '：建议 WRANGLER_LOG=error，避免绑定清单 / OAuth URL 写进本地日志（C-2）。',
  );
}

printAll(warnings);
if (problems.length > 0) {
  printAll(problems);
  process.exit(1);
}

console.log('[ok] M-1 部署鉴权门禁通过：使用最小权限 CLOUDFLARE_API_TOKEN，未检测到 Global API Key / OAuth 回退条件。');
