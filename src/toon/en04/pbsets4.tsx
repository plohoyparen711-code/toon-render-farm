// 27.11 — декорации частей 6–8 в новом стиле: Гарвард 1636, дар Джона Гарварда, доска с ракетой, сад Ньютона,
// кабинет Лейбница, лаборатория Дёберейнера и его огниво, спичка Уокера и коробок, богачи, мастерская Бейна,
// маятниковый факс, лаборатория Белла.
import React from 'react';
import {interpolate, random} from 'remotion';
import {PK, PL, PepLook, Pep} from '../pep';
import {OL, DL, dk, lt, mx, Glow, Beam, Room, Shelf, Win, Candle, HangLamp, Table, Book, Jar, Who, Frame, Plant} from '../pb';
import {Cue, ease01} from '../kit';

const R = (s: string) => random(s);
const HAND = "'Caveat', cursive";
const cl01 = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const LK4n: Record<string, PepLook> = {
  colonist: {skin: '#f0d0b0', hair: '#6a4a2a', hairStyle: 'short', top: 'coat', cloth: '#3a3a44', cloth2: '#f4f2ee', hat: 'tophat', hatC: '#2a2630'},
  colonist2: {skin: '#f2d4b8', hair: '#8a5a2a', hairStyle: 'bob', top: 'dress', cloth: '#5a6a8a', cloth2: '#f4f2ee'},
  harvard: {skin: '#f2d6b6', hair: '#5a3a22', hairStyle: 'side', top: 'coat', cloth: '#2a2a30', cloth2: '#f4f2ee'},
  newton: {skin: '#f0d0b0', hair: '#e8e4dc', hairStyle: 'long', top: 'coat', cloth: '#5a3a4a', cloth2: '#f4f2ee'},
  leibniz: {skin: '#f0d0b0', hair: '#3a2a20', hairStyle: 'curly', top: 'coat', cloth: '#3a4a6a', cloth2: '#f4f2ee'},
  chemist: {skin: '#f2d6b6', hair: '#6a4a2a', hairStyle: 'side', top: 'coat', cloth: '#f2f0ea', cloth2: '#3a3a44', glasses: true},
  rich: {skin: '#f0d0b0', hair: '#3a2a20', hairStyle: 'short', top: 'suit', cloth: '#2e2a36', tie: '#c8a040', hat: 'tophat', beard: 'mustache', wide: 1.2},
  bain: {skin: '#f0d2b2', hair: '#8a4a2a', hairStyle: 'side', top: 'suit', cloth: '#4a3a2e', tie: '#2a4a6a', beard: 'mustache'},
  bell: {skin: '#f0d0b0', hair: '#2a1e18', hairStyle: 'short', top: 'suit', cloth: '#2a2a32', tie: '#8a2a2a', beard: 'full'},
};

