// Ролик 3 — части 6–7: ограбленные пирамиды → Долина царей → Картер (1922); Тутмос и Сфинкс, Хаэмуасет — первый египтолог.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, cl} from '../HepuTest';
import {Cue, ease01, pop} from '../kit';
import {Ev, mix} from '../en01/shots1';
import {Sil, Glow, Rays} from '../en02/light';
import {walkX} from '../en02/people';
import {Thought} from '../en02/ui';
import {EgX as ChalkX} from './stage';
import {EG, GreatPyramid, Block, Palm, Jar, Torch, Sphinx, Cliffs, SkyT, FarNile, Ground, PAL} from './egypt';
import {EgFrame, Outdoor, P, Hp, Hall, PapyrusBg, Write, Gold, lightOf, torchLight, Lamp, Scroll, Dust, Hiero, Sarcophagus, Treasure, Hourglass, Bust, EgArm} from './stage';
import {Crowned, MODERN} from './s12';
import {G, Rock, Basket, Pottery, Tent, MudHouse, WallDress, Statue, Chest, Cloud} from './props3';
import {JawShot} from './s3';

type Sh = {at: string | 0; n?: number; name: string; el: (e: (p: string, n?: number, off?: number) => number, len: number) => React.ReactNode};

const Sack: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M -40 0 C -60 -60 -30 -100 0 -100 C 30 -100 60 -60 40 0 Z" fill="#a8845a" stroke={INK} strokeWidth={5} /><path d="M -14 -96 L 14 -96" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-40} r={10} fill="#ffd45a" /></g>;
const TorchH = (f: number) => <g><rect x={-7} y={-10} width={14} height={120} fill="#6a4a26" stroke={INK} strokeWidth={4} /><path d={`M 0 ${-80 + Math.sin(f / 3) * 8} C 26 -46 28 -18 14 -6 L -14 -6 C -28 -18 -26 -46 0 ${-80 + Math.sin(f / 3) * 8} Z`} fill="#ffb347" stroke={INK} strokeWidth={5} /></g>;

/* ===================== часть 6 ===================== */

export const P6Night: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('night', [{x: 1560, y: 220, r: 700, c: '#cfe0ff', k: 0.35}])} bg="#060a1c" vig="#000">
      <Outdoor f={f} t="night" id="p6n" horizon={720} moon={[1560, 220]} pyr={false} />
      <GreatPyramid cx={860} base={900} w={1300} h={760} casing t="night" />
      <Write f={f} at={ev.tomb} x={1400} y={760} text="the biggest tomb on Earth" size={66} color="#fff4dc" halo="#060a1c" />
    </EgFrame>
  );
};

export const P6Pin: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const p = pop(f, 6, 30, 8);
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p6p" horizon={640} pyr={false} />
      <GreatPyramid cx={960} base={880} w={1100} h={600} casing />
      {p > 0 && <g transform={`translate(960 ${200 - (1 - p) * 120})`}><path d="M 0 140 C -40 60 -90 20 -90 -40 C -90 -100 -50 -140 0 -140 C 50 -140 90 -100 90 -40 C 90 20 40 60 0 140 Z" fill="#d9472b" stroke={INK} strokeWidth={8} /><circle cy={-40} r={36} fill="#ffd45a" stroke={INK} strokeWidth={6} /></g>}
      <Cue f={f} at={6} name="pop_a" vol={0.16} />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 7} id={`pp${i}`} x={240 + i * 150} y={1040} s={0.4} look={[EG.thief, EG.w2, EG.w4][i]} act="point" facing={1} />)}
      <Write f={f} at={12} x={1500} y={160} text="TREASURE HERE" size={70} color="#d9472b" halo="#fff4dc" />
    </EgFrame>
  );
};

// грабители в лазе с факелом
export const P6Robbers: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: walkX(500, f, 0.6), y: 560, r: 700}], 0.75)} bg="#120c06" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#7a5a3a" />
      {Array.from({length: 7}, (_, r) => Array.from({length: 9}, (_, c) => <rect key={`${r}${c}`} x={-200 + c * 280 + (r % 2) * 140} y={-100 + r * 180} width={280} height={180} fill={['#8a6a48', '#7a5a3a', '#94744e'][(r + c) % 3]} stroke={INK} strokeWidth={5} />))}
      <path d="M -200 420 L 2200 420 L 2200 900 L -200 900 Z" fill="#2a1c10" stroke={INK} strokeWidth={SW} />
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`rb${i}`} x={walkX(500 - i * 240, f, 0.6)} y={890} s={0.5} look={i ? EG.thief : {...EG.thief, skin: '#a86a40'}} act="walk" facing={1} hold={i ? <Sack s={0.8} /> : TorchH(f)} holdName={i ? 'sack' : 'torch'} />)}
      <Write f={f} at={4} x={960} y={1010} text="robbed in ancient times" size={66} color="#fff4dc" halo="#120c06" />
    </EgFrame>
  );
};

// под луной уходят с мешками (силуэты)
export const P6Escape: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('night', [{x: 400, y: 260, r: 700, c: '#cfe0ff', k: 0.4}])} bg="#060a1c" vig="#000">
      <SkyT f={f} t="night" id="p6e" moon={[400, 260]} />
      <GreatPyramid cx={1500} base={760} w={800} h={460} casing t="night" shadow={false} />
      <Ground t="night" y={760} id="p6e" />
      {[0, 1, 2].map((i) => <P f={f + i * 8} id={`es${i}`} x={walkX(1100 - i * 200, f, 0.42, -1)} y={960} s={0.42} look={EG.thief} act="walk" facing={-1} hold={<Sack s={0.9} />} holdName="sack" />)}
      <Write f={f} at={4} x={760} y={180} text="within a few centuries" size={66} color="#fff4dc" halo="#060a1c" />
    </EgFrame>
  );
};

