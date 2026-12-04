// Sirve _site/, lo abre en Edge/Chrome sin ventana y revisa + fotografía cada página. Sin dependencias.
// node .claude/skills/run-3d-pagina-web/driver.mjs [--pages index,contacto] [--sizes phone,tablet,desktop]
//   [--click ".tarjeta"] [--eval "expresión"] [--url https://.../] [--out carpeta]
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { spawn, execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, extname, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';

const SIZES = { small: [360, 740, true], mid: [600, 900, true], narrow: [900, 700, false], phone: [390, 844, true], tablet: [820, 1180, true], desktop: [1440, 900, false] };
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const BROWSERS = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
];

const { values: args } = parseArgs({ options: {
  pages: { type: 'string' }, sizes: { type: 'string', default: 'phone,tablet,desktop' },
  click: { type: 'string' }, eval: { type: 'string' }, url: { type: 'string' }, out: { type: 'string', default: join(tmpdir(), 'fs-shots') },
} });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let server, base = args.url;
if (!base) {
  execFileSync(process.execPath, ['scripts/check.mjs'], { stdio: 'inherit' });
  const root = resolve('_site');
  server = createServer(async (req, res) => {
    const file = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
    try {
      if (file !== root && !file.startsWith(root + sep)) throw new Error('fuera de _site');
      const body = await readFile(file === root ? join(root, 'index.html') : file);
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'text/html; charset=utf-8' }).end(body);
    } catch {
      res.writeHead(404).end('404');
    }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
}
const pages = args.pages?.split(',') ?? readdirSync('src/pages').map((f) => f.replace('.html', '')).filter((p) => p !== '404');

const exe = BROWSERS.find((p) => p && existsSync(p));
if (!exe) throw new Error('No encontré Edge/Chrome: define BROWSER_PATH');
const profile = await mkdtemp(join(tmpdir(), 'fs-profile-'));
const browser = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });

let problems = 0;
try {
  const portFile = join(profile, 'DevToolsActivePort');
  for (let i = 0; !existsSync(portFile); i++) { if (i > 100) throw new Error('El navegador no arrancó'); await wait(100); }
  await wait(200);
  const port = (await readFile(portFile, 'utf8')).split('\n')[0];
  const tab = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok, fail) => { ws.onopen = ok; ws.onerror = fail; });
  let id = 0, errors = [], loaded;
  const pending = new Map();
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    if (m.method === 'Page.loadEventFired') loaded?.();
  };
  const send = (method, params = {}) => new Promise((ok, fail) => {
    pending.set(++id, (m) => (m.error ? fail(new Error(`${method}: ${m.error.message}`)) : ok(m.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });
  const evaluate = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  };
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true }); // sin esto no hay eventos de foco
  await mkdir(args.out, { recursive: true });

  for (const size of args.sizes.split(',')) {
    const [width, height, mobile] = SIZES[size];
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    for (const page of pages) {
      errors = [];
      const done = new Promise((r) => { loaded = r; });
      await send('Page.navigate', { url: `${base}${page}.html` });
      await Promise.race([done, wait(15000)]);
      const report = await evaluate(`(async () => {
        const imgs = [...document.images];
        imgs.forEach((i) => { i.loading = 'eager'; });
        await Promise.race([Promise.allSettled(imgs.map((i) => i.decode())), new Promise((r) => setTimeout(r, 10000))]);
        await document.fonts.ready;
        return {
          title: document.title,
          overflow: document.documentElement.scrollWidth - innerWidth,
          broken: imgs.filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src')),
        };
      })()`);
      if (args.click) {
        const found = await evaluate(`(() => { const e = document.querySelector(${JSON.stringify(args.click)}); e?.click(); return !!e; })()`);
        if (!found) errors.push(`No existe ${args.click}`);
      }
      if (args.eval) {
        try { console.log(`eval ${size} ${page}: ${JSON.stringify(await evaluate(args.eval))}`); }
        catch (e) { errors.push(e.message); }
      }
      await wait(900); // deja terminar transiciones
      const { cssContentSize } = await send('Page.getLayoutMetrics');
      const shot = await send('Page.captureScreenshot', { captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: Math.ceil(cssContentSize.height), scale: 1 } });
      const file = join(args.out, `${size}-${page}.png`);
      await writeFile(file, Buffer.from(shot.data, 'base64'));
      const bad = [
        report.overflow > 0 && `desborde horizontal ${report.overflow}px`,
        report.broken.length && `imágenes rotas ${report.broken.join(', ')}`,
        errors.length && `errores ${errors.join(' | ')}`,
        !report.title && 'sin título',
      ].filter(Boolean);
      problems += bad.length;
      console.log(`${bad.length ? 'FALLA' : 'ok   '} ${size} ${page} ${Math.ceil(cssContentSize.height)}px ${bad.join('; ')} -> ${file}`);
    }
  }
  ws.close();
} finally {
  browser.kill();
  server?.close();
  await wait(800);
  await rm(profile, { recursive: true, force: true }).catch(() => console.warn(`No pude borrar ${profile}`));
}
console.log(problems ? `${problems} problema(s)` : 'Sin problemas');
process.exitCode = problems ? 1 : 0;
