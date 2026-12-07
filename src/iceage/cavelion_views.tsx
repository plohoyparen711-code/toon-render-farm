// Пещерный лев анфас и со спины — нарисован отдельно, своими формами (12-06, замена параметрических видов quad_views).
// Единицы как у бокового рига: земля y = 0, холка ~560, центр x = 0. step — фаза шага (рад), undefined = стоит.
import React from 'react';
import {U, Line, OUT} from './views';

const C = {base: '#d6bb8c', shade: '#bea072', light: '#f1e5c9', far: '#ab8f64', farD: '#967b55', ruff: '#c9aa78', nose: '#4e3122', earIn: '#8a6a48', eye: '#d9a03a', tuft: '#4e3122'};
export type LionViewPose = {step?: number; blink?: boolean; head?: number; tail?: number};

const lift = (st: number | undefined, ph: number, h: number) => (st === undefined ? 0 : Math.max(0, Math.sin(st + ph)) * h);
const bob = (st: number | undefined, a: number) => (st === undefined ? 0 : (Math.cos(st * 2) - 1) * a);

const EyeF: React.FC<{x: number; y: number; m: 1 | -1; blink?: boolean}> = ({x, y, m, blink}) => (
  <g transform={`translate(${x} ${y}) scale(${m} 1)`}>
    {blink ? <Line d="M-17 2 Q0 9 17 2" w={4.5} /> : (
      <g>
        <path d="M-18 2 C-12 -10 10 -12 18 -3 C10 9 -10 10 -18 2 Z" fill={C.eye} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={1} cy={0} rx={4.5} ry={6.5} fill="#1c0f08" /><circle cx={3} cy={-3} r={1.8} fill="#fff6e0" />
      </g>
    )}
    <Line d="M-22 -10 C-10 -19 8 -20 22 -12" w={3.2} o={0.75} />
  </g>
);

/* ---------------- анфас ---------------- */
const FrontLeg: React.FC<{id: string; s: 1 | -1; up: number}> = ({id, s, up}) => {
  const yb = -up, w = yb - 36;
  const leg = `M${s * 140} -445 C${s * 146} -335 ${s * 122} -195 ${s * 116} ${w} L${s * 54} ${w} C${s * 50} -195 ${s * 40} -330 ${s * 36} -445 Z`;
  const paw = `M${s * 42} ${yb} C${s * 38} ${yb - 50} ${s * 132} ${yb - 50} ${s * 128} ${yb} Z`;
  return (
    <g>
      <U id={`${id}l`} d={leg} fill={C.base}>
        <path d={`M${s * 112} -460 C${s * 118} -330 ${s * 100} -190 ${s * 96} ${w} L${s * 160} ${w} L${s * 160} -460 Z`} fill={C.shade} opacity={0.75} />
      </U>
      <U id={`${id}p`} d={paw} fill={C.base}>
        <path d={`M${s * 100} ${yb + 4} C${s * 104} ${yb - 30} ${s * 120} ${yb - 40} ${s * 140} ${yb - 30} L${s * 140} ${yb + 4} Z`} fill={C.shade} opacity={0.7} />
      </U>
      <Line d={`M${s * 66} ${yb - 3} l${s * 2} -16 M${s * 85} ${yb - 3} l0 -20 M${s * 104} ${yb - 3} l${-s * 2} -16`} w={3} />
    </g>
  );
};

