// Свет (отзыв 5, референс Paper Billions): настроение кадра делает свет — тёмная сцена с тёплыми пятнами
// от огня и ламп, свечение, лучи, силуэты против света.
import React from 'react';

export type Pool = {x: number; y: number; r: number; c?: string; k?: number; flick?: number};

const flickK = (f: number, p: Pool, i: number) => (p.flick ? 1 + p.flick * (0.6 * Math.sin(f / 3.1 + i * 1.7) + 0.4 * Math.sin(f / 1.7 + i)) : 1);

// свет для целой сцены (задаётся в En02 по имени сцены, рисует ToonFrame поверх содержимого)
export type SceneLight = {dark: number; tint?: string; pools: Pool[]};
export const LightCtx = React.createContext<SceneLight | null>(null);

// затемнение с «дырами» света + цветное свечение поверх (screen); boxes — рамки надписей, их не затемняем
export const Light: React.FC<{f: number; id: string; dark?: number; tint?: string; pools?: Pool[]; glow?: number; boxes?: number[][]}> = ({f, id, dark = 0.55, tint = '#0b1026', pools = [], glow = 0.55, boxes = []}) => (
  <g data-qa-ignore="1" style={{pointerEvents: 'none'}}>
    <defs>
      <radialGradient id={`${id}h`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#000" /><stop offset="0.55" stopColor="#000" stopOpacity="0.75" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-400} y={-400} width={2800} height={1900}>
        <rect x={-400} y={-400} width={2800} height={1900} fill="#fff" />
        {pools.map((p, i) => { const r = p.r * flickK(f, p, i); return <circle key={i} cx={p.x} cy={p.y} r={r} fill={`url(#${id}h)`} />; })}
        {boxes.map(([x0, y0, x1, y1], i) => <rect key={`b${i}`} x={x0 - 20} y={y0 - 16} width={x1 - x0 + 40} height={y1 - y0 + 32} rx={30} fill="#000" />)}
      </mask>
      {pools.map((p, i) => (
        <radialGradient key={i} id={`${id}g${i}`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={p.c ?? '#ffb45a'} stopOpacity="0.9" /><stop offset="0.4" stopColor={p.c ?? '#ffb45a'} stopOpacity="0.35" /><stop offset="1" stopColor={p.c ?? '#ffb45a'} stopOpacity="0" /></radialGradient>
      ))}
    </defs>
    {dark > 0 && <rect x={-400} y={-400} width={2800} height={1900} fill={tint} opacity={dark} mask={`url(#${id}m)`} />}
    {pools.map((p, i) => { const r = p.r * 0.8 * flickK(f, p, i); return <circle key={i} cx={p.x} cy={p.y} r={r} fill={`url(#${id}g${i})`} opacity={glow * (p.k ?? 1)} style={{mixBlendMode: 'screen'}} />; })}
  </g>
);

// лучи света из точки (окно, дверь, солнце сквозь облака)
export const Rays: React.FC<{f: number; x: number; y: number; ang: number; spread?: number; len?: number; n?: number; c?: string; k?: number}> = ({f, x, y, ang, spread = 40, len = 1400, n = 6, c = '#fff1c4', k = 0.16}) => (
  <g style={{mixBlendMode: 'screen'}} data-qa-ignore="1">
    {Array.from({length: n}, (_, i) => {
      const a = ((ang - spread / 2 + (spread * i) / Math.max(1, n - 1)) * Math.PI) / 180, w = 0.035 + 0.02 * Math.sin(i * 3.1);
      const x1 = x + Math.cos(a - w) * len, y1 = y + Math.sin(a - w) * len, x2 = x + Math.cos(a + w) * len, y2 = y + Math.sin(a + w) * len;
      return <path key={i} d={`M ${x} ${y} L ${x1} ${y1} L ${x2} ${y2} Z`} fill={c} opacity={k * (0.6 + 0.4 * Math.sin(f / 20 + i * 1.3))} />;
    })}
  </g>
);

// силуэт: всё содержимое одним цветом; rim — светлая кромка со стороны света (сдвинутая копия)
export const Sil: React.FC<{id: string; color?: string; rim?: string; dx?: number; dy?: number; children: React.ReactNode}> = ({id, color = '#140d1c', rim, dx = 6, dy = -4, children}) => (
  <g>
    <defs>
      <filter id={`${id}s`} x="-20%" y="-20%" width="140%" height="140%"><feFlood floodColor={color} /><feComposite operator="in" in2="SourceAlpha" /></filter>
      {rim && <filter id={`${id}r`} x="-20%" y="-20%" width="140%" height="140%"><feFlood floodColor={rim} /><feComposite operator="in" in2="SourceAlpha" /><feGaussianBlur stdDeviation="2" /></filter>}
    </defs>
    {rim && <g filter={`url(#${id}r)`} transform={`translate(${dx} ${dy})`}>{children}</g>}
    <g filter={`url(#${id}s)`}>{children}</g>
  </g>
);

// мягкое свечение вокруг источника (без затемнения сцены)
export const Glow: React.FC<{id: string; x: number; y: number; r: number; c?: string; k?: number}> = ({id, x, y, r, c = '#ffb45a', k = 0.6}) => (
  <g style={{mixBlendMode: 'screen'}} data-qa-ignore="1">
    <defs><radialGradient id={id} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor={c} stopOpacity="0.9" /><stop offset="0.45" stopColor={c} stopOpacity="0.3" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} opacity={k} />
  </g>
);
