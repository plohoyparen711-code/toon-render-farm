// 27.11 — стиль по референсу (youtu.be/eS1zZKHFzwE): плоские приглушённые заливки, ровный чёрный контур «от руки»,
// перспектива простыми большими плоскостями, детали — конструкцией и предметами (без кирпичиков/черепицы поштучно),
// тёмно-серые силуэты на переднем плане, локальные мягкие ореолы света, подпись-дата в углу.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {mix} from '../en01/shots1';
import {Roundie, RLook, RAct, FaceCtx} from '../en03/round';
import {LK} from './FxTest';
import {Cam, Item, V3, makeCam, plane, wall, billboard, poly, Scene3, rightOf, norm, Cam3} from '../cam3d';

export const INKF = '#1c1a20', LWF = 5;
const R = (s: string) => random(s);
const sh = (c: string, k = 0.18) => mix(c, '#14101c', k);
const lt = (c: string, k = 0.15) => mix(c, '#fff6e4', k);

/* ---------- примитивы ---------- */
export const P = (C: Cam, key: string, pts: V3[], fill: string, sw = LWF, extra: React.SVGProps<SVGPathElement> = {}) => {
  const d = poly(C, pts);
  return d ? <path key={key} d={d} fill={fill} stroke={INKF} strokeWidth={sw} strokeLinejoin="round" {...extra} /> : null;
};
const zOf = (C: Cam, pts: V3[]) => pts.reduce((s, p) => s + C.toCam(p)[2], 0) / pts.length;
const vis = (C: Cam, n: V3, p: V3) => n[0] * (C.c.pos[0] - p[0]) + n[1] * (C.c.pos[1] - p[1]) + n[2] * (C.c.pos[2] - p[2]) > 0;
// коробка с видимыми гранями
export const box = (C: Cam, id: string, x: [number, number], y: [number, number], z: [number, number], c: {front: string; side?: string; top?: string}, sw = LWF): (Item | null)[] => {
  const [x0, x1] = x, [y0, y1] = y, [z0, z1] = z;
  const faces: [V3, V3[], string][] = [
    [[0, 0, -1], [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], c.front],
    [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c.front],
    [[-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], c.side ?? sh(c.front)],
    [[1, 0, 0], [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], c.side ?? sh(c.front)],
    [[0, 1, 0], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], c.top ?? lt(c.front)],
  ];
  const els = faces.filter(([n, pts]) => vis(C, n, pts[0])).map(([, pts, col], i) => P(C, `${id}${i}`, pts, col, sw));
  const zc = C.toCam([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2])[2];
  return [{z: zc, el: <g key={id}>{els}</g>}];
};
// арка-окно на вертикальной стене x = const (или z = const): контур по точкам
export const archPts = (axis: 'x' | 'z', k: number, c: number, yb: number, w: number, hRect: number, n = 10): V3[] => {
  const pts: [number, number][] = [[c - w / 2, yb], [c + w / 2, yb], [c + w / 2, yb + hRect]];
  for (let i = 1; i < n; i++) { const a = (i / n) * Math.PI; pts.push([c + (w / 2) * Math.cos(a), yb + hRect + (w / 2) * Math.sin(a)]); }
  pts.push([c - w / 2, yb + hRect]);
  return pts.map(([u, y]) => (axis === 'x' ? [k, y, u] : [u, y, k]) as V3);
};

