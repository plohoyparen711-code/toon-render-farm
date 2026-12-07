// Врезки (отзыв 5, референс Paper Billions): короткие кадры 2–3 с с другой точкой съёмки — сверху, со спины,
// вглубь, силуэты против света, предметный план. Камера неподвижна, движение — внутри кадра. Части 1–4.
import React from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {INK, SW, Hepu} from '../HepuTest';
import {ToonFrame} from '../MammothProbe';
import {Cue, ease01} from '../kit';
import {Person, CAST, walkX} from './people';
import {Campfire, StoneLamp} from './bits';
import {Reindeer} from './places';
import {Light, Rays, Sil, Glow} from './light';
import {BackFig, TopPerson, EdgeArm, Sky, Snowfall} from './compose';

type P = {len: number};
const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const IFrame: React.FC<{f: number; bg: string; vig?: string; over?: React.ReactNode; children: React.ReactNode}> = ({f, bg, vig = '#000', over, children}) => (
  <ToonFrame f={f} bg={bg} vig={vig} cam={{z: 1, cx: 960, cy: 540}} over={over}>{children}</ToonFrame>
);

// мех-шкура на полу (сверху)
const HideTop: React.FC<{x: number; y: number; rx: number; ry: number; c?: string; rot?: number}> = ({x, y, rx, ry, c = '#a87a48', rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d={`M ${-rx} 0 C ${-rx} ${-ry * 0.9} ${-rx * 0.4} ${-ry * 1.1} 0 ${-ry} C ${rx * 0.5} ${-ry * 1.15} ${rx} ${-ry * 0.8} ${rx} 0 C ${rx * 1.05} ${ry * 0.8} ${rx * 0.4} ${ry * 1.1} 0 ${ry} C ${-rx * 0.5} ${ry * 1.1} ${-rx * 1.05} ${ry * 0.7} ${-rx} 0 Z`} fill={c} stroke={INK} strokeWidth={SW} />
    {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a) * rx * 0.6} ${Math.sin(a) * ry * 0.6} l ${Math.cos(a) * 30} ${Math.sin(a) * 24}`} stroke="#000" strokeOpacity={0.18} strokeWidth={6} strokeLinecap="round" />; })}
  </g>
);

/* 1 ▸ «Imagine waking up…» — сверху: Хепу под шкурами в тёмной хижине открывает глаза, рядом тлеет очаг */
export const WakeTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const open = ease01(f, 30, 38), blink = f > 70 && f < 75 ? 0 : 1;
  const lid = open * blink;
  return (
    <IFrame f={f} bg="#2a1a12">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2618" />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${random(`wx${i}`) * 2000} ${random(`wy${i}`) * 1100} l ${30 + random(`wl${i}`) * 40} 6`} stroke="#000" strokeOpacity={0.2} strokeWidth={6} strokeLinecap="round" />)}
      {/* очаг: кольцо камней, угли */}
      <g transform="translate(1520 760)">
        {Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 150} cy={Math.sin(a) * 120} rx={46} ry={36} fill="#8a8478" stroke={INK} strokeWidth={6} />; })}
        <ellipse cx={0} cy={0} rx={110} ry={86} fill="#2a1408" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 60} cy={Math.sin(i * 2.4) * 44} r={16 + (i % 3) * 6} fill={['#ff7a2a', '#ffb347', '#e0431b'][i % 3]} opacity={0.7 + 0.3 * Math.sin(f / 5 + i)} />)}
      </g>
      {/* шкура-постель и груда мехов */}
      <HideTop x={760} y={560} rx={560} ry={330} c="#9a6c3e" rot={-8} />
      <g transform="translate(760 560) rotate(-8)">
        <path d={`M -360 -60 C -300 -230 120 -250 380 -150 C 470 -40 430 ${170 + Math.sin(f / 20) * 6} 200 ${210 + Math.sin(f / 20) * 6} C -60 250 -340 200 -380 60 Z`} fill="#c9a06a" stroke={INK} strokeWidth={SW} />
        {[-220, -60, 100, 260].map((x, i) => <path key={i} d={`M ${x} -170 C ${x + 30} -40 ${x - 10} 80 ${x + 20} 200`} fill="none" stroke="#8a6238" strokeWidth={14} strokeLinecap="round" opacity={0.6} />)}
        {/* голова Хепу на подушке: лицом вверх */}
        <g transform="translate(-470 -10) rotate(90)">
          <circle r={150} fill="#8a6238" stroke={INK} strokeWidth={SW} />
          {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 140} cy={Math.sin(a) * 140} r={24} fill="#f1e4c8" stroke={INK} strokeWidth={5} />; })}
          <circle r={104} fill="#c97a45" stroke={INK} strokeWidth={SW} />
          <ellipse cx={0} cy={36} rx={22} ry={14} fill="#a65e30" />
          <path d="M -30 66 Q 0 76 30 66" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          {[-42, 42].map((x) => <g key={x}>
            <ellipse cx={x} cy={-18} rx={24} ry={24 * Math.max(0.12, lid)} fill="#fff" stroke={INK} strokeWidth={5} />
            {lid > 0.3 && <circle cx={x + 4} cy={-18} r={9} fill={INK} />}
            <path d={`M ${x - 26} ${-48} Q ${x} ${-60 - lid * 6} ${x + 26} ${-48}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          </g>)}
        </g>
      </g>
      <Cue f={f} at={30} name="rustle" vol={0.12} />
      <Light f={f} id="wk" dark={0.62} tint="#0a0610" pools={[{x: 1520, y: 760, r: 760, c: '#ff8a3a', k: 0.9, flick: 0.06}, {x: 420, y: 560, r: 420, c: '#ffb45a', k: 0.3}]} />
    </IFrame>
  );
};

/* 2 ▸ «Outside…» — изнутри хижины: тёмный проём, снаружи метель; Хепу со спины на пороге */
export const DoorOut: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#1a120c">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2c1e14" />
      {/* снаружи в проёме */}
      <defs><clipPath id="doClip"><path d="M 620 1080 L 620 420 C 620 180 1300 180 1300 420 L 1300 1080 Z" /></clipPath></defs>
      <g clipPath="url(#doClip)">
        <Sky id="doSky" top="#9fb8d6" bot="#e8f0fa" />
        <path d="M 500 780 C 800 740 1100 790 1400 760 L 1400 1100 L 500 1100 Z" fill="#f4f8fc" />
        {Array.from({length: 26}, (_, i) => { const ph = ((f * (14 + (i % 5) * 3) + i * 120) % 1100) - 100; return <path key={i} d={`M ${ph + 500} ${300 + (i * 37) % 700} l 90 10`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />; })}
        <Snowfall f={f} n={60} wind={1} seed="door" />
      </g>
      {/* рёбра-бивни и шкуры вокруг проёма */}
      <path d="M 620 1080 L 620 420 C 620 180 1300 180 1300 420 L 1300 1080" fill="none" stroke={INK} strokeWidth={16} />
      {[-1, 1].map((s) => <path key={s} d={`M ${960 + s * 380} 1100 C ${960 + s * 400} 600 ${960 + s * 260} 160 ${960 + s * 40} 90`} fill="none" stroke="#efe2c2" strokeWidth={46} strokeLinecap="round" />)}
      {[-1, 1].map((s) => <path key={`o${s}`} d={`M ${960 + s * 380} 1100 C ${960 + s * 400} 600 ${960 + s * 260} 160 ${960 + s * 40} 90`} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="0" opacity={0.6} />)}
      <path d="M -200 980 L 2200 980 L 2200 1300 L -200 1300 Z" fill="#4a3424" />
      {/* снег задувает на пол */}
      <path d="M 640 1000 C 760 960 1160 960 1290 1000 C 1200 1040 760 1040 640 1000 Z" fill="#f4f8fc" opacity={0.9} />
      <g transform={`translate(960 1010) scale(0.62)`}><Sil id="doH" color="#1a1210"><BackFig f={f} look="hepu" arms="hug" /></Sil></g>
      <Rays f={f} x={960} y={420} ang={90} spread={60} len={800} n={5} c="#dfeeff" k={0.12} />
      <Cue f={f} at={4} name="gust" vol={0.12} />
      <Light f={f} id="do" dark={0.55} tint="#08060c" pools={[{x: 960, y: 640, r: 700, c: '#cfe4ff', k: 0.5}]} />
    </IFrame>
  );
};

/* 3 ▸ «…the wind never stops» — Хепу со спины против метели */
export const BackBlizzard: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#8aa2c0">
      <Sky id="bbSky" top="#5e7598" bot="#c9d6e6" />
      <circle cx={1300} cy={380} r={70} fill="#f4f0e0" opacity={0.5} />
      <path d="M -200 760 C 300 720 900 770 1400 740 C 1800 720 2100 740 2200 735 L 2200 1300 L -200 1300 Z" fill="#e8eef6" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-100 + i * 280} ${820 + (i % 3) * 70} q 70 -20 140 0`} fill="none" stroke="#a9b8cc" strokeWidth={6} strokeLinecap="round" />)}
      {Array.from({length: 14}, (_, i) => { const ph = ((f * (22 + (i % 4) * 5) + i * 260) % 2600) - 400; return <path key={i} d={`M ${2000 - ph} ${150 + i * 60} l -220 14`} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.75} />; })}
      <g transform={`translate(760 1060) scale(0.95) rotate(${Math.sin(f / 9) * 1.2})`}><BackFig f={f} look="hepu" arms="hug" /></g>
      <Snowfall f={-f} n={70} wind={1.2} seed="bb" big />
      <Cue f={f} at={3} name="gust" vol={0.14} />
    </IFrame>
  );
};

