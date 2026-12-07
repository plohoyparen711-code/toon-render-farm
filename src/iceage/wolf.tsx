// Ужасный волк (Aenocyon dirus), кодом (12-04). Пропорции сняты с эталона P9 по сетке: длинные ноги,
// тёмный «чепрак» по спине, светлые брюхо, морда и ноги, пушистый хвост вниз, острые уши.
import React from 'react';
import {Species, QuadPose, Union, fur, jag, Pt, OUTLINE, f2} from './quad';

const W = {base: '#8d806f', far: '#6a6056', saddle: '#5d544b', light: '#d8ccb6', lightS: '#bfb19a', shade: '#776b5d', nose: '#1d1714', eye: '#d9a23a', earIn: '#4a3f37'};

// спина гладкая, брюхо, грудь и шея — мехом
const TORSO = 'M332 -598 C300 -630 200 -640 100 -625 C0 -610 -120 -600 -250 -590 C-340 -580 -410 -560 -440 -520 C-462 -480 -455 -420 -430 -380 ' +
  fur([[-430, -380], [-400, -344], [-340, -330], [-280, -330], [-180, -318], [-60, -302], [60, -294], [140, -288], [212, -300], [272, -336], [322, -398], [348, -462], [354, -530], [332, -598]], 22, -11, false, 8).replace('M', 'L') + ' Z';

const SADDLE_EDGE: Pt[] = [[360, -540], [260, -556], [120, -566], [-40, -546], [-200, -532], [-340, -506], [-480, -484]];
const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    <path d="M-500 -420 C-350 -400 -150 -360 60 -350 C150 -348 240 -370 360 -420 L360 -200 L-500 -200 Z" fill={W.shade} />
    <path d={`M-500 -720 L380 -720 ${jag(SADDLE_EDGE, 12).replace('M', 'L')} Z`} fill={W.saddle} />
    <path d="M-330 -336 C-200 -350 -40 -330 60 -326 C140 -324 200 -332 240 -350 L240 -200 L-330 -200 Z" fill={W.light} />
    <path d="M352 -500 C340 -430 300 -360 230 -320 L200 -300 C270 -350 310 -420 320 -500 Z" fill={W.light} />
    <path d={jag([[-300, -334], [-230, -330], [-160, -322], [-90, -312], [-20, -304], [50, -300]], 11)} stroke={OUTLINE} strokeWidth={3} fill="none" opacity={0.6} />
    <path d="M-300 -560 C-260 -500 -250 -440 -270 -380" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M120 -600 C160 -540 170 -470 150 -400" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.55} />
  </g>
);

