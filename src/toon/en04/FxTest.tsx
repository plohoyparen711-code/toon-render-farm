// Ролик 4 — проба атмосферы (26.11): 8 сцен по 4 с из локаций ролика, на каждой свой набор эффектов из ../fx.tsx.
import React from 'react';
import {AbsoluteFill, Sequence, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, HAND_FONT} from '../HepuTest';
import {mix} from '../en01/shots1';
import {Roundie, RL, RLook} from '../en03/round';
import {G, Cloud, Birds, Reeds, Rock} from '../en03/props3';
import {Fog, GroundMist, Haze, Far, Snow, Rain, Fire, Embers, DustMotes, SunBeams, Smoke, Fireflies, Leaves, WaterSparkle, SunRise, Bloom, Grade, Lightning, SoftShadow} from '../fx';

export const FX_SCENE = 120;
const SW = 7;

export const LK: Record<string, RLook> = {
  student: {skin: '#f0d0b0', hair: '#5a3a20', cloth: '#2a2a3a', trim: '#8a2a2a', hairStyle: 'short', dress: 'robe'},
  student2: {skin: '#e8c0a0', hair: '#a8683a', cloth: '#3a2a2a', trim: '#2a4a8a', hairStyle: 'curly', dress: 'robe'},
  aztec: {skin: '#b87a4a', hair: '#141010', cloth: '#f2ead8', trim: '#2a8a8a', hairStyle: 'bob', dress: 'kilt'},
  aztecW: {skin: '#c08452', hair: '#141010', cloth: '#f4ecdc', trim: '#c8402a', hairStyle: 'bob', dress: 'gown', lashes: true},
  cowboy: {skin: '#e8b890', hair: '#6a4a2a', cloth: '#8a5a3a', trim: '#c8402a', hairStyle: 'short', dress: 'suit', tie: false, beard: 'stubble'},
  samurai: {skin: '#e8c8a0', hair: '#141010', cloth: '#3a4a6a', trim: '#c8a040', hairStyle: 'short', dress: 'robe', brows: 'heavy'},
  clerk: {skin: '#f0d4b4', hair: '#3a2a1a', cloth: '#3a3a44', trim: '#8a2a1a', hairStyle: 'short', dress: 'suit', beard: 'mustache'},
};

const Person: React.FC<{f: number; id: string; x: number; y: number; s: number; look: RLook; act?: 'idle' | 'walk' | 'look' | 'talk' | 'sit' | 'point'; facing?: 1 | -1; hold?: React.ReactNode}> = ({f, id, x, y, s, look, act = 'idle', facing = 1, hold}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Roundie f={f} id={id} look={look} act={act} facing={facing} hold={hold} /></g>
);
const Label: React.FC<{t: string}> = ({t}) => (
  <g><rect x={40} y={980} width={t.length * 19 + 40} height={64} rx={14} fill="#000" opacity={0.45} /><text x={60} y={1023} fontFamily={HAND_FONT} fontSize={38} fill="#fff4dc">{t}</text></g>
);
const Frame: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}><svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round">{children}</svg></AbsoluteFill>
);