/* ---------- плоский фасад (локально: земля y=0, x 0..w) ---------- */
export type FlatSpec = {w: number; h: number; floors: number; wall: string; roof: string; kind: 'timber' | 'stone' | 'plaster'; door?: number; shutters?: string; sign?: boolean};
export const FlatFacade: React.FC<{id: string; s: FlatSpec; night?: boolean; litK?: number}> = ({id, s, night, litK = 0.5}) => {
  const {w, h, floors, wall: wc, roof, kind} = s;
  const fh = h / floors, rh = Math.min(w * 0.55, h * 0.55), nW = Math.max(1, Math.round(w / 115));
  const beam = '#4a3428';
  const glass = (lit: boolean) => (lit ? '#efd08a' : night ? '#2c3350' : '#94aab6');
  return (
    <g strokeLinejoin="round">
      {/* крыша-фронтон и труба */}
      <rect x={w * 0.68} y={-h - rh * 0.95} width={36} height={rh * 0.7} fill="#7a4a3c" stroke={INKF} strokeWidth={LWF} />
      <rect x={w * 0.68 - 6} y={-h - rh * 0.95 - 12} width={48} height={12} fill="#5a3a30" stroke={INKF} strokeWidth={4} />
      <path d={`M ${-18} ${-h + 4} L ${w / 2} ${-h - rh} L ${w + 18} ${-h + 4} Z`} fill={roof} stroke={INKF} strokeWidth={LWF} />
      {[0.3, 0.55, 0.8].map((u) => <path key={u} d={`M ${w / 2 - (w / 2 + 18) * u} ${-h - rh + rh * u} L ${w / 2 + (w / 2 + 18) * u} ${-h - rh + rh * u}`} stroke={sh(roof, 0.3)} strokeWidth={3} />)}
      {/* стена */}
      <rect x={0} y={-h} width={w} height={h} fill={wc} stroke={INKF} strokeWidth={LWF} />
      <rect x={0} y={-h} width={w} height={22} fill="#000" opacity={0.16} />
      {kind === 'stone' && Array.from({length: 9}, (_, i) => { const bx = R(`${id}bx${i}`) * (w - 60), by = -20 - R(`${id}by${i}`) * (h - 60); return <rect key={i} x={bx} y={by} width={44} height={22} fill="none" stroke={sh(wc, 0.3)} strokeWidth={2.5} />; })}
      {kind === 'stone' && [0, w - 24].map((qx) => Array.from({length: Math.floor(h / 60)}, (_, r) => <rect key={`${qx}${r}`} x={qx} y={-56 - r * 60} width={24} height={50} fill={lt(wc, 0.12)} stroke={INKF} strokeWidth={2.5} />))}
      {kind === 'timber' && <g>
        {Array.from({length: floors + 1}, (_, k) => <rect key={k} x={0} y={-k * fh - 10} width={w} height={12} fill={beam} stroke={INKF} strokeWidth={3} />)}
        {Array.from({length: floors}, (_, k) => Array.from({length: nW + 1}, (_, i) => <rect key={`${k}${i}`} x={(i * w) / nW - (i === nW ? 12 : 0)} y={-(k + 1) * fh} width={12} height={fh} fill={beam} stroke={INKF} strokeWidth={3} />))}
        {Array.from({length: floors - 1}, (_, k) => Array.from({length: nW}, (_, i) => <path key={`d${k}${i}`} d={`M ${(i * w) / nW + 10} ${-(k + 1) * fh - 10} L ${((i + 0.5) * w) / nW} ${-(k + 1) * fh - fh * 0.32}`} stroke={beam} strokeWidth={9} />))}
      </g>}
      {/* окна */}
      {Array.from({length: floors}, (_, fl) => Array.from({length: nW}, (_, i) => {
        const cx = ((i + 0.5) * w) / nW, cy = -fl * fh - fh * 0.55;
        if (fl === 0 && s.door !== undefined && Math.abs(cx - s.door * w) < w / nW * 0.6) return null;
        const ww = Math.min(54, (w / nW) * 0.48), wh = Math.min(fh * 0.5, 84), lit = !!night && R(`${id}l${fl}${i}`) < litK;
        return <g key={`${fl}${i}`}>
          {s.shutters && fl > 0 && [-1, 1].map((sd) => <rect key={sd} x={sd < 0 ? cx - ww / 2 - ww * 0.48 - 2 : cx + ww / 2 + 2} y={cy - wh / 2} width={ww * 0.48} height={wh} fill={s.shutters} stroke={INKF} strokeWidth={3} />)}
          <rect x={cx - ww / 2} y={cy - wh / 2} width={ww} height={wh} fill={glass(lit)} stroke={INKF} strokeWidth={4} />
          <path d={`M ${cx} ${cy - wh / 2} V ${cy + wh / 2} M ${cx - ww / 2} ${cy - wh * 0.05} H ${cx + ww / 2}`} stroke={INKF} strokeWidth={3} />
          <rect x={cx - ww / 2 - 6} y={cy + wh / 2} width={ww + 12} height={8} fill={lt(wc, 0.25)} stroke={INKF} strokeWidth={3} />
        </g>;
      }))}
      {s.door !== undefined && (() => { const dx = s.door * w, dw = 64, dh = 128; return <g>
        <path d={`M ${dx - dw / 2} 0 V ${-dh + dw / 2} A ${dw / 2} ${dw / 2} 0 0 1 ${dx + dw / 2} ${-dh + dw / 2} V 0 Z`} fill="#5a3a2a" stroke={INKF} strokeWidth={LWF} />
        <path d={`M ${dx} ${-dh} V 0`} stroke={INKF} strokeWidth={2.5} /><circle cx={dx + 18} cy={-dh * 0.45} r={4} fill={INKF} />
      </g>; })()}
      <rect x={-2} y={-18} width={w + 4} height={18} fill={sh(wc, 0.35)} stroke={INKF} strokeWidth={4} />
    </g>
  );
};

