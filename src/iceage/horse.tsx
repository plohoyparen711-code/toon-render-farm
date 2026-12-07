// Дикая лошадь ледникового периода (Equus, тип лошади Пржевальского), кодом (12-04). Пропорции сняты с эталона P13:
// коренастое тело, крупная голова, светлая морда и брюхо, тёмная стоячая грива (гладкой формой, без «пилы»),
// длинный тёмный хвост, тёмные копыта. Шаг — обычный четырёхтактный.
import React from 'react';
import {Species, QuadPose, Union, Pt, OUTLINE} from './quad';

const K = {base: '#c49a6c', far: '#8d6a4c', shade: '#ab8259', light: '#dfc39c', mane: '#5e4636', maneL: '#7a5d48', nose: '#5a4438', eye: '#3a2618'};

const smooth = (pts: Pt[], closed = true) => {
  const n = pts.length, P = (i: number) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return closed ? d + 'Z' : d;
};

// туловище с шеей до затылка (обход по часовой на экране)
const T_PTS: Pt[] = [[-356, -493], [-300, -522], [-240, -530], [-170, -520], [-110, -512], [-50, -509], [10, -520], [60, -540], [110, -560], [170, -580], [220, -594], [272, -600],
  [302, -560], [300, -490], [268, -455], [222, -412], [190, -372], [166, -332], [150, -300], [116, -280], [44, -268], [-76, -256], [-150, -262], [-212, -288], [-262, -318],
  [-320, -326], [-358, -350], [-374, -405], [-370, -458]];
const TORSO = smooth(T_PTS);

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    {/* светлое брюхо и тень снизу */}
    <path d="M-300 -340 C-200 -352 -80 -372 20 -394 C52 -400 74 -394 74 -376 C70 -336 40 -300 -20 -292 C-120 -288 -220 -292 -300 -300 Z" fill={K.light} />
    <path d="M-380 -300 C-280 -280 -120 -275 20 -285 C80 -290 130 -300 170 -320 L170 -240 L-380 -240 Z" fill={K.shade} opacity={0.75} />
    {/* затенение крупа и шеи */}
    <path d="M-370 -470 C-340 -420 -330 -360 -340 -320 L-390 -320 L-390 -470 Z" fill={K.shade} opacity={0.6} />
    <path d="M230 -590 C250 -540 250 -490 280 -460 L320 -470 L320 -600 Z" fill={K.shade} opacity={0.5} />
    {/* линии мышц */}
    <path d="M-200 -500 C-196 -470 -205 -440 -220 -415" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M130 -460 C150 -430 160 -400 170 -370" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.4} />
    <path d="M200 -470 C220 -500 240 -530 250 -560" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.35} />
    <path d="M60 -500 C110 -520 160 -540 200 -555" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.3} />
  </g>
);

// стоячая грива: гладкий гребень с мягкими волнами по верху
const MANE_TOP: Pt[] = [[50, -548], [80, -572], [110, -590], [140, -600], [170, -616], [200, -622], [230, -634], [258, -638], [286, -640]];
const MANE: Pt[] = [...MANE_TOP, [300, -612], [276, -600], [222, -592], [170, -578], [112, -558], [64, -540]];
const OverLegs: React.FC<{p: QuadPose}> = () => (
  <g>
    <Union d={[smooth(MANE)]} fill={K.mane}>
      {[[96, -566], [130, -582], [164, -596], [198, -606], [232, -616], [262, -622]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y + 14} q4 -14 10 -24`} stroke={K.maneL} strokeWidth={5} fill="none" strokeLinecap="round" />
      ))}
    </Union>
  </g>
);

const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail} -352 -488)`}>
    <Union d={[smooth([[-346, -502], [-382, -484], [-406, -430], [-420, -350], [-428, -270], [-416, -200], [-398, -214], [-388, -270], [-376, -340], [-362, -420], [-344, -470]])]} fill={K.mane}>
      <path d="M-384 -440 C-396 -380 -402 -320 -404 -250 M-366 -430 C-374 -380 -380 -330 -384 -280" stroke={K.maneL} strokeWidth={5} fill="none" strokeLinecap="round" />
    </Union>
  </g>
);

