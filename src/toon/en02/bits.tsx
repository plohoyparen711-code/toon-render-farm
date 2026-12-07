// Ролик 2 «Surviving the Ice Age» — общие рисованные элементы: ночной фон, костёр, волк→собака, бизон,
// игла, вошь, флейта, светильник, следы, сушилка для мяса, мелкие иконки. Всё в стиле набора kit (толстый контур INK).
import React from 'react';
import {random} from 'remotion';
import {INK, SW, cl} from '../HepuTest';
import {mix} from '../en01/shots1';

/* ---------- ночь в снегах ---------- */

export const NightBg: React.FC<{f: number; len?: number; wind?: number; moon?: boolean; glow?: number; aurora?: boolean}> = ({f, len = 300, wind = 0, moon = true, glow = 0, aurora = false}) => {
  const t = 0 * (f / len); // фон неподвижен: медленный сдвиг слоёв давал ощущение, что всё «плывёт» (отзыв 25.11)
  return (
    <g>
      <defs>
        <linearGradient id="nbSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1530" /><stop offset="0.7" stopColor="#2b3f6e" /><stop offset="1" stopColor="#4a5f8e" /></linearGradient>
        <radialGradient id="nbGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffb860" stopOpacity="0.55" /><stop offset="1" stopColor="#ffb860" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#nbSky)" />
      {Array.from({length: 70}, (_, i) => {
        const x = random(`nsx${i}`) * 2100 - 90, y = random(`nsy${i}`) * 560;
        const tw = 0.5 + 0.5 * Math.sin(f / (8 + (i % 5)) + i);
        return <circle key={i} cx={x} cy={y} r={1.5 + random(`nsr${i}`) * 3} fill="#fff6d6" opacity={0.4 + tw * 0.6} />;
      })}
      {aurora && [0, 1, 2].map((i) => {
        const y = 200 + i * 90, w = Math.sin(f / 40 + i) * 60;
        return <path key={`au${i}`} d={`M -200 ${y + w} C 300 ${y - 120 - w} 700 ${y + 120 + w} 1100 ${y - w} C 1500 ${y - 140 + w} 1800 ${y + 60} 2200 ${y - 40 - w}`} fill="none"
          stroke={['#5ef2b0', '#6ad6f0', '#b88af2'][i]} strokeWidth={70 - i * 16} strokeLinecap="round" opacity={0.28 + 0.1 * Math.sin(f / 15 + i * 2)} />;
      })}
      {moon && <g transform={`translate(${1560 - 10 * t} 210)`}><circle r={150} fill="#fff6d6" opacity={0.12} /><circle r={74} fill="#fff1c4" stroke={INK} strokeWidth={5} /><circle cx={-20} cy={-14} r={14} fill="#e8d9a8" /><circle cx={22} cy={20} r={10} fill="#e8d9a8" /></g>}
      <g transform={`translate(${-14 * t} 0)`}>
        <path d="M -200 700 C 100 600 360 620 620 660 C 900 590 1200 600 1480 650 C 1700 600 1950 610 2200 650 L 2200 760 L -200 760 Z" fill="#3e5486" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <g transform={`translate(${-34 * t} 0)`}>
        <path d="M -200 1300 L -200 740 C 300 700 800 760 1300 720 C 1700 692 2000 730 2200 720 L 2200 1300 Z" fill="#c7d3ea" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -200 1300 L -200 900 C 400 870 900 920 1500 890 C 1800 878 2000 890 2200 886 L 2200 1300 Z" fill="#dde6f5" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-100 + i * 260} ${800 + (i % 3) * 90} q 60 -18 120 0`} fill="none" stroke="#9fb0d2" strokeWidth={5} strokeLinecap="round" />)}
      </g>
      {glow > 0 && <ellipse cx={960} cy={880} rx={900} ry={520} fill="url(#nbGlow)" opacity={glow} />}
      {Array.from({length: 46}, (_, i) => {
        const sp = 1 + random(`nfv${i}`) * 1.4 + wind * 3;
        const x = (random(`nfx${i}`) * 2300 + f * sp * (0.5 + wind * 4)) % 2300 - 180;
        const y = (random(`nfy${i}`) * 1200 + f * sp * 1.8) % 1200 - 60;
        return <circle key={i} cx={x} cy={y} r={2.5 + random(`nfr${i}`) * 4} fill="#ffffff" stroke={INK} strokeWidth={1.5} />;
      })}
      {wind > 0 && Array.from({length: 7}, (_, i) => {
        const ph = ((f * (6 + i) + i * 300) % 2600) - 400;
        return <path key={`g${i}`} d={`M ${ph} ${180 + i * 120} q 120 -40 240 0 q 60 20 120 -10`} fill="none" stroke="#e8f0ff" strokeWidth={6} strokeLinecap="round" opacity={0.7 * wind} />;
      })}
    </g>
  );
};

