// Пещерный медведь (Ursus spelaeus), кодом (12-11, v2 после отзыва «не похож, слишком милый»). Профиль, морда вправо, земля y = 0.
// Признаки медведя: лохматый контур меха, высокий горб над лопатками, голова ниже горба на толстой шее,
// маленький глубоко посаженный глаз под тяжёлой бровью (без блика), длинная тяжёлая морда, крупный нос, маленькие уши далеко назад,
// толстые лапы-колонны, тёмные изогнутые когти. У пещерного — высокий купол лба и крутая «ступенька» к морде.
import React from 'react';
import {Species, QuadPose, Union, Pt, OUTLINE, f2, fur} from './quad';

export const CB_COL = {
  base: '#4f3727', far: '#382619', shade: '#3b281b', hi: '#7b5d44', grizzle: '#94755a', muzzle: '#584030',
  nose: '#1c120d', eye: '#0f0906', earIn: '#2e1f15', mouth: '#4a1f1a', claw: '#3a2f26',
};

const TORSO_PTS: Pt[] = [
  [-404, -468], [-330, -506], [-240, -522], [-140, -548], [-40, -588], [40, -618], [110, -630], [172, -612], [222, -574],
  [266, -530], [298, -488], [304, -430], [286, -378], [252, -322], [202, -282], [100, -262], [0, -256], [-120, -262],
  [-240, -270], [-340, -286], [-410, -330], [-434, -392], [-428, -440],
];
const TORSO = fur(TORSO_PTS, 15, 10, true, 7);

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    {/* тень снизу: живот и грудь */}
    <path d="M-450 -380 C-360 -330 -240 -316 -110 -318 C10 -320 130 -326 210 -348 C250 -362 280 -384 310 -410 L320 -200 L-450 -200 Z" fill={CB_COL.shade} opacity={0.6} />
    {/* седой мех на горбу и загривке */}
    <path d={fur([[-200, -540], [-80, -580], [40, -620], [120, -636], [190, -612], [240, -566], [200, -556], [130, -580], [40, -580], [-60, -556], [-160, -532]], 9, 4, true, 11)} fill={CB_COL.hi} opacity={0.55} />
    <path d="M-60 -572 l10 -16 M0 -592 l8 -18 M60 -606 l6 -18 M120 -614 l2 -18 M170 -600 l-4 -16" stroke={CB_COL.grizzle} strokeWidth={5} strokeLinecap="round" />
    {/* складки: лопатка, локоть, бедро; пряди меха */}
    <path d="M70 -560 C40 -500 34 -440 56 -380" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M-250 -470 C-280 -420 -292 -360 -280 -300" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M-180 -300 l-8 22 M-120 -296 l-6 24 M-60 -294 l-4 24 M0 -292 l-2 24 M60 -296 l2 22 M150 -312 l6 22 M200 -330 l10 20 M-330 -320 l-10 20 M-380 -350 l-14 16" stroke={OUTLINE} strokeWidth={3.5} strokeLinecap="round" opacity={0.5} />
    <path d="M-360 -440 l-14 -6 M-300 -470 l-10 -10 M-200 -500 l-6 -12 M240 -480 l14 -4 M260 -420 l14 2" stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" opacity={0.4} />
  </g>
);

