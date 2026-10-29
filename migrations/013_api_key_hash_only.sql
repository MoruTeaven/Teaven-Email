-- Migration 013: [H-1] 清空 API Key 的可逆密文
--
-- 背景：006 引入 api_key_encrypted 保存 AES-256-GCM 密文，目的是"验证密码后可随时重看"。
-- 这把 api_keys 变成了可逆保险箱：D1 拖库 + JWT_SECRET 泄露（两者往往来自同一次入侵）
-- 即可批量还原平台上全部发信 API Key → 冒用发信、绕过配额、污染发信域名 SPF/DMARC 声誉。
--
-- 本迁移只做一件事：清空存量密文。故意不回填——明文从来不需要长期保存，
-- 需要时由用户重新签发（POST /v1/api-keys/:id/rotate，旧 Key 立即失效）。
--
-- 数据库级不变量（触发器）单独放在 014，避免触发器在个别 D1 版本上不被接受时
-- 连带阻塞这一步"删除可逆密文"的关键处置。
-- 说明文档：docs/security-H1-api-key-hash-only.md

UPDATE api_keys SET api_key_encrypted = NULL WHERE api_key_encrypted IS NOT NULL;