/* ---------- костёр (дрова или кости) ---------- */

export const Campfire: React.FC<{f: number; s?: number; bones?: boolean; size?: number}> = ({f, s = 1, bones = false, size = 1}) => {
  const fl = (k: number, a: number) => Math.sin(f / a + k) * 10;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={0} rx={220} ry={40} fill="#000" opacity={0.18} />
      {(bones
        ? [[-110, -10, -14], [110, -14, 12], [-20, -4, 4]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M -110 0 L 110 0" stroke={INK} strokeWidth={44} strokeLinecap="round" />
            <path d="M -110 0 L 110 0" stroke="#efe2c2" strokeWidth={28} strokeLinecap="round" />
            {[-118, 118].map((xx) => <g key={xx}><circle cx={xx} cy={-14} r={22} fill="#efe2c2" stroke={INK} strokeWidth={6} /><circle cx={xx} cy={14} r={22} fill="#efe2c2" stroke={INK} strokeWidth={6} /></g>)}
          </g>))
        : [[-90, -8, -16], [90, -10, 16], [0, -2, 2]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-120} y={-20} width={240} height={40} rx={18} fill="#7a4b26" stroke={INK} strokeWidth={6} /><circle cx={120} cy={0} r={16} fill="#c9935a" stroke={INK} strokeWidth={5} /></g>)))}
      <g transform={`scale(${size})`}>
        <path d={`M 0 ${-260 + fl(0, 3)} C 80 -170 120 -90 90 -20 C 60 20 -60 20 -90 -20 C -120 -90 -70 -150 -40 ${-190 + fl(1, 4)} C -20 -140 -10 -140 0 ${-260 + fl(0, 3)} Z`} fill="#f08a3a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d={`M 10 ${-170 + fl(2, 2.5)} C 60 -110 70 -50 40 -14 L -40 -14 C -64 -60 -30 -110 10 ${-170 + fl(2, 2.5)} Z`} fill="#ffd24a" />
        <path d={`M 4 ${-100 + fl(3, 2)} C 24 -70 26 -40 14 -16 L -14 -16 C -24 -40 -14 -70 4 ${-100 + fl(3, 2)} Z`} fill="#fff6d6" />
      </g>
      {Array.from({length: 8}, (_, i) => {
        const k = ((f + i * 11) % 60) / 60;
        return <circle key={i} cx={Math.sin(i * 2.1 + f / 9) * 60 * k + (i - 4) * 8} cy={-120 - k * 320} r={6 * (1 - k) + 2} fill="#ffd24a" opacity={1 - k} />;
      })}
    </g>
  );
};

/* ---------- волк → собака (dog 0..1) ---------- */

