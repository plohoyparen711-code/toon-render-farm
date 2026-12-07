// 27.11 — пробные фоны ролика 4 в манере эталона + новые люди «Пеп»: лекция в Оксфорде, улица в сумерках,
// рынок Тлателолко, аптека 1826.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {PL, PK, PepLook} from '../pep';
import {Market} from './market4';
import {OL, DL, dk, lt, mx, Glow, Beam, Vignette, Room, Shelf, Win, Candle, HangLamp, Plant, Frame, Banner, Table, Book, Jar, SilDefs, FgCrowd, Who} from '../pb';

const R = (s: string) => random(s);
const CROWD: PepLook[] = [PL.student, PL.student2, {...PL.student, hair: '#2a2420', hat: 'none'}, {...PL.student2, hair: '#d8b070'}, PL.monk];

/* 1. Лекция: зал колледжа ночью, свечи, слушатели спиной на переднем плане */
export const Lecture: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#8a7660" floor="#5a4232" y={770} wainscot="#6a4a34" beams />
    {[-1, 1].map((sd) => <Win key={sd} id={`lw${sd}`} x={960 + sd * 560 - 90} y={190} w={180} h={330} arch night frame="#cfc2a8" />)}
    <Win id="lwc" x={860} y={150} w={200} h={380} arch night frame="#cfc2a8" />
    <Banner x={640} y={160} w={110} h={300} c="#7a2a2a" /><Banner x={1170} y={160} w={110} h={300} c="#2a3a6a" />
    <Shelf x={60} y={300} w={300} rows={4} seed="ls1" /><Shelf x={1560} y={300} w={300} rows={4} seed="ls2" />
    {/* кафедра */}
    <path d="M 870 770 L 900 600 L 1020 600 L 1050 770 Z" fill="#6a4630" stroke={PK} strokeWidth={OL} />
    <path d="M 880 600 L 1040 600 L 1050 570 L 870 570 Z" fill="#7a5236" stroke={PK} strokeWidth={OL - 1} />
    <path d="M 930 680 h 60" stroke={dk('#6a4630', 0.3)} strokeWidth={DL} />
    <Book x={960} y={572} s={0.9} />
    <Candle x={890} y={570} s={0.8} f={f} id="lc1" /><Candle x={1030} y={570} s={0.8} f={f} id="lc2" />
    <Who f={f} id="lmst" x={1150} y={780} s={0.78} look={PL.master} acts={[[0, 'talk'], [60, 'point'], [100, 'talk']]} facing={-1} />
    {/* скамьи и слушатели */}
    {[[930, 0.7]].map(([y, s], r) => <g key={r}>
      <rect x={120} y={(y as number) - 50} width={700} height={50} fill="#6a4630" stroke={PK} strokeWidth={OL - 1} />
      <rect x={1100} y={(y as number) - 50} width={700} height={50} fill="#6a4630" stroke={PK} strokeWidth={OL - 1} />
      {[250, 600, 1270, 1640].map((x, i) => <Who key={i} f={f + i * 5} id={`ls${r}${i}`} x={x + r * 40} y={(y as number) - 30} s={s as number} look={CROWD[(i + r) % CROWD.length]} act={i % 2 === 0 ? 'write' : 'idle'} back />)}
    </g>)}
    <Glow id="lmoon" x={960} y={300} r={420} c="#a8b8ff" k={0.18} />
    <FgCrowd f={f} xs={[180, 560, 1380, 1760]} y={1330} s={1.15} looks={CROWD} seed="lfg" />
  </g>
);

