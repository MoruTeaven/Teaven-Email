// [E-1] 自检：SMTP 命令 / MIME Header 注入防御
// 运行：node validate-e1-smtp-injection.mjs   （Node 22.18+ 原生 type-stripping 直接 import .ts）
// 覆盖：
//   ① 纯函数档：sanitizeHeaderValue 剥 CR/LF/NUL/控制符（保留 TAB/中文）、
//      isValidSmtpEmail 严格校验（拒绝注入载荷/尖括号/引号/空格/连续点/超长）、
//      applyDotStuffing 行首句点双写、sanitizeDisplayName 剥 <> " \；
//   ② 静态档：mailer.ts 汇聚点校验 / SMTP 双保险 / DATA dot-stuffing / display-name RFC2047 不回退；
//   ③ 端到端档（esbuild 可用时）：bundle 真实 mailer.ts（stub cloudflare:sockets）+ 本地 mock SMTP
//      服务器跑 sendEmail 全链路，验证注入载荷被拒、subject/fromName 消毒后正常送达、
//      DATA 无独立句点行、无注入出的额外 SMTP 命令。esbuild 不可用时自动跳过该档。
import assert from 'node:assert';
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
import net from 'node:net';

const root = dirname(fileURLToPath(import.meta.url));
const src = (p) => readFileSync(join(root, 'src', p), 'utf8');

// ---------- ① 纯函数档 ----------
const { sanitizeHeaderValue, sanitizeDisplayName, isValidSmtpEmail, applyDotStuffing } =
  await import('./src/mail-sanitize.ts');

// sanitizeHeaderValue：剥离 C0 控制符与 DEL，保留 TAB / 可见字符 / 非 ASCII
assert.equal(sanitizeHeaderValue('hello\r\n.\r\nRCPT TO:<x@y.z>'), 'hello.RCPT TO:<x@y.z>', 'CR/LF 未被剥离');
assert.equal(sanitizeHeaderValue('a\x00b\x08c\x1fd\x7fe'), 'abcde', 'NUL/控制符/DEL 未被剥离');
assert.equal(sanitizeHeaderValue('with\ttab'), 'with\ttab', 'TAB 不应被剥离');
assert.equal(sanitizeHeaderValue('中文主题 abc'), '中文主题 abc', '非 ASCII 不应被剥离');
assert.equal(sanitizeHeaderValue(''), '');

// sanitizeDisplayName：额外剥 <> " \
assert.equal(sanitizeDisplayName('Evil\r\nBcc: v@x.y'), 'EvilBcc: v@x.y');
assert.equal(sanitizeDisplayName('A "<bad>" \\name'), 'A bad name');
assert.equal(sanitizeDisplayName('正常 名字'), '正常 名字');

// isValidSmtpEmail：合法地址
assert.equal(isValidSmtpEmail('user@example.com'), true, '常规邮箱应通过');
assert.equal(isValidSmtpEmail('first.last+tag@sub.example.co'), true, 'dot/plus local 应通过');
assert.equal(isValidSmtpEmail('a@b.cn'), true, '短地址应通过');
// isValidSmtpEmail：注入载荷与畸形地址
assert.equal(isValidSmtpEmail('victim@example.com\r\n.\r\nRCPT TO:<evil@attacker.example>'), false, 'CRLF 注入应拒绝');
assert.equal(isValidSmtpEmail('user@example.com\x00'), false, 'NUL 应拒绝');
assert.equal(isValidSmtpEmail('<user@example.com>'), false, '尖括号应拒绝');
assert.equal(isValidSmtpEmail('user name@example.com'), false, '空格应拒绝');
assert.equal(isValidSmtpEmail('"quoted"@example.com'), false, '引号串应拒绝');
assert.equal(isValidSmtpEmail('user@example.com\r\nBcc: x@y.z'), false, 'MIME 头注入应拒绝');
assert.equal(isValidSmtpEmail('user@@example.com'), false, '双 @ 应拒绝');
assert.equal(isValidSmtpEmail('user@example'), false, '无 TLD 应拒绝');
assert.equal(isValidSmtpEmail('user@example..com'), false, '连续点应拒绝');
assert.equal(isValidSmtpEmail('user@-bad.com'), false, '标签首连字符应拒绝');
assert.equal(isValidSmtpEmail(`${'a'.repeat(65)}@example.com`), false, 'local > 64 应拒绝');
assert.equal(isValidSmtpEmail(`u@${'a'.repeat(250)}.com`), false, '总长 > 254 应拒绝');
assert.equal(isValidSmtpEmail(''), false);

