// Гигантский короткомордый медведь (Arctodus simus), кодом (12-05).
// Пропорции сняты с эталона P_bear по сетке: длинные прямые лапы, высокая холка,
// короткая широкая морда со светлой маской, светлый «галстук» на груди, иноходь (pace: true).
import React from 'react';
import {Species, QuadPose, Union, fur, Pt, OUTLINE, f2} from './quad';

export const BEAR_COL = {
  base: '#6b503c',
  far: '#4d382a',
  shade: '#533c2c',
  hi: '#7f624b',
  tan: '#ba9469',
  tanS: '#9d7952',
  nose: '#36231c',
  eye: '#20130e',
  earIn: '#4e3729',
  mouth: '#5e2922',
  claw: '#9e846a',
};

const TORSO =
  'M270 -596 C210 -602 150 -622 92 -640 C40 -632 -12 -612 -85 -598 C-170 -584 -255 -570 -318 -534 ' +
  'C-370 -502 -404 -456 -410 -392 C-414 -330 -400 -276 -356 -256 C-306 -246 -220 -252 -120 -260 ' +
  'C-24 -268 56 -272 128 -270 C186 -284 226 -336 254 -398 C280 -454 294 -528 286 -576 C282 -588 278 -594 270 -596 Z';

const Body: React.FC<{p: QuadPose; id: string}> = ({id}) => (
  <g>
    <defs>
      <clipPath id={`${id}-bt`}>
        <path d={TORSO} />
      </clipPath>
    </defs>
    {/* тень снизу туловища и под грудью — строго внутри силуэта */}
    <path
      d="M-410 -312 C-320 -300 -180 -298 -40 -308 C60 -316 154 -310 248 -358 L266 -230 L-414 -230 Z"
      fill={BEAR_COL.shade}
      clipPath={`url(#${id}-bt)`}
    />
    {/* мягкий светлый блик вдоль спины и холки */}
    <path
      d="M-320 -520 C-240 -562 -130 -582 -20 -598 C35 -610 74 -628 118 -624 C156 -618 190 -604 224 -596"
      stroke={BEAR_COL.hi}
      strokeWidth={18}
      fill="none"
      strokeLinecap="round"
      opacity={0.75}
    />
    {/* характерный светло-песочный «галстук» на груди */}
    <path
      d="M178 -410 C196 -396 212 -368 214 -340 C200 -322 184 -304 162 -290 C150 -308 144 -332 152 -356 C160 -378 168 -396 178 -410 Z"
      fill={BEAR_COL.tan}
    />
    <path
      d="M188 -384 C198 -366 204 -348 198 -332 C188 -318 176 -306 164 -296"
      stroke={BEAR_COL.tanS}
      strokeWidth={7}
      fill="none"
      strokeLinecap="round"
      opacity={0.7}
    />
    {/* складки лопатки, бедра и шерсти */}
    <path d="M-246 -404 C-254 -356 -268 -310 -286 -268" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.55} />
    <path d="M18 -414 C4 -370 -4 -322 2 -278" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M168 -520 C162 -474 170 -432 184 -396" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
  </g>
);

