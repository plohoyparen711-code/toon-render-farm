// Ролик 3 — части 4–5: дневник Мерера; сияющая пирамида, гранит из Асуана, самое высокое здание, облицовка ушла на Каир.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, cl} from '../HepuTest';
import {Cue, ease01, pop, Counter} from '../kit';
import {Ev, mix} from '../en01/shots1';
import {Sil, Glow, Rays} from '../en02/light';
import {walkX} from '../en02/people';
import {EG, GreatPyramid, Block, Sledge, Palm, Jar, Boat, Papyrus, SkyT, FarNile, Ground, PAL, GRANITE, Torch, Sea} from './egypt';
import {EgFrame, Outdoor, P, Hp, Hall, Split, PapyrusBg, Write, Gold, lightOf, torchLight, Lamp, Scroll, Dust, Frame, Hiero, Cathedral, Mosque, Sarcophagus, Bust, EgArm} from './stage';
import {Crowned, MODERN, RomeRuins} from './s12';
import {JawShot} from './s3';
import {G, Rock, Basket, Pottery, Tent, Reeds, Scaffold} from './props3';

type Sh = {at: string | 0; n?: number; name: string; el: (e: (p: string, n?: number, off?: number) => number, len: number) => React.ReactNode};

// побережье Красного моря: скалы с галереями-складами
const RedSea: React.FC<{f: number; t?: 'noon' | 'sunset'}> = ({f, t = 'noon'}) => (
  <g>
    <SkyT f={f} t={t} id="rs" />
    {/* 26.11: дальние горы Синая, море с волнами, слоистая скала с галереями, раскоп: палатка, вешки, ящики, якоря */}
    <path d="M 900 610 L 1100 540 L 1240 580 L 1420 520 L 1640 570 L 1820 530 L 2200 580 L 2200 620 L 900 620 Z" fill="#b89aa8" opacity={0.6} />
    <Sea f={f} t={t} y={610} id="rssea" />
    <path d="M -200 1300 L -200 520 C 200 470 500 540 760 500 C 900 480 1000 560 1080 700 C 1200 820 1600 860 2200 880 L 2200 1300 Z" fill="#d8a870" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2].map((i) => <path key={`ly${i}`} d={`M -200 ${570 + i * 70} C 200 ${540 + i * 70} 500 ${590 + i * 70} ${780 + i * 60} ${560 + i * 75}`} stroke="#e8c090" strokeWidth={8} fill="none" />)}
    <path d="M 760 500 C 900 480 1000 560 1080 700 C 1200 820 1600 860 2200 880 L 2200 900 C 1600 880 1200 850 1060 740 Z" fill="#b88850" opacity={0.6} />
    {[[140, 640], [340, 620], [540, 630]].map(([x, y], i) => <g key={i}><path d={`M ${x - 50} ${y + 80} L ${x - 50} ${y} C ${x - 50} ${y - 50} ${x + 50} ${y - 50} ${x + 50} ${y} L ${x + 50} ${y + 80} Z`} fill="#3a2414" stroke={INK} strokeWidth={6} /><path d={`M ${x - 60} ${y + 80} L ${x + 60} ${y + 80}`} stroke="#8a6a3a" strokeWidth={8} /></g>)}
    {[[260, 760], [470, 770]].map(([x, y], i) => <g key={`an${i}`} transform={`translate(${x} ${y}) rotate(${i ? 12 : -8})`}><path d="M -40 0 L 40 0 L 30 -60 L -30 -60 Z" fill="#a89a8a" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-44} r={10} fill="#3a2414" /></g>)}
    <path d="M -200 860 C 400 830 900 900 2200 960 L 2200 1300 L -200 1300 Z" fill="#e6c58a" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 12}, (_, i) => <path key={`sg${i}`} d={`M ${random(`rsg${i}`) * 2000 - 40} ${900 + random(`rsgy${i}`) * 340} q 30 -6 60 0`} stroke="#cfa868" strokeWidth={5} fill="none" />)}
    <g transform="translate(860 930) scale(0.8)"><Tent c="#e8e4d8" /></g>
    {[700, 1040, 1180].map((x, i) => <g key={`vh${i}`}><path d={`M ${x} ${900 + i * 10} L ${x} ${800 + i * 10}`} stroke="#6a4a26" strokeWidth={6} /><path d={`M ${x} ${800 + i * 10} L ${x + 30} ${808 + i * 10} L ${x} ${816 + i * 10}`} fill="#d9472b" /></g>)}
    {[[1680, 1060], [1760, 1080], [1720, 1020]].map(([x, y], i) => <g key={`bx${i}`} transform={`translate(${x} ${y})`}><rect x={-44} y={-50} width={88} height={50} fill="#c8a070" stroke={INK} strokeWidth={5} /><path d="M -44 -30 L 44 -30" stroke="#8a6a3a" strokeWidth={3} /></g>)}
  </g>
);

export const P4Names: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#e9cf96">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e9cf96" />
      {[0, 1, 2].map((r) => <path key={r} d={`M -200 ${330 + r * 300} L 2200 ${330 + r * 300}`} stroke="#c4a46c" strokeWidth={8} />)}
      {[[300, 180], [900, 480], [1400, 200], [600, 780], [1500, 760]].map(([x, y], i) => <g key={i}><rect x={x - 20} y={y - 50} width={330} height={110} rx={55} fill="none" stroke="#b8402a" strokeWidth={8} /><Hiero x={x + 20} y={y + 4} n={7} seed={`nm${i}`} s={1.1} c="#b8402a" w={6} /></g>)}
      <Write f={f} at={4} x={960} y={1000} text="we have their names..." size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

export const P4Diary: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.6, tint: '#050302', pools: [{x: 960, y: 560, r: 700, c: '#ffd890', k: 0.7}]}} bg="#120c06" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2a1c10" />
      {/* 26.11: стол писца: доска, палитра с краской, тростниковые перья, кувшин, лампа */}
      <path d="M -200 700 L 2200 700 L 2200 1300 L -200 1300 Z" fill="#4a3220" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 6}, (_, i) => <path key={`wd${i}`} d={`M -200 ${760 + i * 90} L 2200 ${740 + i * 90}`} stroke="#3a2618" strokeWidth={4} />)}
      <g transform="translate(360 900) rotate(-12)"><rect x={-110} y={-24} width={220} height={48} rx={8} fill="#c8a070" stroke={INK} strokeWidth={5} /><circle cx={-60} cy={0} r={12} fill="#1a1412" /><circle cx={-24} cy={0} r={12} fill="#b8402a" /><path d="M 10 -6 L 100 -6 M 10 8 L 96 8" stroke="#6a5a3a" strokeWidth={6} /></g>
      <g transform="translate(1600 940)"><Jar x={0} y={0} s={1.1} c="#b86a3a" /></g>
      <Lamp f={f} x={1500} y={760} s={1.2} />
      <g transform="translate(960 560) rotate(-6)"><Papyrus x={0} y={0} s={2.4} open={ease01(f, 4, 26)} /></g>
      <Cue f={f} at={4} name="rustle" vol={0.14} />
      <Gold f={f} at={10} x={960} y={180} text="...and a DIARY" size={100} />
    </EgFrame>
  );
};

