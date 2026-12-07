// Ролик 3 — части 8–9: древние туристы (Геродот, граффити, Адриан, обелиски в Рим); Клеопатра и счёт лет.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl} from '../HepuTest';
import {Cue, ease01, pop, Counter} from '../kit';
import {Ev, mix} from '../en01/shots1';
import {Sil, Glow, Rays} from '../en02/light';
import {walkX, Look} from '../en02/people';
import {EgX as ChalkX} from './stage';
import {EG, GreatPyramid, Block, Palm, Boat, Obelisk, Colossus, Lighthouse, SkyT, FarNile, Ground, PAL, Torch, Sea, GreekCity} from './egypt';
import {G, ReliefFigure, Pottery, MudHouse, Amphora, Rock, WallDress, Brazier, Basket, LotusColumn} from './props3';
import {EgFrame, Outdoor, P, Hp, Hall, Split, PapyrusBg, Write, Gold, lightOf, torchLight, Lamp, Scroll, Dust, Hiero, Bust, IPhone, RomeDome, Frame, Treasure, EgArm} from './stage';
import {Crowned, MODERN} from './s12';
import {JawShot} from './s3';

type Sh = {at: string | 0; n?: number; name: string; el: (e: (p: string, n?: number, off?: number) => number, len: number) => React.ReactNode};

const HADRIAN: Look = {...EG.roman, beard: 'short', hair: '#4a3a2a', coat: '#f4f0e6', trim: '#7a3a8a', long: true};
const ALEX: Look = {...EG.soldier, beard: 'none', hair: '#c89a50', hairStyle: 'shaggy', coat: '#a83a2a', coatSh: '#7a2a1e', trim: '#d8b040', skin: '#e0b090', skinSh: '#b8886a'};
const PTOL: Look = {...EG.roman, beard: 'short', hair: '#5a3a20', coat: '#e0d0b0', trim: '#2a4a8a'};
const OilLamp = (f: number) => <g transform="scale(0.8)"><path d="M -40 0 C -40 -24 30 -24 50 -12 L 64 -16 L 56 0 Z" fill="#b86a3a" stroke={INK} strokeWidth={5} /><path d={`M 60 -18 C 70 -40 64 -52 ${60 + Math.sin(f / 3) * 3} -62 C 52 -48 50 -32 60 -18 Z`} fill="#ffb347" stroke={INK} strokeWidth={4} /></g>;

// роспись коридора гробницы (Долина царей)
const TombWall: React.FC<{id: string; reliefs?: boolean}> = ({id, reliefs = true}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#e8d4a8" />
    {/* 26.11: звёздный потолок, нижний регистр с процессией, трещины и сколы */}
    <rect x={-200} y={-200} width={2400} height={340} fill="#1e3466" />
    {Array.from({length: 40}, (_, i) => <path key={`s${i}`} d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill="#e8c050" transform={`translate(${(i % 20) * 100 + (Math.floor(i / 20) % 2) * 50 - 20} ${30 + Math.floor(i / 20) * 60})`} />)}
    <rect x={-200} y={540} width={2400} height={280} fill="#efe0bc" />
    {reliefs && Array.from({length: 12}, (_, i) => <G key={`rf${i}`} x={60 + i * 165} y={800} s={1.35}><ReliefFigure pose={(i % 3) as 0 | 1 | 2} c={['#f4ead2', '#d8e8f0', '#f0d8c8'][i % 3]} skin={i % 4 === 1 ? '#e0b070' : '#b8643a'} /></G>)}
    <path d="M -200 540 L 2200 540" stroke="#8a2a1a" strokeWidth={10} />
    {Array.from({length: 5}, (_, i) => <path key={`cr${i}`} d={`M ${200 + i * 380 + random(`${id}cr${i}`) * 100} 140 l 18 60 l -14 50 l 22 70`} stroke="#8a6a48" strokeWidth={4} fill="none" opacity={0.6} />)}
    <path d="M -200 140 L 2200 140 M -200 820 L 2200 820" stroke="#2a4a8a" strokeWidth={18} />
    {[0, 1, 2].map((r) => <Hiero key={r} x={60} y={230 + r * 70} n={46} seed={`${id}${r}`} s={1.1} c={['#2a4a8a', '#8a2a1a', '#2a6a4a'][r]} />)}
    {[].map((x: number, i) => <g key={x} transform={`translate(${x} 780)`} fill="#c8743a" stroke={INK} strokeWidth={4} strokeLinejoin="round"><circle cx={0} cy={-200} r={26} /><path d="M -22 -174 L 22 -174 L 26 -90 L -26 -90 Z" /><path d="M -26 -90 L 26 -90 L 30 -40 L -30 -40 Z" fill="#f4ead2" /><path d="M -12 -40 L -24 0 M 12 -40 L 22 0" fill="none" stroke="#c8743a" strokeWidth={12} /></g>)}
    <path d="M -200 820 L 2200 820 L 2200 1300 L -200 1300 Z" fill="#6a4a30" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 9}, (_, i) => <path key={`fl${i}`} d={`M ${-200 + i * 300} 820 L ${-600 + i * 400} 1300`} stroke="#5a3e28" strokeWidth={4} />)}
    {Array.from({length: 8}, (_, i) => <G key={`db${i}`} x={random(`${id}dx${i}`) * 1920} y={880 + random(`${id}dy${i}`) * 300} s={0.12 + random(`${id}ds${i}`) * 0.12}><Rock c="#8a6a48" /></G>)}
  </g>
);

/* ===================== часть 8 ===================== */

export const P8Tourists: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Outdoor f={f} t="dawn" id="p8t" horizon={600} pyr={false} />
      <GreatPyramid cx={1450} base={760} w={800} h={460} casing t="dawn" />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 7} id={`gt${i}`} x={walkX(160 + i * 190, f, 0.44)} y={1000 + (i % 2) * 14} s={0.44} look={[EG.greek, EG.romanW, EG.roman][i]} act="walk" facing={1} />)}
      <Write f={f} at={4} x={760} y={170} text="...then came the TOURISTS" size={78} color="#2a1408" halo="#fbe3b6" />
    </EgFrame>
  );
};

export const P8Herodotus: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p8h" horizon={620} />
      <Palm x={1500} y={1000} s={2.6} c="#4a6a2a" f={f} />
      <path d="M 1100 1000 C 1300 960 1700 960 1900 1000 Z" fill="#7a5426" opacity={0.25} />
      <P f={f} id="herod" x={1400} y={1010} s={0.7} look={EG.greek} act="sit" facing={-1} hold={<Scroll s={0.9} open={1} />} holdName="scroll" />
      <Gold f={f} at={4} x={620} y={180} text="≈ 450 BC" size={100} />
      <Write f={f} at={ev.her} x={620} y={300} text="Herodotus" size={76} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

