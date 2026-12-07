// Ролик 2 «Surviving the Ice Age» — сцены частей 5–9 (еда, Америка, один день, культура, финал).
import React from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Hepu} from '../HepuTest';

import {ToonFrame, Caveman, LOOKS, CaveLook} from '../MammothProbe';
import {Animal} from '../animals';
import {Label, Arrow, HandText, IconPop, PaperBg, JawBadge, pop, ease01, Draw, Icon, Cue, Counter} from '../kit';
import {Ev, mix} from '../en01/shots1'; import {Tundra, Tent, Reindeer, HideMapShot} from './places';
import {NightBg, Campfire, Wolf, Bison, Needle, Flute, Foot, MeatRack, Shell, Figurine, Fish, Bird, Brain, IceHole, HideFrame} from './bits';
import {mp} from '../MammothProbe';

const HepuAt: React.FC<{f: number; x: number; y: number; s: number; shockAt?: number; outfit?: 'egypt' | 'fur'; shiver?: number; mood?: 'bored' | 'happy'; flip?: boolean}> = ({f, x, y, s, shockAt = 99999, outfit = 'fur', shiver = 0, mood, flip}) => {
  const {fps} = useVideoConfig();
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Hepu f={f} fps={fps} shockAt={shockAt} outfit={outfit} shiver={shiver} mood={mood} /></g>;
};
const KID: CaveLook = {skin: '#d9a070', skinSh: '#b07a4c', fur: '#a07a4a', furSh: '#7a5a32', hair: '#2a1a12', beard: 'none', spikes: 5};
const Kid: React.FC<{f: number; id: string; x: number; y: number; s?: number; point?: number; mouth?: number; flip?: boolean}> = ({f, id, x, y, s = 0.36, point = 0, mouth = 0.1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Caveman id={id} f={f} look={KID} point={point} mouth={mouth} spear={false} /></g>
);
const Note: React.FC<{f: number; x: number; y: number; ph: number}> = ({f, x, y, ph}) => {
  const k = ((f + ph) % 60) / 60;
  return <text x={x + Math.sin(k * 6 + ph) * 30} y={y - k * 220} fontSize={70} fontWeight={700} fill="#ffe36b" stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={1 - k}>♪</text>;
};

/* ================= часть 5: еда ================= */

export const FoodShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const energy = 1 - 0.75 * ease01(f, ev.energy, ev.energy + 60) + 0.6 * ease01(f, ev.meat, ev.meat + 30);
  const row: [string, number, React.ReactNode][] = [
    ['REINDEER', ev.reindeer, <g transform="scale(0.62)"><Reindeer f={f} id="fd1" /></g>],
    ['HORSES', ev.horses, <g transform="scale(0.5)"><Animal kind="horse" id="fd2" f={f} /></g>],
    ['BISON', ev.bison, <g transform="scale(0.6)"><Bison f={f} id="fd3" /></g>],
    ['MAMMOTHS', ev.mammoths, <g transform="translate(0 -60) scale(0.9)"><path d="M -120 40 C -60 60 60 40 110 -60" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -120 40 C -60 60 60 40 110 -60" fill="none" stroke="#f7f1e0" strokeWidth={20} strokeLinecap="round" /></g>],
  ];
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.03, cx: 960, cy: 540}}>
      <Tundra f={f} len={len} kind="taiga" />
      <HepuAt f={f} x={360} y={1180} s={0.62} shiver={energy < 0.5 ? 0.8 : 0} mood={energy > 0.7 ? 'happy' : 'bored'} />
      <g transform="translate(120 300)">
        <Cue f={f} at={ev.energy} name="card" vol={0.24} />
        {pop(f, ev.energy) > 0 && <g transform={`scale(${pop(f, ev.energy)})`}>
          <text x={0} y={-16} fontFamily={HAND_FONT} fontWeight={700} fontSize={48} fill="#fff4dc" stroke={INK} strokeWidth={7} paintOrder="stroke">ENERGY</text>
          <rect x={0} y={0} width={480} height={60} rx={14} fill="#fff8ea" stroke={INK} strokeWidth={6} />
          <rect x={8} y={8} width={464 * Math.max(0.04, Math.min(1, energy))} height={44} rx={10} fill={mix('#d9472b', '#5aa64a', energy)} />
        </g>}
      </g>
      <HandText f={f} at={ev.meat} x={1250} y={190} text="EAT FAT & MEAT" size={96} rot={-3} color="#ffe36b" />
      {row.map(([t, a, el], i) => {
        const p = pop(f, a, 30, 10);
        return (
          <g key={t}>
            <Cue f={f} at={a} name="pop_a" vol={0.22} />
            {p > 0 && <g transform={`translate(${880 + i * 290} ${860}) scale(${p})`}>{el}</g>}
            <Label f={f} at={a + 4} x={880 + i * 290} y={960} text={t} size={36} rot={i % 2 ? 2 : -2} />
          </g>
        );
      })}
    </ToonFrame>
  );
};

export const HuntShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const scared = f >= ev.dangerous ? 1 : 0;
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.06 - 0.04 * (f / len), cx: 960, cy: 600}}>
      <Tundra f={f} len={len} kind="blizzard" />
      <g transform="translate(1000 980)"><ellipse rx={300} ry={92} fill="#c9d3e6" stroke={INK} strokeWidth={9} /><ellipse cy={12} rx={250} ry={66} fill="#b3bfd6" />{[-190, -95, 0, 95, 190].map((x) => <ellipse key={x} cx={x} cy={-74} rx={34} ry={20} fill="#9aa8c4" stroke={INK} strokeWidth={6} />)}</g><HandText f={f} at={ev.rare + 6} x={1000} y={760} text="MAMMOTH TRACKS..." size={70} rot={-2} color="#fff4dc" />
      {[[330, 0.5, 0], [560, 0.46, 1], [1640, 0.5, 2]].map(([x, s, i]) => {
        const back = scared ? ease01(f, ev.dangerous, ev.dangerous + 14) * (x < 960 ? -120 : 120) : 0;
        return <g key={i} transform={`translate(${x + back} ${1040}) scale(${x > 960 ? -s : s} ${s})`}><Caveman id={`hu${i}`} f={f + i * 7} look={LOOKS[i]} point={0} mouth={scared ? 0.8 : 0.2} /></g>;
      })}
      <Cue f={f} at={ev.dangerous} name="toot" vol={0.24} />
      <Label f={f} at={ev.rare} x={480} y={200} text="RARE" size={64} rot={-3} />
      <Label f={f} at={ev.dangerous} x={1360} y={200} text="DANGEROUS!" size={64} rot={3} fill="#ffd9a0" />
    </ToonFrame>
  );
};

