// Реквизит для насыщенных декораций ролика 3 (28.11): кувшины, корзины, жаровни, статуи, сундуки, птицы, облака,
// шатры, глинобитные дома, тростник, камни, леса, знамёна, столы с подношениями, рельефы-фигуры, звёздный потолок.
// Все — в координатах «точка опоры внизу по центру», размер ≈ 1 = средний предмет; масштаб задаёт сцена.
import React from 'react';
import {random} from 'remotion';
import {INK} from '../HepuTest';
import {mix} from '../en01/shots1';
import {Glow} from '../en02/light';

const sw = 6;
export const G: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode; o?: number}> = ({x, y, s = 1, r = 0, children, o}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>{children}</g>;

export const Amphora: React.FC<{c?: string; band?: string}> = ({c = '#c9844a', band = '#2a4a8a'}) => (
  <g strokeLinejoin="round">
    <ellipse cx={10} cy={2} rx={46} ry={10} fill="#000" opacity={0.18} />
    <path d="M -30 0 C -56 -40 -50 -110 -22 -140 L -18 -170 L 18 -170 L 22 -140 C 50 -110 56 -40 30 0 Z" fill={c} stroke={INK} strokeWidth={sw} />
    <path d="M 10 -140 C 40 -110 44 -40 24 0 L 30 0 C 56 -40 50 -110 22 -140 Z" fill={mix(c, '#000000', 0.22)} />
    <path d="M -44 -80 L 44 -80" stroke={band} strokeWidth={10} /><path d="M -40 -64 L 40 -64" stroke={mix(band, '#ffffff', 0.4)} strokeWidth={5} />
    <path d="M -22 -150 C -44 -150 -44 -120 -32 -110 M 22 -150 C 44 -150 44 -120 32 -110" fill="none" stroke={INK} strokeWidth={7} />
  </g>
);
export const Basket: React.FC<{fill?: 'bread' | 'fruit' | 'grain'}> = ({fill = 'fruit'}) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={2} rx={70} ry={12} fill="#000" opacity={0.18} />
    {fill === 'fruit' && [[-30, -66, '#c8402a'], [0, -74, '#e8b030'], [28, -64, '#7a9a3a'], [-12, -56, '#8a2a6a'], [16, -52, '#c8402a']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={20} fill={c as string} stroke={INK} strokeWidth={4} />)}
    {fill === 'bread' && [-34, 0, 34].map((x, i) => <path key={i} d={`M ${x - 22} -50 L ${x} -96 L ${x + 22} -50 Z`} fill="#c8843e" stroke={INK} strokeWidth={4} />)}
    {fill === 'grain' && <path d="M -56 -50 C -40 -90 40 -90 56 -50 Z" fill="#e8c060" stroke={INK} strokeWidth={4} />}
    <path d="M -64 -50 L 64 -50 L 52 0 L -52 0 Z" fill="#b8884a" stroke={INK} strokeWidth={sw} />
    {[-40, -16, 8, 32].map((x) => <path key={x} d={`M ${x} -48 L ${x + 4} -2`} stroke="#8a6030" strokeWidth={4} />)}
    <path d="M -60 -30 L 58 -30" stroke="#8a6030" strokeWidth={4} />
  </g>
);
export const Brazier: React.FC<{f: number}> = ({f}) => (
  <g strokeLinejoin="round">
    <Glow id={`bz${Math.round(f % 3)}`} x={0} y={-190} r={260} c="#ffa040" k={0.6} />
    <path d="M -10 0 L -6 -130 L 6 -130 L 10 0 Z" fill="#7a5a2a" stroke={INK} strokeWidth={sw} />
    <path d="M -50 0 L 50 0 L 30 -20 L -30 -20 Z" fill="#8a6a30" stroke={INK} strokeWidth={sw} />
    <path d="M -60 -160 L 60 -160 L 40 -126 L -40 -126 Z" fill="#b8862a" stroke={INK} strokeWidth={sw} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-34 + i * 34} -160 C ${-54 + i * 34} ${-200 - Math.sin(f / 3 + i) * 12} ${-24 + i * 34} ${-240 - Math.sin(f / 2.5 + i) * 18} ${-24 + i * 34 + Math.sin(f / 4 + i) * 8} -270 C ${6 + i * 34} -220 ${14 + i * 34} -190 ${-4 + i * 34} -160 Z`} fill={['#ff8a3a', '#ffb347', '#ffd870'][i]} stroke={INK} strokeWidth={4} />)}
  </g>
);
// сидящая статуя фараона (вид спереди)
export const Statue: React.FC<{c?: string}> = ({c = '#d8c098'}) => (
  <g strokeLinejoin="round">
    <path d="M -120 0 L -120 -60 L 120 -60 L 120 0 Z" fill={mix(c, '#000000', 0.15)} stroke={INK} strokeWidth={sw} />
    <path d="M -100 -60 L -100 -300 L 100 -300 L 100 -60 Z" fill={mix(c, '#000000', 0.08)} stroke={INK} strokeWidth={sw} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 8} -60 L ${sd * 8} -200 L ${sd * 74} -200 L ${sd * 74} -60 Z`} fill={c} stroke={INK} strokeWidth={5} />)}
    <path d="M -56 -200 L -60 -340 C -30 -356 30 -356 60 -340 L 56 -200 Z" fill={c} stroke={INK} strokeWidth={sw} />
    <path d="M -72 -340 C -86 -420 -50 -460 0 -460 C 50 -460 86 -420 72 -340 L 56 -290 L -56 -290 Z" fill="#e8c040" stroke={INK} strokeWidth={sw} />
    {[0, 1, 2].map((i) => <path key={i} d={`M -70 ${-400 + i * 30} L -50 ${-400 + i * 30} M 70 ${-400 + i * 30} L 50 ${-400 + i * 30}`} stroke="#3a6ab0" strokeWidth={8} />)}
    <ellipse cx={0} cy={-372} rx={40} ry={46} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={-16} cy={-378} r={5} fill={INK} /><circle cx={16} cy={-378} r={5} fill={INK} />
    <path d="M -8 -326 L 8 -326 L 4 -300 L -4 -300 Z" fill="#3a6ab0" stroke={INK} strokeWidth={3} />
    {[-1, 1].map((sd) => <path key={`h${sd}`} d={`M ${sd * 56} -280 L ${sd * 40} -200`} stroke={INK} strokeWidth={6} />)}
  </g>
);
export const Chest: React.FC<{c?: string; open?: boolean}> = ({c = '#d8a030', open}) => (
  <g strokeLinejoin="round">
    <ellipse cx={10} cy={2} rx={110} ry={14} fill="#000" opacity={0.18} />
    <path d="M -100 0 L -100 -110 L 100 -110 L 100 0 Z" fill={c} stroke={INK} strokeWidth={sw} />
    <path d="M 100 0 L 130 -20 L 130 -130 L 100 -110 Z" fill={mix(c, '#000000', 0.25)} stroke={INK} strokeWidth={sw} />
    {open ? <path d="M -100 -110 L -70 -200 L 160 -200 L 130 -130 Z" fill={mix(c, '#000000', 0.1)} stroke={INK} strokeWidth={sw} /> : <path d="M -100 -110 L -70 -130 L 130 -130 L 100 -110 Z" fill={mix(c, '#ffffff', 0.2)} stroke={INK} strokeWidth={sw} />}
    {[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={-56} r={14} fill="#2a4a9a" stroke={INK} strokeWidth={4} />)}
    <path d="M -100 -86 L 100 -86 M -100 -26 L 100 -26" stroke={mix(c, '#000000', 0.3)} strokeWidth={5} />
  </g>
);
export const Wheel: React.FC = () => (
  <g><circle r={90} fill="none" stroke="#d8a030" strokeWidth={18} /><circle r={90} fill="none" stroke={INK} strokeWidth={4} /><circle r={18} fill="#b8862a" stroke={INK} strokeWidth={4} />{[0, 60, 120].map((a) => <path key={a} d="M -86 0 L 86 0" stroke="#b8862a" strokeWidth={10} transform={`rotate(${a})`} />)}</g>
);
export const Birds: React.FC<{f: number; n?: number; seed?: string}> = ({f, n = 5, seed = 'b'}) => (
  <g fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round">
    {Array.from({length: n}, (_, i) => { const x = random(`${seed}x${i}`) * 600 + Math.sin(f / 40 + i) * 10, y = random(`${seed}y${i}`) * 140, w = Math.sin(f / 4 + i * 2) * 8; return <path key={i} d={`M ${x - 18} ${y + w} Q ${x - 8} ${y - 6} ${x} ${y + 2} Q ${x + 8} ${y - 6} ${x + 18} ${y + w}`} />; })}
  </g>
);
export const Cloud: React.FC<{w?: number; c?: string; o?: number}> = ({w = 300, c = '#ffffff', o = 0.85}) => (
  <g opacity={o}><path d={`M ${-w / 2} 0 C ${-w / 2} ${-w * 0.2} ${-w * 0.25} ${-w * 0.25} ${-w * 0.15} ${-w * 0.15} C ${-w * 0.1} ${-w * 0.38} ${w * 0.2} ${-w * 0.38} ${w * 0.22} ${-w * 0.16} C ${w * 0.4} ${-w * 0.24} ${w / 2} ${-w * 0.1} ${w / 2} 0 Z`} fill={c} /><path d={`M ${-w / 2} 0 L ${w / 2} 0`} stroke={mix(c, '#000000', 0.08)} strokeWidth={6} /></g>
);
export const Tent: React.FC<{c?: string}> = ({c = '#e8dcc0'}) => (
  <g strokeLinejoin="round">
    <ellipse cx={20} cy={2} rx={140} ry={14} fill="#000" opacity={0.15} />
    <path d="M -120 0 L 0 -130 L 120 0 Z" fill={c} stroke={INK} strokeWidth={sw} />
    <path d="M 0 -130 L 120 0 L 160 -10 L 40 -136 Z" fill={mix(c, '#000000', 0.2)} stroke={INK} strokeWidth={sw} />
    <path d="M -30 0 L 0 -70 L 30 0 Z" fill="#4a3424" stroke={INK} strokeWidth={4} />
    {[-80, -40, 40, 80].map((x) => <path key={x} d={`M ${x} ${-Math.abs(120 - Math.abs(x)) * 1.08 + 0} L ${x * 0.98} 0`} stroke={mix(c, '#000000', 0.12)} strokeWidth={3} />)}
    <path d="M 0 -130 L 0 -150" stroke={INK} strokeWidth={6} /><path d="M 0 -150 L 26 -142 L 0 -136" fill="#c8402a" stroke={INK} strokeWidth={3} />
  </g>
);
export const MudHouse: React.FC<{c?: string; w?: number}> = ({c = '#c8a072', w = 220}) => (
  <g strokeLinejoin="round">
    <ellipse cx={30} cy={2} rx={w * 0.7} ry={14} fill="#000" opacity={0.15} />
    <path d={`M ${-w / 2} 0 L ${-w / 2} -150 L ${w / 2} -150 L ${w / 2} 0 Z`} fill={c} stroke={INK} strokeWidth={sw} />
    <path d={`M ${w / 2} 0 L ${w / 2 + 50} -20 L ${w / 2 + 50} -170 L ${w / 2} -150 Z`} fill={mix(c, '#000000', 0.22)} stroke={INK} strokeWidth={sw} />
    <path d={`M ${-w / 2} -150 L ${-w / 2 + 50} -170 L ${w / 2 + 50} -170 L ${w / 2} -150 Z`} fill={mix(c, '#ffffff', 0.15)} stroke={INK} strokeWidth={5} />
    <path d="M -24 0 L -24 -84 L 24 -84 L 24 0 Z" fill="#3a2414" stroke={INK} strokeWidth={5} />
    <path d={`M ${w / 2 - 60} -110 L ${w / 2 - 30} -110 L ${w / 2 - 30} -84 L ${w / 2 - 60} -84 Z`} fill="#3a2414" stroke={INK} strokeWidth={4} />
    {Array.from({length: 4}, (_, i) => <path key={i} d={`M ${-w / 2} ${-30 - i * 32} L ${w / 2} ${-30 - i * 32}`} stroke={mix(c, '#000000', 0.12)} strokeWidth={3} />)}
    <path d={`M ${-w / 2 + 20} -170 L ${-w / 2 + 20} -196 M ${-w / 2 + 50} -176 L ${-w / 2 + 50} -200`} stroke="#8a6a3a" strokeWidth={6} />
  </g>
);
export const Reeds: React.FC<{f: number; n?: number; c?: string}> = ({f, n = 9, c = '#6e8a44'}) => (
  <g fill="none" strokeLinecap="round">
    {Array.from({length: n}, (_, i) => <path key={i} d={`M ${-n * 9 + i * 18} 0 C ${-n * 9 + i * 18 - 6} -80 ${-n * 9 + i * 20 + Math.sin(f / 15 + i) * 8} -150 ${-n * 9 + i * 22 + Math.sin(f / 15 + i) * 12} -${180 + (i % 3) * 30}`} stroke={i % 2 ? c : mix(c, '#000000', 0.15)} strokeWidth={9} />)}
    {[0, 3, 6].map((i) => <ellipse key={`h${i}`} cx={-n * 9 + i * 22 + Math.sin(f / 15 + i) * 12} cy={-190 - (i % 3) * 30} rx={9} ry={20} fill="#8a6a34" stroke={INK} strokeWidth={3} />)}
  </g>
);
export const Rock: React.FC<{c?: string; w?: number}> = ({c = '#c8a070', w = 120}) => (
  <g strokeLinejoin="round"><path d={`M ${-w / 2} 0 C ${-w / 2} ${-w * 0.4} ${-w * 0.2} ${-w * 0.55} 0 ${-w * 0.5} C ${w * 0.3} ${-w * 0.6} ${w / 2} ${-w * 0.3} ${w / 2} 0 Z`} fill={c} stroke={INK} strokeWidth={5} /><path d={`M 0 ${-w * 0.5} C ${w * 0.3} ${-w * 0.6} ${w / 2} ${-w * 0.3} ${w / 2} 0 L ${w * 0.1} 0 C ${w * 0.2} ${-w * 0.2} ${w * 0.15} ${-w * 0.4} 0 ${-w * 0.5} Z`} fill={mix(c, '#000000', 0.2)} /></g>
);
export const Scaffold: React.FC<{h?: number; w?: number}> = ({h = 300, w = 220}) => (
  <g stroke="#7a5228" strokeLinecap="round" fill="none">
    {[0, w / 2, w].map((x) => <path key={x} d={`M ${x - w / 2} 0 L ${x - w / 2 + 6} ${-h}`} strokeWidth={10} />)}
    {[0.3, 0.62, 0.92].map((k) => <path key={k} d={`M ${-w / 2} ${-h * k} L ${w / 2 + 6} ${-h * k}`} strokeWidth={9} />)}
    <path d={`M ${-w / 2} 0 L ${w / 2} ${-h * 0.6} M ${w / 2} 0 L ${-w / 2} ${-h * 0.6}`} strokeWidth={5} opacity={0.8} />
    {[0.3, 0.62].map((k) => <path key={`p${k}`} d={`M ${-w / 2} ${-h * k - 6} L ${w / 2 + 6} ${-h * k - 6}`} stroke="#c8a060" strokeWidth={14} />)}
  </g>
);
export const Banner: React.FC<{f: number; c?: string; h?: number}> = ({f, c = '#a83a2a', h = 300}) => (
  <g strokeLinejoin="round"><path d={`M 0 0 L 0 ${-h}`} stroke="#6a4a26" strokeWidth={10} /><path d={`M 4 ${-h + 10} L ${80 + Math.sin(f / 10) * 6} ${-h + 24} L ${76 + Math.sin(f / 9) * 8} ${-h + 120} L 4 ${-h + 110} Z`} fill={c} stroke={INK} strokeWidth={5} /><circle cx={0} cy={-h - 8} r={10} fill="#d8a030" stroke={INK} strokeWidth={4} /></g>
);
export const OfferingTable: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M -110 -90 L 110 -90 L 110 -110 L -110 -110 Z" fill="#c8a070" stroke={INK} strokeWidth={sw} />
    <path d="M -90 -90 L -86 0 M 90 -90 L 86 0" stroke={INK} strokeWidth={10} />
    {[[-70, '#c8402a'], [-30, '#e8b030'], [10, '#7a9a3a'], [50, '#c8843e']].map(([x, c], i) => i < 3 ? <circle key={i} cx={x as number} cy={-130} r={22} fill={c as string} stroke={INK} strokeWidth={4} /> : <path key={i} d="M 30 -110 L 60 -170 L 90 -110 Z" fill={c as string} stroke={INK} strokeWidth={4} />)}
    <path d="M -90 -150 C -100 -190 -60 -200 -56 -156" fill="#7a9a3a" stroke={INK} strokeWidth={4} />
  </g>
);
// рельеф на стене: египетская фигура в профиль с руками (цветная, плоская)
export const ReliefFigure: React.FC<{c?: string; skin?: string; pose?: 0 | 1 | 2}> = ({c = '#f4ead2', skin = '#b8643a', pose = 0}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M -8 -170 C -22 -170 -26 -150 -16 -140 L 16 -138 C 22 -150 16 -172 -8 -170 Z" fill="#1a1412" stroke={INK} strokeWidth={3} />
    <circle cx={2} cy={-150} r={16} fill={skin} stroke={INK} strokeWidth={3} /><circle cx={10} cy={-152} r={2.5} fill={INK} />
    <path d="M -14 -132 L 16 -132 L 20 -78 L -18 -78 Z" fill={skin} stroke={INK} strokeWidth={3} />
    <path d="M -20 -80 L 22 -80 L 28 -30 L -26 -30 Z" fill={c} stroke={INK} strokeWidth={3} />
    <path d="M -12 -30 L -22 0 M 12 -30 L 22 0" stroke={skin} strokeWidth={9} />
    {pose === 0 && <path d="M 14 -126 L 44 -110 L 60 -130" fill="none" stroke={skin} strokeWidth={8} />}
    {pose === 1 && <path d="M 14 -126 L 40 -150 L 46 -180" fill="none" stroke={skin} strokeWidth={8} />}
    {pose === 2 && <><path d="M 14 -126 L 40 -100 L 60 -100" fill="none" stroke={skin} strokeWidth={8} /><path d="M 52 -118 L 70 -118 L 66 -84 L 56 -84 Z" fill="#c9844a" stroke={INK} strokeWidth={3} /></>}
    <path d="M -12 -126 L -26 -96 L -18 -76" fill="none" stroke={skin} strokeWidth={8} />
  </g>
);
// колонна с капителью-лотосом (вид спереди)
export const LotusColumn: React.FC<{h?: number; c?: string}> = ({h = 500, c = '#e6cf9a'}) => (
  <g strokeLinejoin="round">
    <path d={`M -50 0 L -44 ${-h + 80} L 44 ${-h + 80} L 50 0 Z`} fill={c} stroke={INK} strokeWidth={sw} />
    <path d={`M 14 0 L 14 ${-h + 80} L 44 ${-h + 80} L 50 0 Z`} fill={mix(c, '#000000', 0.18)} />
    {[0.2, 0.45, 0.7].map((k) => <path key={k} d={`M -47 ${-h * k} L 47 ${-h * k}`} stroke="#2a4a8a" strokeWidth={8} />)}
    <path d={`M -44 ${-h + 80} C -90 ${-h + 40} -80 ${-h} -50 ${-h} L 50 ${-h} C 80 ${-h} 90 ${-h + 40} 44 ${-h + 80} Z`} fill="#3a7a6a" stroke={INK} strokeWidth={sw} />
    {[-30, 0, 30].map((x) => <path key={x} d={`M ${x} ${-h + 80} L ${x * 1.3} ${-h + 4}`} stroke="#2a5a4a" strokeWidth={5} />)}
    <path d={`M -60 ${-h} L 60 ${-h} L 60 ${-h - 24} L -60 ${-h - 24} Z`} fill={mix(c, '#ffffff', 0.1)} stroke={INK} strokeWidth={5} />
  </g>
);
// 26.11: «одетая» стена для простых интерьеров: кладка, фриз сверху, цоколь, пол с плитами
export const WallDress: React.FC<{c: string; floorY?: number; floor?: string; id: string; frieze?: boolean}> = ({c, floorY = 900, floor, id, frieze = true}) => {
  const d = mix(c, '#000000', 0.14), l = mix(c, '#ffffff', 0.12);
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill={c} />
      {Array.from({length: Math.ceil((floorY + 200) / 90)}, (_, r) => <g key={r}><path d={`M -200 ${-200 + r * 90} L 2200 ${-200 + r * 90}`} stroke={d} strokeWidth={3} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M ${-200 + i * 180 + (r % 2) * 90} ${-200 + r * 90} l 0 90`} stroke={d} strokeWidth={3} />)}</g>)}
      {Array.from({length: 10}, (_, i) => <rect key={`h${i}`} x={random(`${id}hx${i}`) * 1900} y={random(`${id}hy${i}`) * floorY} width={60 + random(`${id}hw${i}`) * 80} height={14} fill={l} opacity={0.5} />)}
      {frieze && <g><rect x={-200} y={-200} width={2400} height={250} fill={mix(c, '#000000', 0.06)} /><path d="M -200 50 L 2200 50" stroke="#2a4a8a" strokeWidth={14} /><path d="M -200 30 L 2200 30" stroke="#8a2a1a" strokeWidth={8} />{Array.from({length: 40}, (_, i) => <path key={`lf${i}`} d={`M ${-180 + i * 60} 20 C ${-196 + i * 60} -10 ${-186 + i * 60} -30 ${-180 + i * 60} -36 C ${-174 + i * 60} -30 ${-164 + i * 60} -10 ${-180 + i * 60} 20 Z`} fill={i % 2 ? '#3a7a6a' : '#2a4a8a'} />)}</g>}
      <rect x={-200} y={floorY - 70} width={2400} height={70} fill={d} />
      <path d={`M -200 ${floorY - 70} L 2200 ${floorY - 70}`} stroke="#8a2a1a" strokeWidth={8} />
      <path d={`M -200 ${floorY} L 2200 ${floorY} L 2200 1300 L -200 1300 Z`} fill={floor ?? mix(c, '#3a2410', 0.55)} stroke={INK} strokeWidth={sw} />
      {Array.from({length: 11}, (_, i) => <path key={`fl${i}`} d={`M ${-200 + i * 240} ${floorY} L ${-700 + i * 340} 1300`} stroke={mix(floor ?? mix(c, '#3a2410', 0.55), '#000000', 0.18)} strokeWidth={4} />)}
      {[floorY + 90, floorY + 220].map((y) => <path key={y} d={`M -200 ${y} L 2200 ${y}`} stroke={mix(floor ?? mix(c, '#3a2410', 0.55), '#000000', 0.18)} strokeWidth={4} />)}
    </g>
  );
};
export const Pottery: React.FC<{n?: number; seed?: string}> = ({n = 4, seed = 'pt'}) => (
  <g>{Array.from({length: n}, (_, i) => <G key={i} x={i * 70 - n * 35} y={(i % 2) * 14} s={0.5 + random(`${seed}${i}`) * 0.35}><Amphora c={['#c9844a', '#b86a3a', '#d8a060', '#a85a34'][i % 4]} band={['#2a4a8a', '#8a2a1a', '#2a6a4a'][i % 3]} /></G>)}</g>
);