// пустая камера, открытый саркофаг, пыль
export const P6Empty: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 1500, y: 520, r: 900}], 0.6)} bg="#2a1010">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#9a4a40" />
      {Array.from({length: 5}, (_, r) => Array.from({length: 6}, (_, c) => <rect key={`${r}${c}`} x={-100 + c * 380 + (r % 2) * 190} y={-60 + r * 200} width={380} height={200} fill={['#a85448', '#9a4a40', '#b05a4c'][(r + c) % 3]} stroke={INK} strokeWidth={6} />))}
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#7a3a32" stroke={INK} strokeWidth={SW} />
      <Sarcophagus x={860} y={980} s={1.4} open={1} />
      <Torch f={f} x={1500} y={600} s={1.4} />
      <Dust f={f} id="p6em" n={30} c="#f4d8c0" />
      <Write f={f} at={4} x={960} y={160} text="by Tutankhamun's time..." size={66} color="#fff4dc" halo="#2a1010" />
      <Gold f={f} at={ev.empty} x={960} y={270} text="ALREADY EMPTY" size={100} />
    </EgFrame>
  );
};

// новый план: пирамиду зачеркнули, рисуют скрытую гробницу
export const P6Plan: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 30, len - 6);
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1000}], 0.4)} bg="#3a2a1a">
      <Hall f={f} id="p6pl" wall="#b08860" floor="#5a3e28" />
      <rect x={560} y={560} width={800} height={340} fill="#efdcaa" stroke={INK} strokeWidth={SW} />
      <path d="M 620 860 L 760 640 L 900 860 Z" fill="none" stroke="#5a3a1a" strokeWidth={8} />
      <ChalkX f={f} at={14} x={760} y={760} s={1.3} />
      <path d={`M 980 640 L 1300 640 L 1300 700 C 1260 700 1200 ${700 + 40 * k} 1160 ${720 + 120 * k}`} fill="none" stroke="#5a3a1a" strokeWidth={8} strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - k} />
      <rect x={1080} y={800} width={120} height={60} fill="none" stroke="#5a3a1a" strokeWidth={8} opacity={k > 0.9 ? 1 : 0} />
      <P f={f} id="nkph" x={360} y={1020} s={0.62} look={EG.prince} act="point" facing={1} crown="nemes" />
      <P f={f} id="nkarch" x={1580} y={1020} s={0.62} look={EG.scribe} act="talk" facing={-1} />
      <Write f={f} at={4} x={960} y={160} text="a new plan" size={80} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// рабочие вырубают вход в скалу (сумерки, факелы)
export const P6CutRock: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dusk', [{x: 970, y: 700, r: 700, c: '#ffa040', k: 0.7, flick: 0.06}])} bg="#2a3466">
      <SkyT f={f} t="dusk" id="p6c" />
      <Cliffs t="dusk" door={ease01(f, 4, len - 4)} />
      <path d="M -200 760 L 2200 760 L 2200 1300 L -200 1300 Z" fill={PAL.dusk.sand} stroke={INK} strokeWidth={SW} />
      {/* 26.11: осыпь щебня у входа, корзины, кувшин с водой, дальняя группа рабочих у костра */}
      <path d="M 820 790 C 880 740 1060 740 1120 790 Z" fill={mix(PAL.dusk.sand, '#000000', 0.12)} stroke={INK} strokeWidth={5} />
      {Array.from({length: 9}, (_, i) => <G key={`rb${i}`} x={840 + random(`ctr${i}`) * 260} y={800 + random(`cty${i}`) * 40} s={0.12 + random(`cts${i}`) * 0.1}><Rock c="#a88a6a" /></G>)}
      <G x={420} y={960} s={0.8}><Basket fill="grain" /></G><G x={1560} y={980} s={0.7}><Pottery n={2} seed="ctp" /></G>
      <g transform="translate(1780 900)"><path d="M -40 0 L 0 -30 L 40 0 Z" fill="#6a4a26" /><path d={`M -20 -10 C -10 ${-60 + Math.sin(f / 3) * 6} 10 -60 20 -10 Z`} fill="#ffb347" stroke={INK} strokeWidth={4} /></g>
      {[0, 1].map((i) => <P key={`fw${i}`} f={f + i * 13} id={`fw${i}`} x={1700 + i * 170} y={920} s={0.26} look={[EG.w2, EG.w3][i]} act="sit" facing={i ? -1 : 1} />)}
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`ct${i}`} x={780 + i * 380} y={900} s={0.5} look={[EG.w1, EG.w4][i]} act="work" facing={i ? -1 : 1} />)}
      <Torch f={f} x={640} y={760} s={1} /><Torch f={f} x={1300} y={760} s={1} />
      {[0, 1, 2].map((i) => <Cue key={i} f={f} at={6 + i * 22} name="stone" vol={0.1} />)}
      <Write f={f} at={16} x={960} y={160} text="tombs cut into the rock" size={70} color="#fff4dc" halo="#1c1030" />
    </EgFrame>
  );
};

