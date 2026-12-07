// Ролик 3 «Cleopatra Was Closer to the iPhone» — библиотека декораций и персонажей Египта.
// Правила (тест стиля 26.11): три плана глубины, свет по времени суток (Light/Rays/Glow), объём на камне,
// насыщенная декорация, неподвижная камера. Люди — Person (новый рисунок, лён), Хепу — HEPU_EGYPT.
import React from 'react';
import {random} from 'remotion';
import {INK, SW} from '../HepuTest';
import {Look, CAST} from '../en02/people';
import {Light, Rays, Glow} from '../en02/light';
import {Sky} from '../en02/compose';
import {mix} from '../en01/shots1';
import {G, Cloud, Birds, Rock, Reeds, ReliefFigure} from './props3';

/* ===================== время суток ===================== */
export type TimeOfDay = 'dawn' | 'noon' | 'sunset' | 'night' | 'dusk';
type Pal = {top: string; bot: string; sand: string; sandSh: string; far: string; haze: string; sun: [number, number, number, string] | null; dark: number; tint: string; pool: string};
export const PAL: Record<TimeOfDay, Pal> = {
  dawn: {top: '#7fb0d8', bot: '#fbe3b6', sand: '#e6c58a', sandSh: '#cfa868', far: '#e7d3ac', haze: '#fbe7c4', sun: [330, 300, 74, '#fff6dc'], dark: 0.14, tint: '#3a2410', pool: '#ffd99a'},
  noon: {top: '#5ea4dc', bot: '#cfe6f4', sand: '#ecd096', sandSh: '#d4b072', far: '#e9dbbc', haze: '#ffffff', sun: [1500, 160, 70, '#fffbe8'], dark: 0.05, tint: '#3a2410', pool: '#fff1c4'},
  sunset: {top: '#5a4a8a', bot: '#ffb070', sand: '#d9a066', sandSh: '#b87e48', far: '#c08868', haze: '#ffc890', sun: [1500, 560, 120, '#ffe2a0'], dark: 0.18, tint: '#2a1030', pool: '#ffb070'},
  dusk: {top: '#2a3466', bot: '#c88a7a', sand: '#b88a62', sandSh: '#9a6e4a', far: '#8a6a6a', haze: '#c8907a', sun: null, dark: 0.3, tint: '#100818', pool: '#ff9a60'},
  night: {top: '#060a1c', bot: '#1c2a50', sand: '#6a6a7a', sandSh: '#55556a', far: '#3a3a52', haze: '#2a3456', sun: null, dark: 0.45, tint: '#000', pool: '#ffae4a'},
};

export const SkyT: React.FC<{f: number; t: TimeOfDay; id: string; stars?: boolean; moon?: [number, number]}> = ({f, t, id, stars, moon}) => {
  const P = PAL[t];
  return (
    <g>
      <Sky id={`${id}s`} top={P.top} bot={P.bot} />
      {(t === 'night' || t === 'dusk' || stars) && Array.from({length: 80}, (_, i) => <circle key={i} cx={random(`${id}x${i}`) * 1920} cy={random(`${id}y${i}`) * 560} r={1.4 + random(`${id}r${i}`) * 2.4} fill="#fff6d6" opacity={(t === 'dusk' ? 0.4 : 0.7) * (0.6 + 0.4 * Math.sin(f / 9 + i))} />)}
      {P.sun && <><circle cx={P.sun[0]} cy={P.sun[1]} r={P.sun[2]} fill={P.sun[3]} /><Glow id={`${id}g`} x={P.sun[0]} y={P.sun[1]} r={P.sun[2] * 7} c={P.pool} k={0.6} /></>}
      {moon && <g transform={`translate(${moon[0]} ${moon[1]})`}><Glow id={`${id}m`} x={0} y={0} r={360} c="#fff1c4" k={0.35} /><circle r={66} fill="#fff1c4" stroke={INK} strokeWidth={5} /><circle cx={-18} cy={-12} r={12} fill="#e8d9a8" /><circle cx={20} cy={18} r={9} fill="#e8d9a8" /></g>}
      {/* облака стоят на месте (отзыв: ничего не «плывёт») */}
      {t === 'night' ? [0, 1].map((i) => <G key={`c${i}`} x={300 + i * 900 + random(`${id}c${i}`) * 300} y={180 + i * 60} s={0.6}><Cloud w={360} c="#2a3456" o={0.5} /></G>)
        : [0, 1, 2].map((i) => <G key={`c${i}`} x={150 + i * 640 + random(`${id}c${i}`) * 260} y={110 + random(`${id}cy${i}`) * 150} s={0.45 + random(`${id}cs${i}`) * 0.45}><Cloud w={340} c={t === 'noon' ? '#ffffff' : '#f8d0c0'} o={t === 'dusk' ? 0.4 : 0.8} /></G>)}
      {t !== 'night' && <G x={250 + random(`${id}bx`) * 1300} y={160 + random(`${id}by`) * 140} s={0.8}><Birds f={f} n={3 + Math.floor(random(`${id}bn`) * 4)} seed={`${id}b`} /></G>}
    </g>
  );
};