export const P4Coast: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <RedSea f={f} />
      <P f={f} id="rs1" x={1300} y={1000} s={0.42} look={EG.carter} act="point" facing={-1} />
      <P f={f} id="rs2" x={1500} y={1020} s={0.42} look={MODERN} act="work" facing={-1} />
      <Gold f={f} at={4} x={1400} y={190} text="2013" size={120} />
      <Write f={f} at={16} x={1400} y={310} text="Red Sea coast" size={66} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// крупно: свёртки в песке в пещере
export const P4Rolls: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, 40);
  return (
    <EgFrame f={f} light={{dark: 0.55, tint: '#050302', pools: [{x: 900, y: 640, r: 700, c: '#fff1c4', k: 0.6}]}} bg="#2a1c10">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#5a3e28" />
      {/* 26.11: свод пещеры-галереи, выход на свет, сетка раскопа, кисти, совок, бирки */}
      <path d="M -200 -200 L 2200 -200 L 2200 200 C 1500 120 500 140 -200 220 Z" fill="#3a2818" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 6}, (_, i) => <path key={`cr${i}`} d={`M ${i * 360} ${260 + (i % 2) * 60} C ${i * 360 + 90} ${300 + (i % 2) * 40} ${i * 360 + 160} ${280} ${i * 360 + 240} ${320 + (i % 3) * 30}`} stroke="#4a3220" strokeWidth={6} fill="none" />)}
      <path d="M 1560 700 L 1560 380 C 1560 300 1800 300 1800 380 L 1800 700 Z" fill="#fbe3b6" stroke={INK} strokeWidth={SW} />
      <path d="M 1560 560 L 1800 560 L 1800 700 L 1560 700 Z" fill="#7ab0c8" />
      <path d="M -200 700 C 400 660 1400 680 2200 650 L 2200 1300 L -200 1300 Z" fill="#c8a070" stroke={INK} strokeWidth={SW} />
      {[400, 760, 1120, 1480].map((x) => <path key={`gx${x}`} d={`M ${x} 680 L ${x - 120} 1300`} stroke="#e8e0d0" strokeWidth={3} opacity={0.7} />)}
      {[820, 980].map((y) => <path key={`gy${y}`} d={`M -200 ${y} L 2200 ${y - 30}`} stroke="#e8e0d0" strokeWidth={3} opacity={0.7} />)}
      <g transform="translate(360 1020) rotate(-20)"><rect x={-10} y={-90} width={20} height={90} fill="#8a5a2c" stroke={INK} strokeWidth={4} /><path d="M -34 0 L 34 0 L 24 60 L -24 60 Z" fill="#9aa4ad" stroke={INK} strokeWidth={4} /></g>
      {[[560, 920], [1320, 900]].map(([x, y], i) => <g key={`tg${i}`} transform={`translate(${x} ${y})`}><path d="M 0 0 L 0 -50" stroke="#6a4a26" strokeWidth={4} /><rect x={0} y={-60} width={50} height={30} fill="#fff4dc" stroke={INK} strokeWidth={3} /><text x={8} y={-38} fontFamily="Georgia, serif" fontSize={18} fill="#3a2410">{i ? 'B2' : 'A1'}</text></g>)}
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${700 + i * 200} ${780 + (i % 2) * 40}) rotate(${-10 + i * 12})`}><rect x={-120} y={-34} width={240} height={68} rx={34} fill="#d8c08a" stroke={INK} strokeWidth={6} /><path d="M -80 -30 L -80 30 M 0 -34 L 0 34" stroke="#a8905a" strokeWidth={5} /></g>)}
      {/* песок сдувают кисточкой: слой песка убывает */}
      <path d={`M 520 ${700 + 140 * k} C 800 ${680 + 140 * k} 1100 ${690 + 140 * k} 1360 ${700 + 140 * k} L 1360 900 L 520 900 Z`} fill="#c8a070" opacity={1 - k * 0.6} />
      <EgArm from={[1900, 200]} to={[1180 + Math.sin(f / 3) * 30, 560]} w={110} skin="#e8c0a0"><g transform="rotate(25)"><rect x={-10} y={-60} width={20} height={200} fill="#8a5a2c" stroke={INK} strokeWidth={4} /><path d="M -26 140 L 26 140 L 20 200 L -20 200 Z" fill="#e8d8b0" stroke={INK} strokeWidth={4} /></g></EgArm>
      <Cue f={f} at={4} name="rustle" vol={0.14} />
      <Write f={f} at={6} x={960} y={200} text="rolls of papyrus" size={80} color="#fff4dc" halo="#2a1c10" />
    </EgFrame>
  );
};

// музейная витрина: самые древние папирусы с текстом
export const P4Oldest: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.5, tint: '#02030a', pools: [{x: 960, y: 560, r: 800, c: '#fff1c4', k: 0.6}]}} bg="#14182a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#22283a" />
      {/* 26.11: музейный зал — панели стены, подставка витрины, соседние витрины с вазами, табличка, лучи софитов */}
      {Array.from({length: 6}, (_, i) => <rect key={`pn${i}`} x={-100 + i * 380} y={80} width={340} height={760} fill="#262e44" stroke="#30384e" strokeWidth={4} />)}
      <path d="M -200 860 L 2200 860 L 2200 1300 L -200 1300 Z" fill="#1a1e2c" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 8}, (_, i) => <path key={`pf${i}`} d={`M ${-200 + i * 320} 860 L ${-600 + i * 420} 1300`} stroke="#252a3a" strokeWidth={4} />)}
      <path d="M 420 820 L 1500 820 L 1460 1000 L 460 1000 Z" fill="#3a4258" stroke={INK} strokeWidth={6} />
      {[[140, 'v'], [1780, 'v']].map(([x], i) => <g key={`vt${i}`} transform={`translate(${x} 860)`}><rect x={-90} y={-220} width={180} height={220} fill="#cfe6f2" opacity={0.18} stroke="#9ab8c8" strokeWidth={5} /><g transform="translate(0 -20) scale(0.7)"><Jar x={0} y={0} s={1} c={i ? '#b86a3a' : '#c9844a'} /></g><rect x={-100} y={0} width={200} height={140} fill="#3a4258" stroke={INK} strokeWidth={5} /></g>)}
      {[600, 1320].map((x) => <path key={`sl${x}`} d={`M ${x} -200 L ${x - 120} 360 L ${x + 240} 360 Z`} fill="#fff1c4" opacity={0.06} />)}
      <rect x={360} y={360} width={1200} height={460} fill="#cfe6f2" opacity={0.25} stroke="#9ab8c8" strokeWidth={8} />
      <g transform="translate(960 590)"><Papyrus x={0} y={0} s={3.2} open={1} /></g>
      <Hiero x={540} y={520} n={22} seed="old1" s={1} c="#3a2a1a" /><Hiero x={540} y={580} n={20} seed="old2" s={1} c="#8a2a1a" /><Hiero x={540} y={640} n={21} seed="old3" s={1} c="#3a2a1a" />
      <Write f={f} at={4} x={960} y={180} text="the oldest inscribed papyri" size={74} color="#fff4dc" halo="#14182a" />
      <Write f={f} at={22} x={960} y={950} text="ever found" size={70} color="#ffd45a" halo="#14182a" />
    </EgFrame>
  );
};

// Мерер пишет ночью у лампы
export const P4Merer: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.55, tint: '#03040c', pools: [{x: 1080, y: 760, r: 760, c: '#ffa040', k: 0.7, flick: 0.06}]}} bg="#1c2a50">
      <SkyT f={f} t="night" id="p4m" />
      <path d="M -200 760 L 2200 760 L 2200 1300 L -200 1300 Z" fill="#2a3a62" />
      <g transform="translate(960 1060) scale(2)"><Boat f={f} x={0} y={0} s={1} sail={false} load={null} /></g>
      <P f={f} id="merer" x={820} y={1000} s={0.62} look={{...EG.scribe, hair: '#1a1210'}} act="sit" facing={1} hold={<Scroll s={0.9} open={1} />} holdName="scroll" />
      <Lamp f={f} x={1100} y={940} s={1.2} />
      <Gold f={f} at={ev.merer} x={1360} y={300} text="MERER" size={120} />
    </EgFrame>
  );
};

// Мерер на пристани командует погрузкой
export const P4Official: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p4o" horizon={520} />
      <path d="M -200 880 L 2200 860 L 2200 1300 L -200 1300 Z" fill="#7ab0c8" stroke={INK} strokeWidth={SW} />
      <Boat f={f} x={1360} y={900} s={1.1} load="block" />
      <path d="M -200 880 L 860 880 L 900 1300 L -200 1300 Z" fill="#c8a070" stroke={INK} strokeWidth={SW} />
      <P f={f} id="merO" x={360} y={1040} s={0.6} look={{...EG.scribe, hair: '#1a1210'}} act="point" facing={1} />
      <P f={f} id="ld1" x={700} y={960} s={0.42} look={EG.w2} act="carry" facing={1} hold={<Block x={0} y={20} w={70} h={50} />} holdName="block" />
      <Write f={f} at={4} x={760} y={200} text="he moved stone for the Great Pyramid" size={62} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// бригада ~40 человек
export const P4Crew: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const lk = [EG.w1, EG.w2, EG.w3, EG.w4];
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Outdoor f={f} t="dawn" id="p4c" horizon={480} />
      {Array.from({length: 40}, (_, i) => { const r = Math.floor(i / 10), c = i % 10, at = 2 + i * ((len - 30) / 40); return at > -1 ? <P key={i} f={f + i * 3} id={`crw${i}`} x={330 + c * 140 + (r % 2) * 40} y={640 + r * 120} s={0.2 + r * 0.03} look={lk[(i * 7) % 4]} act="idle" facing={c < 5 ? 1 : -1} /> : null; })}
      <Counter f={f} a={2} b={len - 28} from={0} to={40} x={1600} y={240} fmt={(v) => `${Math.round(v)} men`} size={100} tick={9999} />
    </EgFrame>
  );
};

// начальник — Анххаф, единокровный брат фараона
export const P4Ankhhaf: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1000}], 0.4)} bg="#3a2a1a">
      <Hall f={f} id="p4a" wall="#b89068" floor="#5a3e28" />
      <g transform="translate(1260 940)"><path d="M -120 0 L -120 -260 L -90 -260 L -90 -140 L 90 -140 L 90 0 Z" fill="#a86a40" stroke={INK} strokeWidth={SW} /></g>
      <P f={f} id="ankh" x={1260} y={980} s={0.7} look={{...EG.boss, hair: '#1a1210', beads: '#d9a23a'}} act="idle" facing={-1} />
      <P f={f} id="merA" x={620} y={1000} s={0.64} look={{...EG.scribe, hair: '#1a1210'}} act="talk" facing={1} />
      <Gold f={f} at={4} x={1260} y={170} text="ANKHHAF" size={100} />
      <Write f={f} at={ev.half} x={1260} y={290} text="the pharaoh's half-brother" size={60} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// страница вахтенного журнала (колонки дней, отметки)
export const P4Log: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 2, len - 4);
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p4l" />
      {Array.from({length: 8}, (_, c) => <g key={c}>
        <path d={`M ${200 + c * 200} 160 L ${200 + c * 200} 920`} stroke="#8a2a1a" strokeWidth={4} />
        <Hiero x={250 + c * 200} y={220} n={14} seed={`lg${c}`} vertical s={1.3} c="#2a1408" k={cl(k, c / 8, (c + 1) / 8, 0, 1)} />
      </g>)}
      <Write f={f} at={8} x={960} y={1000} text="a logbook, day by day" size={64} color="#8a2a1a" rot={0} />
    </EgFrame>
  );
};

// каменоломня Туры: белый известняк грузят на лодку
export const P4Quarry: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p4q" />
      <FarNile f={f} t="noon" y={700} pyramids={false} river={false} />
      <path d="M -200 1300 L -200 300 L 300 260 L 360 560 L 700 520 L 760 820 L 2200 820 L 2200 1300 Z" fill="#f4ecd8" stroke={INK} strokeWidth={SW} />
      {/* 26.11: ступени выработки, вырубленные ниши, следы клиньев, тень на уступах, леса, готовые блоки */}
      <path d="M 300 260 L 360 560 L 300 560 Z M 700 520 L 760 820 L 700 820 Z" fill="#d8ccb0" />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-150 + i * 110} ${330 + (i % 3) * 120} l 80 0`} stroke="#d8ccb0" strokeWidth={6} />)}
      {Array.from({length: 10}, (_, i) => <path key={`wg${i}`} d={`M ${-160 + i * 50} 420 l 0 30 M ${360 + i * 34} 640 l 0 26`} stroke="#b8ac90" strokeWidth={5} />)}
      {[[40, 520], [180, 520]].map(([x, y], i) => <rect key={`ni${i}`} x={x} y={y} width={110} height={80} fill="#d0c4a8" stroke={INK} strokeWidth={5} />)}
      <g transform="translate(40 1300)"><Scaffold h={760} w={200} /></g>
      {[[220, 1160], [320, 1160], [270, 1110]].map(([x, y], i) => <Block key={`bl${i}`} x={x} y={y} w={90} h={50} c={['#fbf6ea', '#d8ccb0', '#ffffff']} />)}
      <path d="M 760 820 L 2200 820 L 2200 1300 L 900 1300 Z" fill="#7ab0c8" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 8}, (_, i) => <path key={`qw${i}`} d={`M ${960 + random(`qwx${i}`) * 1100} ${860 + random(`qwy${i}`) * 380} q 30 -8 60 0`} stroke="#d8f0ff" strokeWidth={4} fill="none" />)}
      <G x={1840} y={1000} s={0.8}><Reeds f={f} n={7} /></G>
      <Boat f={f} x={1460} y={880} s={1.2} load={null} />
      <Block x={1420} y={856} w={160} h={70} c={['#fbf6ea', '#d8ccb0', '#ffffff']} />
      {[0, 1].map((i) => <P key={i} f={f + i * 11} id={`qw${i}`} x={520 + i * 170} y={1000} s={0.46} look={[EG.w1, EG.w3][i]} act="carry" facing={1} hold={<Block x={0} y={20} w={80} h={50} c={['#fbf6ea', '#d8ccb0', '#ffffff']} />} holdName="block" />)}
      <Write f={f} at={4} x={960} y={160} text="white limestone" size={80} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// лодка под парусом пересекает Нил (широкий план, закат)