/* 1. Средневековый Оксфорд вечером: туман, фонари с блумом, студенты */
const Gothic: React.FC<{x: number; w: number; h: number; c: string; f: number; id: string}> = ({x, w, h, c, f, id}) => (
  <g>
    <path d={`M ${x} 900 L ${x} ${900 - h} L ${x + w / 2} ${900 - h - 90} L ${x + w} ${900 - h} L ${x + w} 900 Z`} fill={c} stroke={INK} strokeWidth={SW} />
    {Array.from({length: Math.floor(w / 90)}, (_, i) => Array.from({length: Math.floor(h / 150)}, (_, j) => {
      const lit = random(`${id}${i}${j}`) > 0.45, wx = x + 30 + i * 90, wy = 900 - h + 50 + j * 150;
      return <g key={`${i}${j}`}><path d={`M ${wx} ${wy + 80} L ${wx} ${wy + 20} C ${wx} ${wy - 10} ${wx + 44} ${wy - 10} ${wx + 44} ${wy + 20} L ${wx + 44} ${wy + 80} Z`} fill={lit ? '#ffd27a' : '#2a2438'} stroke={INK} strokeWidth={4} />{lit && <Bloom id={`${id}b${i}${j}`} x={wx + 22} y={wy + 40} r={70} k={0.45} f={f} flick={0.03} />}</g>;
    }))}
  </g>
);
const S1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Frame bg="#1c1a34">
      <defs><linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c1a3a" /><stop offset="1" stopColor="#6a5a7a" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#s1sky)" />
      <circle cx={1500} cy={200} r={60} fill="#f4ecd0" /><Bloom id="s1m" x={1500} y={200} r={260} c="#e8e0ff" k={0.4} />
      <Far id="s1far"><g opacity={0.7}>{[[-50, 260, 420], [420, 200, 520], [900, 300, 380], [1380, 240, 480]].map(([x, w, h], i) => <path key={i} d={`M ${x} 900 L ${x} ${900 - h} L ${x + w / 2} ${900 - h - 120} L ${x + w} ${900 - h} L ${x + w} 900 Z`} fill="#3a3456" />)}</g></Far>
      <Haze id="s1h" y0={300} y1={900} c="#8a7aa0" k={0.35} />
      <Gothic x={-40} w={460} h={520} c="#8a7a6a" f={f} id="s1a" /><Gothic x={1380} w={600} h={600} c="#7a6a5c" f={f} id="s1b" />
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#4a4048" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-200 + i * 300} 900 L ${-700 + i * 400} 1100`} stroke="#3a3238" strokeWidth={4} />)}
      {[560, 1260].map((x, i) => <g key={x}><path d={`M ${x} 920 L ${x} 640`} stroke="#1a1a22" strokeWidth={12} /><rect x={x - 26} y={600} width={52} height={60} rx={8} fill="#ffcf6a" stroke={INK} strokeWidth={5} /><Bloom id={`s1l${i}`} x={x} y={630} r={300} k={0.6} f={f} flick={0.04} /></g>)}
      <Fog f={f} id="s1fog" y0={650} y1={1000} c="#c8c0e0" k={0.32} />
      {[0, 1].map((i) => <g key={i}><SoftShadow id={`s1s${i}`} x={820 + i * 200 + f * 0.9} y={1000} w={90} /><Person f={f + i * 11} id={`stu${i}`} x={820 + i * 200 + f * 0.9} y={1000} s={0.42} look={i ? LK.student2 : LK.student} act="walk" /></g>)}
      <GroundMist f={f} id="s1gm" y={980} h={180} c="#d8d0f0" k={0.35} />
      <Grade id="s1g" g="night" f={f} />
      <Label t="Оксфорд вечером: туман, фонари, лунный блум" />
    </Frame>
  );
};

/* 2. Библиотека: лучи из окна + пылинки + свеча */
const S2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Frame bg="#3a2a1e">
      <rect width={1920} height={1080} fill="#5a4230" />
      {Array.from({length: 12}, (_, r) => <path key={r} d={`M -200 ${r * 90} L 2200 ${r * 90}`} stroke="#4a3626" strokeWidth={3} />)}
      <path d="M 1380 560 L 1380 200 C 1380 120 1660 120 1660 200 L 1660 560 Z" fill="#fff0c8" stroke={INK} strokeWidth={SW} />
      <path d="M 1520 140 L 1520 560 M 1380 360 L 1660 360" stroke="#3a2a1e" strokeWidth={12} />
      {[0, 1, 2].map((r) => <g key={r}><rect x={80} y={260 + r * 200} width={900} height={18} fill="#3a2618" stroke={INK} strokeWidth={4} />{Array.from({length: 22}, (_, i) => <rect key={i} x={96 + i * 40} y={170 + r * 200 + (i % 3) * 6} width={32} height={90 - (i % 3) * 6} fill={['#8a2a2a', '#2a4a6a', '#5a6a2a', '#a87a3a', '#4a2a5a'][(i + r) % 5]} stroke={INK} strokeWidth={3} />)}</g>)}
      <path d="M -200 880 L 2200 880 L 2200 1300 L -200 1300 Z" fill="#3a2a1e" stroke={INK} strokeWidth={SW} />
      <SunBeams f={f} id="s2sb" x={1520} y={360} ang={150} spread={22} len={1500} n={4} k={0.3} w={170} />
      <DustMotes f={f} id="s2d" x0={500} y0={300} x1={1500} y1={900} n={60} />
      <g transform="translate(980 880)"><rect x={-260} y={-130} width={520} height={30} fill="#6a4a30" stroke={INK} strokeWidth={5} /><path d="M -230 -100 L -230 0 M 230 -100 L 230 0" stroke={INK} strokeWidth={12} /></g>
      <g transform="translate(1140 750)"><rect x={-10} y={-70} width={20} height={70} fill="#fff4dc" stroke={INK} strokeWidth={4} /><path d={`M 0 -70 C 12 -90 ${8 + Math.sin(f / 3) * 3} -104 0 -112 C -8 -98 -10 -84 0 -70 Z`} fill="#ffb347" /><Bloom id="s2c" x={0} y={-90} r={220} k={0.6} f={f} flick={0.05} /></g>
      <Smoke f={f} id="s2sm" x={1140} y={630} s={0.4} k={0.25} drift={20} />
      <SoftShadow id="s2ss" x={760} y={880} w={110} />
      <Person f={f} id="s2st" x={760} y={880} s={0.5} look={LK.student} act="sit" />
      <Grade id="s2g" g="golden" f={f} />
      <Label t="Библиотека: лучи из окна, пылинки, свеча и дымок" />
    </Frame>
  );
};

