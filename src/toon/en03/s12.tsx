// Ролик 3 — части 1–2: хук (Клеопатра ближе к айфону) и «Египет длился 3000 лет».
// Каждый компонент — один кадр (2–4 с) своей композиции; ev.* — кадры событий от начала кадра (по словам озвучки).
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, cl} from '../HepuTest';
import {Cue, ease01, pop, Counter} from '../kit';
import {Ev, mix} from '../en01/shots1';
import {Sil, Glow, Rays} from '../en02/light';
import {Look, walkX} from '../en02/people';
import {EgX as ChalkX} from './stage';
import {EG, GreatPyramid, Block, Sledge, Palm, Jar, Obelisk, PAL, Ground, SkyT, FarNile} from './egypt';
import {EgFrame, Outdoor, P, Hp, Hall, Split, PapyrusBg, Write, Gold, lightOf, torchLight, DoubleCrown, Nemes, GoldMask, IPhone, Bust, Lamp, Scroll, Dust, Frame, Hiero, TORCH} from './stage';

// голова взрослого при scale 1: центр ≈ −767, макушка ≈ −860
export const HEAD_TOP = -862;
export const Crowned: React.FC<{x: number; y: number; s: number; kind?: 'double' | 'nemes' | 'gold'; dx?: number}> = ({x, y, s, kind = 'double', dx = 0}) => (
  <g transform={`translate(${x + dx * s} ${y + HEAD_TOP * s + (kind === 'nemes' ? 70 * s : 14 * s)}) scale(${s * (kind === 'nemes' ? 1.15 : 1.5)})`}>
    {kind === 'double' && <DoubleCrown />}
    {kind === 'nemes' && <Nemes />}
    {kind === 'gold' && <g strokeLinejoin="round"><path d="M -60 0 L -54 -30 L 54 -30 L 60 0 Z" fill="#ffd45a" stroke={INK} strokeWidth={5} /><path d="M 0 -30 C -10 -60 10 -70 6 -46" fill="none" stroke="#ffd45a" strokeWidth={10} /><circle cx={0} cy={-16} r={9} fill="#3a6ab0" stroke={INK} strokeWidth={3} /></g>}
  </g>
);
export const MODERN: Look = {sex: 'm', skin: '#e2b48c', skinSh: '#bc8c66', hair: '#3a2a1a', hairStyle: 'shaggy', beard: 'none', nose: 'button', coat: '#3a7ad0', coatSh: '#2a5aa0', trim: '#3a7ad0'};
export const MODERN_W: Look = {sex: 'f', skin: '#d8a880', skinSh: '#b08060', hair: '#5a3a20', hairStyle: 'tail', nose: 'button', coat: '#e0605a', coatSh: '#b84a44', trim: '#e0605a'};

