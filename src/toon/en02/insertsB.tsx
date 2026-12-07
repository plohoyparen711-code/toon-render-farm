// Врезки, части 5–9 (см. insertsA.tsx).
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {INK, SW} from '../HepuTest';
import {Cue, ease01} from '../kit';
import {Person, CAST, walkX} from './people';
import {Campfire, Wolf, Bison, Flute, Shell, Foot} from './bits';
import {Light, Rays, Sil, Glow} from './light';
import {BackFig, TopPerson, EdgeArm, Sky, Snowfall} from './compose';
import {IFrame} from './insertsA';

type P = {len: number};
const cl01 = (v: number) => Math.max(0, Math.min(1, v));
const LAB_LOOK = {...CAST.healer, coat: '#e6ecf0', coatSh: '#c4ccd4', trim: '#e6ecf0', hair: '#4a2e1e', hairStyle: 'bun' as const};
const MeatChunk: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M -70 10 C -60 -50 60 -60 76 0 C 70 50 -50 60 -70 10 Z" fill="#b8452f" stroke={INK} strokeWidth={6} />
    <path d="M -40 -10 C -10 -30 30 -30 50 -6" fill="none" stroke="#f2d0b0" strokeWidth={10} strokeLinecap="round" />
  </g>
);
const Hide: React.FC<{c?: string}> = ({c = '#b78850'}) => (
  <path d="M 200 540 C 200 160 640 80 960 120 C 1340 80 1740 180 1720 540 C 1740 900 1300 1000 960 960 C 600 1000 200 920 200 540 Z" fill={c} stroke={INK} strokeWidth={SW} />
);

/* 20 ▸ «ate fat and meat» — сверху: на шкуре мясо, руки с разных сторон берут куски (как в референсе с деньгами) */
export const MealTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const arms: [[number, number], [number, number], number, typeof CAST.hunter][] = [
    [[-300, 300], [760, 420], 6, CAST.hunter], [[2200, 260], [1180, 400], 16, CAST.mother], [[1500, 1400], [1100, 660], 26, CAST.boy], [[400, 1400], [800, 660], 36, CAST.granny],
  ];
  return (
    <IFrame f={f} bg="#3a2a1c">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#4a3424" />
      <Hide />
      <ellipse cx={960} cy={540} rx={330} ry={220} fill="#efe2c2" stroke={INK} strokeWidth={SW} />
      {arms.map(([, to, d], i) => (f < d + 14 ? <MeatChunk key={i} x={to[0]} y={to[1]} r={i * 40} /> : null))}
      <MeatChunk x={960} y={540} s={1.2} />
      {arms.map(([from, to, d, lk], i) => {
        const k = ease01(f, d, d + 14) - ease01(f, d + 18, d + 34);
        const hand: [number, number] = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k];
        return <EdgeArm key={i} from={from} to={hand} look={lk} w={130}>{f >= d + 14 && <g data-qa-held="meat"><MeatChunk x={0} y={0} s={0.8} /></g>}</EdgeArm>;
      })}
      <Cue f={f} at={20} name="munch" vol={0.12} />
      <Light f={f} id="ml" dark={0.35} tint="#080404" pools={[{x: 960, y: 540, r: 900, c: '#ffb860', k: 0.5, flick: 0.04}]} />
    </IFrame>
  );
};