// разрез скалы: длинный коридор вниз к камере
export const P6Section: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, len - 8);
  return (
    <EgFrame f={f} light={{dark: 0.3, tint: '#03040c', pools: [{x: 1500, y: 860, r: 400, c: '#ffd060', k: 0.6}]}} bg="#2a3466">
      <SkyT f={f} t="dusk" id="p6s" />
      <path d="M -200 1300 L -200 300 C 200 240 500 320 800 260 L 2200 300 L 2200 1300 Z" fill="#b8865a" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M -200 ${420 + i * 130} C 600 ${400 + i * 130} 1400 ${440 + i * 130} 2200 ${420 + i * 130}`} stroke="#a07448" strokeWidth={6} fill="none" />)}
      {/* 26.11: слои разного цвета, камешки в толще, трещины, на поверхности — палатки и вход */}
      {[0, 2, 4].map((i) => <path key={`ly${i}`} d={`M -200 ${420 + i * 130} C 600 ${400 + i * 130} 1400 ${440 + i * 130} 2200 ${420 + i * 130} L 2200 ${550 + i * 130} C 1400 ${570 + i * 130} 600 ${530 + i * 130} -200 ${550 + i * 130} Z`} fill="#a07448" opacity={0.25} />)}
      {Array.from({length: 26}, (_, i) => <ellipse key={`pb${i}`} cx={random(`sp${i}`) * 1920} cy={400 + random(`sq${i}`) * 680} rx={8 + random(`sr${i}`) * 14} ry={6 + random(`sr${i}`) * 8} fill="#8a6440" />)}
      {[[1600, 360], [180, 520]].map(([x, y], i) => <path key={`ck${i}`} d={`M ${x} ${y} l 20 50 l -16 40 l 24 60`} stroke="#6a4a2a" strokeWidth={5} fill="none" />)}
      <G x={1700} y={304} s={0.4}><Tent /></G><G x={1900} y={306} s={0.32}><Tent c="#d8c8a8" /></G>
      <path d="M 270 316 L 270 290 L 330 300 L 330 330 Z" fill="#2a1408" stroke={INK} strokeWidth={4} />
      <path d="M 300 330 L 600 500 L 900 560 L 1200 700 L 1420 820" stroke="#2a1408" strokeWidth={50} fill="none" strokeLinejoin="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - k} />
      {k > 0.95 && <><rect x={1400} y={760} width={220} height={140} fill="#2a1408" stroke={INK} strokeWidth={6} /><Treasure f={f} x={1510} y={900} s={0.22} glow={0.5} /></>}
      <Cue f={f} at={4} name="swish" vol={0.1} />
      <Write f={f} at={6} x={1300} y={180} text="hidden, deep inside" size={70} color="#fff4dc" halo="#1c1030" />
    </EgFrame>
  );
};

// Долина царей: закат
export const P6Valley: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Rays f={f} x={1500} y={560} ang={170} spread={30} len={1900} n={6} c="#ffe0a0" k={0.1} />
      <SkyT f={f} t="sunset" id="p6v" />
      <Cliffs t="sunset" y={820} />
      <path d="M 500 1300 C 700 1000 900 880 960 820 C 1020 880 1200 1000 1400 1300 Z" fill="#e8b47a" stroke={INK} strokeWidth={SW} />
      {[[700, 840], [1220, 860]].map(([x, y], i) => <g key={i}><rect x={x - 30} y={y - 50} width={60} height={50} fill="#1a100a" stroke={INK} strokeWidth={4} /><path d={`M ${x - 40} ${y - 50} L ${x + 40} ${y - 50}`} stroke={INK} strokeWidth={8} /><path d={`M ${x - 50} ${y} C ${x - 30} ${y - 16} ${x + 30} ${y - 16} ${x + 50} ${y}`} fill="#c08a5a" /></g>)}
      {/* 26.11: тропа с процессией, хижины стражи, камни */}
      {[0, 1, 2].map((i) => <P key={`pc${i}`} f={f + i * 8} id={`vp${i}`} x={walkX(860 + i * 40, f, 0.12, 1)} y={940 + i * 46} s={0.14 + i * 0.03} look={[EG.w1, EG.scribe, EG.w4][i]} act="walk" facing={1} />)}
      <G x={360} y={830} s={0.35}><MudHouse /></G><G x={1600} y={840} s={0.3}><MudHouse c="#d0a878" /></G>
      {[[300, 1000, 0.5], [1640, 1040, 0.6], [520, 1150, 0.4], [1480, 1180, 0.45]].map(([x, y, s], i) => <G key={`vr${i}`} x={x} y={y} s={s}><Rock c="#c8905a" /></G>)}
      <Write f={f} at={4} x={960} y={160} text="a desert valley near Thebes" size={66} color="#fff4dc" halo="#5a2a40" until={ev.vk - 2} />
      <Gold f={f} at={ev.vk} x={960} y={170} text="THE VALLEY OF THE KINGS" size={96} />
    </EgFrame>
  );
};

// грабители и в Долине: мешок, золото сыплется
export const P6Robbed: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 760, y: 560, r: 700}], 0.7)} bg="#120c06" vig="#000">
      <Hall f={f} id="p6r" wall="#c8a878" floor="#5a3e28" />
      <P f={f} id="rb3" x={760} y={1000} s={0.62} look={EG.thief} act="look" facing={1} hold={TorchH(f)} holdName="torch" />
      <P f={f} id="rb4" x={1200} y={1000} s={0.62} look={{...EG.thief, skin: '#a86a40'}} act="carry" facing={-1} hold={<Sack s={1} />} holdName="sack" />
      {Array.from({length: 6}, (_, i) => { const k = ((f + i * 8) % 40) / 40; return <circle key={i} cx={1160 + i * 10} cy={860 + k * 140} r={10} fill="#ffd45a" stroke={INK} strokeWidth={3} opacity={1 - k * 0.5} />; })}
      <Cue f={f} at={8} name="plink" vol={0.12} />
      <Write f={f} at={4} x={960} y={160} text="robbed too..." size={80} color="#fff4dc" halo="#120c06" />
    </EgFrame>
  );
};

// одна дверь уцелела: печать, песок
export const P6Sealed: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.5, tint: '#05030a', pools: [{x: 960, y: 560, r: 700, c: '#ffd060', k: 0.5}]}} bg="#2a1c10">
      {/* 26.11: коридор в перспективе — стены, потолок, ступени вниз, факелы в нишах */}
      <rect x={-200} y={-200} width={2400} height={1500} fill="#a8805a" />
      <path d="M -200 -200 L 560 160 L 560 1000 L -200 1300 Z" fill="#8a6440" stroke={INK} strokeWidth={SW} />
      <path d="M 2200 -200 L 1360 160 L 1360 1000 L 2200 1300 Z" fill="#7a5638" stroke={INK} strokeWidth={SW} />
      <path d="M -200 -200 L 2200 -200 L 1360 160 L 560 160 Z" fill="#6a4a30" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2, 3].map((i) => <path key={`lw${i}`} d={`M -200 ${60 + i * 240} L 560 ${300 + i * 180}`} stroke="#6a4a30" strokeWidth={4} />)}
      {[0, 1, 2, 3].map((i) => <path key={`rw${i}`} d={`M 2200 ${60 + i * 240} L 1360 ${300 + i * 180}`} stroke="#5a3e28" strokeWidth={4} />)}
      <Hiero x={40} y={300} n={8} seed="sdl" s={1} c="#4a2a14" /><Hiero x={1480} y={340} n={8} seed="sdr" s={1} c="#3a2010" />
      <Torch f={f} x={260} y={480} s={0.9} /><Torch f={f} x={1660} y={480} s={0.9} />
      <rect x={640} y={220} width={640} height={760} fill="#d8c0a0" stroke={INK} strokeWidth={SW} />
      <Hiero x={700} y={300} n={14} seed="sd1" s={1.1} c="#5a3a1a" /><Hiero x={700} y={360} n={14} seed="sd2" s={1.1} c="#5a3a1a" />
      <g transform="translate(960 620)"><circle r={70} fill="#8a3a2a" stroke={INK} strokeWidth={6} /><Hiero x={-50} y={0} n={3} seed="seal" s={1} c="#f4d8b0" /></g>
      <path d="M 640 600 L 1280 640" stroke="#c4a46c" strokeWidth={8} />
      <path d="M -200 980 C 400 900 1500 960 2200 900 L 2200 1300 L -200 1300 Z" fill="#c8a070" stroke={INK} strokeWidth={SW} />
      {[0, 1, 2].map((i) => <path key={`stp${i}`} d={`M ${520 - i * 120} ${1060 + i * 80} L ${1400 + i * 120} ${1060 + i * 80}`} stroke="#a8804e" strokeWidth={6} />)}
      {Array.from({length: 6}, (_, i) => <G key={`sr${i}`} x={300 + i * 280 + random(`sdr${i}`) * 80} y={1000 + random(`sdy${i}`) * 60} s={0.18}><Rock c="#b8905e" /></G>)}
      <path d={`M 940 220 L 960 ${500} L 980 220`} fill="none" stroke="#ffd060" strokeWidth={4} opacity={0.6 + 0.3 * Math.sin(f / 8)} />
      <Write f={f} at={4} x={960} y={130} text="but one survived" size={78} color="#fff4dc" halo="#2a1c10" />
    </EgFrame>
  );
};

// Картер со свечой у двери, 1922
export const P6Carter: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.7, tint: '#02020a', pools: [{x: 1050, y: 500, r: 560, c: '#ffc060', k: 0.8, flick: 0.07}]}} bg="#0c0806" vig="#000">
      <WallDress c="#6a5038" floorY={1060} id="p6ca" frieze={false} />
      {/* 26.11: ступени вниз, лом, корзина щебня, керосиновая лампа на ящике */}
      {[0, 1, 2, 3].map((i) => <path key={`cs${i}`} d={`M ${-200} ${300 + i * 150} L ${120 + i * 30} ${300 + i * 150} L ${120 + i * 30} ${450 + i * 150}`} fill="none" stroke="#4a3424" strokeWidth={6} />)}
      <path d="M 1100 1060 L 1180 760" stroke="#5a5a64" strokeWidth={10} strokeLinecap="round" />
      <G x={1840} y={1080} s={0.8}><Basket fill="grain" /></G>
      <g transform="translate(240 1060)"><rect x={-70} y={-80} width={140} height={80} fill="#a8804e" stroke={INK} strokeWidth={5} /><g transform="translate(0 -80)"><rect x={-16} y={-50} width={32} height={50} rx={6} fill="#c8402a" stroke={INK} strokeWidth={4} /><rect x={-10} y={-46} width={20} height={36} fill="#ffe8a0" /></g></g>
      <rect x={1160} y={160} width={600} height={900} fill="#c8b090" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 6}, (_, r) => <path key={`dr${r}`} d={`M 1160 ${300 + r * 130} L 1760 ${300 + r * 130}`} stroke="#a8906e" strokeWidth={4} />)}
      <Hiero x={1300} y={240} n={7} seed="cdoor" s={1} c="#5a3a1a" />
      <g transform="translate(1460 620)"><circle r={54} fill="#8a3a2a" stroke={INK} strokeWidth={5} /></g>
      <path d="M 1160 600 L 1760 640" stroke="#c4a46c" strokeWidth={7} />
      <circle cx={1220} cy={460} r={30} fill="#0a0604" stroke={INK} strokeWidth={5} />
      <P f={f} id="carter" x={860} y={1080} s={0.82} look={EG.carter} act="look" facing={1} hold={<g><rect x={-12} y={-60} width={24} height={60} fill="#fff4dc" stroke={INK} strokeWidth={4} /><path d={`M 0 -60 C 12 -80 ${8 + Math.sin(f / 3) * 3} -96 0 -104 C -8 -90 -10 -76 0 -60 Z`} fill="#ffb347" stroke={INK} strokeWidth={3} /></g>} holdName="candle" />
      <Hp f={f} x={480} y={1100} s={0.6} act="look" facing={1} />
      <Gold f={f} at={4} x={560} y={180} text="1922" size={130} />
      <Write f={f} at={16} x={560} y={300} text="Howard Carter" size={64} color="#fff4dc" halo="#0c0806" />
    </EgFrame>
  );
};

// крупно: глаз у дырки, свеча
export const P6Eye: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const wide = ease01(f, 20, 30);
  return (
    <EgFrame f={f} light={{dark: 0.6, tint: '#02020a', pools: [{x: 1240, y: 520, r: 600, c: '#ffc060', k: 0.8, flick: 0.07}]}} bg="#0c0806" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#c8b090" />
      <circle cx={1240} cy={540} r={140} fill="#1a0e04" stroke={INK} strokeWidth={10} />
      <Glow id="p6eg" x={1240} y={540} r={260} c="#ffd060" k={0.5 + 0.4 * wide} />
      <g transform="translate(700 540)">
        <path d="M -300 0 C -200 -170 200 -170 300 0 C 200 170 -200 170 -300 0 Z" fill="#fbf6ec" stroke={INK} strokeWidth={10} />
        <circle cx={60} cy={0} r={90 + wide * 10} fill="#5a3420" stroke={INK} strokeWidth={6} /><circle cx={60} cy={0} r={46 - wide * 14} fill="#1d100b" /><circle cx={30} cy={-34} r={20} fill="#fff" />
        <path d={`M -320 ${-60 - wide * 60} C -200 ${-200 - wide * 40} 200 ${-200 - wide * 40} 320 ${-60 - wide * 60}`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      </g>
      <Cue f={f} at={20} name="twinkle" vol={0.14} />
    </EgFrame>
  );
};

// золото повсюду
export const P6Gold: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.5, tint: '#050302', pools: [{x: 960, y: 640, r: 1100, c: '#ffd060', k: 0.8}]}} bg="#2a1c10" vig="#000">
      <WallDress c="#5a4028" floorY={900} floor="#4a3420" id="p6gd" />
      {/* 26.11: стражи-статуи, сундуки, амфоры, колесница по краям */}
      {[260, 1660].map((x, i) => <G key={x} x={x} y={980} s={1.3}><Statue c="#2a2a2a" /></G>)}
      <G x={520} y={1000} s={1}><Chest open /></G><G x={1420} y={1010} s={0.9}><Chest /></G>
      <G x={700} y={940} s={0.9}><Pottery n={3} seed="gdp" /></G><G x={1250} y={940} s={0.8}><Pottery n={2} seed="gdq" /></G>
      <Treasure f={f} x={960} y={960} s={1.5} />
      <Cue f={f} at={2} name="twinkle" vol={0.16} />
      <Gold f={f} at={6} x={960} y={160} text="GOLD EVERYWHERE" size={110} />
    </EgFrame>
  );
};

/* ===================== часть 7 ===================== */

export const P7Hour: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dusk', [{x: 960, y: 560, r: 600, c: '#ffb070', k: 0.5}])} bg="#2a3466">
      <Outdoor f={f} t="dusk" id="p7h" horizon={660} />
      <g transform="translate(960 640)"><Hourglass f={f + 120} s={1.6} /></g>
      <Write f={f} at={4} x={960} y={140} text="time gets strange" size={84} color="#fff4dc" halo="#1c1030" />
    </EgFrame>
  );
};

// египтяне Нового царства сами глазеют на древние пирамиды
export const P7Visitors: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p7v" horizon={640} pyr={false} />
      <GreatPyramid cx={1200} base={820} w={1000} h={560} casing />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 8} id={`vi${i}`} x={300 + i * 200} y={1040} s={[0.56, 0.52, 0.34][i]} look={[EG.w3, EG.wom, EG.kid][i]} act={i === 0 ? 'point' : 'look'} facing={1} />)}
      <Write f={f} at={ev.anc} x={1200} y={170} text="ancient... even for Egyptians" size={64} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// принц Тутмос на охоте в пустыне
export const P7Thut: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const bow = <g><path d="M 0 -130 C 50 -70 50 70 0 130" fill="none" stroke="#6a4a26" strokeWidth={10} /><path d="M 0 -130 L 0 130" stroke="#efe2c2" strokeWidth={3} /></g>;
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p7t" horizon={600} pyr={false} />
      <P f={f} id="thut" x={walkX(360, f, 0.6)} y={1040} s={0.6} look={EG.prince} act="walk" facing={1} hold={bow} holdName="bow" />
      <Gold f={f} at={4} x={1400} y={170} text="≈ 1400 BC" size={100} />
      <Write f={f} at={ev.prince} x={1400} y={290} text="prince Thutmose" size={64} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// Сфинкс в песке по плечи (закат)
export const P7Buried: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p7b" />
      <GreatPyramid cx={1560} base={700} w={700} h={420} casing t="sunset" shadow={false} />
      <Ground t="sunset" y={700} id="p7b" />
      <Sphinx x={900} y={1000} s={1.15} buried={0.85} nose stele={false} t="sunset" />
      <Write f={f} at={4} x={760} y={170} text="buried up to its shoulders" size={66} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// стела сна крупно
export const P7Stele: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon', [{x: 960, y: 500, r: 700, c: '#fff1c4', k: 0.4}])} bg="#e9cf96">
      {/* 26.11: стела стоит между лап Сфинкса: небо, грудь Сфинкса, лапы по бокам, песок */}
      <SkyT f={f} t="noon" id="p7stl" />
      <path d="M 300 -200 L 1620 -200 L 1560 1100 L 360 1100 Z" fill="#e0b878" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 7}, (_, i) => <path key={`ch${i}`} d={`M ${330 + i * 2} ${-80 + i * 170} L ${1590 - i * 2} ${-80 + i * 170}`} stroke="#b88a50" strokeWidth={5} />)}
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(${960 + sd * 700} 1100)`}><path d={`M ${-220} 0 L ${-220} -260 C -220 -330 220 -330 220 -260 L 220 0 Z`} fill="#d8ae70" stroke={INK} strokeWidth={SW} />{[-1, 0, 1].map((k) => <path key={k} d={`M ${k * 70} -40 L ${k * 70} 0`} stroke={INK} strokeWidth={5} />)}{[0, 1, 2].map((r) => <path key={`r${r}`} d={`M -220 ${-80 - r * 70} L 220 ${-80 - r * 70}`} stroke="#b88a50" strokeWidth={4} />)}</g>)}
      <path d="M -200 1060 C 400 1040 1500 1070 2200 1050 L 2200 1300 L -200 1300 Z" fill={PAL.noon.sand} stroke={INK} strokeWidth={SW} />
      <path d="M 560 1100 L 560 300 C 560 100 1360 100 1360 300 L 1360 1100 Z" fill="#e0d0b0" stroke={INK} strokeWidth={SW} />
      <g transform="translate(960 330) scale(0.32)"><Sphinx x={0} y={0} s={1} stele={false} nose /></g>
      {Array.from({length: 9}, (_, i) => <Hiero key={i} x={620} y={420 + i * 64} n={16} seed={`st${i}`} s={1.1} c="#5a3a1a" />)}
      <Gold f={f} at={4} x={960} y={110} text="THE DREAM STELE" size={90} />
    </EgFrame>
  );
};

