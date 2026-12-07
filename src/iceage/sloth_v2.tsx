// Гигантский наземный ленивец (Paramylodon harlani, частый в Ранчо-Ла-Брея), кодом. v2 (12-04): переснят по сетке
// с эталона P10. Исходная поза рига (наклон 0) — как на эталоне: стоит на задних лапах, опираясь на хвост, лапы с
// когтями подняты. Ходьба на четырёх — тот же зверь, наклонённый вперёд (pitch ≈ +50), голова и хвост доворачиваются.
// Тело — массивная «груша» с тяжёлым задом, маленькая голова с вытянутой серой мордой и тёмным пятном у глаза,
// лохматая шерсть со светлыми прядями, толстый хвост, огромные серповидные когти на передних лапах.
import React from 'react';
import {Species, QuadPose, Union, fur, Pt, OUTLINE, f2, quadGait} from './quad';

const S = {base: '#957252', far: '#6e533d', shade: '#7c5d43', hi: '#b88f65', face: '#8f6e50', snout: '#8c7d70', nose: '#5e5049',
  mask: '#6a4f3a', claw: '#9d9286', light: '#a8825d'};

// силуэт по эталону, обход по часовой на экране (мех наружу — положительная амплитуда)
const T_PTS: Pt[] = [[105, -527], [69, -473], [45, -420], [20, -350], [5, -290], [-15, -235], [-50, -190], [-110, -150], [-200, -118], [-280, -112],
  [-340, -176], [-362, -240], [-331, -300], [-290, -366], [-205, -455], [-111, -522], [-12, -572]];
const TORSO = 'M-12 -572 C20 -590 60 -585 105 -527 ' + fur(T_PTS, 34, 8, false, 17).replace('M', 'L') + ' Z';

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    {/* тень спереди и снизу (брюхо, грудь) */}
    <path d="M10 -470 C-30 -380 -60 -280 -90 -200 C-140 -150 -220 -130 -300 -130 L-300 -60 L120 -60 L120 -470 Z" fill={S.shade} opacity={0.85} />
    {/* светлые пряди вдоль спины */}
    <path d="M-60 -560 C-150 -520 -230 -460 -300 -370 M-40 -520 C-120 -480 -190 -420 -250 -330 M10 -500 C-60 -440 -110 -380 -150 -300" stroke={S.hi} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.75} />
    {/* шерсть: зубчатые штрихи */}
    <path d="M-170 -330 l-14 30 l16 -8 l-10 34 M-230 -260 l-12 30 l16 -8 l-8 32 M-90 -380 l-12 28 l14 -8 l-8 30 M-60 -270 l-10 28 l14 -8 l-6 30" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinejoin="round" opacity={0.5} />
    <path d="M-170 -400 C-130 -400 -100 -380 -86 -350" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