export const P8Scroll: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 2, len - 8);
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p8s" />
      <path d={`M 360 760 L 640 ${760 - 300 * Math.min(1, k * 2)} L ${360 + 560 * Math.min(1, k * 2)} 760`} fill="none" stroke="#3a2410" strokeWidth={8} strokeLinejoin="round" />
      {['ΠΥΡΑΜΙΣ', 'ΘΑΥΜΑ', 'ΑΙΓΥΠΤΟΣ'].map((t, i) => <text key={t} x={1060} y={420 + i * 120} fontFamily="Georgia, serif" fontSize={80} fill="#3a2410" opacity={cl(k, 0.3 + i * 0.2, 0.5 + i * 0.2, 0, 1)}>{t}</text>)}
      <Write f={f} at={10} x={960} y={960} text="wonders from a distant past" size={70} color="#8a2a1a" rot={0} />
    </EgFrame>
  );
};

export const P8TombVisit: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 700, y: 560, r: 520}, {x: 1260, y: 560, r: 520}], 0.65)} bg="#120c06" vig="#000">
      <TombWall id="p8tv" />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 9} id={`tv${i}`} x={walkX(560 + i * 330, f, 0.3)} y={1020} s={0.6} look={[EG.roman, EG.romanW, EG.greek][i]} act={i === 1 ? 'point' : 'walk'} facing={1} hold={i !== 1 ? OilLamp(f) : undefined} holdName="lamp" />)}
      <Write f={f} at={4} x={960} y={1040} text="sightseeing in the royal tombs" size={60} color="#fff4dc" halo="#120c06" />
    </EgFrame>
  );
};

// крупно: царапают имя на расписной стене
export const P8Scratch: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const t = 'MARCVS WAS HERE', k = ease01(f, 4, len - 8);
  return (
    <EgFrame f={f} light={torchLight([{x: 1100, y: 520, r: 900}], 0.5)} bg="#2a1c10">
      <TombWall id="p8sc" reliefs={false} />
      <text x={420} y={620} fontFamily="Georgia, serif" fontSize={110} fill="none" stroke="#3a2410" strokeWidth={5} letterSpacing={6}>{t.slice(0, Math.floor(t.length * k))}</text>
      <EgArm from={[1900, 1200]} to={[440 + Math.floor(t.length * k) * 74 + 90, 640]} w={110} skin="#d8a880"><g transform="rotate(150) translate(0 100)"><rect x={-8} y={-200} width={16} height={200} fill="#8e9aa3" stroke={INK} strokeWidth={4} /></g></EgArm>
      <Write f={f} at={6} x={960} y={150} text="they left their names" size={70} color="#fff4dc" halo="#2a1c10" />
    </EgFrame>
  );
};

// стена заполняется тысячами подписей
export const P8Wall: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const N = 60, names = ['ΘΕΩΝ', 'MARCVS', 'ΔΙΟΝ', 'IVLIA', 'ΕΙΔΟΝ', 'GAIVS', 'ΑΡΙΣΤΩΝ', 'TITVS', 'ΝΙΚΩΝ', 'FELIX'];
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 540, r: 1100}], 0.45)} bg="#2a1c10">
      <TombWall id="p8w" reliefs={false} />
      {Array.from({length: N}, (_, i) => { const at = 2 + (i * (len - 8)) / N; return f >= at ? <text key={i} x={100 + random(`gwx${i}`) * 1500} y={120 + random(`gwy${i}`) * 700} fontFamily="Georgia, serif" fontSize={30 + random(`gws${i}`) * 26} fill="#3a2410" opacity={0.85} transform={`rotate(${(random(`gwr${i}`) - 0.5) * 16} ${100 + random(`gwx${i}`) * 1500} ${120 + random(`gwy${i}`) * 700})`}>{names[i % names.length]}</text> : null; })}
      
      <Gold f={f} at={4} x={960} y={1000} text="THOUSANDS OF THEM" size={90} />
    </EgFrame>
  );
};

// сегодня: фонарик высвечивает древние подписи
export const P8Today: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.75, tint: '#02020a', pools: [{x: 1100, y: 460, r: 420, c: '#fff6d6', k: 0.7}]}} bg="#0c0806" vig="#000">
      <TombWall id="p8td" />
      {['ΘΕΩΝ', 'MARCVS', 'ΕΙΔΟΝ'].map((t, i) => <text key={t} x={940 + i * 60} y={380 + i * 70} fontFamily="Georgia, serif" fontSize={48} fill="#3a2410">{t}</text>)}
      <P f={f} id="flash" x={600} y={1060} s={0.72} look={MODERN} act="point" facing={1} />
      <Write f={f} at={4} x={600} y={160} text="some are still there" size={70} color="#fff4dc" halo="#0c0806" />
    </EgFrame>
  );
};

// Адриан со свитой у Колоссов на рассвете
export const P8Hadrian: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Outdoor f={f} t="dawn" id="p8hd" horizon={620} pyr={false} />
      <P f={f} id="hadr" x={walkX(420, f, 0.5)} y={1020} s={0.62} look={HADRIAN} act="walk" facing={1} />
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`ent${i}`} x={walkX(220 - i * 170, f, 0.5)} y={1000 - i * 10} s={0.52} look={[EG.romanW, EG.soldier][i]} act="walk" facing={1} />)}
      <Gold f={f} at={4} x={1400} y={170} text="AD 130" size={110} />
      <Write f={f} at={14} x={1400} y={290} text="emperor Hadrian" size={66} color="#2a1408" halo="#fbe3b6" />
    </EgFrame>
  );
};

export const P8Colossi: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn', [{x: 330, y: 300, r: 900, c: '#ffd99a', k: 0.4}])} bg="#7fb0d8">
      <Rays f={f} x={330} y={300} ang={25} spread={50} len={1900} n={7} c="#fff1c4" k={0.12} />
      <Outdoor f={f} t="dawn" id="p8c" horizon={680} pyr={false} />
      <Colossus x={720} y={980} s={1.25} /><Colossus x={1320} y={980} s={1.25} />
      <P f={f} id="hadrC" x={1720} y={1020} s={0.34} look={HADRIAN} act="look" facing={-1} />
      <Gold f={f} at={4} x={960} y={140} text="COLOSSI OF MEMNON" size={90} />
    </EgFrame>
  );
};

