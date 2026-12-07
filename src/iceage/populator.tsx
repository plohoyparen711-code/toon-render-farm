// Smilodon populator — южноамериканский гигантский саблезуб, кодом (12-04). Пропорции сняты с эталона P5 по сетке:
// крупнее и массивнее fatalis, высокая холка и покатая спина, тёмно-рыжий окрас, светлые горло и брюхо,
// бледные пятна на бёдрах, очень длинные сабли, короткий толстый хвост, мощные передние лапы.
import React from 'react';
import {Species, QuadPose, Union, Pt, OUTLINE, f2} from './quad';

const C = {base: '#a5642f', far: '#7a4520', shade: '#8c5025', light: '#efc58e', lightS: '#d9a86c', spot: '#7d4720', nose: '#3c2218',
  eye: '#c98a2a', ivory: '#f4ead0', ivoryS: '#d8c79d', ear: '#6e3d1c', mouth: '#5b2a20'};

const smooth = (pts: Pt[], closed = true) => {
  const n = pts.length, P = (i: number) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return closed ? d + 'Z' : d;
};

// туловище с шеей (по часовой на экране)
const T_PTS: Pt[] = [[-493, -443], [-440, -490], [-397, -517], [-330, -545], [-259, -565], [-170, -580], [-78, -592], [50, -608], [135, -628], [242, -624], [310, -610], [352, -578],
  [364, -520], [344, -450], [302, -380], [250, -326], [196, -290], [120, -264], [50, -256], [-50, -252], [-131, -252], [-210, -268], [-262, -292], [-312, -300], [-380, -284],
  [-452, -282], [-510, -322], [-532, -384]];
const TORSO = smooth(T_PTS);

const SPOTS: [number, number, number][] = [[-470, -400, 16], [-430, -440, 12], [-420, -360, 14], [-380, -410, 11], [-470, -330, 12], [-340, -470, 10], [-300, -420, 9], [-260, -500, 9]];

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    {/* тень снизу, светлое брюхо */}
    <path d="M-560 -360 C-440 -350 -300 -330 -160 -318 C-40 -310 80 -316 200 -340 L380 -380 L380 -200 L-560 -200 Z" fill={C.shade} />
    <path d="M-300 -306 C-250 -330 -200 -336 -130 -330 C-40 -322 20 -318 60 -310 C100 -302 110 -290 90 -276 C70 -264 40 -258 -20 -254 C-110 -252 -200 -262 -300 -306 Z" fill={C.light} />
    {/* светлая полоса горла и груди */}
    <path d="M362 -540 C356 -470 330 -400 276 -340 C246 -310 214 -294 190 -290 C244 -340 286 -410 310 -480 C322 -512 340 -540 362 -540 Z" fill={C.light} />
    {/* тень холки */}
    <path d="M330 -600 C280 -632 190 -636 120 -620 C40 -604 -60 -590 -200 -572 C-300 -556 -380 -528 -440 -490 L-430 -476 C-370 -510 -290 -538 -190 -554 C-60 -572 40 -586 120 -600 C190 -614 270 -612 320 -584 Z" fill={C.shade} opacity={0.55} />
    {/* бледные пятна на бёдрах */}
    {SPOTS.map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill={C.spot} opacity={0.45} />)}
    {/* складки */}
    <path d="M-250 -540 C-210 -480 -190 -420 -196 -350" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M-30 -580 C0 -530 10 -470 -6 -400" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.35} />
    <path d="M60 -560 C120 -520 170 -500 230 -470" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.3} />
  </g>
);

