// 27.11 — «живая иллюстрация» кодом (референс: детальные мультяшные иллюстрации с тонкой живой линией):
// неровные формы, каждый камень/черепица/доска отдельно с тенью и бликом, волокна дерева, снежные шапки,
// штриховка в тенях, тёплый свет окон. Всё детерминировано (seed), ничего не дрожит от кадра к кадру.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {mix} from '../en01/shots1';
import {Roundie, RLook, FaceCtx} from '../en03/round';
import {LK} from './FxTest';
import {Fog, Smoke, Snow} from '../fx';

type V = [number, number];
export const IK = '#23181a';
const R = (s: string) => random(s);
const J = (s: string) => random(s) - 0.5;
const dk = (c: string, k = 0.25) => mix(c, '#1a1226', k);
const lt = (c: string, k = 0.2) => mix(c, '#fff4e2', k);
const vary = (c: string, s: string, k = 0.16) => { const v = R(s); return v < 0.5 ? dk(c, (0.5 - v) * k * 2) : lt(c, (v - 0.5) * k * 2); };

// сглаженный контур через точки (Catmull-Rom)
export const sm = (p: V[], closed = true): string => {
  const n = p.length, at = (i: number) => p[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t = 1 / 6;
    d += ` C ${(p1[0] + (p2[0] - p0[0]) * t).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * t).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * t).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return closed ? d + ' Z' : d;
};
// неровный «камень»: прямоугольник с закруглёнными, чуть смещёнными углами
const rock = (x: number, y: number, w: number, h: number, s: string, a = 0.18): string => {
  const r = Math.min(w, h) * 0.32, jx = w * a, jy = h * a;
  const p: V[] = [[x + r, y], [x + w * 0.5, y + J(`${s}1`) * jy], [x + w - r, y], [x + w + J(`${s}2`) * jx * 0.5, y + h * 0.5], [x + w - r, y + h], [x + w * 0.5, y + h + J(`${s}3`) * jy], [x + r, y + h], [x + J(`${s}4`) * jx * 0.5, y + h * 0.5]];
  return sm(p.map(([px, py], i) => [px + J(`${s}x${i}`) * jx * 0.4, py + J(`${s}y${i}`) * jy * 0.4] as V));
};
// штриховка внутри области (45°)
const Hatch: React.FC<{id: string; d: string; step?: number; k?: number; c?: string; ang?: number}> = ({id, d, step = 9, k = 0.35, c = IK, ang = 45}) => (
  <g><defs><clipPath id={`${id}h`}><path d={d} /></clipPath></defs>
    <g clipPath={`url(#${id}h)`} opacity={k}>{Array.from({length: 260}, (_, i) => <path key={i} d={`M ${-400 + i * step} 1300 l ${ang === 45 ? 1500 : -1500} -1500`} stroke={c} strokeWidth={1.6} />)}</g></g>
);

/* ---------- каменная кладка ---------- */
export const StoneWall: React.FC<{id: string; x: number; y: number; w: number; h: number; c: string; light?: number}> = ({id, x, y, w, h, c, light = 0}) => {
  const out: React.ReactNode[] = [];
  let yy = y + h, r = 0;
  while (yy > y + 4) {
    const rh = 26 + R(`${id}rh${r}`) * 16;
    let xx = x - R(`${id}o${r}`) * 40, k = 0;
    while (xx < x + w) {
      const sw = 38 + R(`${id}w${r}_${k}`) * 52;
      const s = `${id}${r}_${k}`, col = vary(c, s, 0.22);
      const d = rock(xx + 2, yy - rh + 2, sw - 4, rh - 4, s);
      out.push(<g key={s}>
        <path d={rock(xx + 4, yy - rh + 5, sw - 4, rh - 4, s)} fill={dk(col, 0.45)} />
        <path d={d} fill={col} stroke={IK} strokeWidth={2.2} />
        <path d={`M ${xx + 8} ${yy - rh + 7} q ${sw * 0.25} -2 ${sw * 0.45} 0`} stroke={lt(col, 0.45)} strokeWidth={2.4} fill="none" opacity={0.8} />
        {R(`${s}c`) > 0.75 && <path d={`M ${xx + sw * 0.3} ${yy - rh * 0.4} l 6 4 l 4 -3`} stroke={dk(col, 0.5)} strokeWidth={1.4} fill="none" />}
      </g>);
      xx += sw; k++;
    }
    yy -= rh; r++;
  }
  return <g>
    <defs><clipPath id={`${id}c`}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <linearGradient id={`${id}sh`} x1="0" y1="0" x2="1" y2="0"><stop offset={0} stopColor="#1a1430" stopOpacity={light > 0 ? 0 : 0.3} /><stop offset={0.6} stopColor="#1a1430" stopOpacity={0} /><stop offset={1} stopColor="#1a1430" stopOpacity={light > 0 ? 0.35 : 0} /></linearGradient></defs>
    <g clipPath={`url(#${id}c)`}><rect x={x} y={y} width={w} height={h} fill={dk(c, 0.55)} />{out}<rect x={x} y={y} width={w} height={h} fill={`url(#${id}sh)`} /></g>
  </g>;
};

/* ---------- фахверк: штукатурка с пятнами, балки с волокнами ---------- */
const Beam: React.FC<{id: string; x1: number; y1: number; x2: number; y2: number; w?: number; c?: string}> = ({id, x1, y1, x2, y2, w = 16, c = '#5a3a28'}) => {
  const ang = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(ang) * w / 2, ny = Math.cos(ang) * w / 2, L = Math.hypot(x2 - x1, y2 - y1);
  const d = `M ${x1 + nx} ${y1 + ny} L ${x2 + nx + J(`${id}a`) * 3} ${y2 + ny} L ${x2 - nx} ${y2 - ny + J(`${id}b`) * 3} L ${x1 - nx} ${y1 - ny} Z`;
  return <g>
    <path d={d} fill={c} stroke={IK} strokeWidth={2.4} strokeLinejoin="round" />
    {[0.3, 0.62].map((u, i) => <path key={i} d={sm(Array.from({length: 6}, (_, q) => { const t = q / 5; return [x1 + (x2 - x1) * t + nx * (u * 2 - 1) + J(`${id}g${i}${q}`) * 3, y1 + (y2 - y1) * t + ny * (u * 2 - 1) + J(`${id}h${i}${q}`) * 3] as V; }), false)} stroke={dk(c, 0.45)} strokeWidth={1.3} fill="none" />)}
    {L > 80 && R(`${id}k`) > 0.5 && <ellipse cx={x1 + (x2 - x1) * 0.4} cy={y1 + (y2 - y1) * 0.4} rx={4} ry={2.5} fill={dk(c, 0.5)} />}
    <path d={`M ${x1 + nx * 0.8} ${y1 + ny * 0.8} L ${x2 + nx * 0.8} ${y2 + ny * 0.8}`} stroke={lt(c, 0.35)} strokeWidth={2} opacity={0.7} />
  </g>;
};
const Plaster: React.FC<{id: string; x: number; y: number; w: number; h: number; c: string}> = ({id, x, y, w, h, c}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={c} />
    {Array.from({length: Math.ceil(w * h / 9000)}, (_, i) => <path key={i} d={sm(Array.from({length: 7}, (_, q) => { const a = (q / 7) * Math.PI * 2, rr = 10 + R(`${id}r${i}`) * 26; return [x + R(`${id}x${i}`) * w + Math.cos(a) * rr * (0.7 + R(`${id}q${i}${q}`) * 0.6), y + R(`${id}y${i}`) * h + Math.sin(a) * rr * 0.6] as V; }))} fill={dk(c, 0.1)} opacity={0.6} />)}
    {Array.from({length: Math.ceil(w / 140)}, (_, i) => { const bx = x + R(`${id}bx${i}`) * (w - 60), by = y + R(`${id}by${i}`) * (h - 40); return <g key={`b${i}`}>{[0, 1].map((k) => <rect key={k} x={bx + k * 26 + (k ? 6 : 0)} y={by + k * 15} width={24} height={13} rx={2} fill={mix(c, '#a86a4a', 0.5)} stroke={IK} strokeWidth={1.5} />)}</g>; })}
  </g>
);

/* ---------- кровля: деревянная дранка рядами + снежная шапка + сосульки ---------- */
const Roof: React.FC<{id: string; pts: V[]; c: string; snow?: boolean}> = ({id, pts, c, snow = true}) => {
  const d = 'M ' + pts.map(([x, y], i) => `${(x + J(`${id}p${i}`) * 3).toFixed(1)} ${(y + J(`${id}q${i}`) * 3).toFixed(1)}`).join(' L ') + ' Z';
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const rows: React.ReactNode[] = [];
  for (let yy = y1 - 22, r = 0; yy > y0 - 20; yy -= 20, r++) {
    for (let xx = x0 - (r % 2) * 18, k = 0; xx < x1; xx += 34 + R(`${id}w${r}_${k}`) * 10, k++) {
      const col = vary(c, `${id}${r}_${k}`, 0.3);
      rows.push(<path key={`${r}_${k}`} d={`M ${xx} ${yy} h 33 v 20 q -16 5 -33 0 Z`} fill={col} stroke={IK} strokeWidth={1.4} />);
      if (R(`${id}m${r}_${k}`) > 0.86) rows.push(<ellipse key={`m${r}_${k}`} cx={xx + 16} cy={yy + 12} rx={12} ry={6} fill="#5e7046" opacity={0.7} />);
    }
  }
  return <g>
    <defs><clipPath id={`${id}c`}><path d={d} /></clipPath></defs>
    <path d={d} fill={dk(c, 0.3)} />
    <g clipPath={`url(#${id}c)`}>{rows}<rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#141026" opacity={0.18} /></g>
    <path d={d} fill="none" stroke={IK} strokeWidth={3.2} strokeLinejoin="round" />
    {snow && (() => {
      // снег по верхним рёбрам: лохматая шапка с синей тенью снизу
      // точки по скатам L → конёк → R; сверху шапка, снизу «бахрома» с наплывами
      const [A, B, C2] = pts;
      const along: V[] = [];
      const N = 9;
      for (let i = 0; i <= N; i++) { const t = i / N; along.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
      for (let i = 1; i <= N; i++) { const t = i / N; along.push([B[0] + (C2[0] - B[0]) * t, B[1] + (C2[1] - B[1]) * t]); }
      const cap = along.map(([x, y], i) => [x + J(`${id}s${i}`) * 4, y - 9 - R(`${id}t${i}`) * 5] as V);
      const under = [...along].reverse().map(([x, y], i) => [x + J(`${id}u${i}`) * 6, y + 14 + R(`${id}v${i}`) * 18] as V);
      const capD = sm([...cap, ...under]);
      return <g><path d={capD} fill="#c8d4ec" transform="translate(0 6)" /><path d={capD} fill="#f4f8ff" stroke={IK} strokeWidth={2.4} /><path d={sm(under.map(([x, y]) => [x, y - 6] as V), false)} stroke="#a8b8dc" strokeWidth={4} fill="none" /></g>;
    })()}
    {snow && Array.from({length: Math.floor((x1 - x0) / 34)}, (_, i) => { const ix = x0 + 20 + i * 34 + J(`${id}ic${i}`) * 10, L = 10 + R(`${id}il${i}`) * 30; return R(`${id}ir${i}`) > 0.35 ? <path key={`i${i}`} d={`M ${ix - 5} ${y1 - 2} L ${ix} ${y1 + L} L ${ix + 5} ${y1 - 2} Z`} fill="#e8f0ff" stroke={IK} strokeWidth={1.6} /> : null; })}
  </g>;
};

/* ---------- окно с тёплым светом и снегом на подоконнике ---------- */
const Win: React.FC<{id: string; x: number; y: number; w: number; h: number; lit?: boolean; wall: string; arch?: boolean}> = ({id, x, y, w, h, lit = true, wall, arch}) => {
  const g = arch ? `M ${x} ${y + h} V ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V ${y + h} Z` : `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
  return <g>
    {lit && <><defs><radialGradient id={`${id}gl`}><stop offset="0" stopColor="#ffcf6a" stopOpacity={0.5} /><stop offset="1" stopColor="#ffcf6a" stopOpacity={0} /></radialGradient></defs><ellipse cx={x + w / 2} cy={y + h / 2} rx={w * 1.8} ry={h * 1.5} fill={`url(#${id}gl)`} /></>}
    <path d={g} fill={dk(wall, 0.6)} stroke={IK} strokeWidth={6} transform={`translate(${-6} ${-6}) scale(1)`} opacity={0.0} />
    <path d={rock(x - 10, y - 12, w + 20, 16, `${id}l`, 0.1)} fill={lt(mix(wall, '#c8bca4', 0.5), 0.1)} stroke={IK} strokeWidth={2.2} />
    <defs><radialGradient id={`${id}in`} cx="0.5" cy="0.7" r="0.8"><stop offset="0" stopColor={lit ? '#ffe9a8' : '#3a4a74'} /><stop offset="1" stopColor={lit ? '#e0903e' : '#1c2440'} /></radialGradient></defs>
    <path d={g} fill={`url(#${id}in)`} stroke={IK} strokeWidth={3} />
    {lit && <path d={`M ${x + 4} ${y + h} C ${x + w * 0.2} ${y + h * 0.6} ${x + w * 0.1} ${y + h * 0.3} ${x + 4} ${y + 4}`} stroke="#9a3a2a" strokeWidth={w * 0.18} fill="none" opacity={0.7} />}
    {lit && R(`${id}p`) > 0.5 && <g><rect x={x + w * 0.55} y={y + h * 0.62} width={w * 0.22} height={h * 0.28} rx={4} fill="#6a3a22" /><path d={`M ${x + w * 0.66} ${y + h * 0.62} q -10 -18 0 -26 q 10 8 0 26`} fill="#4a6a3a" /></g>}
    <path d={`M ${x + w / 2} ${y + 3} V ${y + h - 3} M ${x + 3} ${y + h * 0.48} H ${x + w - 3}`} stroke="#3a2618" strokeWidth={4} />
    {Array.from({length: 4}, (_, i) => <path key={i} d={`M ${x + 3} ${y + (i + 1) * h / 5} H ${x + w - 3}`} stroke="#3a2618" strokeWidth={1.2} opacity={0.6} />)}
    <path d={rock(x - 12, y + h - 2, w + 24, 14, `${id}s`, 0.1)} fill={mix(wall, '#c8bca4', 0.5)} stroke={IK} strokeWidth={2.2} />
    <path d={sm([[x - 12, y + h + 1], [x + w * 0.3, y + h - 9], [x + w * 0.7, y + h - 7], [x + w + 12, y + h + 1], [x + w * 0.5, y + h + 4]])} fill="#f4f8ff" stroke={IK} strokeWidth={1.8} />
  </g>;
};

/* ---------- дверь из досок ---------- */
const Door: React.FC<{id: string; x: number; y: number; w: number; h: number; c?: string}> = ({id, x, y, w, h, c = '#6a4026'}) => {
  const d = `M ${x} ${y} V ${y - h + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y - h + w / 2} V ${y} Z`;
  return <g>
    <path d={`M ${x - 14} ${y} V ${y - h + w / 2} A ${w / 2 + 14} ${w / 2 + 14} 0 0 1 ${x + w + 14} ${y - h + w / 2} V ${y} Z`} fill="#8c8270" stroke={IK} strokeWidth={2.6} />
    {Array.from({length: 7}, (_, i) => { const a = Math.PI * (1 + i / 6), cx = x + w / 2, cy = y - h + w / 2; return <path key={i} d={`M ${cx + Math.cos(a) * w / 2} ${cy + Math.sin(a) * w / 2} L ${cx + Math.cos(a) * (w / 2 + 14)} ${cy + Math.sin(a) * (w / 2 + 14)}`} stroke={IK} strokeWidth={1.8} />; })}
    <defs><clipPath id={`${id}c`}><path d={d} /></clipPath></defs>
    <g clipPath={`url(#${id}c)`}>{Array.from({length: 5}, (_, i) => <g key={i}><rect x={x + (i * w) / 5} y={y - h} width={w / 5} height={h} fill={vary(c, `${id}${i}`, 0.25)} stroke={IK} strokeWidth={1.6} />{[0.3, 0.7].map((u) => <path key={u} d={sm(Array.from({length: 5}, (_, q) => [x + (i + u) * w / 5 + J(`${id}${i}${u}${q}`) * 4, y - h + (q / 4) * h] as V), false)} stroke={dk(c, 0.4)} strokeWidth={1.1} fill="none" />)}</g>)}
      <rect x={x + w * 0.6} y={y - h} width={w * 0.4} height={h} fill="#000" opacity={0.15} /></g>
    <path d={d} fill="none" stroke={IK} strokeWidth={3} />
    {[0.3, 0.75].map((u) => <g key={u}><rect x={x - 2} y={y - h * u - 5} width={w * 0.75} height={10} rx={2} fill="#2c2628" stroke={IK} strokeWidth={1.4} />{[0.12, 0.35, 0.58].map((v) => <circle key={v} cx={x + w * v} cy={y - h * u} r={2.4} fill="#8a8078" />)}</g>)}
    <circle cx={x + w * 0.8} cy={y - h * 0.48} r={7} fill="none" stroke="#2c2628" strokeWidth={4} />
    <path d={sm([[x - 30, y + 4], [x + w * 0.3, y - 10], [x + w + 30, y - 4], [x + w + 40, y + 8]], false)} stroke="#f4f8ff" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>;
};

/* ---------- мелочи улицы ---------- */
const Barrel: React.FC<{x: number; y: number; s?: number; id: string}> = ({x, y, s = 1, id}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -38 0 C -48 -40 -48 -80 -38 -120 L 38 -120 C 48 -80 48 -40 38 0 Z" fill="#7a4e30" stroke={IK} strokeWidth={2.6} />
    {[-24, -8, 8, 24].map((x2, i) => <path key={i} d={`M ${x2} -118 C ${x2 * 1.25} -80 ${x2 * 1.25} -40 ${x2} -2`} stroke={dk('#7a4e30', 0.4)} strokeWidth={1.4} fill="none" />)}
    {[-100, -22].map((yy) => <path key={yy} d={`M -42 ${yy} Q 0 ${yy + 6} 42 ${yy}`} stroke="#2c2628" strokeWidth={7} fill="none" />)}
    <ellipse cx={0} cy={-120} rx={38} ry={9} fill="#8a5a38" stroke={IK} strokeWidth={2.4} />
    <path d={sm([[-38, -122], [-10, -134], [20, -132], [40, -122], [0, -114]])} fill="#f4f8ff" stroke={IK} strokeWidth={1.8} />
    <path d="M 18 -110 C 30 -80 30 -40 22 -6" stroke="#000" strokeWidth={10} opacity={0.18} fill="none" />
    <ellipse cx={0} cy={2} rx={46} ry={8} fill="#000" opacity={0.25} />
    {id && null}
  </g>
);
const Lantern: React.FC<{x: number; y: number; f: number; id: string}> = ({x, y, f, id}) => {
  const fl = 1 + 0.06 * Math.sin(f / 3.3) + 0.04 * Math.sin(f / 1.7);
  return <g>
    <defs><radialGradient id={`${id}g`}><stop offset="0" stopColor="#ffd27a" stopOpacity={0.6} /><stop offset="0.4" stopColor="#ffb050" stopOpacity={0.22} /><stop offset="1" stopColor="#ffb050" stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={300 * fl} fill={`url(#${id}g)`} />
    <path d={`M ${x - 60} ${y - 70} h 60 v 20`} stroke={IK} strokeWidth={6} fill="none" />
    <path d={`M ${x - 60} ${y - 70} q 20 30 50 10`} stroke={IK} strokeWidth={3} fill="none" />
    <path d={`M ${x - 18} ${y - 50} L ${x + 18} ${y - 50} L ${x + 24} ${y + 30} L ${x - 24} ${y + 30} Z`} fill="#ffe2a0" stroke={IK} strokeWidth={3} />
    <ellipse cx={x} cy={y + 6} rx={7} ry={12 * fl} fill="#ff9a30" />
    <path d={`M ${x - 26} ${y - 50} L ${x} ${y - 72} L ${x + 26} ${y - 50} Z`} fill="#2c2628" stroke={IK} strokeWidth={2.6} />
    <path d={`M ${x - 24} ${y + 30} h 48`} stroke={IK} strokeWidth={6} />
  </g>;
};

/* ---------- дом целиком: каменный низ, фахверковый верх, крыша ---------- */
const House: React.FC<{id: string; x: number; y: number; w: number; h: number; stone: string; plaster: string; roof: string; door?: number; f: number; light?: number}> = ({id, x, y, w, h, stone, plaster, roof, door, f, light = 0}) => {
  const fh = h * 0.42, uh = h - fh, rh = w * 0.5;
  const top = y - h;
  return <g>
    {/* труба */}
    <g><rect x={x + w * 0.68} y={top - rh * 0.9} width={44} height={rh * 0.7} fill="#7a4a3a" /><StoneWall id={`${id}ch`} x={x + w * 0.68} y={top - rh * 0.9} w={44} h={rh * 0.7} c="#8a5a46" /><rect x={x + w * 0.68} y={top - rh * 0.9} width={44} height={rh * 0.7} fill="none" stroke={IK} strokeWidth={2.6} />
      <path d={sm([[x + w * 0.68 - 6, top - rh * 0.9], [x + w * 0.68 + 22, top - rh * 0.9 - 12], [x + w * 0.68 + 50, top - rh * 0.9], [x + w * 0.68 + 22, top - rh * 0.9 + 6]])} fill="#f4f8ff" stroke={IK} strokeWidth={1.8} /></g>
    <Smoke f={f} id={`${id}sm`} x={x + w * 0.68 + 22} y={top - rh * 0.9 - 10} s={0.55} c="#c8c4d8" k={0.35} />
    {/* верх: штукатурка + балки */}
    <Plaster id={`${id}pl`} x={x - 10} y={top} w={w + 20} h={uh} c={plaster} />
    {(() => { const n = Math.max(2, Math.round(w / 110)); return <g>
      {Array.from({length: n + 1}, (_, i) => <Beam key={`v${i}`} id={`${id}v${i}`} x1={x - 10 + (i * (w + 20)) / n} y1={top} x2={x - 10 + (i * (w + 20)) / n + J(`${id}vv${i}`) * 4} y2={top + uh} />)}
      {Array.from({length: n}, (_, i) => i % 2 ? <Beam key={`d${i}`} id={`${id}d${i}`} x1={x - 10 + (i * (w + 20)) / n + 8} y1={top + uh - 8} x2={x - 10 + ((i + 1) * (w + 20)) / n - 8} y2={top + uh * 0.45} w={12} /> : null)}
      <Beam id={`${id}hb`} x1={x - 16} y1={top + uh - 6} x2={x + w + 16} y2={top + uh - 6} w={18} />
      {Array.from({length: n}, (_, i) => i % 2 === 0 ? <Win key={`w${i}`} id={`${id}w${i}`} x={x - 10 + ((i + 0.5) * (w + 20)) / n - 30} y={top + uh * 0.24} w={60} h={uh * 0.5} lit={R(`${id}lit${i}`) > 0.3} wall={plaster} /> : null)}
    </g>; })()}
    {/* низ: камень */}
    <StoneWall id={`${id}st`} x={x} y={y - fh} w={w} h={fh} c={stone} light={light} />
    <rect x={x} y={y - fh} width={w} height={fh} fill="none" stroke={IK} strokeWidth={3} />
    {Array.from({length: Math.max(1, Math.round(w / 160))}, (_, i) => { const n = Math.max(1, Math.round(w / 160)); const cx = x + ((i + 0.5) * w) / n; if (door !== undefined && Math.abs(cx - (x + door * w)) < w / n * 0.6) return null; return <Win key={`l${i}`} id={`${id}l${i}`} x={cx - 32} y={y - fh * 0.78} w={64} h={fh * 0.5} lit={R(`${id}ll${i}`) > 0.4} wall={stone} arch />; })}
    {door !== undefined && <Door id={`${id}dr`} x={x + door * w - 40} y={y} w={80} h={150} />}
    {/* крыша с выносом */}
    <Roof id={`${id}rf`} pts={[[x - 34, top + 10], [x + w / 2, top - rh], [x + w + 34, top + 10]]} c={roof} />
    {/* сугроб у стены */}
    <path d={sm([[x - 30, y + 6], [x + w * 0.2, y - 18], [x + w * 0.45, y - 8], [x + w * 0.7, y - 22], [x + w + 30, y + 6]], false) + ` L ${x + w + 30} ${y + 20} L ${x - 30} ${y + 20} Z`} fill="#eef3ff" stroke={IK} strokeWidth={2.2} />
  </g>;
};

/* ---------- небо с живыми облаками ---------- */
const Sky: React.FC<{f: number}> = ({f}) => (
  <g>
    <defs><linearGradient id="ikSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a3460" /><stop offset="0.55" stopColor="#5a5c8a" /><stop offset="0.85" stopColor="#c88a8a" /><stop offset="1" stopColor="#f0b88a" /></linearGradient></defs>
    <rect x={-50} y={-50} width={2020} height={900} fill="url(#ikSky)" />
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={R(`ss${i}`) * 1920} cy={R(`sy${i}`) * 300} r={1 + R(`sr${i}`) * 1.6} fill="#fff6dc" opacity={0.4 + 0.3 * Math.sin(f / 9 + i)} />)}
    {[[260, 170, 1.3], [980, 120, 1.0], [1580, 200, 1.4], [600, 340, 0.8], [1330, 350, 0.9]].map(([x, y, s], i) => {
      // кучевое облако: объединение «пуфов»; контур — обводка под заливкой; низ подсвечен закатом
      const puffs = Array.from({length: 7}, (_, q) => { const u = q / 6 - 0.5; return {cx: x + u * 320 * s + J(`cp${i}${q}`) * 30 * s, cy: y - (1 - Math.abs(u) * 1.6) * 40 * s, r: (46 + R(`cr${i}${q}`) * 34) * s * (1 - Math.abs(u) * 0.8)}; });
      return <g key={i}>
        <defs><clipPath id={`clc${i}`}>{puffs.map((p, q) => <circle key={q} cx={p.cx} cy={p.cy} r={p.r} />)}<rect x={x - 190 * s} y={y - 10 * s} width={380 * s} height={40 * s} rx={20 * s} /></clipPath></defs>
        {puffs.map((p, q) => <circle key={`o${q}`} cx={p.cx} cy={p.cy} r={p.r + 2.2} fill={IK} />)}<rect x={x - 192 * s} y={y - 12 * s} width={384 * s} height={44 * s} rx={22 * s} fill={IK} />
        <g clipPath={`url(#clc${i})`}><rect x={x - 400 * s} y={y - 200 * s} width={800 * s} height={300 * s} fill="#5c5e92" /><defs><linearGradient id={`clg${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d89a9a" stopOpacity={0} /><stop offset="1" stopColor="#e8a898" stopOpacity={0.85} /></linearGradient></defs><rect x={x - 400 * s} y={y - 50 * s} width={800 * s} height={84 * s} fill={`url(#clg${i})`} />
          {puffs.map((p, q) => <circle key={`h${q}`} cx={p.cx - p.r * 0.25} cy={p.cy - p.r * 0.3} r={p.r * 0.55} fill="#7476a8" opacity={0.6} />)}</g>
      </g>;
    })}
  </g>
);

/* ================= пилотный кадр ================= */
const ST: RLook = {...LK.student, hat: 'mortar', build: 'tall'};
const S2: RLook = {...LK.student2, build: 'stout'};
export const InkPilot: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <AbsoluteFill style={{background: '#10101a'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <filter id="ikHand" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={3} /><feDisplacementMap in="SourceGraphic" scale={2.4} xChannelSelector="R" yChannelSelector="G" /></filter>
          <filter id="ikFar" colorInterpolationFilters="sRGB"><feGaussianBlur stdDeviation={1.2} /><feFlood floodColor="#4a4c7a" floodOpacity={0.45} /><feComposite in2="SourceGraphic" operator="in" result="t" /><feGaussianBlur in="SourceGraphic" stdDeviation={1.2} result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="t" /></feMerge></filter>
          <filter id="ikPaper"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={5} /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="linear" slope="0.07" /></feComponentTransfer></filter>
        </defs>
        <Sky f={f} />
        {/* дальний план: шпиль и крыши колледжей */}
        <g filter="url(#ikFar)">
          <path d={sm([[-60, 700], [80, 640], [200, 660], [330, 600], [430, 640], [560, 590], [700, 640], [840, 560], [960, 600], [1080, 540], [1220, 610], [1400, 570], [1560, 630], [1700, 590], [1980, 640], [1980, 760], [-60, 760]])} fill="#3c3e66" stroke={IK} strokeWidth={2} />
          <g transform="translate(1000 640)"><rect x={-60} y={-300} width={120} height={300} fill="#4a4a70" stroke={IK} strokeWidth={2.4} /><path d="M -60 -300 L 0 -480 L 60 -300 Z" fill="#3a3a60" stroke={IK} strokeWidth={2.4} />{[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 60 - 12} -300 L ${sd * 60} -360 L ${sd * 60 + 12} -300 Z`} fill="#3a3a60" stroke={IK} strokeWidth={2} />)}<path d="M -16 -180 V -220 A 16 16 0 0 1 16 -220 V -180 Z" fill="#e8b860" stroke={IK} strokeWidth={2} /><circle cx={0} cy={-120} r={22} fill="#d8d0b8" stroke={IK} strokeWidth={2} /></g>
          {[[150, 650], [420, 640], [1300, 620], [1620, 640]].map(([x, y], i) => <rect key={i} x={x} y={y} width={14} height={18} fill="#e8b860" opacity={0.85} />)}
        </g>
        <g filter="url(#ikHand)">
          {/* средний план: дома */}
          <House id="h1" x={-60} y={880} w={380} h={500} stone="#9a8e7c" plaster="#e0d2b2" roof="#6a4a3a" door={0.55} f={f} />
          <House id="h2" x={370} y={870} w={300} h={430} stone="#8c8494" plaster="#d8c6a0" roof="#5a4a50" f={f} />
          <House id="h4" x={1260} y={870} w={320} h={450} stone="#968a7a" plaster="#e4d6b8" roof="#6e4a3c" door={0.35} f={f} light={1} />
          <House id="h5" x={1620} y={885} w={360} h={520} stone="#8a8090" plaster="#dccaa6" roof="#584650" f={f} light={1} />
          {/* улица: снег, колея, булыжник проглядывает */}
          <path d={sm([[-60, 880], [400, 872], [960, 880], [1500, 870], [1980, 884], [1980, 1100], [-60, 1100]])} fill="#e6ecfa" stroke={IK} strokeWidth={2.4} />
          {/* сугробы: мягкие волны с голубой тенью снизу */}
          {Array.from({length: 16}, (_, i) => { const x = -100 + R(`sd${i}`) * 2000, y = 905 + R(`sdy${i}`) * 170, w = 160 + R(`sdw${i}`) * 220, s = 0.5 + (y - 900) / 200; return <g key={`sd${i}`}><path d={sm([[x, y], [x + w * 0.3, y - 14 * s], [x + w * 0.7, y - 10 * s], [x + w, y], [x + w * 0.5, y + 8 * s]])} fill="#c4d0ec" /><path d={sm([[x, y - 2], [x + w * 0.3, y - 16 * s], [x + w * 0.7, y - 12 * s], [x + w, y - 2]], false)} stroke={IK} strokeWidth={1.6} fill="none" opacity={0.7} /></g>; })}
          {/* булыжник проглядывает только в колее */}
          {Array.from({length: 26}, (_, i) => { const t = R(`cb${i}`), y = 905 + t * 180, side = i % 2 ? 1 : -1; const x = 960 + side * (30 + t * 260) + J(`cbx${i}`) * 50; const s = 0.5 + t; return <path key={i} d={rock(x, y, 38 * s, 16 * s, `cb${i}`)} fill={vary('#7e7a90', `cv${i}`, 0.25)} stroke={IK} strokeWidth={1.6} />; })}
          {[[700, 1, 0], [1240, -1, 1]].map(([x0, dir, i]) => <path key={i} d={sm([[x0 as number, 1100], [(x0 as number) + 60 * (dir as number), 990], [960 + (dir as number) * 30, 900]], false)} stroke="#b8c4e0" strokeWidth={18} fill="none" opacity={0.8} />)}
          {Array.from({length: 18}, (_, i) => { const x = R(`dr${i}`) * 1920, y = 920 + R(`dy${i}`) * 150; return <path key={`d${i}`} d={`M ${x} ${y} q 40 -10 80 0`} stroke="#b0bcdc" strokeWidth={3} fill="none" />; })}
          <Barrel id="b1" x={330} y={930} s={0.9} /><Barrel id="b2" x={390} y={950} s={0.8} />
          {/* сухие кусты как у референса */}
          {[[1220, 960], [120, 1030]].map(([x, y], i) => <g key={`sh${i}`} transform={`translate(${x} ${y})`}>{Array.from({length: 7}, (_, k) => { const a = -Math.PI / 2 + (k - 3) * 0.32; const L = 60 + R(`shl${i}${k}`) * 50; const ex = Math.cos(a) * L, ey = Math.sin(a) * L; return <g key={k}><path d={`M 0 0 Q ${ex * 0.4} ${ey * 0.6} ${ex} ${ey}`} stroke="#6a3e2a" strokeWidth={5} fill="none" /><path d={`M ${ex * 0.6} ${ey * 0.6} l ${ex * 0.25 + 10} ${ey * 0.2}`} stroke="#6a3e2a" strokeWidth={3} /></g>; })}<path d={sm([[-60, 4], [-20, -10], [30, -8], [70, 4], [0, 10]])} fill="#f4f8ff" stroke={IK} strokeWidth={1.8} /></g>)}
          <Lantern x={1180} y={560} f={f} id="ln1" />
          {/* герои */}
          <FaceCtx.Provider value="stern">
            {[[860, 1010, ST, 1], [1010, 1020, S2, -1]].map(([x, y, lk, fc], i) => <g key={i} transform={`translate(${x} ${y}) scale(0.44)`}><ellipse cx={0} cy={6} rx={130} ry={22} fill="#5a6a9a" opacity={0.4} /><Roundie f={f + i * 11} id={`ikp${i}`} act={i ? 'think' : 'talk'} look={lk as RLook} facing={fc as 1 | -1} /></g>)}
          </FaceCtx.Provider>
        </g>
        <Snow f={f} id="iksn" n={90} />
        <Fog f={f} id="ikfg" y0={760} y1={980} c="#b8b8e0" k={0.14} />
        <defs><radialGradient id="ikVig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#0a0818" stopOpacity={0.45} /></radialGradient></defs>
        <rect width={1920} height={1080} fill="url(#ikVig)" />
        <rect width={1920} height={1080} filter="url(#ikPaper)" />
      </svg>
    </AbsoluteFill>
  );
};