/* 21 ▸ «To hunt big animals…» — двое охотников со спины в высокой траве, впереди стадо бизонов */
export const HuntersBison: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#e8c88a">
      <Sky id="hbSky" top="#7fa6cc" bot="#f4dcaa" />
      <path d="M -200 640 C 400 610 1300 650 2200 620 L 2200 1300 L -200 1300 Z" fill="#d6b06a" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${780 + i * 230} ${700 + (i % 2) * 16}) scale(-0.36 0.36)`}><Bison f={f + i * 5} id={`hbb${i}`} /></g>)}
      {[0, 1].map((i) => <g key={i} transform={`translate(${520 + i * 520} 1180) scale(1.0)`}>
        <BackFig f={f} look={i ? CAST.red : CAST.youth} ph={i} arms="carry" />
        <path d={`M ${120} -500 L ${330} -1000`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M 120 -500 L 330 -1000" stroke="#8a5a2c" strokeWidth={11} strokeLinecap="round" />
        <path d="M 316 -1000 L 350 -1080 L 360 -990 Z" fill="#8e9aa3" stroke={INK} strokeWidth={5} />
      </g>)}
      {Array.from({length: 40}, (_, i) => <path key={i} d={`M ${-100 + i * 55} 1100 q ${10 + Math.sin(f / 9 + i) * 16} -120 ${36 + Math.sin(f / 9 + i) * 24} -200`} fill="none" stroke={i % 2 ? '#a88440' : '#c8a35a'} strokeWidth={9} strokeLinecap="round" />)}
      <Cue f={f} at={8} name="rustle" vol={0.1} />
    </IFrame>
  );
};

/* 22 ▸ «an unexpected partner» — край лагеря ночью: свет костра, а в темноте моргают глаза */
export const EyesDark: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const eyes = [[1300, 640, 10], [1520, 700, 24], [1700, 610, 38]];
  return (
    <IFrame f={f} bg="#06080e">
      <Sky id="edSky" top="#04060c" bot="#121a2a" />
      <path d="M -200 760 C 500 740 1300 780 2200 750 L 2200 1300 L -200 1300 Z" fill="#7a8aa8" stroke={INK} strokeWidth={SW} />
      <g transform="translate(360 960) scale(0.7)"><Campfire f={f} /></g>
      <g transform="translate(620 990) scale(0.42)"><Person id="edp" f={f} look={CAST.hunter} act="sit" /></g>
      {eyes.map(([x, y, d], i) => { const on = f > d ? (Math.floor((f + i * 13) / 50) % 3 === 2 && (f + i * 13) % 50 < 5 ? 0 : 1) : 0; return <g key={i} opacity={on}>{[-22, 22].map((dx) => <ellipse key={dx} cx={x + dx} cy={y} rx={12} ry={7} fill="#ffe36b" />)}</g>; })}
      <Cue f={f} at={10} name="crunch" vol={0.1} />
      <Light f={f} id="ed" dark={0.78} tint="#000" pools={[{x: 380, y: 860, r: 800, c: '#ff9a40', k: 0.9, flick: 0.07}]} />
      {eyes.map(([x, y, d], i) => (f > d ? <Glow key={i} id={`edg${i}`} x={x} y={y} r={70} c="#ffe36b" k={0.5} /> : null))}
    </IFrame>
  );
};

/* 23 ▸ «guards at night» — собака сидит у шатра на фоне луны и сияния */
export const DogGuard: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#0a1230">
      <Sky id="dgSky" top="#050a20" bot="#1e3058" />
      {[0, 1, 2].map((i) => { const y = 200 + i * 80, w = Math.sin(f / 30 + i) * 50; return <path key={i} d={`M -200 ${y + w} C 400 ${y - 100} 900 ${y + 100} 1400 ${y - w} C 1800 ${y - 90} 2100 ${y + 40} 2200 ${y}`} fill="none" stroke={['#5ef2b0', '#6ad6f0', '#b88af2'][i]} strokeWidth={70 - i * 16} strokeLinecap="round" opacity={0.3} />; })}
      <circle cx={1100} cy={520} r={260} fill="#fff1c4" stroke={INK} strokeWidth={SW} />
      <path d="M -200 820 C 500 800 1300 830 2200 810 L 2200 1300 L -200 1300 Z" fill="#1a2440" stroke={INK} strokeWidth={SW} />
      <Sil id="dgs" color="#0a0c16"><g transform="translate(560 830)"><path d="M -300 0 L 0 -420 L 300 0 Z" fill="#000" /></g><g transform="translate(1080 830) scale(-0.9 0.9)"><Wolf f={f} id="dgw" dog={1} /></g></Sil>
      <Light f={f} id="dg" dark={0.2} tint="#000" pools={[{x: 1100, y: 520, r: 600, c: '#fff1c4', k: 0.5}]} />
    </IFrame>
  );
};

/* 24 ▸ «warm companions on a frozen evening» — сверху: люди спят под шкурами, между ними свернулась собака */
export const SleepDogTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const br = Math.sin(f / 18) * 6;
  return (
    <IFrame f={f} bg="#2a1a12">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2618" />
      <Hide c="#9a6c3e" />
      {/* двое спят лицом вверх под общей шкурой (головы слева), между ними клубком собака */}
      {[[620, 330, CAST.mother], [620, 760, CAST.girl]].map(([x, y, lk], i) => {
        const L = lk as typeof CAST.mother;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d={`M 40 -150 C 400 ${-170 - br} 900 -160 1000 -60 C 1040 40 980 ${150 + br} 600 160 C 300 170 80 150 40 120 Z`} fill="#c9a06a" stroke={INK} strokeWidth={SW} />
            {[200, 420, 640, 860].map((xx) => <path key={xx} d={`M ${xx} -140 C ${xx + 30} -40 ${xx - 10} 60 ${xx + 20} 150`} fill="none" stroke="#8a6238" strokeWidth={12} strokeLinecap="round" opacity={0.6} />)}
            {/* голова: волосы вокруг лица, глаза закрыты */}
            <circle cx={-40} cy={0} r={118} fill={L.hair} stroke={INK} strokeWidth={SW} />
            <circle cx={-30} cy={0} r={86} fill={L.skin} stroke={INK} strokeWidth={SW} />
            {[-30, 30].map((dy) => <path key={dy} d={`M -60 ${dy - 16} Q -48 ${dy} -60 ${dy + 16}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
            <path d="M 18 -14 Q 28 0 18 14" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={-20} cy={0} rx={10} ry={14} fill={L.skinSh} />
          </g>
        );
      })}
      {/* собака клубком: туловище, хвост вокруг, голова на лапах, уши */}
      <g transform="translate(1240 545)">
        <ellipse cx={0} cy={0} rx={190} ry={140 + br * 0.4} fill="#b88a58" stroke={INK} strokeWidth={SW} />
        <path d="M -150 80 C -60 170 120 170 180 60" fill="none" stroke={INK} strokeWidth={52} strokeLinecap="round" />
        <path d="M -150 80 C -60 170 120 170 180 60" fill="none" stroke="#d6aa72" strokeWidth={36} strokeLinecap="round" />
        <g transform="translate(-110 -20)">
          <ellipse cx={0} cy={0} rx={86} ry={70} fill="#c4945e" stroke={INK} strokeWidth={SW} />
          <path d="M -60 -50 L -96 -110 L -20 -66 Z" fill="#8a6238" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d="M 40 -56 L 50 -120 L 76 -40 Z" fill="#8a6238" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={-10} cy={44} rx={40} ry={30} fill="#e8c898" stroke={INK} strokeWidth={5} />
          <ellipse cx={-10} cy={60} rx={14} ry={10} fill={INK} />
          {[-36, 22].map((x) => <path key={x} d={`M ${x - 14} -6 Q ${x} 6 ${x + 14} -6`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
        </g>
      </g>
      <Light f={f} id="sd" dark={0.55} tint="#050208" pools={[{x: 960, y: 1000, r: 900, c: '#ff9a40', k: 0.6, flick: 0.05}]} />
    </IFrame>
  );
};

/* 25 ▸ «Remember that land…» — сверху: обнажившееся морское дно, ракушки, по нему цепочкой проступают следы */
export const SeabedTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const steps = Math.floor(cl01(f / Math.max(1, len - 10)) * 12);
  return (
    <IFrame f={f} bg="#d8c49a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#d9c49a" />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${random(`sbx${i}`) * 2000} ${random(`sby${i}`) * 1100} l ${40 + random(`sbl${i}`) * 80} ${random(`sbd${i}`) * 40 - 20} l 30 40`} fill="none" stroke="#b8a070" strokeWidth={5} strokeLinecap="round" />)}
      {Array.from({length: 10}, (_, i) => <g key={i} transform={`translate(${random(`shx${i}`) * 1800 + 60} ${random(`shy${i}`) * 1000 + 40}) rotate(${random(`shr${i}`) * 360}) scale(0.7)`}><Shell /></g>)}
      {Array.from({length: 4}, (_, i) => <path key={`sw${i}`} d={`M ${300 + i * 420} ${200 + (i % 2) * 600} c 40 -40 80 40 120 0 c 40 -40 80 40 120 0`} fill="none" stroke="#5a7a3a" strokeWidth={12} strokeLinecap="round" />)}
      {Array.from({length: steps}, (_, i) => <Foot key={i} x={200 + i * 140} y={820 - i * 60 + (i % 2) * 50} rot={65} s={0.9} />)}
      <Cue f={f} at={6} name="crunch" vol={0.1} />
    </IFrame>
  );
};

/* 26 ▸ «It wasn't a narrow bridge…» — огромная холодная степь, люди со спины на холме, внизу бизоны */
export const HerdVista: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#f0d29a">
      <Sky id="hvSky" top="#9cc0e0" bot="#fbe6bc" />
      <path d="M -200 560 C 400 530 1200 570 2200 540 L 2200 1300 L -200 1300 Z" fill="#dcc07a" />
      {Array.from({length: 14}, (_, i) => <g key={i} transform={`translate(${300 + i * 120 + (i % 3) * 30} ${600 + (i % 4) * 26}) scale(${-0.14 - (i % 4) * 0.02} ${0.14 + (i % 4) * 0.02})`}><Bison f={f + i * 4} id={`hvb${i}`} /></g>)}
      <path d="M -200 1300 L -200 900 C 400 860 1100 880 1500 940 L 1500 1300 Z" fill="#c0a058" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${380 + i * 230} ${980 + (i % 2) * 20}) scale(${0.5 - i * 0.04})`}><BackFig f={f} look={[CAST.hunter, CAST.mother, CAST.boy][i]} ph={i} /></g>)}
    </IFrame>
  );
};