// Тутмос спит в тени Сфинкса
export const P7Sleep: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p7s" />
      <Ground t="noon" y={700} id="p7s" />
      <Sphinx x={1200} y={1000} s={1.2} buried={0.8} nose stele={false} />
      <path d="M 300 1000 C 500 940 800 940 900 1000 Z" fill="#7a5426" opacity={0.25} />
      <P f={f} id="thS" x={560} y={1000} s={0.56} look={EG.prince} act="sit" facing={1} eyes={0} />
      {[0, 1, 2].map((i) => { const k = ((f + i * 20) % 60) / 60; return <text key={i} x={640 + k * 80} y={520 - k * 120} fontFamily="'Patrick Hand', 'Comic Sans MS'" fontWeight={700} fontSize={50 + k * 20} fill="#2a1408" opacity={1 - k}>z</text>; })}
      <Write f={f} at={4} x={760} y={160} text="he fell asleep in its shadow" size={64} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// сон: Сфинкс говорит
export const P7Dream: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.35, tint: '#0a0420', pools: [{x: 1100, y: 420, r: 800, c: '#c8a0ff', k: 0.7}]}} bg="#2a1a50">
      <defs><radialGradient id="p7dg"><stop offset="0" stopColor="#8a6ad0" /><stop offset="1" stopColor="#1a0e3a" /></radialGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#p7dg)" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={random(`dr${i}`) * 1920} cy={random(`dy${i}`) * 1080} r={2 + random(`dz${i}`) * 4} fill="#fff6d6" opacity={0.4 + 0.4 * Math.sin(f / 9 + i)} />)}
      <g transform="translate(1100 1100) scale(1.5)"><Sphinx x={0} y={0} s={1} stele={false} nose t="dusk" /></g>
      <Glow id="p7dgl" x={1350} y={450} r={400} c="#e0c8ff" k={0.6} />
      <P f={f} id="thD" x={420} y={1080} s={0.62} look={EG.prince} act="look" facing={1} />
      <Cue f={f} at={6} name="twinkle" vol={0.14} />
      <Write f={f} at={6} x={760} y={180} text="the Sphinx spoke to him" size={70} color="#f4e8ff" halo="#2a1a50" />
    </EgFrame>
  );
};

