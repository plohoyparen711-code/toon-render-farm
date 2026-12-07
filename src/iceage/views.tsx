// Общие помощники для ракурсов (12-04): гладкий контур по точкам и «деталь» с контуром снаружи и тенями внутри.
import React from 'react';

export type Pt = [number, number];
export const OUT = '#4a2a18';
export const SW = 4.5;

// Catmull-Rom → кубические Безье
export const smooth = (pts: Pt[], closed = true) => {
  const n = pts.length, P = (i: number) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return closed ? d + 'Z' : d;
};
export const mirror = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [-x, y] as Pt).reverse();

// деталь: контур толстой линией под заливкой, внутренние тени обрезаны по форме
export const U: React.FC<{id: string; d: string | string[]; fill: string; children?: React.ReactNode; sw?: number}> = ({id, d, fill, children, sw = SW}) => {
  const ds = Array.isArray(d) ? d : [d];
  return (
    <g>
      {ds.map((p, i) => <path key={'o' + i} d={p} fill={OUT} stroke={OUT} strokeWidth={sw * 2} strokeLinejoin="round" />)}
      {ds.map((p, i) => <path key={'f' + i} d={p} fill={fill} />)}
      {children && (
        <g>
          <defs><clipPath id={id}>{ds.map((p, i) => <path key={i} d={p} />)}</clipPath></defs>
          <g clipPath={`url(#${id})`}>{children}</g>
        </g>
      )}
    </g>
  );
};
export const Line: React.FC<{d: string; w?: number; c?: string; o?: number}> = ({d, w = 3.5, c = OUT, o = 1}) => (
  <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);
export type View = 'side' | 'front' | 'q3f' | 'back' | 'q3b';
