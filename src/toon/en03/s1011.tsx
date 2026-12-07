// Ролик 3 — части 10–11: Египет забыл письменность (Филе, Розеттский камень, Шампольон); «время больше, чем кажется» + анонс.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, cl} from '../HepuTest';
import {Cue, ease01, pop, Counter} from '../kit';
import {Ev, mix} from '../en01/shots1';
import {Sil, Glow, Rays} from '../en02/light';
import {walkX, Look} from '../en02/people';
import {EgX as ChalkX} from './stage';
import {EG, GreatPyramid, Block, Palm, Boat, Sphinx, Pylon, Rosetta, Torch, SkyT, FarNile, Ground, PAL, Sea} from './egypt';
import {G, Tent, Reeds, Basket, WallDress, Brazier, Pottery} from './props3';
import {EgFrame, Outdoor, P, Hp, Hall, Split, PapyrusBg, Write, Gold, lightOf, torchLight, Lamp, Scroll, Dust, Hiero, Frame, OxfordHall, AztecTemple, IPhone, Bust} from './stage';
import {Crowned, MODERN} from './s12';
import {JawShot} from './s3';
import {EgEnd} from './ui3';

type Sh = {at: string | 0; n?: number; name: string; el: (e: (p: string, n?: number, off?: number) => number, len: number) => React.ReactNode};
const FRENCH: Look = {...EG.soldier};
const CHAMP: Look = {...EG.champ};
const PTOL5: Look = {...EG.prince, coat: '#fbf4e2'};

/* ===================== часть 10 ===================== */

export const P10Throne: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.65, tint: '#02020a', pools: [{x: 1240, y: 700, r: 600, c: '#ffa040', k: 0.6, flick: 0.06}]}} bg="#0c0806" vig="#000">
      <Hall f={f} id="p10t" wall="#8a6a48" floor="#3a2a1a" />
      <g transform="translate(900 980)"><path d="M -170 0 L -170 -340 L -120 -340 L -120 -180 L 120 -180 L 120 -340 L 170 -340 L 170 0 Z" fill="#a8802a" stroke={INK} strokeWidth={SW} /></g>
      <rect x={1180} y={740} width={120} height={240} fill="#6a4a30" stroke={INK} strokeWidth={SW} />
      <Lamp f={f} x={1225} y={740} s={1.3} />
      <Gold f={f} at={4} x={900} y={180} text="30 BC" size={110} />
    </EgFrame>
  );
};

export const P10Rome: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p10r" horizon={620} />
      <g transform="translate(960 380)"><path d="M 0 0 L 0 640" stroke="#6a4a26" strokeWidth={14} /><rect x={-110} y={10} width={220} height={150} fill="#a83a2a" stroke={INK} strokeWidth={6} /><path d="M -60 -10 C -40 -60 40 -60 60 -10 L 30 -20 L 0 -70 L -30 -20 Z" fill="#ffd45a" stroke={INK} strokeWidth={5} /><text y={110} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#ffd45a">SPQR</text></g>
      {[0, 1, 2, 3].map((i) => <P key={i} f={f + i * 5} id={`lg${i}`} x={300 + i * 180 + (i > 1 ? 820 : 0)} y={1020} s={0.46} look={{...EG.roman, coat: '#a83a2a', coatSh: '#7a2a1e'}} act="idle" facing={i < 2 ? 1 : -1} />)}
      <Write f={f} at={4} x={960} y={1010} text="a province of Rome" size={66} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

export const P10Temple: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 900}], 0.5)} bg="#2a1c10">
      <Hall f={f} id="p10tm" wall="#c09468" floor="#4a3420" />
      {[0, 1].map((i) => <P key={i} f={f + i * 11} id={`pr${i}`} x={700 + i * 520} y={1000} s={0.66} look={{...EG.scribe, hairStyle: 'band'}} act={i ? 'look' : 'point'} facing={i ? -1 : 1} />)}
      <g transform="translate(960 900)"><rect x={-50} y={-120} width={100} height={120} fill="#a8805a" stroke={INK} strokeWidth={5} />{Array.from({length: 5}, (_, i) => { const k = ((f + i * 14) % 70) / 70; return <circle key={i} cx={Math.sin(k * 6 + i) * 20} cy={-130 - k * 300} r={12 + k * 30} fill="#e8e0d0" opacity={0.5 * (1 - k)} />; })}</g>
      <Write f={f} at={4} x={960} y={160} text="the temples kept going" size={70} color="#fff4dc" halo="#2a1c10" />
    </EgFrame>
  );
};

// писцов всё меньше: 5 → 1
export const P10Fewer: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1000}], 0.45)} bg="#2a1c10">
      <Hall f={f} id="p10f" wall="#b48a60" floor="#4a3420" paint={false} />
      <Hiero x={200} y={300} n={40} seed="p10fw" s={1.3} c="#5a3a1a" />
      {[0, 1, 2, 3, 4].map((i) => { const out = i < 4 ? ease01(f, 6 + i * ((len - 20) / 4), 14 + i * ((len - 20) / 4)) : 0; return <g key={i} opacity={1 - out}><P f={f + i * 7} id={`sc${i}`} x={[300, 1620, 620, 1300, 960][i]} y={1000} s={0.6} look={EG.scribe} act="sit" hold={<Scroll s={0.8} open={1} />} holdName="scroll" /></g>; })}
      <Write f={f} at={4} x={960} y={160} text="fewer and fewer could read it" size={66} color="#fff4dc" halo="#2a1c10" />
    </EgFrame>
  );
};

