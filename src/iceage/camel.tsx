// Верблюд Camelops (вымерший американский верблюд), кодом (12-04). Пропорции сняты с эталона P12 по сетке:
// один горб, длинная изогнутая шея, маленькая голова с тяжёлыми веками, длинные тонкие ноги с широкими
// мозолистыми стопами, тонкий хвост с кисточкой. Шерсть клочьями на горбе, шее и груди. Шаг — иноходь.
import React from 'react';
import {Species, QuadPose, Union, Pt, OUTLINE} from './quad';

const K = {base: '#d9a15f', far: '#ad7c46', shade: '#c08a4e', light: '#ecc488', fur: '#c88f4f', furS: '#a87440', nose: '#5a3f2c', eye: '#3a2618', hoof: '#6b5040'};

const smooth = (pts: Pt[], closed = true) => {
  const n = pts.length, P = (i: number) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return closed ? d + 'Z' : d;
};

// туловище с шеей (обход по часовой на экране)
const T_PTS: Pt[] = [[-300, -465], [-232, -538], [-160, -598], [-84, -628], [-14, -604], [40, -572], [100, -538], [150, -508], [190, -482], [216, -494], [234, -530], [250, -582], [266, -606],
  [312, -540], [318, -470], [302, -412], [262, -372], [200, -352], [146, -348], [108, -340], [40, -330], [-30, -334], [-110, -356], [-190, -378], [-250, -386], [-318, -372], [-334, -410], [-326, -446]];
const TORSO = smooth(T_PTS);

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    <path d="M-360 -400 C-250 -380 -120 -350 0 -346 C80 -344 160 -352 330 -380 L330 -300 L-360 -300 Z" fill={K.shade} />
    <path d="M-200 -560 C-140 -610 -60 -620 10 -590 C-40 -580 -110 -570 -180 -540 Z" fill={K.light} opacity={0.8} />
    <path d="M-250 -470 C-230 -420 -228 -380 -240 -360" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M110 -500 C130 -450 130 -400 116 -350" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M150 -430 C190 -440 230 -470 250 -520" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.4} />
  </g>
);

