// 27.11 — фоны в манере эталона (Paper Billions; берём приёмы): чистые помещения и улицы, плотно заставленные
// предметами по сюжету, ровный тёмный контур (крупное — 6, детали — 3), плоские приглушённые заливки с одной мягкой тенью,
// свет пятнами (лампы, окна, прожекторы), тёмные силуэты на переднем плане, мягкая виньетка.
import React from 'react';
import {random} from 'remotion';
import {Pep, PepLook, PepAct, PK} from './pep';

export const OL = 6, DL = 3.2;
const R = (s: string) => random(s);
export const mx = (a: string, b: string, k: number) => {
  const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
export const dk = (c: string, k = 0.2) => mx(c, '#141018', k);
export const lt = (c: string, k = 0.2) => mx(c, '#fff8ea', k);

/* ---------- свет ---------- */
export const Glow: React.FC<{id: string; x: number; y: number; r: number; c?: string; k?: number; f?: number}> = ({id, x, y, r, c = '#ffd58a', k = 0.5, f = 0}) => {
  const fl = 1 + 0.025 * Math.sin(f / 4 + x);
  return <g style={{mixBlendMode: 'screen'}}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={k} /><stop offset="0.45" stopColor={c} stopOpacity={k * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={x} cy={y} r={r * fl} fill={`url(#${id})`} /></g>;
};
export const Beam: React.FC<{id: string; x0: number; x1: number; y0: number; w0: number; w1: number; y1: number; k?: number; c?: string}> = ({id, x0, x1, y0, w0, w1, y1, k = 0.18, c = '#fff2c8'}) => (
  <g style={{mixBlendMode: 'screen'}}><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={k} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient></defs>
    <path d={`M ${x0 - w0 / 2} ${y0} L ${x0 + w0 / 2} ${y0} L ${x1 + w1 / 2} ${y1} L ${x1 - w1 / 2} ${y1} Z`} fill={`url(#${id})`} /></g>
);
export const Vignette: React.FC<{k?: number}> = ({k = 0.42}) => (
  <g pointerEvents="none"><defs><radialGradient id="pbVig" cx="0.5" cy="0.5" r="0.72"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#08060c" stopOpacity={k} /></radialGradient></defs><rect width={1920} height={1080} fill="url(#pbVig)" /></g>
);
export const FloorShadow: React.FC<{x: number; y: number; w: number; k?: number}> = ({x, y, w, k = 0.22}) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#000" opacity={k} />;

/* ---------- комната: задняя стена, пол, плинтус, (боковые стены в лёгкой перспективе), потолок с балками ---------- */
export const Room: React.FC<{wall: string; floor: string; y?: number; side?: number; ceil?: string; planks?: boolean; tiles?: boolean; wainscot?: string; beams?: boolean}> = ({wall, floor, y = 780, side = 0, ceil, planks = true, tiles, wainscot, beams}) => (
  <g>
    <rect x={-20} y={-20} width={1960} height={y + 20} fill={wall} />
    {wainscot && <><rect x={-20} y={y - 220} width={1960} height={220} fill={wainscot} stroke={PK} strokeWidth={DL} />{Array.from({length: 14}, (_, i) => <rect key={i} x={20 + i * 140} y={y - 196} width={110} height={170} fill="none" stroke={dk(wainscot, 0.25)} strokeWidth={DL} />)}<rect x={-20} y={y - 232} width={1960} height={14} fill={dk(wainscot, 0.15)} stroke={PK} strokeWidth={DL} /></>}
    {beams && <>{[0, 1].map((i) => <rect key={i} x={-20} y={-20 + i * 70} width={1960} height={34} fill="#5a3e2c" stroke={PK} strokeWidth={DL} />)}</>}
    {ceil && <rect x={-20} y={-20} width={1960} height={60} fill={ceil} stroke={PK} strokeWidth={DL} />}
    <path d={`M ${-20} ${y} H 1940 L 1940 1100 L -20 1100 Z`} fill={floor} stroke={PK} strokeWidth={OL} />
    {planks && Array.from({length: 18}, (_, i) => { const x = -200 + i * 130; return <path key={i} d={`M ${960 + (x - 960) * 0.55} ${y} L ${x} 1100`} stroke={dk(floor, 0.18)} strokeWidth={DL} />; })}
    {tiles && Array.from({length: 6}, (_, r) => { const yy = y + 20 + r * r * 9 + r * 22; return <path key={`t${r}`} d={`M -20 ${yy} H 1940`} stroke={dk(floor, 0.15)} strokeWidth={DL} />; })}
    <rect x={-20} y={y - 18} width={1960} height={18} fill={dk(wall, 0.3)} stroke={PK} strokeWidth={DL} />
    {side > 0 && <><path d={`M -20 -20 L ${side} 60 L ${side} ${y - 30} L -20 ${y + 40} Z`} fill={dk(wall, 0.18)} stroke={PK} strokeWidth={OL} /><path d={`M 1940 -20 L ${1920 - side} 60 L ${1920 - side} ${y - 30} L 1940 ${y + 40} Z`} fill={dk(wall, 0.24)} stroke={PK} strokeWidth={OL} /></>}
    <rect x={-20} y={y} width={1960} height={40} fill="#000" opacity={0.12} />
  </g>
);

/* ---------- реквизит ---------- */
const BOOKC = ['#8a2a2a', '#2a4a6a', '#4a6a2a', '#a8782a', '#5a2a5a', '#2a6a5a', '#7a4a2a'];
export const Shelf: React.FC<{x: number; y: number; w: number; rows?: number; h?: number; c?: string; seed: string; jars?: boolean}> = ({x, y, w, rows = 4, h = 110, c = '#7a5236', seed, jars}) => (
  <g>
    <rect x={x} y={y} width={w} height={rows * h + 24} fill={dk(c, 0.15)} stroke={PK} strokeWidth={OL} />
    {Array.from({length: rows}, (_, r) => { const yy = y + 12 + (r + 1) * h; const items: React.ReactNode[] = []; let xx = x + 16, k = 0;
      while (xx < x + w - 30) {
        if (jars) { const jw = 34 + R(`${seed}j${r}${k}`) * 16, jh = 46 + R(`${seed}h${r}${k}`) * 30, jc = ['#c8e0d8', '#e8d8a8', '#d8c0e0', '#f0e8d8'][Math.floor(R(`${seed}c${r}${k}`) * 4)];
          items.push(<g key={k}><rect x={xx} y={yy - jh} width={jw} height={jh} rx={8} fill={jc} stroke={PK} strokeWidth={DL} /><rect x={xx + 4} y={yy - jh - 10} width={jw - 8} height={12} rx={3} fill="#8a6a4a" stroke={PK} strokeWidth={DL - 1} /><rect x={xx + 5} y={yy - jh * 0.6} width={jw - 10} height={jh * 0.3} fill="#f8f4e8" stroke={PK} strokeWidth={1.5} /></g>); xx += jw + 8; }
        else { const bw = 18 + R(`${seed}w${r}${k}`) * 16, bh = h - 22 - R(`${seed}b${r}${k}`) * 26, bc = BOOKC[Math.floor(R(`${seed}c${r}${k}`) * BOOKC.length)];
          if (R(`${seed}g${r}${k}`) > 0.93) { xx += 30; k++; continue; }
          const lean = R(`${seed}l${r}${k}`) > 0.9 ? 12 : 0;
          items.push(<g key={k} transform={`rotate(${lean} ${xx} ${yy})`}><rect x={xx} y={yy - bh} width={bw} height={bh} fill={bc} stroke={PK} strokeWidth={DL - 0.6} /><rect x={xx + 3} y={yy - bh + 12} width={bw - 6} height={6} fill={lt(bc, 0.45)} /></g>); xx += bw + 2; }
        k++;
      }
      return <g key={r}>{items}<rect x={x} y={yy} width={w} height={12} fill={c} stroke={PK} strokeWidth={DL} /></g>; })}
  </g>
);
export const Win: React.FC<{x: number; y: number; w: number; h: number; sky?: [string, string]; arch?: boolean; mull?: number; night?: boolean; frame?: string; id: string; curtains?: string}> = ({x, y, w, h, sky = ['#bcd8ec', '#eef6fb'], arch, mull = 2, night, frame = '#f2ece0', id, curtains}) => {
  const d = arch ? `M ${x} ${y + h} V ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V ${y + h} Z` : `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
  const sc = night ? ['#1c2242', '#3a3a6a'] : sky;
  return <g>
    <defs><linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sc[0]} /><stop offset="1" stopColor={sc[1]} /></linearGradient><clipPath id={`${id}c`}><path d={d} /></clipPath></defs>
    <path d={d} fill={frame} stroke={PK} strokeWidth={OL} transform={`translate(0 0)`} />
    <g clipPath={`url(#${id}c)`}><rect x={x} y={y} width={w} height={h} fill={`url(#${id}s)`} />
      {!night && <path d={`M ${x + 20} ${y + h * 0.6} q 40 -30 80 0 q 30 -20 60 0 Z`} fill="#ffffff" opacity={0.8} />}
      {night && Array.from({length: 6}, (_, i) => <circle key={i} cx={x + R(`${id}x${i}`) * w} cy={y + R(`${id}y${i}`) * h * 0.6} r={2} fill="#fff" />)}
      <path d={`M ${x + w * 0.1} ${y + h} L ${x + w * 0.55} ${y} L ${x + w * 0.75} ${y} L ${x + w * 0.3} ${y + h} Z`} fill="#fff" opacity={0.12} /></g>
    <g stroke={frame} strokeWidth={10}>{Array.from({length: mull}, (_, i) => <path key={i} d={`M ${x + ((i + 1) * w) / (mull + 1)} ${y} V ${y + h}`} />)}<path d={`M ${x} ${y + h * 0.5} H ${x + w}`} /></g>
    <path d={d} fill="none" stroke={PK} strokeWidth={OL} />
    <rect x={x - 16} y={y + h} width={w + 32} height={16} fill={dk(frame, 0.08)} stroke={PK} strokeWidth={DL} />
    {curtains && [-1, 1].map((sd) => <path key={sd} d={sd < 0 ? `M ${x - 40} ${y - 20} H ${x + w * 0.22} Q ${x + w * 0.05} ${y + h * 0.5} ${x + w * 0.12} ${y + h + 30} H ${x - 40} Z` : `M ${x + w + 40} ${y - 20} H ${x + w * 0.78} Q ${x + w * 0.95} ${y + h * 0.5} ${x + w * 0.88} ${y + h + 30} H ${x + w + 40} Z`} fill={curtains} stroke={PK} strokeWidth={OL} />)}
  </g>;
};
export const Candle: React.FC<{x: number; y: number; s?: number; f: number; id: string}> = ({x, y, s = 1, f, id}) => {
  const fl = 1 + 0.12 * Math.sin(f / 2.2 + x) + 0.06 * Math.sin(f / 1.3);
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={`${id}g`} x={0} y={-70} r={220} k={0.45} f={f} />
    <ellipse cx={0} cy={0} rx={26} ry={8} fill="#8a7a5a" stroke={PK} strokeWidth={DL} />
    <rect x={-11} y={-56} width={22} height={56} fill="#f4ecd4" stroke={PK} strokeWidth={DL} />
    <path d={`M 0 -58 C ${-9 * fl} -70 ${-4} -${82 * fl} 0 -${90 * fl} C 4 -${82 * fl} ${9 * fl} -70 0 -58 Z`} fill="#ffcc50" stroke={PK} strokeWidth={2} />
  </g>;
};
export const HangLamp: React.FC<{x: number; y: number; f: number; id: string; c?: string; len?: number}> = ({x, y, f, id, c = '#2a2a30', len = 80}) => (
  <g>
    <path d={`M ${x} -20 V ${y - 40}`} stroke={PK} strokeWidth={4} />
    <path d={`M ${x - 46} ${y} Q ${x} ${y - 64} ${x + 46} ${y} Z`} fill={c} stroke={PK} strokeWidth={DL} />
    <ellipse cx={x} cy={y} rx={16} ry={10} fill="#fff2c0" />
    <Beam id={`${id}b`} x0={x} x1={x} y0={y} w0={90} w1={620} y1={y + 700} k={0.16} />
    <Glow id={`${id}g`} x={x} y={y + 10} r={260} k={0.5} f={f} />
    {len && null}
  </g>
);
export const Plant: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-50, -20, 10, 40, -35, 25].map((a, i) => <path key={i} d={`M 0 -60 Q ${a * 0.8} ${-120 - (i % 3) * 20} ${a * 1.4} ${-150 - (i % 2) * 40} Q ${a * 0.3} ${-110} 0 -60 Z`} fill={i % 2 ? '#4a8a4a' : '#5a9a52'} stroke={PK} strokeWidth={DL} />)}
    <path d="M -40 -64 L 40 -64 L 30 0 L -30 0 Z" fill="#c8704a" stroke={PK} strokeWidth={OL - 2} />
    <rect x={-46} y={-74} width={92} height={14} rx={4} fill="#d8805a" stroke={PK} strokeWidth={DL} />
  </g>
);
export const Frame: React.FC<{x: number; y: number; w: number; h: number; c?: string; children?: React.ReactNode}> = ({x, y, w, h, c = '#7a5a3a', children}) => (
  <g><rect x={x} y={y} width={w} height={h} fill={c} stroke={PK} strokeWidth={OL - 1} /><rect x={x + 10} y={y + 10} width={w - 20} height={h - 20} fill="#e8dcc0" stroke={PK} strokeWidth={DL} /><g transform={`translate(${x + 10} ${y + 10})`}>{children}</g></g>
);
export const Banner: React.FC<{x: number; y: number; w: number; h: number; c: string; emblem?: string}> = ({x, y, w, h, c, emblem = '#d8b040'}) => (
  <g><rect x={x - 10} y={y - 8} width={w + 20} height={12} rx={6} fill="#5a3e2c" stroke={PK} strokeWidth={DL} /><path d={`M ${x} ${y} H ${x + w} V ${y + h} L ${x + w / 2} ${y + h - 30} L ${x} ${y + h} Z`} fill={c} stroke={PK} strokeWidth={OL - 1} /><circle cx={x + w / 2} cy={y + h * 0.4} r={w * 0.22} fill={emblem} stroke={PK} strokeWidth={DL} /><path d={`M ${x + 10} ${y + 6} V ${y + h - 20}`} stroke={lt(c, 0.25)} strokeWidth={4} opacity={0.6} /></g>
);
export const Table: React.FC<{x: number; y: number; w: number; h?: number; c?: string; cloth?: string}> = ({x, y, w, h = 110, c = '#7a5236', cloth}) => (
  <g><rect x={x + 20} y={y} width={16} height={h} fill={dk(c, 0.2)} stroke={PK} strokeWidth={DL} /><rect x={x + w - 36} y={y} width={16} height={h} fill={dk(c, 0.2)} stroke={PK} strokeWidth={DL} />
    <rect x={x} y={y - 22} width={w} height={26} fill={c} stroke={PK} strokeWidth={OL - 1} />{cloth && <path d={`M ${x + 10} ${y - 22} H ${x + w - 10} V ${y + 40} L ${x + w * 0.5} ${y + 56} L ${x + 10} ${y + 40} Z`} fill={cloth} stroke={PK} strokeWidth={DL} />}</g>
);
export const Book: React.FC<{x: number; y: number; s?: number; open?: boolean; c?: string}> = ({x, y, s = 1, open = true, c = '#8a2a2a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{open ? <><path d="M -70 0 Q -35 -16 0 -6 Q 35 -16 70 0 L 70 -10 Q 35 -26 0 -16 Q -35 -26 -70 -10 Z" fill={c} stroke={PK} strokeWidth={DL} /><path d="M -64 -12 Q -32 -28 0 -18 L 0 -14 Q -32 -24 -64 -8 Z M 64 -12 Q 32 -28 0 -18 L 0 -14 Q 32 -24 64 -8 Z" fill="#f4ecd4" stroke={PK} strokeWidth={DL - 1} /></> : <rect x={-50} y={-22} width={100} height={22} fill={c} stroke={PK} strokeWidth={DL} />}</g>
);
export const Jar: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#c8e0d8'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-24} y={-62} width={48} height={62} rx={10} fill={c} stroke={PK} strokeWidth={DL} /><rect x={-18} y={-74} width={36} height={14} rx={4} fill="#8a6a4a" stroke={PK} strokeWidth={DL - 1} /><rect x={-16} y={-40} width={32} height={18} fill="#f8f4e8" stroke={PK} strokeWidth={1.5} /></g>
);