export const Wolf: React.FC<{f: number; id: string; dog?: number; walk?: boolean; sleep?: boolean; wag?: boolean; look?: number}> = ({f, id, dog = 0, walk = false, sleep = false, wag = false, look = 0}) => {
  const body = mix('#7d8590', '#c58a4e', dog), sh = mix('#5b6270', '#99643a', dog), belly = mix('#c9ced6', '#f1d7ad', dog);
  const step = walk ? Math.sin(f / 4 + id.length) : 0;
  const tail = wag ? Math.sin(f / 2) * 18 : 0;
  if (sleep) {
    return (
      <g strokeLinejoin="round">
        <ellipse cx={0} cy={-60} rx={170} ry={66} fill={body} stroke={INK} strokeWidth={SW} />
        <path d="M 150 -60 C 200 -20 120 0 60 -10" fill={body} stroke={INK} strokeWidth={SW} />
        <ellipse cx={-120} cy={-70} rx={64} ry={50} fill={body} stroke={INK} strokeWidth={SW} />
        <path d="M -150 -112 L -136 -150 L -116 -116 Z" fill={sh} stroke={INK} strokeWidth={5} />
        <path d="M -150 -74 q 14 8 28 0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <text x={-60} y={-160 - (f % 40)} fontSize={44} fontFamily="'Caveat', cursive" fontWeight={700} fill="#fff4dc" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={1 - (f % 40) / 40}>z</text>
      </g>
    );
  }
  const leg = (x: number, ph: number, c: string) => (
    <g key={x}>
      <path d={`M ${x} -120 L ${x + ph * 18} -10`} stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d={`M ${x} -120 L ${x + ph * 18} -10`} stroke={c} strokeWidth={20} strokeLinecap="round" />
    </g>
  );
  const earD = dog > 0.5
    ? 'M 108 -268 C 90 -250 86 -210 100 -196 C 116 -214 124 -240 108 -268 Z'
    : 'M 104 -262 L 118 -322 L 142 -262 Z';
  return (
    <g strokeLinejoin="round">
      <ellipse cx={0} cy={0} rx={170} ry={16} fill="#000" opacity={0.15} />
      {leg(-110, -step, sh)}{leg(60, step, sh)}
      <path transform={`rotate(${-10 + tail - dog * 30} -150 -150)`} d={dog > 0.5 ? 'M -150 -150 C -230 -200 -240 -280 -180 -290 C -200 -250 -190 -200 -140 -170 Z' : 'M -150 -150 C -230 -150 -280 -110 -300 -70 C -250 -90 -200 -110 -140 -130 Z'} fill={body} stroke={INK} strokeWidth={SW} />
      <path d="M -170 -140 C -170 -210 -60 -230 40 -220 C 120 -214 170 -190 170 -140 C 170 -100 120 -90 40 -92 C -60 -94 -170 -90 -170 -140 Z" fill={body} stroke={INK} strokeWidth={SW} />
      <path d="M -120 -100 C -40 -108 60 -110 140 -104 C 120 -92 40 -90 -120 -100 Z" fill={belly} />
      {leg(-70, step, body)}{leg(110, -step, body)}
      <g transform={`rotate(${look * 8} 140 -200)`}>
        <path d={earD} fill={sh} stroke={INK} strokeWidth={6} />
        <path d="M 90 -250 C 100 -290 190 -290 200 -246 L 270 -226 C 290 -220 290 -196 266 -190 L 190 -180 C 150 -174 100 -190 90 -250 Z" fill={body} stroke={INK} strokeWidth={SW} />
        <path d="M 200 -200 L 266 -192 C 250 -180 210 -176 196 -184 Z" fill={belly} />
        <ellipse cx={276} cy={-212} rx={14} ry={11} fill={INK} />
        <circle cx={176} cy={-240} r={13} fill="#fff8ea" stroke={INK} strokeWidth={4} />
        <circle cx={180 + dog * 2} cy={-240} r={6} fill={INK} />
        {dog > 0.5 && <path d="M 236 -186 C 240 -160 258 -156 262 -182" fill="#d24f5c" stroke={INK} strokeWidth={4} />}
      </g>
    </g>
  );
};

/* ---------- бизон ---------- */