// колонны дворца (передний план) — общая рамка для «дворцовых» кадров
const Colonnade: React.FC<{c?: string; xs?: number[]}> = ({c = '#e8d4a8', xs = [80, 1840]}) => (
  <g strokeLinejoin="round">
    {xs.map((x) => <g key={x}>
      <rect x={x - 90} y={-200} width={180} height={1500} fill={c} stroke={INK} strokeWidth={SW} />
      <rect x={x + 30} y={-200} width={60} height={1500} fill={mix(c, '#000000', 0.18)} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${x - 90} ${140 + i * 200} L ${x + 90} ${140 + i * 200}`} stroke={mix(c, '#000000', 0.25)} strokeWidth={6} />)}
      <path d={`M ${x - 130} 60 L ${x + 130} 60 L ${x + 110} 0 L ${x - 110} 0 Z`} fill="#3a7a6a" stroke={INK} strokeWidth={SW} />
    </g>)}
  </g>
);

/* ================= ЧАСТЬ 1: хук ================= */

// закат на балконе дворца: Клеопатра смотрит вдаль
export const P1Cleo: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset', [{x: 1300, y: 500, r: 900, c: '#ffb070', k: 0.5}])} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p1c" />
      <FarNile f={f} t="sunset" y={640} />
      <path d="M -200 760 L 2200 760 L 2200 1300 L -200 1300 Z" fill="#d8b888" stroke={INK} strokeWidth={SW} />
      <path d="M -200 700 L 2200 700 L 2200 760 L -200 760 Z" fill="#e8d0a0" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 22}, (_, i) => <rect key={i} x={-180 + i * 110} y={706} width={30} height={50} rx={10} fill="#c8a878" stroke={INK} strokeWidth={4} />)}
      <P f={f} id="cleo" x={820} y={1120} s={0.95} look={EG.cleo} act="look" facing={1} crown="gold" />
      
      <Colonnade xs={[180, 1760]} />
      <Gold f={f} at={8} x={1300} y={330} text="CLEOPATRA" size={110} />
      <Write f={f} at={22} x={1300} y={440} text="the last queen of Egypt" size={54} color="#fff4dc" halo="#5a2a20" />
    </EgFrame>
  );
};

// айфон на каменном постаменте в темноте
export const P1Phone: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.7, tint: '#02030a', pools: [{x: 960, y: 480, r: 700, c: '#7ab8ff', k: 0.7}]}} bg="#0a0c18" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#14182a" />
      <path d="M 700 1300 L 760 760 L 1160 760 L 1220 1300 Z" fill="#3a3a48" stroke={INK} strokeWidth={SW} />
      <path d="M 660 760 L 1260 760 L 1240 720 L 680 720 Z" fill="#4a4a5a" stroke={INK} strokeWidth={SW} />
      <g transform={`translate(960 ${520 + Math.sin(f / 20) * 6}) rotate(-8)`}><IPhone s={1.2} on={ease01(f, 4, 14)} /></g>
      <Cue f={f} at={4} name="ping" vol={0.14} />
      <Gold f={f} at={16} x={960} y={150} text="2007" size={100} sound={false} />
    </EgFrame>
  );
};

// стройка Великой пирамиды на рассвете (как в тесте стиля)
export const PyramidBuild: React.FC<{f: number; built?: number; id: string; team?: boolean; t?: 'dawn' | 'noon' | 'sunset'}> = ({f, built = 0.72, id, team = true, t = 'dawn'}) => {
  const crew = [EG.w1, EG.w2, EG.w3, EG.w4];
  const pull = (i: number) => walkX(700 + i * 96, f, 0.34, -1, 0);
  const sledX = pull(3) + 260;
  const pyr = {cx: 980, base: 720, w: 980, h: 560};
  const topY = pyr.base - pyr.h * built;
  return (
    <g>
      <Outdoor f={f} t={t} id={id} />
      <GreatPyramid cx={pyr.cx} base={pyr.base} w={pyr.w} h={pyr.h} built={built} t={t} />
      <path d={`M ${pyr.cx - pyr.w / 2 - 160} ${pyr.base} L ${pyr.cx - pyr.w / 2 + 40} ${pyr.base} L ${pyr.cx - 130} ${topY + 70} L ${pyr.cx - 220} ${topY + 70} Z`} fill="#d9b67a" stroke={INK} strokeWidth={SW} />
      {[-160, 10, 150].map((x, i) => <g key={i} transform={`translate(${pyr.cx + x} ${topY}) scale(0.07)`}><P f={f + i * 9} id={`${id}tp${i}`} x={0} y={0} s={1} look={crew[i]} act={i === 1 ? 'work' : 'idle'} /></g>)}
      <Block x={300} y={790} w={150} h={84} /><Block x={420} y={800} w={130} h={74} /><Block x={360} y={716} w={130} h={70} />
      {team && <g>
        <Sledge x={sledX} y={905} />
        {crew.map((_, i) => <path key={i} d={`M ${sledX - 170} 880 Q ${(pull(i) + sledX) / 2} 770 ${pull(i) + 20} 740`} fill="none" stroke="#6a4a24" strokeWidth={7} />)}
        {crew.map((lk, i) => <P key={i} f={f + i * 7} id={`${id}tm${i}`} x={pull(i)} y={900 + (i % 2) * 10} s={0.34} look={lk} act="walk" facing={-1} />)}
        <P f={f} id={`${id}boss`} x={250} y={930} s={0.36} look={EG.boss} act="point" facing={1} />
      </g>}
      <Block x={120} y={1140} w={520} h={250} marks />
      <g transform="translate(1880 1120)">{Array.from({length: 11}, (_, i) => <path key={i} d={`M ${-180 + i * 30} 40 C ${-190 + i * 30} -120 ${-150 + i * 34 + Math.sin(f / 14 + i) * 10} -260 ${-140 + i * 36 + Math.sin(f / 14 + i) * 14} -380`} fill="none" stroke={i % 2 ? '#5e7a3a' : '#6e8a44'} strokeWidth={16} strokeLinecap="round" />)}</g>
      <Dust f={f} id={id} />
    </g>
  );
};
export const P1Build: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#a9cbe6">
      <Rays f={f} x={330} y={300} ang={25} spread={50} len={1900} n={7} c="#fff1c4" k={0.1} />
      <PyramidBuild f={f} id="p1b" />
      <Gold f={f} at={6} x={1480} y={170} text="≈ 2560 BC" size={90} />
    </EgFrame>
  );
};

// Хепу не верит → «IT ISN'T.»
export const P1Doubt: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p1d" horizon={640} />
      <GreatPyramid cx={1500} base={720} w={700} h={400} casing={false} />
      <Hp f={f} x={760} y={1290} s={1.25} acts={[[0, 'look'], [ev.isnt, 'point']]} />
      <Write f={f} at={4} x={1380} y={250} text="sounds made up..." size={76} color="#2a1408" halo="#fff4dc" until={ev.isnt - 2} />
      <Gold f={f} at={ev.isnt} x={1380} y={260} text="IT ISN'T." size={130} />
      <Cue f={f} at={ev.isnt} name="thud" vol={0.18} />
    </EgFrame>
  );
};

// ночь во дворце: колыбель (Клеопатра родилась)
export const P1Baby: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.5, tint: '#05030a', pools: [{x: 700, y: 560, r: 620, c: TORCH, k: 0.7, flick: 0.06}, {x: 1500, y: 520, r: 560, c: TORCH, k: 0.6, flick: 0.05}, {x: 1210, y: 240, r: 380, c: '#cfe0ff', k: 0.35}]}} bg="#3a2a1a">
      {/* дворцовая спальня: расписная стена с фризом лотосов, окно-арка в ночь, колонны-папирусы, плиточный пол */}
      <rect x={-200} y={-200} width={2400} height={1100} fill="#c89a6a" />
      <path d="M -200 120 L 2200 120 L 2200 200 L -200 200 Z" fill="#2a5a7a" />
      {Array.from({length: 30}, (_, i) => <g key={i} transform={`translate(${-160 + i * 80} 196)`}><path d="M 0 0 C -18 -30 -10 -60 0 -70 C 10 -60 18 -30 0 0 Z" fill="#e8d8a8" stroke={INK} strokeWidth={3} /><circle cx={0} cy={-6} r={6} fill="#d8472b" /></g>)}
      <path d="M -200 820 L 2200 820" stroke="#2a5a7a" strokeWidth={20} />
      {/* окно */}
      <path d="M 1040 760 L 1040 330 C 1040 230 1380 230 1380 330 L 1380 760 Z" fill="#1c2a50" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 14}, (_, i) => <circle key={i} cx={1060 + random(`bst${i}`) * 300} cy={280 + random(`bsy${i}`) * 220} r={3} fill="#fff6d6" />)}
      <circle cx={1290} cy={330} r={34} fill="#fff1c4" />
      <path d="M 1060 760 L 1180 580 L 1300 760 Z" fill="#3a3a58" /><path d="M 1180 580 L 1300 760 L 1210 760 Z" fill="#2a2a44" />
      <path d="M 1040 760 L 1380 760 L 1400 790 L 1020 790 Z" fill="#a8805a" stroke={INK} strokeWidth={6} />
      {/* занавеси */}
      {[1000, 1420].map((x, i) => <path key={x} d={`M ${x} 230 C ${x + (i ? -40 : 40)} 420 ${x + (i ? 30 : -30)} 600 ${x + (i ? -20 : 20)} 820 L ${x + (i ? 50 : -50)} 820 C ${x + (i ? 70 : -70)} 600 ${x + (i ? 40 : -40)} 400 ${x + (i ? 50 : -50)} 230 Z`} fill="#f4ecd8" stroke={INK} strokeWidth={5} opacity={0.95} />)}
      {/* колонны */}
      {[200, 1760].map((x) => <g key={x}><rect x={x - 70} y={200} width={140} height={640} fill="#e8d4a8" stroke={INK} strokeWidth={SW} /><rect x={x + 20} y={200} width={50} height={640} fill="#cdb684" />{[0, 1, 2].map((i) => <path key={i} d={`M ${x - 70} ${300 + i * 180} L ${x + 70} ${300 + i * 180}`} stroke="#2a5a7a" strokeWidth={10} />)}<path d={`M ${x - 110} 200 C ${x - 80} 150 ${x + 80} 150 ${x + 110} 200 Z`} fill="#3a7a6a" stroke={INK} strokeWidth={6} /></g>)}
      {/* пол: плитка */}
      <path d="M -200 840 L 2200 840 L 2200 1300 L -200 1300 Z" fill="#8a6a48" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M ${-200 + i * 200} 840 L ${-500 + i * 260} 1300`} stroke="#6a4a30" strokeWidth={4} />)}
      {[920, 1020, 1150].map((y) => <path key={y} d={`M -200 ${y} L 2200 ${y}`} stroke="#6a4a30" strokeWidth={4} />)}
      {/* светильники на подставках */}
      {[700, 1500].map((x) => <g key={x}><path d={`M ${x - 10} 1000 L ${x - 6} 640 L ${x + 6} 640 L ${x + 10} 1000 Z`} fill="#b8862a" stroke={INK} strokeWidth={5} /><path d={`M ${x - 50} 1000 L ${x + 50} 1000 L ${x + 30} 980 L ${x - 30} 980 Z`} fill="#b8862a" stroke={INK} strokeWidth={5} /><Lamp f={f} x={x - 10} y={640} s={1.1} /></g>)}
      {/* кроватка на львиных лапах */}
      <g transform="translate(900 1080) scale(1.5)">
        {[-210, 210].map((x) => <path key={x} d={`M ${x - 18} 0 L ${x - 14} -110 L ${x + 14} -110 L ${x + 18} 0 C ${x + 30} 4 ${x + 30} 12 ${x + 18} 12 L ${x - 18} 12 Z`} fill="#c8902a" stroke={INK} strokeWidth={6} />)}
        <path d="M -250 -110 L 250 -110 L 250 -150 C 250 -170 -250 -170 -250 -150 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} />
        <path d="M 250 -150 L 270 -260 C 280 -280 300 -270 296 -250 L 280 -110" fill="#d8a030" stroke={INK} strokeWidth={6} />
        <path d="M -236 -150 C -200 -200 200 -200 236 -150 Z" fill="#f4ecd8" stroke={INK} strokeWidth={6} />
        {/* спелёнутый младенец */}
        <path d="M -150 -170 C -150 -215 90 -222 120 -186 C 132 -170 120 -150 90 -148 L -130 -148 C -150 -150 -156 -160 -150 -170 Z" fill="#fbf6ea" stroke={INK} strokeWidth={6} />
        {[-80, -20, 40].map((x) => <path key={x} d={`M ${x} -200 C ${x + 10} -186 ${x + 10} -162 ${x} -150`} stroke="#d8ccb0" strokeWidth={5} fill="none" />)}
        <circle cx={-170} cy={-186} r={40} fill="#d0946a" stroke={INK} strokeWidth={6} />
        <path d="M -206 -196 C -200 -236 -140 -236 -134 -200 C -150 -214 -190 -214 -206 -196 Z" fill="#1a1210" />
        <path d="M -190 -182 q 7 5 14 0 M -168 -182 q 7 5 14 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        <ellipse cx={-196} cy={-170} rx={8} ry={5} fill="#e07a6a" opacity={0.5} />
      </g>
      <P f={f} id="nurse" x={1660} y={1060} s={0.66} look={EG.wom} act="look" facing={-1} mood="happy" />
      <Gold f={f} at={6} x={600} y={330} text="69 BC" size={100} />
      <Write f={f} at={16} x={600} y={440} text="Cleopatra is born" size={60} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// ночная пирамида с луной: счётчик возраста