export const P4Sail: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p4s" />
      <path d="M -200 640 L 2200 640 L 2200 1300 L -200 1300 Z" fill="#e8a070" />
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M ${random(`sw${i}`) * 2000} ${680 + random(`sy${i}`) * 400} q 40 -8 80 0`} stroke="#ffd0a0" strokeWidth={5} fill="none" />)}
      <path d="M -200 640 C 300 620 600 650 900 630 L 900 660 L -200 680 Z" fill="#6a5a3a" />
      {[100, 260, 420].map((x, i) => <Palm key={i} x={x} y={650} s={0.7} c="#3a2a2a" f={f} />)}
      <Boat f={f} x={walkX(820, f, 0.6)} y={860} s={1.3} load="block" />
      <Cue f={f} at={6} name="splash" vol={0.1} />
      <Write f={f} at={4} x={1400} y={200} text="across the Nile" size={78} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// доставка в Гизу: лодка у гавани, пирамида позади
export const P4Deliver: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p4d" />
      <GreatPyramid cx={1200} base={640} w={900} h={460} built={0.7} t="sunset" shadow={false} />
      <path d="M -200 640 L 2200 640 L 2200 800 L -200 800 Z" fill="#d9a066" stroke={INK} strokeWidth={SW} />
      {/* 26.11: гавань у плато: склад блоков, палатки, пальмы, сходни, вода с бликами */}
      {[[260, 0.4], [420, 0.34]].map(([x, s], i) => <G key={`tn${i}`} x={x} y={700 + i * 10} s={s}><Tent /></G>)}
      {[[1600, 760], [1690, 760], [1645, 720]].map(([x, y], i) => <Block key={`hb${i}`} x={x} y={y} w={90} h={44} />)}
      {[80, 1880].map((x) => <Palm key={x} x={x} y={800} s={1} c="#5a5a2a" f={f} />)}
      <path d="M -200 800 L 2200 800 L 2200 1300 L -200 1300 Z" fill="#7a90a8" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 12}, (_, i) => <path key={`dw${i}`} d={`M ${random(`dwx${i}`) * 2000} ${840 + random(`dwy${i}`) * 400} q 30 -8 60 0`} stroke="#ffd0a0" strokeWidth={4} fill="none" opacity={0.8} />)}
      <path d="M 980 800 L 1060 800 L 1020 880 L 940 880 Z" fill="#9a6a34" stroke={INK} strokeWidth={5} />
      {[1000, 1080, 1160].map((x) => <path key={`pl${x}`} d={`M ${x} 800 L ${x} 900`} stroke="#6a4a26" strokeWidth={10} />)}
      <Boat f={f} x={700} y={860} s={1.3} load="block" />
      {[0, 1].map((i) => <P key={i} f={f + i * 7} id={`dv${i}`} x={1200 + i * 200} y={790} s={0.34} look={[EG.w2, EG.w4][i]} act={i ? 'wave' : 'point'} facing={-1} />)}
      <Gold f={f} at={4} x={760} y={170} text="→ GIZA" size={100} />
    </EgFrame>
  );
};

// зеркало: Мерер пишет 4500 лет назад | мы читаем сегодня
export const P4Mirror: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.55, tint: '#03040c', pools: [{x: 620, y: 640, r: 600, c: '#ffa040', k: 0.7, flick: 0.06}, {x: 1440, y: 600, r: 600, c: '#dfeeff', k: 0.6}]}} bg="#1c2a50">
      <Split id="p4mr" left={<g>
        <rect x={-200} y={-200} width={1400} height={1500} fill="#3a2a1a" />
        <path d="M -200 1040 L 1000 1040 L 1000 1300 L -200 1300 Z" fill="#2a1c10" />
        <path d="M -200 -200 L 960 -200 L 960 400 C 700 330 300 330 -200 380 Z" fill="#1c2a50" />
        {Array.from({length: 18}, (_, i) => <circle key={`ms${i}`} cx={random(`mmx${i}`) * 1000} cy={random(`mmy${i}`) * 300} r={2 + random(`mmr${i}`) * 2} fill="#fff6d6" opacity={0.6} />)}
        <path d="M -200 380 C 300 330 700 330 960 400 L 960 460 C 700 400 300 400 -200 440 Z" fill="#8a6a3a" stroke={INK} strokeWidth={6} />
        <G x={160} y={1040} s={0.7}><Pottery n={2} seed="mmp" /></G>
        <P f={f} id="merM" x={420} y={1040} s={0.66} look={{...EG.scribe, hair: '#1a1210'}} act="sit" facing={1} hold={<Scroll s={0.9} open={1} />} holdName="scroll" />
        <Lamp f={f} x={700} y={900} s={1.3} />
        <Write f={f} at={4} x={480} y={180} text="4,500 years ago" size={60} color="#ffd45a" halo="#2a1408" rot={0} />
      </g>} right={<g>
        <rect x={900} y={-200} width={1400} height={1500} fill="#2a3046" />
        {/* сегодня: кабинет — полки с книгами, окно, настольная лампа, стол */}
        {[0, 1, 2].map((r) => <g key={`sh${r}`}><rect x={1700} y={220 + r * 180} width={300} height={16} fill="#5a4030" />{Array.from({length: 8}, (_, i) => <rect key={i} x={1710 + i * 34} y={130 + r * 180} width={26} height={90} fill={['#8a3a2a', '#2a4a6a', '#3a6a3a', '#a8803a'][(i + r) % 4]} stroke={INK} strokeWidth={2} />)}</g>)}
        <rect x={1060} y={180} width={300} height={360} fill="#4a6a9a" stroke={INK} strokeWidth={6} /><path d="M 1210 180 L 1210 540 M 1060 360 L 1360 360" stroke="#2a3046" strokeWidth={10} />
        <path d="M 900 1040 L 2200 1040 L 2200 1300 L 900 1300 Z" fill="#1e2232" />
        <g transform="translate(1250 960)"><rect x={-180} y={0} width={360} height={24} fill="#6a4a30" stroke={INK} strokeWidth={5} /><path d="M -160 24 L -160 80 M 160 24 L 160 80" stroke={INK} strokeWidth={8} /><path d="M 100 0 L 100 -90 L 60 -120" stroke="#2a2a2a" strokeWidth={6} fill="none" /><path d="M 30 -110 L 90 -140 L 100 -110 Z" fill="#d8b040" stroke={INK} strokeWidth={4} /></g>
        <P f={f} id="readM" x={1500} y={1040} s={0.66} look={MODERN} act="sit" facing={-1} hold={<Scroll s={0.9} open={1} />} holdName="scroll" />
        <Write f={f} at={18} x={1440} y={180} text="today" size={60} color="#dfeeff" halo="#14182a" rot={0} />
      </g>} />
    </EgFrame>
  );
};

/* ===================== часть 5 ===================== */

// пирамида сегодня: ступенчатая, без облицовки, туристы
export const P5Today: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p5t" horizon={640} pyr={false} />
      <GreatPyramid cx={960} base={860} w={1300} h={700} casing={false} />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 9} id={`tour${i}`} x={300 + i * 120} y={1000} s={0.26} look={[MODERN, EG.carter, MODERN][i]} act={i === 1 ? 'point' : 'idle'} />)}
      <Write f={f} at={4} x={1500} y={170} text="today" size={80} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// белая полированная облицовка на рассвете
export const P5White: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn', [{x: 760, y: 420, r: 700, c: '#fffbe8', k: 0.5}])} bg="#7fb0d8">
      <Rays f={f} x={330} y={300} ang={25} spread={50} len={1900} n={7} c="#fff1c4" k={0.12} />
      <Outdoor f={f} t="dawn" id="p5w" horizon={640} pyr={false} />
      <GreatPyramid cx={960} base={860} w={1300} h={700} casing />
      <Gold f={f} at={ev.pol} x={960} y={150} text="POLISHED WHITE LIMESTONE" size={84} />
    </EgFrame>
  );
};

// крупно: блик скользит по гладкой облицовке
export const P5Shine: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, len - 4);
  return (
    <EgFrame f={f} light={null} bg="#fbf4e2">
      <defs><linearGradient id="p5sh" x1="0" y1="0" x2="1" y2="0"><stop offset={Math.max(0, k - 0.15)} stopColor="#ffffff" stopOpacity={0} /><stop offset={k} stopColor="#ffffff" stopOpacity={0.95} /><stop offset={Math.min(1, k + 0.15)} stopColor="#ffffff" stopOpacity={0} /></linearGradient></defs>
      <SkyT f={f} t="noon" id="p5s" />
      <path d="M -200 1300 L 1500 -200 L 2200 -200 L 2200 1300 Z" fill="#fbf4e2" stroke={INK} strokeWidth={SW} />
      <path d="M -200 1300 L 1500 -200 L 2200 -200 L 2200 1300 Z" fill="url(#p5sh)" />
      <Glow id="p5sg" x={-200 + 2400 * k} y={1300 - 1500 * k} r={260} c="#ffffff" k={0.9} />
      <Cue f={f} at={6} name="twinkle" vol={0.12} />
      <Write f={f} at={6} x={560} y={240} text="shining in the sun" size={78} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// высота 146 м: стрелка-рулетка и крошечный человек
export const P5Height: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, 40);
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p5h" horizon={760} pyr={false} />
      <GreatPyramid cx={860} base={940} w={1200} h={820} casing />
      <path d={`M 1560 940 L 1560 ${940 - 820 * k}`} stroke="#c8402a" strokeWidth={10} />
      <path d={`M 1530 940 L 1590 940 M 1530 ${940 - 820 * k} L 1590 ${940 - 820 * k}`} stroke="#c8402a" strokeWidth={10} />
      <path d={`M 900 ${940 - 820 * k} L 1560 ${940 - 820 * k}`} stroke="#c8402a" strokeWidth={4} strokeDasharray="14 10" opacity={k} />
      <P f={f} id="tiny" x={1640} y={940} s={0.06} look={MODERN} act="idle" />
      <Counter f={f} a={4} b={40} from={0} to={146} x={1640} y={500} fmt={(v) => `${Math.round(v)} m`} size={110} tick={9999} />
      <Write f={f} at={ev.prec} x={700} y={1020} text="built with crazy precision" size={60} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// ночь: жрец сверяет углы по звёздам (отвес)
export const P5Stars: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('night', [{x: 1200, y: 760, r: 500, c: '#ffa040', k: 0.5, flick: 0.06}])} bg="#060a1c" vig="#000">
      <SkyT f={f} t="night" id="p5n" stars />
      <path d="M 960 160 L 980 170 L 1000 160" stroke="#fff6d6" strokeWidth={3} fill="none" />
      {[[700, 220], [820, 160], [960, 120], [1100, 180], [1200, 260]].map(([x, y], i, a) => i ? <path key={i} d={`M ${a[i - 1][0]} ${a[i - 1][1]} L ${x} ${y}`} stroke="#fff6d6" strokeWidth={2} opacity={0.5} /> : null)}
      {[[700, 220], [820, 160], [960, 120], [1100, 180], [1200, 260]].map(([x, y], i) => <circle key={`s${i}`} cx={x} cy={y} r={7} fill="#fff6d6" />)}
      <Ground t="night" y={820} id="p5n" />
      <P f={f} id="priest" x={760} y={1020} s={0.62} look={EG.scribe} act="point" facing={1} />
      <path d="M 980 560 L 980 820" stroke="#c4a46c" strokeWidth={3} /><path d="M 970 820 L 990 820 L 980 850 Z" fill="#c8743a" stroke={INK} strokeWidth={3} />
      <path d="M 920 560 L 1040 560" stroke="#6a4a26" strokeWidth={10} />
      <Torch f={f} x={1200} y={800} s={1} />
      <Write f={f} at={4} x={960} y={1000} text="lined up with the stars" size={60} color="#fff4dc" halo="#060a1c" />
    </EgFrame>
  );
};

// вид сверху: стороны по сторонам света
export const P5Compass: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const L: [string, number, number, number][] = [['N', ev.n, 960, 110], ['S', ev.s, 960, 980], ['E', ev.e, 1500, 545], ['W', ev.w, 420, 545]];
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#ecd096">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e6c58a" />
      {Array.from({length: 20}, (_, i) => <path key={i} d={`M ${random(`cmx${i}`) * 1900} ${random(`cmy${i}`) * 1000} q 30 -6 60 0`} stroke="#cfa868" strokeWidth={5} fill="none" />)}
      <path d="M 960 545 L 600 185 L 1320 185 Z" fill="#fbf4e2" stroke={INK} strokeWidth={SW} />
      <path d="M 960 545 L 1320 185 L 1320 905 Z" fill="#d8cdb4" stroke={INK} strokeWidth={SW} />
      <path d="M 960 545 L 1320 905 L 600 905 Z" fill="#c8bca0" stroke={INK} strokeWidth={SW} />
      <path d="M 960 545 L 600 905 L 600 185 Z" fill="#efe6d0" stroke={INK} strokeWidth={SW} />
      <Write f={f} at={4} x={1600} y={980} text="lined up perfectly" size={60} color="#2a1408" halo="#fff4dc" />
      {L.map(([t, at, x, y]) => <g key={t}><Cue f={f} at={at} name="pop_c" vol={0.14} />{pop(f, at) > 0 && <g transform={`translate(${x} ${y}) scale(${pop(f, at)})`}><circle r={56} fill="#ffd45a" stroke={INK} strokeWidth={6} /><text y={4} textAnchor="middle" dominantBaseline="middle" fontFamily="'Patrick Hand', 'Comic Sans MS'" fontWeight={700} fontSize={64} fill="#3a1c08">{t}</text></g>}</g>)}
    </EgFrame>
  );
};

// разрез пирамиды: ходы и красная камера
export const P5Cut: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const g = 0.5 + 0.5 * Math.sin(f / 10);
  return (
    <EgFrame f={f} light={{dark: 0.35, tint: '#03040c', pools: [{x: 960, y: 520, r: 500, c: '#ff7050', k: 0.6}]}} bg="#1c2a50">
      <SkyT f={f} t="dusk" id="p5c" />
      <Ground t="dusk" y={900} id="p5c" />
      <path d="M 260 920 L 960 140 L 1660 920 Z" fill="#c99f62" stroke={INK} strokeWidth={SW} />
      <path d="M 300 900 L 960 180 L 1620 900 Z" fill="#a8844e" opacity={0.5} />
      <path d="M 720 920 L 880 700 L 1000 540" stroke="#3a2414" strokeWidth={22} fill="none" />
      <path d="M 880 700 L 760 1000" stroke="#3a2414" strokeWidth={18} />
      <rect x={1000} y={470} width={170} height={110} fill="#b8645a" stroke={INK} strokeWidth={6} />
      <Glow id="p5cg" x={1085} y={525} r={260} c="#ff7050" k={0.5 + 0.3 * g} />
      <Write f={f} at={4} x={960} y={1010} text="the king's burial chamber" size={64} color="#fff4dc" halo="#1c2a50" />
    </EgFrame>
  );
};

// внутри камеры: красный гранит, саркофаг, факел
export const P5Chamber: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 520, y: 520, r: 900}], 0.55)} bg="#2a1010">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#9a4a40" />
      {Array.from({length: 5}, (_, r) => Array.from({length: 6}, (_, c) => <rect key={`${r}${c}`} x={-100 + c * 380 + (r % 2) * 190} y={-60 + r * 200} width={380} height={200} fill={['#a85448', '#9a4a40', '#b05a4c'][(r + c) % 3]} stroke={INK} strokeWidth={6} />))}
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#7a3a32" stroke={INK} strokeWidth={SW} />
      <Sarcophagus x={1100} y={980} s={1.3} />
      <Torch f={f} x={520} y={600} s={1.4} />
      <Gold f={f} at={4} x={960} y={160} text="RED GRANITE" size={110} />
    </EgFrame>
  );
};

// гранитная балка на салазках: десятки тонн
export const P5Beam: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const lk = [EG.w1, EG.w2, EG.w3, EG.w4, EG.w1, EG.w3];
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p5b" horizon={560} />
      <path d="M 1000 1000 L 1880 1000 C 1920 1000 1920 970 1900 960 L 980 960 C 940 966 950 1000 1000 1000 Z" fill="#9a6a34" stroke={INK} strokeWidth={SW} />
      <Block x={1420} y={960} w={820} h={150} c={GRANITE} marks />
      {lk.map((l, i) => <g key={i}><path d={`M 990 940 Q ${880 - i * 70} 880 ${walkX(860 - i * 130, f, 0.34, -1) + 20} 840`} stroke="#6a4a24" strokeWidth={6} fill="none" /><P f={f + i * 6} id={`bm${i}`} x={walkX(860 - i * 130, f, 0.34, -1)} y={980 + (i % 2) * 14} s={0.34} look={l} act="walk" facing={-1} /></g>)}
      <Write f={f} at={ev.dozens} x={960} y={190} text="dozens of tons each" size={80} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// Асуан: красный гранит, рабочие с шарами из долерита
export const P5Aswan: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p5a" />
      <path d="M -200 1300 L -200 380 C 200 320 400 420 640 360 C 900 300 1200 420 1500 380 C 1800 340 2000 400 2200 380 L 2200 1300 Z" fill="#b8645a" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${random(`asx${i}`) * 2000} ${420 + random(`asy${i}`) * 400} q 40 20 80 0`} stroke="#8a4440" strokeWidth={6} fill="none" />)}
      {/* 26.11: гранитные валуны, крапинки, недорубленный обелиск, ступени выработки, пальмы и Нил вдали, пол каменоломни */}
      {Array.from({length: 60}, (_, i) => <circle key={`sp${i}`} cx={random(`asp${i}`) * 1920} cy={380 + random(`asq${i}`) * 440} r={3 + random(`asr${i}`) * 4} fill={i % 3 ? '#8a3a34' : '#e8b0a0'} opacity={0.7} />)}
      <g transform="translate(960 470) rotate(-2)"><path d="M -520 -40 L 460 -40 L 540 0 L 460 40 L -520 40 Z" fill="#c87a6a" stroke={INK} strokeWidth={SW} /><path d="M -520 40 L 460 40 L 540 0" fill="none" stroke="#8a4440" strokeWidth={6} /><path d="M -540 -60 L -540 60 M 560 -40 L 560 40" stroke="#5a2a24" strokeWidth={8} strokeDasharray="10 8" /></g>
      {[0, 1, 2].map((i) => <path key={`st${i}`} d={`M -200 ${700 + i * 40} L ${300 - i * 40} ${700 + i * 40} L ${300 - i * 40} ${740 + i * 40}`} stroke="#8a4440" strokeWidth={6} fill="none" />)}
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#a85a50" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 10}, (_, i) => <G key={`ch${i}`} x={random(`acx${i}`) * 1920} y={940 + random(`acy${i}`) * 300} s={0.12 + random(`acs${i}`) * 0.1}><Rock c="#c87060" /></G>)}
      <G x={1720} y={1060} s={0.8}><Basket fill="grain" /></G>
      <path d="M 300 820 L 1600 820 L 1600 900 L 300 900 Z" fill="#8a4440" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => { const up = Math.max(0, Math.sin(f / 5 + i)); return <g key={i}><P f={f + i * 7} id={`as${i}`} x={520 + i * 400} y={1000} s={0.52} look={[EG.w1, EG.w4, EG.w2][i]} act="work" facing={1} /><circle cx={640 + i * 400} cy={860 - up * 60} r={40} fill="#4a4a54" stroke={INK} strokeWidth={6} /></g>; })}
      {[0, 1, 2].map((i) => <Cue key={i} f={f} at={8 + i * 20} name="thud" vol={0.1} />)}
      <Gold f={f} at={4} x={960} y={190} text="ASWAN" size={120} />
    </EgFrame>
  );
};