// Юлия Бальбилла вырезает стихи на ноге колосса
export const P8Poem: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 6, len - 8);
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#c8a882">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#c8a882" />
      {/* 26.11: огромные блоки ноги колосса, выветривание, старые надписи, небо в просвете слева */}
      <path d="M -200 -200 L 280 -200 C 240 200 300 600 250 1300 L -200 1300 Z" fill="#fbe3b6" />
      <path d="M -200 -200 L 280 -200 C 240 200 300 600 250 1300 L -200 1300 Z" fill="#7fb0d8" opacity={0.55} />
      <path d="M 280 -200 C 240 200 300 600 250 1300" fill="none" stroke={INK} strokeWidth={SW} />
      <path d="M 280 -200 C 240 200 300 600 250 1300 L 380 1300 C 420 600 360 200 400 -200 Z" fill="#000" opacity={0.12} />
      {[220, 620, 1000].map((y) => <path key={y} d={`M ${265 - (y % 3)} ${y} L 2200 ${y - 20}`} stroke="#9a7a58" strokeWidth={6} />)}
      {[[900, -200, 220], [1500, 220, 620], [700, 620, 1000], [1300, 1000, 1300]].map(([x, a, b], i) => <path key={`v${i}`} d={`M ${x} ${a} L ${x + 6} ${b}`} stroke="#9a7a58" strokeWidth={6} />)}
      {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${300 + random(`plx${i}`) * 1600} ${random(`ply${i}`) * 1000} l 30 2`} stroke="#8a6a4a" strokeWidth={5} />)}
      {Array.from({length: 6}, (_, i) => <ellipse key={`pit${i}`} cx={400 + random(`ppx${i}`) * 1400} cy={100 + random(`ppy${i}`) * 900} rx={18 + random(`ppr${i}`) * 20} ry={10} fill="#a8885e" />)}
      {['ΚΑΙΣΑΡ ΗΚΟΥΣΑ', 'ΑΣΚΛΗΠΙΟΔΟΤΟΣ'].map((t, i) => <text key={t} x={1000 + i * 120} y={120 + i * 60} fontFamily="Georgia, serif" fontSize={40} fill="#8a6a4a" opacity={0.5}>{t}</text>)}
      {['ΕΚΛΥΟΝ ΑΥΔΗΣΑΝΤΟΣ', 'ΕΓΩ ΠΑΡΑ ΜΕΜΝΟΝΟΣ', 'ΙΟΥΛΙΑ ΒΑΛΒΙΛΛΑ'].map((t, i) => <text key={t} x={980} y={360 + i * 110} fontFamily="Georgia, serif" fontSize={64} fill="#4a3018" opacity={cl(k, i / 3, (i + 1) / 3, 0, 1)}>{t}</text>)}
      <P f={f} id="balb" x={620} y={1180} s={1} look={EG.romanW} act="work" facing={1} hold={<g transform="rotate(-30)"><rect x={-8} y={-90} width={16} height={90} rx={5} fill="#8e9aa3" stroke={INK} strokeWidth={4} /></g>} holdName="chisel" />
      <Cue f={f} at={6} name="stone" vol={0.12} />
      <Write f={f} at={8} x={1340} y={820} text="poems carved right into the stone" size={58} color="#2a1408" halo="#f4e8d0" />
    </EgFrame>
  );
};

// римляне снимают обелиск
export const P8Souvenir: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, len - 4);
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p8sv" horizon={640} />
      <Obelisk x={1100} y={940} h={640} rot={-50 * k} />
      <path d={`M ${1100 + Math.sin((-50 * k * Math.PI) / 180) * 600} ${940 - Math.cos((-50 * k * Math.PI) / 180) * 600} L 600 900`} stroke="#c4a46c" strokeWidth={8} />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 7} id={`rs${i}`} x={walkX(560 - i * 130, f, 0.2, -1)} y={1000} s={0.46} look={{...EG.soldier, coat: '#a83a2a', coatSh: '#7a2a1e'}} act="walk" facing={-1} />)}
      <Write f={f} at={4} x={1460} y={170} text="they took souvenirs" size={74} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// корабль с обелиском в море на закате
export const P8Ship: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p8sh" />
      <path d="M -200 640 C 200 610 500 630 760 620 L 760 650 L -200 650 Z" fill="#8a6a7a" opacity={0.7} />
      <Sea f={f} t="sunset" y={620} id="p8shs" />
      {[0, 1, 2].map((i) => <path key={`gu${i}`} d={`M ${300 + i * 260} ${300 + (i % 2) * 40} q 14 -12 28 0 q 14 -12 28 0`} stroke={INK} strokeWidth={4} fill="none" />)}
      <g transform={`translate(${walkX(700, f, 0.5)} ${860 + Math.sin(f / 12) * 6})`}>
        <path d="M -520 0 C -440 90 440 90 560 -10 L 520 -60 C 260 -20 -260 -20 -480 -60 Z" fill="#6a4a26" stroke={INK} strokeWidth={SW} />
        <g transform="translate(340 -40) rotate(-90)"><Obelisk x={0} y={0} h={720} /></g>
        <path d="M 260 -50 L 260 -480" stroke={INK} strokeWidth={14} /><path d="M 266 -460 C 380 -380 380 -200 266 -120 Z" fill="#f4ecd8" stroke={INK} strokeWidth={6} />
      </g>
      <Cue f={f} at={6} name="splash" vol={0.1} />
      <Write f={f} at={4} x={960} y={170} text="shipped across the sea" size={74} color="#fff4dc" halo="#3a2040" />
    </EgFrame>
  );
};

// обелиск в Риме
export const P8Rome: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <SkyT f={f} t="noon" id="p8r" />
      <path d="M -200 820 L 2200 820 L 2200 1300 L -200 1300 Z" fill="#d8c8a8" stroke={INK} strokeWidth={SW} />
      <RomeDome x={1460} y={820} s={1.3} />
      <rect x={860} y={760} width={200} height={70} fill="#e8e0d0" stroke={INK} strokeWidth={SW} />
      <Obelisk x={960} y={760} h={620} />
      {[0, 1].map((i) => <P key={i} f={f + i * 7} id={`rr${i}`} x={420 + i * 160} y={1020} s={0.4} look={[EG.roman, EG.romanW][i]} act="point" facing={1} />)}
      <Gold f={f} at={4} x={460} y={180} text="ROME" size={120} />
    </EgFrame>
  );
};

// сегодня: Рим (много обелисков) против любого города Египта
export const P8Count: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <Split id="p8cn" left={<g>
        <SkyT f={f} t="noon" id="p8cnl" />
        <g opacity={0.55}><RomeDome x={480} y={860} s={1.1} /></g>
        {[[40, 150, '#e8c8a0'], [760, 190, '#f0d8b0'], [880, 130, '#e0b890']].map(([x, h, c], i) => <g key={i}><rect x={x as number} y={860 - (h as number)} width={140} height={h as number} fill={c as string} stroke={INK} strokeWidth={5} /><path d={`M ${(x as number) - 10} ${860 - (h as number)} L ${(x as number) + 70} ${820 - (h as number)} L ${(x as number) + 150} ${860 - (h as number)} Z`} fill="#b8643a" stroke={INK} strokeWidth={5} /></g>)}
        <path d="M -200 860 L 960 860 L 960 1300 L -200 1300 Z" fill="#d8c8a8" stroke={INK} strokeWidth={SW} />
        {Array.from({length: 10}, (_, i) => <path key={`pv${i}`} d={`M ${-200 + i * 130} 860 L ${-400 + i * 170} 1300`} stroke="#b8a888" strokeWidth={4} />)}
        {Array.from({length: 8}, (_, i) => { const at = 4 + i * ((len - 30) / 8); return f >= at ? <g key={i} transform={`translate(${90 + i * 105} 860) scale(0.42)`}><Obelisk x={0} y={0} h={700} /></g> : null; })}
        <Counter f={f} a={4} b={len - 26} from={0} to={8} x={480} y={260} fmt={(v) => `ROME: ${Math.round(v)}`} size={100} tick={9999} />
        {Array.from({length: 8}, (_, i) => <Cue key={`oc${i}`} f={f} at={Math.round(4 + i * ((len - 30) / 8))} name="plop" vol={0.07} />)}
      </g>} right={<g>
        <SkyT f={f} t="noon" id="p8cnr" />
        <FarNile f={f} t="noon" y={800} pyramids />
        <G x={1120} y={860} s={0.6}><MudHouse /></G><G x={1780} y={860} s={0.5}><MudHouse c="#d8b080" /></G>
        <Palm x={1460} y={860} s={0.8} c="#3a6a3a" f={f} />
        <path d="M 960 860 L 2200 860 L 2200 1300 L 960 1300 Z" fill="#e6c58a" stroke={INK} strokeWidth={SW} />
        {[0, 1].map((i) => <g key={i} transform={`translate(${1300 + i * 300} 860) scale(0.42)`}><Obelisk x={0} y={0} h={700} /></g>)}
        <Write f={f} at={10} x={1440} y={260} text="any city in Egypt" size={64} color="#2a1408" rot={0} />
      </g>} />
    </EgFrame>
  );
};

/* ===================== часть 9 ===================== */

// гавань Александрии, маяк
const Harbor: React.FC<{f: number; t: 'sunset' | 'night' | 'noon'; light?: boolean; city?: boolean}> = ({f, t, light = true, city = true}) => (
  <g>
    <SkyT f={f} t={t} id={`hb${t}`} />
    {/* 26.11: море с волнами и дорожкой, город с храмом и черепицей, набережная, лодки, островок маяка */}
    <Sea f={f} t={t} y={700} id={`hbs${t}`} glitter={t === 'night' ? 1460 : undefined} />
    {city && <g>
      <path d="M -200 600 C 200 560 600 590 960 570 L 960 700 L -200 700 Z" fill={mix('#e8d8b8', '#000000', 0.1)} />
      <GreekCity f={f} x0={-140} x1={900} y={700} id={`hbc${t}`} />
      <path d="M -200 700 L 940 700 L 960 760 L -200 760 Z" fill="#e8d8b8" stroke={INK} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-180 + i * 96} 700 L ${-176 + i * 96} 760`} stroke="#c8b898" strokeWidth={4} />)}
      {[160, 620].map((bx, i) => <g key={bx} transform={`translate(${bx} ${790 + Math.sin(f / 14 + i) * 3}) scale(0.45)`}><path d="M -200 -10 C -150 40 150 40 210 -14 L 180 -36 C 90 -8 -90 -8 -170 -36 Z" fill="#8a5a2a" stroke={INK} strokeWidth={10} /><path d="M 20 -24 L 20 -220" stroke={INK} strokeWidth={10} /></g>)}
    </g>}
    {light && <g><path d="M 1180 770 C 1240 720 1680 720 1740 770 C 1680 800 1240 800 1180 770 Z" fill="#a89a80" stroke={INK} strokeWidth={6} /><Lighthouse f={f} x={1460} y={760} s={1} lit={t !== 'noon'} /></g>}
  </g>
);

