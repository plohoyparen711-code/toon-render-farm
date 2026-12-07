// 27.11 — декорации частей 3–5 (мир ацтеков) в новом стиле: карта через океан, Теночтитлан на воде (дамбы, каналы,
// чинампы, каноэ), союз трёх городов, полосы времени, акведук, зверинец, испанцы на дамбе, Мачу-Пикчу,
// Теотиуакан, Оксфорд сегодня, пирамиды Гизы с Клеопатрой.
import React from 'react';
import {interpolate, random} from 'remotion';
import {PK, PL, PepLook, Pep} from '../pep';
import {OL, DL, dk, lt, mx, Glow, Beam, Who, FgCrowd} from '../pb';
import {Volcano, Adobe} from './market4';
import {Smoke} from '../fx';
import {Cue, ease01} from '../kit';

const R = (s: string) => random(s);
const HAND = "'Caveat', cursive";
const cl01 = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const LK3: Record<string, PepLook> = {
  spaniard: {skin: '#f0d0b0', hair: '#3a2a20', hairStyle: 'short', top: 'coat', cloth: '#7a7e88', cloth2: '#c8402a', hat: 'helmet', beard: 'full'},
  cortes: {skin: '#f0d0b0', hair: '#2a1e18', hairStyle: 'short', top: 'coat', cloth: '#3a3a44', cloth2: '#c8a040', beard: 'full', hat: 'helmet', wide: 1.1},
  cleo: {skin: '#e6c29a', hair: '#1a1412', hairStyle: 'bob', top: 'dress', cloth: '#f6f0e2', cloth2: '#d8a030', hat: 'crown'},
  inca: {skin: '#c08a5c', hair: '#1a1412', hairStyle: 'short', top: 'tunic', cloth: '#c8402a', cloth2: '#e8b030'},
  farmer: {skin: '#c08a5c', hair: '#1a1412', hairStyle: 'short', top: 'tunic', cloth: '#e8dcc0', cloth2: '#5a8a4a'},
  modern: {skin: '#f2d6b6', hair: '#6a4a2a', hairStyle: 'side', top: 'sweater', cloth: '#3a5a8a', cloth2: '#f4f2ee'},
  modern2: {skin: '#d8a878', hair: '#1a1412', hairStyle: 'bob', top: 'jacket', cloth: '#8a3a3a'},
};

const Sky: React.FC<{id: string; c: [string, string, string]; sun?: [number, number]; clouds?: number; stars?: boolean}> = ({id, c, sun, clouds = 3, stars}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.65" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
    <rect x={-20} y={-20} width={1960} height={1120} fill={`url(#${id})`} />
    {stars && Array.from({length: 40}, (_, i) => <circle key={i} cx={R(`${id}x${i}`) * 1920} cy={R(`${id}y${i}`) * 400} r={1.8} fill="#fff" opacity={0.7} />)}
    {sun && <><circle cx={sun[0]} cy={sun[1]} r={66} fill="#fff2c4" stroke={PK} strokeWidth={DL} /><Glow id={`${id}s`} x={sun[0]} y={sun[1]} r={380} k={0.45} /></>}
    {Array.from({length: clouds}, (_, i) => { const x = 200 + i * (1500 / clouds) + R(`${id}c${i}`) * 200, y = 110 + R(`${id}y${i}`) * 140, s = 0.6 + R(`${id}s${i}`) * 0.5; const P = [[-90, 10, 40], [-40, -14, 52], [20, -24, 60], [80, -6, 46], [120, 12, 34]]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{P.map(([cx, cy, r], k) => <circle key={`o${k}`} cx={cx} cy={cy} r={r + 3} fill={PK} />)}<rect x={-130} y={10} width={290} height={36} rx={18} fill={PK} />{P.map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k === 3 ? '#eef2f6' : '#fff'} />)}<rect x={-127} y={13} width={284} height={30} rx={15} fill="#eef2f6" /></g>; })}
  </g>
);
const Desk: React.FC = () => <g><rect width={1920} height={1080} fill="#7a5236" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M -20 ${i * 124} H 1940`} stroke={PK} strokeWidth={DL} />)}</g>;

/* карта: из Европы через океан в Америку, кораблик плывёт по пунктиру */
export const OceanMap: React.FC<{f: number; len: number}> = ({f, len}) => {
  const k = cl01(f, 6, len - 4);
  const path = 'M 1300 330 C 1100 300 800 360 560 520';
  const bx = 1300 + (560 - 1300) * k, by = 330 + (520 - 330) * k - Math.sin(k * Math.PI) * 60;
  return <g>
    <Desk />
    <g transform="translate(960 540) rotate(-1.5)">
      <rect x={-860} y={-470} width={1720} height={940} fill="#ecdcb4" stroke={PK} strokeWidth={OL} />
      <rect x={-830} y={-440} width={1660} height={880} fill="#a8c8d8" stroke={PK} strokeWidth={DL} />
      {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${-760 + R(`ow${i}`) * 1500} ${-380 + R(`oh${i}`) * 760} q 18 -6 36 0`} stroke="#7aa8c0" strokeWidth={3} fill="none" />)}
      <path d="M -700 -360 C -560 -400 -420 -300 -380 -160 C -340 -40 -420 40 -360 120 C -300 200 -360 300 -300 420 L -520 420 C -560 300 -640 200 -600 60 C -560 -60 -760 -200 -700 -360 Z" fill="#c8b890" stroke={PK} strokeWidth={DL + 1} />
      <path d="M 280 -400 C 420 -440 600 -380 640 -260 C 700 -100 560 -40 600 100 C 640 220 520 300 460 420 L 300 420 C 360 280 260 200 300 80 C 320 -40 200 -120 280 -400 Z" fill="#c8b890" stroke={PK} strokeWidth={DL + 1} />
      <text x={-520} y={-80} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={56} fill="#5a4a3a">Americas</text>
      <text x={460} y={-180} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={56} fill="#5a4a3a">Europe</text>
      <circle cx={-480} cy={-20} r={14} fill="#2a6a8a" stroke={PK} strokeWidth={DL} />
      <circle cx={340} cy={-210} r={14} fill="#8a2a1a" stroke={PK} strokeWidth={DL} />
    </g>
    <path d={path} stroke="#8a2a1a" strokeWidth={6} fill="none" strokeDasharray="16 12" opacity={0.85} />
    <g transform={`translate(${bx} ${by})`}><path d="M -40 0 L 40 0 L 28 18 L -28 18 Z" fill="#7a4a24" stroke={PK} strokeWidth={DL} /><path d="M 0 0 V -60 L 34 -14 Z" fill="#f4ecd8" stroke={PK} strokeWidth={DL} /></g>
    <Cue f={f} at={6} name="swish" vol={0.06} />
  </g>;
};

