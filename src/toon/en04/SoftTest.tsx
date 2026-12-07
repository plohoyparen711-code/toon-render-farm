// Проба «мягкого» стиля (26.11): та же сцена «Оксфорд вечером», но формы от руки, цветной контур, объём, фактура, детали.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {mix} from '../en01/shots1';
import {Roundie, RL, RLook, RAct} from '../en03/round';
import {Fog, GroundMist, Haze, Far, Bloom, Grade, SoftShadow, Smoke} from '../fx';
import {SoftDefs, StoryHouse, Cobbles, SoftTree, blob, softLine, softRect, ink, Vol} from '../soft';
import {LK} from './FxTest';

export const SoftTest: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const line = '#2a1a2e';
  return (
    <AbsoluteFill style={{background: '#1c1a34'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <SoftDefs />
        <defs><linearGradient id="stsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1e1c44" /><stop offset="0.6" stopColor="#4a3a6a" /><stop offset="1" stopColor="#9a7a8a" /></linearGradient></defs>
        <rect width={1920} height={1080} fill="url(#stsky)" />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 131) % 380} r={1.5 + (i % 3)} fill="#fff6d6" opacity={0.35 + 0.3 * Math.sin(f / 9 + i)} />)}
        <circle cx={1180} cy={190} r={58} fill="#f6eed6" /><circle cx={1162} cy={176} r={12} fill="#e6dcc0" /><circle cx={1198} cy={206} r={8} fill="#e6dcc0" />
        <Bloom id="stm" x={1180} y={190} r={300} c="#e8e0ff" k={0.45} />
        {[[400, 170, 300], [1500, 250, 380]].map(([x, y, w], i) => <path key={i} d={blob([[x - w / 2, y], [x - w / 4, y - 26], [x, y - 34], [x + w / 4, y - 22], [x + w / 2, y], [x, y + 8]], `stc${i}`, 6)} fill="#6a5a8a" opacity={0.6} />)}
        {/* дальний план: шпили колледжей, размыты и в дымке */}
        <Far id="stfar" blur={2.5}><g fill="#3e3660">
          <path d={blob([[-200, 760], [-200, 560], [100, 540], [180, 420], [200, 300], [220, 420], [300, 540], [600, 560], [700, 470], [760, 380], [820, 470], [900, 560], [1200, 540], [1260, 360], [1290, 240], [1320, 360], [1380, 540], [1700, 560], [1780, 440], [1830, 470], [2200, 540], [2200, 760]], 'stfar', 4)} />
        </g></Far>
        <Haze id="sthz" y0={420} y1={800} c="#9a86b0" k={0.45} />
        {/* средний план: дома с наклоном, светящиеся окна, деревья */}
        <g filter="url(#paintTex)">
          <StoryHouse id="h1" x={-60} y={880} w={380} h={420} wall="#d8c8a8" roof="#5a4a6a" lean={-10} lit={0.6} />
          <StoryHouse id="h2" x={330} y={880} w={300} h={360} wall="#c8a888" roof="#7a3a3a" lean={8} lit={0.5} timber={false} />
          <SoftTree id="t1" x={720} y={890} s={1.05} c="#3a6a4a" />
          <StoryHouse id="h3" x={1280} y={880} w={340} h={460} wall="#d0b898" roof="#4a5a7a" lean={12} lit={0.55} light="right" />
          <StoryHouse id="h4" x={1640} y={880} w={360} h={380} wall="#bfa0a0" roof="#5a3a4a" lean={-6} lit={0.6} timber={false} light="right" />
        </g>
        {[[150, 720], [480, 700], [1440, 650], [1780, 720]].map(([x, y], i) => <Bloom key={i} id={`stwb${i}`} x={x} y={y} r={180} c="#ffc870" k={0.35} f={f} flick={0.03} />)}
        <Smoke f={f} id="stsm" x={1560} y={360} s={0.7} c="#9a90b0" k={0.35} />
        {/* мостовая и тротуар */}
        <path d={blob([[-200, 870], [960, 884], [2200, 870], [2200, 1300], [-200, 1300]], 'stgr', 4)} fill="#5a4a58" />
        <Cobbles id="stcb" y0={880} y1={1090} c="#6e5e6c" />
        {/* фонари: изогнутые столбы, тёплый свет на камнях */}
        {[600, 1180].map((x, i) => <g key={x}>
          <ellipse cx={x} cy={950} rx={200} ry={38} fill="#ffc870" opacity={0.22} />
          <path d={softLine([[x, 960], [x - 4, 800], [x + 6, 680], [x + 30, 640]], `stlp${i}`, 2)} stroke="#241c2a" strokeWidth={13} fill="none" />
          <path d={softRect(x + 14, 600, 44, 58, `stlh${i}`, 2, 10)} fill="#ffd27a" stroke="#241c2a" strokeWidth={5} />
          <path d={blob([[x + 6, 604], [x + 36, 584], [x + 66, 604]], `stlc${i}`, 1)} fill="#241c2a" />
          <Bloom id={`stl${i}`} x={x + 36} y={630} r={320} c="#ffcf7a" k={0.65} f={f} flick={0.04} />
        </g>)}
        <Fog f={f} id="stfog" y0={720} y1={1000} c="#c8bce0" k={0.3} />
        {[0, 1].map((i) => { const x = 820 + i * 210 + f * 0.9; return <g key={i}><SoftShadow id={`sts${i}`} x={x} y={1010} w={90} k={0.35} /><g transform={`translate(${x} 1010) scale(0.44)`}><Roundie f={f + i * 11} id={`stp${i}`} act="walk" soft look={i ? {...LK.student2, build: 'stout'} : {...LK.student, hat: 'mortar', build: 'tall'}} /></g></g>; })}
        <GroundMist f={f} id="stgm" y={1000} h={160} c="#d8cef0" k={0.3} />
        <Grade id="stg" g="night" f={f} vig={0.4} />
      </svg>
    </AbsoluteFill>
  );
};

