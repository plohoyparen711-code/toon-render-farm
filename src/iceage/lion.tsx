// Американский лев (Panthera atrox), кодом (12-04). Пропорции сняты с эталона P6 по сетке: длинное поджарое тело,
// светлое брюхо, хвост с тёмной кисточкой. Грива — умеренный «воротник»: у пещерных львов на наскальных рисунках
// гривы почти нет, для P. atrox это неизвестно, поэтому не делаем пышную гриву африканского льва.
import React from 'react';
import {Species, QuadPose, Union, fur, Pt, OUTLINE, f2} from './quad';

const L = {base: '#dba653', far: '#b07e3a', shade: '#c4903f', light: '#f3dcae', lightS: '#e2c48e', mane: '#a8743c', maneS: '#86592c', maneHi: '#c08a4c',
  tuft: '#4e3122', nose: '#3a2620', eye: '#c98a2a', earIn: '#8a5a32', mouth: '#5b2a20'};

const TORSO = 'M250 -560 C200 -560 120 -520 40 -500 C-60 -495 -200 -505 -290 -500 C-370 -495 -420 -470 -445 -420 C-465 -370 -466 -300 -450 -240 ' +
  'C-430 -200 -400 -220 -360 -250 C-300 -290 -220 -250 -150 -236 C-60 -230 20 -232 90 -214 C150 -222 200 -270 240 -340 C270 -400 280 -470 270 -520 C266 -540 260 -556 250 -560 Z';

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    {/* тень снизу и светлое брюхо */}
    <path d="M-480 -330 C-380 -320 -250 -290 -100 -280 C20 -276 120 -290 260 -330 L260 -150 L-480 -150 Z" fill={L.shade} />
    <path d="M-360 -236 C-300 -300 -180 -306 -60 -296 C20 -290 80 -298 140 -318 C110 -250 60 -226 20 -226 C-60 -222 -150 -226 -220 -236 C-280 -244 -330 -236 -360 -236 Z" fill={L.light} />
    {/* лопатка и бедро */}
    <path d="M-330 -470 C-300 -420 -290 -360 -300 -300" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M60 -470 C80 -420 84 -360 70 -300" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M-420 -440 C-380 -470 -300 -486 -200 -488" stroke="#e8bb6a" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.7} />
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

// грива-«воротник»: по часовой на экране
const MANE: Pt[] = [[110, -500], [150, -566], [210, -606], [274, -612], [322, -586], [344, -540], [348, -490], [366, -430], [356, -376], [320, -330], [262, -296], [200, -292], [150, -322], [118, -380], [104, -440]];

const jawPt = (q: Pt, a: number): Pt => {
  const r = (a * Math.PI) / 180, x = q[0] - 304, y = q[1] + 432;
  return [304 + x * Math.cos(r) - y * Math.sin(r), -432 + x * Math.sin(r) + y * Math.cos(r)];
};
const Head: React.FC<{p: QuadPose}> = ({p}) => {
  const ja = p.jaw * 32;
  return (
    <g transform={`rotate(${p.head} 250 -470)`}>
      {/* грива */}
      <Union d={[fur(MANE, 34, 22, true, 11)]} fill={L.mane}>
        <path d="M180 -560 q20 60 6 130 M230 -580 q24 70 10 150 M140 -470 q16 50 4 110 M290 -380 q-10 40 -40 70" stroke={L.maneHi} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M200 -420 q14 50 0 100 M250 -440 q16 50 -4 110" stroke={L.maneS} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
      </Union>
      {/* пасть изнутри и нижняя челюсть */}
      {ja > 2 && <path d={`M304 -432 L380 -434 L${f2(jawPt([370, -424], ja))} Z`} fill={L.mouth} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />}
      <g transform={`rotate(${ja} 304 -432)`}>
        <Union d={['M300 -432 L374 -430 C372 -410 362 -396 344 -394 C324 -394 308 -404 300 -418 Z']} fill={L.light} />
      </g>
      {/* дальнее ухо */}
      <path d="M262 -580 C262 -606 284 -616 298 -600 C300 -588 294 -578 286 -574 Z" fill={L.far} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
      {/* череп с мордой */}
      <Union d={['M236 -548 C250 -584 296 -596 330 -572 C350 -556 362 -526 380 -506 C398 -494 410 -478 406 -462 C402 -446 386 -440 376 -432 L300 -428 C268 -446 244 -480 238 -514 Z']} fill={L.base}>
        <path d="M330 -500 C352 -500 380 -490 404 -470 C406 -452 390 -440 376 -432 L320 -430 C312 -450 314 -480 330 -500 Z" fill={L.light} />
        <path d="M290 -586 C320 -584 348 -560 362 -530" stroke={L.shade} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
        {[[352, -462], [364, -456], [356, -448], [370, -464]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill="#7a5a3a" />)}
      </Union>
      {/* нос и рот */}
      <path d="M384 -484 C394 -488 406 -482 408 -472 C404 -462 396 -458 390 -458 C384 -466 380 -476 384 -484 Z" fill={L.nose} />
      <path d="M394 -458 C392 -446 382 -438 368 -436 M394 -458 C386 -448 372 -444 356 -446" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* глаз */}
      {p.blink ? <path d="M306 -524 q14 6 28 -2" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" /> : (
        <g>
          <path d="M304 -524 Q320 -538 336 -524 Q320 -514 304 -524 Z" fill={L.eye} stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
          <circle cx={321} cy={-525} r={4.5} fill="#140c08" /><circle cx={323} cy={-527} r={1.6} fill="#fff6e0" />
        </g>
      )}
      <path d="M300 -540 q20 -10 42 2" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M336 -518 C344 -506 348 -494 346 -482" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* ближнее ухо */}
      <g transform={`rotate(${p.ear ?? 0} 246 -566)`}>
        <Union d={['M226 -560 C220 -592 244 -608 262 -594 C270 -582 266 -568 258 -562 Z']} fill={L.base}>
          <path d="M234 -566 C232 -586 246 -594 256 -586 C260 -578 256 -570 250 -566 Z" fill={L.earIn} />
        </Union>
      </g>
    </g>
  );
};

export const LION: Species = {
  id: 'lion', torso: TORSO, center: [-120, -390],
  colors: {base: L.base, far: L.far},
  sh: [80, -380], shF: [150, -372], hp: [-370, -400], hpF: [-290, -394],
  rest: {hn: -390, fn: 156, hf: -250, ff: 91},
  fore: {l1: 172, l2: 168, w: [140, 86, 78, 56, 54, 50], bulge: [12, 22, 10, 4], off: [-4, -70], foot: 'paw', fw: 104, fh: 42},
  hind: {l1: 196, l2: 150, w: [206, 96, 72, 48, 46, 44], bulge: [28, 34, 4, 12], off: [-50, -110], foot: 'paw', fw: 98, fh: 40},
  body: Body, tail: Tail, head: Head,
  gait: {T: 1.25, S: 300, liftH: 40, liftF: 50},
};
