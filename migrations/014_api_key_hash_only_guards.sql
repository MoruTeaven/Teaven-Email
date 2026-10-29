-- Migration 014: [H-1] 用触发器守护"API Key 只存哈希"
--
-- 与 013 配套：013 清空存量密文，本迁移把"只存哈希"变成数据库级不变量。
-- 任何写回非 NULL 密文的路径（包括未来某次改动不小心复活可逆存储）都会立刻失败，
-- 而不是静默把凭据重新变成可还原的保险箱。
--
-- api_key_encrypted 列本身保留（D1/SQLite 删列代价高且无收益），语义变为"恒为 NULL"。
-- 说明文档：docs/security-H1-api-key-hash-only.md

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
