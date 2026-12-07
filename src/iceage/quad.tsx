// Общий риг четвероногого, нарисованного кодом (12-04). Вид сбоку, морда вправо, земля y = 0.
// Вид (Species) задаёт силуэт туловища, суставы, лапы (подушка или копыто), хвост, голову, окрас и шаг.
// Лапы — жёсткие сегменты с суставами (2-звенная IK), контур «союзом» без внутренних швов;
// шаг с неподвижными стопами; тело может наклоняться (pitch), голова — отдельная деталь с челюстью.
import React from 'react';

export type Pt = [number, number];
export const OUTLINE = '#3d2416';
const SW = 4.5;

const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const len = (a: Pt) => Math.hypot(a[0], a[1]);
export const f2 = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

export const ik = (a: Pt, b: Pt, l1: number, l2: number, side: 1 | -1): Pt => {
  const d0 = sub(b, a);
  const d = Math.max(Math.abs(l1 - l2) + 1, Math.min(len(d0), l1 + l2 - 0.5));
  const ang = Math.atan2(d0[1], d0[0]);
  const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const k1: Pt = [a[0] + l1 * Math.cos(ang + al), a[1] + l1 * Math.sin(ang + al)];
  const k2: Pt = [a[0] + l1 * Math.cos(ang - al), a[1] + l1 * Math.sin(ang - al)];
  return side > 0 ? (k1[0] > k2[0] ? k1 : k2) : (k1[0] < k2[0] ? k1 : k2);
};