const OverLegs: React.FC<{p: QuadPose; sh: Pt; hp: Pt}> = ({sh, hp}) => (
  <g>
    {/* лопатка и бедро — линии мышц, двигаются с суставом */}
    <path d={`M${sh[0] - 10} ${sh[1] - 220} C${sh[0] + 50} ${sh[1] - 150} ${sh[0] + 56} ${sh[1] - 70} ${sh[0] + 30} ${sh[1] + 20}`} stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d={`M${hp[0] + 150} ${hp[1] - 110} C${hp[0] + 120} ${hp[1] - 40} ${hp[0] + 110} ${hp[1] + 40} ${hp[0] + 70} ${hp[1] + 110}`} stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
    {/* мягкие пряди шерсти на груди — лежат вдоль края */}
    <path d="M286 -400 q-6 18 -22 28 M262 -366 q-8 16 -24 24 M236 -336 q-8 14 -24 20" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail} -490 -446)`}>
    <Union d={['M-480 -470 C-520 -470 -560 -446 -584 -416 C-600 -396 -598 -376 -580 -378 C-560 -384 -552 -404 -534 -420 C-518 -434 -500 -438 -484 -432 Z']} fill={C.base}>
      <path d="M-590 -402 C-602 -388 -596 -376 -580 -378 C-570 -382 -566 -392 -562 -402 C-570 -410 -582 -410 -590 -402 Z" fill={C.ear} />
      <path d="M-516 -458 C-540 -448 -560 -432 -574 -414" stroke={C.lightS} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
    </Union>
  </g>
);

// поворот точки нижней челюсти
const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180, x = q[0] - 420, y = q[1] + 430;
  return [420 + x * Math.cos(r) - y * Math.sin(r), -430 + x * Math.sin(r) + y * Math.cos(r)];
};

const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 80;
  return (
    <g transform={`rotate(${p.head} 340 -500)`}>
      {/* светлый «воротник» щёк */}
      <path d={smooth([[334, -560], [356, -520], [378, -470], [400, -436], [372, -420], [340, -430], [326, -470]])} fill={C.light} />
      {/* дальняя сабля */}
      <path d="M512 -440 C514 -392 500 -356 464 -326 C474 -360 480 -400 480 -440 Z" fill={C.ivoryS} stroke={OUTLINE} strokeWidth={3.6} strokeLinejoin="round" />
      {ja > 2 && (() => {
        const lo = jawPt([498, -428], ja);
        return <path d={`M410 -440 L512 -440 L${f2(lo)} Z`} fill={C.mouth} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />;
      })()}
      {/* нижняя челюсть */}
      <g transform={`rotate(${ja} 420 -430)`}>
        <Union d={['M500 -432 C498 -414 484 -404 460 -404 C436 -404 418 -412 406 -426 Z']} fill={C.light} />
      </g>
      {/* череп */}
      <Union d={[smooth([[338, -560], [360, -600], [404, -616], [452, -600], [496, -572], [530, -536], [552, -500], [552, -474], [534, -452], [500, -438], [460, -434], [420, -434], [392, -444], [370, -470], [346, -510]])]} fill={C.base}>
        <path d="M470 -540 C500 -546 530 -530 548 -506 C556 -486 550 -464 532 -452 C510 -440 480 -436 456 -440 C470 -458 478 -486 476 -508 C474 -524 470 -534 470 -540 Z" fill={C.light} />
        <path d="M410 -598 C440 -592 470 -586 500 -570" stroke={C.shade} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M410 -604 q8 18 2 32 M430 -606 q6 16 2 28" stroke={C.spot} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
        {[[504, -470], [516, -464], [502, -458], [514, -452]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill={OUTLINE} />)}
      </Union>
      {/* нос */}
      <path d="M536 -510 C550 -514 560 -500 557 -486 C555 -478 548 -474 542 -476 C532 -482 528 -498 536 -510 Z" fill={C.nose} />
      <path d="M542 -476 C540 -466 532 -460 522 -458" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* глаз */}
      {p.blink ? <path d="M446 -546 Q464 -536 484 -544" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" /> : (
        <g>
          <path d="M446 -546 Q466 -562 486 -546 Q466 -534 446 -546 Z" fill={C.eye} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={469} cy={-547} rx={4} ry={7} fill="#1c0f08" />
          <circle cx={472} cy={-551} r={2} fill="#fff6e0" />
        </g>
      )}
      <path d="M440 -558 Q464 -574 492 -556" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M486 -544 C496 -532 502 -518 504 -502" stroke={C.lightS} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* ближняя сабля: длинная, загнута назад */}
      <path d="M500 -442 C504 -390 488 -350 448 -318 C462 -352 470 -396 468 -442 Z" fill={C.ivory} stroke={OUTLINE} strokeWidth={3.6} strokeLinejoin="round" />
      <path d="M492 -430 C492 -396 482 -366 462 -340" stroke={C.ivoryS} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* губа поверх основания сабли */}
      <path d="M530 -454 C522 -440 506 -436 490 -436 L462 -438 L470 -452 Z" fill={C.light} />
      <path d="M530 -454 C522 -440 506 -436 490 -436 L462 -438" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* уши */}
      <g transform={`rotate(${p.ear ?? 0} 372 -600)`}>
        <Union d={['M352 -592 C344 -630 374 -646 398 -618 C402 -608 400 -600 394 -594 Z']} fill={C.base}>
          <path d="M362 -598 C358 -622 374 -632 388 -614 Z" fill={C.ear} />
        </Union>
      </g>
    </g>
  );
};

export const POPULATOR: Species = {
  id: 'populator', torso: TORSO, center: [-80, -440],
  colors: {base: C.base, far: C.far},
  sh: [150, -390], shF: [220, -376], hp: [-440, -410], hpF: [-330, -396],
  rest: {hn: -515, fn: 112, hf: -271, ff: 219},
  fore: {l1: 166, l2: 140, w: [170, 112, 98, 74, 68, 62], bulge: [16, 30, 10, 4], off: [0, -110], foot: 'paw', fw: 130, fh: 52},
  hind: {l1: 186, l2: 132, w: [236, 112, 86, 58, 56, 52], bulge: [30, 40, 4, 14], off: [-25, -170], foot: 'paw', fw: 120, fh: 48},
  body: Body, overLegs: OverLegs, tail: Tail, head: Head,
  gait: {T: 1.5, S: 320, liftH: 40, liftF: 50},
};