export const P1Old: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('night', [{x: 1500, y: 230, r: 700, c: '#fff1c4', k: 0.4}])} bg="#060a1c" vig="#000">
      <Outdoor f={f} t="night" id="p1o" horizon={700} moon={[1500, 230]} pyr={false} />
      <GreatPyramid cx={760} base={860} w={1100} h={640} casing={false} t="night" />
      <Counter f={f} a={ev.half} b={ev.half + 36} from={0} to={2500} x={1450} y={560} fmt={(v) => `${Math.round(v / 10) * 10}`} size={140} tick={9999} />
      <Write f={f} at={ev.half + 30} x={1450} y={680} text="years old" size={70} color="#fff4dc" halo="#1c2a50" />
    </EgFrame>
  );
};

// Клеопатра со спины (силуэт на закате) смотрит на пирамиды
export const P1Behind: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset', [{x: 1100, y: 560, r: 900, c: '#ffb070', k: 0.6}])} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p1h" />
      <GreatPyramid cx={1100} base={700} w={900} h={500} casing={false} t="sunset" shadow={false} />
      <GreatPyramid cx={1650} base={700} w={500} h={300} casing={false} t="sunset" shadow={false} />
      <Ground t="sunset" y={690} id="p1h" />
      {/* терраса на переднем плане, Клеопатра у перил смотрит на пирамиды (живая фигура, тёплый закатный свет) */}
      <path d="M -200 900 L 900 900 L 900 1300 L -200 1300 Z" fill="#e8d0a0" stroke={INK} strokeWidth={SW} />
      <P f={f} id="cleoB" x={430} y={1120} s={0.82} look={EG.cleo} act="look" facing={1} crown="gold" />
      <path d="M -200 880 L 900 880 L 900 920 L -200 920 Z" fill="#d8b888" stroke={INK} strokeWidth={6} />
      {Array.from({length: 10}, (_, i) => <rect key={i} x={-180 + i * 110} y={920} width={28} height={180} rx={10} fill="#c8a878" stroke={INK} strokeWidth={4} />)}
      <path d="M -200 1090 L 900 1090 L 900 1300 L -200 1300 Z" fill="#d8b888" stroke={INK} strokeWidth={6} />
      <Write f={f} at={8} x={1250} y={180} text="already ancient history" size={70} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// сплит: Клеопатра → пирамида (2500 лет) | мы → Клеопатра (2000 лет)
