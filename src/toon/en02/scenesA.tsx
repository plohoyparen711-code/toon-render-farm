// Ролик 2 «Surviving the Ice Age», версия 2 (отзыв 25.11) — сцены частей 1–4.
// Каждая сцена — своя локация; люди и Хепу (в полный рост) действуют по смыслу озвучки; минимум плашек.
import React from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Hepu, HepuAct, HEPU_WALK_SPEED} from '../HepuTest';
import {ToonFrame} from '../MammothProbe';
import {JawBadge, pop, ease01, Draw, Icon, Cue, Counter} from '../kit';
import {Ev} from '../en01/shots1';
import {NightBg, Campfire, Needle, Louse, Flute, Bison} from './bits';
import {Tundra, Tent, Reindeer, HideMapShot, MapText, Trail, mp2, DEER_SPEED} from './places';
import {Person, CAST, Act, Look, walkX, personHand, flightPos} from './people';
import {HutInterior, TentInterior, CaveWall, Hearth} from './interiors';
import {Ink, Carve, Frost, Thought, ChalkX} from './ui';
import {Safe} from '../camMove';

/* ---------- общие помощники ---------- */

// Хепу в полный рост: ground — линия земли (где стоят ступни)
export const HepuFull: React.FC<{f: number; x: number; ground: number; s: number; act?: HepuAct; outfit?: 'egypt' | 'fur'; walk?: number; shockAt?: number; shockStyle?: 'cheeks' | 'wide' | 'jaw'; look?: number; puff?: boolean; seed?: number; flip?: boolean; mood?: 'bored' | 'happy'; shockLen?: number; hold?: React.ReactNode; holdName?: string}> = ({f, x, ground, s, act = 'idle', outfit = 'fur', walk = 0, shockAt = 99999, shockStyle = 'jaw', look, puff, seed = 1, flip, mood, shockLen = 45, hold, holdName}) => {
  const {fps} = useVideoConfig();
  return <g transform={`translate(${x} ${ground - 448 * s}) scale(${flip ? -s : s} ${s})`}><Hepu f={f} fps={fps} shockAt={shockAt} shockStyle={shockStyle} shockLen={shockLen} outfit={outfit} act={act} legs walk={walk} look={look} puff={puff} seed={seed} mood={mood} hold={hold} holdName={holdName} /></g>;
};
export const Who: React.FC<{f: number; id: string; x: number; y: number; s: number; look: Look; act?: Act; t?: number; acts?: [number, Act, number?][]; facing?: 1 | -1; hold?: React.ReactNode; holdName?: string; mood?: 'happy' | 'neutral' | 'sad'; eyes?: number}> = ({f, id, x, y, s, look, act, t, acts, facing, hold, holdName, mood, eyes}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Person id={id} f={f} look={look} act={act} t={t} acts={acts} facing={facing} hold={hold} holdName={holdName} mood={mood} eyes={eyes} /></g>
);
const BoneProp: React.FC<{len?: number; rot?: number}> = ({len = 120, rot = 0}) => (
  <g transform={`rotate(${rot})`}><path d={`M ${-len / 2} 0 L ${len / 2} 0`} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={`M ${-len / 2} 0 L ${len / 2} 0`} stroke="#efe2c2" strokeWidth={18} strokeLinecap="round" />
    {[-len / 2, len / 2].map((x) => <g key={x}><circle cx={x} cy={-9} r={13} fill="#efe2c2" stroke={INK} strokeWidth={5} /><circle cx={x} cy={9} r={13} fill="#efe2c2" stroke={INK} strokeWidth={5} /></g>)}</g>
);
const Spear: React.FC<{len?: number}> = ({len = 420}) => (
  <g transform="rotate(-70)"><path d={`M ${-len * 0.3} 0 L ${len * 0.7} 0`} stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d={`M ${-len * 0.3} 0 L ${len * 0.7} 0`} stroke="#8a5a2c" strokeWidth={8} strokeLinecap="round" />
    <path d={`M ${len * 0.7} -12 L ${len * 0.7 + 50} 0 L ${len * 0.7} 12 Z`} fill="#8e9aa3" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>
);
const Skull: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -60 -10 C -80 -110 70 -130 90 -50 C 100 -10 80 20 50 26 L -30 26 C -50 22 -62 8 -60 -10 Z" fill="#efe2c2" stroke={INK} strokeWidth={SW} />
    <ellipse cx={20} cy={-56} rx={14} ry={12} fill={INK} /><ellipse cx={-22} cy={-30} rx={10} ry={8} fill={INK} />
    {[-1, 1].map((sd) => <g key={sd}><path d={`M ${sd * 20} 20 C ${sd * 60} 60 ${sd * 150} 50 ${sd * 180} -30`} fill="none" stroke={INK} strokeWidth={26} /><path d={`M ${sd * 20} 20 C ${sd * 60} 60 ${sd * 150} 50 ${sd * 180} -30`} fill="none" stroke="#f7f1e0" strokeWidth={14} /></g>)}
  </g>
);

// смена кадров внутри одной сцены (быстрый монтаж)
const seg = (f: number, cuts: number[]) => { let i = 0; while (i < cuts.length && f >= cuts[i]) i++; return i; };

/* ================= часть 1: хук ================= */

export const Hook1: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const wind = 0.4 + 0.6 * ease01(f, ev.wind, ev.wind + 20);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.05, cx: 1150, cy: 600}}>
      <NightBg f={f} len={len} wind={wind} />
      <Cue f={f} at={ev.wind} name="gust" vol={0.14} />
      {/* ледяная глыба с вырезанной датой */}
      <g transform="translate(420 930)">
        <path d="M -230 0 L -210 -200 L -60 -250 L 150 -230 L 240 -120 L 220 0 Z" fill="#cfe6f2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 60 -236 L 150 -230 L 240 -120 L 220 0 L 120 0 C 160 -80 150 -170 60 -236 Z" fill="#a9cfe2" />
      </g>
      <Carve f={f} at={ev.ago} x={410} y={800} text="20,000 YEARS AGO" size={54} groove="#3f6f90" edge="#f4fbff" rot={-4} />
      <Frost f={f} at={ev.ice} x={420} y={180} text="THE ICE AGE" size={110} />
      <Frost f={f} at={ev.minus} x={600} y={420} text="−30 °C" size={150} rot={-6} />
      <HepuFull f={f} x={1360} ground={1000} s={0.46} act="shiver" puff seed={3} />
      <Thought f={f} at={ev.houses - 6} x={1560} y={300} ox={1420} oy={430} w={600} h={300} until={ev.wind + 30}>
        {[['house', ev.houses], ['shop', ev.shops], ['fire', ev.heating]].map(([n, a], i) => (
          <g key={n as string}>
            {f >= (a as number) - 4 && <g transform={`translate(${1380 + i * 180} 300) scale(${0.9 * pop(f, (a as number) - 4)})`}><Icon name={n as string} f={f} /></g>}
            <ChalkX f={f} at={(a as number) + 8} x={1380 + i * 180} y={300} s={0.7} />
          </g>
        ))}
      </Thought>
    </ToonFrame>
  );
};