// карта Нила: Асуан → Гиза, 800 км
export const P5Map: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 6, len - 6);
  const nile = 'M 1040 980 C 1000 900 1080 820 1040 740 C 1000 660 960 600 1000 520 C 1040 440 980 380 960 300 C 940 240 960 200 960 160';
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p5m" />
      <path d="M 860 160 C 900 80 1020 80 1060 160 Z" fill="#9fc4a0" stroke={INK} strokeWidth={6} />
      <path d={nile} stroke="#9fc4a0" strokeWidth={70} fill="none" strokeLinecap="round" />
      <path d={nile} stroke="#3a7aa0" strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d={nile} stroke="#c8402a" strokeWidth={8} fill="none" strokeDasharray="1 1" pathLength={1} strokeDashoffset={-1 + k} transform="translate(30 0)" opacity={k > 0 ? 1 : 0} />
      <circle cx={1040} cy={980} r={18} fill="#b8645a" stroke={INK} strokeWidth={5} /><circle cx={960} cy={200} r={18} fill="#f1d7a0" stroke={INK} strokeWidth={5} />
      <Write f={f} at={2} x={1300} y={980} text="Aswan" size={60} rot={0} sound={false} />
      <Write f={f} at={2} x={1220} y={210} text="Giza" size={60} rot={0} sound={false} />
      <Gold f={f} at={len - 30} x={560} y={560} text="800 km" size={120} />
      <Cue f={f} at={6} name="swish" vol={0.12} />
    </EgFrame>
  );
};