// остров Филе в сумерках
export const P10Philae: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dusk', [{x: 960, y: 620, r: 700, c: '#ff9a60', k: 0.5}])} bg="#2a3466">
      <SkyT f={f} t="dusk" id="p10p" />
      {/* 26.11: дальние скалы Нубии, вода с отражением, колоннада на острове, лодка с парусом, камыш на переднем плане */}
      <path d="M -200 700 C 0 620 200 650 360 610 C 520 580 640 660 800 640 L 800 700 Z M 1200 700 C 1300 630 1500 600 1700 640 C 1850 610 2000 650 2200 620 L 2200 700 Z" fill="#5a4a6a" />
      <Sea f={f} t="dusk" y={700} id="p10ps" glitter={960} sails={false} />
      <path d="M 300 760 C 500 680 1400 680 1640 760 C 1400 820 500 820 300 760 Z" fill="#b88a62" stroke={INK} strokeWidth={SW} />
      <path d="M 360 790 C 600 850 1340 850 1580 790" fill="none" stroke="#ff9a60" strokeWidth={6} opacity={0.35} />
      {[1260, 1330, 1400, 1470].map((x, i) => <g key={x}><rect x={x - 14} y={560 + i * 6} width={28} height={180 - i * 6} fill="#d8bc84" stroke={INK} strokeWidth={4} /><path d={`M ${x - 22} ${560 + i * 6} L ${x + 22} ${560 + i * 6} L ${x + 18} ${544 + i * 6} L ${x - 18} ${544 + i * 6} Z`} fill="#3a7a6a" stroke={INK} strokeWidth={3} /></g>)}
      <path d="M 1240 548 L 1490 568" stroke={INK} strokeWidth={10} />
      <Pylon x={900} y={740} s={0.9} />
      {[420, 1580].map((x) => <Palm key={x} x={x} y={740} s={1.1} c="#2a3a2a" f={f} />)}
      <g transform={`translate(${walkX(240, f, 0.25)} 900) scale(0.55)`}><Boat f={f} x={0} y={0} s={1} load={null} /></g>
      <G x={1760} y={1100} s={1.1}><Reeds f={f} n={8} c="#2a3a2a" /></G><G x={120} y={1120} s={0.9}><Reeds f={f + 20} n={6} c="#2a3a2a" /></G>
      <Gold f={f} at={6} x={960} y={160} text="PHILAE" size={110} />
    </EgFrame>
  );
};

// последняя надпись: резчик, крупно
export const P10Last: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 760, y: 520, r: 800}], 0.5)} bg="#2a1c10">
      <SkyT f={f} t="dusk" id="p10ls" />
      <g transform="translate(960 1100) scale(2)"><Pylon x={0} y={0} s={1} carve={ease01(f, 4, len - 6)} flags={false} /></g>
      <path d="M -200 1060 C 400 1040 1400 1070 2200 1050 L 2200 1300 L -200 1300 Z" fill="#9a7a58" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 10}, (_, i) => <path key={`ch${i}`} d={`M ${560 + random(`lch${i}`) * 500} ${1080 + random(`lcy${i}`) * 60} l 14 -6 l 6 10 Z`} fill="#e4cc98" stroke={INK} strokeWidth={2} />)}
      <G x={1640} y={1100} s={0.9}><Basket fill="grain" /></G>
      <P f={f} id="carver" x={420} y={1180} s={0.9} look={{...EG.scribe, hairStyle: 'band'}} act="work" facing={1} />
      <Torch f={f} x={760} y={560} s={1.3} />
      {[0, 1, 2].map((i) => <Cue key={i} f={f} at={6 + i * 20} name="stone" vol={0.1} />)}
      <Gold f={f} at={4} x={1300} y={160} text="AD 394" size={120} />
      <Write f={f} at={18} x={1300} y={280} text="the last hieroglyphs" size={64} color="#2a1408" halo="#f4e8d0" />
    </EgFrame>
  );
};

// время идёт: песок заносит стену, 1400 лет
export const P10Sand: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 2, len - 4);
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p10s" />
      <FarNile f={f} t="sunset" y={640} />
      <path d="M -200 712 C 500 700 1300 720 2200 706 L 2200 1300 L -200 1300 Z" fill={mix(PAL.sunset.sand, '#ffffff', 0.08)} />
      <Pylon x={960} y={1000} s={1.4} />
      {/* 26.11: колонны, пальмы и поваленный обелиск тонут в песке вместе с храмом */}
      {[[340, 1.2], [1600, 1]].map(([x, s], i) => <Palm key={i} x={x} y={1000} s={s} c="#5a6a3a" f={f} />)}
      {[1340, 1440].map((x) => <g key={x} transform={`translate(${x} 1000)`}><rect x={-26} y={-300} width={52} height={300} fill="#d8bc84" stroke={INK} strokeWidth={5} /><path d="M -34 -300 L 34 -300 L 30 -326 L -30 -326 Z" fill="#3a7a6a" stroke={INK} strokeWidth={4} /></g>)}
      <g transform="translate(420 975) rotate(-4)"><rect x={-200} y={-30} width={400} height={60} fill="#c97a5a" stroke={INK} strokeWidth={5} /><path d="M 200 -30 L 250 0 L 200 30 Z" fill="#c97a5a" stroke={INK} strokeWidth={5} /></g>
      <path d={`M -200 ${1000 - 420 * k} C 400 ${980 - 460 * k} 1300 ${1000 - 380 * k} 2200 ${990 - 440 * k} L 2200 1300 L -200 1300 Z`} fill={PAL.sunset.sand} stroke={INK} strokeWidth={SW} />
      <Counter f={f} a={2} b={len - 4} from={0} to={1400} x={960} y={200} fmt={(v) => `${Math.round(v / 10) * 10} years`} size={100} tick={9999} />
    </EgFrame>
  );
};

