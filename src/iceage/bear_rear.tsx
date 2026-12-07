// Гигантский короткомордый медведь (Arctodus simus) на дыбах во весь рост (~3,6–3,8 м), кодом (12-05).
// Обведён деталями по сетке эталона P_bear_rear (876×1385 px): хвост, дальняя нога, дальняя лапа с подушечкой,
// туловище с грудным пятном, ближняя нога, ближняя лапа с когтями, голова с рычащей пастью и морганием.
// Снаружи переводится в общие единицы: земля y = 0, центр x = 0.
import React from 'react';
import {Pt, OUTLINE} from './quad';
import {BEAR_COL} from './bear';

export type BearRearPose = {
  head?: number;
  jaw?: number;
  armN?: number;
  armF?: number;
  blink?: boolean;
};

const SW = 9;
const C = {
  ...BEAR_COL,
  dark: '#4c372a',
  darkS: '#3d2c21',
  pad: '#44352d',
  tongue: '#b85c60',
  tooth: '#f5eedc',
};

let uid = 0;
const U: React.FC<{d: string; fill: string; children?: React.ReactNode}> = ({d, fill, children}) => {
  const id = React.useMemo(() => `br${uid++}`, []);
  return (
    <g>
      <path d={d} fill={OUTLINE} stroke={OUTLINE} strokeWidth={SW * 2} strokeLinejoin="round" />
      <path d={d} fill={fill} />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};

const smooth = (pts: Pt[]) => {
  const n = pts.length;
  const P = (i: number) => pts[(i + n) % n];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + 'Z';
};

const Claw: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path
      d="M-6 -8 C22 -14 54 -6 74 12 C56 10 26 8 -4 10 Z"
      fill={C.claw}
      stroke={OUTLINE}
      strokeWidth={SW * 0.75 / s}
      strokeLinejoin="round"
    />
  </g>
);

const TAIL: Pt[] = [[36, 900], [16, 945], [8, 995], [32, 1005], [56, 982], [58, 922]];

const FAR_LEG: Pt[] = [
  [275, 920], [412, 845], [462, 955], [492, 1055], [472, 1138], [438, 1205],
  [448, 1245], [512, 1264], [528, 1298], [452, 1312], [332, 1308], [318, 1272],
  [330, 1185], [328, 1095], [272, 1015],
];

const FAR_ARM: Pt[] = [
  [485, 315], [575, 378], [648, 305], [705, 222], [755, 180], [802, 198],
  [834, 248], [826, 294], [786, 326], [732, 344], [692, 412], [652, 488],
  [580, 504], [495, 452],
];

const BODY: Pt[] = [
  [360, 118], [295, 168], [238, 250], [174, 326], [150, 442], [116, 560],
  [66, 680], [32, 800], [46, 925], [140, 1008], [285, 1005], [385, 912],
  [445, 765], [476, 635], [492, 480], [516, 355], [524, 240], [500, 140],
];

const NEAR_LEG: Pt[] = [
  [54, 875], [185, 840], [255, 935], [276, 1050], [235, 1145], [178, 1225],
  [164, 1278], [225, 1318], [218, 1358], [132, 1372], [46, 1342], [38, 1280],
  [62, 1180], [92, 1090], [64, 1000], [46, 930],
];

const NEAR_ARM: Pt[] = [
  [290, 468], [390, 462], [535, 468], [662, 468], [735, 495], [798, 535],
  [808, 578], [774, 616], [712, 616], [628, 588], [525, 615], [395, 650],
  [302, 622], [270, 540],
];