/* 4 ▸ «Let's find out» — снизу: огромная стена ледника, крошечный Хепу идёт к ней */
export const GlacierLow: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const x = walkX(820, f, 0.16, 1, 0);
  return (
    <IFrame f={f} bg="#f6c79a">
      <Sky id="glSky" top="#f2a86e" bot="#ffe2b6" />
      <path d="M -200 980 L -200 120 C 200 60 500 140 800 80 C 1100 30 1500 110 2200 60 L 2200 980 Z" fill="#cfe7f4" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M ${-100 + i * 220} ${100 + (i % 3) * 20} L ${-80 + i * 220 + (i % 2) * 30} 960`} stroke="#8fbfda" strokeWidth={10} opacity={0.8} />)}
      {Array.from({length: 4}, (_, i) => <path key={`b${i}`} d={`M -200 ${300 + i * 160} C 400 ${280 + i * 160} 1200 ${330 + i * 160} 2200 ${300 + i * 160}`} fill="none" stroke="#a9d2e8" strokeWidth={8} />)}
      <path d="M -200 120 C 200 60 500 140 800 80 C 1100 30 1500 110 2200 60" fill="none" stroke="#fff6e0" strokeWidth={14} />
      <path d="M -200 960 C 400 930 1300 980 2200 950 L 2200 1300 L -200 1300 Z" fill="#f3f7fb" stroke={INK} strokeWidth={SW} />
      <g transform={`translate(${x} 1010) scale(0.16)`}><Sil id="glH" color="#2a1a20"><Person id="glh" f={f} look={CAST.hunter} act="walk" /></Sil></g>
      <Rays f={f} x={1700} y={-80} ang={120} spread={30} len={1500} n={5} c="#fff1c4" k={0.14} />
      <Cue f={f} at={8} name="ice_chime" vol={0.1} />
    </IFrame>
  );
};

/* 5 ▸ «winters were long, dark…» — ночь: шатёр по крышу в снегу, тёплый свет из щели */
export const DarkTent: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#0c1428">
      <Sky id="dtSky" top="#060a18" bot="#1c2a48" />
      <path d="M -200 820 C 400 780 1200 830 2200 800 L 2200 1300 L -200 1300 Z" fill="#9fb2d0" stroke={INK} strokeWidth={SW} />
      <g transform="translate(960 830)">
        <path d="M -330 0 L 0 -420 L 330 0 Z" fill="#6a4a2e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {[-40, 0, 40].map((x) => <path key={x} d={`M ${x * 0.3} -420 L ${x * 0.3 + x} -480`} stroke="#4a3020" strokeWidth={14} strokeLinecap="round" />)}
        <path d="M -60 0 L 0 -150 L 60 0 Z" fill="#ffc46a" stroke={INK} strokeWidth={6} />
        <path d="M -420 0 C -300 -90 -200 -80 -120 -120 C -60 -60 60 -60 120 -120 C 220 -80 320 -100 420 0 Z" fill="#dfe8f6" stroke={INK} strokeWidth={6} />
      </g>
      <path d="M 900 830 C 940 900 980 1000 1000 1100 L 1100 1100 C 1060 1000 1000 900 1020 830 Z" fill="#ffc46a" opacity={0.25} />
      <Snowfall f={f} n={80} wind={0.5} seed="dt" />
      <Cue f={f} at={6} name="gust" vol={0.08} />
      <Light f={f} id="dt" dark={0.5} tint="#02040c" pools={[{x: 960, y: 780, r: 520, c: '#ffae4a', k: 0.8, flick: 0.05}]} />
    </IFrame>
  );
};

/* 6 ▸ «the wind blew across endless grassland» — охотник со спины на холме, бескрайняя степь, вдали бизоны */
export const SteppeBack: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#e9c98a">
      <Sky id="sbSky" top="#8fb4d6" bot="#f6e2b0" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${-300 + ((f * (0.6 + i * 0.2)) % 400)} ${160 + i * 90} c 120 -40 260 -40 380 0 c -120 10 -260 10 -380 0 Z`} fill="#ffffff" opacity={0.7} transform={`translate(${i * 700} 0)`} />)}
      <path d="M -200 620 C 400 600 1200 630 2200 610 L 2200 1300 L -200 1300 Z" fill="#d8b46a" />
      {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${1100 + i * 90 + (i % 2) * 30} ${612 + (i % 3) * 6}) scale(0.18)`}><Sil id={`sbb${i}`} color="#4a3220"><ellipse cx={0} cy={-120} rx={200} ry={110} fill="#000" /><circle cx={170} cy={-150} r={70} fill="#000" />{[-120, -40, 60, 140].map((x) => <rect key={x} x={x} y={-30} width={26} height={110} fill="#000" />)}</Sil></g>)}
      {Array.from({length: 22}, (_, r) => {
        const y = 650 + r * 22, w = Math.sin(f / 10 + r * 0.7) * 30;
        return <path key={r} d={`M -200 ${y} ${Array.from({length: 12}, (_, i) => `q 90 ${-10 - (r % 3) * 4 + (i % 2 ? w * 0.3 : -w * 0.3)} 200 0`).join(' ')}`} fill="none" stroke={r % 2 ? '#c09a52' : '#e6c67e'} strokeWidth={4 + r * 0.4} strokeLinecap="round" />;
      })}
      <path d="M -200 1300 L -200 880 C 200 820 600 850 900 900 L 900 1300 Z" fill="#b89048" stroke={INK} strokeWidth={SW} />
      <g transform="translate(420 960) scale(0.62)"><BackFig f={f} look={CAST.hunter} /></g>
      {Array.from({length: 18}, (_, i) => <path key={`gr${i}`} d={`M ${-80 + i * 55} 1000 q ${10 + Math.sin(f / 8 + i) * 14} -70 ${30 + Math.sin(f / 8 + i) * 20} -110`} fill="none" stroke="#8a6a2e" strokeWidth={6} strokeLinecap="round" />)}
      <Cue f={f} at={4} name="rustle" vol={0.1} />
    </IFrame>
  );
};

/* 7 ▸ «everything had to be invented» — сверху: на шкуре разложены первые инструменты, рука берёт иглу */
export const ToolsTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const reach = ease01(f, 18, 40), lift = ease01(f, 46, 62);
  const nx = 1060, ny = 520;
  const hand: [number, number] = [1500 - (1500 - nx) * reach, 1200 - (1200 - ny) * reach - lift * 60];
  return (
    <IFrame f={f} bg="#3a2a1c">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#4a3424" />
      <HideTop x={960} y={540} rx={760} ry={420} c="#b78850" />
      {/* кремнёвое лезвие */}
      <path d="M 480 380 L 700 330 L 660 420 Z" fill="#7e8a96" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 520 380 L 680 345" stroke="#c4ccd4" strokeWidth={6} />
      {/* скребок */}
      <path d="M 520 660 C 560 600 700 600 720 660 C 700 720 560 720 520 660 Z" fill="#9aa4ac" stroke={INK} strokeWidth={6} />
      {/* шило */}
      <path d="M 1300 360 L 1560 300" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M 1300 360 L 1560 300" stroke="#efe2c2" strokeWidth={12} strokeLinecap="round" />
      {/* моток жил */}
      <g transform="translate(1320 680)">{[0, 1, 2, 3].map((i) => <ellipse key={i} rx={110 - i * 18} ry={60 - i * 10} fill="none" stroke="#e8d2a4" strokeWidth={10} />)}<ellipse rx={118} ry={68} fill="none" stroke={INK} strokeWidth={5} /></g>
      {/* игла: лежит, потом в руке */}
      {reach < 1 && <g transform={`translate(${nx} ${ny}) rotate(-20)`}><path d="M -120 0 L 120 0" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d="M -120 0 L 120 0" stroke="#f4ecd8" strokeWidth={8} strokeLinecap="round" /><ellipse cx={-96} cy={0} rx={10} ry={4} fill={INK} /></g>}
      <EdgeArm from={[1700, 1400]} to={hand} look="hepu" w={120}>
        {reach >= 1 && <g data-qa-held="needle" transform="rotate(-40) translate(0 -50)"><path d="M -120 0 L 120 0" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d="M -120 0 L 120 0" stroke="#f4ecd8" strokeWidth={8} strokeLinecap="round" /></g>}
      </EdgeArm>
      <Cue f={f} at={40} name="bone" vol={0.14} />
      <Light f={f} id="tt" dark={0.35} tint="#0a0608" pools={[{x: 900, y: 480, r: 900, c: '#ffc070', k: 0.5, flick: 0.03}]} />
    </IFrame>
  );
};

/* 8 ▸ «not just a fur thrown over your shoulders» — Хепу в египетском наряде, шкура на плечах сползает */
export const FurSlip: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const slip = ease01(f, 20, 44);
  return (
    <IFrame f={f} bg="#a9bcd4">
      <Sky id="fsSky" top="#7f97b8" bot="#dfe8f2" />
      <path d="M -200 900 C 500 870 1300 910 2200 880 L 2200 1300 L -200 1300 Z" fill="#eef3f8" stroke={INK} strokeWidth={SW} />
      <g transform="translate(960 1180) scale(0.78)">
        <Hepu f={f} fps={fps} shockAt={99999} outfit="egypt" act="shiver" legs seed={51} />
        <g transform={`translate(${slip * 260} ${-700 + slip * 520}) rotate(${slip * 70})`}>
          <path d="M -300 -40 C -260 -150 260 -150 300 -40 C 280 80 180 140 0 130 C -180 140 -280 80 -300 -40 Z" fill="#9a6c3e" stroke={INK} strokeWidth={SW} />
          {[-200, -80, 40, 160].map((x) => <path key={x} d={`M ${x} -90 l 20 160`} stroke="#6e4a26" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}
        </g>
      </g>
      {Array.from({length: 10}, (_, i) => { const ph = ((f * (20 + i * 3) + i * 300) % 2400) - 300; return <path key={i} d={`M ${2000 - ph} ${120 + i * 80} l -160 10`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />; })}
      <Cue f={f} at={22} name="rustle" vol={0.14} />
    </IFrame>
  );
};

/* 9 ▸ «they sewed fitted clothes» — сверху: две детали шкуры, рука ведёт иглу, стежки ложатся по шву */
export const SewTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const k = cl01(f / Math.max(1, len - 6));
  const seamX = (t: number) => 560 + t * 800;
  const nx = seamX(k), ny = 540 + Math.sin(f / 3) * 14;
  return (
    <IFrame f={f} bg="#3a2a1c">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#56402c" />
      <path d="M 420 300 C 700 260 1200 280 1500 300 L 1500 540 L 420 540 Z" fill="#c0904e" stroke={INK} strokeWidth={SW} />
      <path d="M 420 540 L 1500 540 L 1520 800 C 1200 830 700 820 400 790 Z" fill="#a8783e" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 22}, (_, i) => { const t = i / 21; return t <= k ? <path key={i} d={`M ${seamX(t) - 14} 520 L ${seamX(t) + 14} 560`} stroke="#f4e6c4" strokeWidth={9} strokeLinecap="round" /> : null; })}
      <path d={`M ${nx} ${ny} C ${nx - 120} ${ny + 80} ${nx - 260} ${ny + 60} ${seamX(Math.max(0, k - 0.05))} 545`} fill="none" stroke="#f4e6c4" strokeWidth={5} />
      <EdgeArm from={[300, 1300]} to={[700, 720]} look={CAST.mother} w={120} />
      <EdgeArm from={[nx + 500, 1300]} to={[nx + 40, ny + 40]} look={CAST.mother} w={120}>
        <g data-qa-held="needle" transform="rotate(-50)"><path d="M -110 -10 L 60 -10" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M -110 -10 L 60 -10" stroke="#f4ecd8" strokeWidth={7} strokeLinecap="round" /></g>
      </EdgeArm>
      <Cue f={f} at={6} name="rustle" vol={0.1} />
      <Light f={f} id="sw" dark={0.3} tint="#0a0608" pools={[{x: 960, y: 540, r: 900, c: '#ffcf80', k: 0.45}]} />
    </IFrame>
  );
};

/* 10 ▸ «they chose their furs carefully» — охотник со спины в засаде за кустом, вдали пасутся олени */
export const HunterReindeer: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#cfe0ee">
      <Sky id="hrSky" top="#a8c6e2" bot="#f2e6d0" />
      <path d="M -200 600 C 300 560 900 620 1500 580 C 1800 570 2100 590 2200 585 L 2200 1300 L -200 1300 Z" fill="#eef2f6" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${1000 + i * 230} ${640 + (i % 2) * 20}) scale(${0.32 - (i % 2) * 0.04})`}><Reindeer f={f + i * 9} id={`hrd${i}`} /></g>)}
      {/* куст на переднем плане */}
      <g transform="translate(520 1000)">{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-300 + i * 70} 100 C ${-320 + i * 70} -40 ${-260 + i * 70} -180 ${-230 + i * 70 + Math.sin(f / 12 + i) * 8} -260`} fill="none" stroke="#6a4a26" strokeWidth={14} strokeLinecap="round" />)}</g>
      <g transform="translate(560 1160) scale(1.05)"><BackFig f={f} look={CAST.youth} arms="carry" /></g>
      <path d="M -200 1100 C 300 1060 900 1080 1400 1100 L 1400 1300 L -200 1300 Z" fill="#f4f7fa" stroke={INK} strokeWidth={SW} />
      <Cue f={f} at={10} name="crunch" vol={0.1} />
    </IFrame>
  );
};

const LAB_LOOK = {...CAST.healer, coat: '#e6ecf0', coatSh: '#c4ccd4', trim: '#e6ecf0', hair: '#4a2e1e', hairStyle: 'bun' as const};
/* 11 ▸ «Scientists figured out…» — тёмная лаборатория: учёный со спины у микроскопа, на мониторе вошь и ДНК */
export const LabNight: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const scr = ease01(f, 14, 26);
  return (
    <IFrame f={f} bg="#0e1420">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#18202e" />
      <rect x={140} y={120} width={520} height={360} fill="#22304a" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 18}, (_, i) => <circle key={i} cx={180 + random(`lbx${i}`) * 440} cy={150 + random(`lby${i}`) * 300} r={2 + random(`lbr${i}`) * 3} fill="#fff6d6" opacity={0.6} />)}
      <path d="M -200 760 L 2200 760 L 2200 1300 L -200 1300 Z" fill="#2c3444" stroke={INK} strokeWidth={SW} />
      {/* монитор */}
      <g transform="translate(1260 420)">
        <rect x={-300} y={-200} width={600} height={380} rx={18} fill="#0a0f18" stroke={INK} strokeWidth={SW} />
        <rect x={-270} y={-172} width={540} height={324} rx={8} fill="#123a3a" opacity={0.4 + 0.6 * scr} />
        {scr > 0 && <g opacity={scr}>
          <ellipse cx={-90} cy={-10} rx={70} ry={90} fill="#e8d6a8" stroke={INK} strokeWidth={5} />
          {[-1, 1].map((s) => [0, 1, 2].map((i) => <path key={`${s}${i}`} d={`M ${-90 + s * 60} ${-40 + i * 40} l ${s * 50} ${-10 + i * 10}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />))}
          {Array.from({length: 12}, (_, i) => <g key={i}><circle cx={110 + Math.sin(i * 0.7 + f / 8) * 50} cy={-140 + i * 24} r={7} fill="#6ef0c0" /><circle cx={110 - Math.sin(i * 0.7 + f / 8) * 50} cy={-140 + i * 24} r={7} fill="#f08ac0" /></g>)}
        </g>}
        <rect x={-30} y={180} width={60} height={160} fill="#0a0f18" stroke={INK} strokeWidth={6} />
      </g>
      {/* микроскоп */}
      <g transform="translate(560 760)"><path d="M -90 0 L 90 0 L 70 -30 L -70 -30 Z" fill="#3a4250" stroke={INK} strokeWidth={6} /><path d="M -20 -30 L -20 -220 L 60 -300" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -20 -30 L -20 -220 L 60 -300" fill="none" stroke="#5a6474" strokeWidth={20} strokeLinecap="round" /></g>
      <g transform="translate(880 1240) scale(0.92)"><BackFig f={f} look={LAB_LOOK} arms="carry" /></g>
      {/* настольная лампа */}
      <g transform="translate(260 760)"><path d="M 0 0 L 30 -200 L 160 -260" fill="none" stroke={INK} strokeWidth={14} /><path d="M 120 -300 L 230 -240 L 170 -200 Z" fill="#3a4250" stroke={INK} strokeWidth={6} /></g>
      <Cue f={f} at={14} name="pop_a" vol={0.1} />
      <Light f={f} id="lb" dark={0.55} tint="#02040a" pools={[{x: 1260, y: 420, r: 560, c: '#6ef0d0', k: 0.6}, {x: 420, y: 700, r: 420, c: '#ffd890', k: 0.7}]} />
    </IFrame>
  );
};

