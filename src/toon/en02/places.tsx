// Ролик 2 — свои локации (не повторяют ролик 1): тундра на рассвете, замёрзшая река, скалы с пещерами,
// пурга, край тайги, оттепель; стойбище из чумов; карта, нарисованная углём и охрой на выделанной шкуре; северный олень.
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, cl} from '../HepuTest';
import {ToonFrame, mp, S} from '../MammothProbe';
import {CamKey, mix} from '../en01/shots1';
import MAP2 from './mapdata2.json';

export type Place = 'dawn' | 'river' | 'cliffs' | 'blizzard' | 'taiga' | 'thaw' | 'steppe' | 'glacier' | 'coast' | 'valley';

const SKY: Record<Place, [string, string, string]> = {
  dawn: ['#8f7fc0', '#f2a7a0', '#fde2c0'],
  river: ['#7fa8d6', '#bcd8ec', '#eef6fb'],
  cliffs: ['#c9925a', '#eec48e', '#fbe8c8'],
  blizzard: ['#b9c4d2', '#d6dde6', '#e9edf2'],
  taiga: ['#5f8fb8', '#a9c7e0', '#e6eff5'],
  thaw: ['#6fb4e0', '#a8d6ee', '#e6f4f8'],
  steppe: ['#86b6d8', '#cfe2e8', '#f6ecd0'],
  glacier: ['#6f9fc8', '#b4d4e8', '#e4f2f8'],
  coast: ['#7a9cc0', '#b8cfe0', '#e8eef2'],
  valley: ['#4a3f6e', '#a86f8a', '#f0b58a'],
};

