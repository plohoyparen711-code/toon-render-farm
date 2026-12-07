// 27.11 — декорации частей 9–11 в новом стиле: календарь дня рождения, дом Дарвина в Англии, хижина Линкольна,
// Галапагосы, кабинет Дарвина, выборы Линкольна, глобус, Япония 1877 (поезд, указ, последняя битва),
// Дикий Запад 1881, мастерская карт в Киото, кинотеатр 1977, тюремный двор с гильотиной, Гёбекли-Тепе, финал.
import React from 'react';
import {interpolate, random} from 'remotion';
import {PK, PL, PepLook, Pep} from '../pep';
import {OL, DL, dk, lt, mx, Glow, Beam, Room, Shelf, Win, Candle, HangLamp, Table, Book, Who, Frame, Banner} from '../pb';
import {Smoke, Snow, Fog} from '../fx';
import {Cue, ease01} from '../kit';

const R = (s: string) => random(s);
const HAND = "'Caveat', cursive";
const cl01 = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const LK5: Record<string, PepLook> = {
  darwin: {skin: '#f0d0b0', hair: '#e8e4dc', hairStyle: 'bald', top: 'coat', cloth: '#3a3a3a', cloth2: '#f4f2ee', beard: 'full', wide: 1.05},
  lincoln: {skin: '#ecc8a6', hair: '#1e1a1a', hairStyle: 'short', top: 'suit', cloth: '#1e1c24', tie: '#1e1c24', beard: 'full', hat: 'tophat', scale: 1.08},
  samurai: {skin: '#f0d2ae', hair: '#1a1412', hairStyle: 'short', top: 'robe', cloth: '#3a4a6a', cloth2: '#c8402a', hat: 'topknot'},
  samurai2: {skin: '#ecc8a0', hair: '#1a1412', hairStyle: 'short', top: 'robe', cloth: '#6a3a3a', cloth2: '#e8b030', hat: 'topknot', beard: 'mustache'},
  jpwoman: {skin: '#f2d6b6', hair: '#1a1412', hairStyle: 'bun', top: 'robe', cloth: '#c8607a', cloth2: '#f4ecd8'},
  officer: {skin: '#f0d2ae', hair: '#1a1412', hairStyle: 'short', top: 'suit', cloth: '#2a2e3a', tie: '#c8a040', beard: 'mustache'},
  cowboy: {skin: '#e8b88a', hair: '#6a4a2a', hairStyle: 'short', top: 'shirt', cloth: '#8a5a34', hat: 'cowboy', hatC: '#7a5030', beard: 'stubble'},
  cowboy2: {skin: '#f0d0b0', hair: '#2a1e18', hairStyle: 'short', top: 'coat', cloth: '#2a2a30', hat: 'cowboy', hatC: '#2a2630', beard: 'mustache'},
  artisan: {skin: '#f0d2ae', hair: '#1a1412', hairStyle: 'short', top: 'robe', cloth: '#5a6a4a', cloth2: '#e8dcc0'},
  fan: {skin: '#f2d6b6', hair: '#8a4a2a', hairStyle: 'curly', top: 'jacket', cloth: '#c8702a'},
  fan2: {skin: '#d8a878', hair: '#1a1412', hairStyle: 'long', top: 'sweater', cloth: '#2a8a8a'},
  archaeo: {skin: '#f0d0b0', hair: '#8a6a4a', hairStyle: 'side', top: 'shirt', cloth: '#c8a870', hat: 'cowboy', hatC: '#a8885a', glasses: true},
};

