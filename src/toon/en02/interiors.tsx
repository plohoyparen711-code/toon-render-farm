// Ролик 2 — читаемые интерьеры (отзыв 25.11: «внутри хижины не понятно»): костяная хижина изнутри, чум изнутри, пещера.
import React from 'react';
import {random} from 'remotion';
import {INK, SW} from '../HepuTest';
import {StoneLamp} from './bits';

const Glow: React.FC<{id: string; x: number; y: number; r: number; c: string; o: number}> = ({id, x, y, r, c, o}) => (
  <g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></g>
);

// очаг: кольцо камней, угли/огонь, дым к дымовому отверстию
export const Hearth: React.FC<{f: number; s?: number; flame?: number}> = ({f, s = 1, flame = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={170} ry={46} fill="#3a2a1e" stroke={INK} strokeWidth={6} />
    {Array.from({length: 11}, (_, i) => { const a = (i / 11) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 160} cy={Math.sin(a) * 40} rx={34} ry={22} fill={['#8d8c96', '#7a7984', '#9a98a2'][i % 3]} stroke={INK} strokeWidth={5} />; })}
    {[[-40, -6], [10, 2], [44, -4]].map(([x, y], i) => <ellipse key={`e${i}`} cx={x} cy={y} rx={30} ry={12} fill="#d9472b" stroke={INK} strokeWidth={4} />)}
    {flame > 0 && <g transform={`scale(${0.7 * flame})`}>
      <path d={`M 0 ${-200 + Math.sin(f / 3) * 10} C 60 -130 90 -60 66 -10 C 44 20 -44 20 -66 -10 C -90 -60 -50 -110 -30 -150 C -16 -110 -6 -110 0 ${-200 + Math.sin(f / 3) * 10} Z`} fill="#f08a3a" stroke={INK} strokeWidth={6} />
      <path d={`M 6 ${-130 + Math.sin(f / 2.5) * 8} C 44 -84 52 -40 30 -12 L -30 -12 C -48 -46 -22 -84 6 ${-130 + Math.sin(f / 2.5) * 8} Z`} fill="#ffd24a" />
    </g>}
  </g>
);

const Smoke: React.FC<{f: number; x: number; y: number; to: number}> = ({f, x, y, to}) => (
  <g>{Array.from({length: 7}, (_, i) => {
    const k = ((f + i * 12) % 84) / 84;
    return <circle key={i} cx={x + Math.sin(k * 6 + i) * 30} cy={y - k * (y - to)} r={20 + k * 40} fill="#d9d4cc" opacity={0.35 * (1 - k)} />;
  })}</g>
);

const Mitten: React.FC<{x: number; y: number; r: number; c: string}> = ({x, y, r, c}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} strokeLinejoin="round"><path d="M -24 0 L -26 60 C -28 90 26 90 26 60 L 24 0 Z" fill={c} stroke={INK} strokeWidth={5} /><path d="M -26 40 C -46 36 -50 10 -34 6" fill={c} stroke={INK} strokeWidth={5} /><path d="M -26 0 L 26 0" stroke="#f1e4c8" strokeWidth={12} /></g>
);