const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 10;
  return (
    <g transform={`rotate(${p.head} 280 -520)`}>
      {/* дальнее ухо */}
      <Union d={['M318 -596 C322 -616 330 -630 338 -634 C342 -620 340 -602 334 -590 Z']} fill={K.far} />
      {/* нижняя челюсть */}
      <g transform={`rotate(${ja} 370 -400)`}>
        <Union d={['M360 -404 C380 -392 404 -380 424 -382 C420 -372 400 -366 380 -370 C366 -374 358 -388 360 -404 Z']} fill={K.light} />
      </g>
      <Union d={[smooth([[262, -598], [300, -606], [334, -584], [370, -544], [398, -504], [422, -468], [438, -438], [442, -408], [432, -386], [406, -380], [380, -390], [358, -404], [330, -436], [296, -452], [268, -464], [254, -504], [250, -560]])]} fill={K.base}>
        {/* щека и светлая морда */}
        <path d="M266 -470 C286 -486 318 -484 336 -462 C344 -448 336 -440 318 -440 C298 -444 278 -454 266 -470 Z" fill={K.shade} opacity={0.6} />
        <path d="M392 -476 C408 -478 432 -466 450 -440 L450 -370 L364 -370 C362 -392 370 -420 378 -446 C382 -462 386 -472 392 -476 Z" fill={K.light} />
        <path d="M404 -418 C420 -428 444 -424 452 -404 L452 -370 L400 -372 C396 -390 396 -406 404 -418 Z" fill={K.nose} />
      </Union>
      {/* ноздря и рот */}
      <path d="M432 -414 q8 2 8 12" stroke="#2b1d16" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M436 -388 C424 -384 412 -384 402 -388" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* глаз */}
      {p.blink ? <path d="M336 -526 q12 5 24 0" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" /> : (
        <g>
          <path d="M336 -526 Q348 -536 362 -526 Q348 -518 336 -526 Z" fill={K.eye} stroke={OUTLINE} strokeWidth={3} />
          <circle cx={351} cy={-527} r={1.8} fill="#f3e7d4" />
          <path d="M334 -528 Q348 -540 364 -528" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
      )}
      <path d="M330 -540 q18 -8 36 0" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5} />
      {/* чёлка */}
      <Union d={[smooth([[282, -616], [300, -628], [318, -616], [322, -596], [306, -590], [290, -598]])]} fill={K.mane} />
      {/* ближнее ухо */}
      <g transform={`rotate(${p.ear ?? 0} 300 -596)`}>
        <Union d={['M292 -594 C292 -614 300 -632 312 -640 C318 -624 316 -604 310 -590 Z']} fill={K.base}>
          <path d="M298 -598 C298 -612 304 -624 310 -630 C312 -618 311 -606 307 -596 Z" fill={K.shade} />
        </Union>
      </g>
    </g>
  );
};

export const HORSE: Species = {
  id: 'horse', torso: TORSO, center: [-20, -420],
  colors: {base: K.base, far: K.far},
  sh: [100, -380], shF: [110, -360], hp: [-300, -400], hpF: [-240, -390],
  rest: {hn: -360, fn: 88, hf: -270, ff: 28},
  fore: {l1: 128, l2: 116, w: [100, 64, 52, 40, 36, 32], bulge: [6, 12, 6, 4], off: [-6, -150], foot: 'hoof', fw: 64, fh: 34, footColor: '#3a2c22'},
  hind: {l1: 152, l2: 140, w: [176, 82, 62, 40, 36, 32], bulge: [24, 30, 4, 10], off: [-10, -140], foot: 'hoof', fw: 64, fh: 34, footColor: '#3a2c22'},
  body: Body, overLegs: OverLegs, tail: Tail, head: Head,
  gait: {T: 1.2, S: 260, liftH: 34, liftF: 40},
};