export const P1Split: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, ev.than - 6, ev.than + 6);
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <Split id="p1s" k={k} left={<g>
        <SkyT f={f} t="sunset" id="p1sl" /><Ground t="sunset" y={720} id="p1sl" />
        <GreatPyramid cx={300} base={760} w={500} h={330} casing={false} t="sunset" shadow={false} />
        <P f={f} id="cleoS" x={720} y={1060} s={0.6} look={EG.cleo} act="look" facing={-1} crown="gold" />
        <Gold f={f} at={4} x={480} y={170} text="2,500 years" size={80} />
      </g>} right={<g>
        <rect x={900} y={-200} width={1300} height={1500} fill="#dfe6ee" />
        <path d="M 900 760 L 2200 760 L 2200 1300 L 900 1300 Z" fill="#c8ccd4" stroke={INK} strokeWidth={SW} />
        {/* статуя Клеопатры в музее */}
        <rect x={1240} y={560} width={200} height={200} fill="#ece8e0" stroke={INK} strokeWidth={SW} />
        <g transform="translate(1340 560) scale(0.4)"><P f={0} id="statue" x={0} y={0} s={1} look={{...EG.cleo, skin: '#e4e0d8', skinSh: '#c8c4bc', hair: '#bdb8ae', coat: '#ece8e0', coatSh: '#d0ccc4', trim: '#ece8e0', beads: '#c8c4bc'}} act="idle" /></g>
        <P f={f} id="modern" x={1700} y={1060} s={0.6} look={MODERN} act="look" facing={-1} hold={<g transform="translate(0 0) rotate(-10)"><IPhone s={0.22} /></g>} holdName="phone" />
        <Gold f={f} at={ev.than + 4} x={1440} y={170} text="2,000 years" size={80} />
      </g>} />
    </EgFrame>
  );
};

// Хепу отправляется в путь вдоль Нила (профиль)
export const P1Travel: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Outdoor f={f} t="dawn" id="p1t" horizon={560} />
      <path d="M -200 860 C 400 840 1400 880 2200 850 L 2200 1300 L -200 1300 Z" fill="#a8cfd4" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 10}, (_, i) => <path key={i} d={`M ${random(`p1tw${i}`) * 2000} ${900 + random(`p1ty${i}`) * 300} q 40 -8 80 0`} stroke="#e8f4f8" strokeWidth={5} fill="none" />)}
      <path d="M -200 830 C 400 800 1400 840 2200 810 L 2200 870 C 1400 900 400 860 -200 890 Z" fill="#c9a870" stroke={INK} strokeWidth={SW} />
      {[200, 520, 1460, 1760].map((x, i) => <Palm key={i} x={x} y={830} s={1.2 + (i % 2) * 0.2} c="#4a6a2a" f={f} />)}
      <Hp f={f} x={walkX(380, f, 0.42)} y={840} s={0.42} act="walk" />
      <Write f={f} at={10} x={1300} y={200} text="let's travel through time" size={72} color="#2a1408" halo="#fbe3b6" />
    </EgFrame>
  );
};