/* Теночтитлан: город на воде; stage 0..1 — от хижин до столицы; dusk — вечер с дымом */
export const TenochCity: React.FC<{f: number; stage?: number; dusk?: boolean; spaniards?: boolean}> = ({f, stage = 1, dusk, spaniards}) => (
  <g>
    <Sky id={dusk ? 'tcd' : 'tcs'} c={dusk ? ['#2e2a4e', '#8a5a6a', '#e08a6a'] : ['#6aa8d8', '#bcd8ec', '#f4ecd8']} sun={dusk ? [1500, 420] : [1650, 150]} clouds={dusk ? 2 : 3} />
    <Volcano x={250} y={560} w={640} h={300} c={dusk ? '#5a5070' : '#8a92b8'} seed="tv1" />
    <Volcano x={1700} y={560} w={700} h={340} c={dusk ? '#504868' : '#8088ae'} seed="tv2" />
    <path d="M -20 560 C 400 530 900 545 1300 535 C 1600 528 1800 540 1940 548 L 1940 580 L -20 580 Z" fill="#6a8a5a" stroke={PK} strokeWidth={DL} />
    <rect x={-20} y={575} width={1960} height={520} fill={dusk ? '#4a5a80' : '#5a90b8'} stroke={PK} strokeWidth={DL} />
    {Array.from({length: 24}, (_, i) => <path key={i} d={`M ${R(`tw${i}`) * 1900} ${600 + R(`ty${i}`) * 460} q 20 -6 40 0`} stroke="#c8e0f0" strokeWidth={3} fill="none" opacity={0.8} />)}
    {/* остров-город */}
    <path d="M 300 760 C 500 640 1400 630 1660 740 C 1600 820 400 830 300 760 Z" fill="#d6c29c" stroke={PK} strokeWidth={OL - 1} />
    {stage > 0.3 && Array.from({length: 30}, (_, i) => { const row = Math.floor(i / 10), x = 380 + (i % 10) * 125 + row * 30, y = 720 + row * 34; if (Math.abs(x - 960) < 160 && row < 2) return null; return <g key={i} opacity={Math.min(1, (stage - 0.3) * 3 - (i % 5) * 0.1)}><Adobe x={x} y={y} w={90 + (i % 3) * 14} h={44 + (i % 4) * 8} c={['#ece0c8', '#e4d6b8', '#f0e6d0'][i % 3]} seed={`tca${i}`} /></g>; })}
    {stage <= 0.3 && Array.from({length: 4}, (_, i) => <g key={i} transform={`translate(${780 + i * 120} 730)`}><path d="M -46 0 L -46 -40 L 0 -80 L 46 -40 L 46 0 Z" fill="#c8a868" stroke={PK} strokeWidth={DL} /><path d="M -12 0 V -28 H 12 V 0 Z" fill="#4a3424" /></g>)}
    {/* храм */}
    {stage > 0.5 && <g transform="translate(960 700) scale(0.55)" opacity={Math.min(1, (stage - 0.5) * 3)}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-300 + i * 50} y={-(i + 1) * 70} width={600 - i * 100} height={72} fill={i % 2 ? '#d8c4a0' : '#e4d2b0'} stroke={PK} strokeWidth={DL + 2} />)}
      <path d="M -60 0 L -40 -280 L 40 -280 L 60 0 Z" fill="#cdb894" stroke={PK} strokeWidth={DL + 2} />
      {[-90, 90].map((x, i) => <g key={x}><rect x={x - 60} y={-400} width={120} height={120} fill="#efe4cc" stroke={PK} strokeWidth={DL + 2} /><rect x={x - 60} y={-400} width={120} height={40} fill={i ? '#3a6ab0' : '#c8402a'} stroke={PK} strokeWidth={DL} /><path d={`M ${x - 22} -280 V -330 H ${x + 22} V -280 Z`} fill="#2a1a14" /></g>)}
    </g>}
    {/* дамбы */}
    {stage > 0.4 && <><path d="M -20 900 L 420 780 L 460 790 L 30 930 Z" fill="#c8b898" stroke={PK} strokeWidth={DL + 1} /><path d="M 1940 880 L 1560 770 L 1520 784 L 1900 910 Z" fill="#c8b898" stroke={PK} strokeWidth={DL + 1} /></>}
    {/* чинампы */}
    {stage > 0.6 && Array.from({length: 6}, (_, i) => <g key={`ch${i}`}><rect x={80 + i * 300} y={930 + (i % 2) * 40} width={230} height={40} rx={10} fill="#6a9a4a" stroke={PK} strokeWidth={DL} />{Array.from({length: 7}, (_, q) => <circle key={q} cx={100 + i * 300 + q * 32} cy={928 + (i % 2) * 40} r={10} fill={['#e8c040', '#d84a6a', '#5aaa4a'][(q + i) % 3]} stroke={PK} strokeWidth={1.5} />)}</g>)}
    {/* каноэ */}
    {[0, 1, 2].map((i) => <g key={`bt${i}`} transform={`translate(${(260 + i * 600 + f * (1.4 + i * 0.4)) % 2100 - 90} ${1030 + i * 18 + Math.sin(f / 12 + i) * 3})`}><path d="M -80 -10 L 80 -10 L 66 8 L -66 8 Z" fill="#7a4a24" stroke={PK} strokeWidth={DL} /><g transform="translate(0 -8) scale(0.28)"><Pep f={f + i * 7} id={`tcb${i}`} look={PL.aztec} act="idle" /></g></g>)}
    {dusk && [700, 1100, 1400].map((x, i) => <Smoke key={x} f={f + i * 20} id={`tcsm${i}`} x={x} y={660} s={1.6} c="#5a5060" k={0.45} drift={80} />)}
    {spaniards && <g>{[0, 1, 2].map((i) => <Who key={i} f={f + i * 6} id={`tsp${i}`} x={120 + i * 150} y={1000 + (i % 2) * 20} s={0.7} look={i ? LK3.spaniard : LK3.cortes} act={i === 1 ? 'shock' : 'look'} back />)}</g>}
  </g>
);

