// 27.11 — проба новых человечков «Пеп»: лист героев + короткая сцена с движением (идёт, говорит, показывает, удивляется).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {Pep, PL, PepAct, PK} from '../pep';

const CAST: [string, keyof typeof PL, PepAct][] = [
  ['student', 'student', 'talk'], ['master', 'master', 'point'], ['monk', 'monk', 'think'], ['aztec', 'aztec', 'wave'],
  ['inventor', 'inventor', 'shock'], ['clerk', 'clerk', 'hold'], ['cowboy', 'cowboy', 'shrug'], ['samurai', 'samurai', 'idle'],
  ['woman', 'woman', 'happy'], ['lincoln', 'lincoln', 'idle'], ['darwin', 'darwin', 'nod'], ['hepu', 'hepu', 'talk'],
];

export const PepCast: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <AbsoluteFill style={{background: '#e9e2d2'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <rect width={1920} height={1080} fill="#ece4d2" />
        {[0, 1].map((r) => <rect key={r} x={0} y={500 + r * 500} width={1920} height={14} fill="#d8ceb8" />)}
        {CAST.map(([name, k, act], i) => { const x = 140 + (i % 6) * 330, y = 500 + Math.floor(i / 6) * 500; return <g key={i}>
          <ellipse cx={x} cy={y + 2} rx={70} ry={12} fill="#000" opacity={0.15} />
          <g transform={`translate(${x} ${y}) scale(0.55)`}><Pep f={f + i * 7} id={`pc${i}`} look={PL[k]} act={act} facing={i % 2 ? -1 : 1} /></g>
          <text x={x} y={y + 50} textAnchor="middle" fontFamily="'Inter', sans-serif" fontWeight={600} fontSize={26} fill="#6a5a48">{name}</text>
        </g>; })}
      </svg>
    </AbsoluteFill>
  );
};

// короткая сцена: студент входит, учитель объясняет, студент удивляется
export const PepScene: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const walkX = interpolate(f, [0, 60], [-150, 760], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#2a2430'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <defs><radialGradient id="lampP" cx="0.5" cy="0.2" r="0.7"><stop offset="0" stopColor="#ffe2a0" stopOpacity={0.45} /><stop offset="1" stopColor="#ffe2a0" stopOpacity={0} /></radialGradient></defs>
        <rect width={1920} height={760} fill="#6a5a4a" />
        <rect y={760} width={1920} height={320} fill="#4a3a30" />
        <path d="M 0 760 H 1920" stroke={PK} strokeWidth={6} />
        {/* доска, полки, окно */}
        <rect x={1180} y={200} width={560} height={340} fill="#2e3e34" stroke={PK} strokeWidth={8} />
        <text x={1460} y={380} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={80} fill="#e8e8d8">GRAMMAR</text>
        <rect x={140} y={180} width={360} height={420} fill="#8a6a4a" stroke={PK} strokeWidth={7} />
        {[0, 1, 2].map((r) => <g key={r}><rect x={150} y={290 + r * 120} width={340} height={12} fill="#5a4030" />{Array.from({length: 10}, (_, i) => <rect key={i} x={160 + i * 32} y={210 + r * 120 + (i % 3) * 6} width={26} height={80 - (i % 3) * 6} fill={['#8a2a2a', '#2a4a6a', '#5a6a2a', '#a87a3a'][(i + r) % 4]} stroke={PK} strokeWidth={3} />)}</g>)}
        <rect width={1920} height={1080} fill="url(#lampP)" />
        <ellipse cx={960} cy={1010} rx={760} ry={70} fill="#000" opacity={0.18} />
        <g transform={`translate(1300 900) scale(0.8)`}><Pep f={f} id="ms" look={PL.master} acts={[[0, 'idle'], [55, 'talk'], [110, 'point']]} facing={-1} /></g>
        <g transform={`translate(${walkX} 910) scale(0.8)`}><Pep f={f} id="st" look={PL.student} acts={[[0, 'walk'], [60, 'idle'], [118, 'shock']]} /></g>
      </svg>
    </AbsoluteFill>
  );
};