export const P9Cleo: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset', [{x: 1460, y: 200, r: 500, c: '#ffcf70', k: 0.5}])} bg="#ffb070">
      <Harbor f={f} t="sunset" />
      {/* 26.11: дворцовая терраса — плиты, балюстрада, колонна, кувшины, цветы */}
      <path d="M -200 900 L 1100 900 L 1100 1300 L -200 1300 Z" fill="#e8d4a8" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 7}, (_, i) => <path key={`tp${i}`} d={`M ${-100 + i * 200} 900 L ${-300 + i * 260} 1300`} stroke="#c8b488" strokeWidth={4} />)}
      <path d="M -200 1010 L 1100 1010" stroke="#c8b488" strokeWidth={4} />
      <path d="M -200 860 L 1100 860 L 1100 900 L -200 900 Z" fill="#f0e2c0" stroke={INK} strokeWidth={6} />
      {Array.from({length: 11}, (_, i) => <path key={`bl${i}`} d={`M ${-140 + i * 120} 860 C ${-156 + i * 120} 830 ${-124 + i * 120} 810 ${-140 + i * 120} 780`} stroke="#e8d8b4" strokeWidth={22} />)}
      <path d="M -200 770 L 1100 770 L 1100 790 L -200 790 Z" fill="#f0e2c0" stroke={INK} strokeWidth={6} />
      <G x={140} y={1300} s={1.4}><LotusColumn h={760} c="#efe0bc" /></G>
      <G x={980} y={960} s={0.9}><Pottery n={2} seed="p9cp" /></G>
      <P f={f} id="cleo9" x={560} y={1200} s={1.05} look={EG.cleo} act="look" facing={1} crown="gold" />
      <Gold f={f} at={4} x={980} y={180} text="CLEOPATRA" size={110} />
    </EgFrame>
  );
};

export const P9Alex: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Harbor f={f} t="noon" />
      <Boat f={f} x={900} y={960} s={0.7} load={null} />
      <Gold f={f} at={4} x={520} y={180} text="ALEXANDRIA" size={110} />
      <Write f={f} at={16} x={520} y={300} text="a Greek city in Egypt" size={60} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

export const P9Light: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('night', [{x: 960, y: 260, r: 800, c: '#ffcf70', k: 0.7, flick: 0.04}])} bg="#060a1c" vig="#000">
      <SkyT f={f} t="night" id="p9l" />
      <Sea f={f} t="night" y={900} id="p9ls" glitter={960} />
      <path d="M 640 1110 C 700 1040 1220 1040 1280 1110 L 1280 1300 L 640 1300 Z" fill="#3a3a4a" stroke={INK} strokeWidth={6} />
      {[0, 1].map((i) => <g key={`bt${i}`} transform={`translate(${300 + i * 1300} ${1000 + i * 30}) scale(${0.5 - i * 0.1})`}><path d="M -200 -10 C -150 40 150 40 210 -14 L 180 -36 C 90 -8 -90 -8 -170 -36 Z" fill="#2a2030" stroke={INK} strokeWidth={10} /><path d="M 20 -24 L 20 -260" stroke={INK} strokeWidth={10} /><path d="M 26 -240 C 120 -180 120 -90 26 -60 Z" fill="#c8b8a0" stroke={INK} strokeWidth={6} /></g>)}
      <Rays f={f} x={960} y={260} ang={180} spread={20} len={1400} n={3} c="#fff1c4" k={0.15} />
      <Rays f={f} x={960} y={260} ang={0} spread={20} len={1400} n={3} c="#fff1c4" k={0.15} />
      <Lighthouse f={f} x={960} y={1100} s={1.5} />
      <Write f={f} at={4} x={460} y={240} text="the famous lighthouse" size={62} color="#fff4dc" halo="#060a1c" />
    </EgFrame>
  );
};

export const P9Library: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1000, c: '#ffc070'}], 0.45)} bg="#3a2a1a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#8a6a48" />
      {Array.from({length: 4}, (_, r) => <g key={r}><rect x={100} y={140 + r * 180} width={1720} height={20} fill="#5a3e28" stroke={INK} strokeWidth={4} />{Array.from({length: 26}, (_, i) => <circle key={i} cx={150 + i * 64} cy={110 + r * 180} r={26} fill={['#efdcaa', '#e0c890', '#f4e4b8'][(i + r) % 3]} stroke={INK} strokeWidth={4} />)}</g>)}
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#5a3e28" stroke={INK} strokeWidth={SW} />
      {[0, 1].map((i) => <P key={i} f={f + i * 9} id={`lb${i}`} x={640 + i * 640} y={1040} s={0.6} look={[EG.greek, EG.scribe][i]} act={i ? 'point' : 'look'} facing={i ? -1 : 1} hold={i ? undefined : <Scroll s={0.9} open={0.7} />} holdName="scroll" />)}
      <Write f={f} at={4} x={960} y={1000} text="...and the famous library" size={62} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