// быстрый монтаж: охотятся, строят, празднуют, играют музыку
export const Hook2: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const s = seg(f, [ev.hunted, ev.built, ev.parties, ev.music]);
  if (s === 0) return (
    <ToonFrame f={f} bg="#8f7fc0" vig="#2a1f40" cam={{z: 1.07, cx: 1100, cy: 640}}>
      <Tundra f={f} kind="dawn" len={len} tents={3} snow={false} />
      <g transform="translate(860 1000) scale(0.55)"><Campfire f={f} /></g>
      <Who f={f} id="h2a" x={560} y={1010} s={0.5} look={CAST.mother} act="talk" />
      <Who f={f} id="h2b" x={700} y={1020} s={0.32} look={CAST.girl} act="wave" />
      <Who f={f} id="h2c" x={walkX(1500, f, 0.5, -1)} y={1000} s={0.5} look={CAST.hunter} act="walk" facing={-1} />
      <Ink f={f} at={ev.lived} x={960} y={200} text="And yet... people lived here." size={84} color="#2a1408" halo="#fde2c0" />
    </ToonFrame>
  );
  if (s === 1) { const g = f - ev.hunted; return (
    <ToonFrame f={g} bg="#86b6d8" vig="#2a3a20" cam={{z: 1.04, cx: 960, cy: 560}}>
      <Tundra f={g} kind="steppe" len={90} snow={false} />
      <Cue f={g} at={2} name="crunch" vol={0.14} /><Cue f={g} at={14} name="crunch" vol={0.12} />
      {[0, 1, 2].map((i) => <Who key={i} f={g + i * 5} id={`hu${i}`} x={walkX(300 + i * 240, g, 0.44)} y={1000 + (i % 2) * 20} s={0.44} look={[CAST.hunter, CAST.red, CAST.youth][i]} act="walk" hold={<Spear len={360} />} />)}
    </ToonFrame>
  ); }
  if (s === 2) { const g = f - ev.built, poles = ease01(g, 0, 14), cover = ease01(g, 12, 34); return (
    <ToonFrame f={g} bg="#7fa8d6" vig="#1b3550" cam={{z: 1.06, cx: 960, cy: 600}}>
      <Tundra f={g} kind="river" len={90} />
      <Cue f={g} at={2} name="bone" vol={0.14} /><Cue f={g} at={14} name="swish" vol={0.16} />
      {/* сначала шесты, потом покрышка из шкур поднимается снизу */}
      <g transform="translate(1000 980) scale(0.62)">
        {[-180, -90, 0, 90, 180].map((x, i) => <path key={i} d={`M ${x} 0 L ${x * 0.05} ${-360 * poles}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />)}
        {cover > 0 && <g clipPath="url(#tentRise)"><defs><clipPath id="tentRise"><rect x={-260} y={-420 * cover} width={520} height={440} /></clipPath></defs><Tent f={g} smoke={cover >= 1} /></g>}
      </g>
      <Who f={g} id="bu1" x={680} y={1000} s={0.46} look={CAST.healer} act="carry" />
      <Who f={g} id="bu2" x={1320} y={1000} s={0.46} look={CAST.red} act="work" facing={-1} />
    </ToonFrame>
  ); }
  if (s === 3) { const g = f - ev.parties; return (
    <ToonFrame f={g} bg="#0d1530" vig="#05070f" cam={{z: 1.04, cx: 960, cy: 680}}>
      <NightBg f={g} len={90} glow={1} />
      <Cue f={g} at={2} name="drum" vol={0.2} /><Cue f={g} at={14} name="drum" vol={0.16} /><Cue f={g} at={26} name="drum" vol={0.16} />
      <g transform="translate(960 960) scale(0.75)"><Campfire f={g} /></g>
      {[['pa1', CAST.mother, 480, 'dance'], ['pa2', CAST.youth, 700, 'clap'], ['pa3', CAST.girl, 1250, 'dance'], ['pa4', CAST.hunter, 1460, 'clap']].map(([id, lk, x, a], i) => (
        <Who key={id as string} f={g + i * 4} id={id as string} x={x as number} y={1040} s={(lk as Look).age === 'kid' ? 0.34 : 0.48} look={lk as Look} act={a as Act} facing={(x as number) > 960 ? -1 : 1} />
      ))}
    </ToonFrame>
  ); }
  const g = f - ev.music;
  return (
    <ToonFrame f={g} bg="#3a2418" vig="#0a0504" cam={{z: 1.12, cx: 900, cy: 560}}>
      <CaveWall f={g} torchX={1500} />
      <Cue f={g} at={2} name="flute" vol={0.2} />
      <Who f={g} id="mu1" x={860} y={1000} s={0.6} look={CAST.healer} act="flute" />
      {[0, 1, 2].map((i) => { const k = ((g + i * 15) % 45) / 45; return <text key={i} x={980 + i * 40 + Math.sin(k * 6) * 20} y={600 - k * 200} fontSize={64} fontWeight={700} fill="#ffe36b" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={1 - k}>♪</text>; })}
    </ToonFrame>
  );
};

export const Hook3: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const go = f >= ev.find + 6;
  const wx = go ? HEPU_WALK_SPEED * 0.46 * (f - ev.find - 6) : 0;
  return (
    <ToonFrame f={f} bg="#6f9fc8" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 560}}>
      <Tundra f={f} kind="glacier" len={len} />
      <Cue f={f} at={ev.coldest} name="gust" vol={0.14} />
      <HepuFull f={f} x={1150 + wx} ground={1010} s={0.46} outfit="egypt" act={go ? 'idle' : f > ev.coldest ? 'shiver' : 'shrug'} walk={go ? 1 : 0} puff={!go} seed={5} />
      <Ink f={f} at={ev.ape} x={520} y={330} text="a hairless," size={80} color="#24414a" />
      <Ink f={f} at={ev.ape + 12} x={560} y={430} text="tropical ape" size={80} color="#b8452f" />
      <Draw f={f} at={ev.ape + 18} dur={14} d="M 760 470 C 880 520 960 560 1040 600" color="#24414a" width={8} />
      <Frost f={f} at={ev.coldest + 6} x={700} y={700} text="vs. THE ICE AGE" size={96} />
      {go && <Cue f={f} at={ev.find + 6} name="crunch" vol={0.14} />}
    </ToonFrame>
  );
};

/* ================= часть 2: насколько холодно ================= */

// огромная сосулька-термометр, столбик падает
export const Cold1: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, ev.six - 6, ev.six + 30);
  return (
    <ToonFrame f={f} bg="#7fa8d6" vig="#1b3550" cam={{z: 1.06, cx: 960, cy: 560}}>
      <Tundra f={f} kind="river" len={len} />
      <g transform="translate(700 1000)">
        <path d="M -70 0 L -60 -620 C -60 -700 60 -700 60 -620 L 70 0 Z" fill="#e4f3fa" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -16 -40 L -16 -600 C -16 -630 16 -630 16 -600 L 16 -40 Z" fill="#fff8ea" stroke={INK} strokeWidth={5} />
        <path d={`M -10 -40 L -10 ${-540 + k * 300} L 10 ${-540 + k * 300} L 10 -40 Z`} fill="#d9472b" />
        <circle cx={0} cy={-30} r={34} fill="#d9472b" stroke={INK} strokeWidth={5} />
        {[-500, -400, -300, -200].map((y, i) => <path key={i} d={`M 20 ${y} l 26 0`} stroke={INK} strokeWidth={5} />)}
        <path d="M -40 -660 C -20 -720 30 -720 40 -660 L 0 -760 Z" fill="#e4f3fa" stroke={INK} strokeWidth={5} />
      </g>
      <Cue f={f} at={ev.six} name="ice_crack" vol={0.16} />
      <Frost f={f} at={ev.six + 4} x={1050} y={420} text="−6 °C" size={150} rot={-4} />
      <Ink f={f} at={ev.avg} x={1060} y={560} text="on average, worldwide" size={60} color="#24414a" />
      {/* Хепу смотрит на термометр и показывает на него; на «не так уж много» пожимает плечами */}
      <HepuFull f={f} x={1500} ground={1010} s={0.42} act={f > ev.much ? 'shrug' : f > ev.six - 10 ? 'point' : 'shiver'} look={0.8} seed={7} puff flip />
    </ToonFrame>
  );
};

export const Cold2Map: React.FC<{ev: Ev}> = ({ev}) => (
  <HideMapShot keys={[{at: 0, lon: 150, lat: 35, z: 0.4}, {at: 240, lon: 150, lat: 42, z: 0.44}]} ice={(f) => cl(f, ev.bury, ev.bury + 50, 0, 1)}
    draw={(f) => (<g>
      <MapText f={f} at={ev.canada} lon={-100} lat={58} text="CANADA" size={130} color="#24414a" />
      <MapText f={f} at={ev.scand} lon={20} lat={64} text="SCANDINAVIA" size={110} color="#24414a" />
    </g>)} />
);

// стена ледника: камера едет снизу вверх, крошечный Хепу у подножия
export const IceWall: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 6, len - 20);
  return (
    <ToonFrame f={f} bg="#6f9fc8" vig="#1b3550" cam={{z: 2.2 - 1.1 * k, cx: 960, cy: 900 - 400 * k}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#a9c9e2" />
      <path d="M -200 1300 L -200 60 C 200 20 500 90 800 40 C 1100 0 1400 70 1700 30 C 1900 10 2100 40 2200 30 L 2200 1300 Z" fill="#e4f3fa" stroke={INK} strokeWidth={SW} />
      {/* голубые затенения и неровные трещины разной длины */}
      {Array.from({length: 9}, (_, i) => <path key={`sh${i}`} d={`M ${-100 + i * 260} 60 C ${-60 + i * 260} 400 ${-140 + i * 260} 700 ${-80 + i * 260} 1000 L ${10 + i * 260} 1000 C ${-30 + i * 260} 700 ${40 + i * 260} 400 ${20 + i * 260} 50 Z`} fill="#cfe6f2" opacity={0.7} />)}
      {Array.from({length: 18}, (_, i) => {
        const x = -120 + random(`iwx${i}`) * 2200, y = 80 + random(`iwy${i}`) * 500, h = 120 + random(`iwh${i}`) * 380;
        return <path key={i} d={`M ${x} ${y} l ${random(`iwa${i}`) * 30 - 15} ${h * 0.4} l ${random(`iwb${i}`) * 30 - 15} ${h * 0.3} l ${random(`iwc${i}`) * 20 - 10} ${h * 0.3}`} fill="none" stroke="#8fbdd6" strokeWidth={6} strokeLinecap="round" />;
      })}
      {Array.from({length: 10}, (_, i) => <path key={`ic${i}`} d={`M ${-100 + i * 240} 70 l 16 ${60 + (i % 3) * 30} l 16 ${-60 - (i % 3) * 30} Z`} fill="#f4fbff" stroke="#7fa9c2" strokeWidth={4} />)}
      <path d="M -200 1300 L -200 1000 C 400 990 1500 1000 2200 990 L 2200 1300 Z" fill="#f6f9fc" stroke={INK} strokeWidth={6} />
      <HepuFull f={f} x={960} ground={1010} s={0.12} act="idle" look={0} seed={9} />
      <Frost f={f} at={ev.km} x={960} y={180} text="KILOMETERS OF ICE" size={120} />
      <Cue f={f} at={4} name="ice_crack" vol={0.12} />
    </ToonFrame>
  );
};

// море уходит: на скале вырезаны отметки уровня, обнажается дно
export const SeaDrop: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, ev.sea, ev.sea + 70);
  const lvl = 420 + k * 560;
  return (
    <ToonFrame f={f} bg="#7a9cc0" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 560}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#b8cfe0" />
      {/* дно, которое откроется */}
      <path d="M -200 1300 L -200 900 C 300 880 700 820 1100 760 C 1400 720 1600 600 1700 420 L 1700 1300 Z" fill="#d8c29a" stroke={INK} strokeWidth={6} />
      {[[300, 900], [700, 860], [1100, 800], [1400, 700]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={40} ry={16} fill="#9a8a7a" stroke={INK} strokeWidth={4} />)}
      {/* вода */}
      <rect x={-200} y={lvl} width={1950} height={1300 - lvl} fill="#3f7fa6" opacity={0.92} />
      <path d={`M -200 ${lvl} ${Array.from({length: 20}, (_, i) => `q 50 ${i % 2 ? -10 : 10} 100 0`).join(' ')}`} fill="none" stroke="#9fd3e6" strokeWidth={6} />
      {/* скала с отметками */}
      <path d="M 1560 1300 L 1560 300 C 1700 260 1880 280 2200 260 L 2200 1300 Z" fill="#8a8a96" stroke={INK} strokeWidth={SW} />
      {[420, 560, 700, 980].map((y, i) => <path key={i} d={`M 1570 ${y} l 60 0`} stroke="#3a3a46" strokeWidth={8} strokeLinecap="round" />)}
      <Carve f={f} at={ev.sea - 4} x={1740} y={420} text="TODAY" size={44} groove="#2a2a36" edge="#c9c9d4" />
      <Carve f={f} at={ev.meters} x={1740} y={980} text="−120 m" size={56} groove="#2a2a36" edge="#c9c9d4" />
      <Cue f={f} at={ev.sea} name="splash" vol={0.14} />
      {/* Хепу спускается по обнажившемуся дну */}
      {k > 0.95 && (() => { const t0 = ev.sea + 66, stop = t0 + 70, xx = -160 + HEPU_WALK_SPEED * 0.3 * Math.max(0, Math.min(f, stop) - t0); return <HepuFull f={f} x={xx} ground={900 - (xx + 200) * 0.108} s={0.3} act={f < stop ? 'idle' : 'cheer'} walk={f < stop ? 1 : 0} seed={11} look={1} mood={f >= stop ? 'happy' : undefined} />; })()}
      {k > 0.95 && <Cue f={f} at={ev.sea + 66} name="crunch" vol={0.12} />}
    </ToonFrame>
  );
};

const SIB_ALASKA: [number, number][] = [[166, 66.5], [172, 66.5], [178, 66], [-176, 65.6], [-170, 65.4], [-164, 65.2], [-158, 65]];
export const BeringWalk: React.FC<{ev: Ev}> = ({ev}) => (
  <HideMapShot keys={[{at: 0, lon: 175, lat: 63, z: 0.62}, {at: ev.walk, lon: -178, lat: 64, z: 0.95}]} ice={() => 1} bering={(f) => cl(f, ev.land, ev.land + 30, 0, 1)}
    draw={(f) => (<g>
      <MapText f={f} at={ev.land + 6} lon={150} lat={68} text="SIBERIA" size={90} />
      <MapText f={f} at={ev.land + 14} lon={-152} lat={68} text="ALASKA" size={90} />
      <Trail f={f} pts={SIB_ALASKA} at={ev.walk} dur={60} />
      <MapText f={f} at={ev.dry} lon={-178} lat={60.5} text="ON FOOT!" size={80} color="#b8452f" rot={-6} />
    </g>)} />
);

// длинная тёмная зима и короткое лето: время суток бежит, дерево гнётся
export const Seasons: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const night = f < ev.summers ? ease01(f, ev.winters - 6, ev.winters + 10) : 1 - ease01(f, ev.summers, ev.summers + 8) + ease01(f, ev.summers + 30, ev.summers + 40);
  const wind = ease01(f, ev.wind, ev.wind + 16);
  const bend = Math.sin(f / 6) * 4 + wind * 14;
  return (
    <ToonFrame f={f} bg="#86b6d8" vig="#1b2a20" cam={{z: 1.03, cx: 960, cy: 560}}>
      <Tundra f={f} kind="steppe" len={len} />
      {/* одинокая лиственница, гнётся на ветру */}
      <g transform="translate(1380 900)">
        <path d={`M -10 0 C -6 -120 ${bend * 0.6} -230 ${bend * 1.6} -360 L ${bend * 1.6 + 6} -360 C ${bend * 0.6 + 14} -230 12 -120 12 0 Z`} fill="#5a3a22" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {[-320, -280, -240, -200, -160, -120].map((y, i) => {
          const bx = bend * 1.6 * (-y / 360), len = 40 + i * 14, side = i % 2 ? 1 : -1;
          return <g key={i}>
            <path d={`M ${bx} ${y} q ${side * len * 0.5} ${-6} ${side * len + bend} ${-14 + bend * 0.3}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            {Array.from({length: 4}, (_, k) => <path key={k} d={`M ${bx + side * (len * (k + 1) / 5) + bend * 0.5} ${y - 6 - k * 2} l ${side * 8} -14 M ${bx + side * (len * (k + 1) / 5) + bend * 0.5} ${y - 6 - k * 2} l ${side * 14} 2`} stroke="#4f7a4a" strokeWidth={5} strokeLinecap="round" />)}
          </g>;
        })}
      </g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#0d1530" opacity={0.72 * Math.min(1, night)} />
      {night > 0.5 && <circle cx={420} cy={200} r={60} fill="#fff1c4" stroke={INK} strokeWidth={4} opacity={night} />}
      {wind > 0 && Array.from({length: 6}, (_, i) => { const ph = ((f * (12 + i) + i * 420) % 2700) - 400; return <path key={i} d={`M ${ph} ${300 + i * 110} q 120 -40 240 0 q 60 20 120 -10`} fill="none" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.7 * wind} />; })}
      <Cue f={f} at={ev.wind} name="gust" vol={0.14} />
      <Frost f={f} at={ev.winters} x={700} y={260} text="long · dark · brutal" size={96} until={ev.summers - 4} />
      <Ink f={f} at={ev.summers} x={700} y={260} text="summer? blink and it's gone" size={72} color="#2a1408" halo="#fde2c0" until={ev.trees - 2} />
      <Ink f={f} at={ev.trees} x={1380} y={480} text="a tree. one." size={64} color="#2a1408" halo="#fde2c0" />
    </ToonFrame>
  );
};