/* ===================== дальний план: Нил, пальмы, далёкие пирамиды ===================== */
export const Palm: React.FC<{x: number; y: number; s: number; c: string; f?: number}> = ({x, y, s, c, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <path d="M -6 0 C -4 -60 6 -120 0 -180 L 10 -180 C 14 -120 6 -60 8 0 Z" />
    {[-60, -25, 15, 50, 85].map((a0, i) => { const a = a0 + Math.sin(f / 30 + i) * 3; const k = ((a - 90) * Math.PI) / 180; return <path key={i} d={`M 4 -180 C ${4 + Math.cos(k) * 50} ${-200 + Math.sin(k) * 30} ${4 + Math.cos(k) * 90} ${-170 + Math.sin(k) * 10} ${4 + Math.cos(k) * 110} -140 C ${4 + Math.cos(k) * 60} -170 20 -170 4 -180 Z`} />; })}
  </g>
);
export const FarNile: React.FC<{f: number; t: TimeOfDay; y?: number; pyramids?: boolean; river?: boolean}> = ({f, t, y = 600, pyramids = true, river = true}) => {
  const P = PAL[t];
  return (
    <g>
      <path d={`M -200 ${y} C 200 ${y - 40} 500 ${y - 10} 800 ${y - 30} C 1200 ${y - 55} 1600 ${y - 20} 2200 ${y - 40} L 2200 ${y + 80} L -200 ${y + 80} Z`} fill={P.far} />
      {pyramids && [[1560, y, 150], [1760, y + 4, 110], [120, y + 6, 90]].map(([x, yy, s], i) => <path key={i} d={`M ${x - s} ${yy} L ${x} ${yy - s * 0.9} L ${x + s} ${yy} Z`} fill={mix(P.far, '#ffffff', 0.1 + i * 0.05)} />)}
      {river && <path d={`M -200 ${y + 40} C 300 ${y + 25} 900 ${y + 50} 1400 ${y + 32} C 1700 ${y + 22} 2000 ${y + 36} 2200 ${y + 30} L 2200 ${y + 62} C 1800 ${y + 70} 1200 ${y + 60} 600 ${y + 72} C 200 ${y + 78} 0 ${y + 70} -200 ${y + 76} Z`} fill={t === 'night' ? '#2a3a62' : '#a8cfd4'} />}
      {[60, 190, 280, 1380, 1460, 1840].map((x, i) => <Palm key={i} x={x} y={y + 52 + (i % 2) * 6} s={0.5 + (i % 3) * 0.1} c={mix(P.far, '#3a5a2a', 0.45)} f={f} />)}
      <rect x={-200} y={y - 180} width={2400} height={300} fill={P.haze} opacity={t === 'night' ? 0.1 : 0.32} />
    </g>
  );
};

export const Ground: React.FC<{t: TimeOfDay; y?: number; id: string}> = ({t, y = 668, id}) => {
  const P = PAL[t];
  return (
    <g>
      <path d={`M -200 ${y} C 500 ${y - 18} 1300 ${y + 22} 2200 ${y - 8} L 2200 1300 L -200 1300 Z`} fill={P.sand} />
      {Array.from({length: 26}, (_, i) => <path key={i} d={`M ${random(`${id}gx${i}`) * 2000 - 40} ${y + 50 + random(`${id}gy${i}`) * 360} q 30 -6 60 0`} fill="none" stroke={P.sandSh} strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
      {/* 26.11: барханы, камни, кустики (по зерну id) */}
      {Array.from({length: 4}, (_, i) => { const x = random(`${id}dx${i}`) * 2000 - 100, yy = y + 60 + random(`${id}dy${i}`) * 260; return <path key={`du${i}`} d={`M ${x - 260} ${yy} C ${x - 120} ${yy - 46} ${x + 120} ${yy - 50} ${x + 260} ${yy} Z`} fill={P.sandSh} opacity={0.5} />; })}
      {Array.from({length: 6}, (_, i) => { const x = random(`${id}rx${i}`) * 1920, yy = y + 50 + random(`${id}ry${i}`) * 330; return i % 2 ? <G key={`rk${i}`} x={x} y={yy} s={0.25 + random(`${id}rs${i}`) * 0.3}><Rock c={mix(P.sand, '#8a6a48', 0.35)} /></G> : <G key={`sh${i}`} x={x} y={yy} s={0.35 + random(`${id}rs${i}`) * 0.2}><Reeds f={i * 10} n={5} c={t === 'night' || t === 'dusk' ? '#3a4a3a' : '#7a8a4a'} /></G>; })}
    </g>
  );
};

/* ===================== камень ===================== */
export const Block: React.FC<{x: number; y: number; w: number; h: number; d?: number; marks?: boolean; c?: [string, string, string]}> = ({x, y, w, h, d = 0.35, marks, c = ['#e9cf96', '#b8925a', '#f8e6bc']}) => {
  const dx = w * d * 0.5, dy = -h * d * 0.45;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={x + w * 0.2} cy={y + 4} rx={w * 0.7} ry={14} fill="#000" opacity={0.15} />
      <rect x={x - w / 2} y={y - h} width={w} height={h} fill={c[0]} stroke={INK} strokeWidth={SW} />
      <path d={`M ${x + w / 2} ${y} L ${x + w / 2 + dx} ${y + dy} L ${x + w / 2 + dx} ${y - h + dy} L ${x + w / 2} ${y - h} Z`} fill={c[1]} stroke={INK} strokeWidth={SW} />
      <path d={`M ${x - w / 2} ${y - h} L ${x + w / 2} ${y - h} L ${x + w / 2 + dx} ${y - h + dy} L ${x - w / 2 + dx} ${y - h + dy} Z`} fill={c[2]} stroke={INK} strokeWidth={SW} />
      {marks && Array.from({length: 9}, (_, i) => <path key={i} d={`M ${x - w / 2 + 20 + random(`bmx${x}${i}`) * (w - 40)} ${y - h + 20 + random(`bmy${x}${i}`) * (h - 40)} l ${10 + random(`bml${i}`) * 14} 4`} stroke="#c4a46c" strokeWidth={4} strokeLinecap="round" />)}
    </g>
  );
};
export const GRANITE: [string, string, string] = ['#b8645a', '#8a4440', '#d8847a'];

/* Великая пирамида углом к зрителю: built — доля высоты (1 — достроена), casing — белая облицовка */
export const GreatPyramid: React.FC<{cx: number; base: number; w: number; h: number; built?: number; casing?: boolean; t?: TimeOfDay; shadow?: boolean}> = ({cx, base, w, h, built = 1, casing = false, t = 'noon', shadow = true}) => {
  // 27.11: ребро-угол сходится к вершине — вершина острая (раньше была «срезанной»)
  const sc = w / 980, F = 56 * sc;
  const lvl = (k: number) => ({y: base - h * k, hw: (w / 2) * (1 - k), fy: base - h * k + F * (1 - k), rx: cx + 40 * sc * (1 - k), ry: base - h * k - 10 * (1 - k)});
  const b = lvl(0), tp = lvl(built);
  const lit = casing ? '#fbf4e2' : '#f1d7a0', shade = casing ? '#d8cdb4' : '#c99f62';
  const night = t === 'night' || t === 'dusk';
  const litF = night ? mix(lit, '#3a3a5a', 0.45) : lit, shF = night ? mix(shade, '#2a2a4a', 0.5) : shade;
  return (
    <g strokeLinejoin="miter" strokeMiterlimit={12}>
      {shadow && <path d={`M ${b.rx} ${b.fy} L ${cx + b.hw} ${b.ry} L ${cx + b.hw + 260 * sc} ${b.y + 30} L ${b.rx + 80} ${b.fy + 30} Z`} fill="#7a5426" opacity={night ? 0.1 : 0.18} />}
      <path d={`M ${cx - b.hw} ${b.y} L ${b.rx} ${b.fy} L ${tp.rx} ${tp.fy} L ${cx - tp.hw} ${tp.y} Z`} fill={litF} stroke={INK} strokeWidth={SW} />
      <path d={`M ${b.rx} ${b.fy} L ${cx + b.hw} ${b.ry} L ${cx + tp.hw} ${tp.ry} L ${tp.rx} ${tp.fy} Z`} fill={shF} stroke={INK} strokeWidth={SW} />
      {built < 0.999 && <path d={`M ${cx - tp.hw} ${tp.y} L ${tp.rx} ${tp.fy} L ${cx + tp.hw} ${tp.ry} L ${tp.rx} ${tp.y - 30 * sc} Z`} fill="#f8e6bc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {/* ряды кладки: тонкие и мягкие, сходятся к ребру */}
      {!casing && Array.from({length: Math.round(12 * built)}, (_, i) => { const L = lvl((i + 1) / 13); return <g key={i} opacity={0.55}><path d={`M ${cx - L.hw + 4} ${L.y} L ${L.rx} ${L.fy}`} stroke={night ? '#8a8a9a' : mix(lit, '#7a5426', 0.25)} strokeWidth={3} /><path d={`M ${L.rx} ${L.fy} L ${cx + L.hw - 4} ${L.ry}`} stroke={night ? '#5a5a6a' : mix(shade, '#4a3016', 0.3)} strokeWidth={3} /></g>; })}
      {casing && !night && <path d={`M ${cx - b.hw * 0.6} ${b.y - h * 0.3} L ${cx - b.hw * 0.15} ${b.y - h * 0.75}`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.7} />}
    </g>
  );
};

/* Ступенчатая пирамида Джосера: 6 ярусов */
export const StepPyramid: React.FC<{cx: number; base: number; w: number; h: number}> = ({cx, base, w, h}) => (
  <g strokeLinejoin="round">
    {Array.from({length: 6}, (_, i) => {
      const k0 = i / 6, k1 = (i + 1) / 6, y0 = base - h * k0, y1 = base - h * k1 + 6;
      const hw = (w / 2) * (1 - k0 * 0.82), hw1 = hw - 18;
      return <g key={i}>
        <path d={`M ${cx - hw} ${y0} L ${cx - hw1} ${y1} L ${cx + 30} ${y1} L ${cx + 30} ${y0} Z`} fill="#e6cf9a" stroke={INK} strokeWidth={SW} />
        <path d={`M ${cx + 30} ${y0} L ${cx + 30} ${y1} L ${cx + hw1} ${y1} L ${cx + hw} ${y0} Z`} fill="#c4a46c" stroke={INK} strokeWidth={SW} />
      </g>;
    })}
  </g>
);

/* ===================== реквизит ===================== */
export const Jar: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#c9844a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={46} ry={14} cx={18} cy={2} fill="#000" opacity={0.15} /><path d="M -34 0 C -40 -50 -20 -70 0 -70 C 20 -70 40 -50 34 0 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M -14 -70 L -12 -86 L 12 -86 L 14 -70" fill={mix(c, '#000000', 0.12)} stroke={INK} strokeWidth={4} /></g>
);
export const Sledge: React.FC<{x: number; y: number; w?: number; block?: boolean; granite?: boolean}> = ({x, y, w = 230, block = true, granite}) => (
  <g>
    <ellipse cx={x + 40} cy={y + 14} rx={w * 0.75} ry={20} fill="#7a5426" opacity={0.22} />
    <path d={`M ${x - w * 0.65} ${y} L ${x + w * 0.65} ${y} C ${x + w * 0.74} ${y} ${x + w * 0.76} ${y - 13} ${x + w * 0.74} ${y - 21} L ${x - w * 0.74} ${y - 21} C ${x - w * 0.85} ${y - 25} ${x - w * 0.87} ${y - 5} ${x - w * 0.65} ${y} Z`} fill="#9a6a34" stroke={INK} strokeWidth={SW} />
    {block && <Block x={x} y={y - 21} w={w} h={w * 0.52} marks c={granite ? GRANITE : undefined} />}
  </g>
);
export const Papyrus: React.FC<{x: number; y: number; s?: number; open?: number; rot?: number}> = ({x, y, s = 1, open = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-160 * open} y={-60} width={320 * open} height={120} fill="#efdcaa" stroke={INK} strokeWidth={5} />
    {open > 0.3 && Array.from({length: 5}, (_, i) => <path key={i} d={`M ${-140 * open} ${-36 + i * 18} L ${(60 + (i % 2) * 50) * open} ${-36 + i * 18}`} stroke="#5a4630" strokeWidth={4} strokeDasharray="10 6" />)}
    {[-1, 1].map((sd) => <g key={sd}><rect x={sd * 160 * open - 14} y={-70} width={28} height={140} rx={12} fill="#d8c08a" stroke={INK} strokeWidth={5} /></g>)}
  </g>
);
export const Boat: React.FC<{f: number; x: number; y: number; s?: number; sail?: boolean; load?: 'block' | 'granite' | null}> = ({f, x, y, s = 1, sail = true, load = 'block'}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 12) * 4}) scale(${s})`}>
    <path d="M -260 -10 C -200 50 200 50 270 -14 L 240 -40 C 120 -6 -120 -6 -230 -40 Z" fill="#9a6a34" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -230 -40 C -120 -6 120 -6 240 -40" fill="none" stroke="#c49a5a" strokeWidth={8} />
    {load === 'block' && <Block x={-30} y={-24} w={150} h={70} />}
    {load === 'granite' && <Block x={-30} y={-24} w={260} h={60} c={GRANITE} />}
    {sail && <><path d="M 40 -24 L 40 -320" stroke={INK} strokeWidth={12} /><path d={`M 46 -300 C ${150 + Math.sin(f / 20) * 6} -240 ${160 + Math.sin(f / 20) * 6} -120 46 -60 Z`} fill="#f4ecd8" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></>}
  </g>
);
export const Obelisk: React.FC<{x: number; y: number; h?: number; rot?: number}> = ({x, y, h = 520, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} strokeLinejoin="round">
    <path d={`M -44 0 L -30 ${-h + 60} L 0 ${-h} L 30 ${-h + 60} L 44 0 Z`} fill="#c97a5a" stroke={INK} strokeWidth={SW} />
    <path d={`M 4 0 L 4 ${-h + 40} L 30 ${-h + 60} L 44 0 Z`} fill="#a85a40" />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M -16 ${-60 - i * (h - 120) / 8} l 18 0 m -9 -10 l 0 20`} stroke="#6a3020" strokeWidth={4} />)}
  </g>
);
export const Torch: React.FC<{f: number; x: number; y: number; s?: number}> = ({f, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -8 0 L 8 0 L 5 140 L -5 140 Z" fill="#6a4a26" stroke={INK} strokeWidth={5} /><path d={`M 0 ${-80 + Math.sin(f / 3) * 8} C 26 -44 30 -16 16 0 L -16 0 C -30 -16 -26 -44 0 ${-80 + Math.sin(f / 3) * 8} Z`} fill="#ffb347" stroke={INK} strokeWidth={5} /><path d="M 0 -42 C 10 -26 10 -12 5 0 L -5 0 C -10 -12 -8 -26 0 -42 Z" fill="#fff1a0" /></g>
);

/* Сфинкс: buried — доля, засыпанная песком; nose — есть ли нос */
export const Sphinx: React.FC<{x: number; y: number; s?: number; buried?: number; nose?: boolean; stele?: boolean; t?: TimeOfDay}> = ({x, y, s = 1, buried = 0, nose = false, stele = true, t = 'noon'}) => {
  const night = t === 'night' || t === 'dusk';
  const c = night ? '#8a7a6a' : '#e0b878', cs = night ? '#6a5a4a' : '#b88a50';
  const hi = mix(c, '#ffffff', 0.12);
  const h = Math.min(330, buried * 300);   // высота песчаного бархана (0.6 ≈ по плечи)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* туловище льва: спина, бедро, хвост */}
      <path d="M -600 0 C -620 -90 -590 -190 -500 -220 C -400 -250 -200 -236 0 -240 C 60 -242 90 -230 100 -200 L 120 0 Z" fill={c} stroke={INK} strokeWidth={SW} />
      <path d="M -560 -20 C -560 -150 -470 -200 -380 -190 C -300 -180 -270 -110 -290 -40 C -300 -10 -320 0 -340 0 Z" fill={cs} stroke={INK} strokeWidth={6} />
      <path d="M -600 -30 C -640 -40 -650 0 -610 0" fill="none" stroke={INK} strokeWidth={8} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-480 + i * 150} -205 C ${-470 + i * 150} -150 ${-490 + i * 150} -90 ${-470 + i * 150} -40`} stroke={cs} strokeWidth={6} fill="none" />)}
      {/* вытянутые передние лапы */}
      {[0, 1].map((i) => <g key={i}>
        <path d={`M ${60 - i * 30} ${-90 + i * 30} L ${560 - i * 40} ${-60 + i * 30} C ${600 - i * 40} ${-58 + i * 30} ${610 - i * 40} 0 ${570 - i * 40} 0 L ${60 - i * 30} 0 Z`} fill={i ? cs : c} stroke={INK} strokeWidth={SW} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${520 - i * 40 + k * 18} ${-40 + i * 24} L ${520 - i * 40 + k * 18} ${-4}`} stroke={INK} strokeWidth={4} />)}
      </g>)}
      {stele && <g transform="translate(400 0)"><path d="M -60 0 L -60 -190 C -60 -240 60 -240 60 -190 L 60 0 Z" fill="#d8c8a8" stroke={INK} strokeWidth={6} /><path d="M -30 -200 C -20 -220 20 -220 30 -200" stroke="#8a7a5a" strokeWidth={5} fill="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M -40 ${-160 + i * 34} L 40 ${-160 + i * 34}`} stroke="#8a7a5a" strokeWidth={5} strokeDasharray="8 5" />)}</g>}
      {/* грудь и голова с немесом (анфас) */}
      <path d="M 20 -240 C 10 -150 40 -60 150 -40 C 260 -60 290 -150 280 -240 Z" fill={c} stroke={INK} strokeWidth={SW} />
      <path d="M 30 -250 C 0 -350 40 -480 150 -500 C 260 -480 300 -350 270 -250 C 250 -200 220 -170 210 -150 L 90 -150 C 80 -170 50 -200 30 -250 Z" fill={c} stroke={INK} strokeWidth={SW} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${38 + i * 6} ${-260 - i * 46} C ${60} ${-268 - i * 46} ${80} ${-268 - i * 46} ${94} ${-262 - i * 46} M ${262 - i * 6} ${-260 - i * 46} C 240 ${-268 - i * 46} 220 ${-268 - i * 46} 206 ${-262 - i * 46}`} stroke={cs} strokeWidth={7} fill="none" />)}
      {/* лицо */}
      <path d="M 92 -420 C 90 -330 104 -250 150 -224 C 196 -250 210 -330 208 -420 C 180 -446 120 -446 92 -420 Z" fill={hi} stroke={INK} strokeWidth={6} />
      <path d="M 92 -420 C 120 -452 180 -452 208 -420 L 214 -440 C 180 -470 120 -470 86 -440 Z" fill={cs} stroke={INK} strokeWidth={5} />
      {[-1, 1].map((sd) => <g key={sd}>
        <path d={`M ${150 + sd * 18} -360 C ${150 + sd * 30} -372 ${150 + sd * 48} -372 ${150 + sd * 56} -360 C ${150 + sd * 46} -350 ${150 + sd * 30} -350 ${150 + sd * 18} -360 Z`} fill="#fbf2dc" stroke={INK} strokeWidth={4} />
        <circle cx={150 + sd * 37} cy={-360} r={7} fill={INK} />
        <path d={`M ${150 + sd * 16} -386 Q ${150 + sd * 36} -396 ${150 + sd * 58} -384`} fill="none" stroke={INK} strokeWidth={5} />
      </g>)}
      {nose ? <path d="M 150 -350 L 138 -300 C 144 -294 156 -294 162 -300 Z" fill={c} stroke={INK} strokeWidth={4} /> : <g><path d="M 138 -344 C 132 -322 134 -300 142 -292 L 158 -292 C 166 -300 168 -322 162 -344 Z" fill={mix(c, '#000000', 0.07)} /><path d="M 140 -330 l 6 4 l -4 6 M 160 -318 l -6 4 l 4 6" stroke={mix(c, '#000000', 0.3)} strokeWidth={3} fill="none" /><path d="M 141 -296 q 4 3 7 0 M 152 -296 q 4 3 7 0" stroke={INK} strokeWidth={3} fill="none" /></g>}
      <path d="M 128 -276 Q 150 -266 172 -276" fill="none" stroke={INK} strokeWidth={5} />
      <path d="M 196 -230 L 184 -150" stroke={INK} strokeWidth={4} opacity={0.5} />
      {/* бархан песка */}
      {h > 0 && <path d={`M -900 10 C -760 ${-h * 0.6} -620 ${-h} -420 ${-h * 1.02} C -200 ${-h * 1.05} -40 ${-h * 0.92} 60 ${-h * 0.95} C 200 ${-h} 320 ${-h * 0.9} 480 ${-h * 0.7} C 640 ${-h * 0.45} 760 ${-h * 0.15} 900 10 Z`} fill={PAL[t].sand} stroke={INK} strokeWidth={6} />}
      {h > 0 && <path d={`M -500 ${-h * 0.8} q 60 -10 120 0 M 200 ${-h * 0.75} q 60 -10 120 0`} stroke={PAL[t].sandSh} strokeWidth={6} fill="none" />}
    </g>
  );
};

/* Колосс Мемнона (сидящая статуя) */
export const Colossus: React.FC<{x: number; y: number; s?: number; poem?: boolean}> = ({x, y, s = 1, poem}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* пьедестал, трон, сидящая фигура анфас: ноги, руки на коленях, торс, голова в немесе (лицо стёрто) */}
    <path d="M -170 0 L -170 -110 L 170 -110 L 170 0 Z" fill="#b89a74" stroke={INK} strokeWidth={SW} />
    <path d="M -150 -110 L -150 -400 L 150 -400 L 150 -110 Z" fill="#a8885e" stroke={INK} strokeWidth={SW} />
    {[-1, 1].map((sd) => <g key={sd}>
      <path d={`M ${sd * 12} -110 L ${sd * 12} -300 L ${sd * 100} -300 L ${sd * 100} -110 Z`} fill="#c8a882" stroke={INK} strokeWidth={6} />
      <path d={`M ${sd * 8} -110 L ${sd * 8} -90 L ${sd * 110} -90 L ${sd * 104} -110 Z`} fill="#c8a882" stroke={INK} strokeWidth={5} />
      <path d={`M ${sd * 70} -420 C ${sd * 110} -400 ${sd * 108} -340 ${sd * 96} -300 L ${sd * 40} -300 C ${sd * 50} -340 ${sd * 50} -380 ${sd * 44} -410 Z`} fill="#c8a882" stroke={INK} strokeWidth={5} />
    </g>)}
    <path d="M -70 -300 L -76 -440 C -40 -460 40 -460 76 -440 L 70 -300 Z" fill="#c8a882" stroke={INK} strokeWidth={SW} />
    <path d="M -86 -440 C -100 -530 -60 -580 0 -580 C 60 -580 100 -530 86 -440 L 64 -380 L -64 -380 Z" fill="#c8a882" stroke={INK} strokeWidth={SW} />
    <path d="M -46 -540 C -50 -480 -30 -440 0 -432 C 30 -440 50 -480 46 -540 C 30 -556 -30 -556 -46 -540 Z" fill="#b89a74" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((i) => <path key={`n${i}`} d={`M -84 ${-470 + i * 30} L -54 ${-470 + i * 30} M 84 ${-470 + i * 30} L 54 ${-470 + i * 30}`} stroke="#9a7a58" strokeWidth={6} />)}
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-130 + random(`csx${i}`) * 220} ${-20 - random(`csy${i}`) * 80} l 30 2`} stroke="#8a6a4a" strokeWidth={4} />)}
    {poem && Array.from({length: 4}, (_, i) => <path key={`p${i}`} d={`M -96 ${-200 + i * 18} l ${110 + (i % 2) * 30} 0`} stroke="#5a3a20" strokeWidth={4} strokeDasharray="6 4" />)}
  </g>
);