/* 27 ▸ «people followed the animals across it» — со спины: цепочка людей уходит к горизонту за стадом */
export const FollowLine: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#dfe8f0">
      <Sky id="flSky" top="#b8d0e6" bot="#f6eed8" />
      <path d="M -200 520 C 400 500 1300 530 2200 510 L 2200 1300 L -200 1300 Z" fill="#eef2ea" />
      <path d="M 700 1300 C 820 900 920 700 960 520 C 1000 700 1100 900 1240 1300 Z" fill="#d8dccc" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${930 + i * 30} 530) scale(-0.08 0.08)`}><Bison f={f} id={`flb${i}`} /></g>)}
      {Array.from({length: 6}, (_, i) => {
        const d = (i + f / 90) % 6;               // 0 — ближний, 6 — у горизонта
        const z = 1 / (1 + d * 0.9);
        const y = 500 + 560 * z, x = 960 + (i % 2 ? 170 : -170) * z;
        return <g key={i} transform={`translate(${x} ${y}) scale(${0.85 * z})`}><BackFig f={f} look={[CAST.hunter, CAST.mother, CAST.girl, CAST.elder, CAST.youth, CAST.healer][i]} walk ph={i * 1.3} /></g>;
      }).reverse()}
    </IFrame>
  );
};

/* 28 ▸ «step by step» — низко у земли: сапоги ступают по снегу, остаются следы */
export const FeetMacro: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const T = 22, sp = 240 / T;
  const boot = (ph: number) => {
    const t = (f / T + ph) % 1, step = Math.floor(f / T + ph);
    const stance = t < 0.55;
    const x = step * 240 + (stance ? 0 : ((t - 0.55) / 0.45) * 240) - 300 + ph * 240;
    const lift = stance ? 0 : Math.sin(((t - 0.55) / 0.45) * Math.PI) * 90;
    return {x, lift, step};
  };
  return (
    <IFrame f={f} bg="#dfe8f2">
      <Sky id="fmSky" top="#a8c0dc" bot="#eef3f8" />
      <path d="M -200 760 C 500 740 1400 770 2200 750 L 2200 1300 L -200 1300 Z" fill="#f4f7fa" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={260 + i * 120} cy={806} rx={110} ry={18} fill="#c4d2e2" opacity={260 + i * 120 < 500 + (f / 22) * 240 ? 1 : 0} />)}
      {[0, 0.5].map((ph) => { const b = boot(ph); return <g key={ph} transform={`translate(${b.x + 500} ${800 - b.lift * 1.3}) scale(1.35)`}>
        <path d="M -40 -420 L 40 -420 L 50 -60 L -50 -60 Z" fill="#76552f" stroke={INK} strokeWidth={SW} />
        <path d="M -70 -80 L 50 -80 C 120 -76 150 -30 140 0 L -80 0 C -90 -30 -90 -60 -70 -80 Z" fill="#4a3020" stroke={INK} strokeWidth={SW} />
        <path d="M -60 -140 L 60 -140" stroke="#efe2c8" strokeWidth={20} strokeLinecap="round" />
      </g>; })}
      <Snowfall f={f} n={30} wind={0.3} seed="fm" />
      <Cue f={f} at={12} name="crunch" vol={0.12} />
    </IFrame>
  );
};

/* 29 ▸ «a continent no human had ever seen» — со спины на обрыве: нетронутая долина, рассвет, лучи */
export const NewLand: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#f6c89a">
      <Sky id="nlSky" top="#e88a6a" bot="#ffe0a8" />
      <circle cx={1300} cy={520} r={120} fill="#fff1c4" />
      {[0, 1, 2].map((i) => <path key={i} d={`M -200 ${560 + i * 80} C 300 ${520 + i * 80} 800 ${600 + i * 80} 1300 ${550 + i * 80} C 1700 ${520 + i * 80} 2000 ${560 + i * 80} 2200 ${550 + i * 80} L 2200 1300 L -200 1300 Z`} fill={['#9aa8c8', '#7d9a8a', '#5f8a5a'][i]} stroke={INK} strokeWidth={5} />)}
      <path d="M 300 1300 C 700 900 1000 820 1300 780 C 1500 760 1800 800 2200 760 L 2200 1300 Z" fill="#4a7a4a" opacity={0.6} />
      <path d="M 900 700 C 1100 760 1200 840 1500 900" fill="none" stroke="#bfe6ff" strokeWidth={18} strokeLinecap="round" />
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M ${1100 + i * 50} ${760 + (i % 3) * 20} l 16 -50 l 16 50 Z`} fill="#2f5a3a" />)}
      <path d="M -200 1300 L -200 900 C 200 880 500 900 760 960 L 820 1300 Z" fill="#6a5a4a" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${180 + i * 200} ${960 - i * 6}) scale(${0.5})`}><Sil id={`nl${i}`} color="#2a1a20" rim="#ffd9a0" dx={8}><BackFig f={f} look={[CAST.youth, CAST.mother, CAST.girl][i]} ph={i} /></Sil></g>)}
      <Rays f={f} x={1300} y={520} ang={180} spread={300} len={1500} n={12} c="#fff1c4" k={0.1} />
      <Cue f={f} at={10} name="twinkle" vol={0.08} />
    </IFrame>
  );
};

/* 30 ▸ «researchers found human footprints» — сверху: окаменевшая грязь со следами, рука с линейкой и кисточкой */
export const MeasureTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const k = ease01(f, 6, 26);
  return (
    <IFrame f={f} bg="#c9a870">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#cba972" />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${random(`mtx${i}`) * 2000} ${random(`mty${i}`) * 1100} l ${40 + random(`mtl${i}`) * 80} ${random(`mtd${i}`) * 30 - 15}`} stroke="#a8864e" strokeWidth={5} strokeLinecap="round" />)}
      {Array.from({length: 7}, (_, i) => <Foot key={i} x={300 + i * 200} y={600 + (i % 2) * 120} rot={90} s={1.4} />)}
      {[[520, 520], [1120, 720]].map(([x, y], i) => <g key={i}><path d={`M ${x} ${y} L ${x} ${y - 90}`} stroke={INK} strokeWidth={6} /><path d={`M ${x} ${y - 90} L ${x + 60} ${y - 70} L ${x} ${y - 50} Z`} fill="#d9472b" stroke={INK} strokeWidth={4} /></g>)}
      <EdgeArm from={[960, 1400]} to={[900, 900 - k * 120]} look={LAB_LOOK} w={120}>
        <g transform="rotate(90)" data-qa-held="ruler"><rect x={-220} y={-30} width={440} height={60} fill="#f2d36a" stroke={INK} strokeWidth={6} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M ${-200 + i * 40} -30 L ${-200 + i * 40} ${i % 2 ? -10 : 0}`} stroke={INK} strokeWidth={4} />)}</g>
      </EdgeArm>
      <Cue f={f} at={12} name="tick" vol={0.1} />
    </IFrame>
  );
};

/* 31 ▸ «Breakfast is yesterday's dried meat» — сверху: полоски вяленого мяса у углей, рука берёт одну */
export const BreakfastTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const k = ease01(f, 10, 26) - ease01(f, 32, 50);
  return (
    <IFrame f={f} bg="#3a2a1c">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#4a3424" />
      <g transform="translate(1500 760)">{Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 80} cy={Math.sin(i * 2.4) * 60} r={20 + (i % 3) * 8} fill={['#ff7a2a', '#ffb347', '#e0431b'][i % 3]} opacity={0.7 + 0.3 * Math.sin(f / 5 + i)} />)}</g>
      <path d="M 300 300 L 1200 260 L 1240 820 L 320 860 Z" fill="#b78850" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 6}, (_, i) => (i === 2 && f >= 26 ? null : <path key={i} d={`M ${420 + i * 130} 360 C ${440 + i * 130} 500 ${400 + i * 130} 640 ${430 + i * 130} 780`} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />))}
      {Array.from({length: 6}, (_, i) => (i === 2 && f >= 26 ? null : <path key={`m${i}`} d={`M ${420 + i * 130} 360 C ${440 + i * 130} 500 ${400 + i * 130} 640 ${430 + i * 130} 780`} fill="none" stroke="#8a2e1c" strokeWidth={32} strokeLinecap="round" />))}
      <EdgeArm from={[700, 1400]} to={[680, 1300 - k * 740]} look={CAST.boy} w={120}>
        {f >= 26 && <g data-qa-held="meat" transform="rotate(-90)"><path d="M 0 -40 L 0 -260" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M 0 -40 L 0 -260" stroke="#8a2e1c" strokeWidth={32} strokeLinecap="round" /></g>}
      </EdgeArm>
      <Cue f={f} at={26} name="munch" vol={0.12} />
      <Light f={f} id="bf" dark={0.45} tint="#050202" pools={[{x: 1500, y: 760, r: 900, c: '#ff9a40', k: 0.8, flick: 0.06}]} />
    </IFrame>
  );
};

/* 32 ▸ «Scraping hides» — сверху: шкура на колышках, скребок оставляет светлые полосы */
export const ScrapeTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const stroke = Math.floor(f / 14), t = (f % 14) / 14;
  return (
    <IFrame f={f} bg="#e8e0d0">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#eef0f2" />
      <path d="M 360 200 L 1560 220 L 1540 880 L 380 860 Z" fill="#a8783e" stroke={INK} strokeWidth={SW} />
      {[[360, 200], [1560, 220], [1540, 880], [380, 860], [960, 210], [960, 870]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={18} fill="#6a4a26" stroke={INK} strokeWidth={5} /></g>)}
      {Array.from({length: Math.min(stroke, 9)}, (_, i) => <path key={i} d={`M ${500 + i * 110} 280 L ${520 + i * 110} 800`} stroke="#e6c890" strokeWidth={60} strokeLinecap="round" opacity={0.8} />)}
      <EdgeArm from={[600 + Math.min(stroke, 9) * 110, 1400]} to={[520 + Math.min(stroke, 9) * 110, 300 + t * 480]} look={CAST.healer} w={120}>
        <g transform="rotate(90)"><path d="M -70 -40 C -60 -80 60 -80 70 -40 L 50 -10 L -50 -10 Z" fill="#9aa4ac" stroke={INK} strokeWidth={6} /></g>
      </EdgeArm>
      <Cue f={f} at={4} name="rustle" vol={0.1} />
    </IFrame>
  );
};

/* 33 ▸ «when the short winter day is over» — силуэты лагеря на фоне садящегося солнца */
export const SunsetCamp: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const sun = 620 + ease01(f, 0, len) * 120;
  return (
    <IFrame f={f} bg="#f08a5a">
      <Sky id="scSky" top="#4a3a7a" bot="#ffb070" />
      <circle cx={1180} cy={sun} r={170} fill="#ffe2a0" />
      <path d="M -200 760 C 500 740 1300 770 2200 750 L 2200 1300 L -200 1300 Z" fill="#2a1a30" />
      <Sil id="scs" color="#1a1020" rim="#ffb070" dx={-6}>
        {[[420, 760, 1], [700, 765, 0.8], [1560, 755, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M -220 0 L 0 -360 L 220 0 Z" fill="#000" /><path d="M -30 -360 L -60 -420 M 30 -360 L 60 -420" stroke="#000" strokeWidth={14} /></g>)}
        {[0, 1, 2].map((i) => <g key={`p${i}`} transform={`translate(${walkX(900 + i * 140, f, 0.3, -1, 0)} 770) scale(0.3)`}><Person id={`scp${i}`} f={f} look={[CAST.hunter, CAST.girl, CAST.mother][i]} act="walk" facing={-1} /></g>)}
      </Sil>
      <Light f={f} id="sc" dark={0.15} tint="#100820" pools={[{x: 1180, y: sun, r: 900, c: '#ffb070', k: 0.6}]} />
    </IFrame>
  );
};

/* 34 ▸ «the dogs sleep close by» — крупно: собака спит у огня, ухо подрагивает */
export const DogFire: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#1a0e08">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#24140c" />
      <path d="M -200 860 L 2200 860 L 2200 1300 L -200 1300 Z" fill="#3a2a1e" />
      <g transform="translate(1560 940) scale(1.1)"><Campfire f={f} /></g>
      <g transform="translate(760 900) scale(2.2)"><Wolf f={f} id="dfw" dog={1} sleep /></g>
      <Light f={f} id="df" dark={0.55} tint="#030100" pools={[{x: 1500, y: 800, r: 1100, c: '#ff9a40', k: 0.8, flick: 0.07}]} />
    </IFrame>
  );
};

/* 35 ▸ «they had culture» — пещерный ход вглубь, человек с факелом со спины, на стенах проступают отпечатки ладоней */
export const CaveTunnel: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const z = 1 / (1 + f / 70);
  const ty = 760 + 360 * z, tx = 960;
  return (
    <IFrame f={f} bg="#120a06">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2414" />
      {[0, 1, 2, 3, 4].map((i) => { const k = 1 - i * 0.18; return <ellipse key={i} cx={960} cy={560} rx={1000 * k} ry={620 * k} fill={['#5a3a22', '#4e321c', '#432a18', '#382214', '#2c1a0e'][i]} stroke={INK} strokeWidth={6} />; })}
      <ellipse cx={960} cy={560} rx={140} ry={90} fill="#0a0604" />
      {[[420, 420, -20], [1480, 380, 18], [560, 720, -10], [1380, 700, 12]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} opacity={0.75}>
          <path d="M -30 40 L -36 -30 M -12 40 L -14 -50 M 6 40 L 8 -54 M 24 40 L 30 -40 M -40 40 C -60 10 -70 0 -76 -16" stroke="#b8452f" strokeWidth={18} strokeLinecap="round" fill="none" />
          <ellipse cx={-4} cy={50} rx={38} ry={30} fill="#b8452f" />
        </g>
      ))}
      <g transform={`translate(${tx} ${ty}) scale(${0.95 * z + 0.2})`}>
        <BackFig f={f} look={CAST.youth} walk arms="down" />
        <path d="M 180 -340 L 230 -720" stroke="#6a4a26" strokeWidth={26} strokeLinecap="round" />
        <path d={`M 230 -720 C 280 -800 250 -880 230 ${-940 + Math.sin(f / 3) * 14} C 200 -870 180 -800 230 -720 Z`} fill="#ffb347" stroke={INK} strokeWidth={6} />
      </g>
      <Cue f={f} at={6} name="crackle" vol={0.1} />
      <Light f={f} id="ct" dark={0.72} tint="#020100" pools={[{x: tx + 200 * (0.95 * z + 0.2), y: ty - 800 * (0.95 * z + 0.2), r: 900, c: '#ffa040', k: 0.9, flick: 0.08}]} />
    </IFrame>
  );
};

/* 36 ▸ «About 40,000 years ago…» — тёмный музей: флейта в витрине под лучом света, посетитель со спины */
export const Museum: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#0c0c12">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#16161e" />
      <path d="M -200 860 L 2200 860 L 2200 1300 L -200 1300 Z" fill="#22222c" />
      <g transform="translate(1100 0)">
        <rect x={-260} y={640} width={520} height={360} fill="#2c2c38" stroke={INK} strokeWidth={SW} />
        <rect x={-240} y={380} width={480} height={260} fill="#9ad0ff" opacity={0.12} stroke="#cfe8ff" strokeWidth={5} />
        <g transform="translate(0 520) rotate(-4) scale(0.55)"><Flute /></g>
        <rect x={-110} y={700} width={220} height={60} fill="#e8e0c8" stroke={INK} strokeWidth={4} />
      </g>
      <Rays f={f} x={1100} y={-60} ang={90} spread={22} len={720} n={5} c="#fff6dc" k={0.18} />
      <g transform="translate(520 1220) scale(0.9)"><Sil id="mu" color="#08080c" rim="#fff6dc" dx={10}><BackFig f={f} look={CAST.youth} /></Sil></g>
      <Cue f={f} at={8} name="twinkle" vol={0.08} />
      <Light f={f} id="mu" dark={0.6} tint="#000" pools={[{x: 1100, y: 520, r: 520, c: '#fff1d0', k: 0.8}]} />
    </IFrame>
  );
};

/* 37 ▸ «jewelry from shells and teeth» — сверху: руки нанизывают ракушки и зубы на жилу */
export const BeadsTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const n = Math.min(9, Math.floor(f / 7));
  return (
    <IFrame f={f} bg="#3a2a1c">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#56402c" />
      <Hide c="#a8783e" />
      {Array.from({length: 9}, (_, i) => i >= n ? <g key={i} transform={`translate(${520 + (i % 3) * 120} ${300 + Math.floor(i / 3) * 110}) scale(0.6) rotate(${i * 40})`}>{i % 2 ? <Shell /> : <path d="M -14 -40 C 10 -30 20 20 0 40 C -20 20 -20 -20 -14 -40 Z" fill="#f4ecd8" stroke={INK} strokeWidth={5} />}</g> : null)}
      <path d="M 900 600 C 1100 560 1300 600 1500 560" fill="none" stroke="#e8d2a4" strokeWidth={8} />
      {Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${1460 - i * 60} ${566 + Math.sin(i) * 6}) scale(0.5)`}>{i % 2 ? <Shell /> : <path d="M -14 -40 C 10 -30 20 20 0 40 C -20 20 -20 -20 -14 -40 Z" fill="#f4ecd8" stroke={INK} strokeWidth={5} />}</g>)}
      <EdgeArm from={[600, 1400]} to={[900, 620]} look={CAST.girl} w={120} />
      <EdgeArm from={[1900, 1300]} to={[1520, 580]} look={CAST.girl} w={120} />
      <Light f={f} id="bd" dark={0.3} tint="#050202" pools={[{x: 1100, y: 560, r: 800, c: '#ffc070', k: 0.5}]} />
    </IFrame>
  );
};