/* крупно: каналы вместо улиц */
export const Canals: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="cns" c={['#6aa8d8', '#cfe4ee', '#f4ecd8']} sun={[1700, 140]} clouds={2} />
    {Array.from({length: 7}, (_, i) => <Adobe key={i} x={-40 + i * 290} y={620} w={240} h={150 + (i % 3) * 30} c={['#ece0c8', '#e4d6b8', '#f0e6d0'][i % 3]} seed={`cna${i}`} two={i % 3 === 1} />)}
    <rect x={-20} y={610} width={1960} height={40} fill="#c8b898" stroke={PK} strokeWidth={DL} />
    <rect x={-20} y={650} width={1960} height={440} fill="#5a90b8" stroke={PK} strokeWidth={DL} />
    {Array.from({length: 20}, (_, i) => <path key={i} d={`M ${R(`cnw${i}`) * 1900} ${680 + R(`cny${i}`) * 380} q 20 -6 40 0`} stroke="#c8e0f0" strokeWidth={3} fill="none" />)}
    {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 1400 - f * 2.4 : 300 + f * 2.8} ${i ? 900 : 1000})`}><path d="M -150 -14 L 150 -14 L 126 14 L -126 14 Z" fill="#7a4a24" stroke={PK} strokeWidth={DL + 1} />{[0, 1, 2].map((q) => <circle key={q} cx={-70 + q * 50} cy={-30} r={18} fill={['#e8c040', '#5aaa4a', '#d84a6a'][q]} stroke={PK} strokeWidth={2} />)}<g transform="translate(90 -12) scale(0.45)"><Pep f={f} id={`cnr${i}`} look={i ? LK3.farmer : PL.aztec} act="push" facing={i ? -1 : 1} /></g><path d={`M 110 -120 L ${150} 40`} stroke="#6a4a2a" strokeWidth={7} /></g>)}
  </g>
);

/* чинампы крупно: фермеры собирают кукурузу и цветы */
export const Chinampas: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="chs" c={['#7ab0d8', '#d8e8ec', '#f4ecd8']} sun={[300, 160]} clouds={3} />
    <Volcano x={1500} y={560} w={760} h={330} c="#8a92b8" seed="chv" />
    <rect x={-20} y={560} width={1960} height={540} fill="#5a90b8" stroke={PK} strokeWidth={DL} />
    {[[620, 0.7], [800, 1]].map(([y, s], r) => Array.from({length: 4}, (_, i) => { const x = -100 + i * 520 + (r ? 120 : 0); return <g key={`${r}${i}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={0} y={0} width={420} height={90} rx={14} fill="#6a5a3a" stroke={PK} strokeWidth={DL + 1} /><rect x={0} y={0} width={420} height={24} rx={10} fill="#7aaa5a" stroke={PK} strokeWidth={DL} />
      {Array.from({length: 7}, (_, q) => (q + i) % 3 === 0
        ? <g key={q} transform={`translate(${30 + q * 58} 6)`}><path d="M 0 0 V -90" stroke="#5a8a3a" strokeWidth={6} /><path d="M 0 -40 l -26 -20 M 0 -60 l 26 -20" stroke="#6aaa4a" strokeWidth={8} strokeLinecap="round" /><ellipse cx={8} cy={-60} rx={8} ry={18} fill="#e8c040" stroke={PK} strokeWidth={2} /></g>
        : <g key={q} transform={`translate(${30 + q * 58} 6)`}><path d="M 0 0 V -36" stroke="#5a8a3a" strokeWidth={4} /><circle cx={0} cy={-42} r={12} fill={['#d84a6a', '#f0a030', '#e86a9a'][(q + i) % 3]} stroke={PK} strokeWidth={2} /></g>)}
      {[0, 1].map((p) => <rect key={p} x={20 + p * 360} y={20} width={14} height={80} fill="#5a3a24" />)}
    </g>; }))}
    <Who f={f} id="chf1" x={560} y={870} s={0.6} look={LK3.farmer} act="write" />
    <Who f={f + 7} id="chf2" x={1260} y={880} s={0.6} look={PL.aztecW} act="hold" facing={-1} hold={<g><path d="M -30 0 L -24 -40 L 24 -40 L 30 0 Z" fill="#c8a060" stroke={PK} strokeWidth={DL} /><circle cx={0} cy={-46} r={10} fill="#d84a6a" /></g>} />
  </g>
);