/* ---------- люди-силуэты на переднем плане ---------- */
export const SilDefs: React.FC = () => (
  <defs><filter id="pbSil" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0.05 0.12 0.03 0 0.09  0.05 0.12 0.03 0 0.09  0.06 0.13 0.04 0 0.12  0 0 0 1 0" /><feGaussianBlur stdDeviation={1.5} /></filter></defs>
);
export const FgCrowd: React.FC<{f: number; xs: number[]; y?: number; s?: number; looks: PepLook[]; seed: string}> = ({f, xs, y = 1260, s = 1, looks, seed}) => (
  <g filter="url(#pbSil)">{xs.map((x, i) => <g key={i} transform={`translate(${x} ${y + (i % 2) * 30}) scale(${s})`}><Pep f={f + i * 9} id={`${seed}${i}`} look={looks[i % looks.length]} act="idle" back /></g>)}</g>
);

/* человек на сцене с тенью */
export const Who: React.FC<{f: number; id: string; x: number; y: number; s?: number; look: PepLook; act?: PepAct; acts?: [number, PepAct][]; facing?: 1 | -1; hold?: React.ReactNode; back?: boolean}> = ({f, id, x, y, s = 0.8, look, act, acts, facing, hold, back}) => (
  <g><FloorShadow x={x} y={y + 2} w={95 * s} /><g transform={`translate(${x} ${y}) scale(${s})`}><Pep f={f} id={id} look={look} act={act} acts={acts} facing={facing} hold={hold} back={back} /></g></g>
);