/* 38 ▸ «no one survived alone» — одинокая фигура в белой мгле метели */
export const LoneBlizzard: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#dfe6ee">
      <Sky id="lbSky" top="#b8c4d4" bot="#eef2f6" />
      <path d="M -200 820 C 500 800 1300 830 2200 810 L 2200 1300 L -200 1300 Z" fill="#f4f6f8" />
      <g transform={`translate(${walkX(900, f, 0.34, 1, 0)} 960) scale(0.34)`}><Sil id="lbp" color="#3a3440"><Person id="lbp" f={f} look={CAST.hooded} act="walk" /></Sil></g>
      {Array.from({length: 16}, (_, i) => { const ph = ((f * (24 + (i % 4) * 5) + i * 260) % 2600) - 400; return <path key={i} d={`M ${2000 - ph} ${100 + i * 60} l -240 16`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.85} />; })}
      <rect x={-200} y={-200} width={2400} height={1500} fill="#ffffff" opacity={0.25} />
      <Snowfall f={-f} n={90} wind={1.2} seed="lb" big />
      <Cue f={f} at={4} name="gust" vol={0.12} />
    </IFrame>
  );
};

/* 39 ▸ «passing on knowledge» — крупно сверху: руки старика направляют руки ребёнка, от камня отлетает чешуйка */
export const TeachHands: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const hit = 30, k = ease01(f, 14, hit) - ease01(f, hit + 2, hit + 16);
  const chip = f >= hit ? cl01((f - hit) / 14) : 0;
  return (
    <IFrame f={f} bg="#3a2a1c">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#7a6a58" />
      <ellipse cx={960} cy={600} rx={260} ry={170} fill="#5a6470" stroke={INK} strokeWidth={SW} />
      <path d="M 840 560 L 1080 520 L 1040 660 Z" fill="#8e9aa3" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <EdgeArm from={[200, 1300]} to={[860, 640]} look={CAST.boy} w={100} />
      <EdgeArm from={[-100, 1200]} to={[780, 700]} look={CAST.elder} w={130} />
      <EdgeArm from={[1900, 1300]} to={[1160 - k * 60, 480 + k * 40]} look={CAST.boy} w={100}>
        <g data-qa-held="antler" transform="rotate(-120)"><path d="M 0 0 L 0 -200" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 0 0 L 0 -200" stroke="#efe2c2" strokeWidth={22} strokeLinecap="round" /></g>
      </EdgeArm>
      <EdgeArm from={[2100, 1100]} to={[1260 - k * 60, 560 + k * 40]} look={CAST.elder} w={130} />
      {chip > 0 && chip < 1 && <path d={`M ${1060 + chip * 240} ${520 - Math.sin(chip * Math.PI) * 160} l 30 -10 l -10 30 Z`} fill="#c4ccd4" stroke={INK} strokeWidth={4} />}
      <Cue f={f} at={hit} name="stone" vol={0.14} />
      <Light f={f} id="th" dark={0.3} tint="#050202" pools={[{x: 960, y: 560, r: 800, c: '#ffc070', k: 0.45}]} />
    </IFrame>
  );
};