export const MenuShot: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const items: [string, number, React.ReactNode][] = [
    ['REINDEER', ev.reindeer, <g transform="scale(0.5) translate(-40 150)"><Reindeer f={f} id="mn1" /></g>],
    ['FISH', ev.fish, <Fish s={1.3} />],
    ['BIRDS', ev.birds, <Bird f={f} s={1.3} />],
    ['PLANTS', ev.plants, <g transform="scale(1.3)"><Icon name="bush" /></g>],
  ];
  return (
    <ToonFrame f={f} bg="#6b4a30" vig="#2a1408">
      {/* меню на шкуре */}
      <rect x={-200} y={-200} width={2400} height={1500} fill="#6b4a30" />
      <path d="M 140 300 C 400 240 1500 240 1780 300 C 1840 520 1840 760 1780 960 C 1500 1010 400 1010 140 960 C 80 760 80 520 140 300 Z" fill="#c9a26c" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <HandText f={f} at={2} x={960} y={170} text="MOST DAYS ON THE MENU" size={96} rot={-2} color="#ffe36b" />
      {items.map(([t, a, el], i) => {
        const p = pop(f, a, 30, 10);
        return (
          <g key={t}>
            <Cue f={f} at={a} name="pop_b" vol={0.22} />
            {p > 0 && <g transform={`translate(${330 + i * 420} 600) scale(${p})`}>
              <circle r={170} fill="#fff8ea" stroke={INK} strokeWidth={8} />
              {el}
            </g>}
            <Label f={f} at={a + 4} x={330 + i * 420} y={860} text={t} size={48} rot={i % 2 ? 2 : -2} />
          </g>
        );
      })}
    </ToonFrame>
  );
};

export const ThrowerShot: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const g = 900;
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg />
      <path d={`M -100 ${g} L 2100 ${g + 6}`} stroke={INK} strokeWidth={7} />
      <HandText f={f} at={ev.invented} x={960} y={150} text="THE SPEAR-THROWER" size={100} rot={-2} color="#ffe36b" />
      <g transform={`translate(260 ${g}) scale(0.62)`}><Caveman id="thr" f={f} look={LOOKS[1]} point={pop(f, ev.throw)} mouth={0.3} spear={false} /></g>
      {/* врезка: палка с крючком */}
      {pop(f, ev.stick) > 0 && <g transform={`translate(1500 330) rotate(-8) scale(${pop(f, ev.stick)})`}>
        <circle r={150} fill="#fff8ea" stroke={INK} strokeWidth={7} />
        <path d="M -110 30 L 90 -20 L 96 -60" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -110 30 L 90 -20 L 96 -60" fill="none" stroke="#8a5a2c" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        <text x={0} y={110} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#2a1408">STICK + HOOK</text>
      </g>}
      <Cue f={f} at={ev.stick} name="pop_a" vol={0.22} />
      <Draw f={f} at={ev.arm} dur={18} d={`M 360 ${g - 380} Q 700 ${g - 640} 1000 ${g - 10}`} color="#9aa3a6" width={9} dash="24 18" />
      <Label f={f} at={ev.arm + 10} x={1000} y={g + 70} text="ARM ALONE" size={44} rot={2} />
      <Draw f={f} at={ev.faster} dur={26} d={`M 360 ${g - 400} Q 1100 ${g - 820} 1780 ${g - 10}`} color="#d9472b" width={12} outline />
      <Label f={f} at={ev.faster + 6} x={1600} y={g - 360} text="FASTER" size={54} rot={-3} fill="#ffe36b" />
      <Label f={f} at={ev.farther} x={1760} y={g + 70} text="FARTHER" size={54} rot={3} fill="#ffe36b" />
    </ToonFrame>
  );
};

export const DryShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.03, cx: 960, cy: 560}}>
      <Tundra f={f} len={len} kind="cliffs" />
      {Array.from({length: 5}, (_, i) => {
        const ph = ((f * (8 + i) + i * 400) % 2600) - 400;
        return <path key={i} d={`M ${ph} ${300 + i * 90} q 120 -40 240 0`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />;
      })}
      {pop(f, ev.dried - 6) > 0 && <g transform={`translate(560 950) scale(${pop(f, ev.dried - 6)})`}><MeatRack f={f} /></g>}
      <Cue f={f} at={ev.dried - 6} name="rustle" vol={0.2} />
      <Label f={f} at={ev.dried} x={560} y={330} text="DRIED IN THE WIND" size={48} rot={-3} />
      {pop(f, ev.frozen) > 0 && <g transform={`translate(1380 930) scale(${pop(f, ev.frozen)})`}>
        <ellipse cx={0} cy={0} rx={230} ry={70} fill="#5a4a3a" stroke={INK} strokeWidth={SW} />
        <ellipse cx={0} cy={6} rx={190} ry={50} fill="#bfe0ee" stroke={INK} strokeWidth={5} />
        {[-90, 0, 90].map((x, i) => <path key={i} d={`M ${x - 40} 10 C ${x - 30} -30 ${x + 30} -30 ${x + 40} 10 Z`} fill="#b8452f" stroke={INK} strokeWidth={5} />)}
      </g>}
      <Cue f={f} at={ev.frozen} name="plop" vol={0.2} />
      <Label f={f} at={ev.frozen + 4} x={1380} y={700} text="FROZEN IN THE GROUND" size={46} rot={2} fill="#bfe6ff" />
      <HandText f={f} at={ev.waste} x={960} y={170} text="NOTHING WASTED" size={96} rot={-2} color="#ffe36b" />
    </ToonFrame>
  );
};