// дом-коробка в плоском стиле: фасад + боковые стены + скаты
export const flatHouse = (C: Cam, id: string, n: V3, origin: V3, D: number, s: FlatSpec, night: boolean): (Item | null)[] => {
  const U = rightOf(n), back: V3 = [-n[0], 0, -n[2]];
  const rh = Math.min(s.w * 0.55, s.h * 0.55);
  const out: (Item | null)[] = [wall(C, `${id}F`, origin, n, [-30, -(s.h + rh + 60), s.w + 30, 10], <FlatFacade id={id} s={s} night={night} />, {zBias: -4, maxCells: 12})];
  const pR: V3 = [origin[0] + U[0] * s.w, 0, origin[2] + U[2] * s.w];
  const side = (k: string) => <g><rect x={0} y={-s.h} width={D} height={s.h} fill={sh(s.wall, 0.2)} stroke={INKF} strokeWidth={LWF} />{[0.35, 0.7].map((u) => <rect key={u} x={D * u - 20} y={-s.h * 0.62} width={40} height={60} fill={night ? '#252b44' : '#7e93a0'} stroke={INKF} strokeWidth={4} />)}<rect x={0} y={-18} width={D} height={18} fill={sh(s.wall, 0.4)} stroke={INKF} strokeWidth={4} /></g>;
  out.push(wall(C, `${id}SA`, [origin[0] + back[0] * D, 0, origin[2] + back[2] * D], [-U[0], 0, -U[2]], [0, -s.h, D, 0], side(`${id}a`), {maxCells: 8}));
  out.push(wall(C, `${id}SB`, pR, U, [0, -s.h, D, 0], side(`${id}b`), {maxCells: 8}));
  const mid: V3 = [origin[0] + U[0] * s.w / 2, s.h + rh, origin[2] + U[2] * s.w / 2];
  const half = s.w / 2 + 18, L = Math.hypot(rh, half);
  const roofDraw = <g><rect x={0} y={0} width={D} height={L} fill={sh(s.roof, 0.08)} stroke={INKF} strokeWidth={LWF} />{[0.33, 0.66].map((u) => <path key={u} d={`M 0 ${L * u} H ${D}`} stroke={sh(s.roof, 0.35)} strokeWidth={3} />)}</g>;
  const vdA = norm([-U[0] * half, -rh, -U[2] * half]), vdB = norm([U[0] * half, -rh, U[2] * half]);
  out.push(plane(C, `${id}RA`, [mid[0] + back[0] * D, mid[1], mid[2] + back[2] * D], [-back[0], 0, -back[2]], vdA, [0, 0, D, L], roofDraw, {maxCells: 8}));
  out.push(plane(C, `${id}RB`, mid, back, vdB, [0, 0, D, L], roofDraw, {maxCells: 8}));
  return out;
};

/* ---------- люди ---------- */
export const person = (C: Cam, id: string, f: number, at: V3, look: RLook, act: RAct, o: {facing?: 1 | -1; back?: boolean; sil?: boolean; k?: number} = {}) =>
  billboard(C, id, at, o.k ?? 0.2, <g filter={o.sil ? 'url(#silF)' : undefined}><ellipse cx={0} cy={4} rx={120} ry={20} fill="#000" opacity={0.22} /><Roundie f={f} id={id} act={act} look={look} facing={o.facing ?? 1} back={o.back} /></g>);