// валун со снежной шапкой
const Rock: React.FC<{x: number; y: number; s: number; warm?: number}> = ({x, y, s, warm = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -110 0 C -120 -60 -70 -110 -10 -112 C 60 -114 116 -70 112 0 Z" fill="#8d8c96" stroke={INK} strokeWidth={7} />
    <path d="M 30 -100 C 80 -80 104 -40 104 0 L 50 0 C 70 -40 60 -70 30 -100 Z" fill="#6f6e7a" />
    {warm < 0.6 && <path d="M -96 -56 C -70 -104 50 -120 98 -60 C 60 -74 20 -60 -10 -76 C -40 -60 -70 -64 -96 -56 Z" fill="#f7f9ff" stroke={INK} strokeWidth={5} opacity={1 - warm} />}
  </g>
);

// карликовая ива / куст
const Shrub: React.FC<{x: number; y: number; s: number; warm?: number}> = ({x, y, s, warm = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    {[-30, -12, 6, 22, 36].map((a, i) => <path key={i} d={`M 0 0 q ${a * 0.4} -40 ${a} -${60 + (i % 2) * 24}`} stroke={INK} strokeWidth={11} />)}
    {[-30, -12, 6, 22, 36].map((a, i) => <path key={`c${i}`} d={`M 0 0 q ${a * 0.4} -40 ${a} -${60 + (i % 2) * 24}`} stroke={mix('#7a4b3a', '#5a8a3a', warm)} strokeWidth={5} />)}
    {warm > 0.4 && [-30, 6, 36].map((a, i) => <circle key={`l${i}`} cx={a} cy={-60 - (i % 2) * 24} r={10 * warm} fill="#7cbf4a" stroke={INK} strokeWidth={3} />)}
  </g>
);

const Spruce: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#2f4f4a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 0 -200 L 26 -150 L 14 -150 L 44 -96 L 26 -96 L 60 -30 L -60 -30 L -26 -96 L -44 -96 L -14 -150 L -26 -150 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={-7} y={-30} width={14} height={30} fill="#4a3426" /></g>
);

// чум из шкур на шестах
export const Tent: React.FC<{f: number; s?: number; tone?: string; smoke?: boolean; door?: boolean}> = ({f, s = 1, tone = '#b08454', smoke = true, door = true}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {smoke && Array.from({length: 5}, (_, i) => {
      const k = ((f + i * 14) % 70) / 70;
      return <circle key={i} cx={Math.sin(k * 5 + i) * 20 + k * 40} cy={-330 - k * 220} r={14 + k * 26} fill="#e8e8ee" stroke={INK} strokeWidth={3} opacity={0.8 * (1 - k)} />;
    })}
    <path d="M -40 -330 L 0 -260 M 40 -330 L 0 -260 M 0 -350 L 0 -260" stroke={INK} strokeWidth={10} />
    <path d="M -40 -330 L 0 -260 M 40 -330 L 0 -260 M 0 -350 L 0 -260" stroke="#7a5228" strokeWidth={5} />
    <path d="M -200 0 L -10 -280 L 10 -280 L 200 0 Z" fill={tone} stroke={INK} strokeWidth={SW} />
    <path d="M 10 -280 L 200 0 L 90 0 Z" fill={mix(tone, '#3a2414', 0.3)} />
    {[-120, -60, 60, 120].map((x, i) => <path key={i} d={`M ${x * 0.12} ${-240 + Math.abs(x) * 0.1} L ${x} 0`} stroke={mix(tone, '#3a2414', 0.4)} strokeWidth={4} />)}
    <path d="M -150 -70 L 150 -70" stroke={mix(tone, '#3a2414', 0.4)} strokeWidth={4} strokeDasharray="14 10" />
    {door && <path d="M -46 0 L 0 -120 L 46 0 Z" fill="#2a1408" stroke={INK} strokeWidth={6} />}
  </g>
);

export const Tundra: React.FC<{f: number; kind?: Place; len?: number; warm?: number; snow?: boolean; tents?: number}> = ({f, kind = 'dawn', len = 300, warm = 0, snow = true, tents = 0}) => {
  const t = 0 * (f / len); // фон неподвижен: медленный сдвиг слоёв давал ощущение, что всё «плывёт» (отзыв 25.11)
  const k: Place = warm > 0 ? 'thaw' : kind;
  const [s1, s2, s3] = kind === 'thaw' || warm > 0 ? [mix(SKY[kind][0], SKY.thaw[0], warm), mix(SKY[kind][1], SKY.thaw[1], warm), mix(SKY[kind][2], SKY.thaw[2], warm)] : SKY[kind];
  const steppe = kind === 'steppe', valley = kind === 'valley';
  const ground = mix(steppe ? '#e8c87a' : valley ? '#e6dcea' : kind === 'cliffs' ? '#f6eee2' : '#f3f5fb', '#8fb36a', warm), ground2 = mix(steppe ? '#f0d690' : valley ? '#f1eaf2' : kind === 'cliffs' ? '#fbf6ee' : '#ffffff', '#a6c47a', warm);
  const shade = mix(steppe ? '#c9a24a' : '#cdd3ea', '#6f9a52', warm);
  const blizz = kind === 'blizzard';
  const sun = kind === 'dawn' ? {x: 1450, y: 600, r: 120, c: '#ffd6a0'} : kind === 'cliffs' ? {x: 560, y: 260, r: 80, c: '#fff1c4'} : kind === 'river' ? {x: 300, y: 220, r: 70, c: '#fffbea'} : {x: 1600, y: 240, r: 76, c: '#fff6d6'};
  return (
    <g>
      <defs>
        <linearGradient id={`tdSky${k}${kind}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s1} /><stop offset="0.55" stopColor={s2} /><stop offset="1" stopColor={s3} /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill={`url(#tdSky${k}${kind})`} />
      {!blizz && <g transform={`translate(${-6 * t} 0)`}>
        <circle cx={sun.x} cy={sun.y} r={sun.r * 2.2} fill={sun.c} opacity={0.25} />
        <circle cx={sun.x} cy={sun.y} r={sun.r} fill={sun.c} stroke={INK} strokeWidth={4} />
        {kind === 'dawn' && [0, 1, 2].map((i) => <path key={i} d={`M ${200 + i * 600} ${300 + i * 60} q 120 -30 260 0`} fill="none" stroke="#fde2c0" strokeWidth={16} strokeLinecap="round" opacity={0.7} />)}
      </g>}
      {/* дальний план */}
      <g transform={`translate(${-16 * t} 0)`} strokeLinejoin="round">
        {(kind === 'dawn' || kind === 'thaw') && <path d="M -200 660 C 200 620 500 640 760 650 C 1100 600 1500 610 1800 640 C 2000 630 2100 640 2200 650 L 2200 700 L -200 700 Z" fill={mix('#b7a9d6', '#7aa07a', warm)} stroke={INK} strokeWidth={6} />}
        {kind === 'river' && <path d="M -200 640 L 200 600 L 520 630 L 900 590 L 1300 625 L 1700 600 L 2200 630 L 2200 700 L -200 700 Z" fill="#a9bfd6" stroke={INK} strokeWidth={6} />}
        {kind === 'taiga' && <>
          <path d="M -200 700 L -200 600 L 2200 600 L 2200 700 Z" fill="#3e5f58" />
          {Array.from({length: 26}, (_, i) => <Spruce key={i} x={-160 + i * 92} y={620 + (i % 3) * 14} s={0.7 + (i % 4) * 0.12} c={i % 2 ? '#2f4f4a' : '#3a5c55'} />)}
        </>}
        {kind === 'cliffs' && <>
          <path d="M -200 700 L -200 300 C -80 280 60 320 160 300 L 260 360 L 300 700 Z" fill="#b89a7a" stroke={INK} strokeWidth={SW} />
          <path d="M 2200 700 L 2200 260 C 2050 250 1900 300 1760 290 L 1660 380 L 1620 700 Z" fill="#a88a6a" stroke={INK} strokeWidth={SW} />
          <path d="M 1820 700 C 1820 560 1960 560 1960 700 Z" fill="#2a1a10" stroke={INK} strokeWidth={6} />
          <path d="M -60 700 C -60 600 60 600 60 700 Z" fill="#2a1a10" stroke={INK} strokeWidth={6} />
          {[[1780, 420], [1900, 360], [1980, 480], [-100, 420], [80, 380]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 60 10`} stroke="#8a6c4c" strokeWidth={6} strokeLinecap="round" />)}
          <path d="M 300 680 C 700 640 1200 650 1620 680 L 1620 700 L 300 700 Z" fill="#c8b8a8" />
        </>}
        {blizz && <path d="M -200 660 C 300 640 900 660 1400 645 C 1800 635 2000 650 2200 648 L 2200 700 L -200 700 Z" fill="#dfe5ee" />}
        {steppe && <>
          <path d="M -200 690 C 400 670 1000 690 1600 672 C 1900 664 2100 672 2200 670 L 2200 700 L -200 700 Z" fill="#c9b07a" stroke={INK} strokeWidth={5} />
          {Array.from({length: 9}, (_, i) => <path key={i} transform={`translate(${200 + i * 210} ${672 + (i % 3) * 4})`} d="M -14 0 C -14 -12 10 -14 14 -4 L 18 -2 L 14 0 Z" fill="#5a3a22" opacity={0.7} />)}
        </>}
        {kind === 'glacier' && <>
          <path d="M -200 700 L -200 220 C 100 180 300 260 520 210 C 760 160 980 240 1200 190 C 1450 140 1700 230 1900 180 C 2050 150 2150 200 2200 190 L 2200 700 Z" fill="#dff0f8" stroke={INK} strokeWidth={SW} />
          <path d="M -200 700 L -200 420 C 300 400 800 440 1300 410 C 1700 390 2000 420 2200 410 L 2200 700 Z" fill="#bcdcec" />
          {Array.from({length: 22}, (_, i) => <path key={i} d={`M ${-150 + i * 110} ${230 + (i % 3) * 20} l ${i % 2 ? 14 : -10} ${200 + (i % 4) * 50} l ${i % 2 ? -8 : 12} ${120}`} fill="none" stroke="#8fbdd6" strokeWidth={6} strokeLinecap="round" />)}
          {Array.from({length: 7}, (_, i) => <path key={`s${i}`} d={`M ${-80 + i * 330} 640 C ${-40 + i * 330} 600 ${20 + i * 330} 600 ${60 + i * 330} 640 Z`} fill="#cfe6f2" stroke="#7fa9c2" strokeWidth={4} />)}
        </>}
        {kind === 'coast' && <>
          <path d="M -200 700 L -200 560 C 400 556 1200 566 2200 556 L 2200 700 Z" fill="#3f7fa6" stroke={INK} strokeWidth={6} />
          {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${-100 + i * 170 + (f * 0.4) % 170} ${600 + (i % 3) * 30} q 20 -10 40 0 q 20 10 40 0`} fill="none" stroke="#9fd3e6" strokeWidth={5} strokeLinecap="round" />)}
          {[[300, 590, 1.2], [900, 610, 0.8], [1500, 585, 1]].map(([x, y, s], i) => <path key={`fl${i}`} transform={`translate(${x} ${y + Math.sin(f / 20 + i) * 3}) scale(${s})`} d="M -90 0 L -70 -24 L 60 -30 L 96 -4 L 80 8 L -80 10 Z" fill="#f4fbff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
          <path d="M 2200 700 L 2200 330 C 2050 320 1900 360 1800 420 L 1720 560 L 1700 700 Z" fill="#8a8a96" stroke={INK} strokeWidth={SW} />
          <path d="M 1800 420 C 1900 380 2050 360 2200 360 L 2200 400 C 2050 400 1920 410 1820 450 Z" fill="#f4f8fc" />
        </>}
        {valley && <>
          <path d="M -200 700 L -200 420 C 0 380 300 460 560 520 C 700 560 820 640 900 700 Z" fill="#6a5a86" stroke={INK} strokeWidth={SW} />
          <path d="M 2200 700 L 2200 380 C 1900 360 1600 480 1300 560 C 1150 600 1050 660 1000 700 Z" fill="#5a4c78" stroke={INK} strokeWidth={SW} />
          <path d="M -200 420 C 0 380 200 430 380 470 C 220 450 40 430 -200 450 Z M 2200 380 C 1950 368 1750 440 1560 490 C 1780 450 2000 410 2200 410 Z" fill="#f4f0f8" />
        </>}
      </g>
      {/* земля */}
      <g transform={`translate(${-34 * t} 0)`}>
        <path d="M -200 1300 L -200 680 C 300 650 800 700 1300 670 C 1700 650 2000 680 2200 672 L 2200 1300 Z" fill={ground} stroke={blizz ? 'none' : INK} strokeWidth={SW} strokeLinejoin="round" />
        {kind === 'river' && <g>
          <path d="M 700 680 C 760 760 560 820 700 900 C 860 990 700 1100 900 1300 L 1240 1300 C 1040 1100 1200 990 1040 900 C 900 820 1100 760 1000 680 Z" fill={mix('#bfe3f0', '#5fa0c0', warm)} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          {warm < 0.5 && [[780, 760], [820, 900], [960, 1040], [1000, 1180]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 40 20 l -10 30 l 50 16`} fill="none" stroke="#7fb3cc" strokeWidth={5} strokeLinecap="round" />)}
        </g>}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-120 + i * 330} ${760 + (i % 3) * 110} q 90 -30 180 0`} fill="none" stroke={shade} strokeWidth={8} strokeLinecap="round" />)}
        <path d="M -200 1300 L -200 930 C 300 900 800 960 1300 930 C 1700 910 2000 930 2200 925 L 2200 1300 Z" fill={ground2} />
        {!blizz && [[160, 880, 0.9], [1720, 830, 0.7], [1240, 980, 0.55], [560, 760, 0.4]].map(([x, y, s], i) => <Rock key={i} x={x} y={y} s={s} warm={warm} />)}
        {steppe && Array.from({length: 70}, (_, i) => {
          const x = random(`gsx${i}`) * 2300 - 150, y = 690 + random(`gsy${i}`) * 420, sc = 0.6 + (y - 690) / 300;
          const sw = Math.sin(f / 12 + x / 200) * 6;
          return <path key={`g${i}`} transform={`translate(${x} ${y}) scale(${sc})`} d={`M 0 0 q ${sw} -20 ${sw * 2 - 8} -40 M 8 0 q ${sw} -24 ${sw * 2} -48 M 16 0 q ${sw} -18 ${sw * 2 + 8} -36`} fill="none" stroke="#a8802a" strokeWidth={4} strokeLinecap="round" />;
        })}
        {Array.from({length: blizz ? 6 : steppe ? 0 : 14}, (_, i) => {
          const x = random(`tsx${kind}${i}`) * 2200 - 100, y = 720 + random(`tsy${kind}${i}`) * 330;
          return <Shrub key={i} x={x} y={y} s={0.4 + (y - 700) / 700} warm={warm} />;
        })}
        {warm > 0.4 && Array.from({length: 18}, (_, i) => <circle key={`fl${i}`} cx={random(`flx${i}`) * 2100 - 50} cy={760 + random(`fly${i}`) * 300} r={7 * (warm - 0.4) * 2} fill={['#ffd24a', '#f2a7b0', '#ffffff'][i % 3]} stroke={INK} strokeWidth={2} />)}
        {tents > 0 && Array.from({length: tents}, (_, i) => <g key={`t${i}`} transform={`translate(${1250 + i * 300} ${760 + (i % 2) * 30}) scale(${0.55 - i * 0.08})`}><Tent f={f + i * 20} tone={['#b08454', '#9a7048', '#c09464'][i % 3]} /></g>)}
      </g>
      {snow && warm < 0.5 && Array.from({length: blizz ? 160 : 50}, (_, i) => {
        const sp = (blizz ? 3 : 1) + random(`tfv${i}`) * 1.4;
        const x = (random(`tfx${i}`) * 2300 + f * sp * (blizz ? 5 : 0.6)) % 2300 - 180;
        const y = (random(`tfy${i}`) * 1200 + f * sp * (blizz ? 1.4 : 2)) % 1200 - 60;
        return <circle key={`s${i}`} cx={x} cy={y} r={2.5 + random(`tfr${i}`) * 4} fill="#ffffff" stroke={blizz ? 'none' : INK} strokeWidth={1.5} opacity={1 - warm * 2} />;
      })}
      {blizz && <>
        <rect x={-200} y={-200} width={2400} height={1500} fill="#f4f7fb" opacity={0.28} />
        {Array.from({length: 9}, (_, i) => { const ph = ((f * (14 + i) + i * 300) % 2800) - 500; return <path key={`w${i}`} d={`M ${ph} ${150 + i * 110} q 140 -40 280 0 q 80 20 160 -10`} fill="none" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.85} />; })}
      </>}
    </g>
  );
};

/* ---------- северный олень (новый, не из ролика 1) ---------- */

// шаг оленя: 4 ноги с суставом и копытом, порядок шагов как у оленей (ЛЗ → ЛП → ПЗ → ПП), скорость стада = DEER_SPEED
export const DEER = {stride: 90, T: 30, stance: 0.65};
export const DEER_SPEED = DEER.stride / (DEER.stance * DEER.T);
const deerFoot = (p: number): [number, number] => {
  const q = ((p % 1) + 1) % 1;
  if (q < DEER.stance) return [DEER.stride / 2 - (q / DEER.stance) * DEER.stride, 0];
  const u = (q - DEER.stance) / (1 - DEER.stance);
  return [-DEER.stride / 2 + u * u * (3 - 2 * u) * DEER.stride, -30 * Math.sin(Math.PI * u)];
};
const ikD = (A: number[], B: number[], l1: number, l2: number, dir: number) => {
  const dx = B[0] - A[0], dy = B[1] - A[1], dd = Math.hypot(dx, dy) || 1e-3, d = Math.min(dd, l1 + l2 - 0.5);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [A[0] + a * dx / dd + dir * h * dy / dd, A[1] + a * dy / dd - dir * h * dx / dd];
};
export const Reindeer: React.FC<{f: number; id: string; walk?: boolean; calf?: boolean; graze?: number}> = ({f, id, walk, calf, graze = 0}) => {
  const seed = id.length * 0.37 + (id.charCodeAt(id.length - 1) % 7) * 0.11;
  const p = f / DEER.T + seed;
  const body = '#8a6a4e', dark = '#5e4532', light = '#efe6d6';
  const bob = 0;
  const leg = (x: number, phOff: number, front: boolean, c: string) => {
    const [fx, fy] = walk ? deerFoot(p + phOff) : [0, 0];
    const hip = [x, -120 + bob], hoof = [x + fx, fy - 8];
    const kn = ikD(hip, hoof, 62, 64, front ? 1 : -1);
    const d = `M ${hip[0]} ${hip[1]} L ${kn[0]} ${kn[1]} L ${hoof[0]} ${hoof[1]}`;
    return <g key={x + phOff}><path d={d} stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d={d} stroke={c} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M ${hoof[0] - 12} ${hoof[1] + 2} L ${hoof[0] + 14} ${hoof[1] + 2} L ${hoof[0] + 10} ${hoof[1] + 10} L ${hoof[0] - 10} ${hoof[1] + 10} Z`} fill="#2a1a10" /></g>;
  };
  return (
    <g transform={calf ? 'scale(0.6)' : undefined} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={0} rx={150} ry={14} fill="#000" opacity={0.15} />
      {leg(-90, 0.5, false, dark)}{leg(60, 0.75, true, dark)}
      {/* шея под туловищем, с запасом внутрь — без щели на стыке */}
      <path d="M 70 -170 C 100 -240 150 -270 172 -282 L 202 -250 C 184 -226 172 -190 168 -130 L 80 -120 Z" fill={body} stroke={INK} strokeWidth={SW} />
      <path d="M -130 -150 C -140 -200 -60 -214 30 -210 C 100 -208 140 -190 140 -150 C 140 -110 100 -100 30 -102 C -60 -104 -130 -100 -130 -150 Z" fill={body} stroke={INK} strokeWidth={SW} />
      <path d="M -120 -120 C -40 -112 60 -110 130 -118 C 110 -104 30 -100 -120 -120 Z" fill={light} />
      <path d="M -134 -160 C -150 -170 -156 -150 -140 -140" fill={light} stroke={INK} strokeWidth={5} />
      {leg(-60, 0, false, body)}{leg(96, 0.25, true, body)}
      {/* светлая грива на шее поверх стыка */}
      <path d="M 96 -196 C 104 -170 124 -150 150 -146 C 160 -170 164 -196 168 -220 C 150 -206 124 -196 96 -196 Z" fill={light} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 160 -290 C 180 -300 230 -290 250 -270 C 256 -262 250 -250 240 -250 L 196 -250 C 176 -252 160 -270 160 -290 Z" fill={body} stroke={INK} strokeWidth={SW} />
      <ellipse cx={248} cy={-262} rx={9} ry={7} fill={INK} />
      <circle cx={196} cy={-280} r={8} fill="#fff8ea" stroke={INK} strokeWidth={3} /><circle cx={199} cy={-280} r={4} fill={INK} />
      {!calf && <g fill="none" stroke={INK} strokeWidth={12}>
        <path d="M 176 -296 C 150 -340 130 -380 150 -430 M 150 -370 C 120 -380 104 -400 106 -420 M 160 -404 C 180 -420 196 -430 200 -450 M 186 -300 C 210 -340 240 -360 236 -400 M 226 -350 C 250 -350 266 -360 270 -376 M 196 -306 C 210 -320 216 -320 228 -316" />
      </g>}
      {!calf && <g fill="none" stroke="#d9c49a" strokeWidth={5}>
        <path d="M 176 -296 C 150 -340 130 -380 150 -430 M 150 -370 C 120 -380 104 -400 106 -420 M 160 -404 C 180 -420 196 -430 200 -450 M 186 -300 C 210 -340 240 -360 236 -400 M 226 -350 C 250 -350 266 -360 270 -376 M 196 -306 C 210 -320 216 -320 228 -316" />
      </g>}
    </g>
  );
};

/* ---------- карта на шкуре: уголь и охра (ролик 2, весь мир, Тихий океан в центре) ---------- */

const CHAR = '#2a1a10';
const KX2 = (MAP2 as {kx: number}).kx;
// долгота «на шкуре»: всё западнее −25° (обе Америки, Гренландия) переносится на восток за Азию
export const lon2 = (lon: number) => (lon < -25 ? lon + 360 : lon);
export const mp2 = (lon: number, lat: number) => ({x: lon2(lon) * KX2 * S, y: -lat * S});
// кольцо: если средняя долгота западнее −25° — сдвигаем всё кольцо; mode 'east' — каждую отрицательную точку
const ring2 = (pts: [number, number][], mode: 'auto' | 'east' = 'auto') => {
  const mean = pts.reduce((a, p) => a + p[0], 0) / pts.length;
  return pts.map(([lo, la]) => [mode === 'east' ? (lo < 0 ? lo + 360 : lo) : mean < -25 ? lo + 360 : lo, la] as [number, number]);
};
const path2 = (pts: [number, number][]) => 'M ' + pts.map(([lo, la]) => `${(lo * KX2 * S).toFixed(1)} ${(-la * S).toFixed(1)}`).join(' L ') + ' Z';

// ледниковые щиты последнего ледникового максимума (~20 тыс. лет назад), упрощённо
export const ICE2: [number, number][][] = [
  // Лаврентийский + Кордильерский (Канада и север США)
  [[-150, 61], [-140, 60], [-135, 57], [-130, 54], [-127, 50], [-123, 47.5], [-120, 47], [-115, 48], [-110, 48.5], [-104, 48], [-98, 45], [-95, 42], [-92, 40], [-88, 38.5], [-85, 39.5], [-82, 40.5], [-78, 41.5], [-74, 40.8], [-70, 41.5], [-66, 43.5], [-60, 45], [-56, 47], [-53, 51], [-58, 55], [-62, 58], [-64, 62], [-70, 66], [-75, 70], [-80, 74], [-90, 78], [-100, 80], [-115, 79], [-125, 76], [-130, 72], [-134, 69], [-140, 68], [-145, 66], [-148, 64]],
  // Гренландия
  [[-73, 78], [-60, 82], [-40, 83.5], [-22, 82], [-18, 76], [-20, 70], [-30, 67], [-40, 63], [-45, 60], [-50, 62], [-54, 67], [-57, 72], [-66, 76]],
  // Скандинавский + Баренцево-Карский
  [[4, 58], [5, 62], [8, 65], [13, 69], [18, 71], [25, 72], [33, 75], [45, 78], [55, 79], [65, 78], [75, 76], [85, 74], [80, 70], [68, 68], [60, 66], [52, 64], [44, 62], [38, 60], [33, 57.5], [28, 55], [24, 53], [20, 52.5], [15, 52.6], [11, 53], [9, 54.5], [6, 56]],
  // Британско-Ирландский
  [[-11, 54], [-10, 57.5], [-7, 59], [-3, 59], [0, 56], [-1, 53.5], [-3, 52], [-5, 51.6], [-8, 52], [-10, 52.5]],
  // Альпы
  [[6, 45.5], [8, 47], [11, 47.6], [14, 47.3], [13, 46], [10, 45.7], [7, 45]],
  // Патагония
  [[-73, -40], [-71, -40], [-71, -52], [-73, -53], [-75, -50], [-74, -44]],
];
// Берингия: осушенный шельф между Чукоткой и Аляской при уровне моря −120 м
export const BERING2: [number, number][] = [[168, 69.5], [176, 71.5], [-176, 72], [-168, 71.5], [-162, 70.5], [-158, 67], [-162, 63.5], [-164, 60], [-168, 57.5], [-174, 58.5], [-180, 60.5], [176, 62], [172, 64.5], [169, 67]];
// нынешний Берингов пролив (пунктир «сегодня здесь море»)
const STRAIT: [number, number][] = [[-171, 69.5], [-169.3, 67.5], [-168.6, 65.8], [-169.5, 63.8]];

const centroid = (pts: [number, number][]) => {
  const c = pts.reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]);
  return mp2(c[0] / pts.length, c[1] / pts.length);
};

// объёмный ледник: свечение, белый щит, внутренние «горизонтали», трещины
const IceSheet: React.FC<{pts: [number, number][]; k: number; i: number}> = ({pts, k, i}) => {
  const r = ring2(pts);
  const d = path2(r);
  const c = {x: r.reduce((a, p) => a + p[0], 0) / r.length * KX2 * S, y: -r.reduce((a, p) => a + p[1], 0) / r.length * S};
  const sc = (s: number) => `translate(${c.x} ${c.y}) scale(${s}) translate(${-c.x} ${-c.y})`;
  if (k <= 0) return null;
  return (
    <g transform={sc(0.2 + 0.8 * k)} opacity={Math.min(1, k * 1.5)}>
      <path d={d} fill="none" stroke="#ffffff" strokeWidth={60} strokeLinejoin="round" opacity={0.35} />
      <path d={d} fill="#e4f1f8" stroke={CHAR} strokeWidth={10} strokeLinejoin="round" />
      <path d={d} transform={sc(0.82)} fill="#f2f8fc" />
      <path d={d} transform={sc(0.6)} fill="#ffffff" />
      <path d={d} transform={sc(0.9)} fill="none" stroke="#a9c9dc" strokeWidth={5} strokeDasharray="30 18" />
      <path d={d} transform={sc(0.7)} fill="none" stroke="#bcd7e6" strokeWidth={4} strokeDasharray="22 16" />
      {r.filter((_, j) => j % 3 === 0).map(([lo, la], j) => {
        const p = mp2(lo, la);
        const qx = p.x + (c.x - p.x) * 0.18, qy = p.y + (c.y - p.y) * 0.18;
        const a = Math.atan2(c.y - p.y, c.x - p.x);
        return <path key={j} d={`M ${qx} ${qy} l ${Math.cos(a + 1.4) * 26} ${Math.sin(a + 1.4) * 26} l ${Math.cos(a - 1.2) * 18} ${Math.sin(a - 1.2) * 18}`} fill="none" stroke="#7fa9c2" strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};

// аккуратная цепочка следов: маленькие, ровный шаг, появляются по очереди
export const Trail: React.FC<{f: number; pts: [number, number][]; at: number; dur: number; s?: number; mode?: 'auto' | 'east'}> = ({f, pts, at, dur, s = 0.32, mode = 'east'}) => {
  const P = ring2(pts, mode).map(([lo, la]) => ({x: lo * KX2 * S, y: -la * S}));
  const seg: number[] = [0];
  for (let i = 1; i < P.length; i++) seg.push(seg[i - 1] + Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y));
  const total = seg[seg.length - 1], step = 34, n = Math.floor(total / step);
  const k = cl(f, at, at + dur, 0, 1);
  const out: React.ReactNode[] = [];
  for (let i = 0; i <= n; i++) {
    if (i / n > k) break;
    const dist = i * step;
    let j = 1; while (j < seg.length - 1 && seg[j] < dist) j++;
    const u = (dist - seg[j - 1]) / (seg[j] - seg[j - 1] || 1);
    const x = P[j - 1].x + (P[j].x - P[j - 1].x) * u, y = P[j - 1].y + (P[j].y - P[j - 1].y) * u;
    const ang = Math.atan2(P[j].y - P[j - 1].y, P[j].x - P[j - 1].x);
    const side = i % 2 ? 1 : -1;
    const ox = Math.cos(ang + Math.PI / 2) * 9 * side, oy = Math.sin(ang + Math.PI / 2) * 9 * side;
    const age = (k * n - i);
    out.push(<g key={i} transform={`translate(${x + ox} ${y + oy}) rotate(${(ang * 180) / Math.PI + 90}) scale(${s})`} opacity={Math.max(0.45, 1 - age * 0.04)}>
      <path d="M -14 26 C -22 0 -20 -22 -6 -32 C 8 -36 18 -24 16 -6 C 14 10 12 26 -14 26 Z" fill={CHAR} />
      <circle cx={-10} cy={-44} r={6} fill={CHAR} /><circle cx={2} cy={-47} r={5} fill={CHAR} /><circle cx={12} cy={-43} r={4.5} fill={CHAR} />
    </g>);
  }
  return <g>{out}</g>;
};

// подпись на карте-шкуре: тёмная охра, как написано углём
export const MapText: React.FC<{f: number; at: number; lon: number; lat: number; text: string; size?: number; rot?: number; color?: string}> = ({f, at, lon, lat, text, size = 60, rot = -3, color = CHAR}) => {
  const p = mp2(lon, lat);
  const k = cl(f, at, at + 10, 0, 1);
  if (k <= 0) return null;
  return <text x={p.x} y={p.y} textAnchor="middle" transform={`rotate(${rot} ${p.x} ${p.y})`} fontFamily="'Caveat', cursive" fontWeight={700} fontSize={size}
    fill={color} stroke="#e6cda0" strokeWidth={size / 7} paintOrder="stroke" opacity={k} letterSpacing={2}>{text}</text>;
};

export const HideMapShot: React.FC<{keys: CamKey[]; draw?: (f: number) => React.ReactNode; ui?: (f: number) => React.ReactNode; ice?: (f: number) => number; bering?: (f: number) => number}> = ({keys, draw, ui, ice, bering}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const at = keys.map((k) => k.at);
  const val = (sel: (k: CamKey) => number) => (keys.length === 1 ? sel(keys[0]) : interpolate(f, at, keys.map(sel), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => t * t * (3 - 2 * t)}));
  const c = {x: val((k) => lon2(k.lon)) * KX2 * S, y: -val((k) => k.lat) * S};
  const z = val((k) => k.z);
  const iceK = ice ? ice(f) : 0, bK = bering ? bering(f) : 0;
  const x0 = lon2(-24) * 0 + (-25) * KX2 * S, x1 = 335 * KX2 * S, y0 = -85 * S, y1 = 60 * S;
  return (
    <ToonFrame f={f} bg="#5a3a22" vig="#24140a" over={ui ? ui(f) : undefined}>
      <g transform={`translate(960 540) scale(${z}) translate(${-c.x} ${-c.y})`}>
        {/* шкура */}
        <rect x={x0 - 3000} y={y0 - 3000} width={x1 - x0 + 6000} height={y1 - y0 + 6000} fill="#c49a68" />
        {Array.from({length: 160}, (_, i) => {
          const x = x0 + random(`hmx${i}`) * (x1 - x0), y = y0 + random(`hmy${i}`) * (y1 - y0);
          return <ellipse key={i} cx={x} cy={y} rx={60 + random(`hmr${i}`) * 160} ry={30 + random(`hmq${i}`) * 70} fill="#b58a58" opacity={0.55} />;
        })}
        {Array.from({length: 200}, (_, i) => {
          const x = x0 + random(`hwx${i}`) * (x1 - x0), y = y0 + random(`hwy${i}`) * (y1 - y0);
          return <path key={`w${i}`} d={`M ${x} ${y} q 14 -10 28 0 q 14 10 28 0`} fill="none" stroke="#7a5432" strokeWidth={5} strokeLinecap="round" opacity={0.6} />;
        })}
        <g transform={`scale(${S})`}>
          {/* контур под заливкой — видна только береговая линия */}
          <path d={MAP2.land} fill="none" stroke="#b8452f" strokeWidth={26} vectorEffect="non-scaling-stroke" strokeLinejoin="round" opacity={0.5} />
          <path d={MAP2.land} fill="none" stroke={CHAR} strokeWidth={16} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          <path d={MAP2.land} fill="#e6cda0" />
        </g>
        {/* Берингия: шельф поднимается из моря */}
        {bK > 0 && (
          <g opacity={Math.min(1, bK * 1.4)}>
            <path d={path2(ring2(BERING2, 'east'))} fill="none" stroke={CHAR} strokeWidth={16} strokeLinejoin="round" />
            <path d={path2(ring2(BERING2, 'east'))} fill="#d9b26a" />
            {Array.from({length: 26}, (_, i) => {
              const lo = 172 + (i % 9) * 2.6 + (Math.floor(i / 9) % 2) * 1.3, la = 61.5 + Math.floor(i / 9) * 3;
              const p = mp2(lo > 180 ? lo - 360 : lo, la);
              return <path key={i} d={`M ${p.x} ${p.y} l -6 -20 M ${p.x + 8} ${p.y} l 0 -24 M ${p.x + 16} ${p.y} l 6 -18`} stroke="#8a6a2a" strokeWidth={5} strokeLinecap="round" opacity={cl(bK, 0.5, 1, 0, 1)} />;
            })}
            <path d={'M ' + ring2(STRAIT, 'east').map(([lo, la]) => `${lo * KX2 * S} ${-la * S}`).join(' L ')} fill="none" stroke="#3f7fa6" strokeWidth={8} strokeDasharray="18 14" strokeLinecap="round" opacity={cl(bK, 0.6, 1, 0, 0.9)} />
          </g>
        )}
        {ICE2.map((sh, i) => <IceSheet key={i} pts={sh} k={iceK} i={i} />)}
        {/* горы — угольные «домики» */}
        {[[86, 28], [80, 33], [59, 62], [60, 55], [88, 50], [98, 52], [44, 42.5], [10, 46], [72, 38], [140, 64], [160, 66], [110, 58], [125, 67], [-110, 40], [-118, 45], [-106, 36], [-70, -20], [-68, -30], [-72, -10]].map(([lo, la], i) => {
          const p = mp2(lo, la);
          return <path key={`m${i}`} d={`M ${p.x - 40} ${p.y + 14} L ${p.x} ${p.y - 30} L ${p.x + 40} ${p.y + 14} M ${p.x - 10} ${p.y - 6} L ${p.x + 6} ${p.y - 18}`} fill="none" stroke={CHAR} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />;
        })}
        {draw && draw(f)}
      </g>
      {/* швы по краю шкуры */}
      <g fill="none" stroke="#3a2414" strokeWidth={8} strokeLinecap="round" opacity={0.8}>
        <path d="M 30 30 L 1890 30 L 1890 1050 L 30 1050 Z" strokeDasharray="30 22" />
      </g>
    </ToonFrame>
  );
};

export {cl};