const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail * 0.25} -420 -430)`}>
    <Union d={[fur([[-418, -448], [-440, -436], [-446, -412], [-432, -398], [-414, -410]], 10, 6, true, 3)]} fill={CB_COL.shade} />
  </g>
);

const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180, x = q[0] - 432, y = q[1] + 432;
  return [432 + x * Math.cos(r) - y * Math.sin(r), -432 + x * Math.sin(r) + y * Math.cos(r)];
};

// голова: высокий купол лба → крутая ступенька → длинная тяжёлая морда, крупный нос
const HEAD_PATH =
  'M250 -560 C280 -592 332 -602 372 -588 C402 -578 420 -560 432 -540 C462 -528 510 -516 546 -502 ' +
  'C566 -494 577 -478 572 -460 C568 -446 554 -440 538 -441 C502 -443 462 -437 432 -431 ' +
  'C410 -420 380 -410 350 -412 C310 -414 272 -420 246 -442 C228 -480 230 -530 250 -560 Z';

const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 28;
  const hClip = React.useId().replace(/:/g, '');
  return (
    <g transform={`translate(250 -470) scale(1.16) translate(-250 470) rotate(${p.head} 290 -480)`}>
      <defs><clipPath id={`cbh-${hClip}`}><path d={HEAD_PATH} /></clipPath></defs>
      {/* дальнее ухо, маленькое, далеко назад */}
      <path d="M296 -588 C294 -612 314 -618 322 -602 C324 -592 318 -586 310 -584 Z" fill={CB_COL.far} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
      {/* лохматое горло: зубцы меха только снизу, под щекой */}
      <Union d={[fur([[250, -446], [300, -420], [352, -412], [340, -392], [296, -392], [254, -404]], 11, 9, true, 5)]} fill={CB_COL.base} />
      {ja > 2 && <path d={`M432 -432 L540 -442 L${f2(jawPt([520, -424], ja))} Z`} fill={CB_COL.mouth} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />}
      <g transform={`rotate(${ja} 432 -432)`}>
        <Union d={['M432 -434 L536 -441 C530 -431 512 -425 490 -424 C462 -423 444 -427 432 -431 Z']} fill={CB_COL.shade} />
      </g>
      <Union d={[HEAD_PATH]} fill={CB_COL.base}>
        <g clipPath={`url(#cbh-${hClip})`}>
          {/* морда чуть светлее и серее */}
          <path d="M440 -548 C478 -532 522 -518 580 -496 L580 -436 C540 -438 490 -436 446 -430 C434 -470 434 -512 440 -548 Z" fill={CB_COL.muzzle} />
          {/* блик на куполе лба */}
          <path d="M276 -578 C302 -594 336 -598 364 -588" stroke={CB_COL.hi} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
          {/* тень под щекой */}
          <path d="M240 -460 C290 -440 350 -430 430 -432 L420 -400 L232 -404 Z" fill={CB_COL.shade} opacity={0.9} />
          {/* глубокая глазница: тень над и вокруг глаза */}
          <path d="M376 -566 C396 -574 424 -566 434 -548 C424 -534 398 -530 382 -538 C374 -546 372 -558 376 -566 Z" fill={CB_COL.shade} opacity={0.95} />
        </g>
      </Union>
      {/* затылок сливается с шеей: прячем контур головы сзади */}
      <path d="M232 -500 C236 -520 246 -536 262 -544 L282 -520 C276 -490 278 -460 292 -440 L250 -440 C236 -458 230 -480 232 -500 Z" fill={CB_COL.base} />
      {/* тяжёлая бровь, скошена к носу — взгляд хмурый */}
      <path d="M374 -566 C392 -572 414 -566 436 -552" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* маленький глаз без блика */}
      {p.blink ? <path d="M396 -548 q10 3 20 -1" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        : <path d="M396 -550 C402 -556 414 -556 418 -549 C414 -543 402 -543 396 -550 Z" fill={CB_COL.eye} />}
      {/* крупный нос с ноздрёй */}
      <path d="M548 -488 C564 -494 580 -482 577 -464 C574 -452 564 -446 552 -448 C543 -458 541 -478 548 -488 Z" fill={CB_COL.nose} stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round" />
      <path d="M560 -470 q6 -2 10 4" stroke="#3a2a22" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* линия рта, уголок вниз */}
      <path d="M552 -444 C528 -440 498 -440 468 -436 C452 -432 440 -428 432 -422" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* пряди на щеке */}
      <path d="M300 -470 l-12 10 M326 -452 l-12 12 M352 -440 l-10 12" stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" opacity={0.45} />
      {/* ближнее ухо: маленькое, круглое, далеко на затылке */}
      <g transform={`rotate(${p.ear ?? 0} 272 -578)`}>
        <Union d={['M258 -572 C252 -598 274 -610 290 -596 C298 -584 292 -570 280 -566 Z']} fill={CB_COL.base}>
          <path d="M264 -576 C262 -592 276 -598 284 -590 C288 -582 284 -574 278 -572 Z" fill={CB_COL.earIn} />
        </Union>
      </g>
    </g>
  );
};

export const CAVE_BEAR: Species = {
  id: 'cavebear',
  torso: TORSO,
  center: [-60, -420],
  colors: {base: CB_COL.base, far: CB_COL.far},
  sh: [138, -372],
  shF: [196, -364],
  hp: [-312, -378],
  hpF: [-232, -370],
  rest: {hn: -320, fn: 150, hf: -220, ff: 222},
  fore: {l1: 180, l2: 158, w: [196, 146, 134, 116, 110, 100], bulge: [18, 22, 8, 8], off: [10, -42], foot: 'claw', fw: 150, fh: 48, footColor: CB_COL.claw, clawK: 0.75},
  hind: {l1: 196, l2: 160, w: [226, 156, 122, 96, 94, 88], bulge: [26, 28, 6, 10], off: [-34, -66], foot: 'paw', fw: 146, fh: 46},
  body: Body,
  tail: Tail,
  head: Head,
  gait: {T: 1.45, S: 300, liftH: 40, liftF: 46, pace: true},
};