/* 12 ▸ «Good clothing…» — двое в парках идут сквозь метель на закате */
export const PairBlizzard: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#d79a7a">
      <Sky id="pbSky" top="#6a5a8a" bot="#f0b48a" />
      <circle cx={1500} cy={560} r={110} fill="#ffd9a0" opacity={0.6} />
      <path d="M -200 820 C 400 790 1300 840 2200 800 L 2200 1300 L -200 1300 Z" fill="#e6dcea" stroke={INK} strokeWidth={SW} />
      {[0, 1].map((i) => <g key={i} transform={`translate(${walkX(300 + i * 260, f, 0.42, 1, 0)} ${980 + i * 20}) scale(0.42)`}><Person id={`pb${i}`} f={f} look={i ? CAST.mother : CAST.hunter} act="walk" /></g>)}
      <Snowfall f={-f} n={80} wind={1} seed="pb" big />
      <Cue f={f} at={8} name="crunch" vol={0.1} />
      <Light f={f} id="pb" dark={0.25} tint="#1a1030" pools={[{x: 1500, y: 560, r: 700, c: '#ffb070', k: 0.6}]} />
    </IFrame>
  );
};

/* 13 ▸ «archaeologists found a huge circle» — сверху: раскоп с сеткой, из земли проступают кости, кисть сметает грунт */
export const DigTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 4) * 60;
  return (
    <IFrame f={f} bg="#6a4a30">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#8a6440" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={random(`dgx${i}`) * 1920} cy={random(`dgy${i}`) * 1080} r={4 + random(`dgr${i}`) * 8} fill="#6a4a30" />)}
      {/* кольцо из костей */}
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <g key={i} transform={`translate(${960 + Math.cos(a) * 380} ${540 + Math.sin(a) * 300}) rotate(${(a * 180) / Math.PI + 90})`}>
        {i % 3 === 0 ? <g><ellipse rx={80} ry={64} fill="#efe2c2" stroke={INK} strokeWidth={6} /><circle cx={-26} cy={-10} r={14} fill="#5a4630" /><circle cx={26} cy={-10} r={14} fill="#5a4630" /></g>
          : <g><path d="M -90 0 L 90 0" stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d="M -90 0 L 90 0" stroke="#efe2c2" strokeWidth={22} strokeLinecap="round" /></g>}
      </g>; })}
      {/* сетка раскопа */}
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M ${360 + i * 300} 0 L ${360 + i * 300} 1080`} stroke="#f4ecd8" strokeWidth={4} opacity={0.8} /><path d={`M 0 ${120 + i * 210} L 1920 ${120 + i * 210}`} stroke="#f4ecd8" strokeWidth={4} opacity={0.8} /></g>)}
      {[[360, 120], [1560, 120], [360, 960], [1560, 960]].map(([x, y], i) => <rect key={i} x={x - 10} y={y - 10} width={20} height={20} fill="#d9472b" stroke={INK} strokeWidth={4} />)}
      <EdgeArm from={[1900, 1250]} to={[1300 + sw, 760]} look={LAB_LOOK} w={110}>
        <g transform="rotate(-90)"><rect x={-14} y={-120} width={28} height={120} fill="#8a5a2c" stroke={INK} strokeWidth={5} /><path d="M -30 -120 L 30 -120 L 24 -170 L -24 -170 Z" fill="#d8c8a0" stroke={INK} strokeWidth={5} /></g>
      </EdgeArm>
      {Array.from({length: 6}, (_, i) => { const k = ((f + i * 7) % 20) / 20; return <circle key={i} cx={1300 + sw - 80 - k * 80} cy={700 - k * 40 + i * 10} r={5 * (1 - k) + 2} fill="#6a4a30" opacity={1 - k} />; })}
      <Cue f={f} at={6} name="rustle" vol={0.1} />
    </IFrame>
  );
};

const SkullShape: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 60 C -170 -80 -90 -170 0 -170 C 90 -170 170 -80 150 60 C 100 110 -100 110 -150 60 Z" fill="#efe2c2" stroke={INK} strokeWidth={SW} />
    <circle cx={-60} cy={-30} r={26} fill="#4a3a2a" /><circle cx={60} cy={-30} r={26} fill="#4a3a2a" />
    <ellipse cx={0} cy={40} rx={40} ry={30} fill="#4a3a2a" />
  </g>
);
/* 14 ▸ «Skulls, jaws, and tusks stacked into walls» — снизу вверх: стена из черепов, над ней арки бивней */
export const BoneWallLow: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#3a3050">
      <Sky id="bwSky" top="#2a2650" bot="#c88a7a" />
      {[-1, 1].map((s) => <g key={s}><path d={`M ${960 + s * 700} 1100 C ${960 + s * 650} 500 ${960 + s * 300} 120 ${960 + s * 20} 60`} fill="none" stroke={INK} strokeWidth={96} strokeLinecap="round" /><path d={`M ${960 + s * 700} 1100 C ${960 + s * 650} 500 ${960 + s * 300} 120 ${960 + s * 20} 60`} fill="none" stroke="#f4ead2" strokeWidth={76} strokeLinecap="round" /></g>)}
      {Array.from({length: 4}, (_, r) => Array.from({length: 7 - r}, (_, i) => (
        <g key={`${r}${i}`} transform={`translate(${960 + (i - (6 - r) / 2) * 290} ${1080 - r * 210}) rotate(${(i % 2 ? 6 : -5)})`}><SkullShape s={0.95 - r * 0.08} /></g>
      )))}
      <Snowfall f={f} n={40} wind={0.2} seed="bw" />
      <Cue f={f} at={6} name="bone" vol={0.14} />
      <Light f={f} id="bw" dark={0.2} tint="#100818" pools={[{x: 960, y: 200, r: 900, c: '#ffb090', k: 0.35}]} />
    </IFrame>
  );
};

/* 15 ▸ «covered them with hides» — внутри костяной хижины вглубь: рёбра-бивни, шкуры, светлый вход, очаг */
export const HutInside: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#2a1a10">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#5a3a22" />
      {/* перспектива: своды сходятся к двери */}
      {[0, 1, 2, 3].map((i) => { const k = 1 - i * 0.22, w = 900 * k, h = 820 * k; return <path key={i} d={`M ${960 - w} 1100 C ${960 - w} ${560 - h * 0.5} ${960 - w * 0.3} ${540 - h * 0.6} 960 ${540 - h * 0.6} C ${960 + w * 0.3} ${540 - h * 0.6} ${960 + w} ${560 - h * 0.5} ${960 + w} 1100`} fill={i % 2 ? '#7a5032' : '#6a4428'} stroke={INK} strokeWidth={SW} />; })}
      {[0, 1, 2, 3].map((i) => { const k = 1 - i * 0.22, w = 900 * k, h = 820 * k; return <path key={`t${i}`} d={`M ${960 - w} 1100 C ${960 - w} ${560 - h * 0.5} ${960 - w * 0.3} ${540 - h * 0.6} 960 ${540 - h * 0.6} C ${960 + w * 0.3} ${540 - h * 0.6} ${960 + w} ${560 - h * 0.5} ${960 + w} 1100`} fill="none" stroke="#efe2c2" strokeWidth={30 * k} />; })}
      <path d="M 880 820 L 880 680 C 880 620 1040 620 1040 680 L 1040 820 Z" fill="#dfeeff" stroke={INK} strokeWidth={6} />
      <path d="M -200 820 L 2200 820 L 2200 1300 L -200 1300 Z" fill="#4a3020" />
      <path d="M 880 820 L 1040 820 L 1300 1100 L 620 1100 Z" fill="#dfeeff" opacity={0.15} />
      <g transform="translate(560 960) scale(0.5)"><Campfire f={f} /></g>
      <g transform="translate(1340 1000) scale(0.4)"><Sil id="hiP" color="#1a0e08" rim="#ffb060" dx={-8}><Person id="hip" f={f} look={CAST.healer} act="sit" facing={-1} /></Sil></g>
      <Cue f={f} at={6} name="crackle" vol={0.1} />
      <Light f={f} id="hi" dark={0.55} tint="#080404" pools={[{x: 560, y: 900, r: 700, c: '#ff9a40', k: 0.8, flick: 0.06}, {x: 960, y: 720, r: 300, c: '#dfeeff', k: 0.5}]} />
    </IFrame>
  );
};

/* 15b ▸ «built round huts out of mammoth bones, covered them with hides» — постройка по шагам:
   челюсти кольцом в основание → бивни аркой → шкуры сверху. Каждая деталь опускается на место (а не возникает). */
const Jaw: React.FC = () => (
  <g><path d="M -70 0 C -70 -50 -30 -70 0 -60 C 30 -70 70 -50 70 0 C 50 -24 20 -26 0 -20 C -20 -26 -50 -24 -70 0 Z" fill="#efe2c2" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-44, -24, 24, 44].map((x) => <rect key={x} x={x - 6} y={-44} width={12} height={14} rx={3} fill="#d8c8a0" stroke={INK} strokeWidth={3} />)}</g>
);
export const HutBuild: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const ph1 = len * 0.32, ph2 = len * 0.62;            // начало бивней и шкур
  const jaws = 9, tusks = 4;
  const drop = (a: number) => { const k = cl01((f - a) / 8); return {k, y: -(1 - k) * (1 - k) * 160, o: k > 0 ? 1 : 0}; };
  return (
    <IFrame f={f} bg="#bcd0e4">
      <Sky id="hbSky2" top="#8fb0d4" bot="#f2e4cc" />
      <path d="M -200 760 C 400 740 1300 770 2200 750 L 2200 1300 L -200 1300 Z" fill="#eef2f6" stroke={INK} strokeWidth={SW} />
      {/* разметка круга на снегу */}
      <ellipse cx={960} cy={860} rx={460} ry={90} fill="none" stroke="#a8b8cc" strokeWidth={6} strokeDasharray="20 16" />
      {/* бивни аркой: растут от земли к верху */}
      {Array.from({length: tusks}, (_, i) => {
        const a = ph1 + i * (len * 0.06), k = cl01((f - a) / 14);
        if (k <= 0) return null;
        const sx = 960 + (i < 2 ? -1 : 1) * (420 - (i % 2) * 120), tx = 960 + (i < 2 ? -1 : 1) * 30;
        const d = `M ${sx} 860 C ${sx} 520 ${tx + (sx - 960) * 0.3} 380 ${tx} 360`;
        return <g key={i}><path d={d} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /><path d={d} fill="none" stroke="#f4ead2" strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /></g>;
      })}
      {/* шкуры: спускаются сверху и ложатся на каркас */}
      {[0, 1, 2].map((i) => {
        const a = ph2 + i * 6, k = cl01((f - a) / 12);
        if (k <= 0) return null;
        const yy = -(1 - k) * 260;
        const d = i === 1 ? 'M 700 860 C 700 560 820 400 960 380 C 1100 400 1220 560 1220 860 Z' : i === 0 ? 'M 520 860 C 520 620 640 470 800 420 C 760 560 740 720 760 860 Z' : 'M 1400 860 C 1400 620 1280 470 1120 420 C 1160 560 1180 720 1160 860 Z';
        return <path key={i} d={d} transform={`translate(0 ${yy})`} fill={['#9a6c3e', '#a8783e', '#8a5e34'][i]} stroke={INK} strokeWidth={SW} strokeLinejoin="round" opacity={0.96} />;
      })}
      {f >= ph2 + 24 && <path d="M 900 860 L 900 760 C 900 720 1020 720 1020 760 L 1020 860 Z" fill="#3a2a1e" stroke={INK} strokeWidth={6} />}
      {/* челюсти основанием: опускаются по одной (передний ряд поверх шкур) */}
      {Array.from({length: jaws}, (_, i) => {
        const a = 2 + i * (ph1 - 6) / jaws, {y, o} = drop(a);
        const x = 960 + (i - (jaws - 1) / 2) * 104;
        return <g key={i} transform={`translate(${x} ${870 + y})`} opacity={o}><Jaw /></g>;
      })}
      {/* человек подносит бивень */}
      <g transform={`translate(${f < ph1 ? walkX(140, f, 0.4, 1, 0, ph1 - 4) : walkX(140, ph1 - 4, 0.4, 1, 0)} 1000) scale(0.4)`}>
        <Person id="hbp" f={f} look={CAST.hunter} acts={[[0, 'walk'], [ph1 - 4, 'carry']]} hold={f < ph1 ? <g transform="rotate(-70)"><path d="M -40 0 C 60 -40 200 -40 300 40" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M -40 0 C 60 -40 200 -40 300 40" fill="none" stroke="#f4ead2" strokeWidth={26} strokeLinecap="round" /></g> : undefined} holdName="tusk" />
      </g>
      <Cue f={f} at={2} name="stone" vol={0.12} />
      <Cue f={f} at={Math.round(ph1)} name="bone" vol={0.14} />
      <Cue f={f} at={Math.round(ph2)} name="rustle" vol={0.14} />
    </IFrame>
  );
};

/* 16 ▸ «dug pits in the frozen ground to store meat» — сверху: яма в мёрзлой земле, рука опускает кусок мяса */
export const PitTop: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const k = ease01(f, 10, 34);
  return (
    <IFrame f={f} bg="#dfe8f2">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#eef3f8" />
      {Array.from({length: 26}, (_, i) => <path key={i} d={`M ${random(`ptx${i}`) * 1920} ${random(`pty${i}`) * 1080} q 30 -10 60 0`} fill="none" stroke="#b8c6d8" strokeWidth={5} strokeLinecap="round" />)}
      <path d="M 640 300 C 900 240 1260 280 1320 480 C 1360 700 1100 820 860 790 C 640 760 520 560 640 300 Z" fill="#5a4a3e" stroke={INK} strokeWidth={SW} />
      <path d="M 700 360 C 920 310 1200 340 1250 500 C 1280 660 1080 740 880 720 C 700 700 620 540 700 360 Z" fill="#3a2e26" />
      {[[820, 520], [1000, 450], [1100, 600], [900, 640]].map(([x, y], i) => <path key={i} d={`M ${x - 60} ${y} C ${x - 40} ${y - 50} ${x + 40} ${y - 50} ${x + 60} ${y} C ${x + 40} ${y + 40} ${x - 40} ${y + 40} ${x - 60} ${y} Z`} fill="#b8452f" stroke={INK} strokeWidth={6} />)}
      {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2; return <path key={`fr${i}`} d={`M ${980 + Math.cos(a) * 330} ${540 + Math.sin(a) * 250} l ${Math.cos(a) * 30} ${Math.sin(a) * 24}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" />; })}
      <EdgeArm from={[1500, -300]} to={[1150 - k * 150, 140 + k * 360]} look={CAST.hunter} w={120} mitten>
        {k < 1 && <g data-qa-held="meat"><path d="M -60 40 C -40 -10 40 -10 60 40 C 40 80 -40 80 -60 40 Z" fill="#b8452f" stroke={INK} strokeWidth={6} /></g>}
      </EdgeArm>
      {k >= 1 && <path d="M 940 560 C 960 510 1040 510 1060 560 C 1040 600 960 600 940 560 Z" fill="#b8452f" stroke={INK} strokeWidth={6} />}
      <Cue f={f} at={34} name="crunch" vol={0.12} />
    </IFrame>
  );
};

