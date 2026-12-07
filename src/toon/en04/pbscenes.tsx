// 27.11 — новые сцены вступления ролика 4 в манере эталона: озеро Тескоко на рассвете (орёл на кактусе, каноэ),
// кладовая с тремя коробками «эпох», крупные коробки, стенной календарь.
import React from 'react';
import {random} from 'remotion';
import {Pep, PL, PK, PepAct} from '../pep';
import {OL, DL, dk, lt, mx, Glow, Room, Shelf, HangLamp, Who, FgCrowd} from '../pb';
import {Volcano} from './market4';
import {Cue, ease01} from '../kit';

const R = (s: string) => random(s);

/* озеро Тескоко: k — рассвет 0..1; eagle — орёл на кактусе; boat — каноэ подплывает */
export const LakeDawn: React.FC<{f: number; k?: number; eagle?: boolean; boat?: number; close?: boolean}> = ({f, k = 1, eagle = true, boat = 1, close}) => {
  const sunY = 560 - k * 200;
  return <g transform={close ? 'translate(960 640) scale(1.55) translate(-960 -640)' : undefined}>
    <defs><linearGradient id="ldSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mx('#3a3a6a', '#7aa8d8', k)} /><stop offset="0.6" stopColor={mx('#c8708a', '#f2c0a0', k)} /><stop offset="1" stopColor={mx('#f0a878', '#fbe4c0', k)} /></linearGradient></defs>
    <rect x={-20} y={-20} width={1960} height={660} fill="url(#ldSky)" />
    <circle cx={1300} cy={sunY} r={80} fill="#ffe8b0" stroke={PK} strokeWidth={DL} /><Glow id="ldsun" x={1300} y={sunY} r={520} k={0.55} c="#ffd090" />
    <Volcano x={330} y={600} w={760} h={330} c="#7a7aa8" seed="ldv1" />
    <Volcano x={1650} y={600} w={700} h={360} c="#7078a0" seed="ldv2" />
    {/* дальний берег с деревьями и хижинами */}
    <path d="M -20 600 C 300 570 700 580 1000 590 C 1400 575 1700 580 1940 596 L 1940 612 L -20 612 Z" fill="#6a8a5a" stroke={PK} strokeWidth={DL} />
    {Array.from({length: 28}, (_, i) => { const x = -10 + i * 72 + R(`lt${i}`) * 30, r = 16 + R(`lr${i}`) * 10; return <g key={i}><circle cx={x} cy={596 - r} r={r + 2.5} fill={PK} /><circle cx={x} cy={596 - r} r={r} fill={i % 3 ? '#4a7a4a' : '#5a8a52'} /></g>; })}
    {/* вода */}
    <rect x={-20} y={610} width={1960} height={500} fill="#4f88b0" stroke={PK} strokeWidth={DL} />
    <rect x={-20} y={610} width={1960} height={70} fill="#8ab8d8" opacity={0.55} />
    <path d={`M 1300 620 L 1240 1100 L 1360 1100 Z`} fill="#ffe0a0" opacity={0.22} />
    {Array.from({length: 26}, (_, i) => { const x = R(`wx${i}`) * 1920, y = 640 + R(`wy${i}`) * 420; const s = 0.5 + (y - 640) / 420; return <path key={`w${i}`} d={`M ${x} ${y} q ${20 * s} -6 ${40 * s} 0`} stroke="#d8ecf8" strokeWidth={3} fill="none" opacity={0.8} />; })}
    {/* остров с тростником, кактусом и орлом */}
    <path d="M 640 760 C 720 700 1180 690 1290 750 C 1240 800 760 806 640 760 Z" fill="#8a9a58" stroke={PK} strokeWidth={OL - 1} />
    <path d="M 650 760 C 760 790 1180 790 1280 752 L 1290 770 C 1180 812 760 812 640 776 Z" fill="#6a7a44" stroke={PK} strokeWidth={DL} />
    {Array.from({length: 22}, (_, i) => { const x = 670 + i * 28, h = 40 + R(`rh${i}`) * 50, sw = Math.sin(f / 18 + i) * 4; return <g key={`r${i}`}><path d={`M ${x} 770 Q ${x + sw} ${770 - h * 0.6} ${x + sw * 1.6} ${770 - h}`} stroke={PK} strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M ${x} 770 Q ${x + sw} ${770 - h * 0.6} ${x + sw * 1.6} ${770 - h}`} stroke={i % 2 ? '#7a9a4a' : '#8aaa5a'} strokeWidth={4} fill="none" strokeLinecap="round" />{i % 4 === 0 && <ellipse cx={x + sw * 1.6} cy={770 - h - 10} rx={5} ry={14} fill="#7a4a2a" stroke={PK} strokeWidth={2} />}</g>; })}
    {eagle && <g transform="translate(960 730)">
      {[[0, -60, 36, 52], [-46, -132, 30, 44], [46, -142, 30, 44], [0, -206, 28, 40]].map(([x, y, rx, ry], i) => <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#5a9a4a" stroke={PK} strokeWidth={DL + 1} /><ellipse cx={x - rx * 0.3} cy={y - ry * 0.2} rx={rx * 0.3} ry={ry * 0.45} fill="#6aaa5a" />{[-1, 1].map((sd) => <path key={sd} d={`M ${x + sd * rx * 0.5} ${y - ry * 0.3} l ${sd * 9} -5 M ${x + sd * rx * 0.3} ${y + ry * 0.4} l ${sd * 9} 4`} stroke="#f4f0d0" strokeWidth={2.5} />)}</g>)}
      {[[-46, -180], [46, -190], [24, -244]].map(([x, y], i) => <ellipse key={`fr${i}`} cx={x} cy={y} rx={10} ry={8} fill="#d84a6a" stroke={PK} strokeWidth={2} />)}
      <g transform={`translate(0 -262) rotate(${Math.sin(f / 20) * 2})`}>
        <path d={`M -10 -10 C -60 ${-70 - Math.sin(f / 6) * 10} -150 ${-60 - Math.sin(f / 6) * 16} -170 ${-20 - Math.sin(f / 6) * 10} C -120 -24 -70 -6 -20 4 Z`} fill="#6a4628" stroke={PK} strokeWidth={DL + 1} />
        <path d={`M 10 -10 C 60 ${-70 - Math.sin(f / 6) * 10} 150 ${-60 - Math.sin(f / 6) * 16} 170 ${-20 - Math.sin(f / 6) * 10} C 120 -24 70 -6 20 4 Z`} fill="#5a3a20" stroke={PK} strokeWidth={DL + 1} />
        <ellipse cx={0} cy={6} rx={34} ry={44} fill="#6a4628" stroke={PK} strokeWidth={DL + 1} />
        <circle cx={0} cy={-46} r={22} fill="#f4ecd8" stroke={PK} strokeWidth={DL} /><path d="M 16 -48 L 34 -42 L 18 -36 Z" fill="#e8b030" stroke={PK} strokeWidth={2} /><circle cx={6} cy={-50} r={3.5} fill={PK} />
        <path d={`M 30 -40 C 54 ${-30 + Math.sin(f / 5) * 8} 44 0 74 ${12 + Math.sin(f / 4) * 8}`} stroke={PK} strokeWidth={13} fill="none" strokeLinecap="round" />
        <path d={`M 30 -40 C 54 ${-30 + Math.sin(f / 5) * 8} 44 0 74 ${12 + Math.sin(f / 4) * 8}`} stroke="#5a9a3a" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    </g>}
    {/* каноэ с ацтеками подплывает к острову */}
    {boat > 0 && <g transform={`translate(${300 + boat * 260} ${900 + Math.sin(f / 12) * 4})`}>
      <g transform="translate(-60 -10) scale(0.42)"><Pep f={f} id="ldp1" look={PL.aztec} act="point" /></g>
      <g transform="translate(60 -10) scale(0.42)"><Pep f={f + 7} id="ldp2" look={PL.aztecW} act="look" /></g>
      <path d="M -170 -20 L 170 -20 L 140 16 L -140 16 Z" fill="#7a4a24" stroke={PK} strokeWidth={OL - 1} />
      <path d="M -160 -10 H 160" stroke={lt('#7a4a24', 0.3)} strokeWidth={4} />
      <path d={`M 120 -70 L 200 ${40 + Math.sin(f / 8) * 10}`} stroke="#6a4a2a" strokeWidth={7} />
      <path d={`M 120 30 q 40 6 80 0`} stroke="#d8ecf8" strokeWidth={3} fill="none" />
    </g>}
    {/* тростник на переднем плане */}
    {[[60, 1100, 1.3], [1840, 1100, 1.4]].map(([x0, y0, s], j) => <g key={`fr${j}`}>{Array.from({length: 9}, (_, i) => { const x = (x0 as number) + (i - 4) * 22 * (s as number), h = (160 + R(`fh${j}${i}`) * 160) * (s as number), sw = Math.sin(f / 16 + i) * 6; return <g key={i}><path d={`M ${x} ${y0} Q ${x + sw} ${(y0 as number) - h * 0.6} ${x + sw * 2} ${(y0 as number) - h}`} stroke={PK} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={`M ${x} ${y0} Q ${x + sw} ${(y0 as number) - h * 0.6} ${x + sw * 2} ${(y0 as number) - h}`} stroke={i % 2 ? '#3a5a3a' : '#4a6a40'} strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}</g>)}
  </g>;
};

/* коробка «эпохи»: открывается, из неё выглядывает символ */
export const EraBox: React.FC<{x: number; y: number; s?: number; label: string; open?: number; peek?: React.ReactNode}> = ({x, y, s = 1, label, open = 0, peek}) => {
  const lid = open * 80;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={14} cy={6} rx={210} ry={22} fill="#000" opacity={0.2} />
    {peek && <g transform={`translate(0 ${-280 - open * 70})`} opacity={Math.min(1, open * 2)}>{peek}</g>}
    {/* задние клапаны */}
    <path d={`M -180 -280 L ${-180 - lid * 0.4} ${-330 - lid * 0.4} L ${180 + lid * 0.4} ${-330 - lid * 0.4} L 180 -280 Z`} fill={dk('#c8a070', 0.2)} stroke={PK} strokeWidth={DL} opacity={open > 0.05 ? 1 : 0} />
    <rect x={-180} y={-280} width={360} height={280} fill="#c8a070" stroke={PK} strokeWidth={OL} />
    <rect x={90} y={-280} width={90} height={280} fill={dk('#c8a070', 0.14)} />
    <rect x={-40} y={-280} width={80} height={280} fill="#d8bc8a" opacity={0.6} />
    <path d="M -40 -280 V 0 M 40 -280 V 0" stroke={dk('#c8a070', 0.3)} strokeWidth={DL - 1} />
    <rect x={-120} y={-170} width={240} height={70} rx={6} fill="#f4ecd8" stroke={PK} strokeWidth={DL + 1} />
    <text x={0} y={-122} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={50} fill="#2a1e18">{label}</text>
    <path d="M -150 -40 l 30 0 l -15 -20 Z" fill="none" stroke={dk('#c8a070', 0.45)} strokeWidth={3} />
    {/* передние клапаны */}
    <path d={`M -180 -280 L ${-180 - lid * 0.9} ${-300 - lid * 0.2} L ${-10 - lid * 0.3} ${-300 - lid} L 0 -280 Z`} fill="#b89060" stroke={PK} strokeWidth={DL + 1} />
    <path d={`M 180 -280 L ${180 + lid * 0.9} ${-300 - lid * 0.2} L ${10 + lid * 0.3} ${-300 - lid} L 0 -280 Z`} fill="#b89060" stroke={PK} strokeWidth={DL + 1} />
  </g>;
};
export const Castle: React.FC = () => <g><rect x={-60} y={-110} width={120} height={110} fill="#c8bca4" stroke={PK} strokeWidth={DL + 1} />{[-60, 40].map((x) => <g key={x}><rect x={x} y={-160} width={20} height={50} fill="#b8ac94" stroke={PK} strokeWidth={DL} /><path d={`M ${x - 6} -160 L ${x + 10} -190 L ${x + 26} -160 Z`} fill="#5a4a6a" stroke={PK} strokeWidth={DL} /></g>)}<path d="M -14 0 V -40 A 14 14 0 0 1 14 -40 V 0 Z" fill="#3a2a20" /><path d="M 0 -110 V -150 l 30 10 l -30 10" fill="#c8402a" stroke={PK} strokeWidth={2} /></g>;
export const Pyramid: React.FC = () => <g>{[0, 1, 2].map((i) => <rect key={i} x={-110 + i * 30} y={-(i + 1) * 40} width={220 - i * 60} height={42} fill={i % 2 ? '#dccaa8' : '#e8d8b8'} stroke={PK} strokeWidth={DL + 1} />)}<rect x={-30} y={-170} width={60} height={50} fill="#c8402a" stroke={PK} strokeWidth={DL} /></g>;
export const Pagoda: React.FC = () => <g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-i * 56})`}><rect x={-40 + i * 6} y={-50} width={80 - i * 12} height={50} fill="#8a3a2a" stroke={PK} strokeWidth={DL} /><path d={`M ${-80 + i * 10} -50 Q 0 -70 ${80 - i * 10} -50 L ${60 - i * 10} -64 L ${-60 + i * 10} -64 Z`} fill="#2a2a38" stroke={PK} strokeWidth={DL} /></g>)}</g>;

/* кладовая с тремя коробками и Хепу */
export const BoxRoom: React.FC<{f: number; open?: number; act?: PepAct; acts?: [number, PepAct][]}> = ({f, open = 0, act = 'shrug', acts}) => (
  <g>
    <Room wall="#7a8a84" floor="#6a5040" y={800} wainscot="#5a4a3e" />
    <Shelf x={40} y={140} w={360} rows={4} seed="brs1" />
    <Shelf x={1520} y={140} w={360} rows={4} seed="brs2" jars />
    <HangLamp x={960} y={100} f={f} id="brl" />
    <rect x={620} y={180} width={680} height={60} rx={8} fill="#2a2a32" stroke={PK} strokeWidth={DL + 1} />
    <text x={960} y={226} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={48} fill="#f4ecd8">HISTORY ARCHIVE</text>
    <EraBox x={540} y={880} s={0.8} label="EUROPE" open={open} peek={<Castle />} />
    <EraBox x={960} y={880} s={0.8} label="AMERICAS" open={open} peek={<Pyramid />} />
    <EraBox x={1380} y={880} s={0.8} label="ASIA" open={open} peek={<Pagoda />} />
    <Who f={f} id="brh" x={1700} y={1000} s={0.75} look={PL.hepu} act={act} acts={acts} facing={-1} />
  </g>
);

/* стенной календарь: один лист, на нём оба события */
export const WallCalendar: React.FC<{f: number; k?: number}> = ({f, k = 1}) => (
  <g>
    <Room wall="#c8b898" floor="#6a5040" y={900} planks />
    <g transform="translate(960 470)">
      <rect x={-470} y={-360} width={940} height={720} fill="#f6f0e2" stroke={PK} strokeWidth={OL + 2} />
      <rect x={-470} y={-360} width={940} height={130} fill="#b83a2a" stroke={PK} strokeWidth={OL} />
      {[-300, -100, 100, 300].map((x) => <circle key={x} cx={x} cy={-360} r={16} fill="#8a8a92" stroke={PK} strokeWidth={DL} />)}
      <text x={0} y={-272} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={84} fill="#fff">ONE CALENDAR</text>
      {Array.from({length: 35}, (_, i) => { const x = -430 + (i % 7) * 123, y = -200 + Math.floor(i / 7) * 108; return <g key={i}><rect x={x} y={y} width={114} height={100} fill="#fbf8f0" stroke={mx('#f6f0e2', '#20181a', 0.25)} strokeWidth={2} /><text x={x + 10} y={y + 30} fontFamily="'Inter', sans-serif" fontSize={22} fill="#8a7a6a">{(i % 31) + 1}</text></g>; })}
      {/* булавки с событиями */}
      {[[-240, -60, '1096', 'Oxford', '#8a2a1a'], [60, 150, '1325', 'Tenochtitlan', '#2a6a8a'], [300, 40, '1428', 'Aztec Empire', '#2a8a5a']].map(([x, y, yr, lb, c], i) => { const s = Math.min(1, Math.max(0, k * 3 - i)); return s > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${(i - 1) * 4})`}>
        <rect x={-110} y={-60} width={220} height={120} rx={8} fill="#fff6c8" stroke={PK} strokeWidth={DL + 1} />
        <text x={0} y={-8} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={52} fill={c as string}>{yr}</text>
        <text x={0} y={38} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={34} fill="#3a2a20">{lb}</text>
        <circle cx={0} cy={-60} r={12} fill={c as string} stroke={PK} strokeWidth={DL} />
      </g> : null; })}
    </g>
    <Glow id="wcl" x={960} y={300} r={700} k={0.18} c="#fff0c0" f={f} />
  </g>
);