export const WolfShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const come = ease01(f, ev.wolves - 10, ev.wolves + 50);
  const dog = ease01(f, ev.generations, ev.dogs);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.03 + 0.04 * (f / len), cx: 960, cy: 620}}>
      <NightBg f={f} len={len} glow={1} />
      <g transform="translate(760 960) scale(0.7)"><Campfire f={f} /></g>
      <g transform="translate(220 1060) scale(0.5)"><Caveman id="wf1" f={f} look={LOOKS[0]} point={0} mouth={0.1} /></g>
      <HepuAt f={f} x={500} y={1190} s={0.42} mood={dog > 0.5 ? 'happy' : 'bored'} shockAt={ev.wolves + 20} />
      {/* объедки */}
      <g transform="translate(1260 1010) rotate(14)"><path d="M -50 0 L 50 0" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M -50 0 L 50 0" stroke="#efe2c2" strokeWidth={18} strokeLinecap="round" /></g>
      <g transform={`translate(${2200 - come * 820} 1050) scale(-0.62 0.62)`}><Wolf f={f} id="wolf" dog={dog} walk={come < 1} wag={dog > 0.5} look={f > ev.leftovers ? 1 : 0} /></g>
      <Cue f={f} at={ev.wolves} name="rustle" vol={0.2} />
      <Label f={f} at={ev.wolves + 6} x={1500} y={200} text="WOLVES" size={56} rot={3} until={ev.generations - 4} />
      <Label f={f} at={ev.leftovers} x={1500} y={320} text="EAT LEFTOVERS" size={46} rot={-2} until={ev.generations - 4} />
      {f >= ev.generations && <Counter f={f} a={ev.generations} b={ev.dogs} from={1} to={500} x={1500} y={260} fmt={(v) => `GENERATION ${Math.round(v)}`} size={70} />}
      <HandText f={f} at={ev.dogs} x={960} y={160} text="DOGS!" size={150} rot={-5} color="#ffe36b" />
      <Cue f={f} at={ev.dogs} name="boing" vol={0.2} />
      <Label f={f} at={ev.helpers} x={1460} y={420} text="HUNTING BUDDY" size={44} rot={-3} />
      <Label f={f} at={ev.guards} x={1460} y={530} text="NIGHT GUARD" size={44} rot={2} />
      <Label f={f} at={ev.warm} x={1460} y={640} text="WARM FRIEND" size={44} rot={-2} fill="#ffd9a0" />
    </ToonFrame>
  );
};

/* ================= часть 6: Америка ================= */

export const LakeShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const trail = (x0: number, y0: number, dx: number, dy: number, n: number, s: number, at: number, step: number) =>
    Array.from({length: n}, (_, i) => {
      const a = at + i * step;
      const p = pop(f, a, 30, 12);
      return <g key={`${x0}${i}`}><Cue f={f} at={a} name="snowstep" vol={0.1} />{p > 0 && <Foot x={x0 + dx * i + (i % 2 ? 18 : -18) * s} y={y0 + dy * i} rot={Math.atan2(dy, dx) * 57.3 + 90} s={s * p} />}</g>;
    });
  return (
    <ToonFrame f={f} bg="#e7cf9f" vig="#5a3a1a" cam={{z: 1.04 + 0.06 * (f / len), cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e2c592" />
      {Array.from({length: 40}, (_, i) => <path key={i} d={`M ${random(`lkx${i}`) * 2100 - 90} ${random(`lky${i}`) * 1200} l ${30 + random(`lkl${i}`) * 50} ${random(`lkd${i}`) * 30 - 15} l ${20} ${30}`} fill="none" stroke="#c9a46a" strokeWidth={5} strokeLinecap="round" />)}
      <path d="M -200 -200 L 2200 -200 L 2200 140 C 1600 220 600 120 -200 200 Z" fill="#7fb6c4" stroke={INK} strokeWidth={6} />
      {trail(200, 980, 160, -40, 11, 1.1, ev.footprints, 6)}
      {trail(300, 760, 150, -30, 12, 0.7, ev.children - 10, 5)}
      {trail(260, 560, 160, -20, 11, 0.6, ev.children, 5)}
      <Label f={f} at={ev.newmexico} x={420} y={250} text="NEW MEXICO, USA" size={52} rot={-3} />
      <Label f={f} at={ev.lake} x={1460} y={250} text="ANCIENT LAKE SHORE" size={44} rot={2} fill="#bfe6ff" />
      <Label f={f} at={ev.children + 4} x={1500} y={640} text="KIDS & TEENS!" size={56} rot={3} fill="#ffe36b" />
      {f >= ev.over - 20 && <Counter f={f} a={ev.over - 20} b={ev.over + 6} from={0} to={20000} x={960} y={420} fmt={(v) => (v >= 19999 ? '20,000+ YEARS' : `${Math.round(v / 1000)},000 YEARS`)} size={110} />}
      <JawBadge f={f} at={ev.jaw} n={4} x={1480} y={880} />
    </ToonFrame>
  );
};

export const SplashShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 560}}>
      <Tundra f={f} len={len} kind="river" warm={0.25} snow={false} /><path d="M -200 650 L -200 400 C 300 380 900 410 1500 392 C 1800 385 2000 400 2200 396 L 2200 650 Z" fill="#e9f6fb" stroke={INK} strokeWidth={7} strokeLinejoin="round" />{Array.from({length: 18}, (_, i) => <path key={`ic${i}`} d={`M ${-120 + i * 130} ${410 + (i % 3) * 8} l ${i % 2 ? 8 : -6} ${150 + (i % 4) * 30}`} stroke="#7fb3cc" strokeWidth={5} strokeLinecap="round" />)}
      <ellipse cx={960} cy={960} rx={1100} ry={200} fill="#7fb6c4" stroke={INK} strokeWidth={SW} />
      {[[560, 0], [900, 1], [1260, 2]].map(([x, i]) => {
        const j = Math.max(0, Math.sin(f / 6 + i * 2)) * 70;
        return (
          <g key={i}>
            <Kid f={f + i * 5} id={`spl${i}`} x={x} y={990 - j} s={0.36} point={j > 30 ? 1 : 0} mouth={0.6} flip={i === 1} />
            {j < 6 && Array.from({length: 6}, (_, k) => <circle key={k} cx={x - 60 + k * 24} cy={970 - (k % 3) * 24} r={10} fill="#e9f6fb" stroke={INK} strokeWidth={3} />)}
          </g>
        );
      })}
      <Cue f={f} at={6} name="plop" vol={0.18} /><Cue f={f} at={24} name="plop" vol={0.16} /><Cue f={f} at={44} name="plop" vol={0.16} />
      <HandText f={f} at={4} x={760} y={180} text="SPLASH!" size={120} rot={-5} color="#ffe36b" />
      <Label f={f} at={ev.ice} x={1440} y={300} text="ICE SHEETS: STILL HERE" size={46} rot={2} fill="#e9f6fb" />
      <Arrow f={f} at={ev.ice + 6} x1={1440} y1={350} x2={1500} y2={470} />
    </ToonFrame>
  );
};