// обещание: корона над головой
export const P7Promise: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.35, tint: '#0a0420', pools: [{x: 960, y: 400, r: 700, c: '#ffd060', k: 0.7}]}} bg="#2a1a50">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2670" />
      {/* 26.11: сонное небо — звёзды, мягкие облака, барханы и пирамиды силуэтами */}
      {Array.from({length: 50}, (_, i) => <circle key={`ps${i}`} cx={random(`prs${i}`) * 1920} cy={random(`pry${i}`) * 700} r={2 + random(`prz${i}`) * 3} fill="#fff6d6" opacity={0.4 + 0.4 * Math.sin(f / 9 + i)} />)}
      {[[300, 300, 0.8], [1600, 240, 0.7], [1300, 560, 0.5]].map(([x, y, s], i) => <G key={`pc${i}`} x={x} y={y} s={s}><Cloud w={360} c="#7a62b0" o={0.6} /></G>)}
      <path d="M 1200 840 L 1450 600 L 1700 840 Z M 1600 840 L 1760 690 L 1920 840 Z" fill="#2a1a50" />
      <path d="M -200 860 C 200 780 600 820 960 800 C 1300 780 1700 830 2200 790 L 2200 1300 L -200 1300 Z" fill="#2a1a50" />
      <P f={f} id="thP" x={960} y={1080} s={0.82} look={EG.prince} act="look" />
      {pop(f, 4) > 0 && <g transform={`translate(960 ${280 + Math.sin(f / 10) * 10}) scale(${2.2 * pop(f, 4)})`}><g transform="translate(0 30)"><path d="M -40 0 L -40 -50 L -10 -50 L -10 -20 L 40 -20 L 40 0 Z" fill="#c8402a" stroke={INK} strokeWidth={5} /><path d="M -10 -20 C -20 -80 10 -110 20 -120 C 30 -100 30 -60 20 -20 Z" fill="#f4eee0" stroke={INK} strokeWidth={5} /></g></g>}
      <Glow id="p7pg" x={960} y={260} r={380} c="#ffd060" k={0.7} />
      <Cue f={f} at={4} name="twinkle" vol={0.12} />
      <Write f={f} at={ev.sand} x={960} y={1000} text={'"clear the sand and you will be king"'} size={60} color="#ffd45a" halo="#2a1a50" />
    </EgFrame>
  );
};