/* какао-бобы как деньги: монетки-бобы падают в мешочек, ценники */
export const CocoaMoney: React.FC<{f: number}> = ({f}) => (
  <g>
    <Desk />
    <Glow id="cmg" x={960} y={480} r={700} k={0.4} c="#ffe0a0" f={f} />
    <g transform="translate(960 760)"><path d="M -200 0 C -240 -160 -140 -240 0 -240 C 140 -240 240 -160 200 0 Z" fill="#c8a060" stroke={PK} strokeWidth={OL} /><path d="M -120 -230 Q 0 -280 120 -230" stroke="#8a5a2a" strokeWidth={14} fill="none" />
      {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-140 + (i % 7) * 46} cy={-250 - Math.floor(i / 7) * 30} rx={22} ry={14} fill="#6a3a20" stroke={PK} strokeWidth={DL} />)}</g>
    {Array.from({length: 6}, (_, i) => { const t = ((f + i * 9) % 54) / 54; return <ellipse key={i} cx={760 + i * 80} cy={120 + t * 380} rx={22} ry={14} fill="#6a3a20" stroke={PK} strokeWidth={DL} transform={`rotate(${t * 360} ${760 + i * 80} ${120 + t * 380})`} opacity={t < 0.95 ? 1 : 0} />; })}
    {[[360, 400, '1 rabbit', '30'], [1560, 420, '1 tomato', '1']].map(([x, y, item, n], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i ? 4 : -4})`}><rect x={-170} y={-90} width={340} height={180} rx={12} fill="#f4ecd8" stroke={PK} strokeWidth={OL - 1} /><text x={0} y={-20} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={52} fill="#2a1e18">{item}</text><text x={0} y={52} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={52} fill="#8a3a20">= {n} beans</text></g>)}
  </g>
);

/* акведук с холмов */
export const Aqueduct: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="aqs" c={['#7ab0d8', '#e0e8e0', '#f6e8c8']} sun={[260, 170]} clouds={2} />
    <path d="M -20 520 C 300 420 600 460 900 500 L 900 700 L -20 700 Z" fill="#7a9a60" stroke={PK} strokeWidth={DL + 1} />
    {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${40 + i * 100} ${480 + (i % 3) * 14})`}><rect x={-6} y={-40} width={12} height={40} fill="#6a4630" /><circle cx={0} cy={-52} r={26} fill="#4a7a44" stroke={PK} strokeWidth={DL} /></g>)}
    <rect x={-20} y={690} width={1960} height={400} fill="#5a90b8" stroke={PK} strokeWidth={DL} />
    {/* акведук: арки и жёлоб с водой */}
    <path d="M -20 500 L 1940 660 L 1940 700 L -20 540 Z" fill="#c8b898" stroke={PK} strokeWidth={OL - 1} />
    {Array.from({length: 12}, (_, i) => { const x = -40 + i * 170, top = 540 + i * 14; return <g key={i}><rect x={x} y={top} width={44} height={1000 - top} fill="#b8a888" stroke={PK} strokeWidth={DL + 1} />{i < 11 && <path d={`M ${x + 44} ${top + 70} Q ${x + 107} ${top + 10} ${x + 170} ${top + 84}`} stroke={PK} strokeWidth={DL + 1} fill="none" />}</g>; })}
    <path d="M -20 504 L 1940 664 L 1940 676 L -20 516 Z" fill="#7ac0e8" />
    {Array.from({length: 10}, (_, i) => { const q = ((f * 2.2 + i * 26) % 260) / 260; return <circle key={i} cx={-20 + q * 1960} cy={510 + q * 160} r={5} fill="#e8f6ff" />; })}
    <Village x0={1300} x1={1900} y={700} />
    <g transform={`translate(${600 + f * 1.4} 960)`}><path d="M -80 -10 L 80 -10 L 66 8 L -66 8 Z" fill="#7a4a24" stroke={PK} strokeWidth={DL} /><g transform="translate(0 -8) scale(0.3)"><Pep f={f} id="aqb" look={PL.aztec} act="idle" /></g></g>
  </g>
);
const Village: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => <g>{Array.from({length: 6}, (_, i) => <Adobe key={i} x={x0 + i * ((x1 - x0) / 6)} y={y} w={80} h={40} c="#ece0c8" seed={`av${i}`} />)}</g>;

