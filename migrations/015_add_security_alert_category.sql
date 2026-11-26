-- Migration 015: 新增分类「安全警报」(SECURITY_ALERT)
--
-- 用途：账号锁定、异常登录、风险提醒一类安全通知。
--
-- templates.category 上有 CHECK(category IN (...)) 约束，SQLite 无法直接修改约束，
-- 必须重建表：新表约束纳入 SECURITY_ALERT，再把存量数据原样搬过来。
-- 新部署由 src/routes/setup.ts 的 CREATE TABLE 直接带上新约束，本迁移只服务于存量库。
--
-- 注意：accounts.categories / mail_logs.category / mail_queue.category 均为普通 TEXT，
-- 无 CHECK 约束，无需迁移；新建/编辑账号的分类白名单在 admin/providers.ts 中校验。

-- 1. 建新表（唯一变化：CHECK 增加 SECURITY_ALERT）
CREATE TABLE IF NOT EXISTS templates_new (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id),
    template_code TEXT NOT NULL,
    name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'SYSTEM' CHECK(category IN ('VERIFY', 'NOTIFY', 'MARKETING', 'SYSTEM', 'SECURITY_ALERT')),
    version INTEGER NOT NULL DEFAULT 1,
    subject TEXT NOT NULL,
    html TEXT NOT NULL,
    text_content TEXT,
    variables TEXT DEFAULT '[]',
    enabled INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- 2. 搬运存量数据（列逐一对应，不改任何值）
INSERT INTO templates_new (id, user_id, template_code, name, category, version, subject, html, text_content, variables, enabled, created_at, updated_at)
    SELECT id, user_id, template_code, name, category, version, subject, html, text_content, variables, enabled, created_at, updated_at
    FROM templates;

-- 3. 替换旧表（DROP 会连带删除旧表上的索引，下面重建）
DROP TABLE templates;
ALTER TABLE templates_new RENAME TO templates;

-- 4. 重建索引
CREATE INDEX IF NOT EXISTS idx_templates_user_id ON templates(user_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_templates_code_version ON templates(user_id, template_code, version);