// костяная хижина изнутри. light: 'morning' — дневной свет из двери, 'night' — только очаг и светильник
export const HutInterior: React.FC<{f: number; light?: 'morning' | 'night'; lamp?: boolean; hearthX?: number}> = ({f, light = 'morning', lamp = true, hearthX = 1080}) => {
  const night = light === 'night';
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill={night ? '#1a100a' : '#2e2016'} />
      {/* стены из шкур: панели с швами */}
      {Array.from({length: 9}, (_, i) => {
        const x0 = -200 + i * 270;
        return <path key={i} d={`M ${x0} 1300 C ${x0 + 20} 700 ${x0 + 100} 300 ${960 + (x0 - 960) * 0.18} 40 L ${960 + (x0 + 270 - 960) * 0.18} 40 C ${x0 + 370} 300 ${x0 + 290} 700 ${x0 + 270} 1300 Z`}
          fill={['#7a5a3c', '#6e5034', '#86643f'][i % 3]} stroke="#3a2414" strokeWidth={6} />;
      })}
      {Array.from({length: 9}, (_, i) => <path key={`st${i}`} d={`M ${-200 + i * 270} 1300 C ${-180 + i * 270} 700 ${-100 + i * 270} 300 ${960 + (-200 + i * 270 - 960) * 0.18} 40`} fill="none" stroke="#c9a26c" strokeWidth={4} strokeDasharray="14 12" />)}
      {/* рёбра из бивней */}
      {[-1, 1].map((sd) => [0, 1, 2].map((j) => {
        const bx = 960 + sd * (300 + j * 300);
        const d = `M ${bx} 1300 C ${bx + sd * 60} 700 ${960 + sd * (120 + j * 60)} 200 ${960 + sd * 20} 30`;
        return <g key={`${sd}${j}`}><path d={d} fill="none" stroke={INK} strokeWidth={54} strokeLinecap="round" /><path d={d} fill="none" stroke="#efe2c2" strokeWidth={36} strokeLinecap="round" /><path d={d} fill="none" stroke="#d6c7a0" strokeWidth={10} strokeLinecap="round" transform={`translate(${sd * 8} 0)`} /></g>;
      }))}
      {/* дымовое отверстие и луч */}
      <ellipse cx={960} cy={40} rx={90} ry={30} fill={night ? '#1d2a4a' : '#cfe2f0'} stroke={INK} strokeWidth={6} />
      {!night && <path d="M 900 50 L 1020 50 L 1180 900 L 760 900 Z" fill="#fff6d6" opacity={0.12} />}
      {/* вход: полог, за ним улица */}
      <path d="M 1640 1300 L 1640 640 C 1640 540 1840 540 1840 640 L 1840 1300 Z" fill={night ? '#22305a' : '#e8f0f8'} stroke={INK} strokeWidth={SW} />
      {!night && <path d="M 1660 900 C 1720 880 1800 890 1830 900 L 1830 1300 L 1660 1300 Z" fill="#ffffff" />}
      <path d="M 1640 640 C 1640 540 1740 540 1760 560 L 1700 1300 L 1640 1300 Z" fill="#8a6238" stroke={INK} strokeWidth={6} />
      {!night && <path d="M 1840 1300 L 1500 1300 L 1640 900 Z" fill="#fff6d6" opacity={0.15} />}
      {/* верёвка с сохнущими варежками и мешочками */}
      <path d="M 260 360 Q 700 440 1180 360" fill="none" stroke="#5a3a22" strokeWidth={6} />
      <Mitten x={420} y={390} r={6} c="#8a6238" /><Mitten x={520} y={404} r={-4} c="#6e4c2e" />
      <g transform="translate(700 416)"><path d="M -30 0 C -50 60 50 60 30 0 Z" fill="#a8763f" stroke={INK} strokeWidth={5} /><path d="M -30 0 L 30 0" stroke="#5a3a22" strokeWidth={8} /></g>
      <g transform="translate(860 410)">{[-16, 0, 16].map((x) => <path key={x} d={`M ${x} 0 l ${x * 0.3} 60`} stroke="#6f9a52" strokeWidth={8} strokeLinecap="round" />)}</g>
      <Mitten x={1020} y={396} r={8} c="#9a7647" />
      {/* копьё и копьеметалка у стены */}
      <path d="M 300 1180 L 380 520" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M 300 1180 L 380 520" stroke="#8a5a2c" strokeWidth={9} strokeLinecap="round" />
      <path d="M 380 520 L 370 470 L 396 500 Z" fill="#8e9aa3" stroke={INK} strokeWidth={5} />
      {/* лежанка с мехами */}
      <path d="M 80 1300 L 80 960 C 200 900 560 900 700 960 L 700 1300 Z" fill="#5a4030" stroke={INK} strokeWidth={SW} />
      <path d="M 60 980 C 200 900 560 900 720 980 C 700 1040 120 1060 60 980 Z" fill="#a8763f" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 10}, (_, i) => <path key={`fr${i}`} d={`M ${110 + i * 58} ${960 + (i % 2) * 18} q 12 22 2 42`} fill="none" stroke="#7a5228" strokeWidth={7} strokeLinecap="round" />)}
      <path d="M 120 1000 C 260 970 420 980 560 1010 C 520 1050 160 1060 120 1000 Z" fill="#e8dcc4" stroke={INK} strokeWidth={5} />
      {/* полка со светильником */}
      <path d="M 1300 760 L 1560 740 L 1560 770 L 1300 790 Z" fill="#efe2c2" stroke={INK} strokeWidth={6} />
      {lamp && <g transform="translate(1430 740) scale(0.6)"><StoneLamp f={f} /></g>}
      {lamp && <Glow id="hiLamp" x={1430} y={680} r={360} c="#ffb860" o={night ? 0.6 : 0.3} />}
      {/* пол */}
      <path d="M -200 1300 L -200 1080 C 400 1060 1500 1060 2200 1080 L 2200 1300 Z" fill="#4a3424" stroke={INK} strokeWidth={6} />
      {Array.from({length: 14}, (_, i) => <path key={`fl${i}`} d={`M ${random(`hfx${i}`) * 2000} ${1100 + random(`hfy${i}`) * 140} q 20 -6 40 0`} fill="none" stroke="#6a4a34" strokeWidth={5} strokeLinecap="round" />)}
      <Glow id="hiFire" x={hearthX} y={1000} r={night ? 820 : 600} c="#ffa84a" o={night ? 0.55 : 0.35} />
      <Smoke f={f} x={hearthX} y={940} to={60} />
      <g transform={`translate(${hearthX} 1110)`}><Hearth f={f} flame={1} /></g>
    </g>
  );
};