const Sky: React.FC<{id: string; c: [string, string, string]; sun?: [number, number]; clouds?: number; stars?: boolean}> = ({id, c, sun, clouds = 3, stars}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.65" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
    <rect x={-20} y={-20} width={1960} height={1120} fill={`url(#${id})`} />
    {stars && Array.from({length: 50}, (_, i) => <circle key={i} cx={R(`${id}x${i}`) * 1920} cy={R(`${id}y${i}`) * 420} r={1.8} fill="#fff" opacity={0.7} />)}
    {sun && <><circle cx={sun[0]} cy={sun[1]} r={66} fill="#fff2c4" stroke={PK} strokeWidth={DL} /><Glow id={`${id}s`} x={sun[0]} y={sun[1]} r={380} k={0.45} /></>}
    {Array.from({length: clouds}, (_, i) => { const x = 200 + i * (1500 / clouds) + R(`${id}c${i}`) * 200, y = 110 + R(`${id}y${i}`) * 140, s = 0.6 + R(`${id}s${i}`) * 0.5; const P = [[-90, 10, 40], [-40, -14, 52], [20, -24, 60], [80, -6, 46], [120, 12, 34]]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{P.map(([cx, cy, r], k) => <circle key={`o${k}`} cx={cx} cy={cy} r={r + 3} fill={PK} />)}<rect x={-130} y={10} width={290} height={36} rx={18} fill={PK} />{P.map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k === 3 ? '#eef2f6' : '#fff'} />)}<rect x={-127} y={13} width={284} height={30} rx={15} fill="#eef2f6" /></g>; })}
  </g>
);
const Pine: React.FC<{x: number; y: number; s?: number; snow?: boolean}> = ({x, y, s = 1, snow}) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-9} y={-40} width={18} height={40} fill="#5a3a26" stroke={PK} strokeWidth={DL} /><path d="M 0 -260 L 46 -180 L 24 -180 L 72 -100 L 40 -100 L 90 -30 L -90 -30 L -40 -100 L -72 -100 L -24 -180 L -46 -180 Z" fill="#2f5f4a" stroke={PK} strokeWidth={DL + 1} strokeLinejoin="round" />{snow && <path d="M 0 -260 L 22 -222 L -22 -222 Z M -40 -100 L -72 -100 L -56 -88 Z M 40 -100 L 72 -100 L 56 -88 Z" fill="#f4f8ff" stroke={PK} strokeWidth={2} />}</g>;
const Desk: React.FC = () => <g><rect width={1920} height={1080} fill="#7a5236" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M -20 ${i * 124} H 1940`} stroke={PK} strokeWidth={DL} />)}</g>;

/* календарь 12 февраля 1809 с двумя портретами */
export const BirthCal: React.FC<{f: number; k?: number}> = ({f, k = 1}) => (
  <g>
    <Room wall="#c8b898" floor="#6a5040" y={920} />
    <g transform="translate(960 500)"><rect x={-330} y={-380} width={660} height={760} fill="#f6f0e2" stroke={PK} strokeWidth={OL + 2} /><rect x={-330} y={-380} width={660} height={150} fill="#b83a2a" stroke={PK} strokeWidth={OL} /><text x={0} y={-282} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={900} fontSize={70} fill="#fff">FEBRUARY</text><text x={0} y={60} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={900} fontSize={260} fill="#2a1e18">12</text><text x={0} y={220} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={90} fill="#8a2a1a">1809</text></g>
    {[-1, 1].map((sd, i) => { const s = Math.min(1, Math.max(0, k * 2 - i)); return s > 0 ? <g key={sd} transform={`translate(${960 + sd * 600} 520) scale(${s}) rotate(${sd * 5})`}><rect x={-160} y={-200} width={320} height={400} fill="#7a5a3a" stroke={PK} strokeWidth={OL} /><rect x={-140} y={-180} width={280} height={360} fill="#e8dcc0" stroke={PK} strokeWidth={DL} /><g transform="translate(0 150) scale(0.5)"><Pep f={f} id={`bc${i}`} look={i ? LK5.lincoln : LK5.darwin} act="idle" /></g><rect x={-120} y={190} width={240} height={50} rx={6} fill="#f4ecd8" stroke={PK} strokeWidth={DL} /><text x={0} y={228} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={40} fill="#2a1e18">{i ? 'Lincoln' : 'Darwin'}</text></g> : null; })}
  </g>
);

/* дом в Англии зимой и хижина в Кентукки */
export const EnglandHouse: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="ehs" c={['#8a9ab8', '#c8d0dc', '#eef0f4']} clouds={2} />
    {Array.from({length: 12}, (_, i) => <Pine key={i} x={-20 + i * 170} y={640} s={0.5} snow />)}
    <g transform="translate(960 820)"><rect x={-380} y={-380} width={760} height={380} fill="#e0c8a8" stroke={PK} strokeWidth={OL} />{Array.from({length: 2}, (_, r) => Array.from({length: 5}, (_, i) => <g key={`${r}${i}`}><rect x={-330 + i * 140} y={-340 + r * 170} width={80} height={110} fill={(r + i) % 2 ? '#f2d68a' : '#3a4060'} stroke={PK} strokeWidth={DL + 1} /><path d={`M ${-290 + i * 140} ${-340 + r * 170} V ${-230 + r * 170}`} stroke={PK} strokeWidth={3} /></g>))}<path d="M -420 -370 L 0 -520 L 420 -370 Z" fill="#6a5a6a" stroke={PK} strokeWidth={OL} /><path d="M -420 -370 L 0 -520 L 420 -370 L 380 -360 L 0 -496 L -380 -360 Z" fill="#f4f8ff" stroke={PK} strokeWidth={DL} />{[-260, 260].map((x) => <g key={x}><rect x={x - 26} y={-560} width={52} height={120} fill="#8a5a46" stroke={PK} strokeWidth={DL} /><Smoke f={f} id={`ehsm${x}`} x={x} y={-560} s={0.6} c="#f0f0f4" k={0.4} /></g>)}<path d="M -40 0 V -110 A 40 40 0 0 1 40 -110 V 0 Z" fill="#4a2a20" stroke={PK} strokeWidth={DL} /></g>
    <rect x={-20} y={810} width={1960} height={280} fill="#f2f4fa" stroke={PK} strokeWidth={OL} />
    <Snow f={f} id="ehsn" n={90} />
  </g>
);
export const LogCabin: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="lcs" c={['#7a8aa8', '#b8c4d4', '#e4e8f0']} clouds={2} />
    {Array.from({length: 12}, (_, i) => <Pine key={i} x={-20 + i * 170} y={660} s={0.55 + (i % 3) * 0.1} snow />)}
    <g transform="translate(960 850)">{Array.from({length: 7}, (_, i) => <rect key={i} x={-300} y={-42 - i * 42} width={600} height={42} rx={20} fill={i % 2 ? '#8a5a34' : '#9a6a3e'} stroke={PK} strokeWidth={DL + 1} />)}<path d="M -340 -294 L 0 -460 L 340 -294 Z" fill="#5a4a3a" stroke={PK} strokeWidth={OL} /><path d="M -340 -294 L 0 -460 L 340 -294 L 300 -290 L 0 -436 L -300 -290 Z" fill="#f4f8ff" stroke={PK} strokeWidth={DL} /><rect x={-60} y={-170} width={120} height={170} fill="#4a3424" stroke={PK} strokeWidth={DL} /><rect x={140} y={-200} width={90} height={80} fill="#f2d68a" stroke={PK} strokeWidth={DL} /><Glow id="lcw" x={185} y={-160} r={180} k={0.45} f={f} /><rect x={220} y={-520} width={60} height={160} fill="#8a6a5a" stroke={PK} strokeWidth={DL} /><Smoke f={f} id="lcsm" x={250} y={-520} s={0.7} c="#f0f0f4" k={0.45} /></g>
    <rect x={-20} y={840} width={1960} height={250} fill="#eef2fa" stroke={PK} strokeWidth={OL} />
    <g transform="translate(560 900)">{Array.from({length: 9}, (_, i) => <g key={i}><circle cx={(i % 3) * 44} cy={-Math.floor(i / 3) * 40} r={21} fill="#9a6a3e" stroke={PK} strokeWidth={DL} /><circle cx={(i % 3) * 44} cy={-Math.floor(i / 3) * 40} r={9} fill="#c8a070" /></g>)}</g>
    <Snow f={f} id="lcsn" n={100} />
  </g>
);

/* Галапагосы: черепаха, вьюрки, Дарвин с блокнотом */
export const Galapagos: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="gls" c={['#6aa8d8', '#cfe4ee', '#f4f0e0']} sun={[1650, 150]} />
    <path d="M 1100 600 C 1250 480 1450 470 1600 600 Z M 200 600 C 300 530 420 520 520 600 Z" fill="#7a7a8a" stroke={PK} strokeWidth={DL} />
    <rect x={-20} y={590} width={1960} height={120} fill="#3a8ab8" stroke={PK} strokeWidth={DL} />
    <path d="M -20 720 C 400 680 900 700 1300 690 C 1600 684 1800 700 1940 690 L 1940 1090 L -20 1090 Z" fill="#6a6058" stroke={PK} strokeWidth={OL} />
    {[[260, 760], [1700, 780]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[[0, -90, 26, 90], [-40, -150, 18, 44], [36, -170, 18, 50]].map(([cx, cy, rx, ry], q) => <ellipse key={q} cx={cx} cy={cy} rx={rx} ry={ry} fill="#5a9a4a" stroke={PK} strokeWidth={DL + 1} />)}</g>)}
    <g transform="translate(1180 960)"><path d="M -180 0 C -170 -120 -60 -170 20 -170 C 120 -170 190 -110 190 0 Z" fill="#7a7a4a" stroke={PK} strokeWidth={OL} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-140 + i * 44} -20 l 20 -60 l 30 0 l 14 60`} fill="none" stroke={dk('#7a7a4a', 0.35)} strokeWidth={3} />)}<path d={`M 170 -50 C 230 -${70 + Math.sin(f / 10) * 8} 280 -60 270 -30 C 250 -20 210 -30 180 -20 Z`} fill="#8a8a5a" stroke={PK} strokeWidth={DL} /><circle cx={252} cy={-56} r={4} fill={PK} />{[-120, 100].map((x) => <rect key={x} x={x} y={-10} width={36} height={30} rx={8} fill="#8a8a5a" stroke={PK} strokeWidth={DL} />)}</g>
    {[[600, 660], [700, 620], [820, 680]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(f / 8 + i) * 4})`}><ellipse rx={22} ry={16} fill="#5a4a3a" stroke={PK} strokeWidth={2} /><circle cx={16} cy={-12} r={11} fill="#5a4a3a" stroke={PK} strokeWidth={2} /><path d="M 26 -12 L 40 -8 L 26 -4 Z" fill="#e8a040" /></g>)}
    <Who f={f} id="gld" x={700} y={1000} s={0.8} look={LK5.darwin} act="write" />
  </g>
);

/* кабинет Дарвина: книга «Происхождение видов» */
export const DarwinStudy: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#6a7a64" floor="#5a4232" y={820} wainscot="#4a5a46" />
    <Shelf x={1320} y={140} w={520} rows={4} seed="dws" />
    <Win id="dww" x={200} y={180} w={300} h={340} frame="#d8ccb0" curtains="#5a3a2a" />
    {[[620, 260], [820, 300]].map(([x, y], i) => <Frame key={i} x={x} y={y} w={140} h={170}><path d={i ? 'M 20 120 Q 60 40 100 120' : 'M 30 100 L 60 40 L 90 100 Z'} stroke="#5a4a3a" strokeWidth={6} fill="none" /></Frame>)}
    <Table x={640} y={840} w={640} c="#6a4630" />
    <g transform="translate(960 812)"><rect x={-120} y={-30} width={240} height={36} fill="#3a5a3a" stroke={PK} strokeWidth={DL + 1} /><text x={0} y={-2} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={20} fill="#f0d890">ON THE ORIGIN OF SPECIES</text></g>
    <Candle x={1180} y={818} s={0.9} f={f} id="dwc" />
    <Who f={f} id="dwz" x={760} y={900} s={0.85} look={LK5.darwin} act="hold" hold={<Book x={0} y={0} s={0.7} c="#3a5a3a" />} />
  </g>
);

/* выборы Линкольна: трибуна, флаги, толпа */
export const Election: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="els" c={['#6aa8d8', '#cfe4ee', '#f4ecd8']} sun={[1700, 140]} />
    <g transform="translate(960 700)"><rect x={-500} y={-330} width={1000} height={330} fill="#efe8dc" stroke={PK} strokeWidth={OL} />{Array.from({length: 8}, (_, i) => <rect key={i} x={-460 + i * 124} y={-300} width={40} height={300} fill="#f8f4ec" stroke={PK} strokeWidth={DL} />)}<path d="M -540 -330 L 0 -460 L 540 -330 Z" fill="#e4dccc" stroke={PK} strokeWidth={OL} /></g>
    <rect x={-20} y={690} width={1960} height={400} fill="#8ab06a" stroke={PK} strokeWidth={OL} />
    <rect x={760} y={620} width={400} height={140} fill="#8a2a2a" stroke={PK} strokeWidth={OL} /><path d="M 760 650 H 1160 M 760 700 H 1160" stroke="#f4ecd8" strokeWidth={10} /><rect x={760} y={620} width={140} height={60} fill="#2a3a7a" />
    {[600, 1320].map((x, i) => <g key={x}><path d={`M ${x} 760 V 420`} stroke={PK} strokeWidth={8} /><path d={`M ${x} 420 h 120 v 70 h -120`} fill="#f4ecd8" stroke={PK} strokeWidth={DL} />{[0, 1, 2].map((k) => <path key={k} d={`M ${x} ${440 + k * 20} h 120`} stroke="#c8402a" strokeWidth={8} />)}<rect x={x} y={420} width={50} height={36} fill="#2a3a7a" /></g>)}
    <Who f={f} id="ell" x={960} y={620} s={0.6} look={LK5.lincoln} act="wave" />
    {Array.from({length: 9}, (_, i) => <Who key={i} f={f + i * 5} id={`elc${i}`} x={120 + i * 210} y={1110 + (i % 2) * 20} s={0.62} look={[PL.townsman, PL.townswoman, PL.clerk, PL.woman][i % 4]} act={i % 2 ? 'happy' : 'clap'} back />)}
    <Glow id="elg" x={960} y={500} r={600} k={0.2} />
  </g>
);

/* глобус: путешествие на другую сторону мира */
export const Globe: React.FC<{f: number}> = ({f}) => {
  const rot = (f * 2) % 400;
  return <g>
    <Desk />
    <Glow id="glg" x={960} y={500} r={700} k={0.35} c="#ffe0a0" f={f} />
    <g transform="translate(960 520)"><path d="M -60 380 H 60 L 30 330 H -30 Z" fill="#7a5a3a" stroke={PK} strokeWidth={DL + 1} /><path d="M 0 330 V 300" stroke={PK} strokeWidth={14} /><path d="M -330 0 A 330 330 0 0 1 330 0" stroke="#c8a040" strokeWidth={14} fill="none" transform="rotate(-20)" />
      <defs><clipPath id="glc"><circle r={290} /></clipPath></defs><circle r={290} fill="#5a98c8" stroke={PK} strokeWidth={OL} />
      <g clipPath="url(#glc)">{[0, 1].map((k) => <g key={k} transform={`translate(${-rot + k * 400} 0)`}><path d="M -200 -160 C -120 -200 -40 -140 -60 -40 C -80 40 -160 80 -140 180 L -230 180 C -260 80 -300 0 -200 -160 Z" fill="#8ab06a" stroke={PK} strokeWidth={DL} /><path d="M 60 -200 C 140 -220 200 -160 180 -80 C 160 0 100 40 120 140 L 40 140 C 40 60 0 0 60 -200 Z" fill="#c8b070" stroke={PK} strokeWidth={DL} /></g>)}</g>
      <circle r={290} fill="none" stroke={PK} strokeWidth={OL} /><ellipse cx={-100} cy={-120} rx={80} ry={40} fill="#fff" opacity={0.18} /></g>
  </g>;
};

/* Япония 1870-х: улица, тории, пагода, поезд */
export const JapanStreet: React.FC<{f: number; train?: boolean; sunset?: boolean; people?: (f: number) => React.ReactNode; notice?: boolean}> = ({f, train, sunset, people, notice}) => (
  <g>
    <Sky id={sunset ? 'jss' : 'jsd'} c={sunset ? ['#4a3a6a', '#d87a7a', '#f4b888'] : ['#7ab0d8', '#e8d8d8', '#f6e8d8']} sun={sunset ? [1500, 430] : undefined} clouds={2} />
    <path d="M 100 640 L 600 280 L 700 260 L 820 290 L 1300 640 Z" fill="#9aa0c0" stroke={PK} strokeWidth={DL} /><path d="M 560 320 L 600 280 L 700 260 L 820 290 L 860 330 L 760 340 L 700 320 L 640 344 Z" fill="#f4f6ff" stroke={PK} strokeWidth={DL} />
    {Array.from({length: 12}, (_, i) => { const x = -20 + i * 170, P = [[-40, -60, 40], [10, -90, 50], [50, -56, 36]]; return <g key={i} transform={`translate(${x} 650)`}>{P.map(([cx, cy, r], k) => <circle key={`o${k}`} cx={cx} cy={cy} r={r + 3} fill={PK} />)}{P.map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={['#f0a8c0', '#e890b0', '#f4c0d0'][k]} />)}</g>; })}
    <rect x={-20} y={640} width={1960} height={450} fill="#d8c8a8" stroke={PK} strokeWidth={OL} />
    {/* дома с черепичными крышами */}
    {Array.from({length: 5}, (_, i) => { const x = 60 + i * 260; return <g key={i} transform={`translate(${x} 800)`}><rect x={0} y={-160} width={220} height={160} fill="#e8dcc4" stroke={PK} strokeWidth={DL + 1} />{[0, 1, 2].map((k) => <rect key={k} x={14 + k * 70} y={-140} width={60} height={90} fill="#f6efe0" stroke={PK} strokeWidth={2} />)}{[0, 1, 2].map((k) => <path key={`l${k}`} d={`M ${44 + k * 70} -140 V -50 M ${14 + k * 70} -95 H ${74 + k * 70}`} stroke={dk('#e8dcc4', 0.3)} strokeWidth={2} />)}<path d="M -30 -160 Q 110 -190 250 -160 L 230 -200 L -10 -200 Z" fill="#3a3a48" stroke={PK} strokeWidth={DL + 1} /><rect x={80} y={-40} width={60} height={40} fill="#5a3a2a" /><rect x={20} y={-200} width={60} height={30} fill="#c8402a" stroke={PK} strokeWidth={2} /></g>; })}
    {/* тории и пагода */}
    <g transform="translate(1440 820)"><rect x={-170} y={-330} width={34} height={330} fill="#c8402a" stroke={PK} strokeWidth={DL + 1} /><rect x={136} y={-330} width={34} height={330} fill="#c8402a" stroke={PK} strokeWidth={DL + 1} /><rect x={-200} y={-300} width={400} height={28} fill="#c8402a" stroke={PK} strokeWidth={DL + 1} /><path d="M -240 -350 Q 0 -372 240 -350 L 236 -330 Q 0 -350 -236 -330 Z" fill="#2a2a2a" stroke={PK} strokeWidth={DL} /></g>
    <g transform="translate(1760 820)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-i * 130})`}><rect x={-90 + i * 12} y={-100} width={180 - i * 24} height={100} fill="#8a3a2a" stroke={PK} strokeWidth={DL + 1} /><path d={`M ${-170 + i * 20} -100 Q 0 -128 ${170 - i * 20} -100 L ${140 - i * 20} -126 L ${-140 + i * 20} -126 Z`} fill="#2a2a38" stroke={PK} strokeWidth={DL} /></g>)}</g>
    {[[960, 800], [1240, 800]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-10} y={-80} width={20} height={80} fill="#9a9aa4" stroke={PK} strokeWidth={DL} /><rect x={-26} y={-120} width={52} height={44} fill="#f4e8c8" stroke={PK} strokeWidth={DL} /><path d="M -34 -120 L 0 -144 L 34 -120 Z" fill="#9a9aa4" stroke={PK} strokeWidth={DL} /></g>)}
    {notice && <g transform="translate(1000 540) rotate(-2)"><rect x={-150} y={-110} width={300} height={220} fill="#f4ecd8" stroke={PK} strokeWidth={OL - 1} /><path d="M -80 -60 L 80 60 M -80 60 L 80 -60" stroke="#c8402a" strokeWidth={14} /><path d="M -60 -40 L 60 40" stroke="#5a5a6a" strokeWidth={10} /><text x={0} y={95} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={34} fill="#2a1e18">1876 edict</text></g>}
    {train && <g transform={`translate(${-600 + f * 7} 900)`}><rect x={0} y={-150} width={320} height={120} rx={10} fill="#2a2a32" stroke={PK} strokeWidth={DL + 1} /><rect x={230} y={-230} width={60} height={90} fill="#2a2a32" stroke={PK} strokeWidth={DL} /><rect x={-260} y={-130} width={240} height={100} rx={8} fill="#6a2a2a" stroke={PK} strokeWidth={DL} />{[60, 160, 260, -200, -80].map((x) => <circle key={x} cx={x} cy={-24} r={28} fill="#4a4a52" stroke={PK} strokeWidth={DL} />)}<Smoke f={f} id="jtsm" x={260} y={-230} s={1.2} c="#e8e8ee" k={0.6} drift={-120} /></g>}
    {people?.(f)}
  </g>
);

