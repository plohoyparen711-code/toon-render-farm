// Ролик 4 — ближний передний план (в координатах экрана, слегка размыт): даёт глубину кадру, как в кино.
// Кладётся поверх сцены, но под надписи. Ничего не движется, кроме лёгкого покачивания листьев/тростника.
import React from 'react';
import {random} from 'remotion';
import {blob, softRect, ink} from '../soft';
import {mix} from '../en01/shots1';

const Blur: React.FC<{id: string; b?: number; children: React.ReactNode}> = ({id, b = 5, children}) => (
  <g><defs><filter id={`${id}fgb`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={b} /></filter></defs><g filter={`url(#${id}fgb)`}>{children}</g></g>
);
type Side = 'l' | 'r';
const flip = (side: Side) => (side === 'r' ? 'translate(1920 0) scale(-1 1)' : '');

/* ветка с листьями сверху-сбоку */
export const FgBranch: React.FC<{f: number; id: string; side?: Side; c?: string; y?: number}> = ({f, id, side = 'l', c = '#3a6a3a', y = 0}) => (
  <Blur id={id} b={4}><g transform={`${flip(side)} translate(0 ${y})`}>
    <path d={`M -40 60 C 200 40 380 120 ${560 + Math.sin(f / 40) * 6} 210`} stroke="#3a2a1e" strokeWidth={22} fill="none" strokeLinecap="round" />
    {Array.from({length: 16}, (_, i) => { const t = i / 15, x = -20 + t * 560, yy = 60 + t * t * 150 + (i % 2 ? -30 : 30) + Math.sin(f / 30 + i) * 4; return <ellipse key={i} cx={x} cy={yy} rx={50} ry={24} transform={`rotate(${(i % 2 ? -30 : 30) + Math.sin(f / 25 + i) * 6} ${x} ${yy})`} fill={mix(c, '#000000', (i % 3) * 0.08)} />; })}
  </g></Blur>
);
/* тростник/трава снизу */
export const FgReeds: React.FC<{f: number; id: string; side?: Side; c?: string; w?: number}> = ({f, id, side = 'l', c = '#3a5a32', w = 420}) => (
  <Blur id={id} b={4}><g transform={flip(side)}>
    {Array.from({length: 18}, (_, i) => { const x = -20 + (i / 17) * w, h = 260 + random(`${id}h${i}`) * 260, sw = Math.sin(f / 22 + i) * 10; return <path key={i} d={`M ${x} 1100 C ${x - 6} ${1100 - h * 0.5} ${x + sw} ${1100 - h * 0.8} ${x + sw * 1.6} ${1100 - h}`} stroke={i % 2 ? c : mix(c, '#000000', 0.2)} strokeWidth={16} fill="none" strokeLinecap="round" />; })}
    {[2, 7, 12].map((i) => { const x = -20 + (i / 17) * w; return <ellipse key={`h${i}`} cx={x + Math.sin(f / 22 + i) * 16} cy={1100 - 300 - random(`${id}h${i}`) * 200} rx={12} ry={34} fill="#6a4a2a" />; })}
  </g></Blur>
);
/* колонна/косяк у края (интерьеры, улицы) */
export const FgColumn: React.FC<{id: string; side?: Side; c?: string; w?: number}> = ({id, side = 'r', c = '#4a3424', w = 170}) => (
  <Blur id={id} b={5}><g transform={flip(side)}><path d={softRect(-60, -100, w + 60, 1300, `${id}col`, 4, 10)} fill={c} /><path d={`M ${w - 30} -100 L ${w - 30} 1200`} stroke={mix(c, '#ffffff', 0.2)} strokeWidth={10} opacity={0.5} /></g></Blur>
);
/* занавес у края */
export const FgCurtain: React.FC<{f: number; id: string; side?: Side; c?: string}> = ({f, id, side = 'l', c = '#8a2a3a'}) => (
  <Blur id={id} b={4}><g transform={flip(side)}>
    <path d={blob([[-60, -60], [260, -60], [230 + Math.sin(f / 50) * 6, 400], [170, 800], [210, 1140], [-60, 1140]], `${id}ct`, 6)} fill={c} />
    {[60, 130, 190].map((x, i) => <path key={i} d={`M ${x} -60 C ${x - 10} 300 ${x + 10} 700 ${x - 20} 1140`} stroke={mix(c, '#000000', 0.25)} strokeWidth={10} fill="none" />)}
  </g></Blur>
);
/* край стола внизу с предметами (книги, свеча, перо) */
export const FgTable: React.FC<{f: number; id: string; c?: string; candle?: boolean}> = ({f, id, c = '#5a3a24', candle = true}) => (
  <Blur id={id} b={5}>
    <path d={blob([[-100, 980], [700, 960], [2020, 990], [2020, 1200], [-100, 1200]], `${id}tb`, 4)} fill={c} />
    <path d={softRect(120, 880, 260, 90, `${id}b1`, 3, 8)} fill="#7a2a2a" /><path d={softRect(150, 820, 220, 70, `${id}b2`, 3, 8)} fill="#2a4a6a" />
    {candle && <><path d={softRect(1640, 820, 40, 150, `${id}cd`, 2, 8)} fill="#f4ead2" /><path d={`M 1660 820 C 1680 790 ${1676 + Math.sin(f / 3) * 4} 770 1660 755 C 1648 776 1644 796 1660 820 Z`} fill="#ffb347" /></>}
    <path d="M 1400 960 C 1480 860 1560 820 1620 780" stroke="#e8e0d0" strokeWidth={10} fill="none" strokeLinecap="round" />
  </Blur>
);
/* камни/песок внизу */
export const FgRocks: React.FC<{id: string; c?: string}> = ({id, c = '#8a6a4a'}) => (
  <Blur id={id} b={5}>
    {[[120, 1080, 200], [1760, 1090, 240], [420, 1110, 120]].map(([x, y, w], i) => <path key={i} d={blob([[x - w, y + 40], [x - w * 0.7, y - w * 0.5], [x, y - w * 0.7], [x + w * 0.8, y - w * 0.4], [x + w, y + 40]], `${id}r${i}`, 8)} fill={mix(c, '#000000', i * 0.1)} />)}
  </Blur>
);
/* силуэты голов зрителей снизу (вид из-за спин) */
export const FgHeads: React.FC<{id: string; colors?: string[]; hats?: boolean}> = ({id, colors = ['#2a1a14', '#3a2a1e', '#1a1210'], hats}) => (
  <Blur id={id} b={6}>
    {[[260, 1060, 190], [760, 1090, 210], [1300, 1070, 190], [1760, 1100, 220]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.95} fill={colors[i % colors.length]} />{hats && <path d={`M ${x - r * 1.3} ${y - r * 0.6} L ${x + r * 1.3} ${y - r * 0.6} L ${x + r * 0.7} ${y - r * 0.75} L ${x + r * 0.6} ${y - r * 1.2} L ${x - r * 0.6} ${y - r * 1.2} L ${x - r * 0.7} ${y - r * 0.75} Z`} fill="#3a2a1e" />}<path d={softRect(x - r * 1.2, y + r * 0.5, r * 2.4, 400, `${id}sh${i}`, 3, 30)} fill={mix(colors[i % colors.length], '#4a3a5a', 0.3)} /></g>)}
  </Blur>
);
/* рама окна — взгляд изнутри наружу */
export const FgWindow: React.FC<{id: string; c?: string}> = ({id, c = '#3a2418'}) => (
  <g><path fillRule="evenodd" d={`M -200 -200 L 2120 -200 L 2120 1280 L -200 1280 Z M 220 140 L 220 940 L 1700 940 L 1700 140 Z`} fill={c} /><path d="M 960 140 L 960 940 M 220 540 L 1700 540" stroke={c} strokeWidth={26} /><path d={softRect(180, 930, 1560, 50, `${id}sill`, 3, 8)} fill={mix(c, '#ffffff', 0.15)} /></g>
);
/* кактусы/агава у края (Мексика) */
export const FgAgave: React.FC<{id: string; side?: Side}> = ({id, side = 'r'}) => (
  <Blur id={id} b={4}><g transform={`${flip(side)}`}>{Array.from({length: 9}, (_, i) => { const a = -150 + i * 16; const k = (a * Math.PI) / 180; return <path key={i} d={`M 140 1120 Q ${140 + Math.cos(k) * 160} ${1120 + Math.sin(k) * 200} ${140 + Math.cos(k) * 380} ${1120 + Math.sin(k) * 460}`} stroke={i % 2 ? '#4a7a5a' : '#3a6a4a'} strokeWidth={46} fill="none" strokeLinecap="round" />; })}</g></Blur>
);
/* сосульки/снег у верхнего края (зима) */
export const FgSnowEaves: React.FC<{id: string}> = ({id}) => (
  <Blur id={id} b={3}><path d={blob([[-100, -100], [2020, -100], [2020, 60], [1500, 90], [960, 70], [400, 100], [-100, 70]], `${id}se`, 6)} fill="#f4f6fc" />{Array.from({length: 14}, (_, i) => <path key={i} d={`M ${60 + i * 140} 80 L ${74 + i * 140} ${150 + (i % 3) * 40} L ${88 + i * 140} 80 Z`} fill="#dfeaf8" />)}</Blur>
);