// чум изнутри: шесты сходятся вверху, светлые шкуры, свет через дымоход, рабочая шкура на полу
export const TentInterior: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#8a6a4a" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-200 + i * 400} 1300 L 960 -60 L ${-200 + (i + 1) * 400} 1300 Z`} fill={['#c9a26c', '#b8925e', '#d4ae78'][i % 3]} stroke="#5a3a22" strokeWidth={5} />)}
    {Array.from({length: 9}, (_, i) => <path key={`p${i}`} d={`M ${-260 + i * 300} 1300 L ${930 + i * 8} -80`} stroke={INK} strokeWidth={24} strokeLinecap="round" />)}
    {Array.from({length: 9}, (_, i) => <path key={`q${i}`} d={`M ${-260 + i * 300} 1300 L ${930 + i * 8} -80`} stroke="#7a5228" strokeWidth={12} strokeLinecap="round" />)}
    <path d="M 900 -60 L 1020 -60 L 1200 1100 L 720 1100 Z" fill="#fff6d6" opacity={0.18} />
    <path d="M -200 1300 L -200 1020 C 500 990 1400 990 2200 1020 L 2200 1300 Z" fill="#6a5038" stroke={INK} strokeWidth={6} />
    <path d="M 420 1080 C 600 1030 1300 1030 1500 1080 C 1450 1160 480 1170 420 1080 Z" fill="#a8763f" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 12}, (_, i) => <path key={`s${i}`} d={`M ${520 + i * 80} 1070 l 10 30`} stroke="#5a3a22" strokeWidth={5} />)}
    <g transform="translate(1580 1060)"><path d="M -60 0 C -60 -50 60 -50 60 0 Z" fill="#8d8c96" stroke={INK} strokeWidth={5} /><path d="M -40 -20 l 80 -60" stroke="#efe2c2" strokeWidth={12} strokeLinecap="round" /></g>
    <Glow id="tiLight" x={960} y={700} r={700} c="#fff1c4" o={0.25} />
  </g>
);

// стена пещеры при свете факела
export const CaveWall: React.FC<{f: number; torchX?: number}> = ({f, torchX = 1680}) => {
  const flick = 0.85 + 0.15 * Math.sin(f / 2.3) * Math.sin(f / 3.7);
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#a8805a" />
      {Array.from({length: 22}, (_, i) => <path key={i} d={`M ${random(`cwx${i}`) * 2100 - 90} ${random(`cwy${i}`) * 1000} c 80 -30 160 30 260 0`} fill="none" stroke="#8c6644" strokeWidth={10} strokeLinecap="round" />)}
      <defs><radialGradient id="cwG" cx={torchX / 1920} cy="0.45" r="0.8"><stop offset="0" stopColor="#ffc070" stopOpacity="0.5" /><stop offset="0.5" stopColor="#5a3420" stopOpacity="0.2" /><stop offset="1" stopColor="#140a04" stopOpacity="0.85" /></radialGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#cwG)" opacity={flick} />
      <path d="M -200 1300 L -200 940 C 300 900 1200 960 2200 920 L 2200 1300 Z" fill="#4a3020" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${torchX} 560)`}>
        <path d="M -10 0 L 10 0 L 6 200 L -6 200 Z" fill="#6a4a2a" stroke={INK} strokeWidth={5} />
        <path d={`M 0 ${-90 + Math.sin(f / 3) * 8} C 30 -50 36 -20 20 0 L -20 0 C -36 -20 -30 -50 0 ${-90 + Math.sin(f / 3) * 8} Z`} fill="#f08a3a" stroke={INK} strokeWidth={5} />
        <path d="M 0 -50 C 12 -30 12 -14 6 0 L -6 0 C -12 -14 -10 -30 0 -50 Z" fill="#ffe36b" />
      </g>
    </g>
  );
};