export const BearRearArt: React.FC<{p?: BearRearPose}> = ({p = {}}) => {
  const {head = 0, jaw = 0.65, armN = 0, armF = 0, blink = false} = p;
  return (
    <g transform="translate(-310 -1372)">
      {/* хвост */}
      <U d={smooth(TAIL)} fill={C.dark} />

      {/* дальняя задняя нога */}
      <g>
        <U d={smooth(FAR_LEG)} fill={C.dark}>
          <path d="M330 1090 C365 1135 370 1225 360 1285 L520 1295 L520 1320 L310 1320 Z" fill={C.darkS} />
        </U>
        <Claw x={498} y={1272} a={26} s={0.78} />
        <Claw x={480} y={1282} a={32} s={0.8} />
        <Claw x={456} y={1292} a={36} s={0.76} />
      </g>

      {/* дальняя поднятая передняя лапа с подушечкой */}
      <g transform={`rotate(${armF} 520 380)`}>
        <U d={smooth(FAR_ARM)} fill={C.dark}>
          <path d="M510 420 C600 410 670 360 720 290 L700 470 L520 490 Z" fill={C.darkS} />
          {/* подушечка лапы и пальцы */}
          <path
            d="M715 245 C738 228 776 238 784 268 C786 290 766 306 742 300 C718 292 702 268 715 245 Z"
            fill={C.pad}
            stroke={OUTLINE}
            strokeWidth={SW * 0.7}
          />
          {[[754, 208], [786, 224], [806, 250], [812, 278]].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={15} ry={11} fill={C.pad} stroke={OUTLINE} strokeWidth={SW * 0.6} transform={`rotate(${-35 + i * 16} ${cx} ${cy})`} />
          ))}
        </U>
        <Claw x={776} y={182} a={-22} s={0.95} />
        <Claw x={808} y={198} a={-12} s={1.0} />
        <Claw x={826} y={222} a={-2} s={0.96} />
        <Claw x={834} y={252} a={10} s={0.86} />
      </g>

      {/* туловище */}
      <U d={smooth(BODY)} fill={C.base}>
        {/* светлый блик вдоль спины */}
        <path d="M320 165 C245 255 180 355 135 510 C92 655 58 770 52 890" stroke={C.hi} strokeWidth={28} fill="none" strokeLinecap="round" opacity={0.75} />
        {/* тень под животом и грудью */}
        <path d="M270 560 C340 620 410 660 475 640 L495 820 L340 1020 L220 980 C285 880 315 740 270 560 Z" fill={C.shade} opacity={0.85} />
        {/* светло-песочный «галстук» на груди */}
        <path
          d="M498 205 C516 270 508 330 500 370 C524 410 534 450 520 492 C486 484 446 435 418 356 C444 358 468 352 478 338 C462 308 456 268 468 238 Z"
          fill={C.tan}
        />
        <path d="M492 385 C504 420 506 452 496 480" stroke={C.tanS} strokeWidth={10} fill="none" strokeLinecap="round" />
      </U>

      {/* ближняя задняя нога */}
      <g>
        <U d={smooth(NEAR_LEG)} fill={C.base}>
          <path d="M72 930 C105 1010 120 1105 90 1215 C76 1265 76 1315 110 1345 L220 1358 L145 1380 L40 1355 L35 1260 L75 1130 Z" fill={C.shade} />
          <path d="M76 920 C112 975 135 1045 136 1110" stroke={C.hi} strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.65} />
        </U>
        {/* бесшовный переход бедра в туловище */}
        <path d="M58 845 C120 828 195 832 238 895 C200 940 120 932 62 908 Z" fill={C.base} />
        <path d="M210 855 C235 888 258 935 268 990" stroke={OUTLINE} strokeWidth={SW * 0.85} fill="none" strokeLinecap="round" opacity={0.85} />
        <Claw x={146} y={1342} a={44} s={0.82} />
        <Claw x={176} y={1338} a={42} s={0.85} />
        <Claw x={202} y={1330} a={38} s={0.82} />
        <Claw x={222} y={1320} a={34} s={0.75} />
      </g>

      {/* ближняя передняя лапа */}
      <g transform={`rotate(${armN} 360 525)`}>
        <U d={smooth(NEAR_ARM)} fill={C.base}>
          <path d="M310 610 C425 600 540 555 640 545 C705 548 755 572 790 605 L720 630 L395 655 Z" fill={C.shade} />
          <path d="M688 518 L758 540 M682 544 L748 568 M668 568 L728 594" stroke={OUTLINE} strokeWidth={SW * 0.75} strokeLinecap="round" />
        </U>
        {/* бесшовный переход плеча в туловище */}
        <path d="M256 476 C288 456 346 462 372 480 C342 540 330 598 358 632 C310 632 268 596 254 532 Z" fill={C.base} />
        <path d="M335 468 C300 472 276 492 266 520" stroke={OUTLINE} strokeWidth={SW * 0.7} fill="none" strokeLinecap="round" opacity={0.55} />
        <Claw x={796} y={544} a={34} s={0.95} />
        <Claw x={792} y={568} a={42} s={1.0} />
        <Claw x={778} y={592} a={50} s={0.95} />
        <Claw x={754} y={608} a={58} s={0.85} />
      </g>

      {/* голова с рычащей пастью */}
      <g transform={`rotate(${head} 445 160)`}>
        {/* дальнее ухо */}
        <path d="M402 42 C398 14 426 6 442 26 C446 38 436 52 422 52 Z" fill={C.dark} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        {/* пасть и нижняя челюсть */}
        <g transform={`rotate(${jaw * 24} 525 112)`}>
          <path d="M518 110 L592 86 C606 108 596 132 568 140 C542 146 520 132 518 110 Z" fill={C.mouth} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M532 114 C554 106 576 112 586 124 C568 134 544 132 532 114 Z" fill={C.tongue} />
          <path d="M578 122 L584 102 L592 118 Z" fill={C.tooth} stroke={OUTLINE} strokeWidth={4} />
          <path d="M516 126 C546 132 582 134 606 118 C610 134 592 154 558 158 C532 160 512 148 516 126 Z" fill={C.tan} stroke={OUTLINE} strokeWidth={SW} strokeLinejoin="round" />
        </g>
        {/* череп и короткая морда */}
        <U
          d={smooth([
            [355, 118], [395, 58], [468, 34], [542, 34], [588, 42], [608, 68],
            [598, 92], [556, 112], [520, 128], [528, 175], [472, 204], [392, 198], [352, 165],
          ])}
          fill={C.base}
        >
          {/* светлая маска морды */}
          <path d="M512 36 C548 34 590 42 608 68 C598 92 564 112 522 128 C514 148 532 162 566 158 L545 186 L496 164 C492 118 498 72 512 36 Z" fill={C.tan} />
          <path d="M365 148 C418 170 472 178 518 172 L505 210 L355 205 Z" fill={C.shade} />
        </U>
        {/* верхний клык */}
        <path d="M570 95 L576 116 L586 92 Z" fill={C.tooth} stroke={OUTLINE} strokeWidth={4} />
        {/* нос */}
        <path d="M566 38 C584 32 604 42 606 60 C598 72 582 74 570 66 C562 58 560 46 566 38 Z" fill={C.nose} stroke={OUTLINE} strokeWidth={SW * 0.7} />
        {/* глаз */}
        {blink ? (
          <path d="M472 68 q12 6 24 -2" stroke={OUTLINE} strokeWidth={SW * 0.8} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <circle cx={486} cy={66} r={9} fill={C.eye} />
            <circle cx={489} cy={63} r={2.5} fill="#fff2dc" />
          </g>
        )}
        {/* ближнее округлое ухо */}
        <U d="M352 96 C332 64 362 36 392 54 C406 70 398 96 378 106 Z" fill={C.base}>
          <path d="M360 90 C350 68 370 52 386 64 C392 74 386 88 374 94 Z" fill={C.earIn} />
        </U>
      </g>
    </g>
  );
};