const Sky: React.FC<{id: string; c: [string, string, string]; sun?: [number, number]; clouds?: number}> = ({id, c, sun, clouds = 3}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.65" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
    <rect x={-20} y={-20} width={1960} height={1120} fill={`url(#${id})`} />
    {sun && <><circle cx={sun[0]} cy={sun[1]} r={66} fill="#fff2c4" stroke={PK} strokeWidth={DL} /><Glow id={`${id}s`} x={sun[0]} y={sun[1]} r={380} k={0.45} /></>}
    {Array.from({length: clouds}, (_, i) => { const x = 200 + i * (1500 / clouds) + R(`${id}c${i}`) * 200, y = 110 + R(`${id}y${i}`) * 140, s = 0.6 + R(`${id}s${i}`) * 0.5; const P = [[-90, 10, 40], [-40, -14, 52], [20, -24, 60], [80, -6, 46], [120, 12, 34]]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{P.map(([cx, cy, r], k) => <circle key={`o${k}`} cx={cx} cy={cy} r={r + 3} fill={PK} />)}<rect x={-130} y={10} width={290} height={36} rx={18} fill={PK} />{P.map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k === 3 ? '#eef2f6' : '#fff'} />)}<rect x={-127} y={13} width={284} height={30} rx={15} fill="#eef2f6" /></g>; })}
  </g>
);
const AutumnTree: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#d87a3a'}) => {
  const P = [[-50, -150, 56], [10, -195, 66], [60, -140, 52], [0, -120, 58]];
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -12 0 L -8 -130 L 8 -130 L 12 0 Z" fill="#6a4630" stroke={PK} strokeWidth={DL + 1} />{P.map(([cx, cy, r], i) => <circle key={`o${i}`} cx={cx} cy={cy} r={r + 3.5} fill={PK} />)}{P.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i > 1 ? dk(c, 0.12) : c} />)}{Array.from({length: 8}, (_, i) => <circle key={`d${i}`} cx={-80 + R(`at${i}${x}`) * 160} cy={-230 + R(`ay${i}${x}`) * 140} r={7} fill={lt(c, 0.3)} />)}</g>;
};
const Desk: React.FC = () => <g><rect width={1920} height={1080} fill="#7a5236" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M -20 ${i * 124} H 1940`} stroke={PK} strokeWidth={DL} />)}</g>;

/* Гарвард 1636: кирпичный колледж, клёны, дорожка */
export const HarvardYard: React.FC<{f: number; people?: (f: number) => React.ReactNode}> = ({f, people}) => (
  <g>
    <Sky id="hys" c={['#7ab0d8', '#e8dcc8', '#f6e4c0']} sun={[1700, 160]} />
    <path d="M -20 620 C 400 590 1000 600 1940 590 L 1940 700 L -20 700 Z" fill="#a8a070" stroke={PK} strokeWidth={DL} />
    <g transform="translate(960 700)">
      <path d="M -460 -330 L 0 -470 L 460 -330 Z" fill="#4a4a5a" stroke={PK} strokeWidth={OL} />
      <rect x={-440} y={-340} width={880} height={340} fill="#b85a3a" stroke={PK} strokeWidth={OL} />
      {Array.from({length: 13}, (_, r) => <path key={r} d={`M -440 ${-330 + r * 26} H 440`} stroke={dk('#b85a3a', 0.2)} strokeWidth={2} />)}
      {[-1, 1].map((sd) => <rect key={sd} x={sd * 260 - 20} y={-540} width={40} height={130} fill="#9a5a3a" stroke={PK} strokeWidth={DL + 1} />)}
      <rect x={-34} y={-520} width={68} height={70} fill="#f4ecd8" stroke={PK} strokeWidth={DL} /><path d="M -40 -520 L 0 -560 L 40 -520 Z" fill="#4a4a5a" stroke={PK} strokeWidth={DL} />
      {Array.from({length: 2}, (_, r) => Array.from({length: 6}, (_, i) => { const x = -370 + i * 140 + (i >= 3 ? 40 : 0), y = -290 + r * 140; return <g key={`${r}${i}`}><rect x={x} y={y} width={70} height={90} fill="#f4ecd8" stroke={PK} strokeWidth={DL + 1} /><path d={`M ${x + 35} ${y} V ${y + 90} M ${x} ${y + 45} H ${x + 70}`} stroke={PK} strokeWidth={3} /><rect x={x - 6} y={y + 90} width={82} height={10} fill="#d8ccb0" stroke={PK} strokeWidth={2} /></g>; }))}
      <path d="M -50 0 V -100 A 50 50 0 0 1 50 -100 V 0 Z" fill="#3a2a20" stroke={PK} strokeWidth={DL + 1} />
    </g>
    <rect x={-20} y={690} width={1960} height={400} fill="#8a9a5a" stroke={PK} strokeWidth={OL} />
    <path d="M 900 700 L 1020 700 L 1240 1090 L 680 1090 Z" fill="#d8c8a0" stroke={PK} strokeWidth={DL} />
    {[[180, 720, 1.2, '#d87a3a'], [400, 740, 0.9, '#e8a040'], [1520, 730, 1.1, '#c8402a'], [1760, 720, 1.2, '#e8a040']].map(([x, y, s, c], i) => <AutumnTree key={i} x={x as number} y={y as number} s={s as number} c={c as string} />)}
    {Array.from({length: 10}, (_, i) => { const t = ((f * 0.6 + i * 40) % 300) / 300; return <ellipse key={i} cx={200 + i * 170 + Math.sin(t * 8 + i) * 40} cy={300 + t * 800} rx={9} ry={5} fill={['#d87a3a', '#e8a040', '#c8402a'][i % 3]} transform={`rotate(${t * 400} ${200 + i * 170} ${300 + t * 800})`} />; })}
    {people?.(f)}
  </g>
);

/* дар Джона Гарварда: ящики с книгами, сам Гарвард */
export const Donation: React.FC<{f: number; count?: number}> = ({f, count = 400}) => (
  <g>
    <Room wall="#8a7660" floor="#5a4232" y={800} wainscot="#6a4a34" />
    <Shelf x={60} y={140} w={520} rows={4} seed="dn1" /><Shelf x={1340} y={140} w={520} rows={4} seed="dn2" />
    <Win id="dnw" x={810} y={160} w={300} h={340} arch frame="#d8ccb0" />
    <Beam id="dnb" x0={960} x1={900} y0={380} w0={260} w1={600} y1={1000} k={0.18} />
    {[[700, 900], [860, 920], [1180, 910]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-90} y={-100} width={180} height={100} fill="#a87a4a" stroke={PK} strokeWidth={DL + 1} />{Array.from({length: 6}, (_, k) => <rect key={k} x={-80 + k * 27} y={-150 + (k % 2) * 10} width={22} height={56} fill={['#8a2a2a', '#2a4a6a', '#4a6a2a', '#a8782a'][(k + i) % 4]} stroke={PK} strokeWidth={2} />)}</g>)}
    <Who f={f} id="jh" x={1020} y={960} s={0.82} look={LK4n.harvard} act="hold" hold={<g transform="translate(0 -10)"><Book x={0} y={0} s={0.8} open={false} c="#2a4a6a" /></g>} />
    <g transform="translate(1600 900)"><rect x={-120} y={-60} width={240} height={70} rx={10} fill="#f4ecd8" stroke={PK} strokeWidth={OL - 1} /><text x={0} y={-10} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={46} fill="#2a1e18">≈ {count} books</text></g>
  </g>
);

/* доска: анализ и траектория ракеты */
export const RocketBoard: React.FC<{f: number; len: number}> = ({f, len}) => {
  const k = cl01(f, 6, len - 6);
  const rx = 520 + k * 900, ry = 820 - Math.sin(k * Math.PI * 0.85) * 560;
  return <g>
    <Room wall="#6a7a74" floor="#5a4a3e" y={980} />
    <rect x={220} y={120} width={1480} height={800} fill="#2e3e34" stroke={PK} strokeWidth={OL + 2} />
    <rect x={220} y={900} width={1480} height={24} fill="#7a5236" stroke={PK} strokeWidth={DL} />
    <text x={340} y={260} fontFamily={HAND} fontWeight={700} fontSize={80} fill="#e8eadc">∫ f(x) dx</text>
    <text x={340} y={380} fontFamily={HAND} fontWeight={700} fontSize={70} fill="#e8eadc">dy / dx</text>
    <path d={`M 520 820 Q ${520 + 450} ${820 - 800} ${1420} 420`} stroke="#e8eadc" strokeWidth={5} fill="none" strokeDasharray={`${1400 * k} 3000`} />
    <g transform={`translate(${rx} ${ry}) rotate(${-50 + k * 80})`}><path d="M 0 -50 C 20 -30 20 20 14 40 H -14 C -20 20 -20 -30 0 -50 Z" fill="#f4ecd8" stroke="#e8eadc" strokeWidth={3} /><path d={`M -10 40 L 0 ${70 + Math.sin(f) * 8} L 10 40 Z`} fill="#ffb040" /></g>
    <Cue f={f} at={8} name="pencil" vol={0.08} />
  </g>;
};

/* сад Ньютона: яблоня, яблоко падает */
export const NewtonGarden: React.FC<{f: number}> = ({f}) => {
  const fall = cl01(f, 24, 40);
  return <g>
    <Sky id="ngs" c={['#5a5a8a', '#d88a8a', '#f4c090']} sun={[300, 420]} clouds={2} />
    <path d="M -20 640 C 400 610 1000 620 1940 610 L 1940 700 L -20 700 Z" fill="#7a9a5a" stroke={PK} strokeWidth={DL} />
    <g transform="translate(1460 700)"><rect x={-260} y={-280} width={520} height={280} fill="#e0d4b8" stroke={PK} strokeWidth={OL} /><path d="M -290 -270 L 0 -400 L 290 -270 Z" fill="#6a5a6a" stroke={PK} strokeWidth={OL} />{[-170, 0, 170].map((x) => <rect key={x} x={x - 36} y={-230} width={72} height={90} fill="#f2d68a" stroke={PK} strokeWidth={DL} />)}<path d="M -30 0 V -100 H 30 V 0 Z" fill="#5a3a24" stroke={PK} strokeWidth={DL} /></g>
    <rect x={-20} y={690} width={1960} height={400} fill="#8ab06a" stroke={PK} strokeWidth={OL} />
    <g transform="translate(560 860)"><path d="M -30 0 L -20 -300 L 20 -300 L 30 0 Z" fill="#6a4630" stroke={PK} strokeWidth={DL + 2} />{[[-150, -400, 130], [40, -470, 150], [190, -380, 120], [-20, -330, 120]].map(([cx, cy, r], i) => <circle key={`o${i}`} cx={cx} cy={cy} r={r + 4} fill={PK} />)}{[[-150, -400, 130], [40, -470, 150], [190, -380, 120], [-20, -330, 120]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i > 1 ? '#4a8a44' : '#5a9a4c'} />)}{Array.from({length: 9}, (_, i) => <circle key={`a${i}`} cx={-200 + R(`ap${i}`) * 400} cy={-500 + R(`apy${i}`) * 250} r={14} fill="#c8402a" stroke={PK} strokeWidth={2} />)}
      <circle cx={60} cy={-300 + fall * 220} r={16} fill="#c8402a" stroke={PK} strokeWidth={2.5} /></g>
    <Who f={f} id="nw" x={680} y={990} s={0.8} look={LK4n.newton} acts={[[0, 'think'], [42, 'shock']]} facing={-1} />
    <Cue f={f} at={40} name="plop" vol={0.12} />
  </g>;
};

/* кабинет Лейбница: свеча, перо, рукопись с dx */
export const Study: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#6a5a6a" floor="#4a3a30" y={820} wainscot="#4a3a3e" />
    <Shelf x={1360} y={160} w={480} rows={4} seed="lbs" />
    <Win id="lbw" x={200} y={180} w={280} h={360} night frame="#c8bca4" curtains="#5a2a3a" />
    <Glow id="lbg" x={960} y={640} r={700} k={0.45} c="#ffc070" f={f} />
    <Table x={640} y={840} w={640} c="#6a4630" />
    <g transform="translate(960 818)"><rect x={-130} y={-12} width={260} height={14} fill="#f4ecd4" stroke={PK} strokeWidth={DL} /><text x={0} y={-24} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={44} fill="#3a2418">d/dx</text></g>
    <Candle x={1180} y={818} s={1} f={f} id="lbc" />
    <Who f={f} id="lbz" x={760} y={900} s={0.85} look={LK4n.leibniz} act="write" />
    <Frame x={600} y={200} w={150} h={180}><circle cx={65} cy={70} r={34} fill="#d8c8a8" stroke={PK} strokeWidth={DL} /></Frame>
  </g>
);

/* лаборатория Дёберейнера с огнивом */
export const Lab: React.FC<{f: number; flame?: number}> = ({f, flame = 0}) => (
  <g>
    <Room wall="#5a7068" floor="#5a4a3e" y={800} wainscot="#3e4a46" />
    <Shelf x={60} y={140} w={480} rows={4} jars seed="lab1" c="#5a4a3a" />
    <Win id="lbw2" x={1380} y={170} w={320} h={320} frame="#d8ccb0" />
    <Table x={560} y={800} w={800} c="#6a4a34" />
    {[[650, 778, '#c8e0d8'], [720, 778, '#e8c8a0']].map(([x, y, c], i) => <Jar key={i} x={x as number} y={y as number} s={0.9} c={c as string} />)}
    {/* огниво Дёберейнера */}
    <g transform="translate(1040 778)"><path d="M -90 0 C -110 -120 -80 -230 0 -240 C 80 -230 110 -120 90 0 Z" fill="#cfe8e4" opacity={0.8} stroke={PK} strokeWidth={DL + 1} /><path d="M -60 -10 C -70 -90 -50 -160 0 -170 C 50 -160 70 -90 60 -10 Z" fill="#a8d0d8" opacity={0.6} /><path d="M 0 -240 V -290 H 70" stroke={PK} strokeWidth={10} fill="none" /><circle cx={100} cy={-290} r={12} fill="#c8c8d0" stroke={PK} strokeWidth={DL} />
      {flame > 0 && <><path d={`M 76 -290 C 86 -${310 + flame * 30} 92 -${330 + flame * 40} 90 -${350 + flame * 40} C 100 -330 104 -305 92 -288 Z`} fill="#8ac8ff" stroke={PK} strokeWidth={2} opacity={0.9} /><Glow id="dlf" x={88} y={-310} r={200} k={0.6 * flame} c="#8ac8ff" f={f} /></>}</g>
    <Who f={f} id="dob" x={1360} y={900} s={0.82} look={LK4n.chemist} acts={[[0, 'point'], [40, 'happy']]} facing={-1} />
    <Plant x={1780} y={800} s={0.8} />
  </g>
);

/* вставка: струя водорода на платину — вспышка */
export const LighterInsert: React.FC<{f: number; len: number}> = ({f, len}) => {
  const k = cl01(f, len * 0.4, len * 0.4 + 6);
  return <g>
    <rect width={1920} height={1080} fill="#2a3436" />
    <Glow id="lig" x={960} y={480} r={600} k={0.2 + 0.5 * k} c="#8ac8ff" f={f} />
    <path d="M 300 560 H 860" stroke={PK} strokeWidth={40} strokeLinecap="round" /><path d="M 300 560 H 860" stroke="#9aa0aa" strokeWidth={26} strokeLinecap="round" />
    {Array.from({length: 7}, (_, i) => { const t = ((f * 2 + i * 14) % 100) / 100; return <circle key={i} cx={880 + t * 160} cy={560 + Math.sin(i) * 10 * t} r={8 + t * 10} fill="#d8ecf8" opacity={0.8 * (1 - t)} />; })}
    <text x={600} y={500} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={56} fill="#d8ecf8">H₂</text>
    <g transform="translate(1120 560)"><rect x={-40} y={-90} width={80} height={180} rx={10} fill="#c8c8d0" stroke={PK} strokeWidth={OL - 1} /><text x={0} y={140} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={50} fill="#d8ecf8">platinum</text></g>
    {k > 0 && <path d={`M 1080 560 C 1110 ${480 - k * 60} 1150 ${420 - k * 80} 1140 ${360 - k * 90} C 1180 440 1190 500 1160 560 Z`} fill="#ffb040" stroke={PK} strokeWidth={3} />}
    <Cue f={f} at={Math.round(len * 0.4)} name="spark" vol={0.14} />
  </g>;
};

/* вставка: спичка чиркает и загорается */
export const MatchInsert: React.FC<{f: number; len: number}> = ({f, len}) => {
  const strike = cl01(f, 6, 16), lit = f > 16 ? 1 : 0;
  return <g>
    <Desk />
    <Glow id="mtg" x={1100} y={460} r={500} k={0.55 * lit} c="#ffc060" f={f} />
    <g transform="translate(700 760) rotate(-8)"><rect x={-300} y={-40} width={600} height={80} rx={8} fill="#c8a070" stroke={PK} strokeWidth={OL - 1} /><rect x={-300} y={-40} width={600} height={34} fill="#6a5a4a" stroke={PK} strokeWidth={DL} />{Array.from({length: 40}, (_, i) => <circle key={i} cx={-290 + R(`sp${i}`) * 580} cy={-36 + R(`spy${i}`) * 28} r={2} fill="#3a3028" />)}</g>
    <g transform={`translate(${520 + strike * 520} ${700 - strike * 260}) rotate(-40)`}><rect x={-8} y={0} width={16} height={300} fill="#e8c890" stroke={PK} strokeWidth={DL} /><ellipse cx={0} cy={-4} rx={14} ry={18} fill="#8a2a2a" stroke={PK} strokeWidth={DL} />
      {lit > 0 && <path d={`M -16 -10 C -26 -60 -6 ${-100 - Math.sin(f / 2) * 10} 0 -120 C 8 -90 30 -60 16 -10 Z`} fill="#ffb040" stroke={PK} strokeWidth={2.5} />}</g>
    <Cue f={f} at={10} name="crackle" vol={0.12} />
  </g>;
};

/* коробок спичек со сложенной наждачкой */
export const MatchBox: React.FC<{f: number}> = ({f}) => (
  <g>
    <Desk />
    <Glow id="mbg" x={960} y={500} r={700} k={0.35} c="#ffe0a0" f={f} />
    <g transform="translate(960 560) rotate(-4)"><rect x={-360} y={-200} width={720} height={400} rx={16} fill="#c8402a" stroke={PK} strokeWidth={OL + 2} /><rect x={-300} y={-140} width={600} height={160} rx={10} fill="#f4ecd8" stroke={PK} strokeWidth={DL + 1} /><text x={0} y={-40} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={900} fontSize={66} fill="#8a2a1a">FRICTION LIGHTS</text><text x={0} y={90} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={50} fill="#f4ecd8">J. Walker, Stockton</text></g>
    <g transform="translate(1440 760) rotate(10)"><path d="M -160 -60 L 160 -60 L 140 60 L -180 60 Z" fill="#8a7a6a" stroke={PK} strokeWidth={OL - 1} /><path d="M -160 -60 L 140 60" stroke={dk('#8a7a6a', 0.3)} strokeWidth={4} />{Array.from({length: 30}, (_, i) => <circle key={i} cx={-150 + R(`sd${i}`) * 300} cy={-50 + R(`sdy${i}`) * 100} r={2.5} fill="#4a3a30" />)}</g>
  </g>
);

/* богачи считают деньги */
export const RichMen: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#3e4a5a" floor="#4a3a30" y={800} wainscot="#2e3644" />
    <HangLamp x={960} y={100} f={f} id="rml" />
    <Frame x={180} y={160} w={220} h={280}><path d="M 20 240 L 100 60 L 180 240 Z" fill="#c8402a" /></Frame>
    <Table x={560} y={820} w={800} c="#6a4630" cloth="#2a5a3a" />
    {Array.from({length: 5}, (_, i) => <g key={i}>{Array.from({length: 4 + (i % 3)}, (_, k) => <ellipse key={k} cx={700 + i * 120} cy={790 - k * 12} rx={40} ry={12} fill="#e8b830" stroke={PK} strokeWidth={2.5} />)}</g>)}
    {[0, 1].map((i) => <Who key={i} f={f + i * 9} id={`rm${i}`} x={600 + i * 720} y={920} s={0.82} look={LK4n.rich} act={i ? 'clap' : 'happy'} facing={i ? -1 : 1} />)}
    <Who f={f} id="wlk" x={1700} y={940} s={0.7} look={PL.inventor} act="sad" facing={-1} />
  </g>
);

/* мастерская Бейна: часы на стенах, маятники, провод */
export const BainShop: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#5a5a6e" floor="#4a3a30" y={800} wainscot="#3a3a4a" />
    {Array.from({length: 7}, (_, i) => { const x = 160 + i * 260, y = 260 + (i % 2) * 70, r = 60 + (i % 3) * 14; const a = Math.sin(f / 12 + i) * 0.4; return <g key={i}><circle cx={x} cy={y} r={r} fill="#f0e8d4" stroke={PK} strokeWidth={DL + 2} /><circle cx={x} cy={y} r={r - 10} fill="none" stroke="#c8a860" strokeWidth={3} /><path d={`M ${x} ${y} L ${x + Math.sin(f / 30 + i) * r * 0.6} ${y - Math.cos(f / 30 + i) * r * 0.6} M ${x} ${y} L ${x + r * 0.4} ${y + 6}`} stroke={PK} strokeWidth={4} strokeLinecap="round" />{i % 2 === 0 && <g><path d={`M ${x} ${y + r} L ${x + Math.sin(a) * 120} ${y + r + Math.cos(a) * 120}`} stroke="#c8a040" strokeWidth={4} /><circle cx={x + Math.sin(a) * 120} cy={y + r + Math.cos(a) * 120} r={14} fill="#e8b830" stroke={PK} strokeWidth={2.5} /></g>}</g>; })}
    <Table x={500} y={820} w={920} c="#6a4a34" />
    {[-1, 1].map((sd) => { const a = Math.sin(f / 9) * 0.5; return <g key={sd} transform={`translate(${960 + sd * 260} 600)`}><rect x={-60} y={-30} width={120} height={226} fill="#8a6a44" stroke={PK} strokeWidth={DL + 1} /><path d={`M 0 -20 L ${Math.sin(a) * 140} ${-20 + Math.cos(a) * 140}`} stroke="#c8a040" strokeWidth={6} /><circle cx={Math.sin(a) * 140} cy={-20 + Math.cos(a) * 140} r={16} fill="#e8b830" stroke={PK} strokeWidth={DL} /></g>; })}
    <path d="M 760 640 Q 960 560 1160 640" stroke={PK} strokeWidth={5} fill="none" />
    <Who f={f} id="bain" x={1500} y={920} s={0.82} look={LK4n.bain} act="point" facing={-1} />
    <Who f={f + 7} id="bain2" x={360} y={930} s={0.7} look={PL.clerk} act="look" />
  </g>
);

/* вставка: маятники синхронно, картинка копируется строками */
export const FaxInsert: React.FC<{f: number; len: number}> = ({f, len}) => {
  const lines = 16, k = cl01(f, 4, len - 4), n = Math.floor(k * lines);
  const a = Math.sin(f / 5) * 0.6;
  const pic = (x0: number, show: number, paper: string) => <g transform={`translate(${x0} 300)`}>
    <rect x={0} y={0} width={420} height={480} fill={paper} stroke={PK} strokeWidth={OL - 1} />
    <defs><clipPath id={`fx${x0}`}><rect x={0} y={0} width={420} height={(480 / lines) * show} /></clipPath></defs>
    <g clipPath={`url(#fx${x0})`}><path d="M 110 380 L 210 120 L 310 380 Z" fill="none" stroke="#2a3a7a" strokeWidth={22} /><path d="M 150 300 H 270" stroke="#2a3a7a" strokeWidth={20} /></g>
    {show < lines && <path d={`M 0 ${(480 / lines) * show} H 420`} stroke="#c8402a" strokeWidth={4} />}
  </g>;
  return <g>
    <rect width={1920} height={1080} fill="#e4d8bc" />
    {pic(260, lines, '#b8bcc8')}
    {pic(1240, n, '#f4ecd8')}
    <path d={`M 680 540 C 820 ${500 + Math.sin(f / 4) * 20} 1100 ${580 - Math.sin(f / 4) * 20} 1240 540`} stroke={PK} strokeWidth={6} fill="none" />
    {[470, 1450].map((x) => <g key={x} transform={`translate(${x} 200)`}><path d={`M 0 0 L ${Math.sin(a) * 90} ${Math.cos(a) * 90}`} stroke="#c8a040" strokeWidth={6} /><circle cx={Math.sin(a) * 90} cy={Math.cos(a) * 90} r={16} fill="#e8b830" stroke={PK} strokeWidth={DL} /><circle cx={0} cy={0} r={8} fill={PK} /></g>)}
    <text x={470} y={860} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={50} fill="#4a3a2a">metal picture</text>
    <text x={1450} y={860} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={50} fill="#4a3a2a">copy</text>
    {Array.from({length: 4}, (_, i) => <Cue key={i} f={f} at={6 + i * Math.round(len / 5)} name="tick" vol={0.05} />)}
  </g>;
};