/* 17 ▸ «Bones are full of fat, and fat burns» — крупно: расколотая кость, капля жира падает в огонь — вспышка */
export const MarrowMacro: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const drops = [12, 34, 56];
  const flare = Math.max(0, ...drops.map((d) => (f >= d + 14 && f < d + 30 ? 1 - (f - d - 14) / 16 : 0)));
  return (
    <IFrame f={f} bg="#160c08">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#1a0e08" />
      <g transform="translate(960 300) rotate(-6)">
        <path d="M -620 0 C -620 -80 620 -80 620 0 C 620 80 -620 80 -620 0 Z" fill="#efe2c2" stroke={INK} strokeWidth={SW} />
        <path d="M -540 6 C -400 -24 400 -24 540 6 C 400 30 -400 30 -540 6 Z" fill="#f2b33a" stroke={INK} strokeWidth={5} />
        {[-660, 660].map((x) => <g key={x}><circle cx={x} cy={-40} r={56} fill="#efe2c2" stroke={INK} strokeWidth={SW} /><circle cx={x} cy={40} r={56} fill="#efe2c2" stroke={INK} strokeWidth={SW} /></g>)}
      </g>
      {drops.map((d, i) => { const k = (f - d) / 14; return k > 0 && k < 1 ? <ellipse key={i} cx={940 + i * 30} cy={340 + k * 520} rx={12} ry={18} fill="#f2b33a" stroke={INK} strokeWidth={4} /> : null; })}
      <g transform={`translate(960 1080) scale(${1.25 + flare * 0.35})`}><Campfire f={f} bones /></g>
      <Cue f={f} at={drops[0] + 14} name="crackle" vol={0.14} />
      <Light f={f} id="mm" dark={0.4} tint="#050202" pools={[{x: 960, y: 900, r: 760 + flare * 240, c: '#ff8a2a', k: 0.8 + flare * 0.4, flick: 0.07}]} />
    </IFrame>
  );
};