export const P9Family: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 1000}], 0.4)} bg="#3a2a1a">
      <Hall f={f} id="p9f" wall="#e0d0b0" floor="#6a5a48" paint={false} />
      {[ALEX, PTOL, EG.cleo, {...PTOL, beard: 'none' as const}].map((l, i) => <g key={i} transform={`translate(${420 + i * 360} 760)`}><Frame x={-140} y={-420} w={280} h={360} id={`fam${i}`} paper="#2a4a6a"><P f={0} id={`fp${i}`} x={0} y={-60} s={0.4} look={l} act="idle" /></Frame></g>)}
      <Write f={f} at={4} x={960} y={900} text="Macedonian Greeks" size={80} color="#2a1408" halo="#f4e8d0" />
    </EgFrame>
  );
};

export const P9Alexander: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p9a" horizon={600} />
      <P f={f} id="alex" x={760} y={1060} s={0.72} look={ALEX} act="point" facing={1} />
      {[0, 1, 2, 3].map((i) => <P key={i} f={f + i * 5} id={`ax${i}`} x={1100 + i * 180} y={980 + (i % 2) * 20} s={0.42} look={{...EG.soldier, coat: '#a83a2a', coatSh: '#7a2a1e'}} act="idle" facing={-1} />)}
      <Gold f={f} at={4} x={760} y={170} text="ALEXANDER THE GREAT" size={90} />
    </EgFrame>
  );
};

export const P9Ptolemy: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset', [{x: 1100, y: 560, r: 700, c: '#ffb070', k: 0.5}])} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p9p" horizon={600} />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 5} id={`gn${i}`} x={300 + i * 200} y={1000} s={0.44} look={{...EG.soldier, coat: '#a83a2a', coatSh: '#7a2a1e'}} act="idle" facing={1} />)}
      <P f={f} id="ptol" x={walkX(1000, f, 0.7, 1, 0, 30)} y={1080} s={0.72} look={PTOL} acts={[[0, 'walk'], [30, 'idle']]} facing={1} />
      <Gold f={f} at={8} x={1300} y={180} text="PTOLEMY" size={110} />
      <Write f={f} at={18} x={1300} y={300} text="one of his generals" size={60} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

export const P9Died: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.6, tint: '#02020a', pools: [{x: 960, y: 640, r: 600, c: '#ffc070', k: 0.6}]}} bg="#0c0806" vig="#000">
      <WallDress c="#6a5038" floorY={900} id="p9d" />
      {[300, 1620].map((x) => <G key={x} x={x} y={940} s={1}><Brazier f={f} /></G>)}
      <G x={480} y={930} s={0.9}><Pottery n={3} seed="p9dp" /></G>
      <path d="M 560 860 L 1360 860 L 1300 940 L 620 940 Z" fill="#8a2a1a" stroke={INK} strokeWidth={SW} />
      <g transform="translate(960 840)"><path d="M -110 0 C -120 -140 -60 -190 0 -190 C 60 -190 120 -140 110 0 L 60 0 L 60 -60 L -60 -60 L -60 0 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} /><path d="M -10 -190 C -40 -260 40 -280 60 -250 C 30 -240 10 -220 10 -190 Z" fill="#a83a2a" stroke={INK} strokeWidth={5} /></g>
      <Lamp f={f} x={1260} y={850} s={1.2} />
      <Write f={f} at={4} x={960} y={200} text="after Alexander died..." size={70} color="#fff4dc" halo="#0c0806" />
    </EgFrame>
  );
};

export const P9PtolKing: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, 18);
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 900}], 0.45)} bg="#3a2a1a">
      <Hall f={f} id="p9pk" wall="#b89068" floor="#5a3e28" />
      <P f={f} id="ptK" x={960} y={1000} s={0.78} look={PTOL} act="idle" mood="happy" crown="double" />
      <g transform={`translate(0 ${-(1 - k) * 200})`} opacity={k}></g>
      <Cue f={f} at={18} name="tada" vol={0.12} />
      <Gold f={f} at={18} x={960} y={150} text="...made himself PHARAOH" size={84} />
    </EgFrame>
  );
};

// династия Птолемеев: ряд портретов, 300 лет
export const P9Dynasty: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const N = 12;
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 1100}], 0.4)} bg="#3a2a1a">
      <WallDress c="#c8a878" floorY={960} id="p9dy" frieze={false} />
      {Array.from({length: N}, (_, i) => { const at = 2 + i * ((len - 16) / N); const x = 140 + (i % 6) * 330, y = 160 + Math.floor(i / 6) * 400; return f >= at ? <g key={i} transform={`translate(${x} ${y})`} opacity={ease01(f, at, at + 6)}><rect x={-110} y={0} width={220} height={300} fill="#2a4a6a" stroke="#6a4a24" strokeWidth={14} /><g transform="translate(0 280)"><P f={0} id={`pt${i}`} x={0} y={0} s={0.34} look={i % 3 === 2 ? {...PTOL, sex: 'f', beard: 'none', hairStyle: 'bun'} : {...PTOL, beard: i % 2 ? 'none' : 'short'}} act="idle" /></g></g> : null; })}
      
      <Counter f={f} a={2} b={len - 12} from={0} to={300} x={960} y={1010} fmt={(v) => `${Math.round(v)} years`} size={90} tick={9999} />
    </EgFrame>
  );
};

export const P9LastOf: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 800, c: '#ffd060'}], 0.55)} bg="#3a2a1a">
      <WallDress c="#c8a878" floorY={960} id="p9lo" frieze={false} />
      {[-1, 1].map((sd) => <G key={`br${sd}`} x={960 + sd * 620} y={1040} s={1.1}><Brazier f={f} /></G>)}
      {[-2, -1, 1, 2].map((d) => <g key={d} transform={`translate(${960 + d * 380} 220)`} opacity={0.5}><rect x={-120} y={0} width={240} height={320} fill="#2a4a6a" stroke="#6a4a24" strokeWidth={14} /><g transform="translate(0 300)"><P f={0} id={`lo${d}`} x={0} y={0} s={0.36} look={PTOL} act="idle" /></g></g>)}
      <g transform="translate(960 160)"><rect x={-200} y={0} width={400} height={540} fill="#2a4a6a" stroke="#d8a030" strokeWidth={20} /><g transform="translate(0 520)"><P f={f} id="loC" x={0} y={0} s={0.6} look={EG.cleo} act="idle" crown="gold" /></g></g>
      <Glow id="p9log" x={960} y={430} r={500} c="#ffd060" k={0.5} />
      <Gold f={f} at={4} x={960} y={880} text="THE LAST OF THEM" size={100} />
    </EgFrame>
  );
};