// пещера: на стене нарисованы разные люди, они стираются — остаёмся мы (Хепу)
export const Species: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const figs = [{x: 380, h: 1.0, w: 1.25}, {x: 640, h: 0.82, w: 1.5}, {x: 900, h: 0.7, w: 1}, {x: 1160, h: 0.9, w: 1.1}];
  const comeIn = ease01(f, ev.us - 30, ev.us + 6);
  return (
    <ToonFrame f={f} bg="#3a2418" vig="#0a0504" cam={{z: 1.04, cx: 960, cy: 560}}>
      <CaveWall f={f} torchX={1680} />
      {/* наскальные фигуры охрой: разные люди с копьями, кистевые мазки */}
      {figs.map((g, i) => {
        const fade = cl(f, ev.gone + i * 7, ev.gone + i * 7 + 18, 1, 0.06);
        const poses = [
          'M 0 -520 L 0 -260 M 0 -260 L -60 0 M 0 -260 L 50 0 M 0 -470 L -90 -360 M 0 -470 L 100 -560 M 70 -620 L 150 -380',
          'M 0 -480 L 10 -250 M 10 -250 L -50 0 M 10 -250 L 70 -10 M 4 -440 L -80 -470 M 4 -440 L 90 -360 M -140 -520 L 60 -400',
          'M 0 -440 L 0 -220 M 0 -220 L -40 0 M 0 -220 L 40 0 M 0 -400 L -70 -300 M 0 -400 L 70 -300',
          'M 0 -520 L -10 -260 M -10 -260 L -80 -20 M -10 -260 L 60 0 M -4 -470 L 90 -520 M -4 -470 L -90 -400 M 110 -560 L 20 -300',
        ];
        return (
          <g key={i} transform={`translate(${g.x} 860) scale(${g.w * 0.9} ${g.h})`} opacity={fade}>
            <circle cx={0} cy={-560 + (i === 2 ? 70 : 0)} r={i === 1 ? 58 : 46} fill="#b8452f" />
            <path d={poses[i]} fill="none" stroke="#b8452f" strokeWidth={i === 1 ? 44 : 32} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      {[[180, 380, -20], [1300, 300, 15], [1220, 620, -8]].map(([x, y, r], i) => <g key={`hp${i}`} transform={`translate(${x} ${y}) rotate(${r})`} opacity={0.75}><path d="M -30 40 L -34 -10 L -40 -50 M -14 -16 L -16 -70 M 0 -16 L 2 -76 M 14 -14 L 18 -66 M 26 0 L 46 -30 M -34 40 C -40 60 30 60 30 40 L 26 0 L -30 -10" fill="none" stroke="#b8452f" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>)}
      <Cue f={f} at={ev.gone} name="rustle" vol={0.12} />
      <Ink f={f} at={ev.neand} x={640} y={940} text="Neanderthals" size={56} color="#fff4dc" halo="#3a2414" />
      <Ink f={f} at={ev.neand + 14} x={1060} y={940} text="and others" size={56} color="#fff4dc" halo="#3a2414" />
      {f >= ev.us - 40 && (() => { const t0 = ev.us - 40, stop = t0 + Math.round(640 / (HEPU_WALK_SPEED * 0.42)); const x = 2100 - HEPU_WALK_SPEED * 0.42 * Math.max(0, Math.min(f, stop) - t0); return <HepuFull f={f} x={x} ground={1000} s={0.42} act={f >= stop ? 'wave' : 'idle'} walk={f < stop ? 1 : 0} flip seed={13} mood="happy" />; })()}
      <Frost f={f} at={ev.us + 4} x={1460} y={260} text="ONLY US" size={120} />
    </ToonFrame>
  );
};

// тюлень на льдине — «жир», Хепу без меха мечтает об Африке
const Seal: React.FC<{f: number}> = ({f}) => (
  <g strokeLinejoin="round">
    <path d="M -150 0 C -170 -80 -40 -130 60 -110 C 130 -96 160 -50 150 0 Z" fill="#8a8f9e" stroke={INK} strokeWidth={SW} />
    <path d="M -150 0 C -190 -10 -220 -40 -230 -20 C -220 0 -190 6 -150 0 Z" fill="#7a7f8e" stroke={INK} strokeWidth={5} />
    <circle cx={90} cy={-86} r={9} fill={INK} /><ellipse cx={136} cy={-62} rx={10} ry={7} fill={INK} />
    <path d="M 120 -50 l 40 -6 M 120 -44 l 40 4" stroke={INK} strokeWidth={3} />
    <path d={`M -20 -10 C -10 30 30 30 ${40 + Math.sin(f / 6) * 6} 0`} fill="#7a7f8e" stroke={INK} strokeWidth={5} />
  </g>
);
export const NoFur: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const act: HepuAct = f >= ev.invent ? 'cheer' : f >= ev.africa ? 'think' : 'shiver';
  return (
    <ToonFrame f={f} bg="#7a9cc0" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 560}}>
      <Tundra f={f} kind="coast" len={len} />
      <g transform={`translate(1500 ${640 + Math.sin(f / 20) * 4})`}><path d="M -260 30 L -230 -10 L 220 -16 L 270 20 L 240 40 L -240 44 Z" fill="#f4fbff" stroke={INK} strokeWidth={6} /><g transform="translate(0 -6) scale(0.8)"><Seal f={f} /></g></g>
      <HepuFull f={f} x={700} ground={1010} s={0.46} outfit="egypt" act={act} puff={f < ev.africa} seed={15} mood={f >= ev.invent ? 'happy' : undefined} />
      <Ink f={f} at={ev.fur} x={420} y={300} text="no fur" size={76} color="#24414a" />
      <Draw f={f} at={ev.blubber} dur={14} d="M 1180 340 C 1300 380 1380 460 1440 540" color="#24414a" width={7} />
      <Ink f={f} at={ev.blubber} x={1060} y={300} text="no blubber" size={76} color="#24414a" />
      <Thought f={f} at={ev.africa} x={1080} y={360} ox={800} oy={520} w={520} h={300} until={ev.invent - 2}>
        <rect x={800} y={200} width={560} height={340} fill="#ffd27c" />
        <circle cx={1200} cy={300} r={60} fill="#fff1b8" stroke={INK} strokeWidth={5} />
        <path d="M 800 470 C 950 440 1150 450 1360 460 L 1360 540 L 800 540 Z" fill="#e8b45a" stroke={INK} strokeWidth={5} />
        <g transform="translate(940 470) scale(1.3)"><path d="M 0 0 C -4 -30 6 -60 2 -95" fill="none" stroke={INK} strokeWidth={8} /><g transform="translate(2 -95)">{[-150, -110, -70, -30, 10].map((a, i) => <path key={i} transform={`rotate(${a})`} d="M 0 0 C 18 -10 40 -8 58 6 C 38 2 18 4 0 0 Z" fill="#2f6b4f" stroke={INK} strokeWidth={3} />)}</g></g>
        <text x={1080} y={250} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={50} fill="#b8452f">AFRICA</text>
      </Thought>
      <Frost f={f} at={ev.invent + 4} x={1150} y={220} text="INVENT EVERYTHING!" size={100} />
    </ToonFrame>
  );
};

