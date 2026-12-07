// Смилодон, нарисованный кодом (12-04, v2: пропорции сняты с эталона P1s по сетке).
// Плоский стиль: тонкий тёмный контур, ровные заливки, тень одним тоном, розетки, светлые горло/брюхо, зубчики шерсти.
// Риг из жёстких деталей: лапы — сегменты с суставами (2-звенная IK), голова — отдельная группа с челюстью,
// хвост отдельно. Шаг с неподвижными стопами: стопа стоит в мире, пока не придёт её очередь.
// Единицы: земля y = 0, вверх — минус; кот ~640 в высоту, ~1100 от хвоста до носа.
import React from 'react';

type Pt = [number, number];
const OUT = '#4a2a18';
export const C = {
  base: '#d8964a', shade: '#b4763a', deep: '#9a6230', far: '#a46a34', farShade: '#8a5629', light: '#f2d6a2', lightS: '#dcb984',
  spot: '#94592a', nose: '#4f2a1c', eye: '#c98a2a', ivory: '#f4ead0', ivoryS: '#d8c79d', ear: '#8e5c33', mouth: '#5b2a20',
};
const SW = 4.5;

const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const len = (a: Pt) => Math.hypot(a[0], a[1]);
const f2 = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;

// 2-звенная IK: от a до цели b, длины l1, l2; side = +1 — колено вперёд (+x), −1 — назад
export const ik = (a: Pt, b: Pt, l1: number, l2: number, side: 1 | -1): Pt => {
  const d0 = sub(b, a);
  const d = Math.max(Math.abs(l1 - l2) + 1, Math.min(len(d0), l1 + l2 - 0.5));
  const ang = Math.atan2(d0[1], d0[0]);
  const al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const k1: Pt = [a[0] + l1 * Math.cos(ang + al), a[1] + l1 * Math.sin(ang + al)];
  const k2: Pt = [a[0] + l1 * Math.cos(ang - al), a[1] + l1 * Math.sin(ang - al)];
  return side > 0 ? (k1[0] > k2[0] ? k1 : k2) : (k1[0] < k2[0] ? k1 : k2);
};

// сегмент-«капсула» с мышцей: b1 — выпуклость по левой нормали, b2 — по правой; концы скруглены кубиками
const seg = (A: Pt, B: Pt, wa: number, wb: number, b1 = 0, b2 = 0) => {
  const d = sub(B, A), L = len(d) || 1;
  const n: Pt = [-d[1] / L, d[0] / L], t: Pt = [d[0] / L, d[1] / L];
  const P = (p: Pt, k: number): Pt => [p[0] + n[0] * k, p[1] + n[1] * k];
  const E = (p: Pt, k: number): Pt => [p[0] + t[0] * k, p[1] + t[1] * k];
  const a1 = P(A, wa / 2), bb1 = P(B, wb / 2), bb2 = P(B, -wb / 2), a2 = P(A, -wa / 2);
  const m: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], w = (wa + wb) / 4;
  return `M${f2(a1)} Q${f2(P(m, w + b1))} ${f2(bb1)} C${f2(E(bb1, wb * 0.55))} ${f2(E(bb2, wb * 0.55))} ${f2(bb2)} Q${f2(P(m, -w - b2))} ${f2(a2)} C${f2(E(a2, -wa * 0.55))} ${f2(E(a1, -wa * 0.55))} ${f2(a1)}Z`;
};
// лапа-«подушка»: плоская снизу, пальцы спереди
const paw = (P: Pt, w: number, h: number) => {
  const [x, y] = P;
  return `M${x - w * 0.5} ${y} C${x - w * 0.56} ${y - h * 0.9} ${x - w * 0.2} ${y - h * 1.15} ${x + w * 0.12} ${y - h * 1.05} C${x + w * 0.42} ${y - h * 0.98} ${x + w * 0.56} ${y - h * 0.6} ${x + w * 0.52} ${y - h * 0.15} C${x + w * 0.5} ${y} ${x + w * 0.4} ${y} ${x + w * 0.3} ${y} Z`;
};
const toes = (P: Pt, w: number, h: number) =>
  [0.02, 0.22, 0.4].map((k) => `M${P[0] + w * k} ${P[1] - 2} q-2 ${-h * 0.35} 3 ${-h * 0.55}`).join(' ');