/* Фаросский маяк */
export const Lighthouse: React.FC<{f: number; x: number; y: number; s?: number; lit?: boolean}> = ({f, x, y, s = 1, lit = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {/* 26.11: цоколь с лестницей, кладка, карнизы, статуи по углам, полутень на правой грани */}
    <path d="M -230 0 L -230 -40 L 230 -40 L 230 0 Z" fill="#d8ccb0" stroke={INK} strokeWidth={SW} />
    <path d="M -50 0 L -40 -40 L 40 -40 L 50 0 Z" fill="#c8bca0" stroke={INK} strokeWidth={4} />
    {[1, 2, 3].map((i) => <path key={`sp${i}`} d={`M ${-50 + i * 3} ${-i * 10} L ${50 - i * 3} ${-i * 10}`} stroke="#9a8e74" strokeWidth={3} />)}
    <path d="M -140 -40 L -120 -300 L 120 -300 L 140 -40 Z" fill="#f0e6cc" stroke={INK} strokeWidth={SW} />
    <path d="M 40 -40 L 40 -300 L 120 -300 L 140 -40 Z" fill="#000" opacity={0.08} />
    {Array.from({length: 6}, (_, i) => <path key={`j${i}`} d={`M ${-138 + i * 3.4} ${-80 - i * 40} L ${138 - i * 3.4} ${-80 - i * 40}`} stroke="#c8bc9e" strokeWidth={3} />)}
    <path d="M -132 -300 L 132 -300 L 132 -318 L -132 -318 Z" fill="#e0d4b4" stroke={INK} strokeWidth={5} />
    {[-1, 1].map((sd) => <g key={`tr${sd}`} transform={`translate(${sd * 118} -318)`}><path d="M -10 0 L -8 -46 C -8 -60 8 -60 8 -46 L 10 0 Z" fill="#c8a860" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-62} r={10} fill="#c8a860" stroke={INK} strokeWidth={4} /></g>)}
    <path d="M -100 -318 L -84 -500 L 84 -500 L 100 -318 Z" fill="#e6dcc0" stroke={INK} strokeWidth={SW} />
    <path d="M 30 -318 L 30 -500 L 84 -500 L 100 -318 Z" fill="#000" opacity={0.08} />
    {[-50, 0, 50].map((wx) => <rect key={`u${wx}`} x={wx - 9} y={-440} width={18} height={34} rx={8} fill="#3a2a1a" />)}
    <path d="M -94 -500 L 94 -500 L 94 -514 L -94 -514 Z" fill="#e0d4b4" stroke={INK} strokeWidth={5} />
    {[-40, -14, 14, 40].map((cx) => <path key={`c${cx}`} d={`M ${cx} -514 L ${cx} -556`} stroke={INK} strokeWidth={5} />)}
    <path d="M -56 -556 L 56 -556 L 56 -570 L -56 -570 Z" fill="#e0d4b4" stroke={INK} strokeWidth={5} />
    <path d="M -6 -570 L -6 -640 L 6 -640 L 6 -570 Z M -14 -640 C -14 -664 14 -664 14 -640 Z" fill="#c8a860" stroke={INK} strokeWidth={4} />
    {[-80, 0, 80].map((wx) => <rect key={wx} x={wx - 12} y={-200} width={24} height={40} rx={10} fill="#3a2a1a" />)}
    {[-60, 60].map((wx) => <rect key={`l${wx}`} x={wx - 10} y={-110} width={20} height={34} rx={8} fill="#3a2a1a" />)}
    {lit && <><circle cx={0} cy={-535} r={20 + Math.sin(f / 4) * 3} fill="#ffd24a" stroke={INK} strokeWidth={4} /><Glow id={`lh${x}`} x={0} y={-535} r={300} c="#ffcf70" k={0.7} /></>}
  </g>
);