// самое высокое: годы идут, рядом встают здания ниже
export const P5Tallest: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const bs: [number, React.ReactNode][] = [[0.15, <RomeRuinsMini />], [0.4, <Cathedral x={0} y={0} s={0.28} />], [0.65, <Mosque x={0} y={0} s={0.5} />]];
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p5tl" />
      <Ground t="sunset" y={860} id="p5tl" />
      <GreatPyramid cx={520} base={940} w={700} h={600} casing t="sunset" />
      <path d="M 120 340 L 1840 340" stroke="#c8402a" strokeWidth={5} strokeDasharray="16 10" />
      {bs.map(([at, el], i) => { const a = 6 + at * (len - 20); return <g key={i} opacity={ease01(f, a, a + 10)} transform={`translate(${1060 + i * 300} 940)`}>{el}</g>; })}
      <Counter f={f} a={4} b={len - 10} from={0} to={3800} x={1360} y={220} fmt={(v) => `${Math.round(v / 10) * 10} years`} size={90} tick={9999} />
      <Write f={f} at={ev.tallest} x={700} y={240} text="the tallest building" size={64} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};
const RomeRuinsMini = () => <g>{[-80, -40, 0, 40, 80].map((x) => <rect key={x} x={x - 12} y={-200} width={24} height={200} fill="#efe6d2" stroke={INK} strokeWidth={4} />)}<rect x={-100} y={-220} width={200} height={24} fill="#e0d4bc" stroke={INK} strokeWidth={4} /></g>;