const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail * 0.4} -396 -446)`}>
    <Union
      d={['M-394 -452 C-416 -436 -430 -404 -424 -380 C-416 -366 -398 -372 -390 -392 C-384 -412 -384 -436 -394 -452 Z']}
      fill={BEAR_COL.shade}
    />
  </g>
);

const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180;
  const x = q[0] - 344;
  const y = q[1] + 452;
  return [344 + x * Math.cos(r) - y * Math.sin(r), -452 + x * Math.sin(r) + y * Math.cos(r)];
};

const HEAD_PATH =
  'M244 -564 C266 -598 318 -606 364 -584 C394 -568 416 -544 438 -522 ' +
  'C454 -508 468 -496 468 -478 C466 -460 454 -448 438 -444 ' +
  'C408 -440 374 -438 340 -424 C308 -412 276 -414 252 -434 ' +
  'C232 -466 230 -524 244 -564 Z';

const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 30;
  const hClip = React.useId().replace(/:/g, '');
  return (
    <g transform={`rotate(${p.head} 276 -500)`}>
      <defs>
        <clipPath id={`bh-${hClip}`}>
          <path d={HEAD_PATH} />
        </clipPath>
      </defs>
      {/* дальнее округлое ухо */}
      <path
        d="M320 -584 C322 -612 344 -616 352 -598 C354 -586 346 -576 336 -574 Z"
        fill={BEAR_COL.far}
        stroke={OUTLINE}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      {/* внутренняя пасть и нижняя челюсть при рычании */}
      {ja > 2 && (
        <path
          d={`M344 -452 L446 -454 L${f2(jawPt([438, -442], ja))} Z`}
          fill={BEAR_COL.mouth}
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      )}
      <g transform={`rotate(${ja} 344 -452)`}>
        <Union
          d={['M338 -454 L444 -450 C442 -434 426 -422 402 -422 C376 -422 352 -432 338 -446 Z']}
          fill={BEAR_COL.tan}
        >
          <path d="M338 -454 L390 -450 L382 -424 L338 -442 Z" fill={BEAR_COL.shade} />
        </Union>
      </g>
      {/* массивная голова и короткая широкая морда */}
      <Union
        d={[HEAD_PATH]}
        fill={BEAR_COL.base}
      >
        {/* внутренние детали головы строго обрезаны по контуру */}
        <g clipPath={`url(#bh-${hClip})`}>
          {/* светлая маска короткой морды */}
          <path
            d="M402 -534 C422 -526 448 -508 468 -484 C466 -460 454 -448 436 -442 C414 -436 392 -436 380 -448 C378 -476 386 -508 402 -534 Z"
            fill={BEAR_COL.tan}
          />
          {/* мягкая тень снизу щеки и под шеей */}
          <path
            d="M240 -470 C280 -454 330 -446 384 -450 L376 -414 L236 -418 Z"
            fill={BEAR_COL.shade}
            opacity={0.85}
          />
          <path
            d="M396 -446 C418 -444 438 -446 454 -454"
            stroke={BEAR_COL.tanS}
            strokeWidth={8}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </Union>
      {/* нос */}
      <path
        d="M446 -496 C456 -500 468 -492 468 -480 C464 -468 456 -464 448 -466 C442 -474 440 -488 446 -496 Z"
        fill={BEAR_COL.nose}
        stroke={OUTLINE}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {/* линия рта */}
      <path
        d="M452 -454 C434 -446 414 -448 394 -454"
        stroke={OUTLINE}
        strokeWidth={3.5}
        fill="none"
        strokeLinecap="round"
      />
      {/* глаз */}
      {p.blink ? (
        <path d="M380 -522 q12 5 22 -2" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      ) : (
        <g>
          <circle cx={392} cy={-522} r={7.5} fill={BEAR_COL.eye} />
          <circle cx={394.5} cy={-524.5} r={2} fill="#fff2dc" />
        </g>
      )}
      <path d="M380 -536 q14 -8 28 2" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* ближнее округлое ухо */}
      <g transform={`rotate(${p.ear ?? 0} 288 -584)`}>
        <Union d={['M270 -572 C264 -602 288 -618 308 -602 C318 -588 312 -570 298 -564 Z']} fill={BEAR_COL.base}>
          <path d="M278 -576 C276 -596 292 -604 302 -594 C306 -586 302 -576 294 -572 Z" fill={BEAR_COL.earIn} />
        </Union>
      </g>
    </g>
  );
};

export const BEAR: Species = {
  id: 'bear',
  torso: TORSO,
  center: [-80, -420],
  colors: {base: BEAR_COL.base, far: BEAR_COL.far},
  sh: [84, -396],
  shF: [164, -390],
  hp: [-336, -396],
  hpF: [-246, -390],
  rest: {hn: -376, fn: 88, hf: -222, ff: 172},
  fore: {l1: 196, l2: 196, w: [154, 110, 102, 86, 82, 76], bulge: [14, 18, 8, 6], off: [8, -50], foot: 'paw', fw: 128, fh: 42},
  hind: {l1: 214, l2: 186, w: [194, 118, 92, 68, 66, 62], bulge: [22, 24, 6, 10], off: [-38, -80], foot: 'paw', fw: 132, fh: 42},
  body: Body,
  tail: Tail,
  head: Head,
  gait: {T: 1.35, S: 330, liftH: 46, liftF: 52, pace: true},
};
