// 27.11 — «наполнители» фонов с жирным контуром (как в ролике 3): леса, кусты, камни, трава, деревни, лодки,
// заборы, кактусы, руины. Расставляются в пустые декорации, чтобы кадр был заполнен.
import React from 'react';
import {random} from 'remotion';
import {INK} from '../HepuTest';
import {mix} from '../en01/shots1';

const R = (s: string) => random(s);
const OL = 7; // толщина контура
const dk = (c: string, k = 0.25) => mix(c, '#20141a', k);
const lt = (c: string, k = 0.2) => mix(c, '#fff6e2', k);

/* дерево: круглая крона (лиственное), ёлка или пальма */
export const Tree: React.FC<{x: number; y: number; s?: number; kind?: 'oak' | 'pine' | 'palm' | 'autumn' | 'cherry'; c?: string; seed?: string}> = ({x, y, s = 1, kind = 'oak', c, seed = 't'}) => {
  const col = c ?? {oak: '#5a9a4a', pine: '#2f5f4a', palm: '#4a9a4a', autumn: '#d87a3a', cherry: '#f0a8c0'}[kind];
  if (kind === 'pine') return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-9} y={-40} width={18} height={40} fill="#5a3a26" stroke={INK} strokeWidth={OL - 2} />
    <path d="M 0 -260 L 46 -180 L 24 -180 L 72 -100 L 40 -100 L 90 -30 L -90 -30 L -40 -100 L -72 -100 L -24 -180 L -46 -180 Z" fill={col} stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
    <path d="M 0 -260 L 46 -180 L 24 -180 L 72 -100 L 40 -100 L 90 -30 L 0 -30 Z" fill={dk(col, 0.2)} />
  </g>;
  if (kind === 'palm') return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -8 0 C -14 -80 0 -160 20 -230 L 34 -228 C 16 -160 6 -80 10 0 Z" fill="#8a6a3a" stroke={INK} strokeWidth={OL - 2} />
    {[-150, -110, -60, -20, 20].map((a, i) => { const r = (a * Math.PI) / 180; const ex = Math.cos(r) * 130, ey = Math.sin(r) * 60; return <path key={i} d={`M 26 -230 Q ${26 + ex * 0.5} ${-270 + ey} ${26 + ex} ${-220 + ey + 40}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />; })}
    {[-150, -110, -60, -20, 20].map((a, i) => { const r = (a * Math.PI) / 180; const ex = Math.cos(r) * 130, ey = Math.sin(r) * 60; return <path key={`g${i}`} d={`M 26 -230 Q ${26 + ex * 0.5} ${-270 + ey} ${26 + ex} ${-220 + ey + 40}`} stroke={col} strokeWidth={12} fill="none" strokeLinecap="round" />; })}
  </g>;
  const puffs = [[-60, -150, 62], [10, -200, 74], [70, -140, 58], [0, -120, 64]];
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -12 0 L -8 -120 L 8 -120 L 14 0 Z" fill="#6a4630" stroke={INK} strokeWidth={OL - 1} />
    {puffs.map(([cx, cy, r], i) => <circle key={`o${i}`} cx={cx} cy={cy} r={r + OL / 2} fill={INK} />)}
    {puffs.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i === 2 || i === 3 ? dk(col, 0.15) : col} />)}
    {puffs.slice(0, 2).map(([cx, cy, r], i) => <circle key={`h${i}`} cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.35} fill={lt(col, 0.25)} />)}
    {(kind === 'cherry' || kind === 'autumn') && Array.from({length: 10}, (_, i) => <circle key={`d${i}`} cx={-90 + R(`${seed}dx${i}`) * 180} cy={-230 + R(`${seed}dy${i}`) * 150} r={6} fill={lt(col, 0.4)} />)}
  </g>;
};

/* лес: два ряда деревьев по линии горизонта */
export const Forest: React.FC<{y: number; x0?: number; x1?: number; s?: number; kind?: 'oak' | 'pine' | 'palm' | 'autumn' | 'cherry'; seed: string; c?: string; gap?: [number, number]}> = ({y, x0 = -150, x1 = 2070, s = 0.5, kind = 'oak', seed, c, gap}) => {
  const out: React.ReactNode[] = [];
  for (let row = 0; row < 2; row++) {
    for (let x = x0 + row * 40, i = 0; x < x1; x += (110 + R(`${seed}${row}${i}`) * 70) * s * 1.6, i++) {
      if (gap && x > gap[0] && x < gap[1]) continue;
      out.push(<Tree key={`${row}_${i}`} x={x} y={y + row * 14 * s} s={s * (0.8 + R(`${seed}s${row}${i}`) * 0.4) * (row ? 1.05 : 0.9)} kind={kind} c={c ? (row ? c : dk(c, 0.12)) : undefined} seed={`${seed}${row}${i}`} />);
    }
  }
  return <g>{out}</g>;
};

export const Bush: React.FC<{x: number; y: number; s?: number; c?: string; flowers?: string}> = ({x, y, s = 1, c = '#5a8a44', flowers}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-50, -30, 40], [0, -50, 50], [50, -30, 40]].map(([cx, cy, r], i) => <circle key={`o${i}`} cx={cx} cy={cy} r={r + OL / 2} fill={INK} />)}
    {[[-50, -30, 40], [0, -50, 50], [50, -30, 40]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i === 2 ? dk(c, 0.15) : c} />)}
    <rect x={-92} y={-6} width={184} height={8} fill={INK} />
    {flowers && [[-60, -40], [-20, -70], [20, -50], [56, -36], [0, -24]].map(([fx, fy], i) => <circle key={`f${i}`} cx={fx} cy={fy} r={7} fill={flowers} stroke={INK} strokeWidth={2.5} />)}
  </g>
);

export const Rock: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#9a9088'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 0 C -86 -40 -50 -74 -6 -78 C 44 -80 82 -46 80 0 Z" fill={c} stroke={INK} strokeWidth={OL} />
    <path d="M 26 -72 C 60 -56 78 -30 76 0 L 30 0 C 44 -30 40 -52 26 -72 Z" fill={dk(c, 0.22)} />
    <path d="M -50 -50 q 20 -14 40 -14" stroke={lt(c, 0.4)} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

export const Tufts: React.FC<{y0: number; y1: number; n?: number; c?: string; seed: string; x0?: number; x1?: number}> = ({y0, y1, n = 24, c = '#5a8a3a', seed, x0 = 0, x1 = 1920}) => (
  <g>{Array.from({length: n}, (_, i) => { const x = x0 + R(`${seed}x${i}`) * (x1 - x0), y = y0 + R(`${seed}y${i}`) * (y1 - y0), s = 0.6 + (y - y0) / Math.max(1, y1 - y0) * 0.8; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-14, 0, 14].map((d) => <path key={d} d={`M ${d * 0.4} 0 q ${d * 0.5} -22 ${d * 1.2} -38`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />)}{[-14, 0, 14].map((d) => <path key={`c${d}`} d={`M ${d * 0.4} 0 q ${d * 0.5} -22 ${d * 1.2} -38`} stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" />)}</g>; })}</g>
);

/* маленький домик для деревни на дальнем плане */
const Hut: React.FC<{x: number; y: number; s: number; kind: 'adobe' | 'euro' | 'japan' | 'western' | 'stone'; seed: string}> = ({x, y, s, kind, seed}) => {
  const wall = {adobe: '#e8d8b8', euro: '#e0d0b0', japan: '#e8dcc4', western: '#b07a4a', stone: '#b8aa94'}[kind];
  const roof = {adobe: '#c8402a', euro: ['#8a4a3a', '#5a5a6a', '#7a5a3a'][Math.floor(R(seed) * 3)], japan: '#3a3a48', western: '#7a5030', stone: '#6a5a50'}[kind];
  const w = 120, h = kind === 'adobe' ? 70 : 90;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={wall} stroke={INK} strokeWidth={OL} />
    <rect x={w * 0.15} y={-h} width={w * 0.35} height={h} fill={dk(wall, 0.15)} />
    {kind === 'adobe' ? <rect x={-w / 2 - 6} y={-h - 10} width={w + 12} height={12} fill={roof} stroke={INK} strokeWidth={OL - 2} />
      : kind === 'japan' ? <path d={`M ${-w / 2 - 30} ${-h} Q 0 ${-h - 30} ${w / 2 + 30} ${-h} L ${w / 2 + 10} ${-h - 40} L ${-w / 2 - 10} ${-h - 40} Z`} fill={roof} stroke={INK} strokeWidth={OL - 1} />
        : kind === 'western' ? <rect x={-w / 2} y={-h - 40} width={w} height={42} fill={dk(wall, 0.1)} stroke={INK} strokeWidth={OL - 1} />
          : <path d={`M ${-w / 2 - 14} ${-h + 4} L 0 ${-h - 70} L ${w / 2 + 14} ${-h + 4} Z`} fill={roof} stroke={INK} strokeWidth={OL - 1} />}
    <rect x={-14} y={-46} width={28} height={46} fill="#4a3424" stroke={INK} strokeWidth={OL - 3} />
    {kind !== 'adobe' && <rect x={-46} y={-h + 20} width={22} height={22} fill="#f2d48a" stroke={INK} strokeWidth={OL - 3} />}
  </g>;
};
export const Village: React.FC<{x0: number; x1: number; y: number; s?: number; kind: 'adobe' | 'euro' | 'japan' | 'western' | 'stone'; seed: string; n?: number}> = ({x0, x1, y, s = 0.5, kind, seed, n = 6}) => (
  <g>{Array.from({length: n}, (_, i) => <Hut key={i} x={x0 + (i + R(`${seed}j${i}`) * 0.6) * ((x1 - x0) / n)} y={y + (i % 2) * 10 * s} s={s * (0.85 + R(`${seed}s${i}`) * 0.3)} kind={kind} seed={`${seed}${i}`} />)}</g>
);

export const Canoe: React.FC<{x: number; y: number; s?: number; rower?: boolean}> = ({x, y, s = 1, rower = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {rower && <g><path d="M -10 -10 L -12 -60" stroke={INK} strokeWidth={14} strokeLinecap="round" /><circle cx={-12} cy={-80} r={22} fill="#c08a5c" stroke={INK} strokeWidth={OL - 2} /><path d="M 10 -60 L 50 10" stroke="#6a4a2a" strokeWidth={6} /></g>}
    <path d="M -100 -14 L 100 -14 L 84 8 L -84 8 Z" fill="#7a4a24" stroke={INK} strokeWidth={OL} strokeLinejoin="round" />
    <path d="M -90 -6 H 90" stroke={lt('#7a4a24', 0.3)} strokeWidth={4} />
  </g>
);

export const Fence: React.FC<{x0: number; x1: number; y: number; s?: number; c?: string}> = ({x0, x1, y, s = 1, c = '#9a7048'}) => (
  <g>
    {[0.35, 0.7].map((u) => <rect key={u} x={x0} y={y - 70 * s * u - 5 * s} width={x1 - x0} height={10 * s} fill={c} stroke={INK} strokeWidth={4} />)}
    {Array.from({length: Math.floor((x1 - x0) / (60 * s)) + 1}, (_, i) => <rect key={i} x={x0 + i * 60 * s - 6 * s} y={y - 80 * s} width={12 * s} height={80 * s} fill={dk(c, 0.1)} stroke={INK} strokeWidth={4} />)}
  </g>
);

export const Cactus: React.FC<{x: number; y: number; s?: number; agave?: boolean}> = ({x, y, s = 1, agave}) => agave
  ? <g transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -35, -12, 12, 35, 60].map((a, i) => <path key={i} d={`M 0 0 Q ${a * 0.6} -40 ${a * 1.6} ${-60 - (6 - Math.abs(a) / 10) * 10}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />)}{[-60, -35, -12, 12, 35, 60].map((a, i) => <path key={`g${i}`} d={`M 0 0 Q ${a * 0.6} -40 ${a * 1.6} ${-60 - (6 - Math.abs(a) / 10) * 10}`} stroke={i % 2 ? '#6a9a7a' : '#5a8a6a'} strokeWidth={12} fill="none" strokeLinecap="round" />)}</g>
  : <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -20 0 V -150 Q 0 -176 20 -150 V 0 Z M 20 -70 H 46 V -110 Q 58 -124 70 -110 V -56 Q 70 -44 56 -44 H 20 M -20 -90 H -46 V -120 Q -58 -134 -70 -120 V -78 Q -70 -66 -56 -66 H -20" fill="#5a9a4a" stroke={INK} strokeWidth={OL} strokeLinejoin="round" /><path d="M 4 -146 V -6" stroke={dk('#5a9a4a', 0.25)} strokeWidth={5} /></g>;

/* ступенчатая платформа-руина (для Теотиуакана и т.п.) */
export const Platform: React.FC<{x: number; y: number; s?: number; c?: string; steps?: number}> = ({x, y, s = 1, c = '#c0906a', steps = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: steps}, (_, i) => <g key={i}><rect x={-160 + i * 30} y={-(i + 1) * 46} width={320 - i * 60} height={48} fill={i % 2 ? dk(c, 0.06) : c} stroke={INK} strokeWidth={OL} /><rect x={60 - i * 30} y={-(i + 1) * 46} width={100 - i * 0} height={48} fill={dk(c, 0.2)} opacity={0.7} /></g>)}
    <rect x={-22} y={-steps * 46} width={44} height={steps * 46} fill={dk(c, 0.12)} stroke={INK} strokeWidth={OL - 2} />
  </g>
);

export const Birds2: React.FC<{f: number; x: number; y: number; n?: number; seed: string}> = ({f, x, y, n = 5, seed}) => (
  <g>{Array.from({length: n}, (_, i) => { const bx = x + i * 60 + R(`${seed}x${i}`) * 40 + f * 0.6, by = y + R(`${seed}y${i}`) * 60, fl = Math.sin(f / 4 + i) * 8; return <path key={i} d={`M ${bx - 16} ${by} Q ${bx - 8} ${by - 10 - fl} ${bx} ${by} Q ${bx + 8} ${by - 10 - fl} ${bx + 16} ${by}`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />; })}</g>
);