/* зверинец императора: вольеры, ягуар, орлы, птицы, смотрители */
export const Zoo: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="zs" c={['#7ab0d8', '#d8ecd0', '#f0f4e0']} sun={[1700, 140]} clouds={2} />
    {Array.from({length: 14}, (_, i) => <g key={i} transform={`translate(${-20 + i * 150} 600)`}><rect x={-6} y={-60} width={12} height={60} fill="#6a4630" /><path d={`M 0 -60 Q ${-60} -130 -90 -100 M 0 -60 Q 60 -140 90 -100 M 0 -60 Q -10 -150 20 -160`} stroke="#3a7a3a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}
    <rect x={-20} y={590} width={1960} height={500} fill="#8ab06a" stroke={PK} strokeWidth={OL} />
    <path d="M 760 1090 C 860 900 900 760 960 700 C 1020 760 1060 900 1160 1090 Z" fill="#d8c090" stroke={PK} strokeWidth={DL} />
    {[[330, 'jaguar'], [1590, 'birds']].map(([x, kind], i) => <g key={i} transform={`translate(${x} 860)`}>
      <rect x={-260} y={-380} width={520} height={380} fill="#e8dcc0" opacity={0.35} stroke={PK} strokeWidth={DL} />
      {Array.from({length: 11}, (_, q) => <rect key={q} x={-260 + q * 52} y={-380} width={8} height={380} fill="#8a6a3a" stroke={PK} strokeWidth={1.5} />)}
      <path d="M -280 -380 Q 0 -460 280 -380 Z" fill="#c8a060" stroke={PK} strokeWidth={DL + 1} />
      {kind === 'jaguar' ? <g transform="translate(0 -10)"><path d="M -150 0 C -150 -70 -80 -110 0 -100 C 80 -100 140 -110 170 -80 C 190 -50 170 -20 150 0 Z" fill="#e8b040" stroke={PK} strokeWidth={DL + 1} />{Array.from({length: 12}, (_, q) => <circle key={q} cx={-110 + (q % 6) * 44} cy={-30 - Math.floor(q / 6) * 36} r={9} fill="none" stroke="#5a3a1a" strokeWidth={4} />)}<circle cx={160} cy={-80} r={34} fill="#e8b040" stroke={PK} strokeWidth={DL} /><circle cx={172} cy={-86} r={4} fill={PK} /><path d={`M -150 -30 C -200 ${-50 + Math.sin(f / 8) * 14} -220 0 -190 30`} stroke={PK} strokeWidth={20} fill="none" strokeLinecap="round" /><path d={`M -150 -30 C -200 ${-50 + Math.sin(f / 8) * 14} -220 0 -190 30`} stroke="#e8b040" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
        : <g>{Array.from({length: 8}, (_, q) => { const a = f / 18 + q; const bx = Math.cos(a) * 160, by = -200 + Math.sin(a * 1.3) * 90; return <path key={q} d={`M ${bx - 22} ${by} Q ${bx - 11} ${by - 16 + Math.sin(f / 3 + q) * 10} ${bx} ${by} Q ${bx + 11} ${by - 16 + Math.sin(f / 3 + q) * 10} ${bx + 22} ${by}`} stroke={['#d84a3a', '#2a8a5a', '#e8b030', '#3a6ad8'][q % 4]} strokeWidth={9} fill="none" strokeLinecap="round" />; })}</g>}
    </g>)}
    <g transform="translate(960 640)"><path d="M -60 30 H 60" stroke="#6a4a2a" strokeWidth={12} strokeLinecap="round" /><path d="M -34 30 C -40 -20 -20 -46 0 -46 C 20 -46 40 -20 34 30 Z" fill="#6a4628" stroke={PK} strokeWidth={DL} /><circle cx={0} cy={-60} r={20} fill="#f4ecd8" stroke={PK} strokeWidth={DL} /><path d="M 14 -62 L 32 -56 L 16 -50 Z" fill="#e8b030" /></g>
    {[0, 1, 2].map((i) => <Who key={i} f={f + i * 7} id={`zk${i}`} x={620 + i * 340} y={980 + (i % 2) * 20} s={0.55} look={i === 1 ? PL.aztecW : LK3.farmer} act={['hold', 'point', 'look'][i] as 'hold'} facing={i === 2 ? -1 : 1} hold={i === 0 ? <g><path d="M -26 0 L -22 -30 L 22 -30 L 26 0 Z" fill="#c8a060" stroke={PK} strokeWidth={DL} /></g> : undefined} />)}
  </g>
);

/* союз трёх городов 1428: три щита сходятся */
export const Alliance: React.FC<{f: number; len: number}> = ({f, len}) => {
  const k = ease01(f, 8, len * 0.6);
  return <g>
    <Desk />
    <Glow id="alg" x={960} y={520} r={700} k={0.45} c="#ffe0a0" f={f} />
    {[['Tenochtitlan', '#c8402a', -1], ['Texcoco', '#2a8a8a', 0], ['Tlacopan', '#e8b030', 1]].map(([name, c, d], i) => { const x = 960 + (d as number) * (520 - 330 * k), y = 520 - (d === 0 ? 40 : 0) * k; return <g key={i} transform={`translate(${x} ${y})`}>
      <path d="M -160 -170 H 160 V 20 Q 160 150 0 210 Q -160 150 -160 20 Z" fill={c as string} stroke={PK} strokeWidth={OL} />
      <path d="M -120 -130 H 120 V 10 Q 120 110 0 160 Q -120 110 -120 10 Z" fill="none" stroke="#f4ecd8" strokeWidth={6} />
      <text x={0} y={-20} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={44} fill="#fff">{name}</text>
    </g>; })}
    {k > 0.95 && <g><rect x={760} y={820} width={400} height={110} rx={14} fill="#f4ecd8" stroke={PK} strokeWidth={OL} /><text x={960} y={895} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={64} fill="#2a1e18">1428</text></g>}
    <Cue f={f} at={Math.round(len * 0.6)} name="thud" vol={0.12} />
  </g>;
};

/* полосы времени: длинная Оксфорда и короткая империи */
export const TimeBars: React.FC<{f: number; len: number; bars: [string, number, number, string][]; from?: number; to?: number}> = ({f, len, bars, from = 1000, to = 2030}) => {
  const X = (y: number) => 200 + ((y - from) / (to - from)) * 1520;
  return <g>
    <rect width={1920} height={1080} fill="#e4d8bc" />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M 0 ${i * 96} H 1920`} stroke="#d4c8ac" strokeWidth={2} />)}
    <path d={`M ${X(from)} 860 H ${X(to)}`} stroke={PK} strokeWidth={6} />
    {Array.from({length: Math.floor((to - from) / 100) + 1}, (_, i) => { const y = from + i * 100; return <g key={i}><path d={`M ${X(y)} 846 V 874`} stroke={PK} strokeWidth={4} /><text x={X(y)} y={920} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={34} fill="#5a4a3a">{y}</text></g>; })}
    {bars.map(([label, a, b, c], i) => { const k = ease01(f, 6 + i * 14, 26 + i * 14); const y = 300 + i * 200; return <g key={i}>
      <rect x={X(a)} y={y} width={Math.max(6, (X(b) - X(a)) * k)} height={90} rx={14} fill={c} stroke={PK} strokeWidth={OL - 1} />
      <text x={X(a) + 20} y={y - 20} fontFamily={HAND} fontWeight={700} fontSize={54} fill={dk(c, 0.3)}>{label}</text>
      <Cue f={f} at={6 + i * 14} name="swish" vol={0.06} />
    </g>; })}
  </g>;
};

/* Мачу-Пикчу: пики, террасы, каменные дома, ламы, облака */
export const Machu: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="mps" c={['#6aa0d0', '#cfe0ec', '#eef4f6']} clouds={2} />
    <path d="M -20 700 L 200 380 L 360 520 L 560 300 L 760 560 L 1940 560 L 1940 760 L -20 760 Z" fill="#8a9ab8" stroke={PK} strokeWidth={DL} />
    <path d="M 1260 1000 L 1380 420 L 1440 260 L 1520 250 L 1580 420 L 1720 1000 Z" fill="#4a7a4a" stroke={PK} strokeWidth={OL} />
    <path d="M 1440 260 L 1520 250 L 1580 420 L 1500 360 Z" fill="#3a6a3a" />
    <path d="M -20 1100 L -20 700 C 300 640 800 620 1300 700 L 1420 1100 Z" fill="#6a9a5a" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 6}, (_, i) => <g key={i}><path d={`M ${80 + i * 30} ${760 + i * 56} H ${1100 - i * 40}`} stroke={PK} strokeWidth={DL + 1} /><rect x={80 + i * 30} y={760 + i * 56} width={1020 - i * 70} height={14} fill="#9a9080" stroke={PK} strokeWidth={2} /></g>)}
    {Array.from({length: 10}, (_, i) => { const x = 300 + (i % 5) * 150, y = 720 - Math.floor(i / 5) * 70; return <g key={i}><rect x={x - 55} y={y - 60} width={110} height={60} fill="#b8b0a0" stroke={PK} strokeWidth={DL} />{Array.from({length: 3}, (_, q) => <path key={q} d={`M ${x - 55} ${y - 20 * (q + 1)} H ${x + 55}`} stroke={dk('#b8b0a0', 0.2)} strokeWidth={2} />)}<path d={`M ${x - 64} ${y - 60} L ${x} ${y - 112} L ${x + 64} ${y - 60} Z`} fill="#b8904a" stroke={PK} strokeWidth={DL} /><path d={`M ${x - 12} ${y} V ${y - 34} L ${x} ${y - 40} L ${x + 12} ${y - 34} V ${y} Z`} fill="#3a2a20" /></g>; })}
    {[[1000, 900, 1], [1120, 920, -1]].map(([x, y, fl], i) => <g key={i} transform={`translate(${x} ${y}) scale(${(fl as number) * 0.8} 0.8)`}><path d="M -50 0 V -50 C -50 -70 30 -70 40 -50 V 0 M 30 -50 V -120 Q 40 -140 54 -130 L 56 -110" stroke={PK} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M -50 0 V -50 C -50 -70 30 -70 40 -50 V 0 M 30 -50 V -120 Q 40 -140 54 -130 L 56 -110" stroke="#f4ecd8" strokeWidth={14} fill="none" strokeLinecap="round" /><rect x={-40} y={-70} width={70} height={18} fill="#c8402a" /></g>)}
    {[0, 1].map((i) => <ellipse key={i} cx={(400 + i * 900 + f * (0.6 + i * 0.3)) % 2200 - 100} cy={940 + i * 60} rx={420} ry={50} fill="#ffffff" opacity={0.5} />)}
    <Who f={f} id="mpi" x={720} y={1000} s={0.55} look={LK3.inca} act="look" />
  </g>
);

/* Теотиуакан: Дорога мёртвых, Пирамида Солнца и Луны, паломники */
export const Teo: React.FC<{f: number; sunset?: boolean; pilgrims?: boolean}> = ({f, sunset = true, pilgrims}) => (
  <g>
    <Sky id={sunset ? 'tes' : 'ted'} c={sunset ? ['#4a3f6e', '#c87a8a', '#f0b58a'] : ['#7ab0d8', '#e0e8e0', '#f6e8c8']} sun={sunset ? [1520, 470] : [300, 160]} clouds={2} />
    {sunset && <Beam id="teb" x0={1520} x1={900} y0={470} w0={40} w1={900} y1={1100} k={0.12} c="#ffd0a0" />}
    <path d="M -20 640 C 300 600 700 620 1000 600 C 1300 590 1600 610 1940 600 L 1940 700 L -20 700 Z" fill="#a87a6a" stroke={PK} strokeWidth={DL} />
    {/* Пирамида Солнца */}
    <g transform="translate(1000 720)">{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M ${-500 + i * 90} ${-i * 88} L ${-460 + i * 90} ${-(i + 1) * 88} L ${460 - i * 90} ${-(i + 1) * 88} L ${500 - i * 90} ${-i * 88} Z`} fill={i % 2 ? '#c08a62' : '#cc966c'} stroke={PK} strokeWidth={DL + 1} /><path d={`M ${300 - i * 60} ${-i * 88} L ${330 - i * 64} ${-(i + 1) * 88} L ${460 - i * 90} ${-(i + 1) * 88} L ${500 - i * 90} ${-i * 88} Z`} fill={dk('#c08a62', 0.2)} />{Array.from({length: 8}, (_, q) => <path key={q} d={`M ${-440 + i * 80 + q * (880 - i * 160) / 8} ${-i * 88 - 20} v 12`} stroke={dk('#c08a62', 0.3)} strokeWidth={2} />)}</g>)}
      <path d="M -50 0 L -30 -440 L 30 -440 L 50 0 Z" fill="#b07a54" stroke={PK} strokeWidth={DL + 1} />{Array.from({length: 18}, (_, q) => <path key={q} d={`M ${-48 + q * 1} ${-q * 24 - 10} H ${48 - q * 1}`} stroke={dk('#b07a54', 0.3)} strokeWidth={2} />)}
      <rect x={-70} y={-480} width={140} height={40} fill="#b8805a" stroke={PK} strokeWidth={DL} /></g>
    {/* Пирамида Луны вдали слева и платформы вдоль дороги */}
    <g transform="translate(300 650) scale(0.5)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-300 + i * 60} y={-(i + 1) * 80} width={600 - i * 120} height={82} fill={i % 2 ? '#b8886a' : '#c4926e'} stroke={PK} strokeWidth={DL + 3} />)}</g>
    <rect x={-20} y={690} width={1960} height={400} fill="#c89a6a" stroke={PK} strokeWidth={OL} />
    <path d="M 860 700 L 1140 700 L 1420 1090 L 580 1090 Z" fill="#d8b080" stroke={PK} strokeWidth={DL} />
    {[[380, 760, 0.6], [1600, 770, 0.65], [220, 880, 0.8], [1760, 900, 0.85]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1].map((k) => <rect key={k} x={-140 + k * 30} y={-(k + 1) * 50} width={280 - k * 60} height={52} fill={k ? '#b8886a' : '#c4926e'} stroke={PK} strokeWidth={DL + 1} />)}</g>)}
    {Array.from({length: 18}, (_, i) => { const x = R(`tg${i}`) * 1920, y = 720 + R(`tgy${i}`) * 340; return <path key={i} d={`M ${x} ${y} q -4 -16 -10 -24 M ${x} ${y} q 2 -18 0 -30 M ${x} ${y} q 6 -14 12 -22`} stroke="#7a8a4a" strokeWidth={4} fill="none" />; })}
    {pilgrims && [0, 1, 2].map((i) => <Who key={i} f={f + i * 6} id={`tep${i}`} x={900 + i * 90 - f * 0.6} y={1040 - i * 16} s={0.62} look={[PL.aztec, PL.aztecW, {...PL.aztec, hat: 'none'}][i]} act="walk" back />)}
  </g>
);

