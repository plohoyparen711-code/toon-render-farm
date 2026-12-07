// Arctodus simus анфас и со спины — нарисован отдельно, своими формами (12-07, как cavelion_views).
// Единицы как у бокового рига BEAR: земля y = 0, холка ~640, центр x = 0. step — фаза шага (рад), undefined = стоит.
// Черты вида: длинные прямые лапы, высокая горбатая холка, короткая широкая морда со светлой маской, круглые уши, светлый «галстук».
import React from 'react';
import {U, Line, OUT} from './views';
import {BEAR_COL as B} from './bear';

export type BearViewPose = {step?: number; blink?: boolean; head?: number; jaw?: number};

const lift = (st: number | undefined, ph: number, h: number) => (st === undefined ? 0 : Math.max(0, Math.sin(st + ph)) * h);
const bob = (st: number | undefined, a: number) => (st === undefined ? 0 : (Math.cos(st * 2) - 1) * a);

const Eye: React.FC<{x: number; y: number; blink?: boolean}> = ({x, y, blink}) =>
  blink ? <Line d={`M${x - 11} ${y} Q${x} ${y + 6} ${x + 11} ${y}`} w={4.5} /> : (
    <g><circle cx={x} cy={y} r={9.5} fill={B.eye} /><circle cx={x + 3} cy={y - 3} r={2.4} fill="#fff2dc" /></g>
  );