// широкая долина Нила: вопрос серии
export const P1Title: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p1v" />
      <FarNile f={f} t="sunset" y={560} />
      <Ground t="sunset" y={640} id="p1v" />
      {/* большой изгиб Нила на переднем плане */}
      <path d="M 600 1300 C 700 1000 1100 900 1300 760 C 1400 700 1500 680 1700 660 L 1800 680 C 1600 720 1500 760 1420 820 C 1240 960 900 1060 900 1300 Z" fill="#7ab0c8" stroke={INK} strokeWidth={SW} />
      {[300, 420, 1500, 1700, 1820].map((x, i) => <Palm key={i} x={x} y={900 + (i % 2) * 120} s={1.3} c="#3a5a2a" f={f} />)}
      <Gold f={f} at={4} x={760} y={260} text="HOW OLD IS" size={100} />
      <Gold f={f} at={14} x={760} y={390} text="ANCIENT EGYPT?" size={110} />
    </EgFrame>
  );
};

/* ================= ЧАСТЬ 2: 3000 лет ================= */

// шкала времени на папирусе (годы до н. э.: −3100 → −30)
const X0 = 220, X1 = 1700;
export const yx = (y: number) => X0 + ((y + 3100) / 3070) * (X1 - X0);
const Pin: React.FC<{f: number; at: number; year: number; label: string; icon?: React.ReactNode; up?: boolean; c?: string}> = ({f, at, year, label, icon, up = true, c = '#8a2a1a'}) => {
  const p = pop(f, at, 30, 11);
  if (p <= 0) return <Cue f={f} at={at} name="pop_b" vol={0.14} />;
  const x = yx(year), dir = up ? -1 : 1;
  return (
    <g>
      <Cue f={f} at={at} name="pop_b" vol={0.14} />
      <path d={`M ${x} 600 L ${x} ${600 + dir * 120 * p}`} stroke={c} strokeWidth={8} />
      <circle cx={x} cy={600} r={16} fill={c} stroke={INK} strokeWidth={5} />
      {icon && <g transform={`translate(${x} ${600 + dir * 230}) scale(${p})`}>{icon}</g>}
      <Write f={f} at={at + 4} x={x} y={600 + dir * (icon ? 370 : 170)} text={label} size={50} color="#2a1408" rot={0} sound={false} />
    </g>
  );
};
const Strip: React.FC<{f: number; k?: number}> = ({k = 1}) => (
  <g>
    <path d={`M ${X0} 600 L ${X0 + (X1 - X0) * k} 600`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d={`M ${X0} 600 L ${X0 + (X1 - X0) * k} 600`} stroke="#c8962a" strokeWidth={9} strokeLinecap="round" />
    {Array.from({length: 7}, (_, i) => X0 + (i * (X1 - X0)) / 6).filter((x) => x <= X0 + (X1 - X0) * k + 1).map((x) => <path key={x} d={`M ${x} 580 L ${x} 620`} stroke={INK} strokeWidth={6} />)}
  </g>
);
const PyrIcon = () => <g><path d="M -70 50 L 0 -60 L 70 50 Z" fill="#f1d7a0" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M 0 -60 L 70 50 L 20 50 Z" fill="#c99f62" stroke={INK} strokeWidth={5} /></g>;
const CleoIcon: React.FC<{f: number}> = ({f}) => <g transform="translate(0 70) scale(0.17)"><P f={f} id="cleoI" x={0} y={0} s={1} look={EG.cleo} act="idle" crown="gold" /></g>;

export const P2Scroll: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 2, len - 6);
  return (
    <EgFrame f={f} light={torchLight([{x: 1500, y: 300, r: 900}], 0.4)} bg="#5a3a22">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#7a5232" />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M -200 ${i * 90} L 2200 ${i * 90 + 30}`} stroke="#6a4428" strokeWidth={6} />)}
      <g transform="translate(300 560)"><rect x={0} y={-220} width={1300 * k} height={440} fill="#efdcaa" stroke={INK} strokeWidth={SW} />
        {k > 0.3 && <Hiero x={60} y={-140} n={Math.floor(28 * k)} seed="p2s1" s={1.3} c="#5a3a1a" />}
        {k > 0.5 && <Hiero x={60} y={-40} n={Math.floor(26 * k)} seed="p2s2" s={1.3} c="#8a2a1a" />}
        <rect x={-30} y={-240} width={50} height={480} rx={22} fill="#d8c08a" stroke={INK} strokeWidth={SW} />
        <rect x={1300 * k - 20} y={-240} width={50} height={480} rx={22} fill="#d8c08a" stroke={INK} strokeWidth={SW} />
      </g>
      <Cue f={f} at={2} name="rustle" vol={0.14} />
      <Lamp f={f} x={1600} y={260} s={1.6} />
      <Write f={f} at={10} x={960} y={950} text="a little perspective" size={70} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

export const P2Timeline: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p2t" />
      <Strip f={f} k={ease01(f, ev.civ, ev.civ + 30)} />
      <Cue f={f} at={ev.civ} name="swish" vol={0.12} />
      <Gold f={f} at={ev.three} x={960} y={300} text="≈ 3,000 YEARS" size={110} />
      <Pin f={f} at={ev.civ + 4} year={-3100} label="3100 BC" up={false} />
      <Pin f={f} at={ev.civ + 30} year={-30} label="30 BC" up={false} />
    </EgFrame>
  );
};