/* ---------- рамка кадра: «рука», силуэты, свет, подпись ---------- */
export const FlatFrame: React.FC<{night?: boolean; caption?: string; children: React.ReactNode}> = ({night, caption, children}) => (
  <AbsoluteFill style={{background: '#121018'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <filter id="wobF" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={1} seed={7} /><feDisplacementMap in="SourceGraphic" scale={2.2} xChannelSelector="R" yChannelSelector="G" /></filter>
        <filter id="silF" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0.06 0.14 0.03 0 0.16  0.06 0.14 0.03 0 0.16  0.07 0.15 0.04 0 0.19  0 0 0 1 0" /></filter>
        <radialGradient id="vigF" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={night ? 0.4 : 0.22} /></radialGradient>
      </defs>
      <g filter="url(#wobF)"><FaceCtx.Provider value="stern">{children}</FaceCtx.Provider></g>
      <rect width={1920} height={1080} fill="url(#vigF)" />
      {caption && <text x={90} y={120} fontFamily="'Caveat', cursive" fontWeight={700} fontSize={84} fill="#ffffff" stroke={INKF} strokeWidth={9} paintOrder="stroke">{caption}</text>}
    </svg>
  </AbsoluteFill>
);
export const glow = (x: number, y: number, r: number, c: string, k: number, id: string) => <g key={id}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={k} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>;

/* ================= пилотные кадры ================= */
const ST: RLook = {...LK.student, hat: 'mortar', build: 'tall'};
const S2: RLook = {...LK.student2, build: 'stout'};
const MS: RLook = {skin: '#f0d0b0', hair: '#e8e4dc', cloth: '#4a3a5a', trim: '#d8a030', hairStyle: 'short', dress: 'robe', beard: 'full', build: 'stout', nose: 'big'};
const CROWD: RLook[] = [LK.student, LK.student2, {...LK.student, hair: '#d8b070', cloth: '#2a3a2e'},{...LK.student, hair: '#2a2420'}, {...LK.student2, hair: '#6a4a2a'}];

// небо + земля по горизонту
const skyFlat = (C: Cam, night: boolean, f: number): Item[] => {
  const hz = C.horizon;
  return [{z: 1e9, el: <g key="sky">
    <defs><linearGradient id="skF" gradientUnits="userSpaceOnUse" x1={0} y1={hz - 900} x2={0} y2={hz}><stop offset="0" stopColor={night ? '#1a2040' : '#5a5a8a'} /><stop offset="0.6" stopColor={night ? '#2a3058' : '#b0788a'} /><stop offset="1" stopColor={night ? '#4a4a6e' : '#e8a87a'} /></linearGradient></defs>
    <rect x={-50} y={-50} width={2020} height={Math.max(0, hz + 300)} fill="url(#skF)" />
    {night && Array.from({length: 40}, (_, i) => <circle key={i} cx={R(`sx${i}`) * 1920} cy={R(`sy${i}`) * (hz - 120)} r={1.6 + R(`sr${i}`) * 1.4} fill="#f4f0e0" opacity={0.45 + 0.25 * Math.sin(f / 10 + i)} />)}
    {[[300, 170, 1], [1350, 120, 0.8]].map(([x, y, s], i) => <path key={i} d={`M ${x - 150 * s} ${y + 30 * s} Q ${x - 140 * s} ${y - 10 * s} ${x - 80 * s} ${y} Q ${x - 40 * s} ${y - 50 * s} ${x + 20 * s} ${y - 10 * s} Q ${x + 90 * s} ${y - 30 * s} ${x + 150 * s} ${y + 30 * s} Z`} fill={night ? '#343a62' : '#d89a92'} stroke={INKF} strokeWidth={4} />)}
    {night && <><circle cx={1600} cy={150} r={44} fill="#f2eedc" stroke={INKF} strokeWidth={4} /></>}
  </g>}, {z: 9e8, el: <rect key="gnd" x={-50} y={hz} width={2020} height={Math.max(0, 1130 - hz)} fill={night ? '#3a3a4c' : '#8a7a6e'} />}];
};

const HOUSES: FlatSpec[] = [
  {w: 330, h: 470, floors: 3, wall: '#d8c8a8', roof: '#5a4a52', kind: 'timber'},
  {w: 260, h: 420, floors: 3, wall: '#b8ac98', roof: '#7a4436', kind: 'stone', door: 0.5, shutters: '#4a6a5a'},
  {w: 300, h: 450, floors: 3, wall: '#c89a7a', roof: '#4a4a5e', kind: 'plaster', door: 0.3},
  {w: 320, h: 400, floors: 3, wall: '#d4c4a0', roof: '#6a3e38', kind: 'timber'},
  {w: 280, h: 440, floors: 3, wall: '#a8a090', roof: '#5a4a52', kind: 'stone', door: 0.5},
];
const street = (C: Cam, night: boolean, f: number): (Item | null)[] => {
  const out: (Item | null)[] = [...skyFlat(C, night, f)];
  // мостовая: один тон + редкие камни
  const gr: React.ReactNode[] = [P(C, 'road', [[-430, 0, -600], [430, 0, -600], [430, 0, 2600], [-430, 0, 2600]], night ? '#4a4858' : '#9a8e80', 0)];
  for (let i = 0; i < 70; i++) { const x = -400 + R(`cx${i}`) * 800, z = -300 + R(`cz${i}`) * 2600; gr.push(P(C, `st${i}`, [[x, 0, z], [x + 40, 0, z], [x + 40, 0, z + 26], [x, 0, z + 26]], night ? '#55536a' : '#a89c8e', 2.5)); }
  out.push({z: 5e8, el: <g key="gr">{gr}</g>});
  let z = -200;
  HOUSES.forEach((s, i) => { out.push(...flatHouse(C, `fl${i}`, [1, 0, 0], [-430, 0, z], 400, s, night)); z += s.w + (i % 2 ? 50 : 0); });
  z = -150;
  [...HOUSES].reverse().forEach((s, i) => { out.push(...flatHouse(C, `fr${i}`, [-1, 0, 0], [430, 0, z + s.w], 400, s, night)); z += s.w + (i % 2 ? 0 : 60); });
  [[-1, 0, 'stone'], [0, 1, 'plaster'], [1, 2, 'timber']].forEach(([k, i]) => out.push(...flatHouse(C, `fe${i}`, [0, 0, -1], [(k as number) * 330 - 165, 0, 1700], 300, HOUSES[(i as number) + 1], night)));
  // фонари-ореолы
  [[-360, 300], [360, 800]].forEach(([x, zz], i) => { out.push(...box(C, `lp${i}`, [x - 6, x + 6], [0, 260], [zz - 6, zz + 6], {front: '#24202a'})); out.push(...box(C, `lh${i}`, [x - 18, x + 18], [260, 310], [zz - 18, zz + 18], {front: night ? '#f4d890' : '#e0d8c0'}, 4)); });
  return out;
};

export const SHOTS_F: {name: string; night: boolean; cap?: string; cam?: Cam3}[] = [
  {name: 'общий: оксфордская улица', night: true, cap: 'Oxford, 1096', cam: {pos: [-200, 560, -800], yaw: 10, pitch: -17, F: 1350}},
  {name: 'двое у ворот', night: true, cam: {pos: [-40, 150, -60], yaw: 6, pitch: 4, F: 1150}},
  {name: 'лекция через головы', night: false},
  {name: 'вставка: рукопись сверху', night: false},
];

const Hall: React.FC<{f: number}> = ({f}) => {
  const C = makeCam({pos: [0, 210, -120], yaw: 0, pitch: -2, F: 1050});
  const W = 560, H = 620, Z1 = 1500;
  const wallC = '#cbbd9e', floorC = '#7a5c44';
  const items: (Item | null)[] = [];
  const el: React.ReactNode[] = [
    P(C, 'fl', [[-W, 0, 0], [W, 0, 0], [W, 0, Z1], [-W, 0, Z1]], floorC),
    P(C, 'bw', [[-W, 0, Z1], [W, 0, Z1], [W, H, Z1], [-W, H, Z1]], wallC),
    P(C, 'lw', [[-W, 0, 0], [-W, 0, Z1], [-W, H, Z1], [-W, H, 0]], sh(wallC, 0.12)),
    P(C, 'rw', [[W, 0, 0], [W, 0, Z1], [W, H, Z1], [W, H, 0]], sh(wallC, 0.12)),
    P(C, 'cl', [[-W, H, 0], [W, H, 0], [W, H, Z1], [-W, H, Z1]], sh(wallC, 0.3)),
  ];
  // доски пола и балки потолка
  for (let i = 1; i < 8; i++) el.push(P(C, `pl${i}`, [[-W + (i * 2 * W) / 8, 0, 0], [-W + (i * 2 * W) / 8, 0, Z1]], 'none', 2.5));
  for (let i = 0; i < 6; i++) { const z = 80 + i * 260; el.push(P(C, `bm${i}`, [[-W, H, z], [W, H, z], [W, H - 30, z], [-W, H - 30, z]], '#5a4030', 4)); }
  // большое арочное окно в торце с ореолом
  const bwin = poly(C, archPts('z', Z1, 0, 220, 300, 200, 14));
  if (bwin) { el.push(<path key="bwin" d={bwin} fill="#f0e0b0" stroke={INKF} strokeWidth={LWF} />); }
  const wc = C.proj([0, 420, Z1]);
  el.push(glow(wc[0], wc[1], 420, '#fff0c0', 0.55, 'hallG'));
  el.push(P(C, 'mull', [[0, 220, Z1], [0, 570, Z1]], 'none', 4));
  el.push(P(C, 'mullh', [[-150, 420, Z1], [150, 420, Z1]], 'none', 4));
  // окна на боковых стенах
  [300, 750, 1200].forEach((z, i) => [-W, W].forEach((x) => { const d = poly(C, archPts('x', x, z, 230, 130, 150, 10)); if (d) el.push(<path key={`sw${i}${x}`} d={d} fill="#e8d6a8" stroke={INKF} strokeWidth={4} />); }));
  // гобелены-флаги
  [-1, 1].forEach((sd) => el.push(P(C, `fl${sd}`, [[sd * 200, 560, Z1 - 1], [sd * 200 + sd * 90, 560, Z1 - 1], [sd * 200 + sd * 90, 300, Z1 - 1], [sd * 245, 270, Z1 - 1], [sd * 200, 300, Z1 - 1]], '#7a2e2e', 4)));
  items.push({z: 1e8, el: <g key="room">{el}</g>});
  // кафедра и магистр
  items.push(...box(C, 'lect', [-70, 70], [0, 140], [Z1 - 260, Z1 - 190], {front: '#6a4a34'}));
  items.push(...box(C, 'lectT', [-90, 90], [140, 156], [Z1 - 280, Z1 - 180], {front: '#7a5a40'}));
  items.push(person(C, 'mst', f, [150, 0, Z1 - 250], {...MS, hat: 'mortar', hatC: '#2a2230'}, 'talk', {k: 0.2}));
  // скамьи
  [500, 760, 1020].forEach((z, i) => [-1, 1].forEach((sd) => items.push(...box(C, `bn${i}${sd}`, sd < 0 ? [-W + 40, -80] : [80, W - 40], [0, 70], [z, z + 60], {front: '#6a4a34'}))));
  // студенты на скамьях (спиной) и силуэты на переднем плане
  [[-300, 560], [-140, 820], [260, 560], [380, 820], [-380, 1080], [200, 1080]].forEach(([x, z], i) => items.push(person(C, `sb${i}`, f + i * 9, [x, 0, z + 70], CROWD[i % 5], 'idle', {back: true})));
  [[-560, 210], [-230, 170], [120, 190], [450, 160], [760, 230]].forEach(([x, z], i) => items.push(person(C, `fg${i}`, f + i * 7, [x * 0.55, 0, z], CROWD[(i + 2) % 5], 'idle', {back: true, sil: true, k: 0.23})));
  return <Scene3 items={items} />;
};

const Insert: React.FC<{f: number}> = ({f}) => {
  const fl = 0.5 + 0.5 * Math.sin(f / 3);
  return <g>
    <rect width={1920} height={1080} fill="#6a4a34" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M 0 ${60 + i * 120} C 600 ${40 + i * 120} 1300 ${90 + i * 120} 1920 ${60 + i * 120}`} stroke="#5a3e2c" strokeWidth={4} fill="none" />)}
    {/* раскрытая книга-рукопись */}
    <g transform="translate(860 560) rotate(-4)">
      <path d="M -560 -330 Q -280 -360 0 -310 L 0 340 Q -280 300 -560 330 Z" fill="#efe2c2" stroke={INKF} strokeWidth={LWF} />
      <path d="M 560 -330 Q 280 -360 0 -310 L 0 340 Q 280 300 560 330 Z" fill="#e8d9b6" stroke={INKF} strokeWidth={LWF} />
      <rect x={-470} y={-250} width={110} height={110} fill="#8a2e2a" stroke={INKF} strokeWidth={4} />
      <text x={-415} y={-165} textAnchor="middle" fontFamily="'UnifrakturMaguntia', serif" fontSize={96} fill="#f0d890">O</text>
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M ${i < 4 ? -340 : -480} ${-230 + i * 40} H ${-60 - (i % 3) * 30}`} stroke="#4a3a30" strokeWidth={5} opacity={0.75} />)}
      {Array.from({length: 7}, (_, i) => <path key={`r${i}`} d={`M 60 ${-230 + i * 40} H ${470 - (i % 2) * 40}`} stroke="#4a3a30" strokeWidth={5} opacity={0.75} />)}
      <rect x={90} y={60} width={340} height={200} fill="#d8c8a0" stroke={INKF} strokeWidth={4} />
      <path d="M 110 240 L 200 140 L 260 200 L 320 120 L 410 240 Z" fill="#7a8a6a" stroke={INKF} strokeWidth={3} />
    </g>
    {/* чернильница, перо, свеча */}
    <g transform="translate(1600 300)"><ellipse cx={0} cy={40} rx={80} ry={70} fill="#2a2630" stroke={INKF} strokeWidth={LWF} /><ellipse cx={0} cy={30} rx={34} ry={28} fill="#0e0c12" /><path d="M 10 30 C 80 -80 160 -160 260 -230 C 170 -120 90 -40 20 36 Z" fill="#f4eee0" stroke={INKF} strokeWidth={4} /></g>
    <g transform="translate(260 260)">{glow(0, -40, 300, '#ffd890', 0.5 + 0.1 * fl, 'candG')}<circle cx={0} cy={0} r={90} fill="#c8b890" stroke={INKF} strokeWidth={LWF} /><circle cx={0} cy={0} r={46} fill="#f2ead2" stroke={INKF} strokeWidth={4} /><ellipse cx={0} cy={-6} rx={14} ry={20} fill="#ffcc60" stroke={INKF} strokeWidth={3} /></g>
    <g transform="translate(1500 860) rotate(12)"><rect x={-200} y={-60} width={400} height={120} rx={8} fill="#6a2e2e" stroke={INKF} strokeWidth={LWF} /><rect x={-200} y={-60} width={400} height={22} fill="#e8dcc0" stroke={INKF} strokeWidth={3} /></g>
  </g>;
};

export const FlatPilot: React.FC<{shot: number}> = ({shot}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const S = SHOTS_F[shot];
  if (shot === 2) return <FlatFrame night={false} caption="The first lecture"><Hall f={f} /></FlatFrame>;
  if (shot === 3) return <FlatFrame night={false}><Insert f={f} /></FlatFrame>;
  const C = makeCam(S.cam!);
  const items = street(C, S.night, f);
  if (shot === 0) {
    items.push(person(C, 'a', f, [-60, 0, 500], ST, 'walk'), person(C, 'b', f + 9, [40, 0, 540], S2, 'walk'), person(C, 'c', f, [300, 0, 900], MS, 'idle', {facing: -1}));
  } else {
    items.push(person(C, 'a', f, [-110, 0, 300], ST, 'talk', {k: 0.2}), person(C, 'b', f + 9, [90, 0, 330], {...MS, hat: 'mortar', hatC: '#2a2230'}, 'think', {facing: -1, k: 0.2}));
  }
  return <FlatFrame night={S.night} caption={S.cap}><Scene3 items={items} /></FlatFrame>;
};