/* последняя битва самураев 1877: холм, знамёна, закат */
export const LastBattle: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="lbs" c={['#3a2a4a', '#c8604a', '#f4a060']} sun={[1500, 520]} clouds={2} />
    <path d="M -20 760 C 400 600 900 560 1300 640 C 1600 700 1800 720 1940 700 L 1940 1090 L -20 1090 Z" fill="#5a4a3a" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 7}, (_, i) => { const x = 300 + i * 160, y = 640 - Math.sin((i / 6) * Math.PI) * 60; return <g key={i}><path d={`M ${x} ${y} V ${y - 220}`} stroke={PK} strokeWidth={6} /><path d={`M ${x} ${y - 220} h 60 v 140 h -60`} fill={i % 2 ? '#f4ecd8' : '#c8402a'} stroke={PK} strokeWidth={DL} /><circle cx={x + 30} cy={y - 160} r={16} fill={i % 2 ? '#c8402a' : '#f4ecd8'} /></g>; })}
    {[0, 1, 2, 3].map((i) => <Who key={i} f={f + i * 6} id={`lb${i}`} x={520 + i * 220} y={700 - Math.sin(((i + 1) / 5) * Math.PI) * 50} s={0.6} look={i % 2 ? LK5.samurai2 : LK5.samurai} act={i === 1 ? 'point' : 'idle'} hold={<path d="M 0 0 L 70 -120" stroke="#c8c8d0" strokeWidth={6} />} />)}
    <Fog f={f} id="lbfg" y0={800} y1={1080} c="#e8b090" k={0.25} />
  </g>
);