const jag = (pts: Pt[], amp = 10) => {   // зубчики шерсти вдоль ломаной
  let d = `M${f2(pts[0])}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const v = sub(b, a), L = len(v) || 1, n: Pt = [-v[1] / L, v[0] / L];
    d += ` L${f2([m[0] + n[0] * amp, m[1] + n[1] * amp])} L${f2(b)}`;
  }
  return d;
};

// «союз» деталей: сначала все контуры толстой линией, потом заливки — внутренних швов нет
const Union: React.FC<{d: string[]; fill: string; mask?: string; children?: React.ReactNode}> = ({d, fill, mask, children}) => (
  <g>
    <g mask={mask ? `url(#${mask})` : undefined}>{d.map((p, i) => <path key={'o' + i} d={p} fill={OUT} stroke={OUT} strokeWidth={SW * 2} strokeLinejoin="round" />)}</g>
    {d.map((p, i) => <path key={'f' + i} d={p} fill={fill} />)}
    {children}
  </g>
);

export type LegState = {paw: Pt; lift: number};
export type SmiloPose = {
  dy: number; head: number; jaw: number; blink: boolean; tail: number; ear?: number;
  pitch?: number;   // наклон тела, градусы (минус — нос вверх)
  legs: {hn: LegState; fn: LegState; hf: LegState; ff: LegState};
};

export const SHOULDER: Pt = [60, -392], HIP: Pt = [-440, -404];
export const SHOULDER_F: Pt = [150, -380], HIP_F: Pt = [-340, -392];
export const REST = {hn: -512, fn: 72, hf: -348, ff: 166};

const HindLeg: React.FC<{hip: Pt; P: Pt; lift: number; fill: string; shade: string; mask?: string}> = ({hip, P, lift, fill, shade, mask}) => {
  const ank: Pt = [P[0] - 44 + lift * 0.35, P[1] - 128 + lift * 0.15];
  const knee = ik(hip, ank, 190, 160, 1);
  const toe: Pt = [P[0] + 6, P[1] - 22];
  const parts = [seg(hip, knee, 236, 112, 30, 40), seg(knee, ank, 104, 64, 6, 18), seg(ank, toe, 62, 56, 0, 4), paw([P[0] + 8, P[1]], 112, 46)];
  return (
    <Union d={parts} fill={fill} mask={mask}>
      {/* тень по задней стороне голени и плюсны */}
      <path d={toes([P[0] + 8, P[1]], 112, 46)} stroke={OUT} strokeWidth={3} strokeLinecap="round" fill="none" />
    </Union>
  );
};
const ForeLeg: React.FC<{sh: Pt; P: Pt; lift: number; fill: string; shade: string; mask?: string}> = ({sh, P, lift, fill, shade, mask}) => {
  const wr: Pt = [P[0] - 6 - lift * 0.3, P[1] - 66];
  const el = ik(sh, wr, 190, 166, -1);
  const toe: Pt = [P[0] + 12, P[1] - 20];
  const parts = [seg(sh, el, 170, 124, 16, 30), seg(el, wr, 122, 80, 22, 8), seg(wr, toe, 80, 70, 2, 0), paw([P[0] + 16, P[1]], 136, 50)];
  return (
    <Union d={parts} fill={fill} mask={mask}>
      <path d={toes([P[0] + 16, P[1]], 136, 50)} stroke={OUT} strokeWidth={3} strokeLinecap="round" fill="none" />
    </Union>
  );
};

// розетки: кольцо из пятен + светлый центр, детерминированно
const ROSETTES: [number, number, number, number][] = (() => {
  let s = 11; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out: [number, number, number, number][] = [];
  const backY = (x: number) => (x > 0 ? -600 - Math.min(x, 120) * 0.4 : -600 + x * 0.16);
  for (let i = 0; i < 140 && out.length < 34; i++) {
    const x = -470 + r() * 560, y = backY(x) + 30 + r() * 150;
    if (out.some(([a, b]) => Math.hypot(a - x, b - y) < 52)) continue;
    out.push([x, y, 15 + r() * 9, r() * 360]);
  }
  return out;
})();
const Rosette: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(1 0.72)`}>
    <circle r={r * 0.62} fill={C.shade} opacity={0.55} />
    <circle r={r} fill="none" stroke={C.spot} strokeWidth={r * 0.42} strokeDasharray={`${r * 1.5} ${r * 0.55}`} strokeLinecap="round" opacity={0.85} />
  </g>
);

const TORSO = 'M330 -560 C326 -606 290 -648 236 -662 C196 -670 152 -666 112 -656 C30 -642 -30 -612 -110 -592 C-210 -570 -330 -552 -430 -534 C-500 -520 -544 -492 -556 -440 C-568 -388 -564 -330 -544 -290 C-500 -252 -424 -300 -352 -320 C-262 -322 -162 -278 -62 -272 C38 -266 118 -282 170 -302 C232 -324 266 -384 292 -446 C304 -476 330 -510 330 -560 Z';
const BELLY = 'M-546 -296 C-500 -276 -424 -324 -352 -344 C-262 -346 -162 -302 -62 -296 C38 -290 118 -306 170 -326 L230 -326 L230 -200 L-546 -200 Z';
const SHADE = 'M-600 -380 C-470 -392 -330 -372 -200 -340 C-90 -316 60 -318 160 -344 C220 -360 270 -400 300 -440 L330 -200 L-600 -200 Z';

export const Smilo: React.FC<{p: SmiloPose; id: string; noHead?: boolean; neck?: (q: {dy: number; pitch: number}) => React.ReactNode}> = ({p, id, noHead, neck}) => {
  const dy = p.dy, pitch = p.pitch ?? 0, cy = -420 + dy;
  const ca = Math.cos((pitch * Math.PI) / 180), sa = Math.sin((pitch * Math.PI) / 180);
  // суставы поворачиваются вместе с телом вокруг середины туловища
  const rot = (q: Pt): Pt => { const x = q[0] + 150, y = q[1] + dy - cy; return [-150 + x * ca - y * sa, cy + x * sa + y * ca]; };
  const sh = rot(SHOULDER), hp = rot(HIP), shF = rot(SHOULDER_F), hpF = rot(HIP_F);
  const PR = `rotate(${pitch} -150 ${cy})`;
  const L = p.legs;
  const pw = (s: LegState): Pt => [s.paw[0], s.paw[1] - s.lift];
  const jawA = p.jaw * 88;   // смилодон раскрывал пасть почти на 90°+
  return (
    <g>
      <defs>
        <clipPath id={`${id}tc`}><path d={TORSO} /></clipPath>
        {/* контур ближних лап прячем там, где лапа лежит на туловище; край туловища оставляем */}
        <mask id={`${id}lm`} maskUnits="userSpaceOnUse" x={-900} y={-900} width={1900} height={1100}>
          <rect x={-900} y={-900} width={1900} height={1100} fill="#fff" />
          <path d={TORSO} transform={`${PR} translate(0 ${dy}) translate(-130 -460) scale(0.955 0.93) translate(130 460)`} fill="#000" />
        </mask>
      </defs>
      {/* дальние лапы */}
      <HindLeg hip={hpF} P={pw(L.hf)} lift={L.hf.lift} fill={C.far} shade={C.farShade} />
      <ForeLeg sh={shF} P={pw(L.ff)} lift={L.ff.lift} fill={C.far} shade={C.farShade} />
      {/* хвост: короткий, толстый, с тёмным кончиком */}
      <g transform={`${PR} translate(0 ${dy}) rotate(${p.tail} -540 -462)`}>
        <Union d={['M-530 -488 C-566 -486 -598 -462 -616 -430 C-626 -410 -620 -392 -604 -394 C-588 -400 -582 -420 -566 -436 C-552 -450 -536 -452 -520 -446 Z']} fill={C.base}>
          <path d="M-612 -418 C-624 -404 -618 -390 -604 -394 C-594 -398 -590 -408 -586 -418 C-594 -426 -606 -426 -612 -418 Z" fill={C.ear} />
          <path d="M-560 -472 C-580 -462 -596 -446 -606 -428" stroke={C.light} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
        </Union>
      </g>
      {/* туловище */}
      <g transform={`${PR} translate(0 ${dy})`}>
        <Union d={[TORSO]} fill={C.base} />
        <g clipPath={`url(#${id}tc)`}>
          <path d={SHADE} fill={C.shade} />
          <path d={BELLY} fill={C.light} />
          {/* светлая полоса горла и груди */}
          <path d="M336 -540 C326 -466 284 -380 212 -322 C186 -306 156 -300 140 -300 C196 -346 244 -414 276 -494 C290 -526 312 -548 336 -540 Z" fill={C.light} />
          {/* зубчики шерсти на груди */}
          <path d={jag([[262, -420], [244, -392], [224, -366], [200, -342]], -10)} stroke={OUT} strokeWidth={3} fill="none" strokeLinejoin="round" opacity={0.7} />
          {/* тень холки — тёмная полоса вдоль хребта */}
          <path d="M300 -628 C252 -660 178 -668 112 -656 C30 -642 -30 -612 -110 -592 C-210 -570 -330 -552 -430 -534 L-430 -520 C-330 -536 -210 -552 -110 -574 C-30 -594 30 -622 112 -638 C178 -648 252 -642 300 -612 Z" fill={C.shade} opacity={0.55} />
          {ROSETTES.map(([x, y, r, a], i) => <Rosette key={i} x={x} y={y} r={r} a={a} />)}
          {/* зубчики шерсти по брюху */}
          <path d={jag([[-330, -318], [-280, -308], [-230, -298], [-180, -290]], 11)} stroke={OUT} strokeWidth={3} fill="none" strokeLinejoin="round" opacity={0.75} />
          <path d={jag([[-40, -272], [10, -272], [60, -276], [110, -284]], 11)} stroke={OUT} strokeWidth={3} fill="none" strokeLinejoin="round" opacity={0.75} />
          {/* складки: бок и паховая */}
          <path d="M-250 -520 C-200 -470 -170 -420 -175 -360" stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.45} />
          <path d="M-60 -560 C-30 -520 -20 -470 -30 -420" stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.35} />
        </g>
      </g>
      {/* ближние лапы */}
      <HindLeg hip={hp} P={pw(L.hn)} lift={L.hn.lift} fill={C.base} shade={C.shade} mask={`${id}lm`} />
      <ForeLeg sh={sh} P={pw(L.fn)} lift={L.fn.lift} fill={C.base} shade={C.shade} mask={`${id}lm`} />
      {/* лопатка и бедро — линии мышц поверх, двигаются с суставом */}
      <path d={`M${sh[0] + 30} ${sh[1] - 250} C${sh[0] + 92} ${sh[1] - 180} ${sh[0] + 96} ${sh[1] - 90} ${sh[0] + 64} ${sh[1] + 10}`} stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d={`M${hp[0] + 150} ${hp[1] - 110} C${hp[0] + 120} ${hp[1] - 40} ${hp[0] + 110} ${hp[1] + 40} ${hp[0] + 70} ${hp[1] + 110}`} stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* голова */}
      {!noHead && <g transform={PR}><Head p={p} jawA={jawA} /></g>}
      {neck && <g transform={PR}>{neck({dy, pitch})}</g>}
    </g>
  );
};