/* 26.11: море — полосы глубины, гребни волн, солнечная/лунная дорожка, далёкие паруса */
const SEA: Record<TimeOfDay, [string, string, string]> = {
  noon: ['#2f7aa6', '#7ab8d0', '#ffffff'], dawn: ['#4a7aa6', '#b8c8d0', '#fff1c4'], sunset: ['#41527f', '#c88a8a', '#ffd0a0'],
  dusk: ['#2a3466', '#6a5a7a', '#ff9a60'], night: ['#121c40', '#2a3a6a', '#fff1c4'],
};
export const Sea: React.FC<{f: number; t: TimeOfDay; y: number; id: string; glitter?: number; sails?: boolean}> = ({f, t, y, id, glitter, sails = true}) => {
  const [c, far, hi] = SEA[t];
  const gx = glitter ?? (PAL[t].sun ? PAL[t].sun![0] : 1400);
  return (
    <g>
      <rect x={-200} y={y} width={2400} height={1300 - y + 200} fill={c} />
      <rect x={-200} y={y} width={2400} height={50} fill={far} opacity={0.7} />
      <rect x={-200} y={y + 50} width={2400} height={90} fill={far} opacity={0.3} />
      <rect x={-200} y={y + 380} width={2400} height={900} fill="#000" opacity={0.12} />
      {(glitter !== undefined || t === 'sunset' || t === 'dusk') && Array.from({length: 16}, (_, i) => { const yy = y + 20 + (i / 16) ** 1.4 * (1150 - y); const k = 0.5 + (yy - y) / 600; return <path key={`gl${i}`} d={`M ${gx - 40 * k + Math.sin(f / 9 + i) * 10} ${yy} l ${80 * k} 0`} stroke={hi} strokeWidth={3 + k * 2} strokeLinecap="round" opacity={0.75} />; })}
      {Array.from({length: 22}, (_, i) => { const yy = y + 30 + random(`${id}sy${i}`) ** 1.3 * (1150 - y); const k = 0.5 + (yy - y) / 500; const x = random(`${id}sx${i}`) * 2000 - 40 + Math.sin(f / 20 + i) * 6; return <path key={`w${i}`} d={`M ${x} ${yy} q ${20 * k} ${-9 * k} ${40 * k} 0 q ${20 * k} ${-9 * k} ${40 * k} 0`} stroke={mix(far, '#ffffff', 0.5)} strokeWidth={2 + k * 1.6} fill="none" strokeLinecap="round" opacity={0.6} />; })}
      {sails && [[random(`${id}a`) * 600 + 200, 0.5], [random(`${id}b`) * 500 + 1200, 0.35]].map(([x, s], i) => <g key={`sl${i}`} transform={`translate(${x} ${y + 14 + i * 6}) scale(${s})`} opacity={0.55}><path d="M -60 0 C -40 16 40 16 60 0 Z" fill={mix(c, '#000000', 0.3)} /><path d="M 0 -2 L 0 -90 C 34 -70 40 -30 0 -10 Z" fill={mix(far, '#ffffff', 0.4)} /></g>)}
    </g>
  );
};