// Череп пещерного медведя в профиль (карточка для 3D-сцен эп. 6): поле карточки x −760..840, y −900..40, основание y = 0, морда вправо.
const SK = {bone: '#d8c6a0', shade: '#b39a72', dark: '#3a2b1f', hi: '#ecdfc2'};
export const CaveBearSkull: React.FC = () => (
  // 12-11: перерисован — прежний читался как собачий/волчий (длинная тонкая морда, один клык).
  // У пещерного медведя: очень высокий купол лба с резкой «ступенькой», короткая глубокая морда, мощные клыки сверху и снизу, глубокая челюсть
  <g strokeLinejoin="round">
    {/* нижняя челюсть: глубокая, с угловым и венечным отростками */}
    <path d="M178 -46 C176 -18 152 -2 108 0 C56 2 -4 4 -70 0 C-106 -2 -126 -18 -122 -40 C-118 -58 -102 -62 -94 -54 C-90 -84 -72 -104 -52 -100 C-38 -94 -44 -72 -38 -54 C10 -50 90 -48 178 -46 Z" fill={SK.shade} stroke={OUTLINE} strokeWidth={4} />
    {/* черепная коробка: сагиттальный гребень → высокий купол → крутая ступенька → короткая широкая морда, тупой нос */}
    <path d="M-184 -48 C-200 -92 -190 -134 -164 -158 C-134 -184 -84 -204 -34 -212 C6 -216 38 -204 56 -180 C64 -164 68 -150 84 -138 C112 -132 142 -128 166 -122 C182 -118 190 -104 190 -88 L188 -60 C180 -50 164 -46 144 -46 C94 -48 44 -50 0 -52 C-60 -54 -122 -50 -184 -48 Z" fill={SK.bone} stroke={OUTLINE} strokeWidth={4} />
    {/* височная яма под скуловой дугой */}
    <path d="M-84 -64 C-60 -94 4 -100 48 -82 C38 -62 -20 -54 -84 -64 Z" fill={SK.dark} opacity={0.85} />
    {/* массивная скуловая дуга */}
    <path d="M-92 -70 C-54 -104 22 -108 74 -84" stroke={SK.shade} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-92 -70 C-54 -104 22 -108 74 -84" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
    {/* глазница сразу за ступенькой, большое носовое отверстие спереди */}
    <ellipse cx={70} cy={-124} rx={17} ry={15} fill={SK.dark} stroke={OUTLINE} strokeWidth={3} />
    <path d="M176 -108 C188 -104 192 -80 186 -64 C176 -64 168 -78 170 -94 C171 -102 172 -106 176 -108 Z" fill={SK.dark} />
    {/* блик на куполе, шов и трещины */}
    <path d="M-126 -158 C-84 -186 -34 -196 12 -190" stroke={SK.hi} strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.9} />
    <path d="M-152 -150 C-152 -114 -142 -84 -152 -52" stroke={OUTLINE} strokeWidth={2.5} fill="none" opacity={0.45} />
    <path d="M110 -128 C114 -110 106 -92 114 -72 M-44 -208 C-40 -190 -48 -178 -42 -162" stroke={OUTLINE} strokeWidth={2} fill="none" opacity={0.4} />
    {/* коренные: крупные плоские (жевали траву) */}
    <path d="M-6 -52 L-6 -40 L30 -40 L30 -52 M34 -52 L34 -38 L70 -38 L70 -52 M74 -52 L74 -40 L94 -40 L94 -52" stroke={OUTLINE} strokeWidth={2.5} fill={SK.hi} />
    {/* верхний клык: мощный, загнут вниз поверх челюсти */}
    <path d="M136 -48 C138 -30 144 -14 151 -2 C159 -14 164 -30 164 -48 Z" fill={SK.hi} stroke={OUTLINE} strokeWidth={3.5} />
    {/* нижний клык: перед верхним, вверх */}
    <path d="M166 -40 C170 -56 174 -70 180 -82 C186 -66 186 -50 182 -36 Z" fill={SK.hi} stroke={OUTLINE} strokeWidth={3.5} />
  </g>
);