// никто не может прочитать: путники чешут затылки, Хепу держит свиток вверх ногами
export const P10Puzzle: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#e9cf96">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#d8b888" />
      {Array.from({length: 6}, (_, r) => <Hiero key={r} x={80} y={160 + r * 90} n={46} seed={`pz${r}`} s={1.3} c={['#3a2410', '#8a2a1a'][r % 2]} />)}
      <path d="M -200 860 L 2200 860 L 2200 1300 L -200 1300 Z" fill="#b8925a" stroke={INK} strokeWidth={SW} />
      <P f={f} id="trav1" x={440} y={1060} s={0.66} look={{...EG.greek, coat: '#7a5a8a', coatSh: '#5a4068', trim: '#7a5a8a'}} act="scared" facing={1} />
      <P f={f} id="trav2" x={860} y={1060} s={0.66} look={{...EG.carter, coat: '#5a6a3a', coatSh: '#3a4a2a', trim: '#5a6a3a'}} act="look" facing={1} />
      <Hp f={f} x={1420} y={1080} s={0.7} act="look" hold={<g transform="rotate(180)"><Scroll s={1} open={1} /></g>} holdName="scroll" />
      <Write f={f} at={4} x={960} y={110} text="nobody could read them" size={74} color="#2a1408" halo="#f4e8d0" />
    </EgFrame>
  );
};

// ключ к чтению — из семьи Клеопатры
export const P10Key: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const p = pop(f, 6, 30, 9);
  return (
    <EgFrame f={f} light={{dark: 0.55, tint: '#05030a', pools: [{x: 960, y: 520, r: 700, c: '#ffd060', k: 0.8}]}} bg="#120c06" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2a1a" />
      <g transform="translate(1400 160)"><rect x={-200} y={0} width={400} height={540} fill="#2a4a6a" stroke="#d8a030" strokeWidth={20} /><g transform="translate(0 520)"><P f={f} id="keyC" x={0} y={0} s={0.6} look={EG.cleo} act="idle" crown="gold" /></g></g>
      {p > 0 && <g transform={`translate(700 540) rotate(-20) scale(${2.4 * p})`}><circle cx={-70} cy={0} r={46} fill="none" stroke="#ffd45a" strokeWidth={22} /><circle cx={-70} cy={0} r={46} fill="none" stroke={INK} strokeWidth={4} /><rect x={-26} y={-11} width={170} height={22} fill="#ffd45a" stroke={INK} strokeWidth={4} /><path d="M 100 11 L 100 50 M 130 11 L 130 40" stroke="#ffd45a" strokeWidth={18} /></g>}
      <Glow id="p10kg" x={700} y={540} r={360} c="#ffd060" k={0.6} />
      <Cue f={f} at={6} name="twinkle" vol={0.14} />
      <Write f={f} at={10} x={700} y={900} text="the key: Cleopatra's family" size={66} color="#ffd45a" halo="#120c06" />
    </EgFrame>
  );
};

// 1799: французские солдаты копают у форта
export const P10Soldiers: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p10so" />
      <FarNile f={f} t="sunset" y={640} pyramids={false} />
      <Ground t="sunset" y={680} id="p10so" />
      <path d="M 1100 700 L 1100 420 L 1900 420 L 1900 700 Z" fill="#c8a070" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={1100 + i * 100} y={380} width={50} height={40} fill="#c8a070" stroke={INK} strokeWidth={5} />)}
      {/* 26.11: кладка форта, ворота, бойницы, лагерь: палатки, ящики, бочки, пушка, пальмы */}
      {Array.from({length: 5}, (_, r) => <path key={`fr${r}`} d={`M 1100 ${470 + r * 50} L 1900 ${470 + r * 50}`} stroke="#a8804e" strokeWidth={3} />)}
      {[1220, 1380, 1700, 1820].map((x) => <rect key={`lp${x}`} x={x - 8} y={470} width={16} height={40} fill="#3a2414" />)}
      <path d="M 1560 700 L 1560 580 C 1560 540 1640 540 1640 580 L 1640 700 Z" fill="#3a2414" stroke={INK} strokeWidth={6} />
      <Palm x={1000} y={700} s={1.1} c="#4a5a2a" f={f} />
      <G x={180} y={760} s={0.8}><Tent c="#f0e6d0" /></G><G x={1000} y={780} s={0.6}><Tent c="#e8dcc0" /></G>
      {[[1260, 860], [1340, 880], [1300, 820]].map(([x, y], i) => <g key={`bx${i}`} transform={`translate(${x} ${y})`}><rect x={-40} y={-60} width={80} height={60} fill="#a8804e" stroke={INK} strokeWidth={5} /><path d="M -40 -60 L 40 0 M 40 -60 L -40 0" stroke="#7a5228" strokeWidth={4} /></g>)}
      <g transform="translate(1600 900)"><rect x={-40} y={-50} width={240} height={56} rx={26} fill="#3a3a3a" stroke={INK} strokeWidth={6} transform="rotate(-10)" /><circle cx={0} cy={10} r={50} fill="#7a5228" stroke={INK} strokeWidth={6} /><circle cx={0} cy={10} r={10} fill={INK} />{[[-90, 40], [-60, 44], [-75, 22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={16} fill="#2a2a2a" stroke={INK} strokeWidth={3} />)}</g>
      <path d="M 1500 420 L 1500 220" stroke={INK} strokeWidth={8} /><g transform="translate(1500 220)">{['#2a4a9a', '#f4f0e6', '#c8402a'].map((c, i) => <rect key={i} x={i * 50} y={0} width={50} height={90} fill={c} stroke={INK} strokeWidth={4} />)}</g>
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`fr${i}`} x={500 + i * 300} y={1020} s={0.56} look={FRENCH} act="work" facing={i ? -1 : 1} />)}
      <g transform="translate(650 1030) rotate(-6) scale(0.5)"><Rosetta x={0} y={0} /></g>
      {[0, 1].map((i) => <Cue key={i} f={f} at={8 + i * 24} name="crunch" vol={0.1} />)}
      <Gold f={f} at={4} x={560} y={170} text="1799" size={120} />
    </EgFrame>
  );
};