/* 3. Озеро Тескоко на рассвете: солнце встаёт, туман над водой, блики, каноэ */
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(1, f / 100);
  return (
    <Frame bg="#3a3a6a">
      <defs><linearGradient id="s3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix('#2a2a5a', '#6aa0d8', k)} /><stop offset="1" stopColor={mix('#c87a7a', '#ffd8a0', k)} /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#s3sky)" />
      <SunRise id="s3sr" k={k} x={1300} yFrom={720} yTo={480} horizon={640} />
      <Far id="s3far" blur={3}><path d="M -200 640 L 100 500 L 300 560 L 520 420 L 760 560 L 1000 600 L 1600 470 L 1800 520 L 2200 480 L 2200 640 Z" fill={mix('#3a3a5a', '#8a8aa8', k)} /></Far>
      <Haze id="s3h" y0={420} y1={660} c="#ffd8b0" k={0.4 * k + 0.1} />
      <rect x={-200} y={640} width={2400} height={700} fill={mix('#2a3a5a', '#5a8ab0', k)} />
      <WaterSparkle f={f} id="s3ws" x0={1000} x1={1600} y0={660} y1={900} n={40} c="#fff6d8" />
      <G x={700} y={700} s={0.5}><g opacity={0.8}><rect x={-200} y={-120} width={400} height={120} fill="#c8a878" stroke={INK} strokeWidth={8} /><path d="M -120 -120 L -120 -260 L 120 -260 L 120 -120 Z M -140 -260 L 140 -260 L 120 -300 L -120 -300 Z" fill="#d8b888" stroke={INK} strokeWidth={8} /></g></G>
      <GroundMist f={f} id="s3gm" y={690} h={160} c="#fff0e0" k={0.55} />
      <g transform={`translate(${300 + f * 1.6} ${880 + Math.sin(f / 14) * 4})`}><path d="M -160 0 C -120 30 120 30 170 -6 L 150 -20 C 60 -4 -60 -4 -140 -20 Z" fill="#7a4a24" stroke={INK} strokeWidth={6} /><g transform="translate(0 -10) scale(0.3)"><Roundie f={f} id="s3row" look={LK.aztec} act="work" /></g></g>
      <G x={1700} y={1000} s={1.1}><Reeds f={f} n={9} c="#3a5a3a" /></G><G x={120} y={1010} s={0.9}><Reeds f={f + 9} n={7} c="#3a5a3a" /></G>
      <G x={500} y={300} s={0.9}><Birds f={f} n={5} seed="s3b" /></G>
      <Grade id="s3g" g="warm" f={f} />
      <Label t="Озеро Тескоко: рассвет, туман над водой, блики" />
    </Frame>
  );
};

