// Бизон (Bison antiquus), кодом (12-04). Пропорции сняты с эталона P7 по сетке: высокий горб, лохматая грива
// на передней половине, голова низко, короткие рога вверх, тонкие ноги с копытами, хвост с кисточкой.
import React from 'react';
import {Species, QuadPose, Union, fur, jag, Pt, OUTLINE} from './quad';

const B = {base: '#5c4031', far: '#3f2c22', shade: '#4b3427', hi: '#73513a', mane: '#7c5335', maneHi: '#a0703f', maneS: '#5f3e27',
  face: '#5a3a27', beard: '#3f291c', muzzle: '#2e2420', horn: '#3d3936', hornHi: '#77706a', hornFar: '#2a2725', leg: '#4c3527'};

const TORSO = 'M205 -575 C150 -622 80 -646 20 -643 C-60 -639 -140 -601 -220 -586 C-320 -569 -390 -546 -415 -506 C-440 -462 -441 -382 -426 -322 C-402 -292 -342 -301 -291 -306 C-201 -281 -121 -263 -41 -259 C20 -256 60 -232 120 -238 C180 -250 236 -290 244 -380 C250 -450 236 -530 205 -575 Z';

const Body: React.FC<{p: QuadPose; id: string}> = () => (
  <g>
    <path d="M-480 -420 C-330 -400 -150 -330 40 -300 L40 -200 L-480 -200 Z" fill={B.shade} />
    <path d="M-415 -506 C-390 -546 -320 -569 -220 -586 C-140 -601 -60 -639 20 -643 L20 -620 C-60 -616 -140 -580 -220 -566 C-320 -550 -380 -530 -405 -496 Z" fill={B.hi} opacity={0.8} />
    <path d="M-330 -470 C-300 -420 -290 -370 -300 -320" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.55} />
    <path d={jag([[-280, -306], [-220, -290], [-160, -276], [-100, -266]], 10)} stroke={OUTLINE} strokeWidth={3} fill="none" opacity={0.6} />
  </g>
);

// лохматая грива на передней половине — поверх ближних ног (верх передней ноги прячется под ней)
const MANE: Pt[] = [[-50, -600], [0, -640], [60, -656], [120, -650], [175, -625], [215, -590], [240, -545], [250, -480], [250, -410], [240, -340], [220, -290], [190, -250], [150, -222], [100, -205], [50, -200], [10, -212], [-10, -250], [0, -300], [-20, -350], [-10, -400], [-30, -450], [-20, -500], [-45, -550]];
const OverLegs: React.FC<{p: QuadPose}> = () => (
  <g>
    <Union d={[fur(MANE, 24, 13)]} fill={B.mane} />
    {/* пряди */}
    <path d="M20 -610 q30 40 20 90 M80 -620 q24 50 10 110 M140 -596 q20 50 4 110 M40 -470 q24 50 10 120 M110 -470 q18 60 4 130 M180 -460 q16 50 0 120 M-10 -520 q20 50 6 120" stroke={B.maneHi} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />
    <path d="M60 -300 q14 40 0 80 M130 -320 q10 40 -6 84 M190 -340 q6 40 -10 70" stroke={B.maneS} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

const Tail: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.tail} -415 -495)`}>
    <Union d={['M-412 -505 C-438 -474 -452 -420 -454 -360 C-455 -336 -450 -320 -446 -310 L-430 -312 C-432 -350 -428 -420 -402 -484 Z']} fill={B.base} />
    <Union d={[fur([[-450, -350], [-428, -352], [-418, -300], [-424, -262], [-444, -250], [-466, -268], [-470, -310]], 10, 6, true, 5)]} fill={B.beard} />
  </g>
);

const Head: React.FC<{p: QuadPose}> = ({p}) => (
  <g transform={`rotate(${p.head} 200 -440)`}>
    {/* борода под мордой */}
    <Union d={[fur([[240, -360], [290, -330], [335, -318], [346, -270], [332, -222], [300, -206], [268, -222], [246, -262], [232, -310]], 13, 7, true, 7)]} fill={B.beard} />
    {/* дальний рог */}
    <path d="M330 -548 C342 -576 344 -602 332 -622 C354 -602 362 -572 350 -540 Z" fill={B.hornFar} stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
    {/* голова */}
    <Union d={['M200 -560 C245 -585 305 -565 335 -530 C370 -490 392 -440 398 -390 C402 -350 396 -318 376 -304 C356 -294 334 -298 318 -308 C296 -318 270 -340 250 -370 C225 -405 205 -460 200 -510 Z']} fill={B.face} />
    {/* шапка шерсти на лбу */}
    <Union d={[fur([[185, -570], [230, -598], [290, -590], [335, -560], [355, -515], [340, -478], [300, -468], [262, -474], [230, -470], [205, -445], [190, -480], [180, -525]], 13, 7, true, 9)]} fill={B.mane}>
      <path d="M250 -570 q14 30 6 60 M290 -560 q12 30 2 62 M222 -548 q10 24 2 50" stroke={B.maneHi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />
    </Union>
    {/* морда */}
    <path d="M360 -402 C386 -400 401 -372 401 -346 C401 -318 389 -302 370 -300 C350 -300 340 -318 342 -346 C344 -372 348 -400 360 -402 Z" fill={B.muzzle} />
    <ellipse cx={388} cy={-354} rx={6} ry={9} fill="#120d0b" />
    <path d="M372 -312 C360 -308 346 -310 336 -316" stroke="#7a6a60" strokeWidth={3} fill="none" strokeLinecap="round" />
    {/* глаз */}
    {p.blink ? <path d="M306 -410 q12 6 24 0" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" /> : (
      <g><ellipse cx={318} cy={-410} rx={10} ry={8} fill="#1b110b" stroke={OUTLINE} strokeWidth={2.5} /><circle cx={321} cy={-413} r={2.5} fill="#f3e7d4" /></g>
    )}
    <path d="M302 -424 q16 -8 32 0" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    {/* ухо */}
    <g transform={`rotate(${p.ear ?? 0} 238 -462)`}>
      <Union d={['M240 -470 C216 -482 196 -472 188 -456 C204 -446 226 -450 242 -458 Z']} fill={B.beard} />
    </g>
    {/* ближний рог */}
    <path d="M250 -512 C222 -540 222 -592 260 -612 C248 -586 250 -554 274 -528 Z" fill={B.horn} stroke={OUTLINE} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M244 -540 C240 -566 244 -586 256 -600" stroke={B.hornHi} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

export const BISON: Species = {
  id: 'bison', torso: TORSO, center: [-90, -430],
  colors: {base: B.base, far: B.far},
  sh: [60, -360], shF: [140, -350], hp: [-350, -420], hpF: [-282, -410],
  rest: {hn: -405, fn: 52, hf: -276, ff: 132},
  fore: {l1: 130, l2: 128, w: [130, 92, 66, 46, 44, 40], bulge: [10, 20, 8, 4], off: [-4, -130], foot: 'hoof', fw: 72, fh: 38},
  hind: {l1: 152, l2: 142, w: [210, 100, 84, 50, 46, 40], bulge: [30, 40, 4, 14], off: [-30, -170], foot: 'hoof', fw: 72, fh: 38},
  body: Body, overLegs: OverLegs, tail: Tail, head: Head,
  gait: {T: 1.5, S: 250, liftH: 30, liftF: 40},
};