// точка нижней челюсти после открытия пасти
const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180, x = q[0] - 372, y = q[1] + 458;
  return [372 + x * Math.cos(r) - y * Math.sin(r), -458 + x * Math.sin(r) + y * Math.cos(r)];
};

const Head: React.FC<{p: SmiloPose; jawA: number}> = ({p, jawA}) => (
  <g transform={`translate(-25 ${40 + p.dy}) rotate(${p.head} 300 -540)`}>
    {/* шея: заливка без контура со стороны тела */}
    <path d="M232 -650 C280 -670 330 -660 360 -630 L372 -470 C350 -440 310 -400 268 -360 L200 -420 Z" fill={C.base} />
    {/* светлый «воротник» щёк и горла */}
    <path d="M334 -556 C344 -520 352 -490 372 -462 C356 -446 334 -432 312 -424 C300 -436 300 -470 310 -500 C316 -520 324 -540 334 -556 Z" fill={C.light} />
    {/* дальняя сабля */}
    <path d="M484 -470 C486 -432 472 -398 440 -372 C452 -398 458 -432 458 -470 Z" fill={C.ivoryS} stroke={OUT} strokeWidth={SW * 0.8} strokeLinejoin="round" />
    {/* нижняя челюсть */}
    {/* пасть изнутри: клин между верхней и нижней челюстью + язык */}
    {jawA > 2 && (() => {
      const lo = jawPt([466, -460], jawA), mid = jawPt([420, -452], jawA);
      return (
        <g>
          <path d={`M360 -470 L478 -470 L${f2(lo)} Z`} fill={C.mouth} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M372 -462 Q${f2([(mid[0] + 430) / 2 + 10, (mid[1] - 466) / 2 + 6])} ${f2([mid[0] + 20, mid[1] - 8])}`} stroke="#b85a55" strokeWidth={16} fill="none" strokeLinecap="round" />
        </g>
      );
    })()}
    <g transform={`rotate(${jawA} 372 -458)`}>
      <path d="M462 -462 C460 -448 448 -440 428 -440 C402 -440 382 -446 366 -458 Z" fill={C.base} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      {jawA > 2 && <path d="M450 -462 L456 -482 L462 -462 Z M432 -461 L436 -472 L440 -461 Z" fill={C.ivory} stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />}
      <path d="M462 -462 C450 -458 420 -456 380 -458" stroke={C.mouth} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
    {/* череп */}
    <path d="M318 -604 C330 -640 372 -654 406 -650 C440 -644 470 -622 490 -594 C504 -572 512 -548 516 -522 C520 -508 516 -494 504 -488 C498 -480 494 -472 482 -468 C468 -462 446 -462 420 -462 C396 -462 376 -462 360 -468 C340 -476 326 -500 320 -530 C316 -556 314 -582 318 -604 Z" fill={C.base} />
    {/* светлая морда, губа, бровь */}
    <path d="M440 -560 C470 -566 496 -552 508 -530 C514 -514 512 -498 502 -490 C496 -480 488 -472 476 -468 C452 -464 428 -466 410 -470 C424 -486 432 -520 440 -560 Z" fill={C.light} />
    <path d="M360 -468 C376 -462 396 -462 420 -462 C412 -480 392 -494 370 -496 C356 -494 352 -482 360 -468 Z" fill={C.light} />
    <path d="M404 -604 C424 -598 446 -594 470 -594" stroke={C.shade} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
    {/* полосы на лбу и щеке */}
    <path d="M372 -630 q8 18 2 34 M392 -636 q6 16 2 30 M346 -560 q20 6 32 20 M350 -540 q18 4 28 16" stroke={C.spot} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
    {/* контур черепа без затылка */}
    <path d="M330 -632 C352 -650 380 -654 406 -650 C440 -644 470 -622 490 -594 C504 -572 512 -548 516 -522 C520 -508 516 -494 504 -488 C498 -480 494 -472 482 -468 C468 -462 446 -462 420 -462 C396 -462 376 -462 360 -468" fill="none" stroke={OUT} strokeWidth={SW} strokeLinecap="round" strokeLinejoin="round" />
    {/* зубчики щеки */}
    {/* ухо */}
    <g transform={`rotate(${p.ear ?? 0} 360 -640)`}>
      <path d="M340 -632 C330 -672 360 -690 388 -660 C392 -650 390 -642 384 -636 Z" fill={C.base} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M350 -638 C346 -664 362 -674 378 -656 Z" fill={C.ear} />
    </g>
    {/* нос */}
    <path d="M500 -536 C514 -540 524 -528 521 -514 C519 -506 512 -502 506 -504 C496 -510 492 -526 500 -536 Z" fill={C.nose} />
    <path d="M506 -504 C505 -496 500 -490 494 -488" stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />
    {[[470, -500], [482, -494], [468, -488], [480, -482]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill={OUT} />)}
    <path d="M488 -484 C470 -480 452 -476 436 -478" stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
    {/* глаз */}
    {p.blink ? (
      <path d="M432 -580 Q450 -570 470 -578" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
    ) : (
      <g>
        <path d="M432 -580 Q452 -596 472 -580 Q452 -568 432 -580 Z" fill={C.eye} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={455} cy={-581} rx={4} ry={7} fill="#1c0f08" />
        <circle cx={458} cy={-585} r={2} fill="#fff6e0" />
      </g>
    )}
    <path d="M426 -592 Q450 -606 476 -590" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M470 -580 C480 -570 486 -556 488 -540" stroke={C.lightS} strokeWidth={4} fill="none" strokeLinecap="round" />
    {/* ближняя сабля: выпуклый передний край, загнута назад */}
    <path d="M472 -470 C476 -430 462 -396 428 -366 C442 -394 448 -430 446 -470 Z" fill={C.ivory} stroke={OUT} strokeWidth={SW * 0.8} strokeLinejoin="round" />
    <path d="M466 -460 C466 -430 458 -404 440 -382" stroke={C.ivoryS} strokeWidth={4} fill="none" strokeLinecap="round" />
    {/* губа поверх основания сабли */}
    <path d="M496 -484 C490 -470 478 -464 462 -464 L440 -466 L446 -478 Z" fill={C.light} />
    <path d="M496 -484 C490 -470 478 -464 462 -464 L440 -466" stroke={OUT} strokeWidth={SW} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const standLegs = (): SmiloPose['legs'] => ({
  hn: {paw: [REST.hn, 0], lift: 0}, fn: {paw: [REST.fn, 0], lift: 0},
  hf: {paw: [REST.hf, 0], lift: 0}, ff: {paw: [REST.ff, 0], lift: 0},
});

// шаг: τ — время ходьбы (с), T — цикл, S — длина шага. Стопа стоит в мире, пока не придёт её очередь.
export const walkGait = (tau: number, T = 1.4, S = 300) => {
  const v = S / T, Te = T * 0.5;
  const bodyX = (u: number) => (u <= 0 ? 0 : v * (u - Te * (1 - Math.exp(-u / Te))));
  const bx = bodyX(tau);
  const PH: Record<keyof typeof REST, number> = {hn: 0, fn: 0.25, hf: 0.5, ff: 0.75};
  const legs = {} as SmiloPose['legs'];
  (Object.keys(REST) as (keyof typeof REST)[]).forEach((k) => {
    const rest = REST[k], ds = 0.38 * T;
    const land = (n: number) => bodyX((n + PH[k]) * T + ds) + rest + 0.26 * S;
    const n = Math.floor(tau / T - PH[k]);
    let x = rest, lift = 0;
    if (n >= 0) {
      const ts = (n + PH[k]) * T;
      const from = n === 0 ? rest : land(n - 1);
      if (tau < ts + ds) {
        const u = (tau - ts) / ds, e = u * u * (3 - 2 * u);
        x = from + (land(n) - from) * e;
        lift = Math.sin(Math.PI * Math.min(1, u * 1.15)) * (k[0] === 'h' ? 40 : 52);
      } else x = land(n);
    }
    legs[k] = {paw: [x - bx, 0], lift};
  });
  const w = Math.min(1, tau / Te);
  const dy = w * (4 * Math.cos((tau / T) * Math.PI * 4) - 4);
  return {bx, dy, legs};
};