// камень крупно: три полосы надписей с подписями
export const P10Stone: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.45, tint: '#02030a', pools: [{x: 760, y: 540, r: 800, c: '#fff1c4', k: 0.6}]}} bg="#14182a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#22283a" />
      <g transform="translate(760 1000) scale(2.4)"><Rosetta x={0} y={0} /></g>
      {[['hieroglyphs', ev.hi, 330], ['Greek', ev.gr, 790]].map(([t, at, y]) => <g key={t as string} opacity={ease01(f, at as number, (at as number) + 8)}><path d={`M 1150 ${y} L 1300 ${y}`} stroke="#ffd45a" strokeWidth={6} /><Write f={f} at={at as number} x={1320} y={y as number} text={t as string} size={70} color="#ffd45a" halo="#14182a" anchor="start" rot={0} /></g>)}
      <Write f={f} at={4} x={960} y={110} text="the same decree, twice" size={66} color="#fff4dc" halo="#14182a" />
    </EgFrame>
  );
};

export const P10Title: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.6, tint: '#02030a', pools: [{x: 960, y: 620, r: 700, c: '#ffe8a0', k: 0.7}]}} bg="#0a0c18" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#14182a" />
      <path d="M 660 1300 L 720 940 L 1200 940 L 1260 1300 Z" fill="#2a2a38" stroke={INK} strokeWidth={SW} />
      <g transform="translate(960 940) scale(1.5)"><Rosetta x={0} y={0} glow={1} /></g>
      <Gold f={f} at={4} x={960} y={130} text="THE ROSETTA STONE" size={110} />
    </EgFrame>
  );
};

// Птолемей V: указ высекают при нём
export const P10PtolV: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 760, y: 520, r: 900}], 0.4)} bg="#3a2a1a">
      <Hall f={f} id="p10pv" wall="#b89068" floor="#5a3e28" />
      <g transform="translate(700 960)"><path d="M -150 0 L -150 -300 L -110 -300 L -110 -160 L 110 -160 L 110 -300 L 150 -300 L 150 0 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} /></g>
      <P f={f} id="p5" x={700} y={1000} s={0.62} look={PTOL5} act="point" facing={1} crown="double" />
      <g transform="translate(1400 1000) scale(0.9)"><Rosetta x={0} y={0} /></g>
      <P f={f} id="p5c" x={1700} y={1020} s={0.56} look={EG.w3} act="work" facing={-1} />
      <Gold f={f} at={4} x={960} y={150} text="PTOLEMY V · 196 BC" size={90} />
    </EgFrame>
  );
};

// родословная: Птолемей V … Клеопатра
export const P10Tree: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 6, 30);
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p10tr" />
      <path d={`M 360 540 L ${360 + 1200 * k} 540`} stroke="#8a2a1a" strokeWidth={8} strokeDasharray="20 10" />
      {[0, 1, 2].map((i) => <g key={i} opacity={ease01(f, 8 + i * 8, 14 + i * 8)}><circle cx={700 + i * 260} cy={540} r={20} fill="#8a2a1a" stroke={INK} strokeWidth={4} /></g>)}
      <g transform="translate(360 540)"><circle r={150} fill="#2a4a6a" stroke="#6a4a24" strokeWidth={14} /><g transform="translate(0 130)"><P f={0} id="trP5" x={0} y={0} s={0.3} look={PTOL5} act="idle" /></g></g>
      <g transform="translate(1560 540)" opacity={k}><circle r={170} fill="#2a4a6a" stroke="#d8a030" strokeWidth={16} /><g transform="translate(0 150)"><P f={f} id="trC" x={0} y={0} s={0.34} look={EG.cleo} act="idle" crown="gold" /></g></g>
      <Write f={f} at={4} x={360} y={800} text="Ptolemy V" size={60} rot={0} sound={false} />
      <Write f={f} at={24} x={1560} y={820} text="Cleopatra" size={60} rot={0} sound={false} />
      <Write f={f} at={10} x={960} y={200} text="one of Cleopatra's ancestors" size={66} color="#8a2a1a" rot={0} />
    </EgFrame>
  );
};

