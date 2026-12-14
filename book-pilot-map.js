// V5.3 월드맵 섬 다시 그리기: 기존 섬 윤곽을 바탕으로 섬마다 다른 해안선, 얕은 바다 물결, 등고선, 부속섬, 1→7 순서 항로와 번호 인장을 더한다.
// 섬 위 이름표·그림·클릭 동작은 건드리지 않는다. PC 지도(svg.editorial-atlas-desktop)에만 적용.
const NS = 'http://www.w3.org/2000/svg';

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function el(tag, attrs, parent, before) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (parent) parent.insertBefore(node, before || null);
  return node;
}

function smooth(pts) {
  const n = pts.length;
  const mid = i => [(pts[i][0] + pts[(i + 1) % n][0]) / 2, (pts[i][1] + pts[(i + 1) % n][1]) / 2];
  let d = `M${mid(n - 1)[0].toFixed(1)} ${mid(n - 1)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const m = mid(i);
    d += ` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return d + ' Z';
}

function scaled(pts, c, k, jitter = 0, rand = Math.random) {
  return pts.map(([x, y]) => [c[0] + (x - c[0]) * k + (rand() - .5) * jitter, c[1] + (y - c[1]) * k + (rand() - .5) * jitter]);
}

function coast(path, seed) {
  const len = path.getTotalLength();
  const N = 180;
  const raw = [];
  for (let i = 0; i < N; i++) { const p = path.getPointAtLength(len * i / N); raw.push([p.x, p.y]); }
  const c = raw.reduce((a, p) => [a[0] + p[0] / N, a[1] + p[1] / N], [0, 0]);
  const rand = rng(seed);
  // 섬마다 다른 큰 곶·만(저주파) + 잔 해안(고주파)
  const waves = [];
  for (let k = 2; k <= 46; k++) {
    const big = k <= 6;
    waves.push([k, (big ? 9 + rand() * 6 : 3.2 / Math.sqrt(k / 6)) * (rand() * .7 + .3), rand() * Math.PI * 2]);
  }
  const out = raw.map((p, i) => {
    const t = i / N;
    let d = 0;
    for (const [k, a, ph] of waves) d += a * Math.sin(Math.PI * 2 * k * t + ph);
    d = Math.max(-26, Math.min(7, d));
    const a = raw[(i + N - 1) % N], b = raw[(i + 1) % N];
    let nx = b[1] - a[1], ny = a[0] - b[0];
    const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    if (nx * (p[0] - c[0]) + ny * (p[1] - c[1]) < 0) { nx = -nx; ny = -ny; }
    return [p[0] + nx * d, p[1] + ny * d];
  });
  return {pts: out, c, rand};
}