// лист героев ролика 4 в мягком виде: эпохи, телосложения, эмоции
const CAST: [string, RLook, RAct][] = [
  ['студент', {...LK.student, hat: 'mortar', build: 'tall'}, 'talk'],
  ['учёный', {skin: '#f0d0b0', hair: '#e8e4dc', cloth: '#4a3a5a', trim: '#d8a030', hairStyle: 'short', dress: 'robe', beard: 'full', build: 'stout', nose: 'big'}, 'think'],
  ['ацтек', {...LK.aztec, hat: 'feather'}, 'point'],
  ['торговка', {...LK.aztecW, build: 'stout'}, 'clap'],
  ['изобретатель', {...LK.clerk, hat: 'tophat'}, 'gasp'],
  ['ковбой', {...LK.cowboy, hat: 'cowboy', build: 'slim'}, 'idle'],
  ['самурай', {...LK.samurai, hat: 'topknot'}, 'look'],
  ['Хепу', {...RL.hepu, hat: 'bowler'}, 'shock'],
];
export const CastSoft: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <AbsoluteFill style={{background: '#f2e6cc'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs><radialGradient id="csbg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#fbf2dc" /><stop offset="1" stopColor="#e0caa0" /></radialGradient></defs>
        <rect width={1920} height={1080} fill="url(#csbg)" />
        <path d="M -100 900 C 600 880 1300 910 2100 890 L 2100 1200 L -100 1200 Z" fill="#d8bc8c" />
        {CAST.map(([name, lk, act], i) => { const x = 140 + i * 235; return <g key={i}>
          <g transform={`translate(${x} 900) scale(0.5)`}><Roundie f={f + i * 7} id={`cs${i}`} look={lk} act={act} soft facing={i % 2 ? -1 : 1} /></g>
          <text x={x} y={990} textAnchor="middle" fontFamily="'Caveat', cursive" fontSize={40} fill="#5a3a24">{name}</text>
        </g>; })}
      </svg>
    </AbsoluteFill>
  );
};
