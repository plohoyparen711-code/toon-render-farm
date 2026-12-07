// 27.11 — мини-3D для SVG («камера как в 3D», 2.5D): сцена строится в мировых координатах один раз,
// а каждый кадр задаёт свою неподвижную камеру (позиция, поворот, наклон).
// Плоскости (фасады, стены, скаты крыш) рисуются обычным SVG в своих локальных координатах и натягиваются
// на перспективу кусочно-аффинно (сетка ячеек, в каждой своя matrix + clipPath). Люди, фонари, деревья — билборды.
// Порядок отрисовки — «художник» по глубине. Мир: x вправо, y вверх, z вперёд; 1 единица ≈ 1 px фасада.
import React from 'react';

export type V3 = [number, number, number];
export type Cam3 = {pos: V3; yaw: number; pitch: number; F?: number};
export type Item = {z: number; el: React.ReactNode};

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const v3 = {add, sub, mul, dot, cross, norm};

export const NEAR = 60;
export type Cam = {c: Cam3; F: number; fw: V3; rt: V3; up: V3; toCam: (p: V3) => V3; proj: (p: V3) => [number, number, number]; horizon: number};
export const makeCam = (c: Cam3): Cam => {
  const F = c.F ?? 1100;
  const y = (c.yaw * Math.PI) / 180, p = (c.pitch * Math.PI) / 180;
  const fw: V3 = [Math.sin(y) * Math.cos(p), Math.sin(p), Math.cos(y) * Math.cos(p)];
  const rt: V3 = [Math.cos(y), 0, -Math.sin(y)];
  const up = cross(fw, rt);
  const toCam = (q: V3): V3 => { const d = sub(q, c.pos); return [dot(d, rt), dot(d, up), dot(d, fw)]; };
  const proj = (q: V3): [number, number, number] => { const k = toCam(q); return [960 + (F * k[0]) / k[2], 540 - (F * k[1]) / k[2], k[2]]; };
  return {c, F, fw, rt, up, toCam, proj, horizon: 540 + F * Math.tan(p)};
};
// «правая рука» зрителя, смотрящего на поверхность с нормалью n снаружи
export const rightOf = (n: V3): V3 => { const d = mul(n, -1); return norm([d[2], 0, -d[0]]); };