// клочья шерсти: гладкая форма + редкие пряди, лежащие вдоль края (без «пилы»)
const tufts = (pts: Pt[], only: number[], len = 22, seed = 3) => {
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return only.map((i) => {
    const a = pts[i], b = pts[(i + 1) % pts.length], v = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(v[0], v[1]) || 1;
    const t: Pt = [v[0] / L, v[1] / L], n: Pt = [t[1], -t[0]];
    const u = 0.3 + r() * 0.4, m: Pt = [a[0] + v[0] * u, a[1] + v[1] * u], l = len * (0.7 + r() * 0.6), w = 7 + r() * 4;
    const tip: Pt = [m[0] + n[0] * l * 0.7 - t[0] * Math.abs(l) * 0.9, m[1] + n[1] * l * 0.7 - t[1] * Math.abs(l) * 0.9];
    const c: Pt = [m[0] + n[0] * l * 0.45, m[1] + n[1] * l * 0.45];
    return `M${m[0] - t[0] * w} ${m[1] - t[1] * w} Q${c[0] - t[0] * w * 0.6} ${c[1] - t[1] * w * 0.6} ${tip[0]} ${tip[1]} Q${c[0] + t[0] * w * 0.3} ${c[1] + t[1] * w * 0.3} ${m[0] + t[0] * w} ${m[1] + t[1] * w} Z`;
  });
};
const HUMP: Pt[] = [[-236, -536], [-196, -572], [-160, -598], [-122, -616], [-84, -628], [-48, -618], [-14, -604], [16, -586], [-40, -586], [-110, -590], [-180, -556]];
const NECK: Pt[] = [[266, -600], [300, -560], [318, -500], [312, -440], [290, -400], [250, -372], [262, -420], [276, -480], [270, -540]];
const OverLegs: React.FC<{p: QuadPose}> = () => (
  <g>
    <Union d={[smooth(HUMP), ...tufts(HUMP, [0, 1, 2, 3, 4, 5, 6], 20, 3)]} fill={K.fur}>
      <path d="M-170 -584 C-120 -606 -60 -610 -10 -596" stroke={K.light} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
    </Union>
    <Union d={[smooth(NECK), ...tufts(NECK, [1, 2, 3, 4], 18, 5)]} fill={K.fur}>
      <path d="M296 -540 q-10 30 -6 60 M300 -470 q-10 26 -14 50" stroke={K.furS} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
    </Union>
    <path d="M100 -346 l-6 18 M140 -350 l-4 20 M180 -354 l-6 18 M220 -362 l-8 18" stroke={K.furS} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
  </g>
);
const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail} -320 -430)`}>
    <path d="M-320 -432 C-334 -400 -338 -350 -336 -300" stroke={OUTLINE} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-320 -432 C-334 -400 -338 -350 -336 -300" stroke={K.base} strokeWidth={13} fill="none" strokeLinecap="round" />
    <Union d={[smooth([[-330, -332], [-322, -296], [-326, -262], [-340, -246], [-354, -270], [-350, -314]])]} fill={K.furS} />
  </g>
);

const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 16;
  return (
    <g transform={`rotate(${p.head} 270 -560)`}>
      <g transform={`rotate(${ja} 372 -548)`}>
        <Union d={['M352 -552 C372 -556 396 -556 414 -556 C412 -544 398 -536 380 -534 C364 -534 354 -540 352 -552 Z']} fill={K.base} />
      </g>
      <Union d={[smooth([[256, -604], [290, -628], [348, -626], [398, -606], [424, -588], [430, -568], [416, -556], [392, -552], [360, -544], [322, -532], [290, -540], [262, -566]])]} fill={K.base}>
        <path d="M398 -606 C416 -596 428 -580 428 -566 L414 -556 C404 -566 398 -584 398 -606 Z" fill={K.light} opacity={0.8} />
        <path d="M300 -540 C330 -548 360 -552 392 -556" stroke={K.shade} strokeWidth={10} fill="none" strokeLinecap="round" />
      </Union>
      {/* ноздря и рот */}
      <path d="M408 -598 q8 -4 14 2" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M426 -568 C414 -562 400 -560 388 -562" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* глаз с тяжёлым веком */}
      {p.blink ? <path d="M332 -602 q12 5 24 0" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" /> : (
        <g>
          <path d="M332 -602 Q344 -612 358 -602 Q344 -594 332 -602 Z" fill={K.eye} stroke={OUTLINE} strokeWidth={3} />
          <circle cx={347} cy={-603} r={1.8} fill="#f3e7d4" />
          <path d="M330 -604 Q344 -616 360 -604" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}
      <path d="M326 -614 q18 -8 38 0" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* ухо */}
      <g transform={`rotate(${p.ear ?? 0} 270 -612)`}>
        <Union d={['M262 -612 C258 -630 264 -646 274 -648 C284 -640 286 -624 282 -610 Z']} fill={K.base}>
          <path d="M268 -616 C266 -628 270 -638 274 -640 C278 -632 279 -622 277 -614 Z" fill={K.furS} />
        </Union>
      </g>
    </g>
  );
};

export const CAMEL: Species = {
  id: 'camel', torso: TORSO, center: [-20, -470],
  colors: {base: K.base, far: K.far},
  sh: [50, -420], shF: [100, -410], hp: [-250, -430], hpF: [-190, -420],
  rest: {hn: -282, fn: 18, hf: -176, ff: 82},
  fore: {l1: 126, l2: 124, w: [110, 70, 60, 42, 40, 36], bulge: [8, 14, 6, 4], off: [-4, -176], foot: 'paw', fw: 92, fh: 30},
  hind: {l1: 140, l2: 116, w: [160, 78, 60, 40, 40, 36], bulge: [20, 24, 4, 10], off: [-46, -188], foot: 'paw', fw: 92, fh: 30},
  body: Body, overLegs: OverLegs, tail: Tail, head: Head,
  gait: {T: 1.5, S: 300, liftH: 50, liftF: 56, pace: true},
};