/* Дикий Запад 1881: салун, банк, отель, О.К. Коррал */
export const WildWest: React.FC<{f: number; duel?: boolean; sunset?: boolean}> = ({f, duel, sunset}) => (
  <g>
    <Sky id={sunset ? 'wws' : 'wwd'} c={sunset ? ['#4a3a6a', '#d88a6a', '#f4c080'] : ['#7ab0d8', '#f0dcc0', '#f8e8c8']} sun={sunset ? [1500, 460] : [300, 160]} clouds={2} />
    <path d="M -20 660 L 120 660 L 160 470 L 420 470 L 460 660 L 1300 660 L 1340 510 L 1600 510 L 1640 660 L 1940 660 L 1940 720 L -20 720 Z" fill="#c88a6a" stroke={PK} strokeWidth={DL} />
    <rect x={-20} y={710} width={1960} height={380} fill="#e0b880" stroke={PK} strokeWidth={OL} />
    {[[40, 420, '#a8683a', 'SALOON'], [520, 360, '#c88a5a', 'BANK'], [1240, 420, '#9a5a3a', 'HOTEL'], [1700, 280, '#b8784a', 'O.K. CORRAL']].map(([x, w, c, s], i) => <g key={i}>
      <rect x={x as number} y={430} width={w as number} height={300} fill={c as string} stroke={PK} strokeWidth={OL} />
      {Array.from({length: 10}, (_, k) => <path key={k} d={`M ${x as number} ${450 + k * 28} H ${(x as number) + (w as number)}`} stroke={dk(c as string, 0.2)} strokeWidth={2} />)}
      <rect x={x as number} y={370} width={w as number} height={70} fill={dk(c as string, 0.15)} stroke={PK} strokeWidth={OL - 1} />
      <text x={(x as number) + (w as number) / 2} y={418} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={900} fontSize={i === 3 ? 34 : 44} fill="#f4e8c8">{s}</text>
      <path d={`M ${(x as number) + (w as number) / 2 - 44} 730 V 600 H ${(x as number) + (w as number) / 2 + 44} V 730 Z`} fill="#3a2414" stroke={PK} strokeWidth={DL} />
      <rect x={x as number} y={560} width={w as number} height={16} fill="#6a4a2a" stroke={PK} strokeWidth={2} />
      {[0, 1].map((k) => <rect key={k} x={(x as number) + 30 + k * ((w as number) - 110)} y={470} width={50} height={60} fill="#f2d68a" stroke={PK} strokeWidth={DL} />)}
    </g>)}
    <path d="M 1000 760 V 700 M 1200 760 V 700 M 990 710 H 1210" stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" />
    {[[480, 760], [540, 770]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(0.6)`}><path d="M -34 0 C -42 -36 -42 -72 -34 -100 L 34 -100 C 42 -72 42 -36 34 0 Z" fill="#7a4e30" stroke={PK} strokeWidth={OL - 2} /></g>)}
    {[[90, 1040], [1880, 1020]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(0.8)`}><path d="M -20 0 V -150 Q 0 -176 20 -150 V 0 Z M 20 -70 H 46 V -110 Q 58 -124 70 -110 V -56 Q 70 -44 56 -44 H 20" fill="#5a9a4a" stroke={PK} strokeWidth={OL} /></g>)}
    <g transform={`translate(${(f * 7) % 2300 - 200} 980) rotate(${f * 9})`}><circle r={46} fill="none" stroke="#8a6a3a" strokeWidth={5} /><path d="M -40 0 L 40 0 M 0 -40 L 0 40 M -28 -28 L 28 28 M -28 28 L 28 -28" stroke="#8a6a3a" strokeWidth={4} /></g>
    {duel ? <><Who f={f} id="ww1" x={600} y={960} s={0.8} look={LK5.cowboy} act="point" /><Who f={f + 7} id="ww2" x={1340} y={960} s={0.8} look={LK5.cowboy2} act="point" facing={-1} /></>
      : <><Who f={f} id="ww3" x={walkXl(300, f, 0.7)} y={980} s={0.7} look={LK5.cowboy} act="walk" /><Who f={f + 5} id="ww4" x={1500} y={960} s={0.7} look={LK5.cowboy2} act="look" facing={-1} /></>}
    <Fog f={f} id="wwd" y0={760} y1={1060} c="#f0c890" k={0.25} n={6} speed={1.4} />
  </g>
);
const walkXl = (x0: number, f: number, s: number) => x0 + f * 6.67 * s;