// расчищают песок корзинами
export const P7Clear: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 0, len);
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <SkyT f={f} t="dawn" id="p7c" />
      <Ground t="dawn" y={700} id="p7c" />
      <GreatPyramid cx={1700} base={700} w={500} h={300} casing t="dawn" shadow={false} />
      <Sphinx x={1100} y={1000} s={1.1} buried={0.8 - 0.6 * k} nose stele={false} t="dawn" />
      {/* 26.11: отвалы песка растут, полные корзины, вторая бригада вдали */}
      <path d={`M 40 1060 C 120 ${1060 - 160 * k} 300 ${1060 - 170 * k} 380 1060 Z`} fill={PAL.dawn.sandSh} stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <G key={`cb${i}`} x={720 + i * 70} y={1080 + (i % 2) * 12} s={0.55}><Basket fill="grain" /></G>)}
      <P f={f} id="thCl" x={1790} y={1060} s={0.4} look={EG.prince} act="point" facing={-1} crown="nemes" />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 7} id={`cl${i}`} x={340 + i * 160} y={1040 - i * 10} s={0.46} look={[EG.w1, EG.w2, EG.w4][i]} act={i === 1 ? 'carry' : 'work'} facing={1} hold={i === 1 ? <path d="M -50 0 C -50 60 50 60 50 0 Z" fill="#c49a5a" stroke={INK} strokeWidth={5} /> : undefined} holdName="basket" />)}
      <Cue f={f} at={6} name="rustle" vol={0.12} />
    </EgFrame>
  );
};