// собор Линкольна против пирамиды
export const P5Lincoln: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p5l" />
      <path d="M 100 940 L 1820 940" stroke={INK} strokeWidth={8} />
      <path d="M 200 940 L 600 180 L 1000 940 Z" fill="#fbf4e2" stroke={INK} strokeWidth={SW} />
      <path d="M 600 180 L 1000 940 L 680 940 Z" fill="#d8cdb4" stroke={INK} strokeWidth={6} />
      <g opacity={ease01(f, 4, 16)}><Cathedral x={1400} y={940} s={0.83} /></g>
      <path d="M 120 180 L 1820 180" stroke="#8a2a1a" strokeWidth={4} strokeDasharray="14 10" />
      <Write f={f} at={6} x={600} y={1010} text="146 m" size={56} rot={0} sound={false} />
      <Write f={f} at={14} x={1400} y={1010} text="Lincoln Cathedral ~160 m" size={56} rot={0} sound={false} />
      <Gold f={f} at={ev.cent} x={1400} y={110} text="AD 1311" size={90} />
    </EgFrame>
  );
};

// облицовки почти нет: крупно основание
export const P5Gone: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p5g" />
      {Array.from({length: 8}, (_, r) => Array.from({length: 10}, (_, c) => <rect key={`${r}${c}`} x={-100 + c * 230 + r * 60} y={1000 - (r + 1) * 110} width={230} height={110} fill={['#e9cf96', '#dcbf86', '#f1d7a0'][(r + c) % 3]} stroke={INK} strokeWidth={5} />))}
      <path d="M -200 1000 L 260 1000 L 520 640 L 300 640 Z" fill="#fbf4e2" stroke={INK} strokeWidth={SW} />
      <path d="M -200 1300 L -200 1000 L 2200 1000 L 2200 1300 Z" fill="#e6c58a" stroke={INK} strokeWidth={SW} />
      {/* 26.11: обломки облицовки у подножия, выбоины в блоках, ограждение и табличка для туристов */}
      {Array.from({length: 18}, (_, i) => <ellipse key={`pk${i}`} cx={random(`gpx${i}`) * 1920} cy={200 + random(`gpy${i}`) * 780} rx={10 + random(`gpr${i}`) * 16} ry={6} fill="#c8a870" />)}
      {[[420, 1050, 0.3], [1280, 1080, 0.36], [1640, 1050, 0.26], [160, 1120, 0.34]].map(([x, y, s], i) => <G key={`fr${i}`} x={x} y={y} s={s}><Rock c="#fbf4e2" /></G>)}
      {[1100, 1300, 1500, 1700].map((x, i) => <g key={`rp${i}`}><path d={`M ${x} 1140 L ${x} 1060`} stroke="#5a4030" strokeWidth={8} /><path d={`M ${x} 1070 Q ${x + 100} 1090 ${x + 200} 1070`} stroke="#8a6a4a" strokeWidth={5} fill="none" /></g>)}
      <P f={f} id="gn" x={900} y={1040} s={0.5} look={MODERN} act="look" facing={-1} />
      <Write f={f} at={4} x={1300} y={200} text="most of the casing is gone" size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// землетрясение: облицовка сыплется