/* ================= часть 7: один день ================= */

export const MorningShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const {fps} = useVideoConfig();
  return (
    <ToonFrame f={f} bg="#1d120c" vig="#000" cam={{z: 1.05 - 0.04 * (f / len), cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2a1c12" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-80 + i * 260} 1200 C ${-40 + i * 250} 600 ${700 + i * 40} 120 960 60`} fill="none" stroke={INK} strokeWidth={40} />)}
      {Array.from({length: 9}, (_, i) => <path key={`b${i}`} d={`M ${-80 + i * 260} 1200 C ${-40 + i * 250} 600 ${700 + i * 40} 120 960 60`} fill="none" stroke="#7a6a50" strokeWidth={24} />)}
      <defs><radialGradient id="mgG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffb860" stopOpacity="0.6" /><stop offset="1" stopColor="#ffb860" stopOpacity="0" /></radialGradient></defs>
      <ellipse cx={1500} cy={900} rx={800} ry={600} fill="url(#mgG)" />
      <path d="M -200 1300 L -200 920 C 400 900 1500 900 2200 920 L 2200 1300 Z" fill="#4a3424" stroke={INK} strokeWidth={6} />
      <g transform="translate(1520 1000) scale(0.55)"><Campfire f={f} size={0.5} /></g>
      <HepuAt f={f} x={720} y={1240} s={0.62} mood={f > ev.wake + 20 ? 'happy' : 'bored'} />
      {/* груда мехов поверх */}
      <path d="M 200 1300 C 220 1020 420 940 720 960 C 1000 940 1180 1020 1220 1300 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${300 + i * 75} ${1060 + (i % 3) * 40} q 14 24 2 48`} fill="none" stroke="#654324" strokeWidth={9} strokeLinecap="round" />)}
      <path d="M 380 1040 C 520 980 760 990 900 1060" fill="none" stroke="#f1e4c8" strokeWidth={22} strokeLinecap="round" />
      <HandText f={f} at={2} x={1300} y={170} text="AN ORDINARY DAY" size={96} rot={-2} color="#ffe36b" />
      <Label f={f} at={ev.furs} x={420} y={330} text="BED: A PILE OF FURS" size={46} rot={-3} />
      <Label f={f} at={ev.fire} x={1520} y={600} text="FIRE KEPT ALIVE ALL NIGHT" size={42} rot={3} fill="#ffd9a0" />
      <Label f={f} at={ev.breakfast} x={1300} y={330} text="BREAKFAST: YESTERDAY'S DRIED MEAT" size={42} rot={-1} />
    </ToonFrame>
  );
};

const Panel: React.FC<{f: number; at: number; x: number; y: number; title: string; children: React.ReactNode}> = ({f, at, x, y, title, children}) => {
  const p = pop(f, at, 30, 11);
  return (
    <g>
      <Cue f={f} at={at} name="card" vol={0.26} />
      {p > 0 && <g transform={`translate(${x} ${y}) scale(${p * 0.86})`}>
        <defs><clipPath id={`pn${x}${y}`}><rect x={-400} y={-230} width={800} height={460} /></clipPath></defs>
        <rect x={-400} y={-230} width={800} height={460} fill="#9cc3dc" />
        <g clipPath={`url(#pn${x}${y})`}>{children}</g>
        <rect x={-400} y={-230} width={800} height={460} fill="none" stroke={INK} strokeWidth={10} />
        <g transform="translate(0 -180) rotate(-2)"><path d="M -200 -34 L 200 -38 L 206 34 L -196 38 Z" fill="#f3e2bf" stroke={INK} strokeWidth={5} /><text x={0} y={4} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={42} fill="#2a1408">{title}</text></g>
      </g>}
    </g>
  );
};

export const WorkShot: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const ground = <rect x={-400} y={120} width={800} height={200} fill="#e9dcc0" />;
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg />
      <HandText f={f} at={ev.work} x={1300} y={80} text="WORK. LOTS OF IT." size={76} rot={-2} color="#ffe36b" />
      <Panel f={f} at={ev.scraping} x={500} y={390} title="SCRAPING HIDES">{ground}<g transform="translate(60 200) scale(0.7)"><HideFrame f={f} /></g><g transform={`translate(${-200 + Math.sin(f / 4) * 10} 230) scale(0.36)`}><Caveman id="wk1" f={f} look={LOOKS[2]} point={0.6 + Math.sin(f / 4) * 0.2} mouth={0.1} spear={false} /></g></Panel>
      <Panel f={f} at={ev.sewing} x={1420} y={390} title="SEWING CLOTHES">{ground}<g transform={`translate(80 ${40 + Math.sin(f / 5) * 30}) rotate(${-20 + Math.sin(f / 5) * 10}) scale(0.7)`}><Needle /></g><path d={`M -300 160 C -200 ${80 + Math.sin(f / 5) * 30} -100 100 0 ${40 + Math.sin(f / 5) * 30}`} fill="none" stroke="#c97a45" strokeWidth={6} /><path d="M -380 200 C -200 150 200 160 380 190 L 380 240 L -380 240 Z" fill="#8a6238" stroke={INK} strokeWidth={6} /></Panel>
      <Panel f={f} at={ev.fixing} x={500} y={850} title="FIXING TENTS">{ground}<g transform="translate(20 230) scale(0.62)"><Tent f={f} smoke={false} /></g><g transform={`translate(300 ${230}) scale(0.34)`}><Caveman id="wk3" f={f} look={LOOKS[1]} point={0.5 + Math.abs(Math.sin(f / 3)) * 0.5} mouth={0.2} spear={false} /></g></Panel>
      <Panel f={f} at={ev.collecting} x={1420} y={850} title="COLLECTING FUEL">{ground}{[[-120, 160], [-40, 150], [40, 165], [120, 152]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 30 - 40})`}><path d="M -50 0 L 50 0" stroke={INK} strokeWidth={28} strokeLinecap="round" /><path d="M -50 0 L 50 0" stroke="#efe2c2" strokeWidth={16} strokeLinecap="round" /></g>)}<HepuAt f={f} x={250} y={360} s={0.3} mood="happy" /></Panel>
    </ToonFrame>
  );
};

export const KidShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const hits = [ev.chip, ev.chip + 12, ev.chip + 24, ev.chip + 36];
  const hitNow = hits.filter((h) => f >= h).pop();
  const ouch = f >= ev.fingers + 4;
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.08, cx: 960, cy: 640}}>
      <Tundra f={f} len={len} kind="dawn" tents={2} />
      <g transform="translate(1460 1050) scale(-0.58 0.58)"><Caveman id="kdA" f={f} look={LOOKS[0]} point={pop(f, ev.watching) * 0.5} mouth={0.1} spear={false} /></g>
      <Kid f={f} id="kdK" x={820} y={1050} s={0.46} point={ouch ? 1 : 0.4 + Math.abs(Math.sin(f / 3)) * 0.4} mouth={ouch ? 0.9 : 0.1} />
      <g transform="translate(1000 960)"><path d="M -90 0 C -80 -60 60 -70 90 -10 C 70 20 -60 24 -90 0 Z" fill="#8e9aa3" stroke={INK} strokeWidth={SW} /></g>
      {hits.map((h, i) => <Cue key={i} f={f} at={h} name="tick" vol={0.26} />)}
      {hitNow !== undefined && f - hitNow < 14 && Array.from({length: 6}, (_, i) => {
        const k = (f - hitNow) / 14;
        return <path key={i} transform={`translate(${1000 + (i - 3) * 50 * k} ${930 - 120 * k + 160 * k * k}) rotate(${i * 60 + k * 200})`} d="M -12 -8 L 14 -4 L 4 12 Z" fill="#c4ccd2" stroke={INK} strokeWidth={3} />;
      })}
      <Label f={f} at={ev.watching} x={1460} y={360} text="LEARN BY WATCHING" size={46} rot={3} />
      <Label f={f} at={ev.blade} x={520} y={300} text="CHIP A SHARP BLADE" size={50} rot={-3} />
      <Cue f={f} at={ev.fingers + 4} name="boing" vol={0.22} />
      <HandText f={f} at={ev.fingers + 6} x={700} y={560} text="OUCH!" size={120} rot={-6} color="#ffe36b" />
    </ToonFrame>
  );
};

export const ChoresShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const go = ease01(f, ev.hunting, ev.hunting + 80);
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.03, cx: 960, cy: 560}}>
      <Tundra f={f} len={len} kind="river" />
      {[0, 1].map((i) => <g key={i} transform={`translate(${1300 + go * 700 + i * 160} ${960 - i * 20}) scale(${0.36 - i * 0.03})`}><Caveman id={`ch${i}`} f={f + i * 6} look={LOOKS[i]} point={0} mouth={0.1} /></g>)}
      <Label f={f} at={ev.hunting} x={1500} y={300} text="HUNTING" size={50} rot={3} />
      {/* силок */}
      <g transform="translate(260 940)"><path d="M 0 0 L 0 -140" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M 0 0 L 0 -140" stroke="#8a5a2c" strokeWidth={9} strokeLinecap="round" /><ellipse cx={60} cy={-10} rx={60} ry={18} fill="none" stroke="#d6ac62" strokeWidth={6} /><path d="M 0 -130 C 40 -110 60 -60 60 -28" fill="none" stroke="#d6ac62" strokeWidth={6} /></g>
      <g transform="translate(470 990) scale(0.4)"><Caveman id="chT" f={f} look={LOOKS[2]} point={pop(f, ev.traps)} mouth={0.1} spear={false} /></g>
      <Label f={f} at={ev.traps} x={380} y={420} text="CHECK THE TRAPS" size={46} rot={-3} />
      <g transform="translate(980 1000)"><IceHole f={f} /></g>
      <Kid f={f} id="chW" x={1120} y={1010} s={0.34} point={0.6} mouth={0.1} flip />
      <Label f={f} at={ev.water} x={960} y={560} text="WATER FROM A HOLE IN THE ICE" size={42} rot={2} fill="#bfe6ff" />
    </ToonFrame>
  );
};

export const EveningShot: React.FC<{ev: Ev; len: number; together?: boolean}> = ({ev, len, together}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const talk = Math.abs(Math.sin(f / 3)) * (f > ev.story ? 0.7 : 0.15);
  const dance = together ? Math.max(0, Math.sin(f / 5)) * 26 * ease01(f, ev.songs, ev.songs + 10) : 0;
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={together ? {z: 0.97 + 0.04 * (f / len), cx: 960, cy: 600} : {z: 1.04 + 0.05 * (f / len), cx: 960, cy: 680}}>
      <NightBg f={f} len={len} glow={1} aurora={together} moon={!together} />
      <g transform="translate(960 960) scale(0.8)"><Campfire f={f} /></g>
      <g transform="translate(380 1060) scale(0.5)"><Caveman id="ev1" f={f} look={LOOKS[0]} point={f > ev.story ? 0.5 + talk * 0.5 : together ? 0.3 : 0} mouth={together ? 0.4 : talk} spear={false} /></g>
      <g transform={`translate(1560 ${1060 - dance}) scale(-0.48 0.48)`}><Caveman id="ev2" f={f + 7} look={LOOKS[1]} point={together ? pop(f, ev.friends) : 0} mouth={0.1} spear={false} /></g>
      <Kid f={f} id="ev3" x={640} y={1080 - dance * 0.6} s={0.34} mouth={0.2} point={together ? 0.6 : 0} />
      <HepuAt f={f} x={1300} y={1190 - dance} s={0.45} mood="happy" />
      <g transform="translate(1720 1080) scale(0.4)"><Wolf f={f} id="evd" dog={1} sleep /></g>
      <g transform="translate(220 1090) scale(-0.36 0.36)"><Wolf f={f + 20} id="evd2" dog={1} sleep /></g>
      {!together && <>
        <Label f={f} at={ev.shared} x={1500} y={300} text="FOOD IS SHARED" size={46} rot={3} />
        <Label f={f} at={ev.dogs} x={1520} y={420} text="DOGS CLOSE BY" size={44} rot={-2} />
        {pop(f, ev.story) > 0 && <g transform={`translate(520 380) scale(${pop(f, ev.story)})`}>
          <path d="M -230 -130 C -230 -190 230 -190 230 -130 L 230 90 C 230 130 200 140 160 140 L -40 140 L -120 220 L -100 140 L -200 140 C -230 140 -230 120 -230 90 Z" fill="#fff8ea" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          <g transform="translate(-40 120) scale(0.5)"><Reindeer f={f} id="evm" /></g>
          <g transform="translate(150 110) scale(0.6)"><Icon name="spear" /></g>
        </g>}
        <Cue f={f} at={ev.story} name="plink" vol={0.2} />
      </>}
      {together && <>
        {(['FAMILY', 'FRIENDS', 'SHARING FOOD', 'PASSING ON KNOWLEDGE', 'STORIES & SONGS'] as const).map((t, i) => (
          <Label key={t} f={f} at={[ev.family, ev.friends, ev.sharing, ev.knowledge, ev.songs][i]} x={i % 2 ? 1460 : 460} y={330 + i * 80} text={t} size={42} rot={i % 2 ? 2 : -2} fill={i === 4 ? '#ffd9a0' : undefined} />
        ))}
        <HandText f={f} at={ev.alone} x={960} y={190} text="NO ONE SURVIVED ALONE" size={92} rot={-3} color="#ffe36b" />
        {f > ev.songs && [0, 1, 2].map((i) => <Note key={i} f={f} x={500 + i * 420} y={760} ph={i * 20} />)}
      </>}
    </ToonFrame>
  );
};

/* ================= часть 8: культура ================= */

export const FluteShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const p = pop(f, ev.flutes, 30, 10);
  return (
    <ToonFrame f={f} bg="#2a1a14" vig="#0a0504" cam={{z: 1.02 + 0.06 * (f / len), cx: 960, cy: 560}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2418" />
      {Array.from({length: 30}, (_, i) => <path key={i} d={`M ${random(`cfx${i}`) * 2100 - 90} ${random(`cfy${i}`) * 1200} q 40 -20 90 0`} fill="none" stroke="#4e3222" strokeWidth={8} strokeLinecap="round" />)}
      <HandText f={f} at={ev.culture} x={1260} y={180} text="THEY HAD CULTURE" size={100} rot={-3} color="#ffe36b" />
      <Cue f={f} at={ev.flutes} name="plink" vol={0.24} />
      {p > 0 && <g transform={`translate(960 560) rotate(-6) scale(${1.5 * p})`}><Flute /></g>}
      {f > ev.flutes + 10 && [0, 1, 2, 3].map((i) => <Note key={i} f={f} x={760 + i * 160} y={480} ph={i * 15} />)}
      <Label f={f} at={ev.germany} x={420} y={330} text="GERMANY, ~40,000 YEARS AGO" size={44} rot={-3} />
      <Label f={f} at={ev.ivory} x={1480} y={330} text="BIRD BONE & MAMMOTH IVORY" size={42} rot={3} fill="#ffd9a0" />
      <Arrow f={f} at={ev.holes} x1={960} y1={820} x2={960 - 60 * 1.5} y2={600} bend={0.15} />
      <Label f={f} at={ev.holes} x={960} y={860} text="FINGER HOLES" size={50} rot={-2} />
      <JawBadge f={f} at={ev.jaw5} n={5} x={1460} y={880} />
      <HandText f={f} at={ev.oldest} x={560} y={1000} text="OLDEST INSTRUMENTS EVER FOUND" size={56} rot={-2} color="#fff4dc" />
    </ToonFrame>
  );
};

// лошадь и бизон рисуются охрой на стене пещеры
const horseD = 'M 0 0 C 40 -60 140 -70 200 -50 C 240 -100 290 -110 310 -80 C 300 -60 280 -50 260 -40 C 280 0 260 40 220 50 L 230 130 M 200 50 L 190 130 M 40 40 L 30 130 M 70 40 L 80 130 M 0 0 C -30 20 -40 50 -30 80';
const bisonD = 'M 0 0 C 0 -80 100 -130 190 -100 C 250 -80 280 -40 270 10 C 260 40 230 50 200 50 L 210 120 M 170 50 L 160 120 M 50 40 L 40 120 M 80 40 L 90 120 M 0 0 C -20 20 -30 40 -20 60 M 240 -80 C 230 -110 250 -130 270 -120';

export const CaveShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const flick = 0.85 + 0.15 * Math.sin(f / 2.3) * Math.sin(f / 3.7);
  const bob = f > ev.move ? Math.sin(f / 5) * 6 : 0;
  return (
    <ToonFrame f={f} bg="#3a2418" vig="#0a0504" cam={{z: 1.04 + 0.05 * (f / len), cx: 960, cy: 520}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#a8805a" />
      {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${random(`cvx${i}`) * 2100 - 90} ${random(`cvy${i}`) * 1000} c 80 -30 160 30 260 0`} fill="none" stroke="#8c6644" strokeWidth={10} strokeLinecap="round" />)}
      <defs><radialGradient id="cvG" cx="0.3" cy="0.9" r="0.9"><stop offset="0" stopColor="#ffb860" stopOpacity="0.55" /><stop offset="1" stopColor="#1d0f08" stopOpacity="0.75" /></radialGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#cvG)" opacity={flick} />
      <g transform={`translate(380 ${430 + bob}) scale(1.5)`}><Draw f={f} at={ev.painted} dur={50} d={horseD} color="#b8452f" width={10} /></g>
      <g transform={`translate(1160 ${470 - bob}) scale(1.4)`}><Draw f={f} at={ev.painted + 40} dur={50} d={bisonD} color="#2a1408" width={10} /></g>
      {[[1650, 300], [1740, 380], [250, 820]].map(([x, y], i) => pop(f, ev.painted + 60 + i * 8) > 0 && <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20 - 10}) scale(${pop(f, ev.painted + 60 + i * 8)})`}><path d="M -30 40 L -34 -10 L -40 -50 M -14 -16 L -16 -70 M 0 -16 L 2 -76 M 14 -14 L 18 -66 M 26 0 L 46 -30 M -34 40 C -40 60 30 60 30 40 L 26 0 L -30 -10" fill="none" stroke="#b8452f" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} /></g>)}
      <Label f={f} at={ev.painted + 10} x={960} y={130} text="CAVE PAINTINGS" size={56} rot={-2} />
      <HandText f={f} at={ev.move} x={960} y={960} text="ALMOST ALIVE!" size={96} rot={-3} color="#ffe36b" />
    </ToonFrame>
  );
};

export const CraftShot: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const nk = ease01(f, ev.jewelry, ev.jewelry + 24);
  return (
    <ToonFrame f={f} bg="#24333a" vig="#0a1014">
      {/* музейная витрина: тёмная стена, два луча света, полка */}
      <rect x={-200} y={-200} width={2400} height={1500} fill="#24333a" />
      <path d="M 340 -100 L 700 -100 L 900 1000 L 140 1000 Z M 1220 -100 L 1580 -100 L 1780 1000 L 1020 1000 Z" fill="#fff6d6" opacity={0.12} />
      <rect x={-200} y={760} width={2400} height={60} fill="#7a5a3a" stroke={INK} strokeWidth={6} />
      <rect x={-200} y={820} width={2400} height={500} fill="#1a262b" />
      <Cue f={f} at={ev.figures} name="pop_c" vol={0.24} />
      {pop(f, ev.figures) > 0 && <g transform={`translate(520 ${760 - 120 * 2.2}) scale(${2.2 * pop(f, ev.figures)})`}><Figurine /></g>}
      <Label f={f} at={ev.figures + 6} x={520} y={900} text="FIGURES OF STONE & IVORY" size={44} rot={-2} />
      <path d="M 1100 380 C 1150 700 1650 700 1700 380" fill="none" stroke="#7a5a3a" strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - nk} />
      {Array.from({length: 9}, (_, i) => {
        const t = i / 8, x = 1100 + (1700 - 1100) * t, y = 380 + 4 * 240 * t * (1 - t);
        const p = pop(f, ev.jewelry + i * 3);
        return <g key={i}><Cue f={f} at={ev.jewelry + i * 3} name="tick" vol={0.12} />{p > 0 && <g transform={`translate(${x} ${y}) scale(${p})`}>{i % 3 === 1 ? <path d="M -8 -30 C 10 -10 10 20 -4 34 C -16 10 -18 -10 -8 -30 Z" fill="#f7f1e0" stroke={INK} strokeWidth={5} /> : <Shell s={0.8} />}</g>}</g>;
      })}
      <Label f={f} at={ev.jewelry + 6} x={1400} y={900} text="JEWELRY: SHELLS & TEETH" size={44} rot={2} fill="#ffd9a0" />
    </ToonFrame>
  );
};

export const TradeMap: React.FC<{ev: Ev}> = ({ev}) => (
  <HideMapShot keys={[{at: 0, lon: 18, lat: 48, z: 1.1}]}
    draw={(f) => {
      const pts: [number, number][][] = [[[-4, 44], [10, 48]], [[10, 48], [24, 50]], [[24, 50], [36, 47]], [[2, 46], [16, 52]], [[16, 52], [30, 54]]];
      return (<g>
        {pts.map(([a, b], i) => {
          const A = mp(a[0], a[1]), B = mp(b[0], b[1]);
          const d = `M ${A.x} ${A.y} Q ${(A.x + B.x) / 2} ${Math.min(A.y, B.y) - 160} ${B.x} ${B.y}`;
          const k = ((f - ev.traded - i * 8) % 60) / 60;
          const t = Math.max(0, k);
          const x = (1 - t) * (1 - t) * A.x + 2 * (1 - t) * t * (A.x + B.x) / 2 + t * t * B.x;
          const y = (1 - t) * (1 - t) * A.y + 2 * (1 - t) * t * (Math.min(A.y, B.y) - 160) + t * t * B.y;
          return (<g key={i}>
            <Draw f={f} at={ev.traded + i * 8} dur={20} d={d} color="#ffe36b" width={10} outline dash="26 18" />
            {f > ev.traded + i * 8 + 20 && <g transform={`translate(${x} ${y})`}><Shell s={0.7} /></g>}
          </g>);
        })}
      </g>);
    }}
    ui={(f) => <HandText f={f} at={ev.hundreds} x={960} y={170} text="TRADED HUNDREDS OF KM" size={92} rot={-3} color="#ffe36b" />} />
);

export const BrainShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const snow = ease01(f, ev.snow, ev.snow + 14);
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.03, cx: 960, cy: 560}}>
      <Tundra f={f} len={len} kind="blizzard" />
      <HepuAt f={f} x={520} y={1220} s={0.58} mood="happy" shockAt={ev.snow + 14} />
      {snow > 0 && <g transform={`translate(520 ${-200 + snow * 420})`}><path d="M -220 120 C -220 0 -100 -60 0 -60 C 100 -60 220 0 220 120 Z" fill="#ffffff" stroke={INK} strokeWidth={SW} /></g>}
      <Cue f={f} at={ev.snow + 14} name="thud" vol={0.22} />
      <g transform="translate(1440 1060) scale(0.62)"><Caveman id="brM" f={f} look={{skin: '#e0b48a', skinSh: '#b88a62', fur: '#3f6fa8', furSh: '#2f5585', hair: '#5a3a22', beard: 'none', spikes: 4}} point={0} mouth={0.2} spear={false} /></g>
      <Label f={f} at={ev.you} x={1440} y={1000} text="YOU" size={48} rot={2} />
      {pop(f, ev.brains) > 0 && <g transform={`translate(960 440) scale(${1.4 * pop(f, ev.brains)})`}><Brain /></g>}
      <Cue f={f} at={ev.brains} name="pop_b" vol={0.24} />
      <HandText f={f} at={ev.brains + 6} x={960} y={640} text="SAME BRAIN" size={96} rot={-2} color="#ffe36b" />
      <HandText f={f} at={ev.snow + 4} x={600} y={240} text="+ MORE SNOW" size={80} rot={-4} color="#bfe6ff" />
    </ToonFrame>
  );
};

/* ================= часть 9: финал ================= */

export const ThawShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const warm = ease01(f, ev.melt, ev.melt + 120) * 0.85;
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.04 - 0.03 * (f / len), cx: 960, cy: 560}}>
      <Tundra f={f} len={len} kind="river" warm={warm} />
      {[[900, 820, 0.26], [1100, 800, 0.22], [1280, 830, 0.18]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + f * 1.1} ${y}) scale(${s * 1.6})`}><Reindeer f={f + i * 9} id={`th${i}`} walk calf={i === 2} /></g>
      ))}
      <HepuAt f={f} x={420} y={1220} s={0.6} mood={warm > 0.4 ? 'happy' : 'bored'} />
      <Label f={f} at={ev.years} x={1300} y={200} text="~11,700 YEARS AGO" size={56} rot={2} />
      <HandText f={f} at={ev.melt} x={1250} y={330} text="THE ICE MELTS" size={92} rot={-3} color="#ffe36b" />
    </ToonFrame>
  );
};