// «не один период»: три эпохи в трёх арках — строитель пирамид, Тутанхамон, Клеопатра
export const P2Eras: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const lk = [EG.w3, {...EG.prince, coat: '#fbf4e2'}, EG.cleo];
  const t: ('dawn' | 'noon' | 'sunset')[] = ['dawn', 'noon', 'sunset'];
  return (
    <EgFrame f={f} light={torchLight([{x: 360, y: 560, r: 520}, {x: 960, y: 560, r: 520}, {x: 1560, y: 560, r: 520}], 0.35)} bg="#3a2a1a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#b08860" />
      {[360, 960, 1560].map((x, i) => (
        <g key={x}>
          <defs><clipPath id={`era${i}`}><path d={`M ${x - 230} 960 L ${x - 230} 380 C ${x - 230} 200 ${x + 230} 200 ${x + 230} 380 L ${x + 230} 960 Z`} /></clipPath></defs>
          <g clipPath={`url(#era${i})`}><g transform={`translate(${x - 960 * 0.4} ${100}) scale(0.4)`}><SkyT f={f} t={t[i]} id={`era${i}`} /><FarNile f={f} t={t[i]} y={600} /><Ground t={t[i]} y={668} id={`era${i}`} /></g>
            <P f={f + i * 11} id={`era${i}p`} x={x} y={940} s={0.62} look={lk[i]} act="idle" crown={i === 1 ? 'nemes' : i === 2 ? 'gold' : undefined} />
          </g>
          <path d={`M ${x - 230} 960 L ${x - 230} 380 C ${x - 230} 200 ${x + 230} 200 ${x + 230} 380 L ${x + 230} 960`} fill="none" stroke={INK} strokeWidth={SW + 4} />
          <Write f={f} at={6 + i * 10} x={x} y={1020} text={['pyramids', 'Tutankhamun', 'Cleopatra'][i]} size={52} color="#fff4dc" halo="#3a2410" rot={0} />
        </g>
      ))}
      <Write f={f} at={2} x={960} y={110} text="not one period" size={76} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// «десятки династий»: стена картушей проступает рядами
export const P2Dynasties: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const n = 30;
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 540, r: 1000}], 0.4)} bg="#3a2a1a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#c8a070" />
      {Array.from({length: n}, (_, i) => {
        const at = 2 + (i * (len - 20)) / n, k = ease01(f, at, at + 6);
        const x = 190 + (i % 10) * 170, y = 230 + Math.floor(i / 10) * 300;
        return <g key={i} opacity={k} transform={`translate(${x} ${y})`}>
          <rect x={-60} y={-120} width={120} height={240} rx={60} fill="#f0dca8" stroke={INK} strokeWidth={6} />
          <path d="M -50 108 L 50 108" stroke={INK} strokeWidth={8} />
          <Hiero x={0} y={-80} n={4} seed={`dy${i}`} s={1} c={['#8a2a1a', '#2a4a8a', '#2a6a4a'][i % 3]} vertical />
        </g>;
      })}
      {[0, 8, 16, 24].map((i) => <Cue key={i} f={f} at={2 + (i * (len - 20)) / n} name="stone" vol={0.08} />)}
      <Write f={f} at={6} x={960} y={1000} text="dozens of dynasties" size={70} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// первый царь на троне (тронный зал, факелы)
export const P2King: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 900}, {x: 300, y: 400, r: 400}, {x: 1620, y: 400, r: 400}], 0.5)} bg="#3a2a1a">
      <Hall f={f} id="p2k" wall="#a88058" floor="#5a3e28" />
      <g transform="translate(960 900)"><path d="M -150 0 L -150 -300 L -110 -300 L -110 -160 L 110 -160 L 110 -300 L 150 -300 L 150 0 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} /></g>
      <P f={f} id="king" x={960} y={960} s={0.72} look={{...EG.boss, hair: '#1a1210', beard: 'long', coat: '#fbf4e2'}} act="idle" crown="double" />
      
      {[[300, 260], [1620, 260]].map(([x, y]) => <g key={x}><rect x={x - 10} y={y} width={20} height={200} fill="#6a4a26" stroke={INK} strokeWidth={4} /><path d={`M ${x} ${y - 70 + Math.sin(f / 3) * 6} C ${x + 24} ${y - 34} ${x + 26} ${y - 10} ${x + 14} ${y} L ${x - 14} ${y} C ${x - 26} ${y - 10} ${x - 24} ${y - 34} ${x} ${y - 70 + Math.sin(f / 3) * 6} Z`} fill="#ffb347" stroke={INK} strokeWidth={4} /></g>)}
      <Gold f={f} at={4} x={960} y={140} text="THE FIRST KINGS · 3100 BC" size={70} />
    </EgFrame>
  );
};

// римский легион идёт (профиль, закат)
export const P2Romans: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const sold = (i: number) => walkX(-200 + i * 240, f, 0.42);
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p2r" horizon={620} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i}>
        <P f={f + i * 5} id={`rom${i}`} x={sold(i)} y={960 + (i % 2) * 20} s={0.42} look={{...EG.roman, coat: '#a83a2a', coatSh: '#7a2a1e', trim: '#d8b040'}} act="walk" facing={1} />
        {i === 2 && <g transform={`translate(${sold(i) + 40} ${960 - 420})`}><path d="M 0 0 L 0 380" stroke="#6a4a26" strokeWidth={10} /><rect x={-50} y={-10} width={100} height={70} fill="#a83a2a" stroke={INK} strokeWidth={5} /><path d="M -30 -10 L 0 -60 L 30 -10" fill="#ffd45a" stroke={INK} strokeWidth={5} /></g>}
      </g>)}
      <Gold f={f} at={6} x={1400} y={200} text="ROME · 30 BC" size={90} />
    </EgFrame>
  );
};