// 섬 안쪽 숲·산맥 (사용자 요청 2026-12-14): 가장자리에 몰려 있던 원래 나무·산 기호를 숨기고,
// 등고선 사이 저지대에 숲 군락, 안쪽 등고선을 따라 산맥을 자연스럽게 배치. 스티커에 일부 가려져도 됨.
function nature(g, pts, c, rand) {
  const inside = el('path', {d: smooth(scaled(pts, c, .84)), fill: 'none', stroke: 'none'}, g);
  const ok = (x, y) => { const p = g.ownerSVGElement.createSVGPoint(); p.x = x; p.y = y; return inside.isPointInFill(p); };
  const glyphs = [];
  const ring = scaled(pts, c, .7);
  // 숲 군락 2~3곳
  const clusters = 2 + Math.floor(rand() * 2);
  for (let k = 0; k < clusters; k++) {
    const base = ring[Math.floor(rand() * ring.length)];
    const n = 7 + Math.floor(rand() * 7);
    const spread = 18 + rand() * 12;
    for (let j = 0, t = 0; j < n && t < 60; t++) {
      const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * spread;
      const x = base[0] + Math.cos(a) * r * 1.4, y = base[1] + Math.sin(a) * r * .8;
      if (!ok(x, y + 4) || glyphs.some(q => Math.abs(q.x - x) < 8 && Math.abs(q.y - y) < 5)) continue;
      glyphs.push({type: 'tree', x, y, s: 1.2 + rand() * .5}); j++;
    }
  }
  // 산맥 1줄: 안쪽 등고선을 따라 3~5봉우리
  const inner = scaled(pts, c, .6);
  const start = Math.floor(rand() * inner.length), peaks = 3 + Math.floor(rand() * 3), step = 3 + Math.floor(rand() * 2);
  for (let j = 0; j < peaks; j++) {
    const p = inner[(start + j * step) % inner.length];
    if (!ok(p[0], p[1])) continue;
    glyphs.push({type: 'peak', x: p[0], y: p[1], s: (j === Math.floor(peaks / 2) ? 2 : 1.3 + rand() * .45)});
  }
  inside.remove();
  glyphs.sort((a, b) => a.y - b.y);
  const layer = el('g', {class: 'bp-nature', 'aria-hidden': 'true'}, g);
  for (const q of glyphs) {
    const t = `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${q.s.toFixed(2)})`;
    if (q.type === 'tree') {
      const tr = el('g', {class: 'bp-tree', transform: t}, layer);
      el('path', {d: 'M0 4 V7', class: 'bp-trunk'}, tr);
      el('path', {d: 'M0 -9 L4.6 -1.5 H2.4 L5.6 4.4 H-5.6 L-2.4 -1.5 H-4.6 Z'}, tr);
    } else {
      const pk = el('g', {class: 'bp-peak', transform: t}, layer);
      el('path', {d: 'M-13 6 L-1 -12 L12 6 Z'}, pk);
      el('path', {d: 'M-1 -12 L12 6 H3 L1 -2 Z', class: 'bp-peak-shade'}, pk);
      el('path', {d: 'M-4.6 -6.6 L-1 -12 L2.8 -6.4 L0.6 -7.6 L-1.6 -5.8 Z', class: 'bp-peak-snow'}, pk);
    }
  }
}


// 지도 낙서 (사용자 요청 2026-12-14): 손글씨 권유 + 보물 X 표시. 들어올 때마다 써지듯 나타남
function doodle(svg) {
  const g = el('g', {class: 'bp-doodle', 'aria-hidden': 'true'}, svg);
  const note = el('g', {class: 'bp-doodle-note', transform: 'translate(728 486) rotate(-7)'}, g);
  const t = el('text', {x: 0, y: 0}, note);
  t.textContent = '게임처럼 탐색해보세요!';
  el('path', {class: 'bp-doodle-under', d: 'M-2 9 C 70 14, 150 4, 232 10'}, note);
  return g;
}
function replayDoodle(svg) {
  const g = svg.querySelector('.bp-doodle');
  if (!g) return;
  g.classList.remove('is-drawn');
  void g.getBoundingClientRect();
  g.classList.add('is-drawn');
}