export const LegacyShot: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const grow = ease01(f, ev.every, ev.every + 50);
  const items: [string, number, React.ReactNode][] = [
    ['NEEDLE', ev.needle, <Needle s={0.3} />], ['WARM COAT', ev.coat, <g transform="scale(0.12)"><Hepu f={f} fps={30} shockAt={99999} outfit="fur" mood="happy" /></g>],
    ['HOME', ev.home, <Icon name="house" />], ['FIRE', ev.fire, <Icon name="fire" f={f} />], ['MUSIC', ev.music, <Flute s={0.22} />],
  ];
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg />
      <JawBadge f={f} at={ev.jaw} n={6} x={960} y={110} until={ev.every + 50} />
      <g transform="translate(260 620) scale(0.34)"><Caveman id="lg0" f={f} look={LOOKS[0]} point={0} mouth={0.1} spear={false} /></g>
      <g transform="translate(380 640) scale(0.3)"><Caveman id="lg1" f={f + 5} look={LOOKS[2]} point={0} mouth={0.1} spear={false} /></g>
      {Array.from({length: 40}, (_, i) => {
        const tx = 820 + (i % 10) * 110, ty = 330 + Math.floor(i / 10) * 120;
        const k = cl(grow, i / 48, i / 48 + 0.2, 0, 1);
        if (k <= 0) return null;
        const c = ['#c97a45', '#e0b48a', '#8f5532', '#d79a6a'][i % 4], sh = ['#3f6fa8', '#b8452f', '#2f8a4f', '#e0a82a'][i % 3];
        return (<g key={i}>
          <path d={`M 420 520 C 600 520 ${tx - 200} ${ty} ${tx} ${ty}`} fill="none" stroke="#c9a46a" strokeWidth={3} opacity={0.5 * k} />
          <g transform={`translate(${tx} ${ty}) scale(${k})`}><path d="M -26 50 C -26 10 26 10 26 50 Z" fill={sh} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-6} r={18} fill={c} stroke={INK} strokeWidth={4} /></g>
        </g>);
      })}
      <HandText f={f} at={ev.every + 10} x={1320} y={230} text="EVERYONE ALIVE TODAY" size={68} rot={-2} color="#ffe36b" />
      {items.map(([t, a, el], i) => {
        const p = pop(f, a, 30, 10);
        return (<g key={t}>
          <Cue f={f} at={a} name="pop_a" vol={0.22} />
          {p > 0 && <g transform={`translate(${300 + i * 330} 900) scale(${p})`}><circle r={90} fill="#fff8ea" stroke={INK} strokeWidth={6} />{el}<text x={0} y={140} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#2a1408">{t}</text></g>}
        </g>);
      })}
      <HandText f={f} at={ev.still} x={960} y={1040} text="STILL WITH US" size={60} rot={-1} />
    </ToonFrame>
  );
};