/* ---------- плоскость: локальный рисунок → перспектива ---------- */
// world(lx, ly) = origin + U*lx + Vd*ly; rect = [lx0, ly0, lx1, ly1] — область рисунка
export const plane = (C: Cam, id: string, origin: V3, U: V3, Vd: V3, rect: [number, number, number, number], draw: React.ReactNode, opt: {cull?: boolean; maxCells?: number; zBias?: number} = {}): Item | null => {
  const [lx0, ly0, lx1, ly1] = rect;
  const W = (lx: number, ly: number) => add(origin, add(mul(U, lx), mul(Vd, ly)));
  const corners = [W(lx0, ly0), W(lx1, ly0), W(lx1, ly1), W(lx0, ly1)];
  const cz = corners.map((q) => C.toCam(q)[2]);
  if (cz.every((z) => z < NEAR)) return null;
  if (opt.cull !== false) {
    const n = cross(U, Vd);
    const mid = W((lx0 + lx1) / 2, (ly0 + ly1) / 2);
    if (dot(n, sub(C.c.pos, mid)) <= 0) return null;
  }
  // грубая отсечка вне кадра
  const pr = corners.filter((_, i) => cz[i] > NEAR).map((q) => C.proj(q));
  if (cz.every((z) => z > NEAR)) {
    if (pr.every((p) => p[0] < -50) || pr.every((p) => p[0] > 1970) || pr.every((p) => p[1] < -50) || pr.every((p) => p[1] > 1130)) return null;
  }
  // сетка ячеек по изменению глубины
  const zs = (a: number, b: number) => Math.abs(Math.log(Math.max(NEAR, a) / Math.max(NEAR, b)));
  const maxC = opt.maxCells ?? 22;
  let ns = Math.max(1, Math.ceil(Math.max(zs(cz[0], cz[1]), zs(cz[3], cz[2])) * 14));
  let nt = Math.max(1, Math.ceil(Math.max(zs(cz[0], cz[3]), zs(cz[1], cz[2])) * 14));
  while (ns * nt > maxC) { if (ns >= nt) ns--; else nt--; }
  const cells: React.ReactNode[] = [];
  const dlx = (lx1 - lx0) / ns, dly = (ly1 - ly0) / nt;
  for (let i = 0; i < ns; i++) for (let j = 0; j < nt; j++) {
    const a0 = lx0 + i * dlx, a1 = a0 + dlx, b0 = ly0 + j * dly, b1 = b0 + dly;
    const P = [W(a0, b0), W(a1, b0), W(a0, b1), W(a1, b1)];
    if (P.some((q) => C.toCam(q)[2] < NEAR)) continue;
    const [S00, S10, S01, S11] = P.map((q) => C.proj(q));
    const c1x = ((S10[0] - S00[0]) + (S11[0] - S01[0])) / 2 / dlx, c1y = ((S10[1] - S00[1]) + (S11[1] - S01[1])) / 2 / dlx;
    const c2x = ((S01[0] - S00[0]) + (S11[0] - S10[0])) / 2 / dly, c2y = ((S01[1] - S00[1]) + (S11[1] - S10[1])) / 2 / dly;
    const scx = (S00[0] + S10[0] + S01[0] + S11[0]) / 4, scy = (S00[1] + S10[1] + S01[1] + S11[1]) / 4;
    const lcx = (a0 + a1) / 2, lcy = (b0 + b1) / 2;
    const tx = scx - c1x * lcx - c2x * lcy, ty = scy - c1y * lcx - c2y * lcy;
    const ex = Math.abs(dlx) * 0.012 + 1.2, ey = Math.abs(dly) * 0.012 + 1.2;
    const cid = `${id}c${i}_${j}`;
    cells.push(<g key={cid} transform={`matrix(${c1x} ${c1y} ${c2x} ${c2y} ${tx} ${ty})`}>
      <defs><clipPath id={cid}><rect x={Math.min(a0, a1) - ex} y={Math.min(b0, b1) - ey} width={Math.abs(dlx) + ex * 2} height={Math.abs(dly) + ey * 2} /></clipPath></defs>
      <g clipPath={`url(#${cid})`}>{draw}</g>
    </g>);
  }
  if (!cells.length) return null;
  const zc = C.toCam(W((lx0 + lx1) / 2, (ly0 + ly1) / 2))[2];
  return {z: zc + (opt.zBias ?? 0), el: <g key={id}>{cells}</g>};
};

// вертикальная стена: origin — нижний левый угол (если смотреть снаружи), n — наружная нормаль; рисунок: x вправо, y вниз (земля y=0)
export const wall = (C: Cam, id: string, origin: V3, n: V3, rect: [number, number, number, number], draw: React.ReactNode, opt?: {cull?: boolean; maxCells?: number; zBias?: number}) =>
  plane(C, id, origin, rightOf(n), [0, -1, 0], rect, draw, opt);

/* ---------- билборд: плоская фигура, всегда стоит прямо ---------- */
export const billboard = (C: Cam, id: string, foot: V3, k: number, draw: React.ReactNode, zBias = -30): Item | null => {
  const [x, y, z] = C.proj(foot);
  if (z < NEAR * 4) return null;
  const s = (C.F / z) * k;
  if (x < -1500 * s - 200 || x > 1920 + 1500 * s + 200) return null;
  return {z: z + zBias, el: <g key={id} transform={`translate(${x} ${y}) scale(${s})`}>{draw}</g>};
};

/* ---------- многоугольник в мире ---------- */
export const poly = (C: Cam, pts: V3[]): string | null => {
  const P = pts.map((q) => C.proj(q));
  if (P.some((p) => p[2] < NEAR)) return null;
  return 'M ' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ') + ' Z';
};

/* ---------- сцена ---------- */
export const Scene3: React.FC<{items: (Item | null)[]}> = ({items}) => {
  const list = items.filter((x): x is Item => !!x).sort((a, b) => b.z - a.z);
  return <>{list.map((it, i) => <React.Fragment key={i}>{it.el}</React.Fragment>)}</>;
};