export const P5Quake: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const shake = f >= ev.quake && f < ev.quake + 30 ? Math.sin(f * 2.3) * 10 : 0;
  return (
    <EgFrame f={f} light={lightOf('dusk')} bg="#2a3466">
      <SkyT f={f} t="dusk" id="p5q" />
      <Ground t="dusk" y={820} id="p5q" />
      <g transform={`translate(${shake} 0)`}><GreatPyramid cx={960} base={900} w={1200} h={680} casing t="dusk" /></g>
      {f >= ev.quake && Array.from({length: 8}, (_, i) => { const k = cl(f, ev.quake + i * 3, ev.quake + i * 3 + 24, 0, 1); return <rect key={i} x={500 + i * 110} y={300 + i * 40 + k * (600 - i * 40)} width={70} height={36} fill="#fbf4e2" stroke={INK} strokeWidth={4} transform={`rotate(${k * 60 * (i % 2 ? 1 : -1)} ${535 + i * 110} ${318 + i * 40 + k * (600 - i * 40)})`} />; })}
      <Cue f={f} at={ev.quake} name="thud" vol={0.18} />
      <Write f={f} at={ev.quake + 4} x={960} y={160} text="AD 1303: an earthquake" size={70} color="#fff4dc" halo="#1c1030" />
    </EgFrame>
  );
};