/* ================= часть 3: одежда ================= */

// шкура на плечах сползает — «не просто мех на плечах»
const Pelt: React.FC = () => (
  <g strokeLinejoin="round"><path d="M -200 -40 C -140 -90 140 -90 200 -40 L 230 40 C 160 70 -160 70 -230 40 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-160 + i * 52} ${-30 + (i % 2) * 30} q 12 20 2 40`} fill="none" stroke="#654324" strokeWidth={8} strokeLinecap="round" />)}</g>
);
export const Sewing: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const slide = ease01(f, ev.notjust + 10, ev.notjust + 30);
  return (
    <ToonFrame f={f} bg="#8a6a4a" vig="#2a1408" cam={{z: 1.055, cx: 960, cy: 600}}>
      <TentInterior f={f} />
      {/* шкура на стене с надписью углём */}
      <path d="M 1180 200 C 1300 180 1600 190 1700 220 L 1680 470 C 1550 450 1300 450 1200 470 Z" fill="#d9b98a" stroke={INK} strokeWidth={6} />
      <Ink f={f} at={4} x={1440} y={300} text="invention #1" size={60} color="#2a1408" rot={-3} />
      <Ink f={f} at={ev.clothing} x={1440} y={390} text="CLOTHES" size={80} color="#b8452f" rot={-3} />
      <Who f={f} id="sw1" x={560} y={1060} s={0.56} look={CAST.mother} act="sit" hold={<g transform="rotate(-30) scale(0.18)"><Needle /></g>} />
      <HepuFull f={f} x={1100} ground={1060} s={0.42} outfit="egypt" act={slide > 0.6 ? 'shrug' : 'shiver'} seed={17} />
      {f < len - 4 && <g transform={`translate(${1100 + slide * 40} ${1060 - 448 * 0.42 - 480 * 0.42 + slide * 520}) rotate(${slide * 40}) scale(0.42)`}><Pelt /></g>}
      <Cue f={f} at={ev.notjust + 12} name="swish" vol={0.2} />
    </ToonFrame>
  );
};

