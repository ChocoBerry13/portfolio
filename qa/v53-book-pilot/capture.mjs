// V53 책 연출 시범 검수용 캡처 스크립트 (로컬 전용)
// 사용: node capture.mjs <출력폴더> [기준URL]
// 헤드리스 Chrome을 원격 디버깅으로 실행해 라우트·뷰포트별 캡처, 콘솔 오류, 가로 넘침, 장면 텍스트를 기록
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const out = process.argv[2] || 'out';
const base = process.argv[3] || 'http://127.0.0.1:8080/';
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
// VIEWPORTS="390x844,768x1024" 형식으로 변경 가능. 기본은 PC 3종
const viewports = (process.env.VIEWPORTS || '1280x800,1440x900,1920x1080')
  .split(',').map(v => v.split('x').map(Number));
const mobileWidth = 900;
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const allStates = [
  { id: 'works', hash: '#works', scene: 'works' },
  { id: 'works-sel3', hash: '#works', scene: 'works', click: '#works .s03-work-name >> 3' },
  { id: 'works-extra', hash: '#works-extra', scene: 'works' },
  { id: 'map-doodle', hash: '#map', scene: 'map', js: `document.head.insertAdjacentHTML('beforeend', '<style>.bp-doodle *{animation:none!important}</style>')` },
  { id: 'who-clue', hash: '#who-clue', scene: 'who' },
  { id: 'who-clue-open', hash: '#who-clue', scene: 'who', click: '#who .room-reveal >> 0' },
  { id: 'dawn-a', hash: '#dawn-problems', scene: 'dawn' },
  { id: 'tarot-core2', hash: '#tarot', scene: 'tarot', pre: '#tarot', real: `(() => { const h=[...document.querySelectorAll('#tarot *')].find(e=>e.shadowRoot); const bs=h.shadowRoot.querySelectorAll('[data-act=question]'); bs[3].click(); const b=bs[0]; const r=b.getBoundingClientRect(); return [r.x+r.width/2, r.y+r.height-6]; })()` },
  { id: 'tarot-core', hash: '#tarot', scene: 'tarot', real: `(() => { const h=[...document.querySelectorAll('#tarot *')].find(e=>e.shadowRoot); const b=h.shadowRoot.querySelector('[data-act=question]'); const r=b.getBoundingClientRect(); return [r.x+r.width/2, r.y+r.height/2]; })()` },
  { id: 'dawn-b', hash: '#dawn-chaicha', scene: 'dawn' },
  { id: 'dawn-b-open', hash: '#dawn-chaicha', scene: 'dawn', click: '#dawn .quest-accept >> 0' },
  { id: 'dawn-b-mark2', hash: '#dawn-chaicha', scene: 'dawn', click: '#dawn .dqj-entry >> 1' },
  { id: 'dawn-c', hash: '#dawn-route', scene: 'dawn' },
  { id: 'dawn-c3', hash: '#dawn-route', scene: 'dawn', click: '#dawn .questpoint >> 2' },
  { id: 'dawn-c-beats', hash: '#dawn-route', scene: 'dawn', js: `setTimeout(() => document.querySelector('#dawn .dawn-journey .dj-beats').scrollIntoView({block: 'center'}), 300)` },
  { id: 'dawn-b-say', hash: '#dawn-chaicha', scene: 'dawn', js: `document.querySelectorAll('#dawn .dqj-entry')[1].click(); setTimeout(() => { const s = document.querySelector('#dawn .dqj-say'); s.click(); s.click(); }, 400)` },
  { id: 'who-ending', hash: '#who-clue', scene: 'who', click: '#who [data-command="ending"] >> 0' },
  { id: 'dungeon', hash: '#dungeon', scene: 'dungeon' },
  { id: 'dungeon-story', hash: '#dungeon-story', scene: 'dungeon' },
  { id: 'dungeon-cases', hash: '#dungeon-cases', scene: 'dungeon' },
  { id: 'player-social', hash: '#player-social', scene: 'player-social' },
  { id: 'professional', hash: '#professional', scene: 'professional' },
  { id: 'id-history', hash: '#identity', scene: 'identity', js: `[...document.querySelectorAll('#identity button')].find(x => x.textContent.trim() === '이력과 도구').click()` },
  { id: 'id-career', hash: '#identity', scene: 'identity', js: `[...document.querySelectorAll('#identity button')].find(x => x.textContent.trim() === '이력과 도구').click(); setTimeout(() => [...document.querySelectorAll('#identity button')].find(x => x.textContent.trim() === '경력').click(), 300)` },
  { id: 'id-tools', hash: '#identity', scene: 'identity', js: `[...document.querySelectorAll('#identity button')].find(x => x.textContent.trim() === '이력과 도구').click(); setTimeout(() => [...document.querySelectorAll('#identity button')].find(x => x.textContent.trim() === '사용 도구').click(), 300)` },
  { id: 'phil-2', hash: '#philosophy-case-1', scene: 'philosophy' },
  { id: 'phil-3', hash: '#philosophy-case-4', scene: 'philosophy' },
  { id: 'story-events', hash: '#story', scene: 'story', js: `[...document.querySelectorAll('#story *')].find(e => e.shadowRoot).shadowRoot.querySelector('#tab-1').click()` },
  { id: 'prof-2', hash: '#professional', scene: 'professional', js: `[...document.querySelectorAll('#professional *')].find(e => e.shadowRoot).shadowRoot.querySelector('#tab-1').click()` },
  { id: 'player-lens', hash: '#player', scene: 'player' },
  { id: 'player-mmo', hash: '#player', scene: 'player', js: `[...document.querySelectorAll('#player *')].find(e => e.shadowRoot).shadowRoot.querySelectorAll('[data-tab]')[1].click()` },
  ...['map','identity','philosophy','who','cats','dawn','tarot','bot','story','archive'].map(id => ({ id: 'ch-' + id, hash: '#' + id, scene: id })),
];
const states = only ? allStates.filter(s => only.includes(s.id)) : allStates;
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), 'v53-cdp-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=9333', '--no-first-run',
  '--hide-scrollbars', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function target() {
  for (let i = 0; i < 40; i++) {
    try {
      const list = await (await fetch('http://127.0.0.1:9333/json')).json();
      const page = list.find(t => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('Chrome CDP 연결 실패');
}

const ws = new WebSocket(await target());
await new Promise(r => ws.addEventListener('open', r));
let seq = 0; const pending = new Map(); const logs = [];
ws.addEventListener('message', ev => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  if (msg.method === 'Runtime.exceptionThrown') logs.push('exception: ' + msg.params.exceptionDetails.text + ' ' + (msg.params.exceptionDetails.exception?.description || ''));
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') logs.push('console.error: ' + msg.params.args.map(a => a.value ?? a.description).join(' '));
  if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') logs.push('log: ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
});
const send = (method, params = {}) => new Promise(r => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');

const report = [];
for (const [w, h] of viewports) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w <= mobileWidth && w < 768 });
  for (const st of states) {
    logs.length = 0;
    await send('Page.navigate', { url: base + '?cap=' + Date.now() + st.hash });
    await sleep(Number(process.env.WAIT || 2200));
    if (process.env.INJECT_CSS) { const css = (await import('node:fs')).readFileSync(process.env.INJECT_CSS, 'utf8'); await evaluate(`(() => { const s = document.createElement('style'); s.textContent = ${JSON.stringify(css)}; document.head.append(s); })()`); await sleep(500); }
    if (st.js) { await evaluate(st.js); await sleep(600); }
    if (st.click) {
      const [sel, n] = st.click.split(' >> ');
      await evaluate(`document.querySelectorAll(${JSON.stringify(sel)})[${n}]?.click()`);
      await sleep(500);
    }
    if (st.real) {
      const pt = await evaluate(st.real);
      if (pt) {
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: pt[0], y: pt[1] });
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt[0], y: pt[1], button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt[0], y: pt[1], button: 'left', clickCount: 1 });
        for (const [k, ms] of [[0, 30], [1, 120], [2, 300], [3, 700]]) { await sleep(ms); const fr = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); writeFileSync(join(out, `${w}-${st.id}-f${k}.jpg`), Buffer.from(fr.result.data, 'base64')); }
      }
    }
    const info = await evaluate(`(() => {
      const s = document.getElementById(${JSON.stringify(st.scene)});
      const host = s && [...s.querySelectorAll('*')].find(e => e.shadowRoot);
      const text = host ? host.shadowRoot.textContent : (s ? s.innerText : '');
      return { hash: location.hash, innerWidth, innerHeight, dpr: devicePixelRatio,
        overflowX: document.documentElement.scrollWidth - innerWidth, overflowY: document.documentElement.scrollHeight - innerHeight,
        sceneHeight: s ? Math.round(s.getBoundingClientRect().height) : null,
        text };
    })()`);
    const name = `${w}-${st.id}`;
    const full = process.env.FULL ? { captureBeyondViewport: true, clip: { x: 0, y: 0, width: w, height: Math.min(info.overflowY + h, 9000), scale: 1 } } : {};
    const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82, ...full });
    writeFileSync(join(out, name + '.jpg'), Buffer.from(shot.result.data, 'base64'));
    writeFileSync(join(out, name + '.txt'), info?.text || '');
    report.push({ name, ...info, text: undefined, errors: [...logs] });
    console.log(name, info?.hash, 'overflowX=' + info?.overflowX, 'overflowY=' + info?.overflowY, 'errors=' + logs.length);
  }
}
writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 2));
ws.close(); proc.kill();