export const seg = (A: Pt, B: Pt, wa: number, wb: number, b1 = 0, b2 = 0) => {
  const d = sub(B, A), L = len(d) || 1;
  const n: Pt = [-d[1] / L, d[0] / L], t: Pt = [d[0] / L, d[1] / L];
  const P = (p: Pt, k: number): Pt => [p[0] + n[0] * k, p[1] + n[1] * k];
  const E = (p: Pt, k: number): Pt => [p[0] + t[0] * k, p[1] + t[1] * k];
  const a1 = P(A, wa / 2), bb1 = P(B, wb / 2), bb2 = P(B, -wb / 2), a2 = P(A, -wa / 2);
  const m: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], w = (wa + wb) / 4;
  return `M${f2(a1)} Q${f2(P(m, w + b1))} ${f2(bb1)} C${f2(E(bb1, wb * 0.55))} ${f2(E(bb2, wb * 0.55))} ${f2(bb2)} Q${f2(P(m, -w - b2))} ${f2(a2)} C${f2(E(a2, -wa * 0.55))} ${f2(E(a1, -wa * 0.55))} ${f2(a1)}Z`;
};
export const pawPath = (P: Pt, w: number, h: number) => {
  const [x, y] = P;
  return `M${x - w * 0.5} ${y} C${x - w * 0.56} ${y - h * 0.9} ${x - w * 0.2} ${y - h * 1.15} ${x + w * 0.12} ${y - h * 1.05} C${x + w * 0.42} ${y - h * 0.98} ${x + w * 0.56} ${y - h * 0.6} ${x + w * 0.52} ${y - h * 0.15} C${x + w * 0.5} ${y} ${x + w * 0.4} ${y} ${x + w * 0.3} ${y} Z`;
};
export const hoofPath = (P: Pt, w: number, h: number) => {
  const [x, y] = P;
  return `M${x - w * 0.42} ${y} C${x - w * 0.44} ${y - h * 0.5} ${x - w * 0.4} ${y - h} ${x - w * 0.3} ${y - h} L${x + w * 0.22} ${y - h} C${x + w * 0.4} ${y - h * 0.7} ${x + w * 0.56} ${y - h * 0.25} ${x + w * 0.58} ${y} Z`;
};
export const jag = (pts: Pt[], amp = 10) => {
  let d = `M${f2(pts[0])}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const v = sub(b, a), L = len(v) || 1, n: Pt = [-v[1] / L, v[0] / L];
    d += ` L${f2([m[0] + n[0] * amp, m[1] + n[1] * amp])} L${f2(b)}`;
  }
  return d;
};
// зубчатый (лохматый) замкнутый контур по точкам
export const shag = (pts: Pt[], amp = 12) => jag([...pts, pts[0]], amp) + 'Z';
// мех: контур по точкам (по часовой на экране), каждое ребро нарезано на мелкие зубцы наружу разной длины
export const fur = (pts: Pt[], step = 15, amp = 8, closed = true, seed = 3) => {
  const P = closed ? [...pts, pts[0]] : pts;
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let d = `M${f2(P[0])}`;
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], v = sub(b, a), L = len(v) || 1;
    const n: Pt = [v[1] / L, -v[0] / L];             // наружу для обхода по часовой
    const k = Math.max(1, Math.round(L / step));
    for (let j = 0; j < k; j++) {
      const u0 = j / k, u1 = (j + 1) / k, um = u0 + (u1 - u0) * (0.35 + r() * 0.3), A = amp * (0.5 + r() * 0.8);
      const pm: Pt = [a[0] + v[0] * um + n[0] * A - v[0] / L * A * 0.35, a[1] + v[1] * um + n[1] * A - v[1] / L * A * 0.35];
      const p1: Pt = [a[0] + v[0] * u1, a[1] + v[1] * u1];
      d += ` L${f2(pm)} L${f2(p1)}`;
    }
  }
  return closed ? d + 'Z' : d;
};

export const Union: React.FC<{d: string[]; fill: string; mask?: string; out?: string; children?: React.ReactNode}> = ({d, fill, mask, out = OUTLINE, children}) => (
  <g>
    <g mask={mask ? `url(#${mask})` : undefined}>{d.map((p, i) => <path key={'o' + i} d={p} fill={out} stroke={out} strokeWidth={SW * 2} strokeLinejoin="round" />)}</g>
    {d.map((p, i) => <path key={'f' + i} d={p} fill={fill} />)}
    {children}
  </g>
);

// --- описание вида ---
export type LegSpec = {
  l1: number; l2: number;
  w: [number, number, number, number, number, number];   // ширины: верх (начало, конец), середина (начало, конец), нижний (начало, конец)
  bulge?: [number, number, number, number];               // выпуклости мышц: верх (вперёд, назад), середина (вперёд, назад)
  off: Pt;                                                // смещение запястья/скакательного сустава от стопы
  foot: 'paw' | 'hoof' | 'claw'; fw: number; fh: number; footColor?: string; clawK?: number;
};
export type QuadPose = {
  dy: number; pitch?: number; head: number; jaw: number; blink: boolean; tail: number; ear?: number;
  legs: {hn: LegPos; fn: LegPos; hf: LegPos; ff: LegPos};
};
export type LegPos = {paw: Pt; lift: number};
export type Species = {
  id: string;
  torso: string;                       // силуэт туловища (с шеей)
  center: Pt;                          // середина туловища (центр наклона и «ужатия» маски)
  colors: {base: string; far: string};
  sh: Pt; hp: Pt; shF: Pt; hpF: Pt;    // плечо/таз ближние и дальние
  rest: {hn: number; fn: number; hf: number; ff: number};
  fore: LegSpec; hind: LegSpec;
  farFore?: string; farHind?: string;  // цвет дальних лап (по умолчанию colors.far)
  body: React.FC<{p: QuadPose; id: string}>;        // всё, что внутри силуэта туловища (тени, пятна, шерсть)
  overLegs?: React.FC<{p: QuadPose; sh: Pt; hp: Pt}>; // поверх ближних лап (грива бизона, линии мышц)
  tail: React.FC<{p: QuadPose}>;
  head: React.FC<{p: QuadPose}>;
  gait: {T: number; S: number; liftH: number; liftF: number; pace?: boolean};  // pace — иноходь (верблюд): лапы одной стороны вместе
};

const Leg: React.FC<{root: Pt; P: Pt; lift: number; s: LegSpec; hind: boolean; fill: string; mask?: string}> = ({root, P, lift, s, hind, fill, mask}) => {
  const mid: Pt = [P[0] + s.off[0] + lift * (hind ? 0.35 : -0.3), P[1] + s.off[1] + lift * 0.1];
  const knee = ik(root, mid, s.l1, s.l2, hind ? 1 : -1);
  const toe: Pt = [P[0] + s.fw * 0.06, P[1] - s.fh * 0.5];
  const [a, b, c, d, e, g] = s.w, [b1, b2, b3, b4] = s.bulge ?? [0, 0, 0, 0];
  const footD = s.foot !== 'hoof' ? pawPath([P[0] + s.fw * 0.1, P[1]], s.fw, s.fh) : hoofPath([P[0] + s.fw * 0.1, P[1]], s.fw, s.fh);
  const parts = [seg(root, knee, a, b, hind ? b1 : b1, b2), seg(knee, mid, c, d, b3, b4), seg(mid, toe, e, g)];
  return (
    <g>
      <Union d={[...parts, ...(s.foot !== 'hoof' ? [footD] : [])]} fill={fill} mask={mask}>
        {s.foot === 'paw' && <path d={[0.02, 0.22, 0.4].map((k) => `M${P[0] + s.fw * (0.1 + k)} ${P[1] - 2} q-2 ${-s.fh * 0.35} 3 ${-s.fh * 0.55}`).join(' ')} stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" fill="none" />}
      </Union>
      {s.foot === 'claw' && [0, 1, 2].map((i) => {
        const x = P[0] + s.fw * (0.28 + i * 0.13), y = P[1] - s.fh * (0.55 - i * 0.12);
        const d = `M${x - 9} ${y} C${x + 26} ${y - 12} ${x + 48} ${y + 14} ${x + 46} ${P[1] - 2} C${x + 34} ${y + 22} ${x + 16} ${y + 12} ${x - 4} ${y + 14} Z`;
        return <path key={i} d={d} transform={`translate(${x} ${y}) scale(${s.clawK ?? 1.4}) translate(${-x} ${-y})`} fill={s.footColor ?? '#d9cdb8'} stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round" />;
      })}
      {s.foot === 'hoof' && (
        <g>
          <path d={footD} fill={s.footColor ?? '#2a211c'} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M${P[0] + s.fw * 0.16} ${P[1] - s.fh * 0.95} L${P[0] + s.fw * 0.2} ${P[1]}`} stroke="#57483f" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

export const Quad: React.FC<{sp: Species; p: QuadPose; id: string; noHead?: boolean}> = ({sp, p, id, noHead}) => {
  const dy = p.dy, pitch = p.pitch ?? 0, [cx0, cy0] = sp.center, cy = cy0 + dy;
  const ca = Math.cos((pitch * Math.PI) / 180), sa = Math.sin((pitch * Math.PI) / 180);
  const rot = (q: Pt): Pt => { const x = q[0] - cx0, y = q[1] + dy - cy; return [cx0 + x * ca - y * sa, cy + x * sa + y * ca]; };
  const sh = rot(sp.sh), hp = rot(sp.hp), shF = rot(sp.shF), hpF = rot(sp.hpF);
  const PR = `rotate(${pitch} ${cx0} ${cy})`;
  const L = p.legs, pw = (s: LegPos): Pt => [s.paw[0], s.paw[1] - s.lift];
  const Body = sp.body, Over = sp.overLegs, Tail = sp.tail, Head = sp.head;
  return (
    <g>
      <defs>
        <clipPath id={`${id}tc`}><path d={sp.torso} /></clipPath>
        <mask id={`${id}lm`} maskUnits="userSpaceOnUse" x={-1200} y={-1400} width={2600} height={1600}>
          <rect x={-1200} y={-1400} width={2600} height={1600} fill="#fff" />
          <path d={sp.torso} transform={`${PR} translate(0 ${dy}) translate(${cx0} ${cy0}) scale(0.955 0.93) translate(${-cx0} ${-cy0})`} fill="#000" />
        </mask>
      </defs>
      <Leg root={hpF} P={pw(L.hf)} lift={L.hf.lift} s={sp.hind} hind fill={sp.farHind ?? sp.colors.far} />
      <Leg root={shF} P={pw(L.ff)} lift={L.ff.lift} s={sp.fore} hind={false} fill={sp.farFore ?? sp.colors.far} />
      <g transform={`${PR} translate(0 ${dy})`}><Tail p={p} /></g>
      <g transform={`${PR} translate(0 ${dy})`}>
        <Union d={[sp.torso]} fill={sp.colors.base} />
        <g clipPath={`url(#${id}tc)`}><Body p={p} id={id} /></g>
      </g>
      <Leg root={hp} P={pw(L.hn)} lift={L.hn.lift} s={sp.hind} hind fill={sp.colors.base} mask={`${id}lm`} />
      <Leg root={sh} P={pw(L.fn)} lift={L.fn.lift} s={sp.fore} hind={false} fill={sp.colors.base} mask={`${id}lm`} />
      {Over && <g transform={`${PR} translate(0 ${dy})`}><Over p={p} sh={sh} hp={hp} /></g>}
      {!noHead && <g transform={`${PR} translate(0 ${dy})`}><Head p={p} /></g>}
    </g>
  );
};

export const quadStand = (sp: Species): QuadPose['legs'] => ({
  hn: {paw: [sp.rest.hn, 0], lift: 0}, fn: {paw: [sp.rest.fn, 0], lift: 0},
  hf: {paw: [sp.rest.hf, 0], lift: 0}, ff: {paw: [sp.rest.ff, 0], lift: 0},
});

// шаг с неподвижными стопами (см. smilo.tsx); speed — множитель темпа
export const quadGait = (sp: Species, tau: number, speed = 1) => {
  const T = sp.gait.T / speed, S = sp.gait.S;
  const v = S / T, Te = T * 0.5;
  const bodyX = (u: number) => (u <= 0 ? 0 : v * (u - Te * (1 - Math.exp(-u / Te))));
  const bx = bodyX(tau);
  const PH = sp.gait.pace ? {hn: 0, fn: 0.06, hf: 0.5, ff: 0.56} : {hn: 0, fn: 0.25, hf: 0.5, ff: 0.75};
  const legs = {} as QuadPose['legs'];
  (Object.keys(PH) as (keyof typeof PH)[]).forEach((k) => {
    const rest = sp.rest[k], ds = 0.38 * T;
    const land = (n: number) => bodyX((n + PH[k]) * T + ds) + rest + 0.26 * S;
    const n = Math.floor(tau / T - PH[k]);
    let x = rest, lift = 0;
    if (n >= 0) {
      const ts = (n + PH[k]) * T, from = n === 0 ? rest : land(n - 1);
      if (tau < ts + ds) {
        const u = (tau - ts) / ds, e = u * u * (3 - 2 * u);
        x = from + (land(n) - from) * e;
        lift = Math.sin(Math.PI * Math.min(1, u * 1.15)) * (k[0] === 'h' ? sp.gait.liftH : sp.gait.liftF);
      } else x = land(n);
    }
    legs[k] = {paw: [x - bx, 0], lift};
  });
  const w = Math.min(1, tau / Te);
  const dy = w * (4 * Math.cos((tau / T) * Math.PI * 4) - 4);
  return {bx, dy, legs, T};
};