const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail} -430 -530)`}>
    <Union d={[fur([[-424, -500], [-476, -440], [-520, -364], [-552, -304], [-578, -258], [-612, -214], [-640, -196], [-644, -228], [-628, -300], [-596, -378], [-546, -468], [-486, -540], [-420, -566]], 24, 13, true, 4)]} fill={W.base}>
      <path d="M-640 -196 L-612 -214 L-590 -246 L-618 -262 L-636 -240 Z" fill={W.saddle} />
      <path d="M-470 -470 C-500 -420 -530 -360 -560 -296" stroke={W.light} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
    </Union>
  </g>
);

const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180, x = q[0] - 392, y = q[1] + 410;
  return [392 + x * Math.cos(r) - y * Math.sin(r), -410 + x * Math.sin(r) + y * Math.cos(r)];
};
const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 34;
  return (
    <g transform={`rotate(${p.head} 330 -520)`}>
      {/* дальнее ухо */}
      <g transform={`rotate(${p.ear ?? 0} 420 -620)`}>
        <path d="M402 -620 C406 -660 418 -684 430 -690 C442 -666 446 -640 442 -615 Z" fill={W.far} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {/* пасть изнутри и нижняя челюсть */}
      {ja > 2 && <path d={`M392 -410 L536 -414 L${f2(jawPt([530, -404], ja))} Z`} fill="#5b2a20" stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />}
      <g transform={`rotate(${ja} 392 -410)`}>
        <Union d={['M532 -410 C500 -398 462 -392 432 -392 C410 -392 394 -398 384 -410 L452 -406 Z']} fill={W.light} />
      </g>
      {/* череп с мордой */}
      <Union d={['M330 -600 C360 -640 410 -646 440 -616 C470 -582 500 -492 530 -444 C548 -432 550 -416 538 -410 C510 -406 480 -404 455 -402 C430 -398 402 -398 382 -410 C350 -430 336 -470 330 -510 Z']} fill={W.base}>
        {/* светлая «маска»: щёки и низ морды */}
        <path d="M398 -472 C440 -474 482 -452 522 -432 L538 -412 C500 -406 460 -402 420 -400 C394 -406 380 -432 398 -472 Z" fill={W.light} />
        <path d="M418 -548 C440 -556 462 -540 470 -520 C456 -512 436 -514 418 -526 Z" fill={W.light} opacity={0.8} />
        {/* тёмный лоб и спинка носа */}
        <path d="M352 -616 C380 -636 420 -638 440 -616 C462 -590 486 -520 512 -470 C490 -490 470 -540 446 -580 C420 -604 386 -606 352 -616 Z" fill={W.saddle} opacity={0.8} />
        <path d={jag([[384, -470], [372, -446], [360, -424], [350, -400]], -9)} stroke={OUTLINE} strokeWidth={3} fill="none" />
      </Union>
      {/* затылок плавно уходит в шею: заливка поверх контура + лохматый «воротник» */}
      <path d="M316 -590 L350 -612 L356 -520 L376 -428 L344 -436 L324 -510 Z" fill={W.base} />
      <path d="M346 -560 l-12 18 l16 -2 l-14 22 l18 -4 l-12 24 l20 -6" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinejoin="round" opacity={0.7} />
      {/* нос и линия рта */}
      <ellipse cx={538} cy={-428} rx={14} ry={11} fill={W.nose} />
      <path d="M538 -414 C510 -408 480 -404 452 -402" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* глаз */}
      {p.blink ? <path d="M428 -528 q14 6 28 -2" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" /> : (
        <g>
          <path d="M426 -528 Q442 -540 458 -528 Q442 -520 426 -528 Z" fill={W.eye} stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={443} cy={-529} r={4} fill="#140c08" /><circle cx={445} cy={-531} r={1.5} fill="#fff6e0" />
        </g>
      )}
      <path d="M420 -542 q20 -10 42 2" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* ближнее ухо */}
      <g transform={`rotate(${p.ear ?? 0} 396 -616)`}>
        <Union d={['M372 -610 C372 -650 382 -680 394 -694 C410 -672 420 -640 420 -612 Z']} fill={W.base}>
          <path d="M382 -616 C384 -646 390 -666 396 -676 C404 -658 410 -638 410 -618 Z" fill={W.earIn} />
        </Union>
      </g>
    </g>
  );
};

export const DIRE_WOLF: Species = {
  id: 'wolf', torso: TORSO, center: [-60, -460],
  colors: {base: W.base, far: W.far},
  sh: [60, -430], shF: [150, -420], hp: [-370, -440], hpF: [-292, -430],
  rest: {hn: -480, fn: 52, hf: -334, ff: 168},
  fore: {l1: 200, l2: 176, w: [124, 74, 66, 44, 44, 40], bulge: [10, 22, 10, 4], off: [-4, -70], foot: 'paw', fw: 96, fh: 38},
  hind: {l1: 200, l2: 170, w: [184, 86, 68, 42, 42, 38], bulge: [26, 32, 4, 12], off: [-48, -140], foot: 'paw', fw: 90, fh: 36},
  body: Body, tail: Tail, head: Head,
  gait: {T: 1.1, S: 330, liftH: 44, liftF: 54},
};