// макро: игла с ушком, нить из жилы (на шкуре, без бумажных плашек)
export const NeedleMacro: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const ex = 960 - 236 * 1.6, ey = 560;
  return (
    <ToonFrame f={f} bg="#a8763f" vig="#3a2010" cam={{z: 1.02 + 0.12 * ease01(f, ev.eye - 10, ev.eye + 20), cx: ex + 200, cy: ey}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#b8864e" />
      {Array.from({length: 50}, (_, i) => <path key={i} d={`M ${random(`nmx${i}`) * 2100 - 90} ${random(`nmy${i}`) * 1200} q 12 24 2 48`} fill="none" stroke="#9a6a38" strokeWidth={8} strokeLinecap="round" />)}
      <path d="M -100 860 C 400 830 1400 880 2100 840" fill="none" stroke="#f1e4c8" strokeWidth={10} strokeDasharray="30 20" />
      <Cue f={f} at={ev.needles} name="bone" vol={0.2} />
      {f >= ev.needles && <g transform={`translate(960 ${ey}) rotate(${-6 + 3 * Math.sin(f / 30)}) scale(${1.6 * pop(f, ev.needles, 30, 11)})`}><Needle /></g>}
      <Ink f={f} at={ev.needles + 8} x={1240} y={760} text="bone needle" size={70} color="#fff4dc" halo="#5a3a1a" />
      <Draw f={f} at={ev.eye} dur={28} d={`M ${ex - 300} ${ey + 260} C ${ex - 200} ${ey + 80} ${ex - 80} ${ey + 60} ${ex} ${ey} C ${ex + 60} ${ey - 40} ${ex + 40} ${ey - 160} ${ex + 160} ${ey - 220}`} color="#e8d2a0" width={9} outline />
      <Ink f={f} at={ev.eye + 6} x={ex - 160} y={ey - 260} text="a real eye!" size={70} color="#ffe36b" halo="#5a3a1a" />
      <Ink f={f} at={ev.sinew} x={600} y={960} text="thread = animal sinew" size={60} color="#fff4dc" halo="#5a3a1a" />
    </ToonFrame>
  );
};

// одевание: мать и дочь бросают Хепу вещи, на «слоях» — пуф, и он в парке
const ItemIcon: React.FC<{k: string}> = ({k}) => {
  switch (k) {
    case 'parka': return <g strokeLinejoin="round"><path d="M -70 -60 L -30 -80 L 30 -80 L 70 -60 L 90 40 L 50 40 L 46 70 L -46 70 L -50 40 L -90 40 Z" fill="#8a6238" stroke={INK} strokeWidth={6} /><path d="M -30 -80 C -20 -120 20 -120 30 -80" fill="#f1e4c8" stroke={INK} strokeWidth={5} /></g>;
    case 'trousers': return <g strokeLinejoin="round"><path d="M -50 -60 L 50 -60 L 56 70 L 12 70 L 0 -10 L -12 70 L -56 70 Z" fill="#654324" stroke={INK} strokeWidth={6} /></g>;
    case 'mittens': return <g strokeLinejoin="round">{[-30, 30].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M -22 40 L -24 -20 C -24 -50 24 -50 24 -20 L 22 40 Z" fill="#8a6238" stroke={INK} strokeWidth={5} /><path d="M -24 0 C -44 -4 -46 -30 -30 -34" fill="#8a6238" stroke={INK} strokeWidth={5} /></g>)}</g>;
    default: return <g strokeLinejoin="round">{[-34, 34].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M -20 -60 L 20 -60 L 22 20 C 50 22 60 40 56 54 L -24 54 Z" fill="#4a3020" stroke={INK} strokeWidth={5} /><path d="M -22 -60 L 22 -60" stroke="#f1e4c8" strokeWidth={12} /></g>)}</g>;
  }
};
export const DressUp: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const dressed = f >= ev.layers;
  const items: [string, number][] = [['parka', ev.parkas], ['trousers', ev.trousers], ['mittens', ev.mittens], ['boots', ev.boots]];
  return (
    <ToonFrame f={f} bg="#8f7fc0" vig="#2a1f40" cam={{z: 1.03, cx: 960, cy: 580}}>
      <Tundra f={f} kind="dawn" len={len} tents={2} />
      {/* вещи лежат стопкой на шкуре у ног матери; она берёт верхнюю, замахивается, бросает — вещь вылетает из её руки */}
      <path d="M 470 1012 C 520 990 640 990 690 1012 C 660 1030 500 1032 470 1012 Z" fill="#a8763f" stroke={INK} strokeWidth={6} />
      {items.map(([k, a], i) => (f < a - 16 ? <g key={`pile${k}`} transform={`translate(${580 + (i % 2) * 14} ${990 - (3 - i) * 26}) scale(0.5)`}><ItemIcon k={k} /></g> : null))}
      {(() => {
        const win = items.find(([, a]) => f >= a - 16 && f < a - 4);
        const cur = items.map(([, a]) => a).filter((a) => f >= a - 16 && f < a + 10).pop();
        const acts: [number, Act, number?][] = [[0, 'idle']];
        items.forEach(([, a], i) => { acts.push([a - 16, 'throw']); const nx = items[i + 1]?.[1]; if (nx === undefined || a + 10 < nx - 24) acts.push([a + 10, 'idle']); });
        acts.push([ev.layers + 4, 'clap']);
        // по порядку кадров; «отдых» между бросками, если следующий бросок раньше, — убираем (иначе поза скачет)
        // броски подряд без «отдыха» между ними, если следующий начинается сразу (иначе поза скачет)

        return <Who f={f} id="du1" x={420} y={1010} s={0.5} look={CAST.mother} acts={acts} t={cur !== undefined ? cl(f, cur - 16, cur + 4, 0, 1) : 1}
          hold={win ? <g transform="scale(0.9)"><ItemIcon k={win[0]} /></g> : undefined} holdName={win ? win[0] : undefined} />;
      })()}
      <Who f={f} id="du2" x={250} y={1020} s={0.34} look={CAST.girl} act="clap" />
      <HepuFull f={f} x={1340} ground={1010} s={0.46} outfit={dressed ? 'fur' : 'egypt'} act={dressed ? 'cheer' : 'shiver'} seed={19} mood={dressed ? 'happy' : undefined} />
      {items.map(([k, a], i) => {
        const rel = a - 4, land = a + 10;
        const snd = ['swish', 'rustle', 'pop_b', 'crunch'][i];
        const cue = <Cue key={`c${k}`} f={f} at={land} name={snd} vol={0.14} />;
        if (f < rel || f >= land || f > ev.layers + 2) return cue;
        const h = personHand('du1', CAST.mother, 'throw', rel, 0.6, 1);
        const from: [number, number] = [420 + h[0] * 0.5, 1010 + h[1] * 0.5], to: [number, number] = [1330, 700 + i * 30];
        const k2 = cl(f, rel, land, 0, 1), [x, y] = flightPos(k2, from, to, 160);
        return <g key={k}>{cue}<g transform={`translate(${x} ${y}) rotate(${k2 * 200}) scale(0.45)`} data-qa-prop={k}><ItemIcon k={k} /></g></g>;
      })}
      <Cue f={f} at={ev.layers} name="pop_c" vol={0.22} />
      {f >= ev.layers && f < ev.layers + 16 && Array.from({length: 9}, (_, i) => {
        const k = (f - ev.layers) / 16, a = (i / 9) * Math.PI * 2;
        return <circle key={i} cx={1340 + Math.cos(a) * (120 + 260 * k)} cy={700 + Math.sin(a) * (100 + 200 * k)} r={80 * (1 - k * 0.6)} fill="#fff8ea" stroke={INK} strokeWidth={6} opacity={1 - k} />;
      })}
      <Frost f={f} at={ev.layers + 6} x={1300} y={200} text="LAYERS!" size={120} />
    </ToonFrame>
  );
};

// стадо северных оленей у тайги; камера наезжает на шерсть — лупа с полым волосом
export const HairZoom: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const zk = ease01(f, ev.hollow - 20, ev.hollow);
  const lens = pop(f, ev.hollow - 2, 30, 11);
  // лупа — в экранных координатах (слой over), не уезжает с камерой
  const lensUi = lens > 0 ? (
    <g transform={`translate(1300 520) scale(${lens})`}>
      <Cue f={f} at={ev.hollow - 2} name="twinkle" vol={0.14} />
      <path d="M 220 220 L 380 380" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d="M 220 220 L 380 380" stroke="#8a5a2c" strokeWidth={30} strokeLinecap="round" />
      <circle r={320} fill="#f4fbff" stroke={INK} strokeWidth={14} />
      <g transform="rotate(-20)">
        <path d="M -250 -70 L 250 -70 L 250 70 L -250 70 Z" fill="#c9a26c" stroke={INK} strokeWidth={SW} />
        <path d="M -240 -34 L 240 -34 L 240 34 L -240 34 Z" fill="#fff8ea" stroke={INK} strokeWidth={5} />
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={-190 + i * 64 + ((f / 2 + i * 9) % 20) - 10} cy={Math.sin(f / 8 + i) * 10} r={13} fill="#bfe6ff" stroke={INK} strokeWidth={3} />)}
      </g>
      <text x={0} y={240} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={52} fill="#24414a">hollow = trapped air</text>
    </g>
  ) : null;
  const warmUi = <Ink f={f} at={ev.warmest} x={960} y={110} text="one of the warmest materials on Earth" size={60} color="#24414a" halo="#e6eff5" />;
  return (
    <ToonFrame f={f} bg="#5f8fb8" vig="#1b3550" cam={{z: 1.02 + 0.9 * zk, cx: 960 + (760 + DEER_SPEED * (ev.hollow - 24) - 960) * zk, cy: 560 + (900 - 560) * zk}} over={<g>{lensUi}{warmUi}</g>}>
      <Tundra f={f} kind="taiga" len={len} />
      {/* стадо идёт вправо в два ряда по глубине (дальние меньше), с шагом без скольжения; к наезду останавливается */}
      {[[120, 905, 0.62, 0], [560, 915, 0.64, 1], [980, 900, 0.6, 2], [330, 1035, 0.92, 3], [860, 1045, 0.96, 4], [1220, 1040, 0.55, 5]].map(([x, y, s, i]) => {
        const stopF = ev.hollow - 24, moving = f < stopF;
        return <g key={i} transform={`translate(${x + DEER_SPEED * s * Math.min(f, stopF)} ${y}) scale(${s})`}><Reindeer f={f + i * 7} id={`hz${i}`} walk={moving} calf={i === 5} /></g>;
      })}
    </ToonFrame>
  );
};