// средневековый Каир из белых камней
export const P5Cairo: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p5k" />
      <GreatPyramid cx={1700} base={640} w={420} h={260} casing={false} t="sunset" shadow={false} />
      <Ground t="sunset" y={640} id="p5k" />
      {/* 26.11: средневековый город: стена с башнями, дома с решётками, рынок с навесами, пальмы */}
      <path d="M -200 760 L 2200 760 L 2200 820 L -200 820 Z" fill="#e6d4b0" stroke={INK} strokeWidth={6} />
      {Array.from({length: 13}, (_, i) => <rect key={`bt${i}`} x={-180 + i * 180} y={736} width={60} height={24} fill="#e6d4b0" stroke={INK} strokeWidth={4} />)}
      {[[160, 140], [1180, 180], [1860, 160]].map(([x, h], i) => <g key={`hs${i}`}><rect x={x - 80} y={900 - h} width={160} height={h} fill={['#f0e2c4', '#e8d8b8', '#f4ead6'][i]} stroke={INK} strokeWidth={5} /><rect x={x - 30} y={930 - h} width={60} height={40} fill="#8a5a2a" stroke={INK} strokeWidth={4} />{[-15, 0, 15].map((d) => <path key={d} d={`M ${x + d} ${930 - h} l 0 40`} stroke="#5a3a1a" strokeWidth={3} />)}</g>)}
      <Mosque x={760} y={900} s={1.1} />
      <Mosque x={1380} y={940} s={0.7} c="#ece0c8" />
      {[[1560, '#c8402a'], [1740, '#2a6a9a']].map(([x, c], i) => <g key={`aw${i}`} transform={`translate(${x} 1000)`}><path d="M -70 -120 L 70 -120 L 80 -90 L -80 -90 Z" fill={c as string} stroke={INK} strokeWidth={4} /><path d="M -70 -90 L -70 0 M 70 -90 L 70 0" stroke="#6a4a26" strokeWidth={6} /><g transform="translate(0 -10) scale(0.5)"><Basket fill={i ? 'fruit' : 'bread'} /></g></g>)}
      <Palm x={1980} y={900} s={1} c="#4a5a2a" f={f} />
      <P f={f} id="cart" x={walkX(260, f, 0.4)} y={1020} s={0.4} look={EG.w2} act="carry" facing={1} hold={<Block x={0} y={20} w={70} h={44} c={['#fbf6ea', '#d8ccb0', '#ffffff']} />} holdName="block" />
      <Gold f={f} at={4} x={760} y={170} text="CAIRO" size={110} />
    </EgFrame>
  );
};

export const PARTS45 = (): Sh[][] => [[
  {at: 0, name: 'имена', el: () => <P4Names ev={{}} />},
  {at: 'we have one', name: 'дневник', el: () => <P4Diary ev={{}} />},
  {at: 'in 2013', name: 'Красное море', el: () => <P4Coast ev={{}} />},
  {at: 'found rolls', name: 'свёртки', el: () => <P4Rolls ev={{}} />},
  {at: 'they turned out', name: 'древнейшие', el: () => <P4Oldest ev={{}} />},
  {at: 'and they were written', name: 'Мерер пишет', el: (e) => <P4Merer ev={{merer: e('merer', 1)}} />},
  {at: 'merer was an', name: 'пристань', el: () => <P4Official ev={{}} />},
  {at: 'he was in charge', name: '40 человек', el: (_, len) => <P4Crew ev={{}} len={len} />},
  {at: 'and his boss', name: 'Анххаф', el: (e) => <P4Ankhhaf ev={{half: e('half')}} />},
  {at: 'his logbook', name: 'журнал', el: (_, len) => <P4Log ev={{}} len={len} />},
  {at: 'loaded white', name: 'каменоломня', el: () => <P4Quarry ev={{}} />},
  {at: 'sailed it', name: 'через Нил', el: () => <P4Sail ev={{}} />},
  {at: 'delivered it', name: 'в Гизу', el: () => <P4Deliver ev={{}} />},
  {at: "that's jaw", name: 'челюсть 2', el: (e) => <JawShot ev={{jaw: e('jaw')}} n={2} t="sunset" />},
  {at: 'we can read', name: 'зеркало', el: () => <P4Mirror ev={{}} />},
], [
  {at: 0, name: 'сегодня', el: () => <P5Today ev={{}} />},
  {at: 'it was covered', name: 'белая', el: (e) => <P5White ev={{pol: e('polished')}} />},
  {at: 'shining in', name: 'блеск', el: (_, len) => <P5Shine ev={{}} len={len} />},
  {at: 'it was about', name: '146 м', el: (e, len) => <P5Height ev={{prec: e('crazy precision')}} len={len} />},
  {at: 'its sides', name: 'стороны света', el: (e) => <P5Compass ev={{n: e('north'), s: e('south'), e: e('east'), w: e('west')}} />},
  {at: 'deep inside', name: 'разрез', el: () => <P5Cut ev={{}} />},
  {at: 'built from red', name: 'камера', el: () => <P5Chamber ev={{}} />},
  {at: 'those granite', name: 'балка', el: (e) => <P5Beam ev={{dozens: e('dozens')}} />},
  {at: 'from aswan', name: 'Асуан', el: () => <P5Aswan ev={{}} />},
  {at: 'about 800', name: 'карта Нила', el: (_, len) => <P5Map ev={{}} len={len} />},
  {at: "and here's jaw", name: 'челюсть 3', el: (e) => <JawShot ev={{jaw: e('jaw')}} n={3} t="dawn" />},
  {at: 'for about 3', name: 'самая высокая', el: (e, len) => <P5Tallest ev={{tallest: e('tallest')}} len={len} />},
  {at: 'nothing beat', name: 'собор', el: (e) => <P5Lincoln ev={{cent: e('14th')}} />},
  {at: 'most of the white', name: 'облицовки нет', el: () => <P5Gone ev={{}} />},
  {at: 'much of it', name: 'Каир', el: () => <P5Cairo ev={{}} />},
  {at: 'after an earthquake', name: 'землетрясение', el: (e) => <P5Quake ev={{quake: e('earthquake')}} />},
]];