/* Оксфорд сегодня: двор колледжа, студенты с телефонами и велосипед */
export const OxfordToday: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="ots" c={['#6aa8d8', '#cfe4ee', '#f4ecd8']} sun={[1700, 140]} clouds={3} />
    <g transform="translate(960 640)"><rect x={-700} y={-300} width={1400} height={300} fill="#d8ccb0" stroke={PK} strokeWidth={OL} />{Array.from({length: 10}, (_, i) => <g key={i}><path d={`M ${-640 + i * 136} -40 V -220 A 34 34 0 0 1 ${-572 + i * 136} -220 V -40 Z`} fill="#4a5a7a" stroke={PK} strokeWidth={DL} /></g>)}<rect x={-80} y={-520} width={160} height={520} fill="#ccc0a4" stroke={PK} strokeWidth={OL - 1} /><path d="M -90 -520 L 0 -640 L 90 -520 Z" fill="#8a8070" stroke={PK} strokeWidth={DL + 1} /><circle cx={0} cy={-420} r={40} fill="#f4ecd8" stroke={PK} strokeWidth={DL} /><path d="M 0 -420 V -446 M 0 -420 L 16 -412" stroke={PK} strokeWidth={4} /></g>
    <rect x={-20} y={640} width={1960} height={450} fill="#7ab05a" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 10}, (_, i) => <path key={i} d={`M -20 ${680 + i * 44} H 1940`} stroke="#6aa04a" strokeWidth={10} opacity={0.5} />)}
    <path d="M 860 1090 L 900 640 L 1020 640 L 1060 1090 Z" fill="#d8ccb0" stroke={PK} strokeWidth={DL} />
    <Who f={f} id="ot1" x={600} y={900} s={0.6} look={LK3.modern} act="hold" hold={<rect x={-14} y={-30} width={28} height={46} rx={6} fill="#2a2a32" stroke={PK} strokeWidth={DL} />} />
    <Who f={f + 7} id="ot2" x={1320} y={910} s={0.6} look={LK3.modern2} act="talk" facing={-1} />
    <Who f={f + 3} id="ot3" x={walkXl(300, f, 0.55)} y={1000} s={0.55} look={{...LK3.modern, cloth: '#5a8a4a', hairStyle: 'curly', hair: '#2a1a14'}} act="walk" />
  </g>
);
const walkXl = (x0: number, f: number, s: number) => x0 + f * 6.67 * s;