function decorate(svg) {
  if (svg.dataset.bpMap) return;
  const regions = [...svg.querySelectorAll('g.land-region')];
  if (regions.length < 7) return;
  svg.dataset.bpMap = '1';
  svg.classList.add('bp-map');
  const inv = svg.getCTM().inverse();
  const user = node => inv.multiply(node.getCTM());
  const centers = [];
  const faces = [];
  regions.forEach((g, r) => {
    const paths = [...g.querySelectorAll(':scope > path')];
    const base = paths[0].getAttribute('d');
    const {pts, c, rand} = coast(paths[0], 7919 * (r + 3));
    const d = smooth(pts);
    paths.forEach(p => { if (p.getAttribute('d') === base) p.setAttribute('d', d); });
    faces.push(paths[3] || paths[paths.length - 1]);
    const box = g.getBBox();
    // 얕은 바다 물결선(바깥 두 겹)
    el('path', {d: smooth(scaled(pts, c, 1.07)), class: 'bp-ripple'}, g, g.firstChild);
    el('path', {d: smooth(scaled(pts, c, 1.13)), class: 'bp-ripple bp-ripple-far'}, g, g.firstChild);
    // 해안 안쪽 이중선, 등고선
    el('path', {d: smooth(scaled(pts, c, .955)), class: 'bp-shore'}, g);
    el('path', {d: smooth(scaled(pts, c, .76, 6, rand)), class: 'bp-contour'}, g);
    el('path', {d: smooth(scaled(pts, c, .56, 8, rand)), class: 'bp-contour'}, g);
    // 부속섬 1~2개: 본섬 바깥, 지도 안, 다른 섬과 겹치지 않는 곳
    const count = 1 + (r % 2);
    for (let k = 0, tries = 0; k < count && tries < 24; tries++) {
      const i = Math.floor(rand() * pts.length);
      const p = pts[i];
      const vx = p[0] - c[0], vy = p[1] - c[1], vl = Math.hypot(vx, vy) || 1;
      const rad = 7 + rand() * 7;
      const x = p[0] + vx / vl * (rad + 16), y = p[1] + vy / vl * (rad + 16);
      const ctm = user(g);
      const sx = ctm.a * x + ctm.c * y + ctm.e, sy = ctm.b * x + ctm.d * y + ctm.f;
      if (sx < 40 || sy < 40 || sx > 960 || sy > 650) continue;
      const hit = faces.concat(regions.slice(r + 1).map(o => o.querySelectorAll(':scope > path')[3])).some(f => {
        if (!f) return false;
        const m = user(f).inverse();
        const pt = svg.createSVGPoint(); pt.x = sx; pt.y = sy;
        const lp = pt.matrixTransform(m);
        return f.isPointInFill(lp) || f.isPointInStroke(lp);
      });
      if (hit) continue;
      const islet = [];
      for (let j = 0; j < 14; j++) {
        const ang = Math.PI * 2 * j / 14, rr = rad * (.75 + rand() * .45);
        islet.push([x + Math.cos(ang) * rr * 1.3, y + Math.sin(ang) * rr]);
      }
      // 부속섬 그리기는 seaIslets()로 이동 (사용자 요청 2026-12-14). 숲·산 배치가 바뀌지 않도록 난수 소비는 그대로 유지.
      k++;
    }
    nature(g, pts, c, rand);
    const m = user(g);
    const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
    centers.push({x: m.a * cx + m.c * cy + m.e, y: m.b * cx + m.d * cy + m.f, bx: m.a * box.x + m.c * box.y + m.e, by: m.b * box.x + m.d * box.y + m.f, bw: box.width * Math.hypot(m.a, m.b), bh: box.height * Math.hypot(m.c, m.d)});
  });
  // 1→7 순서 항로: 섬 아래(바다 위)에 붉은 점선, 섬 사이 바다 구간에 방향 화살표
  const first = regions[0];
  let d = `M${centers[0].x.toFixed(1)} ${centers[0].y.toFixed(1)}`;
  for (let i = 1; i < centers.length; i++) {
    const a = centers[i - 1], b = centers[i];
    const mx = (a.x + b.x) / 2 + (b.y - a.y) * .12, my = (a.y + b.y) / 2 - (b.x - a.x) * .12;
    d += ` Q${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  const route = el('path', {d, class: 'bp-route'}, svg, first);
  const inLand = (x, y) => faces.some(f => {
    const pt = svg.createSVGPoint(); pt.x = x; pt.y = y;
    const lp = pt.matrixTransform(user(f).inverse());
    return f.isPointInFill(lp) || f.isPointInStroke(lp);
  });
  const total = route.getTotalLength();
  const seg = total / (centers.length - 1);
  const arrows = el('g', {class: 'bp-route-arrows'}, svg);
  for (let i = 0; i < centers.length - 1; i++) {
    const sea = [];
    for (let s = .05; s < .95; s += .02) {
      const p = route.getPointAtLength(seg * (i + s));
      if (!inLand(p.x, p.y)) sea.push(seg * (i + s));
    }
    if (!sea.length) continue;
    const at = sea[Math.floor(sea.length / 2)];
    const p = route.getPointAtLength(at), q = route.getPointAtLength(Math.min(total, at + 2));
    const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    el('path', {d: 'M-11 -9 L7 0 L-11 9 L-6 0 Z', class: 'bp-arrow', transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(1)})`}, arrows);
  }
  seaIslets(svg, regions, faces, route, user);
  doodle(svg);
  requestAnimationFrame(() => replayDoodle(svg));
  // 강세 별 (사용자 손그림 예시 2026-12-14): 한 붓 펜 별. 03 대표작 3개, 04 창작 경험 2개, 07 모아보기 1개
  // 별 위치·층 수정 (사용자 제보 2026-12-14): 등장 애니메이션의 transform이 위치를 덮어 좌상단으로 몰리던 문제.
  // 위치는 바깥 g, 애니메이션은 안쪽 g로 분리. 층은 섬 위·스티커 아래(마지막 섬 그룹 바로 뒤)
  let after = regions[regions.length - 1];
  while (after.nextElementSibling && after.nextElementSibling.tagName === 'path') after = after.nextElementSibling;
  const doodles = el('g', {class: 'bp-stars'});
  svg.insertBefore(doodles, after.nextElementSibling);
  const counts = {2: 3, 3: 2, 6: 1};
  const rand = rng(1214);
  let k = 0;
  // 별 자리: 해당 섬 이름표 바로 오른쪽 (이름표는 지도 위 HTML 버튼 → 화면 좌표를 지도 좌표로 환산)
  const host = svg.closest('.editorial-atlas') || svg.parentElement;
  const toMap = svg.getScreenCTM() && svg.getScreenCTM().inverse();
  const labelAt = i => {
    const label = host && host.querySelector(`.editorial-atlas-region[data-region="${i}"] .editorial-map-label`);
    const r = label && label.getBoundingClientRect();
    if (!r || !r.width || !toMap) return null;
    // 이름표 중심만 지도 좌표로 환산하고, 간격은 기준 화면(지도 1000단위≈690px) 크기로 고정 → 작은 화면에서도 지도 밖으로 나가지 않음
    const p = svg.createSVGPoint(); p.x = r.left + r.width / 2; p.y = r.top + r.height / 2;
    const q = p.matrixTransform(toMap);
    const vb = svg.viewBox.baseVal;
    const x = Math.min(Math.max(q.x + r.width * 1.45 / 2 + 24, 30), (vb.width || 1000) - 30 - (counts[i] - 1) * 34);
    const y = Math.min(Math.max(q.y - 2, 30), (vb.height || 690) - 30);
    return {x, y};
  };
  centers.forEach((c, i) => {
    // 별 자리 (사용자 요청 2026-12-14): 섬의 좌상단 안쪽
    const spot = {x: c.bx + c.bw * .13, y: c.by + c.bh * .15};
    for (let j = 0; j < (counts[i] || 0); j++) {
      const R = 19 + rand() * 5, rot = -0.35 + rand() * 0.5;
      const pts = [0, 2, 4, 1, 3, 0].map(n => {
        const t = rot - Math.PI / 2 + n * 2 * Math.PI / 5, r = R * (0.88 + rand() * 0.22);
        return [(Math.cos(t) * r + (rand() - .5) * 3).toFixed(1), (Math.sin(t) * r + (rand() - .5) * 3).toFixed(1)];
      });
      pts[5] = [(+pts[5][0] + 4 + rand() * 4).toFixed(1), (+pts[5][1] + 3).toFixed(1)];
      const d = 'M' + pts.map(p => p.join(' ')).join(' L');
      const pos = el('g', {transform: `translate(${(spot.x + j * 34).toFixed(1)} ${(spot.y + (j % 2 ? -7 : 3)).toFixed(1)})`}, doodles);
      const g = el('g', {class: 'bp-star', style: `--i:${k++}`}, pos);
      el('path', {d}, g);
    }
  });
}