// applyDotStuffing：仅行首句点双写，行中句点不动
assert.equal(applyDotStuffing('.lead\r\nmid .dot\r\nend.'), '..lead\r\nmid .dot\r\nend.', '行首句点应双写');
assert.equal(applyDotStuffing('normal\r\n.'), 'normal\r\n..', '独立句点行应双写');
assert.equal(applyDotStuffing('Subject: x\r\n\r\nbody with . period'), 'Subject: x\r\n\r\nbody with . period', '行中句点不应改写');
assert.equal(applyDotStuffing('no dots here'), 'no dots here');
assert.equal(applyDotStuffing(''), '');

// ---------- ② 静态档（防回退） ----------
const mailer = src('mailer.ts');
assert.ok(mailer.includes("from './mail-sanitize'"), 'mailer.ts 未接入 mail-sanitize 模块');
assert.ok(mailer.includes('applyDotStuffing(buildMimeMessage(params))'), 'DATA 写入未做 RFC5321 dot-stuffing');
assert.ok(mailer.includes('isValidSmtpEmail(from)') && mailer.includes("error: 'Invalid sender email address'"), 'sendEmail 汇聚点未校验 from');
assert.ok(mailer.includes('isValidSmtpEmail(to)') && mailer.includes("error: 'Invalid recipient email address'"), 'sendEmail 汇聚点未校验 to');
assert.ok(mailer.includes("'Invalid email address for SMTP envelope'"), 'SMTP 信封层缺少双保险校验');
assert.ok(mailer.includes('sanitizeHeaderValue(params.subject)'), 'subject 未在 buildMimeMessage 消毒');
assert.ok(mailer.includes('DISPLAY_NAME_SPECIALS'), 'display-name 未做特殊字符 RFC2047 兜底');
assert.ok(!mailer.includes('${params.fromName || \'\'} <${params.from}>'), 'REST 通道 from 仍裸拼 fromName');
const sanitizeSrc = src('mail-sanitize.ts');
for (const fn of ['sanitizeHeaderValue', 'sanitizeDisplayName', 'isValidSmtpEmail', 'applyDotStuffing']) {
  assert.ok(sanitizeSrc.includes(`export function ${fn}`), `mail-sanitize.ts 缺少 ${fn}`);
}

// ---------- ③ 端到端档：mock SMTP 全链路 ----------
let esbuild = null;
try { esbuild = await import('esbuild'); } catch { /* 不可用时跳过端到端档 */ }

function startMockSmtp() {
  const captured = { rcpt: [], extraCommands: [], data: null, gotData: false };
  const server = net.createServer((socket) => {
    let stage = 'command';
    let buffer = '';
    socket.write('220 mock ESMTP ready\r\n');
    socket.on('error', () => {});
    socket.on('data', (chunk) => {
      buffer += chunk.toString('utf8');
      while (true) {
        if (stage === 'data') {
          const end = buffer.indexOf('\r\n.\r\n');
          if (end < 0) return;
          captured.data = buffer.slice(0, end);
          captured.gotData = true;
          buffer = buffer.slice(end + 5);
          stage = 'done';
          socket.write('250 OK: data accepted\r\n');
          continue;
        }
        const nl = buffer.indexOf('\r\n');
        if (nl < 0) return;
        const line = buffer.slice(0, nl);
        buffer = buffer.slice(nl + 2);
        if (/^EHLO /i.test(line)) {
          socket.write('250-mock greets you\r\n250 OK\r\n');
        } else if (/^MAIL FROM:/i.test(line)) {
          socket.write('250 OK\r\n');
        } else if (/^RCPT TO:/i.test(line)) {
          captured.rcpt.push(line);
          socket.write('250 OK\r\n');
        } else if (/^DATA$/i.test(line)) {
          stage = 'data';
          socket.write('354 End data with <CR><LF>.<CR><LF>\r\n');
        } else if (/^QUIT/i.test(line)) {
          socket.write('221 bye\r\n');
          socket.end();
        } else {
          captured.extraCommands.push(line);
          socket.write('250 OK\r\n');
        }
      }
    });
  });
  const portReady = new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server.address().port)));
  const close = () => new Promise((resolve) => server.close(resolve));
  return { portReady, close, captured };
}