/* 4. Теотиуакан на закате: дымка, лучи сквозь облака, пыль */
const S4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Frame bg="#ff9a5a">
      <defs><linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a4a8a" /><stop offset="0.7" stopColor="#ffa070" /><stop offset="1" stopColor="#ffd8a0" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#s4sky)" />
      <circle cx={1450} cy={500} r={110} fill="#fff0c0" /><Bloom id="s4sun" x={1450} y={500} r={600} c="#ffd890" k={0.6} />
      {[[300, 220, 0.9], [1200, 180, 1.1], [1700, 300, 0.8]].map(([x, y, s], i) => <G key={i} x={x} y={y} s={s}><Cloud w={420} c="#f8c0a0" o={0.85} /></G>)}
      <SunBeams f={f} id="s4sb" x={1450} y={500} ang={180} spread={70} len={1700} n={7} k={0.18} w={90} />
      <Far id="s4far"><path d="M -200 700 L 300 620 L 600 660 L 1100 600 L 1600 650 L 2200 610 L 2200 720 L -200 720 Z" fill="#a86a6a" /></Far>
      <g transform="translate(800 820)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-560 + i * 100} ${-i * 90} L ${560 - i * 100} ${-i * 90} L ${520 - i * 100} ${-(i + 1) * 90} L ${-520 + i * 100} ${-(i + 1) * 90} Z`} fill={i % 2 ? '#b8805a' : '#c8906a'} stroke={INK} strokeWidth={SW} />)}<path d="M -60 0 L -40 -450 L 40 -450 L 60 0 Z" fill="#a8704a" stroke={INK} strokeWidth={5} /></g>
      <Haze id="s4h" y0={500} y1={800} c="#ffc890" k={0.45} />
      <path d="M -200 820 L 2200 820 L 2200 1300 L -200 1300 Z" fill="#c89a6a" stroke={INK} strokeWidth={SW} />
      <Fog f={f} id="s4dust" y0={820} y1={1040} c="#ffd0a0" k={0.28} n={6} speed={0.6} />
      {[0, 1].map((i) => <g key={i}><SoftShadow id={`s4s${i}`} x={1300 + i * 150} y={1000} w={70} /><Person f={f + i * 9} id={`pil${i}`} x={1300 + i * 150} y={1000} s={0.36} look={i ? LK.aztecW : LK.aztec} act="look" facing={-1} /></g>)}
      <Grade id="s4g" g="golden" f={f} />
      <Label t="Теотиуакан: закат, лучи сквозь облака, пыль в воздухе" />
    </Frame>
  );
};

/* 5. Телеграфная контора, за окном дождь и молния */
const S5: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Frame bg="#2a2a34">
      <rect width={1920} height={1080} fill="#4a4a52" />
      <svg x={1100} y={140} width={620} height={520} viewBox="1100 140 620 520">
        <rect x={1100} y={140} width={620} height={520} fill="#2a3a52" />
        {[[1120, 420, 160], [1300, 360, 220], [1520, 400, 180]].map(([x, h, w], i) => <rect key={i} x={x} y={660 - h} width={w} height={h} fill="#1a2436" />)}
        <Rain f={f} id="s5r" n={90} groundY={640} dark={0} />
        <Lightning f={f} at={[40, 46]} />
      </svg>
      <rect x={1100} y={140} width={620} height={520} fill="none" stroke="#3a2a1e" strokeWidth={22} /><path d="M 1410 140 L 1410 660 M 1100 400 L 1720 400" stroke="#3a2a1e" strokeWidth={14} />
      {Array.from({length: 10}, (_, i) => { const y = ((f * (3 + (i % 3)) + i * 70) % 520) + 140; return <path key={i} d={`M ${1130 + i * 58} ${y} q 3 18 0 30`} stroke="#9ab8d8" strokeWidth={4} fill="none" opacity={0.5} />; })}
      <path d="M -200 860 L 2200 860 L 2200 1300 L -200 1300 Z" fill="#3a2a1e" stroke={INK} strokeWidth={SW} />
      <g transform="translate(700 860)"><rect x={-300} y={-150} width={600} height={30} fill="#6a4a30" stroke={INK} strokeWidth={5} /><path d="M -270 -120 L -270 0 M 270 -120 L 270 0" stroke={INK} strokeWidth={12} /><g transform="translate(-60 -150)"><rect x={-80} y={-70} width={160} height={70} fill="#8a6a3a" stroke={INK} strokeWidth={5} /><circle cx={-30} cy={-80} r={18} fill="#c8a040" stroke={INK} strokeWidth={4} /><path d={`M 30 -70 L ${30 + Math.sin(f / 6) * 40} -170`} stroke="#3a3a3a" strokeWidth={6} /></g></g>
      <g transform="translate(980 700)"><path d="M -16 0 L 16 0 L 22 -60 L -22 -60 Z" fill="#c8a040" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-80} r={24} fill="#ffe8a0" stroke={INK} strokeWidth={4} /><Bloom id="s5lamp" x={0} y={-80} r={360} k={0.55} f={f} flick={0.02} /></g>
      <SoftShadow id="s5ss" x={420} y={870} w={110} />
      <Person f={f} id="s5cl" x={420} y={870} s={0.5} look={LK.clerk} act="look" />
      <Grade id="s5g" g="cool" f={f} />
      <Label t="Контора 1843: дождь и молния за окном, тёплая лампа" />
    </Frame>
  );
};