// стал фараоном
export const P7King: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, ev.phar - 10, ev.phar + 4);
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 900}], 0.45)} bg="#3a2a1a">
      <Hall f={f} id="p7k" wall="#b89068" floor="#5a3e28" />
      <P f={f} id="thK" x={960} y={1000} s={0.78} look={EG.prince} act="idle" mood="happy" crown="double" />
      <g transform={`translate(0 ${-(1 - k) * 200})`} opacity={k}></g>
      <P f={f} id="prK" x={1420} y={1000} s={0.62} look={EG.scribe} act="clap" facing={-1} />
      <Cue f={f} at={ev.phar} name="tada" vol={0.14} />
      <Gold f={f} at={ev.phar} x={960} y={150} text="PHARAOH THUTMOSE IV" size={84} />
    </EgFrame>
  );
};

// Сфинкс сегодня: стела между лап, туристы
export const P7Paws: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p7p" />
      <GreatPyramid cx={1600} base={640} w={600} h={380} casing={false} shadow={false} />
      <Ground t="noon" y={640} id="p7p" />
      <Sphinx x={960} y={980} s={1.25} stele />
      <path d="M 820 820 L 820 980" stroke="#d9472b" strokeWidth={6} />
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`tp${i}`} x={240 + i * 140} y={1040} s={0.3} look={[MODERN, EG.carter][i]} act={i ? 'point' : 'look'} facing={1} />)}
      <Write f={f} at={4} x={700} y={180} text="the tablet still stands there" size={64} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// Хаэмуасет у осыпающейся пирамиды
export const P7Khaem: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p7kh" horizon={640} pyr={false} />
      <GreatPyramid cx={1260} base={860} w={1000} h={560} casing={false} t="sunset" />
      {[[900, 830], [980, 850], [1500, 840]].map(([x, y], i) => <Block key={i} x={x} y={y} w={90} h={50} />)}
      <P f={f} id="khaem" x={walkX(260, f, 0.5)} y={1020} s={0.56} look={{...EG.prince, coat: '#f4eedc', beads: '#3f9aa6'}} act="walk" facing={1} />
      <Gold f={f} at={4} x={760} y={160} text="≈ 1250 BC" size={90} />
      <Write f={f} at={ev.name} x={760} y={270} text="prince Khaemwaset" size={64} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// реставрация: леса, блоки поднимают
export const P7Restore: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const up = (f % 60) / 60;
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p7r" horizon={560} pyr={false} />
      <GreatPyramid cx={960} base={960} w={1500} h={900} casing={false} />
      {[600, 760, 920].map((x, i) => <path key={i} d={`M ${x} 960 L ${x + 20} ${560 + i * 30}`} stroke="#7a5228" strokeWidth={10} />)}
      <path d="M 580 680 L 960 640" stroke="#7a5228" strokeWidth={10} />
      <path d={`M 900 640 L 900 ${900 - up * 200}`} stroke="#c4a46c" strokeWidth={5} />
      <Block x={900} y={900 - up * 200} w={90} h={60} />
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`rs${i}`} x={1200 + i * 200} y={1020} s={0.46} look={[EG.w1, EG.w3][i]} act="work" facing={-1} />)}
      <Cue f={f} at={10} name="thud" vol={0.1} />
      <Write f={f} at={4} x={1300} y={170} text="restoring old pyramids" size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// подпись на камне
export const P7Sign: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, len - 10);
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#e9cf96">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e9cf96" />
      {Array.from({length: 4}, (_, r) => <path key={r} d={`M -200 ${200 + r * 220} L 2200 ${200 + r * 220}`} stroke="#c4a46c" strokeWidth={8} />)}
      {/* 26.11: вертикальные швы блоков, выбоины, старые следы кладки, край пирамиды с небом */}
      {Array.from({length: 4}, (_, r) => Array.from({length: 5}, (_, c) => <path key={`v${r}${c}`} d={`M ${-100 + c * 520 + (r % 2) * 260} ${200 + r * 220 - 220} l 0 220`} stroke="#c4a46c" strokeWidth={8} />))}
      {Array.from({length: 14}, (_, i) => <ellipse key={`pt${i}`} cx={random(`sgx${i}`) * 1920} cy={random(`sgy${i}`) * 1080} rx={10 + random(`sgr${i}`) * 22} ry={7} fill="#d4b47a" />)}
      <path d="M 1720 -200 L 2200 -200 L 2200 600 Z" fill="#ffb070" stroke={INK} strokeWidth={SW} />
      <path d="M 1720 -200 L 2200 600" stroke={INK} strokeWidth={SW} />
      <rect x={380} y={340} width={1160} height={260} fill="#f1e0b0" stroke="#a8844e" strokeWidth={6} />
      <Hiero x={440} y={470} n={18} seed="khsig" s={1.6} c="#3a2410" k={k} w={7} />
      <EgArm from={[1500, 1300]} to={[440 + Math.floor(18 * k) * 64 + 90, 560]} w={110}><g transform="rotate(150) translate(0 100)"><Chisel2 /></g></EgArm>
      <Cue f={f} at={4} name="stone" vol={0.12} />
      <Write f={f} at={len - 24} x={960} y={780} text={'"restored by Khaemwaset"'} size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};
