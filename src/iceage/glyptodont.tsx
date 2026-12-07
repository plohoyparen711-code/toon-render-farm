// Глиптодонт (Glyptodon), кодом (12-04). Обведён деталями по эталону P11 в пикселях исходника (2469×1223):
// купол панциря из шестигранных щитков, хвост из колец с шипами-буграми, голова с костяной «шапкой»,
// короткие толстые лапы с тупыми когтями. Шаг — с неподвижными стопами (quadGait), лапы — 2-звенная IK.
// Снаружи — общие единицы: земля y = 0, x = 0 — середина туловища, высота ≈ 640.
import React from 'react';
import {Pt, OUTLINE, ik, seg, quadGait, Species} from './quad';

const G = {shell: '#c48a4a', shellS: '#a8733e', shellD: '#8f5f33', red: '#b46e48', hexLine: '#6e4426', hexHi: '#d7a463',
  skin: '#a87a55', skinS: '#8d6446', skinD: '#6f4f3a', far: '#7a5a43', face: '#a57756', nose: '#7d6c66', nail: '#e2c9a0', tail: '#c08a4c', knob: '#d9a560'};
const SW = 8.5;
const GROUND = 1213;

let uid = 0;
const U: React.FC<{d: string | string[]; fill: string; children?: React.ReactNode; clip?: boolean}> = ({d, fill, children, clip = true}) => {
  const id = React.useMemo(() => `gl${uid++}`, []);
  const ds = Array.isArray(d) ? d : [d];
  return (
    <g>
      {ds.map((p, i) => <path key={'o' + i} d={p} fill={OUTLINE} stroke={OUTLINE} strokeWidth={SW * 2} strokeLinejoin="round" />)}
      {ds.map((p, i) => <path key={'f' + i} d={p} fill={fill} />)}
      {clip ? <><clipPath id={id}>{ds.map((p, i) => <path key={i} d={p} />)}</clipPath><g clipPath={`url(#${id})`}>{children}</g></> : children}
    </g>
  );
};
const smooth = (pts: Pt[]) => {
  const n = pts.length, P = (i: number) => pts[(i + n) % n];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + 'Z';
};

// шестигранные щитки: сетка, чуть «дышащая» по размеру к краю купола
const hexes = (x0: number, y0: number, x1: number, y1: number, r: number, seed = 7) => {
  let s = seed; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const w = Math.sqrt(3) * r, h = 1.5 * r, out: {d: string; red: boolean; hi: boolean}[] = [];
  for (let j = 0, y = y0; y < y1 + r; j++, y += h) {
    for (let x = x0 + (j % 2 ? w / 2 : 0); x < x1 + w; x += w) {
      const q = r * 0.9;
      const pts = [0, 1, 2, 3, 4, 5].map((k) => { const a = (Math.PI / 3) * k + Math.PI / 6; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; });
      const v = rnd();
      out.push({d: 'M' + pts.join(' L') + 'Z', red: v < 0.05, hi: v > 0.93});
    }
  }
  return out;
};

const SHELL: Pt[] = [[1380, 18], [1600, 52], [1780, 140], [1910, 260], [1995, 380], [2040, 500], [2052, 620], [2040, 740], [2010, 830], [1900, 875], [1700, 905], [1500, 925],
  [1300, 930], [1100, 915], [930, 890], [790, 845], [690, 780], [640, 690], [622, 580], [640, 470], [700, 350], [790, 230], [920, 120], [1120, 48]];
const HEX_SHELL = hexes(600, 0, 2060, 940, 36, 11);
const Shell: React.FC = () => (
  <U d={smooth(SHELL)} fill={G.shell}>
    {/* тень снизу и сзади */}
    <path d="M600 560 C700 700 900 800 1200 840 C1500 870 1800 840 2060 760 L2060 960 L600 960 Z" fill={G.shellS} />
    <path d="M600 300 C640 500 700 700 820 860 L600 900 Z" fill={G.shellD} opacity={0.6} />
    <path d="M900 140 C1100 60 1400 40 1650 90" stroke={G.hexHi} strokeWidth={60} fill="none" strokeLinecap="round" opacity={0.35} />
    {HEX_SHELL.map((h, i) => <path key={i} d={h.d} fill={h.red ? G.red : h.hi ? G.hexHi : 'none'} opacity={h.red || h.hi ? 0.6 : 1} stroke={G.hexLine} strokeWidth={3.2} strokeLinejoin="round" />)}
    {/* край панциря — ряд мелких щитков */}
    <path d={smooth(SHELL.slice(8, 17).concat([[700, 760], [1300, 900], [2020, 800]]))} fill="none" stroke={G.hexLine} strokeWidth={4} opacity={0} />
  </U>
);