// Шампольон ночью за столом
export const P10Champ: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.6, tint: '#02030a', pools: [{x: 1080, y: 600, r: 700, c: '#ffb050', k: 0.7, flick: 0.06}]}} bg="#0c0c18" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a3a52" />
      <rect x={1240} y={160} width={420} height={500} fill="#1c2a50" stroke={INK} strokeWidth={SW} /><circle cx={1520} cy={280} r={36} fill="#fff1c4" /><path d="M 1450 160 L 1450 660 M 1240 410 L 1660 410" stroke="#5a4a3a" strokeWidth={14} />
      <path d="M 300 820 L 1500 820 L 1500 860 L 300 860 Z" fill="#6a4a30" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${520 + i * 110} 810) rotate(${(i - 3) * 6})`}><rect x={-50} y={-70} width={100} height={70} fill="#f4ecd8" stroke={INK} strokeWidth={4} /><Hiero x={-36} y={-36} n={2} seed={`ch${i}`} s={0.6} c="#3a2410" /></g>)}
      <P f={f} id="champ" x={720} y={1060} s={0.7} look={CHAMP} act="look" facing={1} />
      <g transform="translate(1100 820)"><rect x={-12} y={-80} width={24} height={80} fill="#fff4dc" stroke={INK} strokeWidth={4} /><path d={`M 0 -80 C 14 -104 ${10 + Math.sin(f / 3) * 3} -120 0 -130 C -10 -114 -12 -98 0 -80 Z`} fill="#ffb347" stroke={INK} strokeWidth={3} /></g>
      <Gold f={f} at={4} x={560} y={170} text="1822" size={120} />
      <Write f={f} at={ev.ch} x={560} y={290} text="Champollion" size={70} color="#fff4dc" halo="#0c0c18" />
    </EgFrame>
  );
};

// «Я понял!» — бумаги летят
export const P10Eureka: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.45, tint: '#02030a', pools: [{x: 960, y: 560, r: 900, c: '#ffd060', k: 0.7}]}} bg="#0c0c18" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a3a52" />
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#4a3a2a" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 10}, (_, i) => { const k = cl(f, 4 + i, 50 + i * 2, 0, 1); return <g key={i} transform={`translate(${960 + Math.cos(i * 0.9) * k * 700} ${700 - Math.sin(i * 1.3 + 0.4) * k * 500 + k * k * 300}) rotate(${k * 300 * (i % 2 ? 1 : -1)})`}><rect x={-50} y={-35} width={100} height={70} fill="#f4ecd8" stroke={INK} strokeWidth={4} /></g>; })}
      <P f={f} id="champE" x={960} y={1060} s={0.82} look={CHAMP} act="dance" mood="happy" />
      <Cue f={f} at={4} name="tada" vol={0.14} />
      <Gold f={f} at={6} x={960} y={170} text={'"I\'VE GOT IT!"'} size={110} />
    </EgFrame>
  );
};

/* ===================== часть 11 ===================== */

// Хепу держит одну картинку
export const P11Squeeze: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1000}], 0.35)} bg="#3a2a1a">
      <WallDress c="#8a6a48" floorY={960} id="p11sq" />
      {[300, 1660].map((x) => <G key={x} x={x} y={1010} s={1}><Brazier f={f} /></G>)}
      <Frame x={660} y={200} w={600} h={420} id="p11sq"><SkyT f={0} t="sunset" id="p11sqs" /><GreatPyramid cx={960} base={620} w={420} h={260} casing={false} t="sunset" shadow={false} /></Frame>
      <Hp f={f} x={380} y={1240} s={1} act="point" facing={1} />
      <Write f={f} at={4} x={1300} y={900} text="one picture?" size={80} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// коллаж: пирамиды, фараоны, Клеопатра — всё сразу
export const P11Collage: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p11c" />
      <Frame x={260} y={120} w={1400} h={820} id="p11cf" paper="#ffb070">
        <g transform="translate(260 120) scale(0.73)">
          <SkyT f={f} t="sunset" id="p11cs" /><Ground t="sunset" y={700} id="p11cs" />
          {pop(f, ev.pyr) > 0 && <GreatPyramid cx={960} base={760} w={900} h={520} casing={false} t="sunset" />}
          {pop(f, ev.ph) > 0 && <g><P f={f} id="clph" x={500} y={1040} s={0.6} look={EG.prince} act="point" facing={1} crown="nemes" /></g>}
          {pop(f, ev.cleo) > 0 && <g><P f={f} id="clcl" x={1420} y={1040} s={0.6} look={EG.cleo} act="wave" facing={-1} crown="gold" /></g>}
        </g>
      </Frame>
      {[ev.pyr, ev.ph, ev.cleo].map((a, i) => <Cue key={i} f={f} at={a} name={['pop_a', 'pop_b', 'pop_c'][i]} vol={0.12} />)}
      <Write f={f} at={ev.once} x={960} y={1010} text="all at once" size={70} color="#8a2a1a" rot={0} />
    </EgFrame>
  );
};

// растянутая шкала: огромные расстояния
export const P11Stretch: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, 34);
  const X = (y: number) => 960 + (140 + ((y + 2600) / 4650) * 1640 - 960) * (0.12 + 0.88 * k);
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p11s" />
      <path d={`M ${X(-2600)} 560 L ${X(2000)} 560`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {[[-2560, 'pyramids'], [-1330, 'Tutankhamun'], [-69, 'Cleopatra'], [2007, 'iPhone']].map(([y, t]) => <g key={t as string} opacity={cl(k, 0.5, 0.9, 0, 1)}><circle cx={X(y as number)} cy={560} r={18} fill="#8a2a1a" stroke={INK} strokeWidth={5} /><text x={X(y as number)} y={640} textAnchor="middle" fontFamily="'Patrick Hand', 'Comic Sans MS'" fontWeight={700} fontSize={44} fill="#2a1408">{t}</text></g>)}
      <Cue f={f} at={4} name="swish" vol={0.12} />
      <Gold f={f} at={20} x={960} y={300} text="THE DISTANCES ARE HUGE" size={90} />
    </EgFrame>
  );
};

// римские туристы у пирамиды
export const P11Romans: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p11r" horizon={620} pyr={false} />
      <GreatPyramid cx={1260} base={820} w={1000} h={560} casing />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 7} id={`rt${i}`} x={300 + i * 190} y={1040} s={0.56} look={[EG.roman, EG.romanW, {...EG.roman, beard: 'none' as const}][i]} act={i === 1 ? 'point' : i ? 'look' : 'clap'} facing={1} />)}
      <Write f={f} at={4} x={1260} y={160} text="Roman tourists" size={76} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

export const P11Older: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <Split id="p11o" k={ease01(f, ev.us - 6, ev.us + 4)} left={<g>
        <SkyT f={f} t="noon" id="p11ol" /><Ground t="noon" y={700} id="p11ol" />
        <GreatPyramid cx={320} base={760} w={500} h={330} casing={false} shadow={false} />
        <P f={f} id="romO" x={720} y={1060} s={0.6} look={EG.roman} act="look" facing={-1} />
        <Gold f={f} at={4} x={480} y={170} text="2,600+ years" size={76} />
      </g>} right={<g>
        <rect x={900} y={-200} width={1300} height={1500} fill="#dfe6ee" />
        <path d="M 900 760 L 2200 760 L 2200 1300 L 900 1300 Z" fill="#c8ccd4" stroke={INK} strokeWidth={SW} />
        <rect x={1180} y={600} width={220} height={160} fill="#ece8e0" stroke={INK} strokeWidth={SW} />
        <g transform="translate(1290 600) scale(0.9)"><Bust wreath /></g>
        <P f={f} id="usO" x={1700} y={1060} s={0.6} look={MODERN} act="look" facing={-1} />
        <Gold f={f} at={ev.us + 4} x={1440} y={170} text="~2,070 years" size={76} />
      </g>} />
    </EgFrame>
  );
};

// Сфинкс без носа (крупно)
export const P11Nose: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p11n" />
      <g transform="translate(560 2000) scale(3.6)"><Sphinx x={0} y={0} s={1} stele={false} /></g>
      <circle cx={1170} cy={1070} r={10} fill="none" />
      <Write f={f} at={4} x={1500} y={200} text="the missing nose" size={76} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// солдаты Наполеона с пушкой — миф
export const P11Napoleon: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p11np" />
      <Ground t="sunset" y={700} id="p11np" />
      <Sphinx x={1300} y={1000} s={0.9} stele={false} t="sunset" />
      <g transform="translate(560 960)"><rect x={-40} y={-60} width={300} height={70} rx={30} fill="#3a3a3a" stroke={INK} strokeWidth={6} transform="rotate(-12)" /><circle cx={0} cy={20} r={60} fill="#7a5228" stroke={INK} strokeWidth={6} /><circle cx={0} cy={20} r={12} fill={INK} /></g>
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`np${i}`} x={240 + i * 160} y={1040} s={0.5} look={FRENCH} act={i ? 'point' : 'idle'} facing={1} />)}
      <Write f={f} at={4} x={760} y={170} text="blame Napoleon's soldiers?" size={70} color="#fff4dc" halo="#5a2a40" />
      <ChalkX f={f} at={len - 26} x={760} y={760} s={3} />
    </EgFrame>
  );
};

// рисунок Нордена 1737: Сфинкс уже без носа
export const P11Norden: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 1000, c: '#fff1c4'}], 0.3)} bg="#3a2a1a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#6a4a30" />
      <rect x={360} y={140} width={1200} height={780} fill="#f2e6c8" stroke={INK} strokeWidth={SW} transform="rotate(-2 960 530)" />
      <g transform="translate(980 800) scale(0.95) rotate(-2)" opacity={0.85}><g style={{filter: 'grayscale(1)'}}><Sphinx x={0} y={0} s={1} stele={false} t="noon" /></g></g>
      <circle cx={1140} cy={540} r={60} fill="none" stroke="#c8402a" strokeWidth={8} opacity={ease01(f, ev.nose, ev.nose + 8)} />
      <Gold f={f} at={6} x={600} y={240} text="1737" size={110} />
      <Write f={f} at={16} x={760} y={980} text="drawn decades before Napoleon" size={60} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// Луна: высадка 1969
export const P11Moon: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.2, tint: '#000', pools: [{x: 1500, y: 260, r: 600, c: '#7ab8ff', k: 0.5}]}} bg="#05060c" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#05060c" />
      {Array.from({length: 70}, (_, i) => <circle key={i} cx={random(`ms${i}`) * 1920} cy={random(`my${i}`) * 700} r={1.5 + random(`mr${i}`) * 2.5} fill="#fff" opacity={0.7} />)}
      <g transform="translate(1500 260)"><circle r={130} fill="#3a7ab8" stroke={INK} strokeWidth={6} /><path d="M -80 -40 C -40 -80 20 -60 30 -20 C 40 20 -20 40 -60 20 Z M 40 40 C 80 30 100 60 70 90 C 40 90 30 60 40 40 Z" fill="#5aa86a" /></g>
      <path d="M -200 800 C 400 760 1400 820 2200 780 L 2200 1300 L -200 1300 Z" fill="#b8b8c0" stroke={INK} strokeWidth={SW} />
      {[[300, 900, 60], [1200, 1000, 90], [1700, 880, 40]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.3} fill="#9a9aa4" stroke={INK} strokeWidth={4} />)}
      <g transform="translate(860 820)"><path d="M 0 0 L 0 -300" stroke="#e8e8e8" strokeWidth={8} /><g transform="translate(0 -300)">{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={0} y={i * 20} width={180} height={20} fill={i % 2 ? '#f4f4f4' : '#c8402a'} />)}<rect x={0} y={0} width={80} height={80} fill="#2a4a9a" /></g></g>
      <g transform="translate(1100 840)"><ellipse cx={0} cy={-170} rx={70} ry={74} fill="#f4f4f4" stroke={INK} strokeWidth={6} /><ellipse cx={8} cy={-170} rx={44} ry={40} fill="#c8a040" stroke={INK} strokeWidth={5} /><path d="M -70 -110 L -80 -10 L 80 -10 L 70 -110 Z" fill="#f4f4f4" stroke={INK} strokeWidth={6} /><path d="M -50 -10 L -50 40 M 50 -10 L 50 40" stroke="#f4f4f4" strokeWidth={34} /></g>
      <Gold f={f} at={4} x={560} y={180} text="1969" size={120} />
      <Write f={f} at={14} x={560} y={300} text="closer to Cleopatra than the pyramids!" size={52} color="#fff4dc" halo="#05060c" />
    </EgFrame>
  );
};

// достроенная пирамида на рассвете
export const P11Done: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Rays f={f} x={330} y={300} ang={25} spread={50} len={1900} n={7} c="#fff1c4" k={0.12} />
      <Outdoor f={f} t="dawn" id="p11d" horizon={680} pyr={false} />
      <GreatPyramid cx={1100} base={920} w={1200} h={680} casing />
      <Write f={f} at={4} x={520} y={200} text="the pyramid is finished..." size={64} color="#2a1408" halo="#fbe3b6" />
    </EgFrame>
  );
};

// остров Врангеля — тушью на папирусе (воспоминание о прошлом ролике)
const MammothInk: React.FC<{x: number; y: number; s?: number; flip?: boolean}> = ({x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="none" stroke="#3a2410" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M -120 0 C -140 -80 -100 -160 -10 -170 C 60 -176 110 -150 130 -110 C 150 -80 150 -40 140 -10" />
    <path d="M 130 -110 C 170 -100 190 -60 180 -20 C 176 10 190 40 200 50" />
    <path d="M 150 -40 C 200 -40 230 -70 220 -100" />
    <path d="M -100 0 L -100 60 M -50 10 L -50 60 M 60 10 L 60 60 M 110 0 L 110 60" />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${-100 + i * 36} -150 l -6 30`} strokeWidth={4} />)}
  </g>
);
export const P11Wrangel: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <Split id="p11w" left={<g>
        <SkyT f={f} t="dawn" id="p11wl" /><Ground t="dawn" y={720} id="p11wl" />
        <GreatPyramid cx={480} base={860} w={700} h={460} casing t="dawn" />
        <Gold f={f} at={4} x={480} y={180} text="≈ 2560 BC" size={76} />
      </g>} right={<g>
        <PapyrusBg id="p11wr" />
        <path d="M 1060 760 C 1200 660 1500 640 1760 700 C 1820 760 1700 860 1500 870 C 1300 880 1100 860 1060 760 Z" fill="#e8f0f4" stroke="#3a2410" strokeWidth={6} />
        <MammothInk x={1300} y={760} s={0.6} /><MammothInk x={1560} y={780} s={0.5} flip />
        <Write f={f} at={8} x={1440} y={220} text="mammoths on" size={64} rot={0} />
        <Write f={f} at={20} x={1440} y={320} text="Wrangel Island" size={64} color="#3a5a8a" rot={0} />
      </g>} />
    </EgFrame>
  );
};