export const Bison: React.FC<{f: number; id: string; walk?: boolean}> = ({f, id, walk}) => {
  const step = walk ? Math.sin(f / 5 + id.length) : 0;
  const leg = (x: number, ph: number, c: string) => <g key={x}><path d={`M ${x} -110 L ${x + ph * 16} -8`} stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d={`M ${x} -110 L ${x + ph * 16} -8`} stroke={c} strokeWidth={26} strokeLinecap="round" /></g>;
  return (
    <g strokeLinejoin="round">
      <ellipse cx={0} cy={0} rx={200} ry={18} fill="#000" opacity={0.15} />
      {leg(-120, -step, '#4a2c18')}{leg(80, step, '#4a2c18')}
      <path d="M -210 -140 C -240 -120 -250 -90 -232 -70" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M -200 -150 C -210 -220 -120 -250 -40 -246 C 40 -320 160 -320 190 -230 C 200 -170 170 -110 120 -100 L -170 -100 C -200 -104 -204 -130 -200 -150 Z" fill="#6b4024" stroke={INK} strokeWidth={SW} />
      <path d="M -40 -246 C 40 -320 160 -320 190 -230 C 200 -190 190 -150 160 -130 C 130 -200 60 -240 -40 -246 Z" fill="#4e2d17" />
      {leg(-80, step, '#6b4024')}{leg(120, -step, '#6b4024')}
      <path d="M 160 -240 C 220 -250 260 -200 250 -150 C 240 -120 200 -116 180 -130 C 150 -150 140 -220 160 -240 Z" fill="#4e2d17" stroke={INK} strokeWidth={SW} />
      <path d="M 186 -236 C 170 -270 196 -290 220 -280" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d="M 186 -236 C 170 -270 196 -290 220 -280" fill="none" stroke="#efe2c2" strokeWidth={8} strokeLinecap="round" />
      <circle cx={222} cy={-200} r={10} fill="#fff8ea" stroke={INK} strokeWidth={4} /><circle cx={225} cy={-200} r={5} fill={INK} />
      <path d="M 200 -140 C 210 -110 230 -110 236 -134" fill="#3a2010" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/* ---------- мелкие предметы ---------- */

// костяная игла с ушком (длина ~520, остриё справа)
export const Needle: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M -260 -18 C -280 -18 -290 18 -260 18 L 200 6 L 270 0 L 200 -6 Z" fill="#efe2c2" stroke={INK} strokeWidth={SW} />
    <path d="M -200 10 L 190 4" stroke="#cdbb8f" strokeWidth={6} strokeLinecap="round" />
    <ellipse cx={-236} cy={0} rx={16} ry={7} fill="#2a1408" />
  </g>
);

export const Louse: React.FC<{f: number; s?: number}> = ({f, s = 1}) => {
  const w = Math.sin(f / 3) * 8;
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((side) => [-40, 0, 40].map((y, i) => (
        <path key={`${side}${i}`} d={`M ${side * 50} ${y} q ${side * 50} ${-20 + w * (i % 2 ? 1 : -1)} ${side * 80} ${20}`} fill="none" stroke={INK} strokeWidth={12} />
      )))}
      <ellipse cx={0} cy={20} rx={70} ry={90} fill="#e3c08f" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2].map((i) => <path key={i} d={`M -60 ${10 + i * 30} q 60 14 120 0`} fill="none" stroke="#b88f5c" strokeWidth={6} />)}
      <circle cx={0} cy={-90} r={52} fill="#e3c08f" stroke={INK} strokeWidth={SW} />
      <circle cx={-20} cy={-98} r={16} fill="#fff8ea" stroke={INK} strokeWidth={4} /><circle cx={20} cy={-98} r={16} fill="#fff8ea" stroke={INK} strokeWidth={4} />
      <circle cx={-17} cy={-96} r={7} fill={INK} /><circle cx={23} cy={-96} r={7} fill={INK} />
      <path d="M -16 -66 Q 0 -54 16 -66" fill="none" stroke={INK} strokeWidth={5} />
      <path d="M -24 -136 q -20 -40 -40 -44 M 24 -136 q 20 -40 40 -44" fill="none" stroke={INK} strokeWidth={8} />
    </g>
  );
};