// хвост: телескоп из колец, у каждого кольца бугры-шипы; сустав у основания (650, 720)
const TB: Pt = [650, 700], TT: Pt = [12, 975];
const tailRings = () => {
  const d: Pt = [TT[0] - TB[0], TT[1] - TB[1]], L = Math.hypot(d[0], d[1]), t: Pt = [d[0] / L, d[1] / L], up: Pt = [t[1], -t[0]];
  const ax = (u: number): Pt => [TB[0] + d[0] * u, TB[1] + d[1] * u];
  const rad = (u: number) => 150 * (1 - u) + 22 * u;
  const P = (u: number, k: number): Pt => { const a = ax(u), r = rad(u) * k; return [a[0] + up[0] * r, a[1] + up[1] * r]; };
  const f = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  const N = 7, out: {d: string; knobs: {c: Pt; r: number}[]; side: {c: Pt; r: number}[]}[] = [];
  for (let i = N - 1; i >= 0; i--) {
    const a = (i / N) * 0.97, b = ((i + 1) / N) * 0.97 + 0.03, rb = rad(a);
    // кольцо от a (ближе к телу) до b (к кончику)
    const tA = P(a, 1.06), tB = P(b, 1.0), bB = P(b, -1.0), bA = P(a, -1.06);
    const capB = ax(b + 0.025), capA = ax(a - 0.02);
    const dd = `M${f(tA)} L${f(tB)} Q${f([capB[0], capB[1]])} ${f(bB)} L${f(bA)} Q${f([capA[0] + up[0] * 0, capA[1]])} ${f(tA)} Z`;
    const m = (a + b) / 2;
    const knobs = [0.3, 0.75].map((k) => ({c: P(a + (b - a) * k, 1.02), r: rb * 0.24 + 6}));
    const side = [{c: P(m, 0.35), r: rb * 0.2 + 5}, {c: P(m, -0.3), r: rb * 0.18 + 5}];
    out.push({d: dd, knobs, side});
  }
  return out;
};
const TAIL_RINGS = tailRings();
const Tail: React.FC<{a: number}> = ({a}) => (
  <g transform={`rotate(${a} 650 720)`}>
    {TAIL_RINGS.map((r, i) => (
      <g key={i}>
        <U d={[r.d, ...r.knobs.map((k) => `M${k.c[0] - k.r} ${k.c[1]} a${k.r} ${k.r} 0 1 0 ${k.r * 2} 0 a${k.r} ${k.r} 0 1 0 ${-k.r * 2} 0 Z`)]} fill={G.tail}>
          <path d={r.d} fill={G.shellS} opacity={0.0} />
        </U>
        {r.side.map((k, j) => (
          <g key={j}>
            <ellipse cx={k.c[0]} cy={k.c[1]} rx={k.r * 1.1} ry={k.r} fill={G.knob} stroke={OUTLINE} strokeWidth={5} />
            <path d={`M${k.c[0] - k.r * 0.6} ${k.c[1] - k.r * 0.2} q${k.r * 0.5} ${-k.r * 0.6} ${k.r * 1.1} ${-k.r * 0.1}`} stroke="#f0c98a" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {r.knobs.map((k, j) => <path key={j} d={`M${k.c[0] - k.r * 0.5} ${k.c[1] - k.r * 0.3} q${k.r * 0.4} ${-k.r * 0.5} ${k.r} ${-k.r * 0.1}`} stroke="#f0c98a" strokeWidth={5} fill="none" strokeLinecap="round" />)}
      </g>
    ))}
  </g>
);
// лапа: бедро/плечо → колено/локоть → голеностоп, стопа с тупыми когтями
const FOOT = (P: Pt, w: number) => {
  const [x, y] = P;
  return `M${x - w * 0.45} ${y} C${x - w * 0.5} ${y - 50} ${x - w * 0.3} ${y - 95} ${x - w * 0.05} ${y - 100} C${x + w * 0.25} ${y - 100} ${x + w * 0.45} ${y - 60} ${x + w * 0.55} ${y - 20} L${x + w * 0.56} ${y} Z`;
};
const Leg: React.FC<{root: Pt; P: Pt; lift: number; hind: boolean; far?: boolean}> = ({root, P, lift, hind, far}) => {
  const p: Pt = [P[0], P[1] - lift];
  const mid: Pt = [p[0] - 20 + (hind ? lift * 0.3 : -lift * 0.2), p[1] - 100];
  const knee = ik(root, mid, hind ? 150 : 140, hind ? 145 : 140, hind ? 1 : -1);
  const fill = far ? G.far : G.skin, w = hind ? 270 : 260;
  return (
    <g>
      <U d={[seg(root, knee, 250, 200, 18, 14), seg(knee, mid, 200, 170, 10, 8), FOOT(p, w)]} fill={fill} clip={false}>
        {!far && <path d={`M${(knee[0] + 30).toFixed(0)} ${(knee[1] + 20).toFixed(0)} q-20 40 -16 90`} stroke={G.skinS} strokeWidth={22} fill="none" strokeLinecap="round" />}
      </U>
      {[0, 1, 2, 3].map((i) => {
        const x = p[0] + w * (0.05 + i * 0.15), y = p[1] - 8 - (i === 3 ? 10 : 0);
        return <path key={i} d={`M${x - 16} ${y} C${x - 16} ${y - 34} ${x + 22} ${y - 36} ${x + 26} ${y} Z`} fill={far ? '#b9a07c' : G.nail} stroke={OUTLINE} strokeWidth={5} strokeLinejoin="round" />;
      })}
    </g>
  );
};

// голова, сустав у шеи (2050, 760)
const HEAD: Pt[] = [[2050, 600], [2150, 538], [2262, 560], [2362, 640], [2422, 712], [2452, 772], [2448, 812], [2420, 842], [2370, 868], [2290, 900], [2190, 935], [2100, 925], [2046, 880], [2030, 760]];
const CAP: Pt[] = [[2040, 600], [2150, 532], [2268, 556], [2370, 636], [2430, 712], [2456, 770], [2420, 752], [2330, 716], [2230, 680], [2130, 650], [2050, 650]];
const HEX_CAP = hexes(2030, 520, 2460, 780, 20, 3);
const Head: React.FC<{a: number; blink: boolean}> = ({a, blink}) => (
  <g transform={`rotate(${a} 2050 760)`}>
    <U d={smooth(HEAD)} fill={G.face}>
      <path d="M2040 820 C2120 880 2220 900 2320 880 L2460 840 L2460 960 L2030 960 Z" fill={G.skinS} />
      <path d={smooth([[2210, 700], [2270, 690], [2320, 720], [2300, 750], [2240, 752], [2205, 730]])} fill={G.skinS} opacity={0.7} />
      <path d="M2380 860 C2340 846 2300 840 2260 846" stroke={OUTLINE} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M2090 760 C2100 800 2120 830 2150 850" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
    </U>
    {/* костяная шапка */}
    <U d={smooth(CAP)} fill={G.shell}>
      {HEX_CAP.map((h, i) => <path key={i} d={h.d} fill="none" stroke={G.hexLine} strokeWidth={2.6} />)}
    </U>
    {/* нос */}
    <path d={smooth([[2412, 760], [2446, 762], [2462, 790], [2450, 822], [2420, 830], [2400, 806], [2402, 778]])} fill={G.nose} stroke={OUTLINE} strokeWidth={6} />
    <ellipse cx={2428} cy={796} rx={9} ry={13} fill="#3a2e2a" transform="rotate(-20 2428 796)" />
    {/* глаз */}
    {blink ? <path d="M2252 724 q16 7 32 0" stroke={OUTLINE} strokeWidth={6} fill="none" strokeLinecap="round" />
      : <g><ellipse cx={2268} cy={720} rx={17} ry={15} fill="#2a1a10" /><circle cx={2272} cy={714} r={5} fill="#f3e7d4" /></g>}
    {/* ухо */}
    <U d={smooth([[2090, 640], [2096, 590], [2118, 566], [2150, 600], [2152, 650], [2120, 668]])} fill={G.face}>
      <path d={smooth([[2104, 636], [2110, 600], [2124, 588], [2140, 612], [2138, 644], [2120, 652]])} fill={G.skinD} />
    </U>
  </g>
);

// параметры шага (в пикселях эталона); тело не наклоняется, лапы короткие
const GAIT_SP = {rest: {hn: 900, fn: 1650, hf: 1240, ff: 1880}, gait: {T: 1.8, S: 200, liftH: 34, liftF: 38}} as unknown as Species;
const HIP_N: Pt = [880, 860], HIP_F: Pt = [1180, 870], SH_N: Pt = [1600, 870], SH_F: Pt = [1800, 860];

export type GlyptoPose = {legs: ReturnType<typeof quadGait>['legs']; dy: number; head: number; tail: number; blink: boolean};
export const glyptoGait = (tau: number, walking: boolean) => {
  const g = quadGait(GAIT_SP, walking ? tau : 0);
  const cyc = (tau / g.T) * Math.PI * 2;
  return {bx: g.bx, p: {legs: g.legs, dy: g.dy * 1.5, head: walking ? Math.sin(cyc * 2) * 1.5 : 0, tail: walking ? Math.sin(cyc) * 3 : 0, blink: false} as GlyptoPose};
};

export const GlyptoArt: React.FC<{p: GlyptoPose}> = ({p}) => {
  const L = p.legs, P = (k: keyof typeof L): Pt => [L[k].paw[0], GROUND];
  const lift = (k: keyof typeof L) => L[k].lift;
  const dy = p.dy, up = (q: Pt): Pt => [q[0], q[1] + dy];
  return (
    <g transform="scale(0.5307) translate(-1390.6 -1213.9)">
      <Leg root={up(HIP_F)} P={P('hf')} lift={lift('hf')} hind far />
      <Leg root={up(SH_F)} P={P('ff')} lift={lift('ff')} hind={false} far />
      <g transform={`translate(0 ${dy})`}>
        <ellipse cx={1300} cy={900} rx={560} ry={70} fill={G.skinD} stroke={OUTLINE} strokeWidth={SW} />
        <Tail a={p.tail} />
      </g>
      <Leg root={up(HIP_N)} P={P('hn')} lift={lift('hn')} hind />
      <Leg root={up(SH_N)} P={P('fn')} lift={lift('fn')} hind={false} />
      <g transform={`translate(0 ${dy})`}>
        <Head a={p.head} blink={p.blink} />
        <Shell />
      </g>
    </g>
  );
};