// 미니 섬 (사용자 요청 2026-12-14): 본섬·배경 띠·항로와 겹치지 않는 빈 바다에만, 섬 배경 띠와 같은 색의 옅은 작은 섬으로.
// 섬 그룹 밖, 모든 섬보다 뒤층에 두어 배경 역할만 하게 함.
function seaIslets(svg, regions, faces, route, user) {
  const vb = svg.viewBox.baseVal, W = vb.width || 1000, H = vb.height || 690;
  const rand = rng(20261214);
  const layer = el('g', {class: 'bp-islets', 'aria-hidden': 'true'});
  svg.insertBefore(layer, regions[0]);
  const lands = regions.map(g => g.querySelector(':scope > path.coast-outer') || g.querySelector(':scope > path.land-hit')).filter(Boolean);
  const inLand = (x, y) => lands.some(f => {
    const pt = svg.createSVGPoint(); pt.x = x; pt.y = y;
    const lp = pt.matrixTransform(user(f).inverse());
    return f.isPointInFill(lp);
  });
  const routePts = [];
  const total = route.getTotalLength();
  for (let t = 0; t <= total; t += 6) { const p = route.getPointAtLength(t); routePts.push([p.x, p.y]); }
  // 이름표·손글씨·나침반 자리(지도 우하단)는 비워 둠
  const reserved = [[W * .7, H * .6, W, H], [0, 0, W * .24, H * .2]]; // 우하단 나침반, 좌상단 리본 걸침 자리
  const placed = [];
  const want = 9;
  for (let tries = 0; placed.length < want && tries < 900; tries++) {
    const rad = 5 + rand() * 8;
    const x = 34 + rand() * (W - 68), y = 34 + rand() * (H - 68);
    if (reserved.some(([a, b, c, d]) => x > a && x < c && y > b && y < d)) continue;
    const clear = rad * 1.4 + 24;
    let bad = false;
    for (let j = 0; j < 16 && !bad; j++) {
      const a = Math.PI * 2 * j / 16;
      if (inLand(x + Math.cos(a) * clear, y + Math.sin(a) * clear * .8)) bad = true;
    }
    if (bad || inLand(x, y)) continue;
    if (routePts.some(([px, py]) => Math.hypot(px - x, py - y) < rad * 1.4 + 14)) continue;
    if (placed.some(q => Math.hypot(q.x - x, q.y - y) < q.rad + rad + 46)) continue;
    placed.push({x, y, rad});
  }
  placed.forEach(({x, y, rad}) => {
    const n = 12, pts = [];
    for (let j = 0; j < n; j++) {
      const a = Math.PI * 2 * j / n, rr = rad * (.72 + rand() * .45);
      pts.push([x + Math.cos(a) * rr * 1.35, y + Math.sin(a) * rr]);
    }
    el('path', {d: smooth(scaled(pts, [x, y], 1.55)), class: 'bp-islet-band'}, layer);
    el('path', {d: smooth(pts), class: 'bp-islet'}, layer);
    if (rad > 9 && rand() > .4) {
      const k = [x + (rand() - .5) * rad, y + (rand() - .5) * rad * .6];
      el('path', {d: smooth(scaled(pts, k, .45)), class: 'bp-islet-top'}, layer);
    }
  });
}