/* 6. Япония 1877, зимний вечер: снег, туман, фонари */
const S6: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Frame bg="#3a4a6a">
      <defs><linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a4a72" /><stop offset="1" stopColor="#a8b0c8" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#s6sky)" />
      <Far id="s6far" blur={3}><path d="M 200 700 L 700 300 L 820 330 L 1300 700 Z" fill="#8a94b0" /><path d="M 640 350 L 700 300 L 820 330 L 760 380 Z" fill="#f4f6ff" /></Far>
      <Haze id="s6h" y0={300} y1={760} c="#c8d0e8" k={0.5} />
      <g transform="translate(1350 860)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-i * 150})`}><rect x={-140 + i * 25} y={-110} width={280 - i * 50} height={110} fill="#8a3a2a" stroke={INK} strokeWidth={SW} /><path d={`M ${-230 + i * 30} -110 L ${230 - i * 30} -110 L ${180 - i * 30} -150 L ${-180 + i * 30} -150 Z`} fill="#3a3a4a" stroke={INK} strokeWidth={SW} /><path d={`M ${-230 + i * 30} -112 L ${230 - i * 30} -112`} stroke="#f4f6ff" strokeWidth={10} /></g>)}</g>
      <g transform="translate(500 900)"><path d="M -200 -300 L 200 -300" stroke="#c8402a" strokeWidth={30} /><path d="M -230 -340 C -100 -360 100 -360 230 -340" stroke="#2a2a2a" strokeWidth={26} fill="none" /><path d="M -150 -320 L -150 0 M 150 -320 L 150 0" stroke="#c8402a" strokeWidth={30} /></g>
      <path d="M -200 900 C 400 880 1300 910 2200 890 L 2200 1300 L -200 1300 Z" fill="#eef2fa" stroke={INK} strokeWidth={SW} />
      {[860, 1700].map((x, i) => <g key={x}><rect x={x - 22} y={800} width={44} height={80} fill="#ffe0a0" stroke={INK} strokeWidth={4} /><path d={`M ${x} 880 L ${x} 960`} stroke={INK} strokeWidth={8} /><Bloom id={`s6l${i}`} x={x} y={840} r={220} k={0.55} f={f} flick={0.03} /></g>)}
      <Fog f={f} id="s6fog" y0={700} y1={960} c="#e8eeff" k={0.3} />
      <SoftShadow id="s6ss" x={1100} y={960} w={90} />
      <Person f={f} id="s6sam" x={1100} y={960} s={0.44} look={LK.samurai} act="look" facing={-1} />
      <Snow f={f} id="s6sn" n={170} />
      <Grade id="s6g" g="cool" f={f} />
      <Label t="Япония 1877: снег, туман, фонари с мягким светом" />
    </Frame>
  );
};

