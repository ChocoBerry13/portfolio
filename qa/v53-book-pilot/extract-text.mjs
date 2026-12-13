// 화면 문구 추출 (텍스트 관리 엑셀용, 로컬 전용)
// 사용: node extract-text.mjs <출력 json>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const out = process.argv[2] || 'texts.json';
const base = 'http://127.0.0.1:8080/';
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const scenes = [
  ['map', '00 월드맵'], ['identity', '01 자기소개'], ['philosophy', '02 기획 관점'], ['works', '03 대표작'],
  ['who', '03-A Who Am I'], ['cats', '03-B 야옹이는 못말려!'], ['dawn', '03-C FF14 : 황금의 유산'], ['dungeon', '03-D 던전밥'],
  ['tarot', '04 창작 경험 · 타로'], ['bot', '04 창작 경험 · 콘셉트 봇'], ['story', '04 창작 경험 · 캐릭터·스토리'],
  ['professional', '05 실무 경험'], ['player', '06 게임 경험'], ['player-social', '06 게임 경험 · 레이드·TRPG'], ['archive', '07 모아보기']
];
const profile = mkdtempSync(join(tmpdir(), 'v53-cdp-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=9334', '--no-first-run', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function target() {
  for (let i = 0; i < 40; i++) {
    try { const list = await (await fetch('http://127.0.0.1:9334/json')).json(); const p = list.find(t => t.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch {}
    await sleep(250);
  }
  throw new Error('CDP 연결 실패');
}
const ws = new WebSocket(await target());
await new Promise(r => ws.addEventListener('open', r));
let seq = 0; const pending = new Map();
ws.addEventListener('message', ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

const collect = `(async (sceneId) => {
  const scene = document.getElementById(sceneId);
  const roots = () => { const r = [scene]; scene.querySelectorAll('*').forEach(e => e.shadowRoot && r.push(e.shadowRoot)); return r; };
  const tabsOf = () => roots().flatMap(r => [...r.querySelectorAll('[role=tab]')]);
  const rows = [];
  const seen = new Set();
  const grab = (tabLabel) => {
    for (const root of roots()) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const t = n.textContent.replace(/\\s+/g, ' ').trim();
        if (t.length < 2 || /^[\\d\\s·/→←↗›‹〉〈>|.,:\\-–—()]+$/.test(t)) continue;
        const el = n.parentElement;
        if (!el || el.closest('script,style,template,.dawn-legacy-holder,.bp-hint,svg.bp-map .bp-doodle')) continue;
        const panel = el.closest('[role=tabpanel]');
        if (panel && panel.hidden) continue;
        if (el.closest('#who-design,#cats-play,#dawn-quests')) continue;
        if (seen.has(t)) continue;
        seen.add(t);
        const tag = el.tagName.toLowerCase();
        const kind = /^h\\d$/.test(tag) ? '제목' : (tag === 'button' || el.closest('button,a')) ? '버튼·링크' : (tag === 'small' || tag === 'figcaption') ? '보조 문구' : (tag === 'b' || tag === 'strong' || tag === 'em') ? '강조' : '본문';
        rows.push({ tab: panel ? tabLabel : '공통', kind, cls: (el.className && typeof el.className === 'string' ? el.className.split(' ')[0] : tag), text: t });
      }
    }
  };
  const tabs = tabsOf();
  if (!tabs.length) grab('공통');
  for (let i = 0; i < tabs.length; i++) {
    const tab = tabsOf()[i];
    tab.click();
    await new Promise(r => setTimeout(r, 700));
    grab(tab.textContent.replace(/\\s+/g, ' ').trim());
  }
  return rows;
})`;
const all = [];
for (const [id, label] of scenes) {
  await send('Page.navigate', { url: base + '?x=' + Date.now() + '#' + id });
  await sleep(2600);
  const rows = await evaluate(collect + `(${JSON.stringify(id)})`);
  (rows || []).forEach(r => all.push({ section: label, scene: id, ...r }));
  console.log(id, rows ? rows.length : 'ERR');
}
writeFileSync(out, JSON.stringify(all, null, 1));
ws.close(); proc.kill();