// анонс: пирамида — Клеопатра — айфон на одной шкале
export const TeaserShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const x0 = 220, x1 = 1700, X = (yr: number) => x0 + (x1 - x0) * ((yr + 2560) / (2007 + 2560));
  const cx = X(-30);
  const line = ease01(f, ev.cleo - 10, ev.cleo + 20);
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a" cam={{z: 1.02, cx: 960, cy: 540}}>
      <PaperBg />
      <HandText f={f} at={ev.next} x={960} y={150} text="NEXT TIME..." size={100} rot={-3} color="#ffe36b" />
      <Draw f={f} at={ev.cleo - 10} dur={30} d={`M ${x0} 640 L ${x1} 640`} width={10} />
      <IconPop f={f} at={ev.pyramid} x={x0} y={500} name="pyramid" s={1.3} />
      <Label f={f} at={ev.pyramid + 4} x={x0} y={720} text="2560 BC" size={42} rot={-2} />
      <IconPop f={f} at={ev.cleo} x={cx} y={500} name="crown" s={1.2} />
      <Label f={f} at={ev.cleo + 4} x={cx} y={720} text="CLEOPATRA ~30 BC" size={40} rot={2} fill="#ffd9a0" />
      <Cue f={f} at={ev.iphone} name="pop_c" vol={0.24} />
      {pop(f, ev.iphone) > 0 && <g transform={`translate(${x1} 500) scale(${pop(f, ev.iphone)})`}><rect x={-46} y={-80} width={92} height={160} rx={18} fill="#2a2a2a" stroke={INK} strokeWidth={6} /><rect x={-36} y={-64} width={72} height={124} rx={8} fill="#7fbfc2" /><circle cx={0} cy={70} r={6} fill="#555" /></g>}
      <Label f={f} at={ev.iphone + 4} x={x1} y={720} text="iPHONE 2007" size={40} rot={-2} />
      {line > 0.9 && <>
        <Draw f={f} at={ev.closer} dur={14} d={`M ${x0 + 10} 800 Q ${(x0 + cx) / 2} 880 ${cx - 10} 800`} color="#b8452f" width={8} />
        <HandText f={f} at={ev.closer + 6} x={(x0 + cx) / 2} y={900} text="~2,500 YEARS" size={56} color="#fff4dc" />
        <Draw f={f} at={ev.closer + 10} dur={14} d={`M ${cx + 10} 800 Q ${(cx + x1) / 2} 880 ${x1 - 10} 800`} color="#2f8a4f" width={8} />
        <HandText f={f} at={ev.closer + 16} x={(cx + x1) / 2} y={900} text="~2,000 YEARS" size={56} color="#ffe36b" />
      </>}
      <HepuAt f={f} x={1760} y={1170} s={0.38} outfit="egypt" shockAt={ev.closer + 20} />
    </ToonFrame>
  );
};

export {Bird, Fish};