/* мастерская карт в Киото 1889 */
export const KyotoShop: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#d8c8a8" floor="#b89870" y={820} planks />
    {Array.from({length: 6}, (_, i) => <g key={i}><rect x={120 + i * 290} y={120} width={250} height={500} fill="#f6efe0" stroke={PK} strokeWidth={DL + 1} />{Array.from({length: 4}, (_, k) => <path key={k} d={`M ${120 + i * 290} ${220 + k * 100} H ${370 + i * 290}`} stroke={dk('#f6efe0', 0.25)} strokeWidth={3} />)}<path d={`M ${245 + i * 290} 120 V 620`} stroke={dk('#f6efe0', 0.25)} strokeWidth={3} /></g>)}
    {[480, 1440].map((x, i) => <g key={x}><path d={`M ${x} 60 V 120`} stroke={PK} strokeWidth={4} /><rect x={x - 30} y={120} width={60} height={90} rx={20} fill="#e8503a" stroke={PK} strokeWidth={DL} /><Glow id={`kyl${i}`} x={x} y={165} r={200} k={0.45} c="#ffb060" f={f} /></g>)}
    <path d="M 300 360 H 1620" stroke={PK} strokeWidth={4} />
    {Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${360 + i * 130} 370) rotate(${Math.sin(f / 15 + i) * 4})`}><rect x={-40} y={0} width={80} height={120} rx={6} fill="#fff8ea" stroke={PK} strokeWidth={DL} /><circle cx={0} cy={44} r={20} fill={['#c8402a', '#2a6a4a', '#e8b030', '#3a5a9a'][i % 4]} /><path d="M -30 90 Q 0 70 30 90" stroke={['#2a6a4a', '#c8402a'][i % 2]} strokeWidth={6} fill="none" /></g>)}
    <Table x={600} y={840} w={720} c="#6a4a34" />
    {Array.from({length: 6}, (_, i) => <rect key={i} x={660 + i * 100} y={800} width={70} height={30} rx={4} fill="#fff8ea" stroke={PK} strokeWidth={2} transform={`rotate(${(i % 3 - 1) * 8} ${695 + i * 100} 815)`} />)}
    <Who f={f} id="kya" x={1100} y={920} s={0.82} look={LK5.artisan} act="write" facing={-1} />
  </g>
);

/* вставка: игральные карты ручной росписи */
export const CardsInsert: React.FC<{f: number}> = ({f}) => (
  <g>
    <Desk />
    <Glow id="cig" x={960} y={500} r={700} k={0.35} c="#ffe0a0" f={f} />
    {Array.from({length: 7}, (_, i) => { const a = (i - 3) * 12 * ease01(f, 4, 20); return <g key={i} transform={`translate(960 900) rotate(${a}) translate(0 -420)`}><rect x={-110} y={-170} width={220} height={340} rx={14} fill="#fff8ea" stroke={PK} strokeWidth={OL - 1} /><circle cx={0} cy={-40} r={60} fill={['#c8402a', '#2a6a4a', '#e8b030', '#3a5a9a', '#c8402a', '#7a4a9a', '#2a8a8a'][i]} stroke={PK} strokeWidth={DL} /><path d="M -80 100 Q 0 40 80 100" stroke="#2a6a4a" strokeWidth={10} fill="none" /><path d="M -70 -140 h 30 M 40 140 h 30" stroke="#8a2a1a" strokeWidth={6} /></g>; })}
    <Cue f={f} at={6} name="card" vol={0.12} />
  </g>
);
/* вставка: геймпад — «та же компания сегодня» */
export const GamepadInsert: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect width={1920} height={1080} fill="#2a2a4a" />
    <Glow id="gpg" x={960} y={540} r={700} k={0.4} c="#8ab0ff" f={f} />
    <g transform={`translate(960 560) rotate(${Math.sin(f / 10) * 3})`}><path d="M -360 -120 H 360 C 480 -120 520 40 480 160 C 450 240 360 240 300 160 L 220 60 H -220 L -300 160 C -360 240 -450 240 -480 160 C -520 40 -480 -120 -360 -120 Z" fill="#e8e8f0" stroke={PK} strokeWidth={OL + 2} /><path d="M -320 -30 H -200 M -260 -90 V 30" stroke={PK} strokeWidth={34} strokeLinecap="round" />{[[260, -70, '#c8402a'], [330, 0, '#2a8a5a'], [260, 70, '#3a5ad8'], [190, 0, '#e8b030']].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={34} fill={c as string} stroke={PK} strokeWidth={DL + 1} />)}</g>
  </g>
);

/* кинотеатр 1977: очередь, афиша */
export const Cinema: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="cns2" c={['#0e1230', '#22284e', '#3a3a62']} stars clouds={0} />
    <rect x={260} y={200} width={1400} height={720} fill="#5a3a6a" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 14}, (_, r) => <path key={r} d={`M 260 ${240 + r * 48} H 1660`} stroke={dk('#5a3a6a', 0.2)} strokeWidth={2} />)}
    <rect x={320} y={240} width={1280} height={170} fill="#2a1a3a" stroke={PK} strokeWidth={OL - 1} />
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={340 + i * 48} cy={252} r={7} fill={(Math.floor(f / 4) + i) % 3 ? '#ffe8a0' : '#8a7a50'} />)}
    {Array.from({length: 26}, (_, i) => <circle key={`b${i}`} cx={340 + i * 48} cy={398} r={7} fill={(Math.floor(f / 4) + i + 1) % 3 ? '#ffe8a0' : '#8a7a50'} />)}
    <text x={960} y={350} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={900} fontSize={86} fill="#f4e8c8">NOW SHOWING</text>
    <Glow id="cnm" x={960} y={320} r={700} k={0.3} c="#ffe0a0" f={f} />
    <rect x={420} y={470} width={300} height={400} fill="#1a1a3a" stroke="#e8c870" strokeWidth={8} />
    {Array.from({length: 20}, (_, i) => <circle key={i} cx={440 + R(`cs${i}`) * 260} cy={490 + R(`csy${i}`) * 360} r={2} fill="#fff" />)}
    <path d="M 500 820 L 640 520" stroke="#ff6a6a" strokeWidth={12} strokeLinecap="round" /><path d="M 640 820 L 500 520" stroke="#6ab0ff" strokeWidth={12} strokeLinecap="round" />
    <rect x={860} y={600} width={200} height={320} fill="#fff4d0" stroke={PK} strokeWidth={DL + 1} /><Glow id="cnd" x={960} y={760} r={300} k={0.5} f={f} />
    <rect x={1200} y={470} width={300} height={400} fill="#3a2440" stroke="#e8c870" strokeWidth={8} /><text x={1350} y={690} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={900} fontSize={80} fill="#f4e8c8">1977</text>
    <rect x={-20} y={910} width={1960} height={180} fill="#2e2a38" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 7}, (_, i) => <Who key={i} f={f + i * 5} id={`cq${i}`} x={420 + i * 170} y={1000 + (i % 2) * 10} s={0.62} look={[LK5.fan, LK5.fan2, PL.modern, LK5.fan, PL.woman, LK5.fan2, PL.clerk][i]} act={i % 3 === 0 ? 'happy' : 'idle'} facing={i % 2 ? -1 : 1} />)}
  </g>
);

/* тюремный двор ночью с гильотиной */
export const Guillotine: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="gls2" c={['#141a2a', '#2a3044', '#3e4458']} clouds={2} />
    <rect x={-20} y={300} width={1960} height={620} fill="#5a5a68" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 11}, (_, r) => Array.from({length: 20}, (_, i) => <rect key={`${r}${i}`} x={-40 + i * 100 + (r % 2) * 50} y={300 + r * 56} width={98} height={54} fill="none" stroke={dk('#5a5a68', 0.25)} strokeWidth={2} />))}
    {[400, 1500].map((x) => <g key={x}><rect x={x} y={420} width={120} height={160} fill="#2a2a38" stroke={PK} strokeWidth={DL + 1} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${x + 15 + k * 30} 420 V 580`} stroke="#4a4a58" strokeWidth={6} />)}</g>)}
    <rect x={-20} y={900} width={1960} height={200} fill="#3a3a44" stroke={PK} strokeWidth={OL} />
    <g transform="translate(960 900)"><rect x={-200} y={-60} width={400} height={60} fill="#5a4030" stroke={PK} strokeWidth={OL - 1} />{[-120, 120].map((x) => <rect key={x} x={x - 20} y={-640} width={40} height={580} fill="#6a4a34" stroke={PK} strokeWidth={OL - 1} />)}<rect x={-160} y={-680} width={320} height={50} fill="#5a4030" stroke={PK} strokeWidth={OL - 1} /><path d="M -100 -540 L 100 -490 L 100 -440 L -100 -490 Z" fill="#b8b8c4" stroke={PK} strokeWidth={DL} /></g>
    <g transform="translate(1650 380)"><path d="M 0 -40 V 20 M -30 -40 H 0" stroke={PK} strokeWidth={8} /><path d="M -24 20 H 24 L 30 90 H -30 Z" fill="#e8eeff" stroke={PK} strokeWidth={6} /><Glow id="gll" x={0} y={60} r={300} k={0.4} c="#d8e0ff" f={f} /></g>
    <Fog f={f} id="glf" y0={600} y1={1000} c="#9aa0b8" k={0.35} />
  </g>
);