/* 40 ▸ «stories and songs» — огромное ночное небо с сиянием, внизу маленький круг силуэтов у огня, искры летят вверх */
export const FireCircleSky: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#060a1c">
      <Sky id="fcSky" top="#04061a" bot="#1a2a50" />
      {Array.from({length: 90}, (_, i) => <circle key={i} cx={random(`fcx${i}`) * 1920} cy={random(`fcy${i}`) * 760} r={1.5 + random(`fcr${i}`) * 2.5} fill="#fff6d6" opacity={0.5 + 0.5 * Math.sin(f / 8 + i)} />)}
      {[0, 1, 2].map((i) => { const y = 260 + i * 90, w = Math.sin(f / 30 + i) * 60; return <path key={i} d={`M -200 ${y + w} C 400 ${y - 140} 900 ${y + 120} 1400 ${y - w} C 1800 ${y - 100} 2100 ${y + 40} 2200 ${y}`} fill="none" stroke={['#5ef2b0', '#6ad6f0', '#b88af2'][i]} strokeWidth={90 - i * 20} strokeLinecap="round" opacity={0.32} />; })}
      <path d="M -200 900 C 500 880 1300 910 2200 890 L 2200 1300 L -200 1300 Z" fill="#141a2c" />
      <g transform="translate(960 940) scale(0.36)"><Campfire f={f} /></g>
      <Sil id="fcs" color="#0c0a12" rim="#ff9a40" dx={0} dy={-4}>
        {[-330, -200, 200, 330, -90, 90].map((x, i) => <g key={i} transform={`translate(${960 + x} ${950 + (i > 3 ? 30 : 0)}) scale(0.2)`}><Person id={`fc${i}`} f={f} look={[CAST.elder, CAST.mother, CAST.girl, CAST.hunter, CAST.boy, CAST.healer][i]} act={i === 0 ? 'talk' : 'sit'} facing={x < 0 ? 1 : -1} /></g>)}
      </Sil>
      {Array.from({length: 14}, (_, i) => { const k = ((f + i * 9) % 90) / 90; return <circle key={i} cx={960 + Math.sin(i * 2 + f / 12) * 40 * k} cy={880 - k * 600} r={4 * (1 - k) + 1} fill="#ffd24a" opacity={1 - k} />; })}
      <Cue f={f} at={8} name="flute" vol={0.08} />
      <Light f={f} id="fc" dark={0.3} tint="#000" pools={[{x: 960, y: 900, r: 420, c: '#ff9a40', k: 0.9, flick: 0.07}]} />
    </IFrame>
  );
};