/* 26.11: греческий город (Александрия): храм с колоннами, стоя, дома с черепицей, статуя на колонне, пальмы */
export const GreekCity: React.FC<{f: number; x0?: number; x1?: number; y: number; id: string}> = ({f, x0 = -120, x1 = 900, y, id}) => {
  const items: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const kind = i % 4, w = kind === 1 ? 300 : 150 + random(`${id}w${i}`) * 60, h = kind === 1 ? 170 : 110 + random(`${id}h${i}`) * 110;
    const wall = ['#f4ead6', '#efe6d2', '#e6d8bc', '#f8f0e0'][i % 4];
    items.push(kind === 1 ? (
      <g key={i} transform={`translate(${x} ${y})`}>
        <path d={`M -10 0 L -10 -20 L ${w + 10} -20 L ${w + 10} 0 Z`} fill="#d8ccb0" stroke={INK} strokeWidth={5} />
        {Array.from({length: 6}, (_, j) => <rect key={j} x={10 + j * ((w - 40) / 5)} y={-h} width={20} height={h - 20} fill={wall} stroke={INK} strokeWidth={4} />)}
        <path d={`M -14 ${-h} L ${w + 14} ${-h} L ${w + 14} ${-h - 22} L -14 ${-h - 22} Z`} fill="#e6dcc0" stroke={INK} strokeWidth={5} />
        <path d={`M -20 ${-h - 22} L ${w / 2} ${-h - 90} L ${w + 20} ${-h - 22} Z`} fill="#efe4c8" stroke={INK} strokeWidth={5} />
        <circle cx={w / 2} cy={-h - 48} r={10} fill="#d9a23a" stroke={INK} strokeWidth={3} />
      </g>
    ) : (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect x={0} y={-h} width={w} height={h} fill={wall} stroke={INK} strokeWidth={5} />
        <rect x={w * 0.62} y={-h} width={w * 0.38} height={h} fill="#000" opacity={0.07} />
        <path d={`M -10 ${-h} L ${w / 2} ${-h - 46} L ${w + 10} ${-h} Z`} fill={['#b8643a', '#a85a34', '#c87a4a'][i % 3]} stroke={INK} strokeWidth={5} />
        {Array.from({length: Math.floor(w / 50)}, (_, j) => <rect key={j} x={18 + j * 50} y={-h + 30} width={18} height={28} rx={6} fill="#4a3424" />)}
        {h > 170 && Array.from({length: Math.floor(w / 50)}, (_, j) => <rect key={`b${j}`} x={18 + j * 50} y={-h + 100} width={18} height={28} rx={6} fill="#4a3424" />)}
        <rect x={w / 2 - 16} y={-50} width={32} height={50} rx={14} fill="#5a3a22" stroke={INK} strokeWidth={4} />
        {kind === 3 && <g transform={`translate(${w + 30} 0)`}><path d="M -10 0 L -10 -240 L 10 -240 L 10 0 Z" fill="#efe6d2" stroke={INK} strokeWidth={4} /><path d="M -8 -240 L -8 -290 C -8 -306 8 -306 8 -290 L 8 -240 Z" fill="#d9a23a" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-310} r={12} fill="#d9a23a" stroke={INK} strokeWidth={4} /></g>}
      </g>
    ));
    if (kind === 2) items.push(<Palm key={`p${i}`} x={x + w + 20} y={y} s={0.7} c="#3a6a3a" f={f} />);
    x += w + (kind === 3 ? 70 : 24); i += 1;
  }
  return <g strokeLinejoin="round">{items}</g>;
};