export const CaveLionFront: React.FC<{p?: LionViewPose; id: string}> = ({p = {}, id}) => {
  const st = p.step, by = bob(st, 4);
  const hx = (st === undefined ? 0 : Math.sin(st) * 3);
  return (
    <g>
      {/* задние лапы — между передними, в глубине */}
      {[-1, 1].map((s) => {
        const up = lift(st, s > 0 ? Math.PI * 1.5 : Math.PI * 0.5, 22), x = s * 64, yb = -up;
        return (
          <g key={s}>
            <U id={`${id}h${s}`} d={`M${x - 27} -300 C${x - 29} -180 ${x - 25} -90 ${x - 23} ${yb - 26} L${x + 23} ${yb - 26} C${x + 25} -90 ${x + 29} -180 ${x + 27} -300 Z`} fill={C.far} />
            <U id={`${id}hp${s}`} d={`M${x - 34} ${yb} C${x - 34} ${yb - 34} ${x + 34} ${yb - 34} ${x + 34} ${yb} Z`} fill={C.far} />
          </g>
        );
      })}
      {/* туловище в глубине (бочка за грудью) */}
      <g transform={`translate(0 ${by})`}>
        <U id={`${id}br`} d="M-128 -470 C-150 -400 -140 -320 -110 -280 C-60 -250 60 -250 110 -280 C140 -320 150 -400 128 -470 Z" fill={C.far} />
        <ellipse cx={0} cy={-268} rx={70} ry={16} fill={C.farD} opacity={0.8} />
      </g>
      {/* передние лапы: правая и левая поочерёдно шагают */}
      <FrontLeg id={`${id}fl`} s={-1} up={lift(st, 0, 30)} />
      <FrontLeg id={`${id}fr`} s={1} up={lift(st, Math.PI, 30)} />
      {/* грудь и плечи поверх верха лап */}
      <g transform={`translate(0 ${by})`}>
        <U id={`${id}ch`} d="M-150 -440 C-160 -380 -150 -335 -128 -312 C-100 -270 -60 -240 0 -236 C60 -240 100 -270 128 -312 C150 -335 160 -380 150 -440 C140 -520 80 -552 0 -552 C-80 -552 -140 -520 -150 -440 Z" fill={C.base}>
          <path d="M-170 -360 C-120 -330 -60 -300 0 -296 C60 -300 120 -330 170 -360 L170 -240 L-170 -240 Z" fill={C.shade} opacity={0.8} />
          <path d="M-46 -480 C-52 -400 -34 -330 0 -306 C34 -330 52 -400 46 -480 Z" fill={C.light} />
          {[-1, 1].map((s) => <path key={s} d={`M${s * 118} -520 C${s * 150} -470 ${s * 160} -420 ${s * 150} -380 L${s * 180} -380 L${s * 180} -520 Z`} fill={C.shade} opacity={0.6} />)}
        </U>
        {[-1, 1].map((s) => <Line key={s} d={`M${s * 96} -420 C${s * 104} -380 ${s * 112} -350 ${s * 124} -330`} w={3} o={0.45} />)}
      </g>
      {/* голова */}
      <g transform={`translate(${hx} ${48 + by * 1.6}) rotate(${p.head ?? 0} 0 -480)`}>
        <U id={`${id}rf`} d="M-88 -570 C-120 -556 -126 -506 -104 -482 C-78 -456 -40 -452 0 -454 C40 -452 78 -456 104 -482 C126 -506 120 -556 88 -570 Z" fill={C.ruff}>
          {[-1, 1].map((s) => <Line key={s} d={`M${s * 106} -520 l${s * 14} 6 M${s * 98} -492 l${s * 12} 8`} w={3} o={0.5} />)}
        </U>
        {[-1, 1].map((s) => (
          <U key={s} id={`${id}e${s}`} d={`M${s * 46} -646 C${s * 40} -700 ${s * 104} -716 ${s * 116} -664 C${s * 119} -642 ${s * 102} -626 ${s * 84} -622 Z`} fill={C.base}>
            <path d={`M${s * 62} -650 C${s * 60} -684 ${s * 98} -694 ${s * 104} -664 C${s * 104} -650 ${s * 94} -640 ${s * 82} -638 Z`} fill={C.earIn} />
          </U>
        ))}
        <U id={`${id}sk`} d="M-94 -600 C-98 -662 -52 -694 0 -694 C52 -694 98 -662 94 -600 C92 -540 60 -498 0 -494 C-60 -498 -92 -540 -94 -600 Z" fill={C.base}>
          <path d="M-100 -650 C-60 -676 60 -676 100 -650 L100 -710 L-100 -710 Z" fill={C.shade} opacity={0.5} />
          {[-1, 1].map((s) => <path key={s} d={`M${s * 74} -640 C${s * 98} -600 ${s * 92} -540 ${s * 60} -506 L${s * 110} -506 L${s * 110} -640 Z`} fill={C.shade} opacity={0.55} />)}
          <path d="M-50 -548 C-58 -506 -32 -478 0 -476 C32 -478 58 -506 50 -548 C32 -564 -32 -564 -50 -548 Z" fill={C.light} />
          <path d="M-22 -476 C-18 -462 18 -462 22 -476 Z" fill={C.light} />
        </U>
        <Line d="M-14 -612 C-17 -588 -19 -570 -19 -556 M14 -612 C17 -588 19 -570 19 -556" w={3} o={0.45} />
        <EyeF x={-40} y={-592} m={1} blink={p.blink} />
        <EyeF x={40} y={-592} m={-1} blink={p.blink} />
        <path d="M-20 -556 C-20 -542 -7 -532 0 -530 C7 -532 20 -542 20 -556 C9 -562 -9 -562 -20 -556 Z" fill={C.nose} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        <Line d="M0 -530 L0 -514 M-28 -502 C-15 -499 -4 -505 0 -514 C4 -505 15 -499 28 -502" w={3.5} />
        {[-1, 1].map((s) => [0, 1, 2].map((k) => <circle key={`${s}${k}`} cx={s * (22 + k * 9)} cy={-522 + k * 5} r={2.2} fill={OUT} opacity={0.55} />))}
      </g>
    </g>
  );
};