/* 41 ▸ «the world slowly changed again» — крупно: с сосульки капает, капля пробивает снег, из него лезет росток */
export const MeltDrip: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const sprout = ease01(f, 24, 60);
  return (
    <IFrame f={f} bg="#cfe4f0">
      <Sky id="mdSky" top="#a8d0ea" bot="#f6f2dc" />
      <path d="M -200 -200 L 2200 -200 L 2200 140 C 1500 170 600 150 -200 170 Z" fill="#e8f4fa" stroke={INK} strokeWidth={SW} />
      {[700, 900, 1060, 1260].map((x, i) => <path key={i} d={`M ${x - 40} 150 L ${x} ${380 + i * 30} L ${x + 40} 150 Z`} fill="#dff2fb" stroke={INK} strokeWidth={6} strokeLinejoin="round" />)}
      {[0, 24, 48].map((d, i) => { const k = ((f - d) % 30) / 30; return f >= d ? <ellipse key={i} cx={900} cy={410 + k * 420} rx={12} ry={18} fill="#bfe6ff" stroke={INK} strokeWidth={4} opacity={k < 0.95 ? 1 : 0} /> : null; })}
      <path d="M -200 860 C 500 840 1300 870 2200 850 L 2200 1300 L -200 1300 Z" fill="#f4f8fa" stroke={INK} strokeWidth={SW} />
      <ellipse cx={900} cy={866} rx={120} ry={22} fill="#7a5a3a" opacity={sprout} />
      <g transform={`translate(900 860) scale(${sprout})`}>
        <path d="M 0 0 C 0 -60 10 -120 0 -180" stroke="#4a8a3a" strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M 0 -120 C -60 -150 -90 -110 -100 -80 C -50 -80 -20 -100 0 -120 Z" fill="#7cc05a" stroke={INK} strokeWidth={5} />
        <path d="M 0 -170 C 60 -200 90 -160 100 -130 C 50 -130 20 -150 0 -170 Z" fill="#7cc05a" stroke={INK} strokeWidth={5} />
      </g>
      <Cue f={f} at={24} name="twinkle" vol={0.08} />
      <Light f={f} id="md" dark={0.05} tint="#000" pools={[{x: 1500, y: 100, r: 1100, c: '#fff1c4', k: 0.5}]} />
    </IFrame>
  );
};