// флейта из кости с отверстиями (горизонтально, длина ~600)
export const Flute: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M -300 -30 C -310 -30 -316 30 -300 30 L 290 22 C 304 22 304 -22 290 -22 Z" fill="#efe2c2" stroke={INK} strokeWidth={SW} />
    <path d="M -280 14 L 280 10" stroke="#cdbb8f" strokeWidth={8} strokeLinecap="round" />
    {[-150, -60, 30, 120, 200].map((x) => <ellipse key={x} cx={x} cy={-4} rx={14} ry={10} fill="#2a1408" />)}
    <path d="M -296 -24 L -260 -2 L -296 22" fill="#d9c49a" stroke={INK} strokeWidth={5} />
  </g>
);

export const StoneLamp: React.FC<{f: number; s?: number}> = ({f, s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M -120 -40 C -120 30 120 30 120 -40 Z" fill="#9a8f84" stroke={INK} strokeWidth={SW} />
    <path d="M 110 -30 L 200 -16 C 214 -14 214 10 200 12 L 100 4 Z" fill="#8a7f74" stroke={INK} strokeWidth={SW} />
    <ellipse cx={0} cy={-40} rx={120} ry={22} fill="#e8c35a" stroke={INK} strokeWidth={6} />
    <path d={`M 0 ${-150 + Math.sin(f / 3) * 8} C 30 -110 34 -70 14 -48 L -14 -48 C -34 -70 -26 -110 0 ${-150 + Math.sin(f / 3) * 8} Z`} fill="#f08a3a" stroke={INK} strokeWidth={5} />
    <path d="M 0 -110 C 12 -90 12 -70 6 -52 L -6 -52 C -12 -70 -10 -90 0 -110 Z" fill="#ffe36b" />
  </g>
);

// отпечаток ступни (взрослый / детский), пальцы вперёд (вверх)
export const Foot: React.FC<{x: number; y: number; rot?: number; s?: number; op?: number}> = ({x, y, rot = 0, s = 1, op = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <path d="M -20 40 C -34 0 -30 -40 -8 -54 C 14 -60 30 -40 26 -10 C 24 14 22 40 -20 40 Z" fill="#8a6a48" stroke={INK} strokeWidth={4} />
    {[[-14, -72, 9], [2, -76, 8], [16, -72, 7], [26, -64, 6], [32, -52, 5]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#8a6a48" stroke={INK} strokeWidth={3} />)}
  </g>
);

export const MeatRack: React.FC<{f: number}> = ({f}) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M -260 0 L -230 -330 M 260 0 L 230 -330 M -250 -320 L 250 -320" stroke={INK} strokeWidth={26} />
    <path d="M -260 0 L -230 -330 M 260 0 L 230 -330 M -250 -320 L 250 -320" stroke="#8a5a2c" strokeWidth={13} />
    {[-170, -80, 10, 100, 180].map((x, i) => {
      const r = Math.sin(f / 9 + i) * 8;
      return <path key={x} transform={`rotate(${r} ${x} -320)`} d={`M ${x} -320 C ${x - 26} -260 ${x + 24} -210 ${x - 8} -150 C ${x + 20} -170 ${x + 34} -250 ${x + 22} -320 Z`} fill="#b8452f" stroke={INK} strokeWidth={6} />;
    })}
  </g>
);

export const Shell: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M 0 40 L -40 -10 C -30 -44 30 -44 40 -10 Z" fill="#f4d9c4" stroke={INK} strokeWidth={5} />
    {[-24, -8, 8, 24].map((x) => <path key={x} d={`M 0 36 L ${x} -30`} stroke="#c99a7a" strokeWidth={4} />)}</g>
);

// маленькая каменная фигурка (обобщённая, без копирования конкретной находки): голова с «косами», плечи, руки, широкие бёдра
export const Figurine: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={112} rx={70} ry={10} fill="#000" opacity={0.25} />
    <path d="M -18 -70 C -40 -60 -54 -30 -50 0 C -70 20 -74 60 -50 80 C -36 96 -20 108 -12 112 L 12 112 C 20 108 36 96 50 80 C 74 60 70 20 50 0 C 54 -30 40 -60 18 -70 Z" fill="#d9b47a" stroke={INK} strokeWidth={6} />
    <path d="M 30 -50 C 50 -30 56 0 46 30 C 60 50 60 80 40 100 L 20 108 C 40 80 44 40 30 10 C 40 -10 40 -30 30 -50 Z" fill="#b8925a" />
    <path d="M -44 -20 C -30 -10 -24 6 -20 20 M 44 -20 C 30 -10 24 6 20 20" fill="none" stroke={INK} strokeWidth={5} />
    <path d="M -26 40 Q 0 60 26 40" fill="none" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-96} r={30} fill="#c9a26c" stroke={INK} strokeWidth={6} />
    {[-112, -100, -88].map((y, i) => <path key={i} d={`M -26 ${y + 6} Q 0 ${y - 4} 26 ${y + 6}`} fill="none" stroke={INK} strokeWidth={4} />)}
  </g>
);