/* ---------------- анфас ---------------- */
const FrontLeg: React.FC<{id: string; s: 1 | -1; up: number}> = ({id, s, up}) => {
  const yb = -up, w = yb - 40;
  const leg = `M${s * 168} -470 C${s * 176} -340 ${s * 150} -200 ${s * 144} ${w} L${s * 62} ${w} C${s * 58} -200 ${s * 48} -340 ${s * 44} -470 Z`;
  const paw = `M${s * 48} ${yb} C${s * 44} ${yb - 56} ${s * 160} ${yb - 56} ${s * 156} ${yb} Z`;
  return (
    <g>
      <U id={`${id}l`} d={leg} fill={B.base}>
        <path d={`M${s * 136} -480 C${s * 142} -340 ${s * 124} -200 ${s * 120} ${w} L${s * 190} ${w} L${s * 190} -480 Z`} fill={B.shade} opacity={0.85} />
      </U>
      <U id={`${id}p`} d={paw} fill={B.base}>
        <path d={`M${s * 120} ${yb + 4} C${s * 124} ${yb - 34} ${s * 140} ${yb - 44} ${s * 166} ${yb - 32} L${s * 166} ${yb + 4} Z`} fill={B.shade} />
      </U>
      {/* когти */}
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M${s * (64 + k * 26)} ${yb - 2} l${s * 3} 14 l${s * 7} -14 Z`} fill={B.claw} stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />)}
    </g>
  );
};

export const BearFront: React.FC<{p?: BearViewPose; id: string}> = ({p = {}, id}) => {
  const st = p.step, by = bob(st, 5);
  const hx = st === undefined ? 0 : Math.sin(st) * 4;
  const jaw = (p.jaw ?? 0) * 34;
  return (
    <g>
      {/* задние лапы в глубине между передними */}
      {[-1, 1].map((s) => {
        const up = lift(st, s > 0 ? Math.PI * 1.5 : Math.PI * 0.5, 24), x = s * 74, yb = -up;
        return (
          <g key={s}>
            <U id={`${id}h${s}`} d={`M${x - 32} -320 C${x - 34} -190 ${x - 30} -90 ${x - 28} ${yb - 28} L${x + 28} ${yb - 28} C${x + 30} -90 ${x + 34} -190 ${x + 32} -320 Z`} fill={B.far} />
            <U id={`${id}hp${s}`} d={`M${x - 40} ${yb} C${x - 40} ${yb - 38} ${x + 40} ${yb - 38} ${x + 40} ${yb} Z`} fill={B.far} />
          </g>
        );
      })}
      <g transform={`translate(0 ${by})`}>
        <U id={`${id}br`} d="M-150 -500 C-176 -420 -166 -330 -130 -290 C-70 -258 70 -258 130 -290 C166 -330 176 -420 150 -500 Z" fill={B.far} />
      </g>
      <FrontLeg id={`${id}fl`} s={-1} up={lift(st, 0, 32)} />
      <FrontLeg id={`${id}fr`} s={1} up={lift(st, Math.PI, 32)} />
      {/* грудь, плечи и горб холки */}
      <g transform={`translate(0 ${by})`}>
        <U id={`${id}ch`} d="M-176 -470 C-186 -400 -172 -348 -146 -322 C-110 -282 -64 -258 0 -254 C64 -258 110 -282 146 -322 C172 -348 186 -400 176 -470 C170 -560 110 -640 0 -650 C-110 -640 -170 -560 -176 -470 Z" fill={B.base}>
          <path d="M-200 -380 C-140 -346 -70 -318 0 -314 C70 -318 140 -346 200 -380 L200 -240 L-200 -240 Z" fill={B.shade} />
          {[-1, 1].map((s) => <path key={s} d={`M${s * 132} -580 C${s * 176} -520 ${s * 188} -450 ${s * 176} -396 L${s * 210} -396 L${s * 210} -580 Z`} fill={B.shade} opacity={0.75} />)}
          <path d="M-90 -610 C-40 -636 40 -636 90 -610 C60 -626 -60 -626 -90 -610 Z" fill={B.hi} opacity={0.8} />
          {/* светлый галстук на груди */}
          <path d="M-70 -420 C-60 -380 -34 -346 0 -338 C34 -346 60 -380 70 -420 C40 -400 -40 -400 -70 -420 Z" fill={B.tan} />
        </U>
        {[-1, 1].map((s) => <Line key={s} d={`M${s * 110} -460 C${s * 120} -410 ${s * 128} -370 ${s * 142} -346`} w={3.2} o={0.45} />)}
      </g>
      {/* голова: широкий лоб, круглые уши, короткая светлая морда */}
      <g transform={`translate(${hx} ${30 + by * 1.5}) rotate(${p.head ?? 0} 0 -520)`}>
        {[-1, 1].map((s) => (
          <U key={s} id={`${id}e${s}`} d={`M${s * 70} -690 C${s * 62} -740 ${s * 126} -752 ${s * 136} -704 C${s * 140} -684 ${s * 124} -668 ${s * 104} -664 Z`} fill={B.base}>
            <path d={`M${s * 86} -694 C${s * 84} -724 ${s * 120} -730 ${s * 124} -704 C${s * 124} -692 ${s * 114} -684 ${s * 102} -682 Z`} fill={B.earIn} />
          </U>
        ))}
        <U id={`${id}sk`} d="M-128 -620 C-132 -690 -74 -726 0 -726 C74 -726 132 -690 128 -620 C124 -566 92 -530 0 -526 C-92 -530 -124 -566 -128 -620 Z" fill={B.base}>
          <path d="M-140 -684 C-80 -712 80 -712 140 -684 L140 -740 L-140 -740 Z" fill={B.hi} opacity={0.6} />
          {[-1, 1].map((s) => <path key={s} d={`M${s * 100} -660 C${s * 132} -620 ${s * 126} -560 ${s * 84} -532 L${s * 140} -532 L${s * 140} -660 Z`} fill={B.shade} opacity={0.8} />)}
        </U>
        {/* нижняя челюсть (при рыке опускается) */}
        <g transform={`translate(0 ${jaw})`}>
          {jaw > 3 && <path d={`M-40 -520 C-40 ${-520 + jaw} 40 ${-520 + jaw} 40 -520 Z`} fill={B.mouth} stroke={OUT} strokeWidth={4} />}
          <U id={`${id}jw`} d="M-46 -526 C-44 -500 -24 -486 0 -486 C24 -486 44 -500 46 -526 Z" fill={B.tanS} />
        </g>
        <U id={`${id}mz`} d="M-62 -590 C-72 -540 -40 -512 0 -510 C40 -512 72 -540 62 -590 C40 -606 -40 -606 -62 -590 Z" fill={B.tan}>
          <path d="M-70 -540 C-40 -520 40 -520 70 -540 L70 -500 L-70 -500 Z" fill={B.tanS} opacity={0.7} />
        </U>
        <Eye x={-48} y={-628} blink={p.blink} />
        <Eye x={48} y={-628} blink={p.blink} />
        <Line d="M-66 -650 q18 -10 34 -2 M66 -650 q-18 -10 -34 -2" w={3} o={0.7} />
        <path d="M-26 -584 C-26 -566 -10 -556 0 -554 C10 -556 26 -566 26 -584 C12 -592 -12 -592 -26 -584 Z" fill={B.nose} stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <Line d="M0 -554 L0 -538 M-26 -528 C-14 -525 -4 -530 0 -538 C4 -530 14 -525 26 -528" w={3.5} />
      </g>
    </g>
  );
};

/* ---------------- со спины ---------------- */
export const BearBack: React.FC<{p?: BearViewPose; id: string}> = ({p = {}, id}) => {
  const st = p.step, by = bob(st, 5);
  return (
    <g>
      {/* передние лапы в глубине */}
      {[-1, 1].map((s) => {
        const up = lift(st, s > 0 ? Math.PI * 0.5 : Math.PI * 1.5, 24), x = s * 60, yb = -up;
        return (
          <g key={s}>
            <U id={`${id}fa${s}`} d={`M${x - 30} -300 C${x - 32} -180 ${x - 28} -80 ${x - 26} ${yb - 26} L${x + 26} ${yb - 26} C${x + 28} -80 ${x + 32} -180 ${x + 30} -300 Z`} fill={B.far} />
            <U id={`${id}fp${s}`} d={`M${x - 38} ${yb} C${x - 38} ${yb - 34} ${x + 38} ${yb - 34} ${x + 38} ${yb} Z`} fill={B.far} />
          </g>
        );
      })}
      <g transform={`translate(0 ${by})`}>
        {/* горб холки и затылок над крупом (холка выше крупа) */}
        <U id={`${id}sh`} d="M-168 -470 C-172 -580 -100 -652 0 -652 C100 -652 172 -580 168 -470 Z" fill={B.base}>
          <path d="M-120 -610 C-60 -640 60 -640 120 -610 C80 -626 -80 -626 -120 -610 Z" fill={B.hi} opacity={0.8} />
        </U>
        <g transform={`translate(${st === undefined ? 0 : Math.sin(st) * 3} ${by * 0.6})`}>
          {[-1, 1].map((s) => (
            <U key={s} id={`${id}e${s}`} d={`M${s * 62} -690 C${s * 56} -738 ${s * 118} -748 ${s * 128} -702 C${s * 130} -684 ${s * 116} -668 ${s * 96} -664 Z`} fill={B.base}>
              <path d={`M${s * 76} -694 C${s * 76} -722 ${s * 110} -728 ${s * 116} -702 C${s * 116} -690 ${s * 106} -682 ${s * 94} -680 Z`} fill={B.far} />
            </U>
          ))}
          <U id={`${id}hd`} d="M-116 -630 C-118 -690 -64 -718 0 -718 C64 -718 118 -690 116 -630 C112 -600 70 -590 0 -590 C-70 -590 -112 -600 -116 -630 Z" fill={B.base}>
            <path d="M-120 -620 C-60 -600 60 -600 120 -620 L120 -580 L-120 -580 Z" fill={B.shade} />
          </U>
        </g>
      </g>
      {/* задние лапы и круп */}
      {[-1, 1].map((s) => {
        const up = lift(st, s > 0 ? 0 : Math.PI, 32), x = s * 104, yb = -up;
        return (
          <g key={s}>
            <U id={`${id}hl${s}`} d={`M${x - s * 80} -360 C${x - s * 70} -270 ${x - s * 40} -210 ${x - s * 36} -160 C${x - s * 36} -96 ${x - s * 34} -54 ${x - s * 32} ${yb - 32} L${x + s * 30} ${yb - 32} C${x + s * 34} -64 ${x + s * 40} -116 ${x + s * 50} -170 C${x + s * 68} -232 ${x + s * 80} -300 ${x + s * 72} -360 Z`} fill={B.base}>
              <path d={`M${x + s * 12} -360 C${x + s * 26} -260 ${x + s * 12} -170 ${x + s * 6} ${yb - 32} L${x + s * 90} ${yb - 32} L${x + s * 90} -360 Z`} fill={B.shade} opacity={0.85} />
            </U>
            <U id={`${id}hp${s}`} d={`M${x - 44} ${yb} C${x - 44} ${yb - 44} ${x + 44} ${yb - 44} ${x + 44} ${yb} Z`} fill={B.base}>
              <ellipse cx={x} cy={yb - 13} rx={20} ry={10} fill="#36231c" opacity={up > 6 ? 0.85 : 0.35} />
            </U>
          </g>
        );
      })}
      <g transform={`translate(0 ${by})`}>
        <U id={`${id}rp`} d="M0 -540 C-60 -546 -150 -532 -180 -456 C-190 -400 -180 -334 -152 -302 C-134 -282 -96 -280 -68 -294 C-40 -294 -16 -302 0 -308 C16 -302 40 -294 68 -294 C96 -280 134 -282 152 -302 C180 -334 190 -400 180 -456 C150 -532 60 -546 0 -540 Z" fill={B.base}>
          {[-1, 1].map((s) => <path key={s} d={`M${s * 136} -500 C${s * 180} -446 ${s * 188} -360 ${s * 148} -300 L${s * 210} -300 L${s * 210} -500 Z`} fill={B.shade} opacity={0.8} />)}
          <path d="M-170 -346 C-100 -312 -30 -312 0 -322 C30 -312 100 -312 170 -346 L170 -270 L-170 -270 Z" fill={B.shade} />
          <path d="M-90 -516 C-40 -532 40 -532 90 -516" stroke={B.hi} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
        </U>
        {/* короткий хвост */}
        <U id={`${id}tl`} d="M-18 -478 C-26 -450 -20 -420 0 -414 C20 -420 26 -450 18 -478 Z" fill={B.shade} />
      </g>
    </g>
  );
};