export const Lice: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#8a6238" vig="#2a1408" cam={{z: 1.045, cx: 960, cy: 560}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#8a6238" />
      {Array.from({length: 60}, (_, i) => <path key={i} d={`M ${random(`lfx${i}`) * 2100 - 90} ${random(`lfy${i}`) * 1200} q 12 24 2 48`} fill="none" stroke="#654324" strokeWidth={9} strokeLinecap="round" />)}
      <path d="M -100 760 C 400 720 1400 800 2100 740" fill="none" stroke="#f1e4c8" strokeWidth={10} strokeDasharray="34 26" />
      <JawBadge f={f} at={ev.jaw} n={1} x={1480} y={150} until={ev.lice + 40} />
      {f >= ev.lice && <g transform={`translate(${1000 + Math.sin(f / 14) * 30} ${540 + Math.cos(f / 11) * 14}) rotate(${Math.sin(f / 9) * 6}) scale(${1.5 * pop(f, ev.lice, 30, 9)})`}><Louse f={f} /></g>}
      <Cue f={f} at={ev.lice} name="boing" vol={0.16} />
      <Ink f={f} at={ev.lice + 6} x={420} y={260} text="body louse" size={80} color="#fff4dc" halo="#3a2414" />
      <Ink f={f} at={ev.only} x={430} y={370} text="lives ONLY in clothes" size={60} color="#ffe36b" halo="#3a2414" until={ev.older - 4} />
      {pop(f, ev.dna) > 0 && <g transform={`translate(1500 470) scale(${1.4 * pop(f, ev.dna)})`}><Icon name="dna" /></g>}
      <Cue f={f} at={ev.dna} name="twinkle" vol={0.12} />
      {f >= ev.eighty - 20 && <Counter f={f} a={ev.eighty - 20} b={ev.eighty + 4} from={0} to={80000} x={1400} y={780} fmt={(v) => (v >= 79999 ? '80,000+' : `${Math.round(v / 1000)},000`)} size={120} tick={12} />}
      <Ink f={f} at={ev.eighty + 6} x={1400} y={870} text="years ago" size={64} color="#fff4dc" halo="#3a2414" />
      <Frost f={f} at={ev.older} x={720} y={980} text="clothes older than the big freeze" size={70} rot={-2} />
    </ToonFrame>
  );
};

// пурга, Хепу идёт против ветра; варежка рвётся, пальцы мёрзнут
export const MittenTear: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const close = f >= ev.torn - 4;
  if (!close) return (
    <ToonFrame f={f} bg="#b9c4d2" vig="#3a4a5a" cam={{z: 1.04, cx: 960, cy: 560}}>
      <Tundra f={f} kind="blizzard" len={len} />
      <Cue f={f} at={2} name="gust" vol={0.14} />
      <HepuFull f={f} x={500 + HEPU_WALK_SPEED * 0.44 * f} ground={1010} s={0.44} act="shiver" walk={1} puff seed={21} />
      <Frost f={f} at={ev.life} x={1250} y={300} text="LIFE OR DEATH" size={120} />
    </ToonFrame>
  );
  const g = f - ev.torn + 4, torn = pop(g, 4, 30, 8), blue = ease01(g, 10, 50);
  return (
    <ToonFrame f={g} bg="#0d1530" vig="#05070f" cam={{z: 1.08, cx: 960, cy: 560}}>
      <NightBg f={g} len={90} wind={1} moon={false} />
      <g transform={`translate(960 640) rotate(${-8 + Math.sin(g / 10) * 3}) scale(1.6)`} strokeLinejoin="round">
        <path d="M -110 200 L -120 -40 C -130 -170 110 -190 110 -40 L 120 200 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} />
        <path d="M -116 -10 C -190 -30 -220 -140 -150 -160 C -110 -170 -100 -100 -110 -60 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} />
        <path d="M -120 150 L 120 150 L 124 220 L -124 220 Z" fill="#f1e4c8" stroke={INK} strokeWidth={SW} />
        {torn > 0 && <g transform={`translate(10 -70) scale(${torn})`}>
          <path d="M -60 -10 L -36 -46 L 0 -24 L 22 -56 L 54 -10 L 36 34 L 0 24 L -34 44 Z" fill={`rgb(${200 - blue * 90},${150 - blue * 40},${120 + blue * 80})`} stroke={INK} strokeWidth={6} />
          <path d="M -20 -10 q 10 -14 20 0 M 10 6 q 10 -14 20 0" fill="none" stroke={INK} strokeWidth={4} />
        </g>}
      </g>
      <Cue f={g} at={4} name="rustle" vol={0.2} />
      <Ink f={g} at={14} x={960} y={960} text="a torn mitten = lost fingers" size={70} color="#e9f6fb" halo="#13284a" />
    </ToonFrame>
  );
};

/* ================= часть 4: жильё и огонь ================= */