// учит египетский язык со жрецом
export const P9Learn: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 600, r: 900}], 0.5)} bg="#2a1c10">
      <Hall f={f} id="p9ln" wall="#b48a60" floor="#4a3420" />
      <P f={f} id="cleoL" x={640} y={1000} s={0.7} look={EG.cleo} act="look" facing={1} crown="gold" />
      <P f={f} id="priestL" x={1300} y={1000} s={0.7} look={{...EG.boss, hair: '#1a1210'}} act="talk" facing={-1} hold={<Scroll s={1} open={1} />} holdName="scroll" />
      <Lamp f={f} x={960} y={760} s={1.3} />
      <Write f={f} at={4} x={960} y={160} text="she learned Egyptian" size={78} color="#fff4dc" halo="#2a1c10" />
    </EgFrame>
  );
};

// девять языков: пузыри с разными письменностями
export const P9Langs: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const L = ['Ἑλληνικά', 'ⲣⲉⲙⲛⲕⲏⲙⲉ', 'Latina', 'עברית', 'ܐܪܡܝܐ', 'العربية', 'Ge\'ez', 'Mēdia', 'Parthava'];
  return (
    <EgFrame f={f} light={lightOf('noon', [{x: 960, y: 560, r: 800, c: '#fff1c4', k: 0.3}])} bg="#e8d4a8">
      <Hall f={f} id="p9lg" wall="#e8d4a8" floor="#8a6a48" paint={false} />
      <P f={f} id="cleoG" x={960} y={1100} s={0.82} look={EG.cleo} act="talk" crown="gold" />
      {L.map((t, i) => { const at = 4 + i * ((len - 20) / 9), p = pop(f, at); const a = -Math.PI + (i / 8) * Math.PI, x = 960 + Math.cos(a) * 660, y = 560 + Math.sin(a) * 420; return <g key={i}><Cue f={f} at={at} name={['pop_a', 'pop_b', 'pop_c'][i % 3]} vol={0.1} />{p > 0 && <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-150} y={-50} width={300} height={100} rx={50} fill="#fff8ea" stroke={INK} strokeWidth={6} /><text y={8} textAnchor="middle" dominantBaseline="middle" fontFamily="Georgia, serif" fontSize={40} fill="#2a1408">{t}</text></g>}</g>; })}
      <Counter f={f} a={4} b={len - 16} from={1} to={9} x={1640} y={1000} fmt={(v) => `${Math.round(v)} languages`} size={70} tick={9999} />
    </EgFrame>
  );
};

export const P9Translator: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1000}], 0.35)} bg="#3a2a1a">
      <Hall f={f} id="p9tr" wall="#c8a070" floor="#5a3e28" />
      <P f={f} id="trans" x={960} y={1000} s={0.8} look={EG.scribe} act="sit" mood="sad" />
      <ChalkX f={f} at={8} x={960} y={600} s={2.8} />
      <Write f={f} at={4} x={960} y={160} text="no translator needed" size={76} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// круиз по Нилу: царская барка