/* 2. Улица Оксфорда в сумерках: дома с фахверком, вывески, фонарь, повозка */
const House: React.FC<{x: number; w: number; h: number; wall: string; roof: string; lit: number; seed: string; door?: boolean; sign?: string}> = ({x, w, h, wall, roof, lit, seed, door, sign}) => {
  const y = 820, top = y - h, rh = w * 0.45;
  return <g>
    <path d={`M ${x - 20} ${top + 4} L ${x + w / 2} ${top - rh} L ${x + w + 20} ${top + 4} Z`} fill={roof} stroke={PK} strokeWidth={OL} strokeLinejoin="round" />
    {[0.33, 0.66].map((u) => <path key={u} d={`M ${x + w / 2 - (w / 2 + 20) * u} ${top - rh + rh * u} H ${x + w / 2 + (w / 2 + 20) * u}`} stroke={dk(roof, 0.25)} strokeWidth={DL} />)}
    <rect x={x + w * 0.66} y={top - rh * 0.85} width={36} height={rh * 0.6} fill="#8a5a46" stroke={PK} strokeWidth={DL + 1} />
    <rect x={x} y={top} width={w} height={h} fill={wall} stroke={PK} strokeWidth={OL} />
    {/* фахверк */}
    {[0.5].map((u) => <rect key={u} x={x} y={top + h * u - 8} width={w} height={14} fill="#5a3e2c" stroke={PK} strokeWidth={DL} />)}
    {[0, 0.5, 1].map((u) => <rect key={`v${u}`} x={x + u * (w - 14)} y={top} width={14} height={h} fill="#5a3e2c" stroke={PK} strokeWidth={DL} />)}
    <path d={`M ${x + 14} ${top + h * 0.5 - 8} L ${x + w * 0.5 - 4} ${top + 10}`} stroke="#5a3e2c" strokeWidth={11} />
    <path d={`M ${x + w - 14} ${top + h * 0.5 - 8} L ${x + w * 0.5 + 10} ${top + 10}`} stroke="#5a3e2c" strokeWidth={11} />
    {/* окна */}
    {[0.25, 0.75].map((u, i) => [0.27, 0.72].map((v, j) => { const on = R(`${seed}${i}${j}`) < lit; const cx = x + w * u, cy = top + h * v; if (door && j === 1 && i === 0) return null; return <g key={`${i}${j}`}>
      {on && <Glow id={`${seed}g${i}${j}`} x={cx} y={cy} r={120} k={0.4} />}
      <rect x={cx - 34} y={cy - 40} width={68} height={80} fill={on ? '#f6d68a' : '#2c3250'} stroke={PK} strokeWidth={DL + 1} />
      <path d={`M ${cx} ${cy - 40} V ${cy + 40} M ${cx - 34} ${cy} H ${cx + 34}`} stroke={PK} strokeWidth={DL} />
      <rect x={cx - 42} y={cy + 40} width={84} height={10} fill={lt(wall, 0.2)} stroke={PK} strokeWidth={DL - 1} />
    </g>; }))}
    {door && <><path d={`M ${x + w * 0.25 - 36} 820 V ${top + h * 0.62} A 36 36 0 0 1 ${x + w * 0.25 + 36} ${top + h * 0.62} V 820 Z`} fill="#5a3424" stroke={PK} strokeWidth={DL + 1} /><circle cx={x + w * 0.25 + 22} cy={top + h * 0.8} r={4} fill="#d8b040" /></>}
    {sign && <g><path d={`M ${x + w} ${top + h * 0.5 + 20} h 70`} stroke={PK} strokeWidth={6} /><rect x={x + w + 20} y={top + h * 0.5 + 34} width={86} height={60} rx={6} fill="#6a3e26" stroke={PK} strokeWidth={DL + 1} /><text x={x + w + 63} y={top + h * 0.5 + 72} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={30} fill="#f0d890">{sign}</text>{[30, 90].map((dx) => <path key={dx} d={`M ${x + w + dx} ${top + h * 0.5 + 20} v 14`} stroke={PK} strokeWidth={3} />)}</g>}
  </g>;
};
export const Street: React.FC<{f: number}> = ({f}) => (
  <g>
    <defs><linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a3060" /><stop offset="0.6" stopColor="#7a5a8a" /><stop offset="1" stopColor="#e89a7a" /></linearGradient></defs>
    <rect width={1920} height={900} fill="url(#stSky)" />
    {Array.from({length: 30}, (_, i) => <circle key={i} cx={R(`ss${i}`) * 1920} cy={R(`sy${i}`) * 320} r={1.6} fill="#fff" opacity={0.6} />)}
    {/* дальние шпили */}
    <path d="M 0 700 L 0 560 L 120 560 L 160 480 L 200 560 L 520 560 L 560 380 L 600 560 L 900 540 L 940 300 L 980 540 L 1300 560 L 1340 420 L 1380 560 L 1920 560 L 1920 700 Z" fill="#4a3e66" stroke={PK} strokeWidth={DL} />
    {[[150, 600], [560, 590], [940, 570], [1340, 600]].map(([x, y], i) => <rect key={i} x={x - 6} y={y} width={12} height={16} fill="#f0c070" />)}
    <House x={-40} w={340} h={430} wall="#e0d0ae" roof="#5a4650" lit={0.7} seed="h1" door sign="INN" />
    <House x={330} w={280} h={380} wall="#d4c09c" roof="#7a3e32" lit={0.5} seed="h2" />
    <House x={1310} w={300} h={420} wall="#dccaa4" roof="#4a4656" lit={0.6} seed="h3" door />
    <House x={1630} w={330} h={460} wall="#e4d4b2" roof="#6a3e34" lit={0.7} seed="h4" sign="BOOKS" />
    {/* улица уходит вдаль */}
    <path d="M 610 820 L 1310 820 L 1060 700 L 860 700 Z" fill="#5a5466" stroke={PK} strokeWidth={DL} />
    <House x={760} w={180} h={240} wall="#b8a68a" roof="#4a3e50" lit={0.6} seed="h5" />
    <House x={980} w={170} h={220} wall="#c0ae90" roof="#5a3e3a" lit={0.6} seed="h6" />
    <rect x={-20} y={820} width={1960} height={280} fill="#5c5668" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 7}, (_, r) => Array.from({length: 22}, (_, i) => { const y = 840 + r * 34, w = 60 + r * 8; return <rect key={`${r}_${i}`} x={-40 + i * (w + 8) + (r % 2) * w * 0.5} y={y} width={w} height={22 + r * 2} rx={8} fill={mx('#6e6880', '#8a8498', R(`c${r}${i}`) * 0.6)} stroke={PK} strokeWidth={2} />; }))}
    {/* фонарь */}
    <g><rect x={1196} y={500} width={14} height={330} fill={PK} /><path d="M 1170 500 h 66 l -10 -70 h -46 Z" fill="#f6dc90" stroke={PK} strokeWidth={DL + 1} /><path d="M 1160 430 L 1203 400 L 1246 430 Z" fill={PK} /><Glow id="stl" x={1203} y={470} r={340} k={0.6} f={f} /><ellipse cx={1203} cy={860} rx={260} ry={40} fill="#ffd890" opacity={0.18} /></g>
    {/* бочки, ящики, повозка */}
    {[[360, 860], [430, 870]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M -34 0 C -42 -36 -42 -72 -34 -100 L 34 -100 C 42 -72 42 -36 34 0 Z" fill="#7a4e30" stroke={PK} strokeWidth={OL - 2} />{[-80, -20].map((yy) => <path key={yy} d={`M -38 ${yy} H 38`} stroke={PK} strokeWidth={6} />)}</g>)}
    <g transform="translate(1520 900)"><rect x={-110} y={-90} width={220} height={70} fill="#8a5a34" stroke={PK} strokeWidth={OL - 1} />{[-70, 70].map((x) => <g key={x}><circle cx={x} cy={-14} r={34} fill="#6a4228" stroke={PK} strokeWidth={DL + 1} /><circle cx={x} cy={-14} r={8} fill={PK} /></g>)}<path d="M 110 -60 L 220 -30" stroke={PK} strokeWidth={8} />{[-80, -30, 20].map((x) => <rect key={x} x={x} y={-130} width={44} height={40} fill="#c8a060" stroke={PK} strokeWidth={DL} />)}</g>
    <Who f={f} id="sw1" x={640 + f * 6.67 * 0.62} y={950} s={0.62} look={PL.student} act="walk" />
    <Who f={f + 9} id="sw2" x={540 + f * 6.67 * 0.62} y={965} s={0.62} look={PL.student2} act="walk" />
    <Who f={f} id="sw3" x={250} y={990} s={0.66} look={PL.monk} act="idle" facing={1} />
  </g>
);

/* 3. Рынок — см. market4.tsx */

/* 4. Аптека 1826: полки с банками, прилавок, весы, ступка, огонь в окне печи, Уокер с палочкой */
export const Pharmacy: React.FC<{f: number}> = ({f}) => {
  const spark = f > 70 && f < 100;
  return <g>
    <Room wall="#5a6a62" floor="#6a4a36" y={780} wainscot="#4a3a2e" />
    <Shelf x={60} y={120} w={520} rows={4} jars seed="ph1" c="#6a4a34" />
    <Shelf x={1340} y={120} w={520} rows={4} jars seed="ph2" c="#6a4a34" />
    <Win id="phw" x={800} y={160} w={320} h={300} frame="#e8dcc4" sky={['#e8a878', '#f8d8a0']} curtains="#7a3a2a" />
    <Frame x={640} y={200} w={120} h={150}><path d="M 20 110 L 50 40 L 80 110 Z" fill="#8a7a5a" /></Frame>
    <HangLamp x={960} y={120} f={f} id="phl" />
    <Who f={f} id="phw1" x={960} y={700} s={0.8} look={PL.inventor} acts={[[0, 'think'], [60, 'hold'], [100, 'shock']]} hold={<g><path d="M 0 0 L 30 -60" stroke="#c8a070" strokeWidth={6} />{spark && <><circle cx={32} cy={-64} r={10} fill="#ffcc50" /><Glow id="phsp" x={32} y={-64} r={160} k={0.7} c="#ffb040" /></>}</g>} />
    {/* прилавок */}
    <rect x={380} y={640} width={1160} height={200} fill="#7a5236" stroke={PK} strokeWidth={OL} />
    <rect x={360} y={620} width={1200} height={30} fill="#8a6040" stroke={PK} strokeWidth={OL - 1} />
    {Array.from({length: 5}, (_, i) => <rect key={i} x={420 + i * 220} y={680} width={180} height={130} fill="none" stroke={dk('#7a5236', 0.3)} strokeWidth={DL} />)}
    {/* весы, ступка, банки */}
    <g transform="translate(560 620)"><rect x={-6} y={-130} width={12} height={130} fill="#c8a040" stroke={PK} strokeWidth={DL} /><path d="M -90 -120 H 90" stroke="#c8a040" strokeWidth={8} /><path d="M -90 -120 L -120 -60 H -60 Z M 90 -120 L 60 -60 H 120 Z" fill="none" stroke={PK} strokeWidth={DL} /><ellipse cx={-90} cy={-58} rx={34} ry={8} fill="#d8b050" stroke={PK} strokeWidth={DL} /><ellipse cx={90} cy={-58} rx={34} ry={8} fill="#d8b050" stroke={PK} strokeWidth={DL} /></g>
    <g transform="translate(1100 620)"><path d="M -50 -60 Q -50 0 0 0 Q 50 0 50 -60 Z" fill="#d8d0c0" stroke={PK} strokeWidth={DL + 1} /><path d="M 10 -60 L 60 -130" stroke="#8a6a4a" strokeWidth={14} strokeLinecap="round" /></g>
    {[[1280, 620, '#c8e0d8'], [1340, 620, '#e8c8a0'], [1400, 620, '#d8c0e0']].map(([x, y, c], i) => <Jar key={i} x={x as number} y={y as number} s={0.9} c={c as string} />)}
    <Book x={760} y={620} s={1.1} c="#2a4a6a" />
    <Plant x={1660} y={780} s={0.9} />
    <Glow id="phwin" x={960} y={300} r={500} c="#ffc890" k={0.25} />
  </g>;
};

const SCENES = [Lecture, Street, Market, Pharmacy];
export const PBTest: React.FC<{shot: number}> = ({shot}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const S = SCENES[shot];
  return (
    <AbsoluteFill style={{background: '#111'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <SilDefs />
        <S f={f} />
        <Vignette k={shot === 2 ? 0.25 : 0.45} />
      </svg>
    </AbsoluteFill>
  );
};