// бюст Цезаря на римском форуме
export const P2Caesar: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p2c" />
      <RomeRuins />
      <g transform="translate(700 980)"><rect x={-160} y={-260} width={320} height={260} fill="#e8e0d0" stroke={INK} strokeWidth={SW} /><g transform="translate(0 -260) scale(1.3)"><Bust wreath /></g></g>
      <Write f={f} at={6} x={1300} y={140} text="Julius Caesar → you:" size={76} color="#2a1408" halo="#fff4dc" />
      <Gold f={f} at={22} x={1300} y={250} text="~2,070 years" size={86} />
    </EgFrame>
  );
};
export const RomeRuins: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M -200 800 L 2200 800 L 2200 1300 L -200 1300 Z" fill="#d8c8a8" stroke={INK} strokeWidth={SW} />
    {[1100, 1260, 1420, 1580, 1740].map((x, i) => <g key={x}><rect x={x - 40} y={360 + (i === 4 ? 200 : 0)} width={80} height={440 - (i === 4 ? 200 : 0)} fill="#efe6d2" stroke={INK} strokeWidth={SW} /><rect x={x - 54} y={340 + (i === 4 ? 200 : 0)} width={108} height={30} fill="#e0d4bc" stroke={INK} strokeWidth={5} /></g>)}
    <path d="M 1046 340 L 1634 340 L 1634 300 L 1046 300 Z" fill="#e0d4bc" stroke={INK} strokeWidth={SW} />
    <RomeDome2 />
  </g>
);
const RomeDome2: React.FC = () => <g opacity={0.5}><path d="M 200 800 C 200 560 520 560 520 800 Z" fill="#b8c0c0" /></g>;

// современный зритель на диване с телефоном (ночь)
export const P2You: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.55, tint: '#050818', pools: [{x: 980, y: 560, r: 600, c: '#7ab8ff', k: 0.6}, {x: 1600, y: 380, r: 600, c: '#ffc070', k: 0.5}]}} bg="#2a3046">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#4a5070" />
      <path d="M -200 860 L 2200 860 L 2200 1300 L -200 1300 Z" fill="#6a5a4a" stroke={INK} strokeWidth={SW} />
      <Frame x={300} y={200} w={360} h={260} id="p2yf"><SkyT f={0} t="sunset" id="p2yfs" /><GreatPyramid cx={480} base={460} w={300} h={180} casing={false} shadow={false} /></Frame>
      {/* диван */}
      <path d="M 600 980 L 600 700 C 600 640 1360 640 1360 700 L 1360 980 Z" fill="#b84a44" stroke={INK} strokeWidth={SW} />
      <path d="M 560 1000 L 560 820 L 640 820 L 640 1000 Z M 1320 1000 L 1320 820 L 1400 820 L 1400 1000 Z" fill="#a84038" stroke={INK} strokeWidth={SW} />
      <P f={f} id="you" x={980} y={1040} s={0.72} look={MODERN} act="sit" hold={<g transform="rotate(-20)"><IPhone s={0.24} /></g>} holdName="phone" />
      <g transform="translate(1600 860)"><rect x={-10} y={-480} width={20} height={480} fill="#3a3a3a" /><path d="M -80 -470 L 80 -470 L 50 -560 L -50 -560 Z" fill="#f4e0a8" stroke={INK} strokeWidth={5} /></g>
      <Gold f={f} at={4} x={980} y={150} text="...and YOU" size={100} />
    </EgFrame>
  );
};

// золотой век: фараон, подношения, народ
export const P2Golden: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon', [{x: 960, y: 400, r: 800, c: '#ffe080', k: 0.6}])} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p2g" horizon={560} />
      <Obelisk x={360} y={760} h={560} /><Obelisk x={1560} y={760} h={560} />
      <path d="M 700 760 L 700 420 L 1220 420 L 1220 760 Z" fill="#f0d8a0" stroke={INK} strokeWidth={SW} />
      <path d="M 660 420 L 1260 420 L 1240 370 L 680 370 Z" fill="#3a7a6a" stroke={INK} strokeWidth={SW} />
      <Hiero x={740} y={470} n={12} seed="p2gh" s={1} c="#8a2a1a" />
      <P f={f} id="gk" x={960} y={760} s={0.4} look={EG.prince} act="point" crown="double" />
      {[0, 1, 2, 3, 4, 5].map((i) => <P key={i} f={f + i * 6} id={`gc${i}`} x={240 + i * 290 + (i > 2 ? 140 : 0)} y={1080} s={0.5} look={[EG.w1, EG.wom, EG.w3, EG.wom2, EG.w2, EG.kid][i]} act={i % 2 ? 'clap' : 'wave'} facing={i < 3 ? 1 : -1} />)}
      <Glow id="p2gg" x={960} y={420} r={700} c="#ffe080" k={0.5} />
      <Gold f={f} at={4} x={960} y={160} text="GOLDEN AGES" size={100} />
    </EgFrame>
  );
};

// упадок и войны: рухнувший храм в дыму, сумерки
export const P2Collapse: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dusk', [{x: 1300, y: 700, r: 700, c: '#ff7a40', k: 0.6, flick: 0.08}])} bg="#2a3466">
      <SkyT f={f} t="dusk" id="p2x" />
      <Ground t="dusk" y={720} id="p2x" />
      {[[500, 0], [700, 0], [900, 75], [1100, 0]].map(([x, r], i) => <g key={i} transform={`translate(${x} ${r ? 960 : 900}) rotate(${r})`}><rect x={-40} y={r ? -60 : -380} width={r ? 380 : 80} height={r ? 80 : 380} fill="#c8a882" stroke={INK} strokeWidth={SW} /></g>)}
      {Array.from({length: 8}, (_, i) => { const k = ((f + i * 12) % 90) / 90; return <circle key={i} cx={1300 + Math.sin(i * 3 + f / 30) * 40} cy={700 - k * 600} r={60 + k * 120} fill="#3a3040" opacity={0.5 * (1 - k)} />; })}
      <path d={`M 1300 720 C 1340 ${640 + Math.sin(f / 3) * 10} 1360 600 1300 560 C 1260 610 1250 650 1300 720 Z`} fill="#ff8a3a" stroke={INK} strokeWidth={5} />
      {[0, 1].map((i) => <P f={f + i * 9} id={`war${i}`} x={600 + i * 760} y={1060} s={0.6} look={i ? EG.w2 : EG.w4} act={i ? 'scared' : 'point'} facing={i ? -1 : 1} />)}
      <Write f={f} at={4} x={960} y={180} text="collapses..." size={84} color="#fff4dc" halo="#2a1430" />
      <Write f={f} at={ev.civil} x={960} y={290} text="civil wars" size={72} color="#ffb070" halo="#2a1430" />
    </EgFrame>
  );
};