export const P9Barge: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p9b" />
      <FarNile f={f} t="sunset" y={600} river={false} />
      <path d="M -200 660 L 2200 660 L 2200 1300 L -200 1300 Z" fill="#c88a6a" />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${random(`bw${i}`) * 2000} ${700 + random(`by${i}`) * 400} q 40 -8 80 0`} stroke="#ffd0a0" strokeWidth={5} fill="none" />)}
      <g transform={`translate(960 ${940 + Math.sin(f / 14) * 5})`}>
        <path d="M -700 -20 C -600 110 600 110 720 -30 L 680 -80 C 340 -30 -340 -30 -660 -80 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} />
        <path d="M -660 -80 C -720 -160 -700 -220 -640 -240" fill="none" stroke="#d8a030" strokeWidth={22} /><path d="M 680 -80 C 740 -160 720 -220 660 -240" fill="none" stroke="#d8a030" strokeWidth={22} />
        <path d="M -200 -60 L -200 -300 L 200 -300 L 200 -60" fill="#f4ecd8" stroke={INK} strokeWidth={6} />
        <g transform="translate(-80 -60)"><P f={f} id="cleoB9" x={0} y={0} s={0.34} look={EG.cleo} act="talk" facing={1} crown="gold" /></g>
        <P f={f} id="caes" x={80} y={-60} s={0.36} look={EG.caesar} act="look" facing={-1} />
      </g>
      <Write f={f} at={4} x={960} y={150} text="a Nile cruise with Julius Caesar" size={66} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// со спины: Клеопатра и Цезарь смотрят на пирамиды
export const P9Past: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset', [{x: 1200, y: 560, r: 900, c: '#ffb070', k: 0.5}])} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p9pa" />
      <GreatPyramid cx={1200} base={640} w={800} h={440} casing t="sunset" shadow={false} />
      <GreatPyramid cx={1700} base={640} w={460} h={260} casing={false} t="sunset" shadow={false} />
      <path d="M -200 640 L 2200 640 L 2200 700 L -200 700 Z" fill="#d9a066" />
      <path d="M -200 700 L 2200 700 L 2200 1300 L -200 1300 Z" fill="#c88a6a" />
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#b88a30" stroke={INK} strokeWidth={SW} />
      <path d="M -200 880 L 2200 880" stroke="#8a5a20" strokeWidth={16} />
      <P f={f} id="cleoP" x={560} y={1120} s={0.8} look={EG.cleo} act="look" facing={1} crown="gold" /><P f={f} id="caesP" x={860} y={1120} s={0.84} look={EG.caesar} act="point" facing={1} />
      <Write f={f} at={4} x={1200} y={170} text="already thousands of years old" size={64} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

export const P9Wonder: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('night', [{x: 1300, y: 300, r: 800, c: '#ffcf70', k: 0.6, flick: 0.04}])} bg="#060a1c" vig="#000">
      <Harbor f={f} t="night" city={false} light={false} />
      <g transform="translate(-160 0)"><Lighthouse f={f} x={1460} y={760} s={1} /></g>
      <Gold f={f} at={4} x={560} y={240} text="ONE OF THE" size={80} />
      <Gold f={f} at={10} x={560} y={350} text="SEVEN WONDERS" size={100} />
    </EgFrame>
  );
};

export const P9WonderPyr: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p9wp" horizon={680} pyr={false} />
      <GreatPyramid cx={1200} base={900} w={1100} h={620} casing />
      <Gold f={f} at={4} x={520} y={300} text="SO WAS" size={90} />
      <Gold f={f} at={10} x={520} y={420} text="THE PYRAMID" size={90} />
    </EgFrame>
  );
};

export const P9Gone: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Harbor f={f} t="noon" light={false} />
      <path d="M 1180 770 C 1240 720 1680 720 1740 770 C 1680 800 1240 800 1180 770 Z" fill="#a89a80" stroke={INK} strokeWidth={6} />
      <g transform="translate(1460 760)"><path d="M -200 0 L -180 -160 L -60 -150 L -40 -200 L 60 -190 L 70 -140 L 180 -160 L 200 0 Z" fill="#e0d4b8" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />{[-120, 0, 120].map((x) => <path key={x} d={`M ${x} -10 L ${x + 6} -140`} stroke="#c8bc9e" strokeWidth={3} />)}<path d="M -200 -60 L 200 -60" stroke="#c8bc9e" strokeWidth={3} /></g>
      {[[1260, 790, 0.25], [1640, 795, 0.3], [1560, 830, 0.2], [1330, 830, 0.22]].map(([x, y, s], i) => <G key={i} x={x} y={y} s={s}><Rock c="#d8ccb0" /></G>)}
      <path d="M 1460 200 L 1460 600" stroke="#c8402a" strokeWidth={6} strokeDasharray="16 10" />
      <Write f={f} at={4} x={1460} y={150} text="the lighthouse: gone" size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// семь чудес: исчезают все, кроме пирамиды
const WIcons: React.ReactNode[] = [
  <g><path d="M -80 60 L 0 -70 L 80 60 Z" fill="#f1d7a0" stroke={INK} strokeWidth={6} /><path d="M 0 -70 L 80 60 L 20 60 Z" fill="#c99f62" /></g>,
  <g>{[0, 1, 2].map((i) => <rect key={i} x={-70 + i * 10} y={20 - i * 40} width={140 - i * 20} height={40} fill="#7a9a4a" stroke={INK} strokeWidth={5} />)}</g>,
  <g><rect x={-40} y={-70} width={80} height={130} fill="#e0c070" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-90} r={24} fill="#e0c070" stroke={INK} strokeWidth={5} /></g>,
  <g><path d="M -80 -40 L 0 -80 L 80 -40 Z" fill="#e8e0d0" stroke={INK} strokeWidth={5} />{[-60, -20, 20, 60].map((x) => <rect key={x} x={x - 8} y={-40} width={16} height={100} fill="#f4ecd8" stroke={INK} strokeWidth={4} />)}</g>,
  <g><rect x={-70} y={-10} width={140} height={70} fill="#e8d8b8" stroke={INK} strokeWidth={5} /><path d="M -60 -10 L 0 -80 L 60 -10 Z" fill="#d8c8a8" stroke={INK} strokeWidth={5} /></g>,
  <g><path d="M -20 60 L -30 -40 L 0 -80 L 30 -40 L 20 60 Z" fill="#c8a070" stroke={INK} strokeWidth={5} /><path d="M -30 -60 L -70 -90" stroke={INK} strokeWidth={8} /></g>,
  <g><rect x={-30} y={-80} width={60} height={140} fill="#f0e6cc" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-90} r={16} fill="#ffd24a" stroke={INK} strokeWidth={4} /></g>,
];
export const P9Seven: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p9sv" />
      {WIcons.map((el, i) => { const gone = i > 0 ? ease01(f, 10 + i * 8, 20 + i * 8) : 0; return <g key={i} transform={`translate(${200 + i * 250} 520) scale(${i === 0 ? 1.3 + 0.3 * ease01(f, ev.still, ev.still + 10) : 1.2})`} opacity={1 - gone * 0.85}>{el}{gone > 0.5 && <path d="M -70 -70 L 70 70 M 70 -70 L -70 70" stroke="#8a2a1a" strokeWidth={10} />}</g>; })}
      {[1, 3, 5].map((i) => <Cue key={i} f={f} at={10 + i * 8} name="pop_c" vol={0.08} />)}
      {ev.still > 0 && <Glow id="p9svg" x={200} y={520} r={300} c="#ffd060" k={0.6 * ease01(f, ev.still, ev.still + 10)} />}
      <Write f={f} at={4} x={960} y={190} text="the Seven Wonders" size={76} rot={0} />
      <Gold f={f} at={ev.still} x={960} y={860} text="ONLY THE OLDEST IS STILL STANDING" size={70} />
    </EgFrame>
  );
};

// Хепу считает
export const P9Math: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1000}], 0.35)} bg="#3a2a1a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#7a5232" />
      <rect x={1060} y={300} width={720} height={480} fill="#efdcaa" stroke={INK} strokeWidth={SW} />
      <Write f={f} at={6} x={1420} y={420} text="2560 BC → 69 BC" size={56} rot={0} />
      <Write f={f} at={20} x={1420} y={540} text="69 BC → AD 2007" size={56} rot={0} />
      <Hp f={f} x={600} y={1240} s={1.05} act="point" />
      <Write f={f} at={2} x={600} y={140} text="let's do the math" size={76} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// Клеопатра и современный человек рядом
export const P9Us: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#e9d6a4">
      <PapyrusBg id="p9u" />
      <P f={f} id="cleoU" x={640} y={1020} s={0.8} look={EG.cleo} act="talk" facing={1} crown="gold" />
      <P f={f} id="usU" x={1280} y={1020} s={0.8} look={MODERN} act="wave" facing={-1} mood="happy" hold={<IPhone s={0.22} />} holdName="phone" />
      <Write f={f} at={4} x={960} y={160} text="compare it to us" size={80} rot={0} />
    </EgFrame>
  );
};

// большая шкала: пирамида → Клеопатра → айфон
const TX = (y: number) => 180 + ((y + 2600) / 4650) * 1560;
const TPin: React.FC<{f: number; at: number; year: number; icon: React.ReactNode; label: string; up?: boolean}> = ({f, at, year, icon, label, up = true}) => {
  const p = pop(f, at, 30, 11);
  const x = TX(year), d = up ? -1 : 1;
  return <g><Cue f={f} at={at} name="pop_b" vol={0.12} />{p > 0 && <g><path d={`M ${x} 620 L ${x} ${620 + d * 110}`} stroke="#8a2a1a" strokeWidth={8} /><circle cx={x} cy={620} r={16} fill="#8a2a1a" stroke={INK} strokeWidth={5} /><g transform={`translate(${x} ${620 + d * 230}) scale(${p})`}>{icon}</g><Write f={f} at={at + 4} x={x} y={620 + d * 380} text={label} size={50} rot={0} sound={false} /></g>}</g>;
};
const Bar: React.FC<{f: number; at: number; a: number; b: number; text: string; c: string}> = ({f, at, a, b, text, c}) => {
  const k = ease01(f, at, at + 20);
  return <g><path d={`M ${TX(a)} 620 L ${TX(a) + (TX(b) - TX(a)) * k} 620`} stroke={c} strokeWidth={30} strokeLinecap="round" opacity={0.85} /><Gold f={f} at={at + 16} x={(TX(a) + TX(b)) / 2} y={560} text={text} size={70} /></g>;
};
const PyrI = <g><path d="M -70 50 L 0 -60 L 70 50 Z" fill="#f1d7a0" stroke={INK} strokeWidth={6} /><path d="M 0 -60 L 70 50 L 20 50 Z" fill="#c99f62" stroke={INK} strokeWidth={5} /></g>;
const CleoI = (f: number) => <g transform="translate(0 70) scale(0.17)"><P f={f} id="cleoTl" x={0} y={0} s={1} look={EG.cleo} act="idle" crown="gold" /></g>;
export const P9Line: React.FC<{ev: Ev; stage: 1 | 2 | 3}> = ({ev, stage}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p9ln" />
      <path d={`M ${TX(-2600)} 620 L ${TX(2050)} 620`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <TPin f={f} at={stage === 1 ? 2 : -99} year={-2560} icon={PyrI} label="Great Pyramid" />
      <TPin f={f} at={stage === 1 ? ev.cleo ?? 20 : -99} year={-69} icon={CleoI(f)} label="Cleopatra" up={false} />
      {stage >= 2 && <TPin f={f} at={stage === 2 ? 4 : -99} year={2007} icon={<IPhone s={0.4} />} label="iPhone" />}
      <Bar f={f} at={stage === 1 ? ev.cleo ?? 20 : -99} a={-2560} b={-69} text="2,500 years" c="#c8962a" />
      {stage >= 2 && <Bar f={f} at={stage === 2 ? 10 : -99} a={-69} b={2007} text="2,000 years" c="#3a7aa0" />}
      {stage === 3 && <Gold f={f} at={ev.closer} x={TX(1000)} y={300} text="CLOSER TO US!" size={90} />}
    </EgFrame>
  );
};

// Сократ: сплит — Клеопатра у пирамиды | ученик у бюста Сократа
export const P9Socrates: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <Split id="p9so" k={ease01(f, ev.soc - 6, ev.soc + 4)} left={<g>
        <SkyT f={f} t="sunset" id="p9sl" /><Ground t="sunset" y={720} id="p9sl" />
        <GreatPyramid cx={320} base={760} w={500} h={330} casing={false} t="sunset" shadow={false} />
        <P f={f} id="cleoSo" x={720} y={1060} s={0.6} look={EG.cleo} act="look" facing={-1} crown="gold" />
        <Gold f={f} at={4} x={480} y={170} text="~2,500 years" size={76} />
      </g>} right={<g>
        <rect x={900} y={-200} width={1300} height={1500} fill="#dfe6ee" />
        <path d="M 900 760 L 2200 760 L 2200 1300 L 900 1300 Z" fill="#c8ccd4" stroke={INK} strokeWidth={SW} />
        <rect x={1180} y={600} width={220} height={160} fill="#ece8e0" stroke={INK} strokeWidth={SW} />
        <g transform="translate(1290 600) scale(0.9)"><Bust beard /></g>
        <P f={f} id="stud" x={1700} y={1060} s={0.6} look={MODERN_W2} act="look" facing={-1} />
        <Gold f={f} at={ev.soc + 4} x={1440} y={170} text="SOCRATES" size={80} />
      </g>} />
    </EgFrame>
  );
};
const MODERN_W2: Look = {sex: 'f', skin: '#d8a880', skinSh: '#b08060', hair: '#5a3a20', hairStyle: 'tail', nose: 'button', coat: '#5aa86a', coatSh: '#3a8a4a', trim: '#5aa86a'};

export const PARTS89 = (): Sh[][] => [[
  {at: 0, name: 'туристы', el: () => <P8Tourists ev={{}} />},
  {at: 'around 450', name: 'Геродот', el: (e) => <P8Herodotus ev={{her: e('herodotus')}} />},
  {at: 'and wrote', name: 'свиток Геродота', el: (_, len) => <P8Scroll ev={{}} len={len} />},
  {at: 'greek and roman', name: 'в гробнице', el: () => <P8TombVisit ev={{}} />},
  {at: 'and left their', name: 'царапают имя', el: (_, len) => <P8Scratch ev={{}} len={len} />},
  {at: 'thousands of them', name: 'тысячи подписей', el: (_, len) => <P8Wall ev={{}} len={len} />},
  {at: 'some are still', name: 'фонарик', el: () => <P8Today ev={{}} />},
  {at: 'jawdropper', name: 'челюсть 5', el: (e) => <JawShot ev={{jaw: e('jawdropper')}} n={5} t="noon" />},
  {at: 'in the year 130', name: 'Адриан', el: () => <P8Hadrian ev={{}} />},
  {at: 'a pair of', name: 'колоссы', el: () => <P8Colossi ev={{}} />},
  {at: 'one of his', name: 'стихи', el: (_, len) => <P8Poem ev={{}} len={len} />},
  {at: 'and the romans', name: 'сувениры', el: (_, len) => <P8Souvenir ev={{}} len={len} />},
  {at: 'huge stone', name: 'корабль', el: () => <P8Ship ev={{}} />},
  {at: 'to rome', name: 'обелиск в Риме', el: () => <P8Rome ev={{}} />},
  {at: 'today rome', name: 'счёт обелисков', el: (_, len) => <P8Count ev={{}} len={len} />},
], [
  {at: 0, name: 'Клеопатра на террасе', el: () => <P9Cleo ev={{}} />},
  {at: 'cleopatra ruled', name: 'Александрия', el: () => <P9Alex ev={{}} />},
  {at: 'famous lighthouse', name: 'маяк', el: () => <P9Light ev={{}} />},
  {at: 'famous library', name: 'библиотека', el: () => <P9Library ev={{}} />},
  {at: 'her family', name: 'семья', el: () => <P9Family ev={{}} />},
  {at: 'when alexander', name: 'Александр', el: () => <P9Alexander ev={{}} />},
  {at: 'one of his generals', name: 'Птолемей', el: () => <P9Ptolemy ev={{}} />},
  {at: 'after alexander died', name: 'шлем', el: () => <P9Died ev={{}} />},
  {at: 'and made himself', name: 'Птолемей-фараон', el: () => <P9PtolKing ev={{}} />},
  {at: 'his descendants', name: 'династия', el: (_, len) => <P9Dynasty ev={{}} len={len} />},
  {at: 'and cleopatra was', name: 'последняя', el: () => <P9LastOf ev={{}} />},
  {at: 'and she was', name: 'учит язык', el: () => <P9Learn ev={{}} />},
  {at: 'according to ancient', name: '9 языков', el: (_, len) => <P9Langs ev={{}} len={len} />},
  {at: 'without a', name: 'без переводчика', el: () => <P9Translator ev={{}} />},
  {at: 'she even took', name: 'барка', el: () => <P9Barge ev={{}} />},
  {at: 'past monuments', name: 'мимо пирамид', el: () => <P9Past ev={{}} />},
  {at: "alexandria's lighthouse", name: 'чудо: маяк', el: () => <P9Wonder ev={{}} />},
  {at: 'so was the', name: 'чудо: пирамида', el: () => <P9WonderPyr ev={{}} />},
  {at: 'today the lighthouse', name: 'маяка нет', el: () => <P9Gone ev={{}} />},
  {at: 'of all the seven', name: 'семь чудес', el: (e) => <P9Seven ev={{still: e('still standing')}} />},
  {at: "so let's do", name: 'математика', el: () => <P9Math ev={{}} />},
  {at: 'and to make', name: 'мы и она', el: () => <P9Us ev={{}} />},
  {at: 'from the great pyramid', name: 'шкала 1', el: (e) => <P9Line ev={{cleo: e('to cleopatra', 2)}} stage={1} />},
  {at: 'from cleopatra to', name: 'шкала 2', el: () => <P9Line ev={{}} stage={2} />},
  {at: 'for cleopatra the', name: 'Сократ', el: (e) => <P9Socrates ev={{soc: e('as old as')}} />},
  {at: "that's jaw", name: 'челюсть 6', el: (e) => <JawShot ev={{jaw: e('jaw')}} n={6} t="sunset" />},
  {at: 'cleopatra is closer', name: 'ближе к нам', el: (e) => <P9Line ev={{closer: e('closer')}} stage={3} />},
]];
