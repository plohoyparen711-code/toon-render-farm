// Ролик 4 — интерьер «3D в 2D»: комната в перспективе (потолок с балками, боковые стены, пол с досками к точке схода).
// Прежняя плоская декорация (1920×1080) встаёт на заднюю стену целиком; на боковых стенах — полки/окно/банки в перспективе.
import React from 'react';
import {INK, SW} from '../HepuTest';
import {random} from 'remotion';
import {blob} from '../soft';
import {mix} from '../en01/shots1';
import {Bloom} from '../fx';

const BX0 = 420, BX1 = 1500, BY0 = 160, BY1 = 767;   // задняя стена
const L = {x0: -200, top0: -200, bot0: 1300};
const yTop = (x: number, side: 'l' | 'r') => { const t = side === 'l' ? (x - L.x0) / (BX0 - L.x0) : (2120 - x) / (2120 - BX1); return L.top0 + t * (BY0 - L.top0); };
const yBot = (x: number, side: 'l' | 'r') => { const t = side === 'l' ? (x - L.x0) / (BX0 - L.x0) : (2120 - x) / (2120 - BX1); return L.bot0 + t * (BY1 - L.bot0); };
const at = (x: number, k: number, side: 'l' | 'r') => yTop(x, side) + k * (yBot(x, side) - yTop(x, side));
const quad = (side: 'l' | 'r', xa: number, xb: number, ka: number, kb: number) => `M ${xa} ${at(xa, ka, side)} L ${xb} ${at(xb, ka, side)} L ${xb} ${at(xb, kb, side)} L ${xa} ${at(xa, kb, side)} Z`;

export type SideDeco = 'shelves' | 'window' | 'jars' | 'plain' | 'tapestry' | 'clocks';
const BOOKS = ['#8a2a2a', '#2a4a6a', '#5a6a2a', '#a87a3a', '#4a2a5a', '#2a6a5a'];

const Side: React.FC<{f: number; id: string; side: 'l' | 'r'; c: string; deco: SideDeco; night?: boolean}> = ({f, id, side, c, deco, night}) => {
  const xs = side === 'l' ? [L.x0, BX0] : [BX1, 2120];
  const wall = `M ${xs[0]} ${side === 'l' ? L.top0 : BY0} L ${xs[1]} ${side === 'l' ? BY0 : L.top0} L ${xs[1]} ${side === 'l' ? BY1 : L.bot0} L ${xs[0]} ${side === 'l' ? L.bot0 : BY1} Z`;
  const inner = side === 'l' ? BX0 : BX1, outer = side === 'l' ? -80 : 2000;
  const span = (a: number, b: number) => [outer + (inner - outer) * a, outer + (inner - outer) * b];
  return (
    <g>
      <path d={wall} fill={c} stroke={INK} strokeWidth={SW + 2} strokeLinejoin="round" />
      <path d={wall} fill="#000" opacity={0.12} />
      {deco === 'shelves' && [0.18, 0.4, 0.62].map((k, r) => { const [xa, xb] = span(0.05, 0.92); return <g key={r}>
        {Array.from({length: 14}, (_, i) => { const a = 0.05 + (i / 14) * 0.85, b = a + 0.05; const [x1, x2] = span(a, b); return <path key={i} d={quad(side, x1, x2, k - 0.15 + (i % 3) * 0.015, k)} fill={BOOKS[(i + r) % BOOKS.length]} stroke={mix(BOOKS[(i + r) % BOOKS.length], '#000000', 0.4)} strokeWidth={2} />; })}
        <path d={quad(side, xa, xb, k, k + 0.025)} fill={mix(c, '#000000', 0.4)} />
      </g>; })}
      {deco === 'jars' && [0.22, 0.46].map((k, r) => { const [xa, xb] = span(0.05, 0.92); return <g key={r}>
        {Array.from({length: 9}, (_, i) => { const a = 0.06 + (i / 9) * 0.84, b = a + 0.07; const [x1, x2] = span(a, b); const jc = ['#f4ead6', '#c8e0d8', '#e8d0a0'][(i + r) % 3]; return <path key={i} d={quad(side, x1, x2, k - 0.12, k)} fill={jc} stroke={mix(jc, '#000000', 0.35)} strokeWidth={2} />; })}
        <path d={quad(side, xa, xb, k, k + 0.025)} fill={mix(c, '#000000', 0.4)} />
      </g>; })}
      {deco === 'window' && (() => { const [x1, x2] = span(0.25, 0.75); return <g>
        <path d={quad(side, x1, x2, 0.16, 0.58)} fill={night ? '#22305a' : '#fff0c8'} stroke="#2a1a14" strokeWidth={17} />
        <path d={quad(side, (x1 + x2) / 2 - 6, (x1 + x2) / 2 + 6, 0.16, 0.58)} fill="#2a1a14" />
        <path d={quad(side, x1, x2, 0.36, 0.38)} fill="#2a1a14" />
        {!night && <g style={{mixBlendMode: 'screen'}} opacity={0.35}><path d={`M ${x1} ${at(x1, 0.16, side)} L ${x2} ${at(x2, 0.16, side)} L ${side === 'l' ? 1300 : 620} 1300 L ${side === 'l' ? 700 : 1220} 1300 Z`} fill="#fff1c4" opacity={0.35} /></g>}
      </g>; })()}
      {deco === 'tapestry' && (() => { const [x1, x2] = span(0.2, 0.8); return <g><path d={quad(side, x1, x2, 0.12, 0.62)} fill="#5a2a3a" stroke="#c8a040" strokeWidth={8} /><path d={quad(side, x1 + (x2 - x1) * 0.1, x2 - (x2 - x1) * 0.1, 0.16, 0.58)} fill="none" stroke="#c8a040" strokeWidth={3} /><ellipse cx={(x1 + x2) / 2} cy={at((x1 + x2) / 2, 0.37, side)} rx={Math.abs(x2 - x1) * 0.18} ry={60} fill="#c8a040" opacity={0.8} />{Array.from({length: 8}, (_, q) => { const xx = x1 + (x2 - x1) * (q + 0.5) / 8; return <path key={q} d={`M ${xx} ${at(xx, 0.62, side)} l 0 24`} stroke="#c8a040" strokeWidth={4} />; })}</g>; })()}
      {deco === 'clocks' && [0.3, 0.55].map((a, i) => { const [x1] = span(a, a); return <g key={i}><ellipse cx={x1} cy={at(x1, 0.3 + i * 0.05, side)} rx={side === 'l' ? 40 + a * 60 : 40 + a * 60} ry={70 + a * 50} fill="#e8dcc0" stroke="#8a6a3a" strokeWidth={6} /><path d={`M ${x1} ${at(x1, 0.3 + i * 0.05, side)} l ${10 * Math.sin(f / 30 + i)} -40`} stroke="#3a2a1a" strokeWidth={5} /></g>; })}
    </g>
  );
};