// хвост: толстый, к концу сужается; обход против часовой → отрицательная амплитуда
const TAIL_PTS: Pt[] = [[-322, -232], [-372, -200], [-432, -150], [-500, -96], [-577, -43], [-500, -30], [-393, -25], [-306, -46], [-272, -112]];
const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail} -310 -170)`}>
    <Union d={[fur(TAIL_PTS, 40, -5, true, 9)]} fill={S.base}>
      <path d="M-330 -60 C-400 -50 -470 -50 -540 -46" stroke={S.shade} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M-340 -180 C-400 -140 -460 -100 -530 -60" stroke={S.hi} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
    </Union>
  </g>
);

const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180, x = q[0] - 112, y = q[1] + 586;
  return [112 + x * Math.cos(r) - y * Math.sin(r), -586 + x * Math.sin(r) + y * Math.cos(r)];
};
const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 24;
  return (
    <g transform={`rotate(${p.head} 40 -580)`}>
      {ja > 2 && <path d={`M112 -586 L152 -594 L${f2(jawPt([148, -584], ja))} Z`} fill="#5b2a20" stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />}
      <g transform={`rotate(${ja} 112 -586)`}>
        <Union d={['M108 -586 L152 -594 C148 -580 136 -572 122 -572 C112 -574 108 -580 108 -586 Z']} fill={S.face} />
      </g>
      <Union d={['M10 -592 C26 -620 70 -640 110 -638 C134 -637 150 -634 158 -626 C166 -618 168 -606 160 -598 C152 -592 142 -590 130 -584 C118 -572 100 -560 76 -556 C46 -556 18 -566 10 -592 Z']} fill={S.face}>
        <path d="M128 -636 C146 -634 160 -626 165 -614 C166 -604 160 -596 150 -594 C138 -592 130 -600 126 -612 C124 -622 124 -630 128 -636 Z" fill={S.snout} />
        <path d="M70 -620 C84 -626 102 -620 108 -608 C104 -598 88 -596 76 -602 C68 -608 66 -614 70 -620 Z" fill={S.mask} opacity={0.8} />
        <path d="M30 -616 C60 -634 100 -640 130 -636" stroke={S.hi} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
      </Union>
      <ellipse cx={155} cy={-621} rx={9} ry={7} fill={S.nose} transform="rotate(-20 155 -621)" />
      <path d="M150 -596 C140 -594 128 -590 116 -586" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {p.blink ? <path d="M84 -610 q7 3 14 0" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        : <g><circle cx={90} cy={-610} r={4.6} fill="#2a1a10" /><circle cx={91.5} cy={-611.5} r={1.4} fill="#f3e7d4" /></g>}
      <g transform={`rotate(${p.ear ?? 0} 28 -592)`}>
        <Union d={['M14 -588 C10 -606 32 -614 42 -598 C40 -586 28 -582 14 -588 Z']} fill={S.face}>
          <path d="M20 -592 C20 -602 32 -606 36 -598" stroke={OUTLINE} strokeWidth={2.5} fill="none" />
        </Union>
      </g>
    </g>
  );
};

export const SLOTH: Species = {
  id: 'sloth', torso: TORSO, center: [-150, -330],
  colors: {base: S.base, far: S.far},
  sh: [-30, -433], shF: [20, -445], hp: [-230, -290], hpF: [-150, -280],
  rest: {hn: -250, fn: 40, hf: -180, ff: 92},
  fore: {l1: 150, l2: 140, w: [140, 104, 98, 78, 76, 70], bulge: [12, 20, 10, 6], off: [-6, -70], foot: 'claw', fw: 96, fh: 46, footColor: S.claw, clawK: 1.6},
  hind: {l1: 160, l2: 135, w: [250, 140, 120, 92, 90, 84], bulge: [34, 40, 8, 14], off: [-30, -74], foot: 'claw', fw: 130, fh: 52, footColor: S.claw, clawK: 1.05},
  body: Body, tail: Tail, head: Head,
  gait: {T: 1.7, S: 200, liftH: 30, liftF: 36},
};

const lerpN = (a: number, b: number, e: number) => a + (b - a) * e;
const lerpP = (a: Pt, b: Pt, e: number): Pt => [lerpN(a[0], b[0], e), lerpN(a[1], b[1], e)];

// стойка как на эталоне
export const slothUp = (extra: Partial<QuadPose> = {}): QuadPose => ({
  dy: 0, pitch: 0, head: 0, jaw: 0, tail: 0, blink: false,
  legs: {hn: {paw: [-161, 0], lift: 0}, hf: {paw: [-50, 0], lift: 0}, fn: {paw: [226, -432], lift: 0}, ff: {paw: [214, -508], lift: 0}},
  ...extra,
});

// ходьба на четырёх (tau — время шага; tau = 0 — стоит на четырёх)
export const SLOTH_WALK = {pitch: 50, dy: 22, head: -32, tail: -66};
export const slothWalk = (tau: number) => {
  const g = quadGait(SLOTH, tau);
  const cyc = (tau / g.T) * Math.PI * 2, on = tau > 0 ? 1 : 0;
  const p: QuadPose = {dy: g.dy + SLOTH_WALK.dy, pitch: SLOTH_WALK.pitch + on * Math.sin(cyc * 2) * 1.2, head: SLOTH_WALK.head + on * Math.sin(cyc * 2) * 2,
    jaw: 0, tail: SLOTH_WALK.tail + on * Math.sin(cyc) * 2, blink: false, legs: g.legs};
  return {p, bx: g.bx};
};

// переход «на четырёх» → «на дыбы», k = 0..1
export const slothRear = (k: number, w: QuadPose): QuadPose => {
  const e = k * k * (3 - 2 * k), u = slothUp();
  const L = (key: 'hn' | 'hf' | 'fn' | 'ff') => ({paw: lerpP(w.legs[key].paw, u.legs[key].paw, e), lift: w.legs[key].lift * (1 - e)});
  return {...w, pitch: lerpN(w.pitch ?? 0, 0, e), dy: lerpN(w.dy, 0, e), head: lerpN(w.head, 0, e), tail: lerpN(w.tail, 0, e),
    legs: {hn: L('hn'), hf: L('hf'), fn: L('fn'), ff: L('ff')}};
};