export const NoWood: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const walk = f < ev.mammoths - 10;
  const x = 200 + HEPU_WALK_SPEED * 0.42 * Math.min(f, ev.mammoths - 10);
  const act: HepuAct = f >= ev.mammoths + 8 ? 'cheer' : walk ? 'idle' : 'shrug';
  return (
    <ToonFrame f={f} bg="#86b6d8" vig="#1b2a20" cam={{z: 1.03, cx: 960, cy: 560}}>
      <Tundra f={f} kind="steppe" len={len} />
      <Ink f={f} at={ev.shelter} x={1300} y={180} text="problem #2: shelter" size={84} color="#2a1408" halo="#f6ecd0" />
      <g transform="translate(1500 900) scale(0.5)">{[-30, -12, 6, 22].map((a, i) => <path key={i} d={`M 0 0 q ${a * 0.4} -40 ${a} -${60 + (i % 2) * 24}`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
      <Ink f={f} at={ev.wood} x={1500} y={760} text="almost no wood" size={56} color="#2a1408" halo="#f6ecd0" />
      {pop(f, ev.mammoths - 8) > 0 && <g transform={`translate(${x + 300} 1000) scale(${0.9 * pop(f, ev.mammoths - 8)})`}><Skull s={1.1} /></g>}
      <Cue f={f} at={ev.mammoths - 8} name="bone" vol={0.22} />
      <HepuFull f={f} x={x} ground={1010} s={0.42} act={act} walk={walk ? 1 : 0} look={walk ? 1 : 0.6} seed={23} mood={f >= ev.mammoths + 8 ? 'happy' : undefined} />
      <Frost f={f} at={ev.mammoths + 6} x={760} y={380} text="...mammoth bones!" size={96} />
    </ToonFrame>
  );
};

// Костёнки: люди носят черепа и бивни, кольцо растёт; счёт вырезан на кости
export const Kostenki: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const N = 24;
  const build = (i: number) => ev.circle + (ev.sixty - ev.circle + 20) * (i / N);
  const n64 = Math.round(64 * ease01(f, ev.bones, ev.sixty + 6));
  return (
    <ToonFrame f={f} bg="#4a3f6e" vig="#1a1428" cam={{z: 1.045, cx: 960, cy: 620}}>
      <Tundra f={f} kind="valley" len={len} />
      <ellipse cx={960} cy={840} rx={600} ry={170} fill="#cfc4d8" stroke={INK} strokeWidth={6} />
      {Array.from({length: N}, (_, i) => {
        const a = (i / N) * Math.PI * 2 - Math.PI / 2;
        const x = 960 + Math.cos(a) * 560, y = 840 + Math.sin(a) * 150;
        const p = pop(f, build(i), 30, 10);
        return <g key={i}>{i % 6 === 0 && <Cue f={f} at={build(i)} name="bone" vol={0.08} />}{p > 0 && <g transform={`translate(${x} ${y - (1 - p) * 160}) scale(${0.32 * (0.85 + 0.3 * (y - 690) / 300)})`}><Skull /></g>}</g>;
      })}
      {/* носильщики подходят к кольцу с черепами и бивнями */}
      <Who f={f} id="ko1" x={walkX(-120, f, 0.42, 1, 0, 150)} y={1030} s={0.42} look={CAST.hunter} acts={[[0, 'walk'], [150, 'carry']]} hold={<g transform="translate(40 -20) scale(0.45)"><Skull /></g>} />
      <Who f={f} id="ko2" x={walkX(2080, f, 0.4, -1, 40, 210)} y={1040} s={0.4} look={CAST.healer} acts={[[0, 'idle'], [40, 'walk'], [210, 'carry']]} facing={-1} hold={<g transform="translate(40 -20) rotate(30)"><path d="M -110 20 C -50 50 60 40 110 -30" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -110 20 C -50 50 60 40 110 -30" fill="none" stroke="#f7f1e0" strokeWidth={22} strokeLinecap="round" /></g>} />
      <Ink f={f} at={ev.kost} x={480} y={160} text="Kostenki, Russia" size={72} color="#fff4dc" halo="#2a1f40" until={ev.jaw - 4} />
      <Ink f={f} at={ev.years} x={480} y={250} text="~25,000 years ago" size={56} color="#ffd9a0" halo="#2a1f40" until={ev.jaw - 4} />
      {/* большой бивень со счётом */}
      {f >= ev.bones && <Safe x0={1230} x1={1760} y0={250} y1={460}><g transform="translate(1500 320)">
        <path d="M -220 60 C -100 110 120 90 220 -60" fill="none" stroke={INK} strokeWidth={80} strokeLinecap="round" />
        <path d="M -220 60 C -100 110 120 90 220 -60" fill="none" stroke="#f7f1e0" strokeWidth={60} strokeLinecap="round" />
        <text x={0} y={70} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={84} fill="#5a4630" transform="rotate(-14)">{n64} MAMMOTHS</text>
      </g></Safe>}
      <JawBadge f={f} at={ev.jaw} n={2} x={960} y={520} />
      <Frost f={f} at={ev.one} x={960} y={1010} text="one building · 64 mammoths" size={78} />
    </ToonFrame>
  );
};

// новая хижина из костей (купол из челюстей и бивней)
const BoneDome: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M -280 0 C -280 -280 280 -280 280 0 Z" fill="#8a7458" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 4}, (_, row) => Array.from({length: 9 - row * 2}, (_, i) => {
      const n = 9 - row * 2, w = 520 - row * 120;
      const x = -w / 2 + (w / (n - 1)) * i, y = -26 - row * 52;
      return <path key={`${row}${i}`} d={`M ${x - 26} ${y + 12} C ${x - 20} ${y - 20} ${x + 20} ${y - 20} ${x + 26} ${y + 12} L ${x + 12} ${y + 4} L ${x} ${y - 4} L ${x - 12} ${y + 4} Z`} fill="#efe2c2" stroke={INK} strokeWidth={5} />;
    }))}
    {[-1, 1].map((sd) => <g key={sd}><path d={`M ${sd * 110} 0 C ${sd * 120} -150 ${sd * 30} -190 ${sd * -10} -186`} fill="none" stroke={INK} strokeWidth={30} /><path d={`M ${sd * 110} 0 C ${sd * 120} -150 ${sd * 30} -190 ${sd * -10} -186`} fill="none" stroke="#f7f1e0" strokeWidth={18} /></g>)}
    <path d="M -60 0 C -60 -100 60 -100 60 0 Z" fill="#2a1408" stroke={INK} strokeWidth={6} />
  </g>
);
export const Ukraine: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const hide = ease01(f, ev.hides, ev.hides + 24);
  const cut = ease01(f, ev.pits - 4, ev.pits + 16);
  return (
    <ToonFrame f={f} bg="#7a9cc0" vig="#1b3550" cam={{z: 1.04, cx: 900, cy: 620}}>
      <Tundra f={f} kind="cliffs" len={len} />
      <g transform="translate(700 900)">
        <BoneDome />
        {hide > 0 && <path d="M -290 0 C -290 -300 290 -300 290 0 Z" fill="#a8763f" stroke={INK} strokeWidth={SW} opacity={hide} transform={`translate(0 ${-(1 - hide) * 140}) scale(${0.9 + 0.1 * hide})`} />}
        {hide > 0.9 && <><path d="M -60 0 C -60 -100 60 -100 60 0 Z" fill="#2a1408" stroke={INK} strokeWidth={6} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-220 + i * 74} -60 q 20 30 0 50`} fill="none" stroke="#7a5228" strokeWidth={8} strokeLinecap="round" />)}</>}
      </g>
      <Cue f={f} at={ev.hides} name="swish" vol={0.18} />
      <Who f={f} id="uk1" x={330} y={1010} s={0.44} look={CAST.red} act={f < ev.hides + 20 ? 'carry' : 'idle'} />
      <Who f={f} id="uk2" x={1080} y={1010} s={0.44} look={CAST.hooded} act={f < ev.hides + 20 ? 'carry' : 'point'} facing={-1} />
      <Ink f={f} at={ev.ukraine} x={480} y={170} text="Ukraine" size={80} color="#2a1408" halo="#fbe8c8" />
      <Ink f={f} at={ev.round} x={560} y={260} text="round huts of mammoth bone" size={56} color="#2a1408" halo="#fbe8c8" />
      {/* разрез земли: яма с мясом */}
      {cut > 0 && <g transform="translate(1420 860) scale(0.85)" opacity={cut}>
        <path d="M -300 -20 L 300 -20 L 300 260 L -300 260 Z" fill="#7a6248" stroke={INK} strokeWidth={6} />
        <path d="M -170 -20 C -170 160 170 160 170 -20 Z" fill="#cfe6f2" stroke={INK} strokeWidth={6} />
        {[-80, 0, 80].map((x, i) => <path key={i} d={`M ${x - 40} 70 C ${x - 30} 30 ${x + 30} 30 ${x + 40} 70 Z`} fill="#b8452f" stroke={INK} strokeWidth={5} />)}
        {Array.from({length: 6}, (_, i) => <path key={`c${i}`} transform={`translate(${-120 + i * 48} ${10 + (i % 2) * 30})`} d="M -8 0 L 8 0 M 0 -8 L 0 8" stroke="#ffffff" strokeWidth={3} />)}
      </g>}
      <Cue f={f} at={ev.pits} name="crunch" vol={0.18} />
      <Frost f={f} at={ev.freezer} x={1420} y={640} text="natural freezer" size={80} />
    </ToonFrame>
  );
};

export const FireStart: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  // удары: кремень (левая рука) разгоняется и бьёт по пириту (правая рука); искры — только из точки удара
  const strikes = [ev.strike, ev.strike + 14, ev.strike + 28, ev.sparks].filter((s, i, a) => i === 0 || s - a[i - 1] >= 12);
  const lastHit = strikes.filter((s) => f >= s).pop();
  const swing = strikes.reduce((acc, s) => Math.max(acc, f >= s - 9 && f <= s ? Math.pow((f - s + 9) / 9, 2) : f > s && f < s + 7 ? 1 - (f - s) / 7 : 0), 0);
  const REST = [690, 430], HIT = [1010, 560];
  const fx = REST[0] + (HIT[0] - REST[0]) * swing, fy = REST[1] + (HIT[1] - REST[1]) * swing;
  const flame = ease01(f, ev.grass + 6, ev.grass + 30);
  return (
    <ToonFrame f={f} bg="#2a1a14" vig="#0a0504" cam={{z: 1.065, cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2a1a14" />
      <ellipse cx={960} cy={980} rx={900} ry={160} fill="#3a2a20" />
      <Ink f={f} at={2} x={960} y={150} text="then came fire" size={90} color="#ffe36b" />
      <g transform="translate(960 900)">
        {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${-160 + i * 19} 30 q ${(i % 2 ? 1 : -1) * 30} -40 ${(i % 3 - 1) * 40} -90`} fill="none" stroke="#c9a14a" strokeWidth={9} strokeLinecap="round" />)}
        {flame > 0 && <g transform={`scale(${flame * 0.9})`}>
          <path d={`M 0 ${-260 + Math.sin(f / 3) * 10} C 80 -170 120 -90 90 -20 C 60 20 -60 20 -90 -20 C -120 -90 -70 -150 -40 -190 C -20 -140 -10 -140 0 ${-260 + Math.sin(f / 3) * 10} Z`} fill="#f08a3a" stroke={INK} strokeWidth={7} />
          <path d={`M 10 ${-170 + Math.sin(f / 2.5) * 8} C 60 -110 70 -50 40 -14 L -40 -14 C -64 -60 -30 -110 10 ${-170 + Math.sin(f / 2.5) * 8} Z`} fill="#ffd24a" />
        </g>}
      </g>
      <Cue f={f} at={ev.grass + 6} name="crackle" vol={0.16} />
      {/* руки в варежках держат кремень и пирит */}
      <g transform={`translate(${fx} ${fy}) rotate(${-24 + swing * 30})`}>
        <path d="M -90 -40 L 60 -70 L 110 0 L 40 60 L -80 40 Z" fill="#8e9aa3" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <circle cx={-80} cy={20} r={60} fill="#c98858" stroke={INK} strokeWidth={SW} />
        <path d="M -150 60 L -260 220" stroke={INK} strokeWidth={90} strokeLinecap="round" /><path d="M -150 60 L -260 220" stroke="#8a5a3a" strokeWidth={70} strokeLinecap="round" />
      </g>
      <g transform="translate(1180 580)">
        <path d="M -100 -50 C -60 -100 80 -100 110 -40 C 130 20 80 70 0 70 C -80 70 -130 10 -100 -50 Z" fill="#c9a23a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {[[-40, -30], [20, -50], [50, 10], [-20, 20]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 24 -6 l -6 24 Z`} fill="#f2d36a" stroke={INK} strokeWidth={3} />)}
        <circle cx={100} cy={40} r={60} fill="#b8805a" stroke={INK} strokeWidth={SW} />
        <path d="M 150 80 L 270 230" stroke={INK} strokeWidth={90} strokeLinecap="round" /><path d="M 150 80 L 270 230" stroke="#6e4c2e" strokeWidth={70} strokeLinecap="round" />
      </g>
      {strikes.map((s, i) => <Cue key={i} f={f} at={s} name={i % 2 ? 'stone' : 'spark'} vol={0.22} />)}
      {/* искры вылетают из точки удара и падают в сухую траву */}
      {lastHit !== undefined && f - lastHit < 20 && Array.from({length: 14}, (_, i) => {
        const k = (f - lastHit) / 20, vx = -2 + random(`spx${i}${lastHit}`) * 6, vy = -4 + random(`spy${i}${lastHit}`) * 5;
        const x = HIT[0] + 70 + vx * 30 * k * 2, y = HIT[1] + 10 + vy * 30 * k + 380 * k * k;
        return <g key={i}><circle cx={x} cy={y} r={6 * (1 - k) + 2} fill="#ffe36b" stroke="#f08a3a" strokeWidth={2} /><path d={`M ${x} ${y} l ${-vx * 4} ${-vy * 4 - 6}`} stroke="#ffd24a" strokeWidth={3} opacity={0.7 * (1 - k)} /></g>;
      })}
      {lastHit !== undefined && f - lastHit < 4 && <circle cx={HIT[0] + 70} cy={HIT[1] + 10} r={40 - (f - lastHit) * 8} fill="#fff6d6" opacity={0.8} />}
      <Ink f={f} at={ev.flint} x={600} y={330} text="flint" size={64} color="#e8e0d6" />
      <Ink f={f} at={ev.pyrite} x={1360} y={380} text="pyrite" size={64} color="#f2d36a" />
    </ToonFrame>
  );
};

