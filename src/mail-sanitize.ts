// Teaven Email - [E-1] SMTP 命令 / MIME Header 注入防御工具
//
// 背景：mailer.ts 会把用户可控的 to / subject / fromName 拼进 SMTP 命令行
//（MAIL FROM:<...> / RCPT TO:<...>）与 DATA 头部段（From / To / Subject 等）。
// 含 CR/LF 的值可以：① 提前终止 DATA（"\r\n.\r\n" 被当作终止序列，其后内容被
// 上游按 SMTP 命令解析 → 注入 RCPT TO / MAIL FROM / RSET，绕过收件人与配额记录）；
// ② 伪造或追加 MIME 头（Bcc 等）。本模块提供零依赖纯函数，供 mailer.ts 在
// sendEmail 汇聚点与 SMTP 层统一消毒（纵深防御）。

/**
 * 头部值消毒：剥离除 TAB(0x09) 外的全部 C0 控制符与 DEL(0x7F)。
 *
 * CR/LF/NUL 被移除后，值无法再拆分 SMTP 行或 MIME 头；
 * TAB 是 RFC 5322 中合法的头部空白字符，予以保留。
 * 非 ASCII 字符（如中文）不在剥离范围 —— 由 RFC 2047 编码兜底。
 */
export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\x00-\x08\x0A-\x1F\x7F]/g, '');
}

/**
 * REST 通道 "Name <email>" 拼接用显示名：在头部消毒基础上再剥离
 * 尖括号 / 引号 / 反斜杠，防止显示名伪造出额外的地址结构。
 * （SMTP 通道的 display-name 由 mailer.formatAddress 走 RFC 2047，无需此处处理。）
 */
export function sanitizeDisplayName(value: string): string {
  return sanitizeHeaderValue(value).replace(/[<>"\\]/g, '');
}

// 严格 SMTP 邮箱（可安全嵌入 MAIL FROM:<...> / RCPT TO:<...> 的 dot-atom 实用子集）：
// - local / 域名只允许 RFC 5322 atext 字符与点 → 一切空格与控制字符（CR/LF/NUL…）
//   以及 < > ( ) , ; : " \ [ ] 均被拒绝，命令行无法被拆分或闭合；
// - local 为标准 dot-atom（无连续点、无首尾点），长度 ≤ 64；
// - 域名标签合法（首尾非连字符、≤ 63），要求至少一个点 + 字母 TLD ≥ 2 字符；
// - 总长 ≤ 254（RFC 5321 path 限制）。
const SMTP_EMAIL_RE =
  /^(?:[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*)@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$/;

/** 是否为可安全写入 SMTP 信封（信封命令与头部 <addr>）的严格邮箱地址。 */
export function isValidSmtpEmail(value: string): boolean {
  if (typeof value !== 'string' || value.length === 0 || value.length > 254) return false;
  const local = value.slice(0, value.lastIndexOf('@'));
  if (local.length === 0 || local.length > 64) return false;
  return SMTP_EMAIL_RE.test(value);
}

/**
 * RFC 5321 §4.5.2 dot-stuffing：DATA 载荷中所有行首的 "." 双写为 ".."。
 *
 * 否则载荷中出现 "\r\n.\r\n" 会被 SMTP 服务器视为 DATA 终止序列，
 * 其后字节按命令解析（见 E-1 证据）。仅按 CRLF 行界处理 ——
 * MIME 消息由 buildMimeMessage 统一以 CRLF 拼接，正文全部走 base64。
 */
export function applyDotStuffing(data: string): string {
  return data.replace(/(^|\r\n)\./g, '$1..');
}