// чужие правители и возвращение: чужеземный царь — египтяне поднимают знамя
export const P2Foreign: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const back = f >= ev.come;
  return (
    <EgFrame f={f} light={back ? lightOf('dawn') : torchLight([{x: 960, y: 560, r: 800}], 0.45)} bg="#3a2a1a">
      {!back ? <g>
        <Hall f={f} id="p2f" wall="#8a7a68" floor="#4a3e30" paint={false} />
        <P f={f} id="fking" x={960} y={980} s={0.7} look={{...EG.greek, coat: '#4a6a3a', coatSh: '#3a5a2a', trim: '#d8b040', beard: 'long'}} act="idle" />
        {[0, 1].map((i) => <P key={i} f={f} id={`bow${i}`} x={480 + i * 960} y={1060} s={0.5} look={i ? EG.w1 : EG.wom} act="scared" facing={i ? -1 : 1} />)}
        <Write f={f} at={4} x={960} y={170} text="foreign rulers" size={84} color="#fff4dc" halo="#2a1408" />
      </g> : <g>
        <Outdoor f={f} t="dawn" id="p2fb" horizon={620} />
        {[0, 1, 2, 3].map((i) => <P key={i} f={f + i * 4} id={`cb${i}`} x={400 + i * 360} y={1000 + (i % 2) * 30} s={0.5} look={[EG.w1, EG.w3, EG.prince, EG.w2][i]} act={i === 2 ? 'wave' : 'clap'} crown={i === 2 ? 'double' : undefined} />)}
        <Cue f={f} at={ev.come} name="drum" vol={0.16} />
        <Write f={f} at={ev.come + 2} x={960} y={170} text="...and comebacks!" size={90} color="#2a1408" halo="#fbe3b6" />
      </g>}
    </EgFrame>
  );
};

// шкала: Древнее царство — пирамиды
export const P2Old: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p2o" />
      <Strip f={f} />
      <rect x={yx(-2700) - 10} y={560} width={yx(-2200) - yx(-2700)} height={80} fill="#c8962a" opacity={0.5} />
      <Pin f={f} at={4} year={-2560} label="OLD KINGDOM" icon={<PyrIcon />} />
      <Write f={f} at={14} x={yx(-2560)} y={800} text="right near the start" size={54} color="#8a2a1a" rot={0} />
    </EgFrame>
  );
};

// маска Тутанхамона в темноте
export const P2Tut: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.6, tint: '#050302', pools: [{x: 960, y: 520, r: 760, c: '#ffd060', k: 0.8}]}} bg="#120c06" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2a1c10" />
      <g transform="translate(960 600) scale(1.4)"><GoldMask /></g>
      <Cue f={f} at={2} name="twinkle" vol={0.12} />
      <Gold f={f} at={8} x={960} y={110} text="TUTANKHAMUN" size={96} />
    </EgFrame>
  );
};

// шкала: Тутанхамон посередине, Клеопатра в конце
export const P2Half: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p2h" />
      <Strip f={f} />
      <Pin f={f} at={0} year={-2560} label="pyramids" icon={<PyrIcon />} />
      <Pin f={f} at={ev.half} year={-1330} label="Tutankhamun" icon={<g transform="scale(0.35)"><GoldMask /></g>} up={false} />
      <Pin f={f} at={ev.cleo} year={-50} label="Cleopatra" icon={<CleoIcon f={f} />} />
    </EgFrame>
  );
};

// Клеопатра на троне: последний фараон
export const P2Last: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 900}, {x: 260, y: 380, r: 420}, {x: 1660, y: 380, r: 420}], 0.45)} bg="#3a2a1a">
      <Hall f={f} id="p2l" wall="#b08860" floor="#5a3e28" />
      <g transform="translate(960 960)"><path d="M -170 0 L -170 -340 L -120 -340 L -120 -180 L 120 -180 L 120 -340 L 170 -340 L 170 0 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} /></g>
      <P f={f} id="cleoT" x={960} y={1010} s={0.78} look={EG.cleo} act="idle" crown="gold" />
      
      <Gold f={f} at={ev.last} x={960} y={150} text="THE LAST PHARAOH" size={100} />
    </EgFrame>
  );
};

// рассвет, пустыня: Имхотеп идёт со свитком — «то, чего никто не строил»
export const P2Begin: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Rays f={f} x={330} y={300} ang={25} spread={50} len={1900} n={7} c="#fff1c4" k={0.1} />
      <Outdoor f={f} t="dawn" id="p2b" horizon={620} pyr={false} />
      {[0, 1, 2].map((i) => <Block key={i} x={1300 + i * 170} y={880 - i * 10} w={150} h={80} marks />)}
      <P f={f} id="imh" x={walkX(300, f, 0.5)} y={1000} s={0.5} look={EG.scribe} act="walk" facing={1} hold={<Scroll s={0.9} />} holdName="scroll" />
      <Write f={f} at={12} x={960} y={200} text="something nobody had built before" size={70} color="#2a1408" halo="#fbe3b6" />
    </EgFrame>
  );
};