/* ---------------- со спины ---------------- */
export const CaveLionBack: React.FC<{p?: LionViewPose; id: string}> = ({p = {}, id}) => {
  const st = p.step, by = bob(st, 4);
  const sway = (p.tail ?? 0) + (st === undefined ? 0 : Math.sin(st) * 7);
  return (
    <g>
      {/* передние лапы в глубине — видны между задними */}
      {[-1, 1].map((s) => {
        const up = lift(st, s > 0 ? Math.PI * 0.5 : Math.PI * 1.5, 22), x = s * 46, yb = -up;
        return (
          <g key={s}>
            <U id={`${id}fa${s}`} d={`M${x - 26} -280 C${x - 28} -170 ${x - 24} -80 ${x - 22} ${yb - 24} L${x + 22} ${yb - 24} C${x + 24} -80 ${x + 28} -170 ${x + 26} -280 Z`} fill={C.far} />
            <U id={`${id}fp${s}`} d={`M${x - 32} ${yb} C${x - 32} ${yb - 30} ${x + 32} ${yb - 30} ${x + 32} ${yb} Z`} fill={C.far} />
          </g>
        );
      })}
      <g transform={`translate(0 ${by})`}>
        {/* плечи и затылок над крупом */}
        <U id={`${id}sh`} d="M-138 -440 C-140 -530 -80 -572 0 -572 C80 -572 140 -530 138 -440 Z" fill={C.base}>
          <path d="M-150 -500 C-100 -545 100 -545 150 -500 L150 -600 L-150 -600 Z" fill={C.shade} opacity={0.45} />
        </U>
        <g transform={`translate(${st === undefined ? 0 : Math.sin(st) * 3} ${44 + by * 0.6})`}>
          {[-1, 1].map((s) => (
            <U key={s} id={`${id}e${s}`} d={`M${s * 40} -640 C${s * 34} -692 ${s * 98} -706 ${s * 108} -656 C${s * 110} -636 ${s * 94} -620 ${s * 76} -616 Z`} fill={C.base}>
              <path d={`M${s * 52} -650 C${s * 52} -680 ${s * 92} -690 ${s * 98} -660 C${s * 99} -646 ${s * 88} -634 ${s * 72} -632 Z`} fill={C.farD} opacity={0.7} />
            </U>
          ))}
          <U id={`${id}hd`} d="M-86 -598 C-88 -652 -46 -684 0 -684 C46 -684 88 -652 86 -598 C84 -560 50 -540 0 -540 C-50 -540 -84 -560 -86 -598 Z" fill={C.base}>
            <path d="M-90 -580 C-50 -560 50 -560 90 -580 L90 -530 L-90 -530 Z" fill={C.shade} opacity={0.6} />
            {[-1, 1].map((s) => <path key={s} d={`M${s * 96} -600 C${s * 110} -570 ${s * 104} -546 ${s * 80} -540 L${s * 80} -620 Z`} fill={C.ruff} />)}
          </U>
        </g>
      </g>
      {/* задние лапы и круп */}
      {[-1, 1].map((s) => {
        const up = lift(st, s > 0 ? 0 : Math.PI, 30), x = s * 92, yb = -up;
        return (
          <g key={s}>
            <U id={`${id}hl${s}`} d={`M${x - s * 70} -330 C${x - s * 60} -250 ${x - s * 34} -200 ${x - s * 30} -150 C${x - s * 30} -90 ${x - s * 28} -50 ${x - s * 26} ${yb - 30} L${x + s * 26} ${yb - 30} C${x + s * 30} -60 ${x + s * 36} -110 ${x + s * 44} -160 C${x + s * 60} -220 ${x + s * 70} -280 ${x + s * 62} -330 Z`} fill={C.base}>
              <path d={`M${x + s * 10} -330 C${x + s * 22} -240 ${x + s * 10} -160 ${x + s * 4} ${yb - 30} L${x + s * 80} ${yb - 30} L${x + s * 80} -330 Z`} fill={C.shade} opacity={0.7} />
            </U>
            <U id={`${id}hp${s}`} d={`M${x - 38} ${yb} C${x - 38} ${yb - 40} ${x + 38} ${yb - 40} ${x + 38} ${yb} Z`} fill={C.base}>
              <ellipse cx={x} cy={yb - 12} rx={16} ry={9} fill="#5a3d2b" opacity={up > 6 ? 0.85 : 0.35} />
            </U>
          </g>
        );
      })}
      <g transform={`translate(0 ${by})`}>
        <U id={`${id}rp`} d="M0 -505 C-50 -512 -130 -500 -158 -430 C-166 -380 -158 -320 -134 -290 C-118 -270 -84 -268 -60 -282 C-36 -282 -14 -290 0 -296 C14 -290 36 -282 60 -282 C84 -268 118 -270 138 -290 C158 -320 166 -380 158 -430 C130 -500 50 -512 0 -505 Z" fill={C.base}>
          {[-1, 1].map((s) => <path key={s} d={`M${s * 120} -470 C${s * 160} -420 ${s * 166} -340 ${s * 130} -288 L${s * 190} -288 L${s * 190} -470 Z`} fill={C.shade} opacity={0.7} />)}
          <path d="M-150 -330 C-90 -300 -30 -300 0 -310 C30 -300 90 -300 150 -330 L150 -260 L-150 -260 Z" fill={C.shade} opacity={0.6} /><path d="M0 -450 C3 -390 1 -340 0 -300" stroke={OUT} strokeWidth={3} fill="none" opacity={0.3} />
        </U>
        {/* хвост: висит с изгибом, кисточка внизу, покачивается */}
        <g transform={`rotate(${sway} 0 -470)`}>
          <path d="M0 -470 C-6 -400 18 -330 26 -270 C32 -230 26 -200 18 -180" stroke={OUT} strokeWidth={30} fill="none" strokeLinecap="round" />
          <path d="M0 -470 C-6 -400 18 -330 26 -270 C32 -230 26 -200 18 -180" stroke={C.base} strokeWidth={21} fill="none" strokeLinecap="round" />
          <U id={`${id}tf`} d="M18 -200 C40 -196 44 -168 34 -146 C26 -128 6 -128 0 -146 C-8 -166 -4 -198 18 -200 Z" fill={C.tuft} />
        </g>
      </g>
    </g>
  );
};