const MODERN_MOM = {...CAST.mother, coat: '#4a7aa8', coatSh: '#355a80', trim: '#4a7aa8', beads: undefined};
const MODERN_KID = {...CAST.girl, coat: '#e0a040', coatSh: '#b07a28', trim: '#e0a040', beads: undefined};
/* 42 ▸ «descends from those Ice Age survivors» — экран пополам: мать с ребёнком у костра тогда | у лампы сейчас */
export const SplitMothers: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#000">
      <defs><clipPath id="smL"><rect x={-200} y={-200} width={1160} height={1500} /></clipPath><clipPath id="smR"><rect x={960} y={-200} width={1300} height={1500} /></clipPath></defs>
      <g clipPath="url(#smL)">
        <rect x={-200} y={-200} width={1200} height={1500} fill="#2a1a12" />
        <path d="M -200 860 L 960 860 L 960 1300 L -200 1300 Z" fill="#4a3020" />
        <g transform="translate(240 960) scale(0.4)"><Campfire f={f} /></g>
        <g transform="translate(520 980) scale(0.42)"><Person id="smm" f={f} look={CAST.mother} act="hug" facing={-1} /></g>
        <g transform="translate(700 990) scale(0.3)"><Person id="smk" f={f} look={CAST.girl} act="sit" facing={-1} /></g>
        <Light f={f} id="sml" dark={0.5} tint="#050200" pools={[{x: 260, y: 880, r: 700, c: '#ff9a40', k: 0.8, flick: 0.06}]} />
      </g>
      <g clipPath="url(#smR)">
        <rect x={960} y={-200} width={1300} height={1500} fill="#3a4258" />
        <rect x={1500} y={180} width={300} height={360} fill="#1a2440" stroke={INK} strokeWidth={SW} />
        <path d="M 960 860 L 2200 860 L 2200 1300 L 960 1300 Z" fill="#6a5a4a" />
        <g transform="translate(1740 860)"><path d="M -20 0 L -20 -260 M -20 -260 L -100 -320" stroke={INK} strokeWidth={14} fill="none" /><path d="M -150 -340 L -40 -300 L -90 -250 Z" fill="#f2d36a" stroke={INK} strokeWidth={6} /></g>
        <g transform="translate(1300 980) scale(0.42)"><Person id="smm2" f={f} look={MODERN_MOM} act="hug" /></g>
        <g transform="translate(1480 990) scale(0.3)"><Person id="smk2" f={f} look={MODERN_KID} act="sit" facing={-1} /></g>
        <Light f={f} id="smr" dark={0.4} tint="#02030a" pools={[{x: 1650, y: 600, r: 700, c: '#ffe0a0', k: 0.7}]} />
      </g>
      <path d="M 960 -200 L 960 1300" stroke={INK} strokeWidth={10} />
    </IFrame>
  );
};

/* 43 ▸ «came through the cold with them» — группа со спины уходит из снегов к зелёной долине на рассвете */
export const SunriseWalk: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#ffd4a0">
      <Sky id="swSky" top="#f6a070" bot="#fff0c8" />
      <circle cx={960} cy={560} r={140} fill="#fff6d6" />
      <path d="M -200 600 C 400 580 1300 610 2200 590 L 2200 1300 L -200 1300 Z" fill="#8ac06a" stroke={INK} strokeWidth={SW} />
      <path d="M -200 1300 L -200 820 C 400 780 1200 800 2200 760 L 2200 1300 Z" fill="#f4f6f2" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${700 + i * 130} ${960 - ease01(f, 0, len) * 40 + (i % 2) * 20}) scale(${0.46 - ease01(f, 0, len) * 0.06})`}><Sil id={`sw${i}`} color="#2a1a20" rim="#ffe0a0"><BackFig f={f} look={[CAST.elder, CAST.mother, CAST.boy, CAST.hunter, CAST.girl][i]} walk ph={i} /></Sil></g>)}
      <Rays f={f} x={960} y={560} ang={180} spread={300} len={1500} n={12} c="#fff1c4" k={0.1} />
    </IFrame>
  );
};