/* Розеттский камень */
export const Rosetta: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -150 0 L -160 -280 L -110 -340 L 40 -360 L 150 -300 L 160 0 Z" fill="#3a3a44" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2].map((band) => Array.from({length: 4}, (_, i) => <path key={`${band}${i}`} d={`M -130 ${-300 + band * 96 + i * 18} L ${120 - (i % 2) * 20} ${-300 + band * 96 + i * 18}`} stroke={['#c8b48a', '#a8a090', '#9aa4b0'][band]} strokeWidth={5} strokeDasharray={band === 0 ? '6 4 2 4' : band === 1 ? '3 3' : '10 3'} />))}
    {glow > 0 && <Glow id={`rs${x}`} x={0} y={-180} r={420} c="#ffe8a0" k={0.6 * glow} />}
  </g>
);

/* Храмовый пилон (Филе) */
export const Pylon: React.FC<{x: number; y: number; s?: number; carve?: number; flags?: boolean}> = ({x, y, s = 1, carve = 0, flags = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 60} 0 L ${sd * 70} -420 L ${sd * 330} -400 L ${sd * 360} 0 Z`} fill={sd < 0 ? '#e4cc98' : '#c8aa72'} stroke={INK} strokeWidth={SW} />)}
    <path d="M -60 0 L -60 -260 L 60 -260 L 60 0 Z" fill="#3a2a1a" stroke={INK} strokeWidth={SW} />
    {/* 26.11: карниз, крылатый диск над входом, рельефы фараона, кладка, флагштоки */}
    {[-1, 1].map((sd) => <path key={`cr${sd}`} d={`M ${sd * 62} -416 L ${sd * 72} -440 L ${sd * 340} -420 L ${sd * 334} -398 Z`} fill="#d8bc84" stroke={INK} strokeWidth={5} />)}
    <path d="M -80 -260 L 80 -260 L 80 -290 L -80 -290 Z" fill="#d8bc84" stroke={INK} strokeWidth={5} />
    <g transform="translate(0 -275)"><circle r={11} fill="#d9a23a" stroke={INK} strokeWidth={3} /><path d="M -14 0 C -40 -10 -60 -6 -72 0 C -60 6 -40 8 -14 4 Z M 14 0 C 40 -10 60 -6 72 0 C 60 6 40 8 14 4 Z" fill="#3a6ab0" stroke={INK} strokeWidth={3} /></g>
    {flags && [-1, 1].map((sd) => <g key={`rf${sd}`} transform={`translate(${sd * 210} -60) scale(${sd * 0.9} 0.9)`} opacity={0.55}><ReliefFigure pose={1} c="#f4e6c4" skin="#a86a40" /></g>)}
    {[-1, 1].map((sd) => Array.from({length: 7}, (_, i) => <path key={`m${sd}${i}`} d={`M ${sd * (62 + i * 1.4)} ${-20 - i * 55} L ${sd * (356 - i * 3.6)} ${-20 - i * 55}`} stroke="#000" strokeWidth={2} opacity={0.12} />))}
    {[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M ${sd * 120} ${-340 + i * 90} l ${sd * 140} 0`} stroke="#9a7a4a" strokeWidth={5} strokeDasharray="12 6" />))}
    {flags && [-1, 1].map((sd) => <g key={`fl${sd}`}><path d={`M ${sd * 90} 0 L ${sd * 96} -520`} stroke="#6a4a26" strokeWidth={8} /><path d={`M ${sd * 96} -516 L ${sd * 96 + 46} -500 L ${sd * 96} -486 Z`} fill="#a83a2a" stroke={INK} strokeWidth={3} /></g>)}
    {carve > 0 && Array.from({length: Math.floor(carve * 6)}, (_, i) => <path key={`cv${i}`} d={`M ${-300 + i * 22} -120 l 0 26 m -8 -13 l 16 0`} stroke="#5a3a1a" strokeWidth={5} />)}
  </g>
);

