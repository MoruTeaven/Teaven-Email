-- Migration 013: [H-1] API Key 只存哈希，移除可逆密文
--
-- 背景：006 引入 api_key_encrypted 保存 AES-256-GCM 密文，目的是"验证密码后可随时重看"。
-- 这把 api_keys 变成了可逆保险箱：D1 拖库 + JWT_SECRET 泄露（两者往往来自同一次入侵）
-- 即可批量还原平台上全部发信 API Key → 冒用发信、绕过配额、污染发信域名 SPF/DMARC 声誉。
--
-- 处置：
--   1) 清空存量密文。故意不回填——明文从来不需要长期保存，需要时由用户重新签发。
--   2) 用触发器把"只存哈希"变成数据库级不变量：任何写回非 NULL 密文的路径立刻失败，
--      防止以后某次改动悄悄复活可逆存储。
--   3) 列本身保留（D1/SQLite 删列代价高且无收益），语义变为"恒为 NULL"。
-- 说明文档：docs/security-H1-api-key-hash-only.md

UPDATE api_keys SET api_key_encrypted = NULL WHERE api_key_encrypted IS NOT NULL;

CREATE TRIGGER IF NOT EXISTS trg_api_keys_hash_only_insert
BEFORE INSERT ON api_keys
WHEN NEW.api_key_encrypted IS NOT NULL
BEGIN
  SELECT RAISE(ABORT, 'H-1 violation: api_key_encrypted must stay NULL (hash-only storage)');
END;

CREATE TRIGGER IF NOT EXISTS trg_api_keys_hash_only_update
BEFORE UPDATE OF api_key_encrypted ON api_keys
WHEN NEW.api_key_encrypted IS NOT NULL
BEGIN
  SELECT RAISE(ABORT, 'H-1 violation: api_key_encrypted must stay NULL (hash-only storage)');
END;