function run() {
  document.querySelectorAll('svg.editorial-atlas-desktop').forEach(svg => {
    if (svg.getBoundingClientRect().width) decorate(svg);
  });
}

const timer = setInterval(() => {
  run();
  if (document.querySelector('svg.editorial-atlas-desktop[data-bp-map]')) clearInterval(timer);
}, 400);
addEventListener('hashchange', () => setTimeout(() => {
  run();
  if (location.hash === '#map' || location.hash === '') document.querySelectorAll('svg.editorial-atlas-desktop').forEach(replayDoodle);
}, 300));
addEventListener('resize', () => setTimeout(run, 300));

// 모바일 월드맵 (사용자 결정 2026-12-14): PC 섬 지도를 좌우로 밀어 탐색하도록 감싸기
(function bpMobileRoute() {
  // 모바일(≤600): PC 섬 지도를 세로 항로로. 섬 순서대로 지그재그 배치하고 점선 항로를 그린다.
  const at = document.querySelector('#map .editorial-atlas');
  if (!at || !at.querySelector('.editorial-atlas-region')) { setTimeout(bpMobileRoute, 300); return; }
  if (at.parentElement.classList.contains('bp-mobile-route')) return;
  const wrap = document.createElement('div');
  wrap.className = 'bp-mobile-route';
  at.before(wrap); wrap.append(at);
  const NS = 'http://www.w3.org/2000/svg';
  const route = document.createElementNS(NS, 'svg');
  route.setAttribute('class', 'bp-route-line'); route.setAttribute('aria-hidden', 'true');
  at.prepend(route);
  const deco = document.createElement('div');
  deco.className = 'bp-route-deco'; deco.setAttribute('aria-hidden', 'true');
  deco.innerHTML = '<span class="bp-route-start">출항</span><span class="bp-route-compass"></span>';
  at.append(deco);
  const mq = matchMedia('(max-width: 600px)');
  function draw() {
    if (!mq.matches) { route.replaceChildren(); return; }
    borrowIslands();
    const box = at.getBoundingClientRect();
    const pts = [...at.querySelectorAll('.editorial-atlas-region')].map(r => {
      const b = r.getBoundingClientRect();
      return [b.left - box.left + b.width / 2, b.top - box.top + b.height / 2];
    });
    if (pts.length < 2) return;
    route.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    route.setAttribute('width', box.width); route.setAttribute('height', box.height);
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let k = 1; k < pts.length; k++) {
      const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], my = (y0 + y1) / 2;
      d += ` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`;
    }
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', 'bp-route-path');
    route.replaceChildren(sea(box, pts), path);
  }
  // 섬 그림을 PC 지도와 같게 (사용자 결정 2026-12-14): 숨은 PC 지도를 잠깐 그려 장식을 만든 뒤, 섬 그룹을 복제해 모바일 섬 자리에 넣는다.
  function borrowIslands() {
    const D = document.querySelector('svg.editorial-atlas-desktop');
    const slots = [...at.querySelectorAll('.editorial-atlas-region svg.video-island')];
    if (!D || slots.length < 7 || at.dataset.bpBorrowed) return;
    const st = D.style, saved = st.cssText;
    if (!D.getBoundingClientRect().width) {
      st.setProperty('display', 'block', 'important'); st.setProperty('position', 'fixed', 'important');
      st.setProperty('left', '-12000px', 'important'); st.setProperty('top', '0', 'important');
      st.setProperty('width', '1000px', 'important'); st.setProperty('height', '690px', 'important'); st.setProperty('visibility', 'hidden', 'important');
    }
    try {
      decorate(D);
      const lands = [...D.querySelectorAll('g.land-region')];
      if (lands.length < 7) return;
      const inv = D.getCTM().inverse();
      const defs = D.querySelector('defs');
      slots.forEach((M, r) => {
        const g = lands[r]; if (!g) return;
        const m = inv.multiply(g.getCTM());
        const b = g.getBBox();
        const xs = [b.x, b.x + b.width], ys = [b.y, b.y + b.height];
        const cs = xs.flatMap(x => ys.map(y => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]));
        const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0]));
        const y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1]));
        const sfx = '-m' + r;
        const dc = defs.cloneNode(true);
        dc.querySelectorAll('[id]').forEach(n => n.id += sfx);
        const gc = g.cloneNode(true);
        gc.setAttribute('transform', `matrix(${m.a} ${m.b} ${m.c} ${m.d} ${m.e} ${m.f})`);
        gc.removeAttribute('id');
        gc.querySelectorAll('[fill^="url(#"], [stroke^="url(#"]').forEach(n => {
          for (const a of ['fill', 'stroke']) { const v = n.getAttribute(a); if (v && v.startsWith('url(#')) n.setAttribute(a, v.replace(/\)$/, sfx + ')')); }
        });
        M.replaceChildren(dc, gc);
        const pad = 4;
        M.setAttribute('viewBox', `${(x0 - pad).toFixed(1)} ${(y0 - pad).toFixed(1)} ${(x1 - x0 + pad * 2).toFixed(1)} ${(y1 - y0 + pad * 2).toFixed(1)}`);
        M.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        M.classList.add('bp-map', 'bp-borrowed');
      });
      at.dataset.bpBorrowed = '1';
    } finally { st.cssText = saved; }
  }
  // 섬 사이 바다: 잔물결과 돛단배
  function sea(box, pts) {
    const layer = document.createElementNS(NS, 'g');
    layer.setAttribute('class', 'bp-route-sea');
    const rand = rng(2026);
    for (let k = 0; k < 26; k++) {
      const x = 18 + rand() * (box.width - 36), y = 30 + rand() * (box.height - 60);
      const w = document.createElementNS(NS, 'path');
      w.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)} q5 -4 10 0 t10 0`);
      layer.append(w);
    }
    if (pts.length > 4) {
      const a = pts[3], b = pts[4];
      const ship = document.createElementNS(NS, 'g');
      ship.setAttribute('class', 'bp-route-ship');
      ship.setAttribute('transform', `translate(${(box.width * .16).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)})`);
      ship.innerHTML = '<path d="M-16 4 H16 L10 12 H-10 Z"/><path d="M0 4 V-22"/><path class="sail" d="M1 -20 L14 0 H1 Z"/><path class="sail" d="M-1 -16 L-11 0 H-1 Z"/>';
      layer.append(ship);
    }
    return layer;
  }
  let t; const later = () => { clearTimeout(t); t = setTimeout(draw, 120); };
  addEventListener('resize', later); mq.addEventListener('change', later);
  new ResizeObserver(later).observe(at);
  addEventListener('hashchange', later);
  later();
})();