const Chisel2 = () => <g transform="scale(1.6)"><rect x={-10} y={-120} width={20} height={110} rx={6} fill="#c8743a" stroke={INK} strokeWidth={5} /><path d="M -10 -10 L 10 -10 L 4 14 L -4 14 Z" fill="#d88a4a" stroke={INK} strokeWidth={4} /></g>;

// изучает древнюю статую с лампой
export const P7Study: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 1100, y: 600, r: 800}], 0.55)} bg="#2a1c10">
      <Hall f={f} id="p7st" wall="#a8805a" floor="#4a3420" />
      <g transform="translate(1300 960)"><rect x={-140} y={-140} width={280} height={140} fill="#c8b8a0" stroke={INK} strokeWidth={SW} /><g transform="translate(0 -140) scale(1.1)"><Bust beard /></g></g>
      <P f={f} id="khS" x={760} y={1000} s={0.66} look={{...EG.prince, coat: '#f4eedc', beads: '#3f9aa6'}} act="look" facing={1} hold={<Scroll s={0.9} open={0.8} />} holdName="scroll" />
      <Lamp f={f} x={1060} y={720} s={1.3} />
      <Write f={f} at={4} x={960} y={160} text="Egypt's own archaeologists" size={70} color="#fff4dc" halo="#2a1c10" />
    </EgFrame>
  );
};

export const P7First: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset', [{x: 760, y: 560, r: 700, c: '#ffb070', k: 0.5}])} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p7f" horizon={680} />
      <P f={f} id="khF" x={760} y={1240} s={1.15} look={{...EG.prince, coat: '#f4eedc', beads: '#3f9aa6'}} act="idle" mood="happy" />
      <Gold f={f} at={ev.first} x={1340} y={300} text="THE FIRST" size={110} />
      <Gold f={f} at={ev.first + 8} x={1340} y={430} text="EGYPTOLOGIST" size={110} />
    </EgFrame>
  );
};

export const PARTS67 = (): Sh[][] => [[
  {at: 0, name: 'ночная пирамида', el: (e) => <P6Night ev={{tomb: e('biggest tomb')}} />},
  {at: 'everyone knew', name: 'метка клада', el: () => <P6Pin ev={{}} />},
  {at: 'the pyramids were robbed', name: 'грабители', el: () => <P6Robbers ev={{}} />},
  {at: 'probably within', name: 'уходят', el: () => <P6Escape ev={{}} />},
  {at: 'by the time', name: 'пусто', el: (e) => <P6Empty ev={{empty: e('already empty')}} />},
  {at: 'so later', name: 'новый план', el: (_, len) => <P6Plan ev={{}} len={len} />},
  {at: 'instead of giant', name: 'вырубают', el: (_, len) => <P6CutRock ev={{}} len={len} />},
  {at: 'deep into', name: 'разрез скалы', el: (_, len) => <P6Section ev={{}} len={len} />},
  {at: 'in a desert', name: 'Долина царей', el: (e) => <P6Valley ev={{vk: e('valley of the kings')}} />},
  {at: 'most of those', name: 'ограблены тоже', el: () => <P6Robbed ev={{}} />},
  {at: 'but one survived', name: 'печать', el: () => <P6Sealed ev={{}} />},
  {at: 'in 1922', name: 'Картер', el: () => <P6Carter ev={{}} />},
  {at: 'looked through', name: 'глаз', el: () => <P6Eye ev={{}} />},
  {at: 'and saw gold', name: 'золото', el: () => <P6Gold ev={{}} />},
], [
  {at: 0, name: 'часы', el: () => <P7Hour ev={{}} />},
  {at: 'the pyramids were so', name: 'египтяне-туристы', el: (e) => <P7Visitors ev={{anc: e('treated')}} />},
  {at: 'around 1400', name: 'Тутмос', el: (e) => <P7Thut ev={{prince: e('a prince')}} />},
  {at: 'found the great', name: 'Сфинкс в песке', el: () => <P7Buried ev={{}} />},
  {at: 'according to', name: 'стела', el: () => <P7Stele ev={{}} />},
  {at: 'he fell asleep', name: 'сон в тени', el: () => <P7Sleep ev={{}} />},
  {at: 'and the sphinx spoke', name: 'Сфинкс говорит', el: () => <P7Dream ev={{}} />},
  {at: 'it promised', name: 'корона', el: (e) => <P7Promise ev={{sand: e('make him')}} />},
  {at: 'cleared away', name: 'расчистка', el: (_, len) => <P7Clear ev={{}} len={len} />},
  {at: 'he did it', name: 'фараон', el: (e) => <P7King ev={{phar: e('became pharaoh')}} />},
  {at: 'and the tablet', name: 'стела между лап', el: () => <P7Paws ev={{}} />},
  {at: 'a century and', name: 'Хаэмуасет', el: (e) => <P7Khaem ev={{name: e('chimacet', 1)}} />},
  {at: 'went around', name: 'реставрация', el: () => <P7Restore ev={{}} />},
  {at: 'and he signed', name: 'подпись', el: (_, len) => <P7Sign ev={{}} len={len} />},
  {at: "that's jaw", name: 'челюсть 4', el: (e) => <JawShot ev={{jaw: e('jaw')}} n={4} t="sunset" />},
  {at: 'ancient egypt had', name: 'изучает', el: () => <P7Study ev={{}} />},
  {at: 'some historians', name: 'первый египтолог', el: (e) => <P7First ev={{first: e('the first')}} />},
]];