/* лаборатория Белла: первый телефон */
export const BellLab: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#8a7a64" floor="#5a4232" y={800} wainscot="#6a4a34" />
    <Shelf x={1360} y={150} w={480} rows={4} seed="bl1" />
    <Win id="blw" x={160} y={180} w={320} h={320} frame="#d8ccb0" />
    <Table x={600} y={820} w={720} c="#6a4630" />
    <g transform="translate(900 800)"><rect x={-60} y={-40} width={120} height={40} fill="#5a3e2c" stroke={PK} strokeWidth={DL} /><path d="M 0 -40 V -120" stroke={PK} strokeWidth={10} /><path d="M -50 -170 L 50 -170 L 30 -110 L -30 -110 Z" fill="#2a2a30" stroke={PK} strokeWidth={DL} /><path d="M 60 -20 Q 200 -60 260 -10" stroke={PK} strokeWidth={5} fill="none" /></g>
    <Who f={f} id="bell" x={1200} y={920} s={0.85} look={LK4n.bell} act="talk" facing={-1} hold={<g><rect x={-14} y={-50} width={28} height={50} rx={8} fill="#2a2a30" stroke={PK} strokeWidth={DL} /></g>} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${960 + i * 20} ${560 - i * 26} q 20 -10 40 0`} stroke="#3a2a20" strokeWidth={4} fill="none" opacity={(Math.sin(f / 4 - i) + 1) / 2} />)}
  </g>
);
