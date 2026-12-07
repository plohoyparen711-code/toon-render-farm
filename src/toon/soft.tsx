// «Мягкий» стиль рисовки (26.11): вместо ровных многоугольников — живые формы с лёгкой кривизной,
// цветной контур (темнее заливки, а не чёрный), объём градиентом, мазки/фактура краски, мелкие детали.
// Всё детерминировано (зерно seed), формы НЕ шевелятся от кадра к кадру.
// 27.11 (отзыв: «нравилось, как рисовал фоны в видео 2») — CLEAN = true переключает все кисти на манеру ролика 2:
// чёрный контур INK, ровные формы без дрожания, плоская заливка + жёсткая тень с одной стороны, без фактуры краски.
// Эффекты атмосферы (fx.tsx: туман, закат, огонь, снег…) остаются поверх.
import React from 'react';
import {random} from 'remotion';
import {mix} from './en01/shots1';
import {INK, SW} from './HepuTest';

export const CLEAN = true;
type V = [number, number];
const R = (s: string) => random(s) - 0.5;

// гладкий замкнутый контур через точки (Catmull-Rom → кубические Безье) с лёгким дрожанием руки
export const blob = (pts: V[], seed: string, amp = 6, closed = true): string => {
  if (CLEAN) amp = 0;
  const p = pts.map(([x, y], i) => [x + R(`${seed}x${i}`) * amp, y + R(`${seed}y${i}`) * amp] as V);
  const n = p.length, at = (i: number) => p[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M ${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t = 1 / 6;
    d += ` C ${(p1[0] + (p2[0] - p0[0]) * t).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) * t).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) * t).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return closed ? d + ' Z' : d;
};
// прямоугольник «от руки»: углы скруглены, стороны чуть выгнуты
export const softRect = (x: number, y: number, w: number, h: number, seed: string, amp = 5, round = 10): string => {
  if (CLEAN) return `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;
  const k = round;
  return blob([[x + k, y], [x + w / 2, y + R(`${seed}t`) * 4], [x + w - k, y], [x + w, y + k], [x + w + R(`${seed}r`) * 4, y + h / 2], [x + w, y + h - k], [x + w - k, y + h], [x + w / 2, y + h], [x + k, y + h], [x, y + h - k], [x + R(`${seed}l`) * 4, y + h / 2], [x, y + k]], seed, amp);
};
// арка (окно/проём): прямые стороны, полукруглый верх
export const arch = (cx: number, yb: number, w: number, h: number): string => {
  const r = w / 2, top = yb - h + r;
  return `M ${cx - r} ${yb} L ${cx - r} ${top} A ${r} ${r} 0 0 1 ${cx + r} ${top} L ${cx + r} ${yb} Z`;
};
// трапеция (лестница пирамиды и т.п.) с чуть скруглёнными углами
export const trap = (x0b: number, x1b: number, yb: number, x0t: number, x1t: number, yt: number): string => `M ${x0b} ${yb} L ${x0t} ${yt} L ${x1t} ${yt} L ${x1b} ${yb} Z`;
// линия «от руки» (открытая)
export const softLine = (pts: V[], seed: string, amp = 3) => blob(pts, seed, amp, false);

export const ink = (c: string, k = 0.55) => (CLEAN ? mix(c, INK, Math.min(1, k * 1.7)) : mix(c, '#1a0e14', k));

/* общие фильтры: фактура краски (лёгкое пятнистое затемнение) + мягкое свечение */
export const SoftDefs: React.FC = () => (
  <defs>
    {CLEAN ? <><filter id="paintTex"><feMerge><feMergeNode in="SourceGraphic" /></feMerge></filter><filter id="brush"><feMerge><feMergeNode in="SourceGraphic" /></feMerge></filter></> : <>
    <filter id="paintTex" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves={3} seed={4} result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.3 -0.1" result="a" />
      <feComposite in="a" in2="SourceGraphic" operator="in" result="m" />
      <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="m" /></feMerge>
    </filter>
    <filter id="brush" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={9} result="t" />
      <feDisplacementMap in="SourceGraphic" in2="t" scale={4} xChannelSelector="R" yChannelSelector="G" />
    </filter></>}
  </defs>
);

/* заливка с объёмом: светлее со стороны света, темнее у земли */
export const Vol: React.FC<{id: string; d: string; c: string; light?: 'left' | 'right' | 'top'; lw?: number; k?: number}> = ({id, d, c, light = 'left', lw = 5, k = 0.22}) => {
  const [x1, y1, x2, y2] = light === 'left' ? [0, 0, 1, 1] : light === 'right' ? [1, 0, 0, 1] : [0, 0, 0, 1];
  if (CLEAN) {
    // как в ролике 2: ровная заливка, теневая сторона — жёсткий более тёмный клин, чёрный контур
    const sh = mix(c, '#3a2414', 0.28);
    return (
      <g>
        <defs><linearGradient id={`${id}v`} x1={x1} y1={y1} x2={x2} y2={y2}><stop offset="0" stopColor={c} /><stop offset="0.66" stopColor={c} /><stop offset="0.66" stopColor={sh} /><stop offset="1" stopColor={sh} /></linearGradient></defs>
        <path d={d} fill={`url(#${id}v)`} stroke={INK} strokeWidth={Math.max(lw * 1.4, SW + 2)} strokeLinejoin="round" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <defs><linearGradient id={`${id}v`} x1={x1} y1={y1} x2={x2} y2={y2}><stop offset="0" stopColor={mix(c, '#fff6e0', k)} /><stop offset="0.55" stopColor={c} /><stop offset="1" stopColor={mix(c, '#2a1420', k * 1.3)} /></linearGradient></defs>
      <path d={d} fill={`url(#${id}v)`} stroke={ink(c)} strokeWidth={lw} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

/* фахверковый/каменный дом «как в книжке»: чуть кривой, крыша с выносом, окна в рамах, плющ, труба с дымом */
export const StoryHouse: React.FC<{id: string; x: number; y: number; w: number; h: number; wall: string; roof: string; lean?: number; lit?: number; timber?: boolean; light?: 'left' | 'right'}> = ({id, x, y, w, h, wall, roof, lean = 0, lit = 0.5, timber = true, light = 'left'}) => {
  // 26.11 (отзыв «слишком по-детски»): стены ровные и вертикальные, крыша — честный двускатный фронтон без «гриба»,
  // каменная кладка и угловые камни, без цветов и плюща. lean больше не наклоняет дом.
  void lean;
  const L = 0;
  const wallD = softRect(x, y - h, w, h, `${id}w`, 1.2, 3);
  const ov = 18, rh = Math.min(h * 0.42, w * 0.42);
  const roofD = `M ${x - ov} ${y - h + 6} L ${x + w / 2} ${y - h - rh} L ${x + w + ov} ${y - h + 6} Z`;
  const cols = Math.max(1, Math.floor(w / 110)), rows = Math.max(1, Math.floor(h / 150));
  return (
    <g>
      <Vol id={`${id}wv`} d={wallD} c={wall} light={light} k={0.14} />
      {!timber && Array.from({length: Math.floor(h / 46)}, (_, r) => <path key={`cs${r}`} d={`M ${x + 4} ${y - 30 - r * 46} L ${x + w - 4} ${y - 30 - r * 46}`} stroke={ink(wall, 0.2)} strokeWidth={5} opacity={0.6} />)}
      {!timber && [x, x + w - 26].map((qx, i) => Array.from({length: Math.floor(h / 70)}, (_, r) => <rect key={`q${i}${r}`} x={qx + (r % 2) * (i ? -10 : 0)} y={y - 64 - r * 70} width={36} height={58} fill={mix(wall, '#ffffff', 0.1)} stroke={ink(wall, 0.3)} strokeWidth={5} />))}
      {timber && <g stroke={ink(wall, 0.45)} strokeWidth={9} fill="none" strokeLinecap="round">
        <path d={softLine([[x + L * 0.5, y - h * 0.5], [x + w + L * 0.5, y - h * 0.5]], `${id}t1`)} />
        {Array.from({length: cols + 1}, (_, i) => <path key={i} d={softLine([[x + (i * w) / cols, y], [x + (i * w) / cols + L, y - h]], `${id}tv${i}`)} />)}
      </g>}
      {Array.from({length: cols}, (_, i) => Array.from({length: rows}, (_, j) => {
        const cx = x + (i + 0.5) * (w / cols) + L * (0.15 + j * 0.3), cy = y - h * (0.25 + (j * 0.5) / Math.max(1, rows - 0.5)) - 10;
        const on = random(`${id}l${i}${j}`) < lit;
        const ww = 46, wh = 62;
        return <g key={`${i}${j}`}>
          <path d={softRect(cx - ww / 2 - 7, cy - wh / 2 - 7, ww + 14, wh + 14, `${id}f${i}${j}`, 0.8, 2)} fill={ink(wall, 0.3)} />
          <path d={softRect(cx - ww / 2, cy - wh / 2, ww, wh, `${id}g${i}${j}`, 0.6, 2)} fill={on ? '#ffd88a' : '#3a3450'} stroke={ink(wall, 0.6)} strokeWidth={5.1} />
          <path d={`M ${cx} ${cy - wh / 2} L ${cx} ${cy + wh / 2} M ${cx - ww / 2} ${cy} L ${cx + ww / 2} ${cy}`} stroke={ink(wall, 0.5)} strokeWidth={6.8} />
          {on && <path d={softRect(cx - ww / 2 + 4, cy - wh / 2 + 4, 14, 20, `${id}h${i}${j}`, 1, 5)} fill="#fff2c8" opacity={0.8} />}
          <path d={softRect(cx - ww / 2 - 10, cy + wh / 2 + 4, ww + 20, 12, `${id}s${i}${j}`, 2, 5)} fill={mix(wall, '#ffffff', 0.25)} stroke={ink(wall)} strokeWidth={5.1} />
        </g>;
      }))}
      <path d={blob([[x + w * 0.42, y], [x + w * 0.42, y - 90], [x + w * 0.5, y - 118], [x + w * 0.58, y - 90], [x + w * 0.58, y]], `${id}d`, 3)} fill={ink(wall, 0.35)} stroke={ink(wall, 0.6)} strokeWidth={6.8} />
      <Vol id={`${id}rv`} d={roofD} c={roof} light="top" lw={6} k={0.25} />
      <defs><clipPath id={`${id}rc`}><path d={roofD} /></clipPath></defs>
      <g clipPath={`url(#${id}rc)`}>{Array.from({length: 7}, (_, i) => <path key={`rt${i}`} d={`M ${x - ov} ${y - h - 6 - i * rh * 0.14} L ${x + w + ov} ${y - h - 6 - i * rh * 0.14}`} stroke={ink(roof, 0.3)} strokeWidth={5.1} fill="none" opacity={0.55} />)}</g>
      <path d={softRect(x + w * 0.7 + L, y - h - rh * 0.75, 40, rh * 0.5, `${id}ch`, 3, 6)} fill={mix(wall, '#7a4a3a', 0.4)} stroke={ink(wall)} strokeWidth={6.8} />
    </g>
  );
};

/* мостовая: неровные скруглённые камни */
export const Cobbles: React.FC<{id: string; y0: number; y1: number; c: string}> = ({id, y0, y1, c}) => {
  const out: React.ReactNode[] = [];
  let row = 0;
  for (let y = y0 + 14; y < y1; y += 18 + row * 4, row++) {
    const s = 0.6 + row * 0.22, w = 54 * s;
    for (let x = -60 + (row % 2) * w * 0.5; x < 1980; x += w + 6) {
      out.push(<path key={`${row}_${Math.round(x)}`} d={softRect(x, y, w, 12 + row * 3.4, `${id}${row}_${Math.round(x)}`, 2.5, 6 + row)} fill={mix(c, '#ffffff', random(`${id}c${row}${Math.round(x)}`) * 0.12)} stroke={ink(c, 0.35)} strokeWidth={5} />);
    }
  }
  return <g>{out}</g>;
};

/* дерево: крона из облачков с объёмом */
export const SoftTree: React.FC<{id: string; x: number; y: number; s?: number; c?: string}> = ({id, x, y, s = 1, c = '#4a7a44'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={blob([[-14, 0], [-10, -120], [-30, -170], [0, -150], [26, -180], [12, -120], [16, 0]], `${id}tr`, 4)} fill="#6a4a30" stroke={ink('#6a4a30')} strokeWidth={8.5} />
    {[[-70, -200, 70], [10, -250, 85], [80, -190, 65], [-20, -170, 70], [40, -150, 55]].map(([cx, cy, rr], i) => <Vol key={i} id={`${id}c${i}`} d={blob(Array.from({length: 9}, (_, q) => [cx + Math.cos((q / 9) * Math.PI * 2) * rr, cy + Math.sin((q / 9) * Math.PI * 2) * rr * 0.85] as V), `${id}cr${i}`, rr * 0.12)} c={mix(c, '#000000', i * 0.04)} light="top" lw={4} k={0.3} />)}
  </g>
);