async function runEndToEnd() {
  // stub cloudflare:sockets：把 connect() 适配为 mailer.ts 期望的 WHATWG 流接口
  const stubPlugin = {
    name: 'stub-cloudflare-sockets',
    setup(build) {
      build.onResolve({ filter: /^cloudflare:sockets$/ }, (args) => ({ path: args.path, namespace: 'stub-sockets' }));
      build.onLoad({ filter: /.*/, namespace: 'stub-sockets' }, () => ({
        contents: `
          import net from 'node:net';
          import { ReadableStream, WritableStream } from 'node:stream/web';
          export function connect(address) {
            const s = net.connect(address.port, address.hostname);
            const readable = new ReadableStream({
              start(controller) {
                s.on('data', (d) => controller.enqueue(new Uint8Array(d)));
                s.on('end', () => controller.close());
                s.on('error', (e) => controller.error(e));
              },
            });
            const writable = new WritableStream({
              write(chunk) {
                return new Promise((resolve, reject) =>
                  s.write(chunk, (err) => (err ? reject(err) : resolve()))
                );
              },
            });
            return {
              readable,
              writable,
              startTls: () => { throw new Error('mock does not support STARTTLS'); },
              close: async () => { s.destroy(); },
            };
          }
        `,
        loader: 'js',
      }));
    },
  };

  const bundled = await esbuild.build({
    entryPoints: [join(root, 'src', 'mailer.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    plugins: [stubPlugin],
  });
  const bundlePath = join(tmpdir(), `e1-mailer-bundle-${process.pid}.mjs`);
  writeFileSync(bundlePath, bundled.outputFiles[0].text);
  try {
    const { sendEmail } = await import(pathToFileURL(bundlePath).href);
    const makeProvider = (port) => ({
      id: 'p1', name: 'mock', type: 'smtp', priority: 0, enabled: 1, created_at: '', updated_at: '',
      config: JSON.stringify({ host: '127.0.0.1', port, username: '', password: '', encryption: 'none' }),
    });

    // 用例 A：正常邮件（含中文主题与显示名）→ 完整送达，头部单行，DATA 无独立句点行
    {
      const { portReady, close, captured } = startMockSmtp();
      const port = await portReady;
      try {
        const r = await sendEmail(makeProvider(port), {
          from: 'noreply@teaven.email',
          fromName: 'Teaven 通知',
          to: 'user@example.com',
          subject: '订单已创建 Order #77',
          html: '<p>hello</p>',
        }, { JWT_SECRET: 'x'.repeat(32) });
        assert.equal(r.success, true, `正常邮件应送达：${r.error}`);
        assert.ok(captured.gotData, 'mock 未收到 DATA 载荷');
        assert.ok(captured.data.startsWith('From: '), 'DATA 应以 From 头开始');
        assert.ok(captured.data.includes('To: <user@example.com>'), 'To 头缺失');
        assert.ok(captured.data.includes('=?UTF-8?B?'), '非 ASCII subject/display-name 应走 RFC2047');
        assert.ok(!captured.data.split('\r\n').includes('.'), 'DATA 中不得出现独立句点行');
        for (const line of captured.data.split('\r\n')) {
          assert.ok(!/^\.(?!\.)/.test(line), `DATA 行首出现未双写的句点：${JSON.stringify(line)}`);
        }
        assert.deepEqual(captured.rcpt, ['RCPT TO:<user@example.com>'], '收件人应只有合法一个');
        assert.equal(captured.extraCommands.length, 0, '出现注入出的额外 SMTP 命令');
      } finally { await close(); }
    }

    // 用例 B：to 注入 CRLF + DATA 终止 + RCPT TO → sendEmail 入口直接拒绝，未触达 SMTP
    {
      const { portReady, close, captured } = startMockSmtp();
      const port = await portReady;
      try {
        const r = await sendEmail(makeProvider(port), {
          from: 'noreply@teaven.email',
          to: 'victim@example.com\r\n.\r\nRCPT TO:<evil@attacker.example>',
          subject: 'hi',
          html: '<p>hi</p>',
        }, { JWT_SECRET: 'x'.repeat(32) });
        assert.equal(r.success, false, 'to 注入载荷应被拒绝');
        assert.match(r.error, /Invalid recipient/, '应报收件人非法');
        assert.equal(captured.gotData, false, '注入请求不应到达 DATA');
        assert.equal(captured.extraCommands.length, 0, 'mock 不应收到注入命令');
      } finally { await close(); }
    }

    // 用例 C：subject 注入 CRLF.CRLF + RCPT TO → 消毒后单行发出，无命令逃逸
    {
      const { portReady, close, captured } = startMockSmtp();
      const port = await portReady;
      try {
        const r = await sendEmail(makeProvider(port), {
          from: 'noreply@teaven.email',
          to: 'user@example.com',
          subject: 'Order\r\n.\r\nRCPT TO:<evil@attacker.example>',
          html: '<p>hi</p>',
        }, { JWT_SECRET: 'x'.repeat(32) });
        assert.equal(r.success, true, `subject 消毒后应正常送达：${r.error}`);
        assert.ok(captured.gotData, 'mock 未收到 DATA 载荷');
        const subjectLine = captured.data.split('\r\n').find((l) => l.startsWith('Subject: '));
        assert.ok(subjectLine, '缺少 Subject 头');
        assert.equal(subjectLine, 'Subject: Order.RCPT TO:<evil@attacker.example>', 'subject 的 CR/LF 应被剥离并保持单行');
        assert.ok(!captured.data.split('\r\n').includes('.'), 'DATA 中不得出现独立句点行');
        assert.deepEqual(captured.rcpt, ['RCPT TO:<user@example.com>'], '不得出现注入收件人');
        assert.equal(captured.extraCommands.length, 0, '出现注入出的额外 SMTP 命令');
      } finally { await close(); }
    }

    // 用例 D：from 非法（含尖括号与空格的显示名形式）→ 拒绝
    {
      const { portReady, close, captured } = startMockSmtp();
      const port = await portReady;
      try {
        const r = await sendEmail(makeProvider(port), {
          from: 'Admin <admin@teaven.email>',
          to: 'user@example.com',
          subject: 'hi',
          html: '<p>hi</p>',
        }, { JWT_SECRET: 'x'.repeat(32) });
        assert.equal(r.success, false, 'from 非法应被拒绝');
        assert.match(r.error, /Invalid sender/, '应报发件人非法');
        assert.equal(captured.gotData, false, '非法 from 不应触达 SMTP');
      } finally { await close(); }
    }

    // 用例 E：fromName 注入 CRLF + Bcc 头 → 消毒后 From 单行，无追加头
    {
      const { portReady, close, captured } = startMockSmtp();
      const port = await portReady;
      try {
        const r = await sendEmail(makeProvider(port), {
          from: 'noreply@teaven.email',
          fromName: 'Teaven\r\nBcc: victim@third.example',
          to: 'user@example.com',
          subject: 'hi',
          html: '<p>hi</p>',
        }, { JWT_SECRET: 'x'.repeat(32) });
        assert.equal(r.success, true, `fromName 消毒后应正常送达：${r.error}`);
        const fromLine = captured.data.split('\r\n').find((l) => l.startsWith('From: '));
        assert.ok(fromLine, '缺少 From 头');
        assert.ok(!fromLine.includes('\n') && !fromLine.includes('\r'), 'From 头必须单行');
        assert.ok(!captured.data.includes('Bcc:'), '不得出现注入的 Bcc 头');
        assert.equal(captured.extraCommands.length, 0, '出现注入出的额外 SMTP 命令');
      } finally { await close(); }
    }
  } finally {
    unlinkSync(bundlePath);
  }
}

if (esbuild) {
  await runEndToEnd();
  console.log('✓ 端到端档（mock SMTP 全链路 5 用例）通过');
} else {
  console.log('⏭ esbuild 不可用，跳过端到端 mock SMTP 档（纯函数档与静态档已覆盖）');
}

console.log('✓ [E-1] SMTP 命令 / MIME Header 注入防御自检全部通过');
