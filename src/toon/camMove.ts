// Работа камерой поверх собственной камеры сцены (ToonFrame).
// Каждой сцене En02 назначается движение (наезд, отъезд, панорама, кран, дуга, мягкий вход),
// на ключевых словах — короткие «толчки» камеры к фокусу, а в длинных сценах с заданным фокусом —
// смена ракурса: крупный план на событии и возврат на общий.
import React from 'react';

export type MoveKind = 'pushIn' | 'pullOut' | 'panL' | 'panR' | 'craneUp' | 'craneDown' | 'arc' | 'settle' | 'still';
export type CamMove = {
  kind: MoveKind;
  len: number;
  evs: number[];          // кадры событий сцены (локальные)
  fx?: number; fy?: number; // фокус (мир сцены), куда наезжать
  punch?: boolean;        // толчки на событиях
  angles?: [number, number, number, number, number][]; // смены ракурса: [от, до, z, fx, fy]
  soft?: number;          // мягкий вход: кадров «оседания» камеры в начале сцены
};

export const CamCtx = React.createContext<CamMove | null>(null);

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const cl = (v: number) => Math.max(0, Math.min(1, v));

// внешняя (дополнительная) камера: масштаб Z вокруг точки F плюс сдвиг O и наклон rot
export type Extra = {Z: number; Fx: number; Fy: number; Ox: number; Oy: number; rot: number};

export const camExtra = (m: CamMove | null, f: number): Extra => {
  const id: Extra = {Z: 1, Fx: 960, Fy: 540, Ox: 0, Oy: 0, rot: 0};
  if (!m) return id;
  const u = ease(cl(f / Math.max(1, m.len))), fx = m.fx ?? 960, fy = m.fy ?? 560;
  let Z = 1, Ox = 0, Oy = 0, rot = 0, Fx = fx, Fy = fy;
  switch (m.kind) {
    case 'pushIn': Z = 1 + 0.12 * u; break;
    case 'pullOut': Z = 1.14 - 0.14 * u; break;
    case 'panR': Z = 1.09; Ox = 80 - 160 * u; Fx = 960; break;
    case 'panL': Z = 1.09; Ox = -80 + 160 * u; Fx = 960; break;
    case 'craneUp': Z = 1.08; Oy = -45 + 90 * u; Fy = 540; break;
    case 'craneDown': Z = 1.08; Oy = 45 - 90 * u; Fy = 540; break;
    case 'arc': Z = 1.06 + 0.04 * u; Ox = 50 - 100 * u; rot = -1.2 + 2.4 * u; break;
    case 'settle': Z = 1 + 0.05 * (1 - u); break;
    case 'still': break;
  }
  // мягкий вход: камера «оседает» с небольшого наезда
  if (m.soft) { const k = ease(cl(f / m.soft)); Z *= 1 + 0.16 * (1 - k); Oy += -30 * (1 - k); }
  // толчки на событиях: через одно, быстрое приближение и медленный возврат
  if (m.punch !== false) {
    m.evs.forEach((e, i) => {
      if (i % 2 === 1) return;
      const d = f - e;
      if (d < -6 || d > 50) return;
      const k = d < 0 ? ease((d + 6) / 6) : 1 - ease(d / 50);
      Z *= 1 + 0.06 * k;
    });
  }
  // смена ракурса: крупный план (жёсткая склейка внутри сцены — как второй ракурс)
  if (m.angles) for (const [a, b, z, ax, ay] of m.angles) if (f >= a && f < b) { Z *= z; Fx = ax; Fy = ay; Ox = 0; Oy = 0; rot = 0; }
  return {Z, Fx, Fy, Ox, Oy, rot};
};

// полная камера кадра (внешняя + сцены) — её выставляет ToonFrame, а надписи по ней держатся внутри кадра
export type FrameCam = {ex: Extra; c: {z: number; cx: number; cy: number; sx?: number; sy?: number}};
export const FrameCamCtx = React.createContext<FrameCam | null>(null);

const SAFE = 30; // поле от края кадра, px
// Safe: если рамка [x0..x1]×[y0..y1] (мир сцены) на экране вылезает за край — сдвигает (и при нужде уменьшает) содержимое
// в сценах со светом надписи откладываются и рисуются ПОСЛЕ слоя света (ToonFrame), чтобы темнота их не гасила
export const TextBoxCtx = React.createContext<React.ReactNode[] | null>(null);
export const Safe: React.FC<{x0: number; x1: number; y0: number; y1: number; children: React.ReactNode}> = (props) => {
  const tb = React.useContext(TextBoxCtx);
  if (tb) { tb.push(React.createElement(SafeIn, {...props, key: `sf${tb.length}`})); return null; }
  return React.createElement(SafeIn, props);
};
const SafeIn: React.FC<{x0: number; x1: number; y0: number; y1: number; children: React.ReactNode}> = ({x0, x1, y0, y1, children}) => {
  const fc = React.useContext(FrameCamCtx);
  if (!fc) return React.createElement(React.Fragment, null, children);
  const {ex, c} = fc;
  const Zt = ex.Z * c.z;
  const scr = (wx: number, wy: number) => {
    const ix = (c.sx ?? 0) + c.cx + c.z * (wx - c.cx), iy = (c.sy ?? 0) + c.cy + c.z * (wy - c.cy);
    return [ex.Fx + ex.Z * (ix - ex.Fx) + ex.Ox, ex.Fy + ex.Z * (iy - ex.Fy) + ex.Oy];
  };
  const [L, T] = scr(x0, y0), [R, B] = scr(x1, y1);
  const W = 1920 - 2 * SAFE, H = 1080 - 2 * SAFE;
  const k = Math.min(1, W / Math.max(1, R - L), H / Math.max(1, B - T));
  const cxs = (L + R) / 2, cys = (T + B) / 2, hw = ((R - L) * k) / 2, hh = ((B - T) * k) / 2;
  let dx = 0, dy = 0;
  if (cxs - hw < SAFE) dx = SAFE - (cxs - hw); else if (cxs + hw > 1920 - SAFE) dx = 1920 - SAFE - (cxs + hw);
  if (cys - hh < SAFE) dy = SAFE - (cys - hh); else if (cys + hh > 1080 - SAFE) dy = 1080 - SAFE - (cys + hh);
  if (dx === 0 && dy === 0 && k === 1) return React.createElement(React.Fragment, null, children);
  const wcx = (x0 + x1) / 2, wcy = (y0 + y1) / 2;
  return React.createElement('g', {transform: `translate(${dx / Zt} ${dy / Zt}) translate(${wcx} ${wcy}) scale(${k}) translate(${-wcx} ${-wcy})`}, children);
};

// объединение внешней камеры с камерой сцены для QA (экран = sx + cx + z·(мир − cx))
export const composeQa = (e: Extra, c: {z: number; cx: number; cy: number; sx?: number; sy?: number}) => {
  const z = e.Z * c.z;
  const sx = e.Fx + e.Z * ((c.sx ?? 0) + c.cx - e.Fx) + e.Ox - c.cx;
  const sy = e.Fy + e.Z * ((c.sy ?? 0) + c.cy - e.Fy) + e.Oy - c.cy;
  return `${z},${c.cx},${c.cy},${sx},${sy}`;
};