export const BoneFire: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const flare = 1 + 0.25 * ease01(f, ev.bones + 2, ev.bones + 14) - 0.1 * ease01(f, ev.bones + 30, ev.bones + 60);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.06, cx: 960, cy: 640}}>
      <NightBg f={f} len={len} glow={1} />
      <g transform="translate(960 960) scale(1.0)"><Campfire f={f} bones size={flare} /></g>
      <Cue f={f} at={ev.bones + 4} name="crackle" vol={0.18} />
      <Ink f={f} at={ev.what} x={960} y={180} text="no trees... what do you burn?" size={80} color="#fff4dc" />
      <Who f={f} id="bf1" x={420} y={1040} s={0.42} look={CAST.granny} act="sit" />
      {(() => {
        const t0 = ev.bones - 32, rel = t0 + 14, land = ev.bones + 2;
        const acts: [number, Act, number?][] = [[0, 'idle'], [t0, 'throw'], [land + 4, 'point']];
        const h = personHand('bf2', CAST.boy, 'throw', rel, 0.6, 1);
        const from: [number, number] = [600 + h[0] * 0.3, 1040 + h[1] * 0.3], k2 = cl(f, rel, land, 0, 1), [x, y] = flightPos(k2, from, [940, 930], 200);
        return <>
          <Who f={f} id="bf2" x={600} y={1040} s={0.3} look={CAST.boy} acts={acts} t={cl(f, t0, t0 + 24, 0, 1)} hold={f < rel ? <BoneProp len={200} rot={-30} /> : undefined} holdName="bone" />
          {f >= rel && f < land && <g transform={`translate(${x} ${y}) rotate(${k2 * 540}) scale(0.3)`} data-qa-prop="bone"><BoneProp len={200} /></g>}
          <Cue f={f} at={rel} name="swish" vol={0.14} />
        </>;
      })()}
      <HepuFull f={f} x={1460} ground={1040} s={0.42} act={f < ev.jaw3 ? 'eat' : 'laugh'} seed={25} flip
        hold={f < ev.jaw3 ? <g transform="translate(0 -40) rotate(-60)"><BoneProp len={260} /><ellipse cx={-40} cy={0} rx={70} ry={44} fill="#b8452f" stroke={INK} strokeWidth={8} /></g> : undefined} holdName="leg" />
      <Ink f={f} at={ev.fat} x={960} y={320} text="bones → fat → fire" size={76} color="#ffe36b" />
      <JawBadge f={f} at={ev.jaw3} n={3} x={960} y={460} until={ev.skeletons + 70} />
      <Frost f={f} at={ev.skeletons} x={960} y={600} text="heated by dinner" size={96} sound={false} />
    </ToonFrame>
  );
};

// ночь в хижине: крупно светильник, потом отъезд — семья спит, Хепу у огонька
export const LampNight: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, ev.lamps + 20, ev.nights + 10);
  return (
    <ToonFrame f={f} bg="#1a100a" vig="#000" cam={{z: 2.0 - 0.95 * k, cx: 1430 - 470 * k, cy: 700 - 80 * k}}>
      <HutInterior f={f} light="night" hearthX={1000} />
      <Who f={f} id="ln1" x={300} y={1000} s={0.42} look={CAST.mother} act="sit" mood="neutral" eyes={0} />
      <Who f={f} id="ln2" x={480} y={1010} s={0.3} look={CAST.girl} act="sit" />
      <HepuFull f={f} x={1260} ground={1080} s={0.36} act="warmHands" seed={27} flip mood="happy" />
      <Cue f={f} at={ev.lamps} name="crackle" vol={0.1} />
      <Ink f={f} at={ev.lamps + 6} x={1430} y={600} text="stone lamp" size={50} color="#ffe36b" />
      <Ink f={f} at={ev.fat} x={1430} y={650} text="burns animal fat" size={36} color="#ffd9a0" />
    </ToonFrame>
  );
};

export {Skull, BoneProp, Spear, seg, Bison, Hearth, mp2, Trail, MapText};