/* 7. Дикий Запад в полдень: пыльный ветер, марево, золотой грейд */
const S7: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Frame bg="#7ab0d8">
      <defs><linearGradient id="s7sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a9ad0" /><stop offset="1" stopColor="#f0d8a8" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#s7sky)" />
      <circle cx={300} cy={180} r={70} fill="#fff8e0" /><Bloom id="s7sun" x={300} y={180} r={420} k={0.5} />
      <Far id="s7far" blur={2.5}><path d="M -200 660 L 100 660 L 140 480 L 420 480 L 460 660 L 1300 660 L 1340 520 L 1600 520 L 1640 660 L 2200 660 L 2200 700 L -200 700 Z" fill="#c88a6a" /></Far>
      <Haze id="s7h" y0={420} y1={700} c="#ffe8c0" k={0.45} />
      <path d="M -200 700 L 2200 700 L 2200 1300 L -200 1300 Z" fill="#e0b880" stroke={INK} strokeWidth={SW} />
      {[[100, 420, '#a8683a'], [560, 380, '#c88a5a'], [1240, 440, '#9a5a3a']].map(([x, w, c], i) => <g key={i}><rect x={x as number} y={460} width={w as number} height={260} fill={c as string} stroke={INK} strokeWidth={SW} /><rect x={x as number} y={420} width={w as number} height={60} fill={mix(c as string, '#000000', 0.15)} stroke={INK} strokeWidth={SW} /><rect x={(x as number) + (w as number) / 2 - 40} y={600} width={80} height={120} fill="#3a2414" stroke={INK} strokeWidth={5} /></g>)}
      <g transform={`translate(${(f * 7) % 2300 - 200} 960) rotate(${f * 9})`}><circle r={46} fill="none" stroke="#8a6a3a" strokeWidth={5} /><path d="M -40 0 L 40 0 M 0 -40 L 0 40 M -28 -28 L 28 28 M -28 28 L 28 -28" stroke="#8a6a3a" strokeWidth={4} /></g>
      <Fog f={f} id="s7dust" y0={760} y1={1060} c="#f0c890" k={0.35} n={8} speed={1.6} />
      <SoftShadow id="s7ss" x={1000} y={1000} w={100} />
      <Person f={f} id="s7cb" x={1000} y={1000} s={0.46} look={LK.cowboy} act="idle" />
      <Grade id="s7g" g="dusty" f={f} />
      <Label t="Дикий Запад: пыльный ветер, перекати-поле, марево" />
    </Frame>
  );
};

/* 8. Ночной костёр: огонь, искры, дым, светлячки, звёзды */
const S8: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Frame bg="#0a0e22">
      <defs><linearGradient id="s8sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a1e" /><stop offset="1" stopColor="#1e2a50" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#s8sky)" />
      {Array.from({length: 90}, (_, i) => <circle key={i} cx={random(`s8x${i}`) * 1920} cy={random(`s8y${i}`) * 600} r={1 + random(`s8r${i}`) * 2.2} fill="#fff6d6" opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />)}
      <Far id="s8far" blur={2}><path d="M -200 720 L 300 600 L 700 680 L 1200 580 L 1700 660 L 2200 620 L 2200 760 L -200 760 Z" fill="#141a30" /></Far>
      <path d="M -200 760 L 2200 760 L 2200 1300 L -200 1300 Z" fill="#1e2416" stroke={INK} strokeWidth={SW} />
      <Fireflies f={f} id="s8ff" y0={700} y1={1000} />
      <Smoke f={f} id="s8sm" x={960} y={840} s={1.2} c="#8a8a9a" k={0.3} />
      <path d="M 860 960 L 1060 920 M 870 920 L 1050 965" stroke="#5a3a20" strokeWidth={22} strokeLinecap="round" />
      <Fire f={f} id="s8fire" x={960} y={950} s={0.9} />
      <Embers f={f} id="s8em" x={960} y={850} />
      {[[600, 1], [1320, -1]].map(([x, fc], i) => <g key={i}><SoftShadow id={`s8s${i}`} x={x} y={1000} w={90} /><Person f={f + i * 13} id={`s8p${i}`} x={x} y={1000} s={0.44} look={i ? LK.aztecW : LK.aztec} act="sit" facing={fc as 1 | -1} /></g>)}
      <Grade id="s8g" g="night" f={f} vig={0.5} />
      <Label t="Ночь у костра: пламя, искры, дым, светлячки" />
    </Frame>
  );
};

const SCENES = [S1, S2, S3, S4, S5, S6, S7, S8];
export const FxTest: React.FC = () => {
  useLocalFonts();
  return <AbsoluteFill>{SCENES.map((S, i) => <Sequence key={i} from={i * FX_SCENE} durationInFrames={FX_SCENE}><S /></Sequence>)}</AbsoluteFill>;
};
export const FX_LEN = SCENES.length * FX_SCENE;