// анонс: Оксфорд старше империи ацтеков
export const P11Next: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 760, y: 600, r: 800}], 0.5)} bg="#120c06">
      <Hall f={f} id="p11nx" wall="#a8805a" floor="#4a3420" />
      <Hp f={f} x={760} y={1260} s={1.05} act="point" />
      <Write f={f} at={6} x={1400} y={420} text="next time..." size={90} color="#ffd45a" halo="#120c06" />
    </EgFrame>
  );
};
export const P11Oxford: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <Split id="p11ox" k={ease01(f, ev.az - 6, ev.az + 4)} left={<g>
        <SkyT f={f} t="noon" id="p11oxl" />
        {/* 26.11: холмы, деревья, дорожка, студенты в мантиях */}
        <path d="M -200 860 C 0 760 300 780 500 800 C 700 770 860 790 960 780 L 960 860 Z" fill="#6a8a4a" />
        <path d="M -200 860 L 960 860 L 960 1300 L -200 1300 Z" fill="#7a9a4a" stroke={INK} strokeWidth={SW} />
        <OxfordHall x={480} y={860} s={0.95} />
        {[[60, 1], [880, 0.85]].map(([x, s], i) => <g key={i} transform={`translate(${x} 880) scale(${s})`}><path d="M -10 0 L -8 -120 L 8 -120 L 10 0 Z" fill="#6a4a2a" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-170} r={80} fill="#4a7a3a" stroke={INK} strokeWidth={5} /><circle cx={-40} cy={-140} r={50} fill="#5a8a44" stroke={INK} strokeWidth={5} /><circle cx={34} cy={-200} r={44} fill="#5a8a44" /></g>)}
        <path d="M 440 860 L 520 860 L 640 1300 L 320 1300 Z" fill="#c8b890" />
        {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`ox${i}`} x={250 + i * 470} y={1040} s={0.4} look={{...EG.champ, coat: '#1a1a24', coatSh: '#0e0e16', trim: '#1a1a24'}} act={i ? 'look' : 'talk'} facing={i ? -1 : 1} />)}
        <Gold f={f} at={4} x={480} y={160} text="OXFORD · 1096" size={76} />
      </g>} right={<g>
        <SkyT f={f} t="sunset" id="p11oxr" />
        {/* 26.11: вулканы, озеро Тескоко, каноэ, кукуруза */}
        <path d="M 960 760 L 1160 560 L 1220 580 L 1400 760 Z M 1560 760 L 1720 600 L 1780 610 L 1960 760 Z" fill="#8a6a7a" opacity={0.7} />
        <path d="M 1160 560 L 1190 600 L 1220 580 Z M 1720 600 L 1750 630 L 1780 610 Z" fill="#fff4ec" />
        <path d="M 960 760 L 2200 760 L 2200 860 L 960 860 Z" fill="#5a8ab0" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${1000 + i * 260} ${790 + (i % 2) * 30} q 24 -8 48 0`} stroke="#ffd0a0" strokeWidth={4} fill="none" />)}
        <g transform={`translate(${walkX(1060, f, 0.2)} 820)`}><path d="M -60 0 C -40 14 40 14 60 0 Z" fill="#6a4a26" stroke={INK} strokeWidth={4} /></g>
        <path d="M 960 860 L 2200 860 L 2200 1300 L 960 1300 Z" fill="#c8a878" stroke={INK} strokeWidth={SW} />
        <AztecTemple x={1440} y={860} s={0.9} />
        {[1040, 1100, 1780, 1840].map((x, i) => <G key={x} x={x} y={900 + (i % 2) * 20} s={0.5}><Reeds f={f + i * 7} n={4} c="#7a9a3a" /></G>)}
        <Gold f={f} at={ev.az + 4} x={1440} y={160} text="AZTECS · 1428" size={76} />
      </g>} />
    </EgFrame>
  );
};

export const PARTS1011 = (): Sh[][] => [[
  {at: 0, name: 'пустой трон', el: () => <P10Throne ev={{}} />},
  {at: 'egypt became', name: 'провинция Рима', el: () => <P10Rome ev={{}} />},
  {at: 'the temples kept', name: 'храм', el: () => <P10Temple ev={{}} />},
  {at: 'but fewer', name: 'писцов меньше', el: (_, len) => <P10Fewer ev={{}} len={len} />},
  {at: 'the last known', name: 'Филе', el: () => <P10Philae ev={{}} />},
  {at: 'in the year 394', name: 'последняя надпись', el: (_, len) => <P10Last ev={{}} len={len} />},
  {at: 'after that', name: 'песок', el: (_, len) => <P10Sand ev={{}} len={len} />},
  {at: 'nobody on earth', name: 'никто не читает', el: () => <P10Puzzle ev={{}} />},
  {at: "and here's the final", name: 'финальная челюсть', el: (e) => <JawShot ev={{jaw: e('final')}} n={7} t="night" text="THE FINAL JAW-DROPPER" />},
  {at: 'the key to', name: 'ключ', el: () => <P10Key ev={{}} />},
  {at: 'in 1799', name: '1799', el: () => <P10Soldiers ev={{}} />},
  {at: 'with the same', name: 'камень крупно', el: (e) => <P10Stone ev={{hi: e('hieroglyphs', 2), gr: e('in greek')}} />},
  {at: 'the rosetta', name: 'Розеттский камень', el: () => <P10Title ev={{}} />},
  {at: 'it was carved under', name: 'Птолемей V', el: () => <P10PtolV ev={{}} />},
  {at: "one of cleopatra's", name: 'родословная', el: () => <P10Tree ev={{}} />},
  {at: 'in 1822', name: 'Шампольон', el: (e) => <P10Champ ev={{ch: e('champollion')}} />},
  {at: 'finally cracked', name: 'эврика', el: () => <P10Eureka ev={{}} />},
], [
  {at: 0, name: 'одна картинка', el: () => <P11Squeeze ev={{}} />},
  {at: 'pyramids pharaohs', name: 'коллаж', el: (e) => <P11Collage ev={{pyr: e('pyramids'), ph: e('pharaohs'), cleo: e('cleopatra', 1), once: e('all at once')}} />},
  {at: 'but the distances', name: 'шкала растянута', el: () => <P11Stretch ev={{}} />},
  {at: 'the romans were', name: 'римские туристы', el: () => <P11Romans ev={{}} />},
  {at: 'older to them', name: 'старше для них', el: (e) => <P11Older ev={{us: e('is to us')}} />},
  {at: 'even the story', name: 'нос', el: () => <P11Nose ev={{}} />},
  {at: 'people love', name: 'Наполеон', el: (_, len) => <P11Napoleon ev={{}} len={len} />},
  {at: 'but drawings', name: 'рисунок 1737', el: (e) => <P11Norden ev={{nose: e('without a nose')}} />},
  {at: 'cleopatra was even', name: 'Луна', el: () => <P11Moon ev={{}} />},
  {at: 'and as you', name: 'достроена', el: () => <P11Done ev={{}} />},
  {at: 'there were still', name: 'Врангель', el: () => <P11Wrangel ev={{}} />},
  {at: 'next time', name: 'анонс', el: () => <P11Next ev={{}} />},
  {at: 'oxford university', name: 'Оксфорд и ацтеки', el: (e) => <P11Oxford ev={{az: e('aztec')}} />},
  {at: 'this is jawdrop', name: 'финал', el: (e, len) => <EgEnd ev={{closed: e('jaw closed')}} len={len} />},
]];