export const Room3: React.FC<{f: number; id: string; wall: string; floor: string; ceil?: string; left?: SideDeco; right?: SideDeco; night?: boolean; back: React.ReactNode; lamp?: [number, number]}> = ({f, id, wall, floor, ceil, left = 'shelves', right = 'window', night, back, lamp}) => {
  const cc = ceil ?? mix(wall, '#000000', 0.35);
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill={mix(wall, '#000000', 0.3)} />
      {/* задняя стена: прежняя плоская декорация целиком */}
      <svg x={BX0} y={BY0} width={BX1 - BX0} height={BY1 - BY0} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">{back}</svg>
      {/* потолок с балками */}
      <path d={`M -200 -200 L 2120 -200 L ${BX1} ${BY0} L ${BX0} ${BY0} Z`} fill={cc} stroke={INK} strokeWidth={SW + 2} strokeLinejoin="round" />
      {Array.from({length: 7}, (_, i) => { const t = (i + 1) / 8; const y0 = -200 + (BY0 + 200) * (1 - Math.pow(1 - t, 0.5)); const xl = -200 + (BX0 + 200) * (1 - Math.pow(1 - t, 0.5)); const xr = 2120 - (2120 - BX1) * (1 - Math.pow(1 - t, 0.5)); return <path key={i} d={`M ${xl} ${y0} L ${xr} ${y0}`} stroke={mix(cc, '#000000', 0.35)} strokeWidth={14 * (1 - t) + 4} />; })}
      <Side f={f} id={`${id}L`} side="l" c={wall} deco={left} night={night} />
      <Side f={f} id={`${id}R`} side="r" c={mix(wall, '#000000', 0.08)} deco={right} night={night} />
      {/* пол с досками к точке схода */}
      <path d={`M ${BX0} ${BY1} L ${BX1} ${BY1} L 2120 1300 L -200 1300 Z`} fill={floor} stroke={INK} strokeWidth={SW + 2} strokeLinejoin="round" />
      {Array.from({length: 13}, (_, i) => { const t = i / 12; return <path key={i} d={`M ${BX0 + (BX1 - BX0) * t} ${BY1} L ${-200 + 2320 * t} 1300`} stroke={mix(floor, '#000000', 0.22)} strokeWidth={4} />; })}
      {[0.15, 0.4, 0.75].map((t, i) => { const y = BY1 + (1300 - BY1) * t; return <path key={`h${i}`} d={`M -200 ${y} L 2120 ${y}`} stroke={mix(floor, '#000000', 0.15)} strokeWidth={3} opacity={0.6} />; })}
      {/* ковёр */}
      <path d={blob([[700, 880], [1220, 880], [1400, 1060], [520, 1060]], `${id}rug`, 4)} fill="#6a2a2a" opacity={0.45} />
      <path d={blob([[730, 900], [1190, 900], [1350, 1040], [570, 1040]], `${id}rug2`, 3)} fill="none" stroke="#c8a040" strokeWidth={6} opacity={0.5} />
      <path d={`M ${BX0} ${BY0} L ${BX0} ${BY1} M ${BX1} ${BY0} L ${BX1} ${BY1}`} stroke={INK} strokeWidth={SW + 2} />
      {lamp && <Bloom id={`${id}lmp`} x={lamp[0]} y={lamp[1]} r={520} c="#ffc070" k={0.4} f={f} flick={0.03} />}
    </g>
  );
};
