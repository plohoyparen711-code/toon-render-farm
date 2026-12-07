// «3D в 2D» (27.11, по референсу пользователя): комнаты и предметы задаются в 3D (см: x вправо, y вверх, z вглубь),
// проецируются камерой с перспективой и рисуются плоскими заливками с контуром — как нарисованная от руки 2D-сцена,
// но с правильной перспективой, объёмом и светом по граням.
import React from 'react';
import {random} from 'remotion';
import {INK} from '../HepuTest';
import {mix} from '../en01/shots1';
import {Glow} from '../en02/light';

export type P3 = [number, number, number];
export type Cam = {x: number; y: number; f: number; cx: number; cy: number};
export const CAM: Cam = {x: 0, y: 150, f: 1000, cx: 960, cy: 540};
export const pr = (p: P3, c: Cam = CAM): [number, number] => [c.cx + (c.f * (p[0] - c.x)) / p[2], c.cy - (c.f * (p[1] - c.y)) / p[2]];
const pts = (ps: P3[], c: Cam) => ps.map((p) => pr(p, c).map((v) => v.toFixed(1)).join(' ')).join(' L ');
// shade: мягкий градиент поверх грани (v — темнее книзу, u — темнее кверху, h — темнее вправо, l — влево); нужен <RoomDefs/> в кадре
export const Quad: React.FC<{ps: P3[]; fill: string; cam?: Cam; stroke?: string | null; sw?: number; opacity?: number; shade?: 'v' | 'u' | 'h' | 'l'}> = ({ps, fill, cam = CAM, stroke = INK, sw = 5, opacity, shade}) => (
  <g opacity={opacity}>
    <path d={`M ${pts(ps, cam)} Z`} fill={fill} stroke={shade ? 'none' : stroke ?? 'none'} strokeWidth={sw} strokeLinejoin="round" />
    {shade && <path d={`M ${pts(ps, cam)} Z`} fill={`url(#rs-${shade})`} stroke={stroke ?? 'none'} strokeWidth={sw} strokeLinejoin="round" />}
  </g>
);
export const RoomDefs: React.FC<{k?: number}> = ({k = 0.32}) => (
  <defs>
    {([['v', 0, 0, 0, 1], ['u', 0, 1, 0, 0], ['h', 0, 0, 1, 0], ['l', 1, 0, 0, 0]] as [string, number, number, number, number][]).map(([id, x1, y1, x2, y2]) => (
      <linearGradient key={id} id={`rs-${id}`} x1={x1} y1={y1} x2={x2} y2={y2}><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={k} /></linearGradient>
    ))}
  </defs>
);
// кладка на вертикальной стене: ряды и шахматные швы. Стена — плоскость z=const (x0..x1) или x=const (z0..z1)
export const Masonry: React.FC<{cam?: Cam; x?: number; z?: number; a0: number; a1: number; y0: number; y1: number; bh?: number; bw?: number; c?: string; sw?: number}> = ({cam = CAM, x, z, a0, a1, y0, y1, bh = 40, bw = 90, c = 'rgba(60,30,10,0.35)', sw = 3}) => {
  const P = (a: number, y: number): P3 => (z !== undefined ? [a, y, z] : [x as number, y, a]);
  const out: React.ReactNode[] = [];
  for (let y = y0, r = 0; y < y1; y += bh, r++) {
    out.push(<Quad key={`r${r}`} cam={cam} ps={[P(a0, y), P(a1, y)]} fill="none" stroke={c} sw={sw} />);
    for (let a = a0 + (r % 2 ? bw / 2 : 0); a < a1; a += bw) out.push(<Quad key={`c${r}-${a}`} cam={cam} ps={[P(a, y), P(a, Math.min(y1, y + bh))]} fill="none" stroke={c} sw={sw} />);
  }
  return <g>{out}</g>;
};
// коробка: видимые грани по положению камеры; top светлее, боковые темнее
export const Box: React.FC<{x0: number; x1: number; y0: number; y1: number; z0: number; z1: number; c: string; cam?: Cam; sw?: number; top?: string}> = ({x0, x1, y0, y1, z0, z1, c, cam = CAM, sw = 5, top}) => {
  const faces: React.ReactNode[] = [];
  if (cam.x < x0) faces.push(<Quad key="l" cam={cam} sw={sw} ps={[[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]} fill={mix(c, '#000000', 0.2)} />);
  if (cam.x > x1) faces.push(<Quad key="r" cam={cam} sw={sw} ps={[[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]]} fill={mix(c, '#000000', 0.2)} />);
  if (cam.y > y1) faces.push(<Quad key="t" cam={cam} sw={sw} ps={[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]} fill={top ?? mix(c, '#ffffff', 0.14)} />);
  if (cam.y < y0) faces.push(<Quad key="b" cam={cam} sw={sw} ps={[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]} fill={mix(c, '#000000', 0.3)} />);
  faces.push(<Quad key="f" cam={cam} sw={sw} ps={[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]} fill={c} />);
  return <g>{faces}</g>;
};
// человек/предмет в точке пола (x, z): позиция ступней на экране и масштаб (рост 175 см ≈ 900 ед. персонажа)
export const place = (x: number, z: number, cam: Cam = CAM, y = 0) => { const [sx, sy] = pr([x, y, z], cam); return {x: sx, y: sy, s: (cam.f / z) * (175 / 900)}; };

/* ---------- кабинет XIX века (Шампольон, 1822): ночь, лампа на столе ---------- */
export const Study: React.FC<{f: number; cam?: Cam; children?: React.ReactNode; front?: React.ReactNode}> = ({f, cam = CAM, children, front}) => {
  const W = 420, H = 330, D = 820, N = 230;
  const wall = '#6a7a5a', panel = '#5a3e26', floor = '#7a5232';
  return (
    <g>
      {/* потолок, стены, пол */}
      <Quad cam={cam} ps={[[-W, H, N], [W, H, N], [W, H, D], [-W, H, D]]} fill="#4a3a2a" />
      <Quad cam={cam} ps={[[-W, 0, D], [W, 0, D], [W, H, D], [-W, H, D]]} fill={wall} />
      <Quad cam={cam} ps={[[-W, 0, N], [-W, 0, D], [-W, H, D], [-W, H, N]]} fill={mix(wall, '#000000', 0.12)} />
      <Quad cam={cam} ps={[[W, 0, N], [W, 0, D], [W, H, D], [W, H, N]]} fill={mix(wall, '#000000', 0.2)} />
      <Quad cam={cam} ps={[[-W, 0, N], [W, 0, N], [W, 0, D], [-W, 0, D]]} fill={floor} />
      {Array.from({length: 13}, (_, i) => { const x = -W + (i * 2 * W) / 12; return <Quad key={`fb${i}`} cam={cam} ps={[[x, 0, N], [x, 0, D]]} fill="none" stroke={mix(floor, '#000000', 0.25)} sw={3} />; })}
      {/* деревянные панели снизу на стенах */}
      <Quad cam={cam} ps={[[-W, 0, D], [W, 0, D], [W, 110, D], [-W, 110, D]]} fill={panel} />
      <Quad cam={cam} ps={[[-W, 0, N], [-W, 0, D], [-W, 110, D], [-W, 110, N]]} fill={mix(panel, '#000000', 0.12)} />
      <Quad cam={cam} ps={[[W, 0, N], [W, 0, D], [W, 110, D], [W, 110, N]]} fill={mix(panel, '#000000', 0.2)} />
      {Array.from({length: 5}, (_, i) => { const x = -W + 40 + i * ((2 * W - 80) / 5); return <Quad key={`pn${i}`} cam={cam} ps={[[x + 10, 20, D], [x + 140, 20, D], [x + 140, 90, D], [x + 10, 90, D]]} fill={mix(panel, '#ffffff', 0.06)} sw={3} />; })}
      {/* обои: полоски */}
      {Array.from({length: 18}, (_, i) => { const x = -W + 20 + i * 47; return <Quad key={`wp${i}`} cam={cam} ps={[[x, 110, D], [x, H, D]]} fill="none" stroke={mix(wall, '#000000', 0.1)} sw={3} />; })}
      {/* картина с пирамидой на дальней стене */}
      <Quad cam={cam} ps={[[-150, 170, D], [60, 170, D], [60, 290, D], [-150, 290, D]]} fill="#3a2a1a" sw={6} />
      <Quad cam={cam} ps={[[-140, 180, D], [50, 180, D], [50, 280, D], [-140, 280, D]]} fill="#e8b878" sw={3} />
      <Quad cam={cam} ps={[[-110, 182, D], [-45, 260, D], [20, 182, D]]} fill="#f1d7a0" sw={3} />
      {/* окно на правой стене (ночь) */}
      <Quad cam={cam} ps={[[W, 120, 430], [W, 120, 640], [W, 290, 640], [W, 290, 430]]} fill="#1c2a50" sw={6} />
      <Quad cam={cam} ps={[[W, 205, 430], [W, 205, 640]]} fill="none" sw={8} stroke="#4a3a2a" />
      <Quad cam={cam} ps={[[W, 120, 535], [W, 290, 535]]} fill="none" sw={8} stroke="#4a3a2a" />
      {(() => { const [mx, my] = pr([W, 255, 600], cam); return <circle cx={mx} cy={my} r={14} fill="#fff1c4" />; })()}
      {[[420, 470], [600, 650]].map(([z0, z1], i) => <Quad key={`ct${i}`} cam={cam} ps={[[W - 2, 110, z0], [W - 2, 110, z1], [W - 2, 300, z1], [W - 2, 300, z0]]} fill="#8a2a2a" sw={4} />)}
      {/* книжный шкаф у левой стены */}
      <Box cam={cam} x0={-W} x1={-W + 50} y0={0} y1={270} z0={360} z1={700} c="#5a3a20" />
      {Array.from({length: 4}, (_, r) => Array.from({length: 12}, (_, k) => { const z = 370 + k * 27, y = 20 + r * 62, h = 40 + random(`bh${r}${k}`) * 14; return <Quad key={`bk${r}${k}`} cam={cam} sw={2} ps={[[-W + 50, y, z], [-W + 50, y, z + 22], [-W + 50, y + h, z + 22], [-W + 50, y + h, z]]} fill={['#8a2a2a', '#2a4a6a', '#6a5a2a', '#3a5a3a', '#7a4a1a'][(r * 3 + k) % 5]} />; }))}
      {Array.from({length: 5}, (_, r) => <Quad key={`sh${r}`} cam={cam} sw={3} ps={[[-W + 50, 16 + r * 62, 360], [-W + 50, 16 + r * 62, 700]]} fill="none" />)}
      {/* ковёр */}
      <Quad cam={cam} ps={[[-260, 0.5, 420], [260, 0.5, 420], [260, 0.5, 760], [-260, 0.5, 760]]} fill="#8a3a2a" sw={4} />
      <Quad cam={cam} ps={[[-230, 0.6, 440], [230, 0.6, 440], [230, 0.6, 740], [-230, 0.6, 740]]} fill="none" stroke="#d8a030" sw={4} />
      {children}
      {/* письменный стол на переднем плане */}
      <Box cam={cam} x0={-230} x1={230} y0={0} y1={78} z0={300} z1={390} c="#6a4224" top="#8a5a30" />
      {(() => { const pts2: [number, number, number][] = [[-130, 78.5, 320], [-30, 78.5, 320], [-30, 78.5, 370], [-130, 78.5, 370]]; return <Quad cam={cam} sw={3} ps={pts2} fill="#f4ecd8" />; })()}
      <Quad cam={cam} sw={3} ps={[[-10, 78.6, 330], [90, 78.6, 326], [92, 78.6, 372], [-8, 78.6, 376]]} fill="#efe2c2" />
      {front}
    </g>
  );
};

// настольная лампа (2D в точке проекции)
export const DeskLamp: React.FC<{f: number; at: P3; cam?: Cam}> = ({f, at, cam = CAM}) => {
  const [x, y] = pr(at, cam), s = cam.f / at[2];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * 0.55})`}>
      <Glow id={`dl${Math.round(x)}`} x={0} y={-120} r={300} c="#ffc060" k={0.7} />
      <path d="M -40 0 L 40 0 L 30 -20 L -30 -20 Z" fill="#b8862a" stroke={INK} strokeWidth={5} />
      <rect x={-6} y={-90} width={12} height={70} fill="#b8862a" stroke={INK} strokeWidth={5} />
      <path d={`M -36 -90 C -36 -150 36 -150 36 -90 Z`} fill="#e8f0d0" stroke={INK} strokeWidth={5} opacity={0.9} />
      <circle cx={0} cy={-112} r={10 + Math.sin(f / 3) * 1} fill="#fff1a0" />
    </g>
  );
};

/* ---------- тронный зал в перспективе: ряды колонн уходят вглубь ---------- */
// childZ — глубина персонажей: колонны дальше них рисуются раньше, ближе — позже (правильное перекрытие)
export const ThroneHall: React.FC<{f: number; cam?: Cam; children?: React.ReactNode; childZ?: number}> = ({f, cam = CAM, children, childZ = 0}) => {
  const W = 520, H = 520, N = 260, D = 1800;
  const stone = '#d8b888';
  const cols: React.ReactNode[] = [], farCols: React.ReactNode[] = [];
  for (let z = D - 200; z >= 400; z -= 260) {
    for (const x of [-330, 260]) (z > childZ ? farCols : cols).push(<g key={`c${x}${z}`}>
      <Box cam={cam} x0={x} x1={x + 70} y0={0} y1={H - 40} z0={z} z1={z + 70} c={mix(stone, '#ffffff', 0.05)} />
      <Box cam={cam} x0={x - 15} x1={x + 85} y0={H - 40} y1={H - 10} z0={z - 15} z1={z + 85} c="#3a7a6a" />
      {[0.25, 0.5, 0.75].map((k) => <Quad key={k} cam={cam} sw={3} ps={[[x, (H - 40) * k, z], [x + 70, (H - 40) * k, z]]} fill="none" stroke="#2a4a8a" />)}
    </g>);
  }
  return (
    <g>
      <Quad cam={cam} ps={[[-W, H, N], [W, H, N], [W, H, D], [-W, H, D]]} fill="#3a2a1a" />
      <Quad cam={cam} ps={[[-W, 0, D], [W, 0, D], [W, H, D], [-W, H, D]]} fill="#c8a070" />
      <Quad cam={cam} ps={[[-W, 0, N], [-W, 0, D], [-W, H, D], [-W, H, N]]} fill="#b48a5e" />
      <Quad cam={cam} ps={[[W, 0, N], [W, 0, D], [W, H, D], [W, H, N]]} fill="#a07a50" />
      <Quad cam={cam} ps={[[-W, 0, N], [W, 0, N], [W, 0, D], [-W, 0, D]]} fill="#8a6a48" />
      {Array.from({length: 9}, (_, i) => { const x = -W + (i * 2 * W) / 8; return <Quad key={`fx${i}`} cam={cam} sw={3} ps={[[x, 0, N], [x, 0, D]]} fill="none" stroke="#6a4a30" />; })}
      {Array.from({length: 10}, (_, i) => { const z = N + i * 160; return <Quad key={`fz${i}`} cam={cam} sw={3} ps={[[-W, 0, z], [W, 0, z]]} fill="none" stroke="#6a4a30" />; })}
      {/* дорожка к трону */}
      <Quad cam={cam} ps={[[-90, 0.5, N], [90, 0.5, N], [90, 0.5, D - 180], [-90, 0.5, D - 180]]} fill="#8a2a2a" sw={4} />
      {/* роспись на дальней стене */}
      {[0, 1, 2].map((r) => <Quad key={`fr${r}`} cam={cam} sw={3} ps={[[-W, 300 + r * 60, D], [W, 300 + r * 60, D]]} fill="none" stroke={['#2a4a8a', '#8a2a1a', '#2a6a4a'][r]} />)}
      {/* помост и трон */}
      <Box cam={cam} x0={-220} x1={220} y0={0} y1={40} z0={D - 200} z1={D} c="#c8a070" />
      <Box cam={cam} x0={-70} x1={70} y0={40} y1={90} z0={D - 120} z1={D - 60} c="#d8a030" />
      <Box cam={cam} x0={-70} x1={70} y0={90} y1={230} z0={D - 70} z1={D - 50} c="#d8a030" />
      {farCols}
      {children}
      {cols}
    </g>
  );
};