/* 18 ▸ «heated their homes…» — ночь снаружи: костяная хижина в снегу, дым, тёплый свет из входа */
export const HutNight: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  return (
    <IFrame f={f} bg="#0c1430">
      <Sky id="hnSky" top="#070b1e" bot="#24345a" />
      {Array.from({length: 60}, (_, i) => <circle key={i} cx={random(`hnx${i}`) * 1920} cy={random(`hny${i}`) * 520} r={1.5 + random(`hnr${i}`) * 2.5} fill="#fff6d6" opacity={0.5 + 0.5 * Math.sin(f / 9 + i)} />)}
      <path d="M -200 760 C 500 730 1300 780 2200 750 L 2200 1300 L -200 1300 Z" fill="#a4b4d4" stroke={INK} strokeWidth={SW} />
      <g transform="translate(960 800)">
        <path d="M -420 0 C -420 -330 420 -330 420 0 Z" fill="#7a5a3e" stroke={INK} strokeWidth={SW} />
        {Array.from({length: 9}, (_, i) => { const a = Math.PI * (1 + i / 8); return <path key={i} d={`M ${Math.cos(a) * 400} ${Math.sin(a) * 300 + 10} L ${Math.cos(a) * 470} ${Math.sin(a) * 360}`} stroke="#efe2c2" strokeWidth={26} strokeLinecap="round" />; })}
        {Array.from({length: 7}, (_, i) => <ellipse key={`s${i}`} cx={-360 + i * 120} cy={-10} rx={56} ry={44} fill="#efe2c2" stroke={INK} strokeWidth={6} />)}
        <path d="M -70 0 L -70 -120 C -70 -170 70 -170 70 -120 L 70 0 Z" fill="#ffbf5a" stroke={INK} strokeWidth={6} />
        {Array.from({length: 6}, (_, i) => { const k = ((f + i * 14) % 80) / 80; return <circle key={i} cx={40 + Math.sin(k * 6 + i) * 30} cy={-300 - k * 360} r={30 + k * 50} fill="#c8d0e0" opacity={0.4 * (1 - k)} />; })}
      </g>
      <path d="M 890 800 L 1030 800 L 1180 1100 L 740 1100 Z" fill="#ffbf5a" opacity={0.22} />
      <Light f={f} id="hn" dark={0.45} tint="#02040c" pools={[{x: 960, y: 760, r: 560, c: '#ffa848', k: 0.9, flick: 0.06}]} />
    </IFrame>
  );
};