/* Гиза: Клеопатра смотрит на древние пирамиды */
export const Giza: React.FC<{f: number}> = ({f}) => (
  <g>
    <Sky id="gzs" c={['#e8a060', '#f4c890', '#fbe4b8']} sun={[1500, 300]} clouds={1} />
    {[[700, 680, 1], [1150, 680, 0.75], [1450, 680, 0.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M -400 0 L 0 -420 L 400 0 Z" fill="#e0b878" stroke={PK} strokeWidth={OL} /><path d="M 0 -420 L 400 0 L 120 0 Z" fill="#c89a5a" />{Array.from({length: 8}, (_, q) => <path key={q} d={`M ${-400 + q * 50} ${-q * 52} H ${400 - q * 50}`} stroke={dk('#e0b878', 0.2)} strokeWidth={2} />)}</g>)}
    <rect x={-20} y={670} width={1960} height={420} fill="#e8c890" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${R(`gd${i}`) * 1900} ${720 + R(`gdy${i}`) * 300} q 40 -10 80 0`} stroke={dk('#e8c890', 0.2)} strokeWidth={4} fill="none" />)}
    <Who f={f} id="gzc" x={360} y={1000} s={0.85} look={LK3.cleo} act="look" />
    <Who f={f + 7} id="gzh" x={180} y={1010} s={0.8} look={{...PL.townsman, cloth: '#f1ead6', hat: 'none'}} act="point" />
  </g>
);