export const Fish: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M -60 0 C -30 -40 40 -40 60 0 C 40 40 -30 40 -60 0 Z" fill="#8fb8c9" stroke={INK} strokeWidth={6} />
    <path d="M 56 0 L 96 -30 L 92 30 Z" fill="#6f9aac" stroke={INK} strokeWidth={6} /><circle cx={-34} cy={-6} r={7} fill={INK} /></g>
);

export const Bird: React.FC<{f: number; s?: number}> = ({f, s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round"><ellipse cx={0} cy={0} rx={56} ry={34} fill="#9a8a7a" stroke={INK} strokeWidth={6} />
    <path d={`M -10 -10 C -30 ${-70 + Math.sin(f / 3) * 20} 30 ${-60 + Math.sin(f / 3) * 20} 26 -6 Z`} fill="#7a6a5a" stroke={INK} strokeWidth={6} />
    <circle cx={48} cy={-22} r={24} fill="#9a8a7a" stroke={INK} strokeWidth={6} /><path d="M 70 -24 L 96 -16 L 70 -10 Z" fill="#e0a82a" stroke={INK} strokeWidth={4} /><circle cx={54} cy={-26} r={5} fill={INK} /></g>
);

export const Brain: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -80 20 C -110 0 -100 -60 -60 -70 C -50 -100 0 -110 20 -86 C 60 -110 110 -80 100 -40 C 120 -10 100 40 60 40 C 40 60 -40 60 -80 20 Z" fill="#f2a7b0" stroke={INK} strokeWidth={SW} />
    <path d="M -50 -40 q 20 10 10 30 M 0 -70 q -10 30 20 40 M 50 -50 q -20 20 0 40 M -20 20 q 20 -10 40 4" fill="none" stroke="#c76b7a" strokeWidth={7} />
  </g>
);

// ледяная лунка с водой
export const IceHole: React.FC<{f: number}> = ({f}) => (
  <g><ellipse cx={0} cy={0} rx={130} ry={40} fill="#e9f6fb" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={4} rx={90} ry={24} fill="#3f7fa6" stroke={INK} strokeWidth={5} />
    <path d={`M -50 ${6 + Math.sin(f / 6) * 2} q 25 -6 50 0 q 25 6 50 0`} fill="none" stroke="#9fd3e6" strokeWidth={4} /></g>
);

// шкура на распорке
export const HideFrame: React.FC<{f: number}> = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M -190 0 L -170 -380 M 190 0 L 170 -380 M -180 -360 L 180 -360 M -180 -40 L 180 -40" stroke={INK} strokeWidth={22} /><path d="M -190 0 L -170 -380 M 190 0 L 170 -380 M -180 -360 L 180 -360 M -180 -40 L 180 -40" stroke="#8a5a2c" strokeWidth={11} />
    <path d="M -140 -330 C -60 -350 60 -350 140 -330 C 160 -240 150 -140 140 -70 C 60 -56 -60 -56 -140 -70 C -150 -160 -160 -240 -140 -330 Z" fill="#c9a26c" stroke={INK} strokeWidth={SW} />
    {[-110, -50, 10, 70, 120].map((x) => <path key={x} d={`M ${x} -330 L ${x * 1.25} -358 M ${x} -70 L ${x * 1.25} -44`} stroke="#5a3a22" strokeWidth={4} />)}
  </g>
);

export {cl};