/* Гёбекли-Тепе: холм, раскоп, Т-образные столбы с резьбой, археолог */
export const Gobekli: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="gbs" c={['#7a7aa8', '#f2b0a0', '#fde2c0']} sun={[1500, 400]} clouds={2} />
    <Beam id="gbb" x0={1500} x1={900} y0={400} w0={40} w1={900} y1={1100} k={0.12} c="#ffe0b0" />
    <path d="M -20 640 C 400 560 1000 540 1940 600 L 1940 700 L -20 700 Z" fill="#b89a7a" stroke={PK} strokeWidth={DL} />
    <rect x={-20} y={640} width={1960} height={450} fill="#c8a880" stroke={PK} strokeWidth={OL} />
    <path d="M 260 760 C 600 700 1300 700 1660 760 L 1500 1040 L 420 1040 Z" fill="#a88a68" stroke={PK} strokeWidth={OL} />
    {[[600, 1], [960, 1.3], [1320, 1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 980) scale(${s})`}><rect x={-40} y={-320} width={80} height={320} fill="#d8c8a8" stroke={PK} strokeWidth={OL - 1} /><rect x={-110} y={-400} width={220} height={90} rx={10} fill="#d8c8a8" stroke={PK} strokeWidth={OL - 1} /><rect x={20} y={-320} width={20} height={320} fill={dk('#d8c8a8', 0.15)} /><path d="M -26 -240 C 0 -270 30 -250 20 -200 C 10 -180 -10 -190 -26 -240 Z" fill="none" stroke="#8a7a5a" strokeWidth={5} /><path d="M -20 -140 C 0 -160 20 -120 0 -100" stroke="#8a7a5a" strokeWidth={5} fill="none" /></g>)}
    <Who f={f} id="gba" x={1700} y={940} s={0.72} look={LK5.archaeo} act="point" facing={-1} />
    {Array.from({length: 14}, (_, i) => { const x = R(`gbg${i}`) * 1920, y = 660 + R(`gby${i}`) * 80; return <path key={i} d={`M ${x} ${y} q -4 -16 -10 -24 M ${x} ${y} q 2 -18 0 -30`} stroke="#8a8a4a" strokeWidth={4} fill="none" />; })}
  </g>
);
