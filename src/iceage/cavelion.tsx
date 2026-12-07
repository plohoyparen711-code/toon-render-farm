// Пещерный лев (Panthera spelaea), кодом (12-06), на ригe американского льва (lion.tsx).
// По наскальным рисункам (Шове, Ласко) у самцов гривы нет или почти нет: только лёгкий «воротник» на щеках и шее.
// Шерсть светлее и серее, чем у африканского льва: зимний мех степи.
import React from 'react';
import {Species, QuadPose, Union, fur, Pt, OUTLINE, f2} from './quad';
import {LION} from './lion';

const L = {base: '#d6bb8c', far: '#ab8f64', shade: '#bea072', light: '#f1e5c9', ruff: '#c9aa78', ruffS: '#b09062',
  tuft: '#4e3122', nose: '#4a2e24', eye: '#c98a2a', earIn: '#8a6440', mouth: '#5b2a20', stroke: '#e6cfa2'};

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    <path d="M-480 -330 C-380 -320 -250 -290 -100 -280 C20 -276 120 -290 260 -330 L260 -150 L-480 -150 Z" fill={L.shade} />
    <path d="M-360 -236 C-300 -300 -180 -306 -60 -296 C20 -290 80 -298 140 -318 C110 -250 60 -226 20 -226 C-60 -222 -150 -226 -220 -236 C-280 -244 -330 -236 -360 -236 Z" fill={L.light} />
    <path d="M-330 -470 C-300 -420 -290 -360 -300 -300" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M60 -470 C80 -420 84 -360 70 -300" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M-420 -440 C-380 -470 -300 -486 -200 -488" stroke={L.stroke} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.7} />
    {/* шея без гривы: светлое горло и короткий меховой воротник */}
    {/* заливка без контура внутри тела, контур только по горлу */}
    <path d="M150 -556 C196 -584 252 -588 288 -560 C312 -520 314 -470 302 -432 C284 -392 254 -352 214 -322 C172 -366 140 -446 150 -556 Z" fill={L.base} />
    <path d="M262 -470 C292 -460 304 -440 300 -428 C284 -392 254 -354 216 -326 C236 -372 250 -420 262 -470 Z" fill={L.light} />
    <path d="M190 -560 C214 -520 222 -470 214 -420" stroke={L.shade} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M302 -432 C284 -392 254 -352 214 -322" stroke={OUTLINE} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

const Tail: React.FC<{p: QuadPose}> = ({p}) => {
  const d = 'M-438 -444 C-474 -404 -482 -332 -490 -254 C-496 -196 -506 -156 -526 -124';
  return (
    <g transform={`rotate(${p.tail} -438 -444)`}>
      <path d={d} stroke={OUTLINE} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d={d} stroke={L.base} strokeWidth={27} fill="none" strokeLinecap="round" />
      <path d="M-462 -400 C-472 -340 -478 -280 -484 -230" stroke={L.shade} strokeWidth={8} fill="none" strokeLinecap="round" />
      <Union d={[fur([[-520, -150], [-500, -120], [-512, -86], [-546, -70], [-584, -78], [-600, -100], [-578, -124], [-546, -144]], 12, 8, true, 6)]} fill={L.tuft} />
    </g>
  );
};

// щёчный «воротник» вместо гривы
const RUFF: Pt[] = [[238, -556], [226, -520], [228, -478], [246, -446], [272, -430], [292, -446], [276, -476], [266, -514], [262, -548]];

const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180, x = q[0] - 304, y = q[1] + 432;
  return [304 + x * Math.cos(r) - y * Math.sin(r), -432 + x * Math.sin(r) + y * Math.cos(r)];
};

const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 32;
  return (
    <g transform={`rotate(${p.head} 250 -470)`}>
      {ja > 2 && <path d={`M304 -432 L380 -434 L${f2(jawPt([370, -424], ja))} Z`} fill={L.mouth} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />}
      <g transform={`rotate(${ja} 304 -432)`}>
        <Union d={['M300 -432 L374 -430 C372 -410 362 -396 344 -394 C324 -394 308 -404 300 -418 Z']} fill={L.light} />
      </g>
      <path d="M262 -580 C262 -606 284 -616 298 -600 C300 -588 294 -578 286 -574 Z" fill={L.far} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
      <Union d={['M236 -548 C250 -584 296 -596 330 -572 C350 -556 362 -526 380 -506 C398 -494 410 -478 406 -462 C402 -446 386 -440 376 -432 L300 -428 C268 -446 244 -480 238 -514 Z']} fill={L.base}>
        <path d="M330 -500 C352 -500 380 -490 404 -470 C406 -452 390 -440 376 -432 L320 -430 C312 -450 314 -480 330 -500 Z" fill={L.light} />
        <path d="M290 -586 C320 -584 348 -560 362 -530" stroke={L.shade} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
        {[[352, -462], [364, -456], [356, -448], [370, -464]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill="#7a5a3a" />)}
        {/* щёчный мех */}
        <path d={fur(RUFF, 14, 7, true, 4)} fill={L.ruff} />
        <path d="M244 -520 q8 30 22 52 M256 -536 q6 26 18 44" stroke={L.ruffS} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      </Union>
      <path d="M384 -484 C394 -488 406 -482 408 -472 C404 -462 396 -458 390 -458 C384 -466 380 -476 384 -484 Z" fill={L.nose} />
      <path d="M394 -458 C392 -446 382 -438 368 -436 M394 -458 C386 -448 372 -444 356 -446" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {p.blink ? <path d="M306 -524 q14 6 28 -2" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" /> : (
        <g>
          <path d="M304 -524 Q320 -538 336 -524 Q320 -514 304 -524 Z" fill={L.eye} stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={321} cy={-525} r={4.5} fill="#140c08" /><circle cx={323} cy={-527} r={1.6} fill="#fff6e0" />
        </g>
      )}
      <path d="M300 -540 q20 -10 42 2" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M336 -518 C344 -506 348 -494 346 -482" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
      <g transform={`rotate(${p.ear ?? 0} 246 -566)`}>
        <Union d={['M226 -560 C220 -592 244 -608 262 -594 C270 -582 266 -568 258 -562 Z']} fill={L.base}>
          <path d="M234 -566 C232 -586 246 -594 256 -586 C260 -578 256 -570 250 -566 Z" fill={L.earIn} />
        </Union>
      </g>
    </g>
  );
};

export const CAVE_LION: Species = {...LION, id: 'cavelion', colors: {base: L.base, far: L.far}, body: Body, tail: Tail, head: Head};
