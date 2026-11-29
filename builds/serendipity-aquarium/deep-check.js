// 더 깊이 ①②: 따라 하는 방식·모이는 방식을 바꾼 변형 팀을 게임과 같은 규칙(섞기 켬, 80라운드)으로 비교
// 실행: node deep1.js [지형 수]
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const popcount = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const N = 20, K = 5, PEOPLE = 60, ROUNDS = 80, ALL = (1 << N) - 1;
function makeNK(rng) {
  const table = [];
  for (let i = 0; i < N; i++) { const t = new Float64Array(1 << (K + 1)); for (let j = 0; j < t.length; j++) t[j] = rng(); table.push(t); }
  const raw = s => { let sum = 0; for (let i = 0; i < N; i++) { let idx = 0; for (let k = 0; k <= K; k++) idx = (idx << 1) | ((s >>> ((i + k) % N)) & 1); sum += table[i][idx]; } return sum / N; };
  let max = 0; for (let s = 0; s <= ALL; s++) { const v = raw(s); if (v > max) max = v; }
  const cache = new Map();
  return x => { let v = cache.get(x); if (v === undefined) { v = Math.pow(raw(x) / max, 8); cache.set(x, v); } return v; };
}
function makeNet(kind, rng) {
  const nb = Array.from({ length: PEOPLE }, () => []);
  const link = (a, b) => { if (a !== b && !nb[a].includes(b)) { nb[a].push(b); nb[b].push(a); } };
  if (kind === 'full') for (let a = 0; a < PEOPLE; a++) for (let b = a + 1; b < PEOPLE; b++) link(a, b);
  if (kind === 'line') for (let a = 0; a + 1 < PEOPLE; a++) link(a, a + 1);
  if (kind === 'rooms') {
    for (let a = 0; a < PEOPLE; a++) for (let b = a + 1; b < PEOPLE; b++) if (Math.floor(a / 6) === Math.floor(b / 6)) link(a, b);
    for (let r = 0; r < 10; r++) link(r * 6, ((r + 1) % 10) * 6 + 1 + Math.floor(rng() * 5));
  }
  return nb;
}
/** 이번 라운드 이웃: 기본은 고정 연결망, 변형은 라운드마다 새로 짠다 */
function neighbors(def, nb, rng, t) {
  if (def.meet === 'groups') { // 모일 때마다 무작위 6명 조
    const order = [...Array(PEOPLE).keys()].sort(() => rng() - 0.5), g = Array.from({ length: PEOPLE }, () => []);
    for (let i = 0; i < PEOPLE; i += 6) { const grp = order.slice(i, i + 6); for (const a of grp) g[a] = grp.filter(b => b !== a); }
    return g;
  }
  if (def.meet === 'pairs') { // 매 라운드 무작위 2명만 본다
    return Array.from({ length: PEOPLE }, (_, a) => { const s = new Set(); while (s.size < 2) { const b = Math.floor(rng() * PEOPLE); if (b !== a) s.add(b); } return [...s]; });
  }
  return nb;
}
function isConnected(def, t) {
  if (def.start && t < def.start) return false; // 첫 모임 늦추기
  return !def.rh || t % def.rh === def.rh - 1;
}
/** 게임 stepTeam과 같은 순서(섞기 → 따라 하기 → 혼자 궁리). copy 옵션만 다르다 */
function step(T, t) {
  const { f, rng, def } = T, sol = T.sol, sc = sol.map(f), next = sol.slice();
  const connected = isConnected(def, t), nb = connected ? neighbors(def, T.nb, rng, t) : T.nb;
  for (let a = 0; a < PEOPLE; a++) {
    let best = -1;
    if (connected) for (const b of nb[a]) if (best < 0 || sc[b] > sc[best]) best = b;
    if (connected && nb[a].length) {
      const b = nb[a][Math.floor(rng() * nb[a].length)], diff = popcount(sol[a] ^ sol[b]);
      if (diff >= 4 && diff <= 12) {
        let mask = 0; for (let i = 0; i < N; i++) if (rng() < 0.5) mask |= 1 << i;
        const child = (sol[a] & mask) | (sol[b] & ~mask & ALL), fc = f(child);
        if (fc > sc[a] && fc > sc[b] && (best < 0 || fc > sc[best])) { next[a] = child; continue; }
      }
    }
    if (best >= 0 && sc[best] > sc[a]) {
      if (def.copy === 'half') { // 다른 스위치 중 절반만 가져와 보고, 나아지면 채택
        let mask = 0; for (let i = 0; i < N; i++) if (rng() < 0.5) mask |= 1 << i;
        const diffBits = sol[a] ^ sol[best], child = sol[a] ^ (diffBits & mask);
        if (f(child) > sc[a]) { next[a] = child; continue; }
      } else if (def.copy === 'sometimes') { // 30% 확률로만 통째로 따라 한다
        if (rng() < 0.3) { next[a] = sol[best]; continue; }
      } else { next[a] = sol[best]; continue; }
    }
    const c = sol[a] ^ (1 << Math.floor(rng() * N)); if (f(c) > sc[a]) next[a] = c;
  }
  T.sol = next;
  const s = next.map(f);
  T.hist.push({ mean: s.reduce((x, y) => x + y) / PEOPLE, distinct: new Set(next).size });
}
const BASE = [
  { id: 'A', kind: 'none' }, { id: 'B', kind: 'full' }, { id: 'C', kind: 'line' }, { id: 'D', kind: 'rooms' }, { id: 'E', kind: 'full', rh: 5 },
];
const VARIANTS = [
  { id: 'E·절반만', kind: 'full', rh: 5, copy: 'half' },
  { id: 'E·가끔만', kind: 'full', rh: 5, copy: 'sometimes' },
  { id: 'B·절반만', kind: 'full', copy: 'half' },
  { id: 'B·가끔만', kind: 'full', copy: 'sometimes' },
  { id: 'E·작은조', kind: 'full', rh: 5, meet: 'groups' },
  { id: 'E·늦게첫모임', kind: 'full', rh: 5, start: 20 },
  { id: 'E·10라운드마다', kind: 'full', rh: 10 },
  { id: '매번 2명 랜덤', kind: 'full', meet: 'pairs' },
  { id: 'E·작은조+절반만', kind: 'full', rh: 5, meet: 'groups', copy: 'half' },
];
const SEEDS = +(process.argv[2] || 60), CUTS = [5, 10, 20, 40, 80];
const ALLT = [...BASE, ...VARIANTS], stat = Object.fromEntries(ALLT.map(d => [d.id, { mean: CUTS.map(() => 0), kinds: CUTS.map(() => 0), win: 0, beatC: 0, beatOrig: 0 }]));
for (let s = 0; s < SEEDS; s++) {
  const seed = 9000 + s, f = makeNK(mulberry32(seed)), r0 = mulberry32(seed + 1e6);
  const start = Array.from({ length: PEOPLE }, () => Math.floor(r0() * (ALL + 1)));
  const fin = {};
  for (const def of ALLT) {
    const rng = mulberry32(seed * 7 + def.id.length * 131 + def.id.charCodeAt(0));
    const T = { def, f, rng, nb: makeNet(def.kind, rng), sol: start.slice(), hist: [] };
    for (let t = 0; t < ROUNDS; t++) step(T, t);
    CUTS.forEach((c, k) => { stat[def.id].mean[k] += T.hist[c - 1].mean / SEEDS; stat[def.id].kinds[k] += T.hist[c - 1].distinct / SEEDS; });
    fin[def.id] = T.hist[ROUNDS - 1].mean;
  }
  // 원래 다섯 팀 중 우승, 변형은 'E 자리에 대신 나갔다면' 우승했나
  const baseMax = id => Math.max(...BASE.filter(d => d.id !== id && d.id !== 'E').map(d => fin[d.id]));
  for (const def of BASE) if (fin[def.id] === Math.max(...BASE.map(d => fin[d.id]))) stat[def.id].win++;
  for (const def of VARIANTS) if (fin[def.id] > baseMax(def.id)) stat[def.id].win++;
  for (const def of ALLT) if (fin[def.id] > fin.C) stat[def.id].beatC++;
  for (const def of VARIANTS) { const o = def.id[0] === "B" ? "B" : "E"; if (fin[def.id] > fin[o]) stat[def.id].beatOrig++; } // 원래 팀(B 또는 E)보다 높았나
  if ((s + 1) % 10 === 0) console.error(`지형 ${s + 1}/${SEEDS}`);
}
console.log(`지형 ${SEEDS}개. 평균 점수(라운드 ${CUTS.join('/')}) | 서로 다른 레시피 수 | 우승(변형은 E 대신 나갔을 때) | C보다 높았던 횟수`);
for (const d of ALLT) { const x = stat[d.id]; console.log(d.id.padEnd(16) + x.mean.map(v => v.toFixed(3)).join(' ') + ' | ' + x.kinds.map(v => v.toFixed(0).padStart(2)).join(' ') + ` | 우승 ${x.win} | C보다 높음 ${x.beatC} | 원래 팀보다 높음 ${x.beatOrig}`); }