/* 19 ▸ «warm, flickering light» — светильник на уступе, рука показывает тень оленя на стене из шкур */
export const ShadowPlay: React.FC<P> = ({len}) => {
  const f = useCurrentFrame();
  const fl = Math.sin(f / 3) * 6 + Math.sin(f / 1.7) * 3;
  return (
    <IFrame f={f} bg="#1a100a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#7a5432" />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-100 + i * 280} -200 C ${-80 + i * 280} 300 ${-120 + i * 280} 700 ${-90 + i * 280} 1300`} fill="none" stroke="#5a3a20" strokeWidth={8} />)}
      {/* тень-олень на стене */}
      <g transform={`translate(${1180 + fl} 380) scale(${1.6 + fl * 0.01})`} opacity={0.55}>
        <path d="M -120 60 C -140 -20 -60 -60 0 -40 L 60 -80 L 70 -150 M 60 -80 L 120 -120 M 0 -40 C 60 -10 80 40 40 80 Z" fill="#1a0e06" stroke="#1a0e06" strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <path d="M -200 860 L 1100 860 L 1100 1300 L -200 1300 Z" fill="#5a4a3e" stroke={INK} strokeWidth={SW} />
      <g transform="translate(420 860) scale(1.6)"><StoneLamp f={f} /></g>
      <EdgeArm from={[-200, 300]} to={[640, 560]} look={CAST.girl} w={120} />
      <Light f={f} id="sp" dark={0.6} tint="#050200" pools={[{x: 420, y: 760, r: 900, c: '#ffb050', k: 0.9, flick: 0.08}]} />
    </IFrame>
  );
};