/* Скальная стена (Долина царей) со скрытым входом */
export const Cliffs: React.FC<{t: TimeOfDay; door?: number; y?: number}> = ({t, door = 0, y = 760}) => {
  const P = PAL[t], c = mix(P.sand, '#c08a5a', 0.4), cs = mix(c, '#000000', 0.2);
  return (
    <g strokeLinejoin="round">
      <path d={`M -200 ${y} L -200 300 C 100 240 300 330 520 260 C 760 190 980 300 1240 220 C 1500 150 1760 270 2200 210 L 2200 ${y} Z`} fill={c} stroke={INK} strokeWidth={SW} />
      {/* 26.11: слои породы, тень у подножия, уступы, осыпь, камни */}
      {[0, 1, 2, 3].map((i) => <path key={`st${i}`} d={`M -200 ${360 + i * 95} C 300 ${340 + i * 95} 700 ${385 + i * 95} 1100 ${355 + i * 95} C 1500 ${330 + i * 95} 1900 ${370 + i * 95} 2200 ${350 + i * 95}`} fill="none" stroke={mix(c, '#ffffff', 0.18)} strokeWidth={10} opacity={0.7} />)}
      <path d={`M -200 ${y} L -200 ${y - 110} C 400 ${y - 140} 1200 ${y - 90} 2200 ${y - 130} L 2200 ${y} Z`} fill={cs} opacity={0.45} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-100 + i * 260} ${300 + (i % 3) * 30} C ${-80 + i * 260} ${420} ${-120 + i * 260} ${560} ${-90 + i * 260} ${y}`} fill="none" stroke={cs} strokeWidth={7} />)}
      {[[260, 0.9], [620, 0.6], [1380, 0.8], [1720, 0.7]].map(([x, k], i) => <path key={`cv${i}`} d={`M ${x - 40 * k} ${y - 200 - i * 40} C ${x - 40 * k} ${y - 250 - i * 40} ${x + 40 * k} ${y - 250 - i * 40} ${x + 40 * k} ${y - 200 - i * 40} Z`} fill={mix(cs, '#000000', 0.35)} stroke={INK} strokeWidth={5} />)}
      {Array.from({length: 7}, (_, i) => { const x = 80 + i * 300 + random(`clr${i}`) * 120; return <g key={`rk${i}`} transform={`translate(${x} ${y + 6}) scale(${0.3 + random(`cls${i}`) * 0.35})`}><Rock c={mix(c, '#ffffff', 0.08)} /></g>; })}
      {door > 0 && <g><path d={`M 900 ${y} L 900 ${y - 170 * door} L 1040 ${y - 170 * door} L 1040 ${y} Z`} fill="#1a100a" stroke={INK} strokeWidth={SW} /><path d={`M 880 ${y - 170 * door} L 1060 ${y - 170 * door}`} stroke={INK} strokeWidth={12} /></g>}
    </g>
  );
};

/* Посёлок строителей: домики из сырцового кирпича, печь, кувшины */
export const Village: React.FC<{f: number; t: TimeOfDay; y?: number}> = ({f, t, y = 760}) => (
  <g strokeLinejoin="round">
    {[[200, 1], [560, 0.9], [1380, 1], [1700, 0.85]].map(([x, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -150 0 L -150 -170 L 150 -170 L 150 0 Z" fill="#c8a072" stroke={INK} strokeWidth={SW} />
        <path d="M 150 0 L 150 -170 L 200 -190 L 200 -20 Z" fill="#a8804e" stroke={INK} strokeWidth={SW} />
        <path d="M -150 -170 L -100 -190 L 200 -190 L 150 -170 Z" fill="#dcb888" stroke={INK} strokeWidth={5} />
        <path d="M -30 0 L -30 -90 L 30 -90 L 30 0 Z" fill="#3a2414" stroke={INK} strokeWidth={5} />
        {Array.from({length: 4}, (_, j) => <path key={j} d={`M -150 ${-40 - j * 36} L 150 ${-40 - j * 36}`} stroke="#b08a5a" strokeWidth={3} />)}
      </g>
    ))}
    {/* печь-хлебница с дымком */}
    <g transform={`translate(960 ${y + 40})`}>
      <path d="M -90 0 C -90 -120 90 -120 90 0 Z" fill="#a86a40" stroke={INK} strokeWidth={SW} />
      <path d="M -30 0 C -30 -40 30 -40 30 0 Z" fill="#ff9a40" stroke={INK} strokeWidth={5} />
      {Array.from({length: 5}, (_, i) => { const k = ((f + i * 14) % 70) / 70; return <circle key={i} cx={Math.sin(k * 6 + i) * 20} cy={-110 - k * 240} r={16 + k * 30} fill="#e8e0d0" opacity={0.5 * (1 - k)} />; })}
    </g>
  </g>
);

/* ===================== люди ===================== */
const LIN = {coat: '#efe6d2', coatSh: '#cfc2a6', trim: '#efe6d2', outfit: 'linen' as const};
export const EG: Record<string, Look> = {
  w1: {sex: 'm', skin: '#b8754a', skinSh: '#8f5532', hair: '#1a1210', hairStyle: 'spiky', beard: 'none', nose: 'round', ...LIN},
  w2: {sex: 'm', skin: '#a8673e', skinSh: '#80482a', hair: '#1a1210', hairStyle: 'tail', beard: 'none', nose: 'long', ...LIN},
  w3: {sex: 'm', skin: '#c2804e', skinSh: '#9a5e36', hair: '#1a1210', hairStyle: 'shaggy', beard: 'stubble', nose: 'round', ...LIN},
  w4: {sex: 'm', skin: '#9c5e38', skinSh: '#744228', hair: '#1a1210', hairStyle: 'spiky', beard: 'short', nose: 'button', ...LIN},
  wom: {sex: 'f', skin: '#b87a4c', skinSh: '#8f5a34', hair: '#120c0a', hairStyle: 'long', nose: 'button', beads: '#3f9aa6', long: true, ...LIN},
  wom2: {sex: 'f', skin: '#a86a40', skinSh: '#80482a', hair: '#120c0a', hairStyle: 'braids', nose: 'button', beads: '#d9a23a', long: true, ...LIN},
  boss: {sex: 'm', age: 'elder', skin: '#a86a40', skinSh: '#80482a', hair: '#e8e4dc', hairStyle: 'band', beard: 'short', nose: 'long', beads: '#d9a23a', ...LIN, coat: '#f4eedc'},
  kid: {sex: 'm', age: 'kid', skin: '#b8754a', skinSh: '#8f5532', hair: '#1a1210', hairStyle: 'spiky', nose: 'button', ...LIN},
  scribe: {sex: 'm', skin: '#b07040', skinSh: '#88502a', hair: '#1a1210', hairStyle: 'band', beard: 'none', nose: 'long', ...LIN, coat: '#f6f0e0'},
  prince: {sex: 'm', skin: '#b8754a', skinSh: '#8f5532', hair: '#1a1210', hairStyle: 'band', beard: 'none', nose: 'long', beads: '#d9a23a', ...LIN, coat: '#fbf4e2', trim: '#d9a23a'},
  cleo: {sex: 'f', skin: '#d0946a', skinSh: '#a87048', hair: '#0c0806', hairStyle: 'long', nose: 'long', beads: '#d9a23a', long: true, ...LIN, coat: '#fbf6ea', trim: '#d9a23a'},
  caesar: {sex: 'm', age: 'elder', skin: '#e0b090', skinSh: '#b8886a', hair: '#9a8a7a', hairStyle: 'shaggy', beard: 'none', nose: 'long', ...LIN, coat: '#f4f0e6', trim: '#a83a2a', long: true},
  roman: {sex: 'm', skin: '#d8a880', skinSh: '#b08060', hair: '#3a2a1a', hairStyle: 'shaggy', beard: 'short', nose: 'long', ...LIN, coat: '#e8d8c0', trim: '#a83a2a'},
  romanW: {sex: 'f', skin: '#e0b494', skinSh: '#b88c6c', hair: '#5a3a20', hairStyle: 'bun', nose: 'button', ...LIN, coat: '#d8c0e0', trim: '#8a5aa8', long: true},
  greek: {sex: 'm', age: 'elder', skin: '#d8a880', skinSh: '#b08060', hair: '#6a5a4a', hairStyle: 'shaggy', beard: 'long', nose: 'long', ...LIN, coat: '#e6ecf0', trim: '#4a7aa8', long: true},
  carter: {...CAST.youth, skin: '#e8c0a0', skinSh: '#c09878', hair: '#5a3a20', hairStyle: 'shaggy', beard: 'short', coat: '#c8b48a', coatSh: '#a8946a', trim: '#c8b48a'},
  champ: {...CAST.youth, skin: '#ecc8a8', skinSh: '#c4a080', hair: '#3a2a1a', hairStyle: 'shaggy', beard: 'none', coat: '#2a3a5a', coatSh: '#1e2a44', trim: '#f4f0e6', paint: undefined},
  soldier: {...CAST.red, skin: '#e8c0a0', skinSh: '#c09878', coat: '#2a4a8a', coatSh: '#1e3666', trim: '#e8e0d0', beard: 'none', hairStyle: 'shaggy'},
  thief: {sex: 'm', skin: '#8a5a3a', skinSh: '#6a4228', hair: '#120c0a', hairStyle: 'shaggy', beard: 'stubble', nose: 'round', ...LIN, coat: '#5a4a3a', coatSh: '#3a2e24', trim: '#5a4a3a'},
};

/* свет сцены по времени суток (мягкая темнота + тёплое пятно от солнца/огня) */
export const SunLight: React.FC<{f: number; t: TimeOfDay; id: string; pools?: {x: number; y: number; r: number; c?: string; k?: number; flick?: number}[]}> = ({f, t, id, pools = []}) => {
  const P = PAL[t];
  const sun = P.sun ? [{x: P.sun[0], y: P.sun[1], r: 1400, c: P.pool, k: 0.35}] : [];
  return <>
    {P.sun && t !== 'noon' && <Rays f={f} x={P.sun[0]} y={P.sun[1]} ang={P.sun[0] < 960 ? 25 : 155} spread={50} len={1900} n={7} c="#fff1c4" k={0.08} />}
    <Light f={f} id={id} dark={P.dark} tint={P.tint} pools={[...sun, ...pools]} />
  </>;
};
