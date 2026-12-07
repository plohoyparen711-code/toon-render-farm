// Ролик 2 «Surviving the Ice Age» — сцены частей 1–4 (хук, холод, одежда, жильё и огонь).
// ev.* — кадры от начала сцены (см. En02.tsx: время берётся по словам озвучки).
import React from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Hepu} from '../HepuTest';
import {ToonFrame, Caveman, LOOKS, mp} from '../MammothProbe';
import {Animal} from '../animals';
import {Label, Arrow, HandText, IconPop, PaperBg, JawBadge, pop, ease01, Draw, Icon, Cue, Counter} from '../kit';
import {MapLabel, Ev} from '../en01/shots1';
import {Tundra, Tent, Reindeer, HideMapShot} from './places';
import {Bison} from './bits';
import {NightBg, Campfire, Needle, Louse, StoneLamp, Foot, Flute} from './bits';

const W = (lon: number, lat: number) => mp(lon, lat);

// крестик поверх иконки
const Crossed: React.FC<{f: number; at: number; x: number; y: number; s?: number}> = ({f, at, x, y, s = 1}) => {
  const p = pop(f, at, 30, 9);
  return <g>{<Cue f={f} at={at} name="plop" vol={0.18} />}{p > 0 && <g transform={`translate(${x} ${y}) scale(${s * p})`}><Icon name="cross" /></g>}</g>;
};

// облачко «пуф» при переодевании / появлении
const Poof: React.FC<{f: number; at: number; x: number; y: number; s?: number}> = ({f, at, x, y, s = 1}) => {
  const k = cl(f, at, at + 16, 0, 1);
  if (f < at || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
      {Array.from({length: 9}, (_, i) => {
        const a = (i / 9) * Math.PI * 2, r = 120 + 260 * k;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.8} r={90 * (1 - k * 0.6)} fill="#fff8ea" stroke={INK} strokeWidth={6} />;
      })}
    </g>
  );
};

const HepuAt: React.FC<{f: number; x: number; y: number; s: number; shockAt?: number; outfit?: 'egypt' | 'fur'; shiver?: number; mood?: 'bored' | 'happy'; flip?: boolean}> = ({f, x, y, s, shockAt = 99999, outfit = 'fur', shiver = 0, mood, flip}) => {
  const {fps} = useVideoConfig();
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><Hepu f={f} fps={fps} shockAt={shockAt} outfit={outfit} shiver={shiver} mood={mood} /></g>;
};

/* ================= часть 1: хук ================= */

export const HookNight: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const th = 1 - ease01(f, ev.minus - 6, ev.minus + 30);
  const wind = 0.4 + 0.6 * ease01(f, ev.wind, ev.wind + 20);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.02 + 0.05 * (f / len), cx: 1100, cy: 560}}>
      <NightBg f={f} len={len} wind={wind} />
      <Cue f={f} at={2} name="rustle" vol={0.12} />
      <HepuAt f={f} x={1420} y={1230} s={0.78} shiver={1} />
      <Label f={f} at={ev.ago} x={420} y={150} text="20,000 YEARS AGO" size={52} rot={-2} />
      <Label f={f} at={ev.ice} x={440} y={250} text="ICE AGE" size={46} rot={2} fill="#bfe6ff" />
      {f > ev.minus - 8 && <g transform={`translate(240 560) scale(${1.9 * pop(f, ev.minus - 8)})`}><Icon name="thermo" f={th} /></g>}
      <HandText f={f} at={ev.minus + 6} x={480} y={560} text="−30 °C" size={120} color="#bfe6ff" anchor="start" rot={-3} />
      {[['house', ev.houses], ['shop', ev.shops], ['fire', ev.heating]].map(([n, a], i) => (
        <g key={n as string}>
          <IconPop f={f} at={a as number} x={220 + i * 230} y={860} name={n as string} s={1.25} label={['HOUSES', 'SHOPS', 'HEATING'][i]} labelSize={36} />
          <Crossed f={f} at={(a as number) + 8} x={220 + i * 230} y={860} s={0.95} />
        </g>
      ))}
    </ToonFrame>
  );
};

export const HookAlive: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const items: [string, number, React.ReactNode][] = [
    ['HUNTED MAMMOTHS', ev.hunted, <Icon name="spear" />],
    ['BUILT HOMES', ev.built, <Icon name="house" />],
    ['THREW PARTIES', ev.parties, <Icon name="fire" f={f} />],
    ['PLAYED MUSIC', ev.music, <Flute s={0.24} />],
  ];
  return (
    <ToonFrame f={f} bg="#5b4a7a" vig="#1a0f2a" cam={{z: 1.08 - 0.06 * (f / len), cx: 960, cy: 600}}>
      <Tundra f={f} len={len} kind="dawn" snow={false} />
      <g transform="translate(1380 880) scale(0.9)"><Tent f={f} /></g><g transform="translate(1700 840) scale(0.6)"><Tent f={f + 30} tone="#9a7048" /></g>
      <g transform="translate(760 1000) scale(0.55)"><Campfire f={f} /></g>
      {[0, 1, 2].map((i) => {
        const jump = Math.max(0, Math.sin(f / 5 + i * 2)) * 30 * ease01(f, ev.parties, ev.parties + 10);
        return <g key={i} transform={`translate(${430 + i * 230 + (i === 2 ? 480 : 0)} ${1030 - jump}) scale(0.42)`}><Caveman id={`al${i}`} f={f + i * 7} look={LOOKS[i]} point={i === 1 ? pop(f, ev.lived) : 0} mouth={0.3} spear={i !== 1} /></g>;
      })}
      <HandText f={f} at={ev.lived} x={960} y={170} text="PEOPLE LIVED HERE" size={96} rot={-3} color="#ffe36b" />
      {items.map(([t, a, ic], i) => {
        const p = pop(f, a, 30, 10);
        return (
          <g key={t}>
            <Cue f={f} at={a} name="card" vol={0.26} />
            {p > 0 && (
              <g transform={`translate(${255 + i * 470} ${370 + (i % 2) * 70}) rotate(${i % 2 ? 3 : -3}) scale(${Math.min(p, 1.04)})`}>
                <path d="M -210 -80 L 210 -86 L 216 86 L -206 90 Z" fill="#f3e2bf" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                <g transform="translate(-165 0) scale(0.55)">{ic}</g>
                <text x={45} y={8} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={36} fill="#2a1408">{t}</text>
              </g>
            )}
          </g>
        );
      })}
    </ToonFrame>
  );
};

export const HookApe: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1 + 0.08 * ease01(f, ev.find - 10, ev.find + 10), cx: 1300, cy: 520}}>
      <Tundra f={f} len={len} kind="blizzard" />
      <HepuAt f={f} x={1300} y={1200} s={0.82} outfit="egypt" shiver={f < ev.find ? 1 : 0.4} shockAt={ev.find} />
      <Label f={f} at={ev.ape} x={460} y={300} text="HAIRLESS" size={54} rot={-3} />
      <Label f={f} at={ev.ape + 10} x={500} y={410} text="TROPICAL APE" size={54} rot={2} fill="#ffd9a0" />
      <Arrow f={f} at={ev.ape + 14} x1={700} y1={440} x2={1060} y2={560} bend={-0.2} />
      <HandText f={f} at={ev.coldest} x={460} y={700} text="VS. THE ICE AGE" size={80} rot={-3} color="#bfe6ff" />
      <HandText f={f} at={ev.find + 8} x={560} y={900} text="HOW?!" size={150} rot={-5} color="#ffe36b" />
    </ToonFrame>
  );
};

/* ================= часть 2: насколько было холодно ================= */

export const ColdMap: React.FC<{ev: Ev}> = ({ev}) => (
  <HideMapShot keys={[{at: 0, lon: 20, lat: 52, z: 0.42}, {at: ev.canada, lon: -40, lat: 56, z: 0.36}]}
    ice={(f) => cl(f, ev.bury, ev.bury + 40, 0.05, 1)} steppe={() => 0}
    draw={(f) => (<g>
      <MapLabel f={f} at={ev.canada} lon={-100} lat={62} text="CANADA" size={130} />
      <MapLabel f={f} at={ev.scand} lon={18} lat={66} text="SCANDINAVIA" size={120} />
    </g>)}
    ui={(f) => (<g>
      {f > ev.six - 6 && <g transform={`translate(230 520) scale(${1.7 * pop(f, ev.six - 6)})`}><Icon name="thermo" f={1 - ease01(f, ev.six, ev.six + 30) * 0.5} /></g>}
      <HandText f={f} at={ev.six} x={380} y={470} text="−6 °C" size={130} color="#bfe6ff" anchor="start" rot={-3} />
      <HandText f={f} at={ev.avg} x={390} y={590} text="ON AVERAGE" size={60} anchor="start" />
      <Label f={f} at={ev.km} x={1500} y={170} text="ICE KILOMETERS THICK" size={48} rot={2} fill="#e9f6fb" />
    </g>)} />
);

// шкала уровня моря: вода опускается до −120 m
const SeaDrop: React.FC<{f: number; at: number}> = ({f, at}) => {
  const p = pop(f, at - 6, 30, 12);
  const k = ease01(f, at, at + 50);
  if (p <= 0) return <Cue f={f} at={at - 6} name="card" vol={0.24} />;
  const top = 0, bot = 560, lvl = 60 + k * 400;
  return (
    <g transform={`translate(1560 260) scale(${p})`}>
      <Cue f={f} at={at - 6} name="card" vol={0.24} />
      <rect x={-90} y={top} width={180} height={bot} rx={16} fill="#fff8ea" stroke={INK} strokeWidth={8} />
      <rect x={-80} y={lvl} width={160} height={bot - lvl - 10} rx={10} fill="#3f9aa6" />
      <path d={`M -80 ${lvl} q 40 -12 80 0 q 40 12 80 0`} fill="none" stroke="#bfe6ff" strokeWidth={6} />
      <path d="M -110 60 L 110 60" stroke="#b8452f" strokeWidth={6} strokeDasharray="16 10" />
      <text x={-130} y={70} textAnchor="end" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#fff4dc" stroke={INK} strokeWidth={6} paintOrder="stroke">TODAY</text>
      {k > 0.95 && <text x={-130} y={lvl + 14} textAnchor="end" fontFamily={HAND_FONT} fontWeight={700} fontSize={60} fill="#bfe6ff" stroke={INK} strokeWidth={8} paintOrder="stroke">−120 m</text>}
      <Cue f={f} at={at + 50} name="plop" vol={0.18} />
    </g>
  );
};

export const SeaMap: React.FC<{ev: Ev}> = ({ev}) => (
  <HideMapShot keys={[{at: 0, lon: -40, lat: 56, z: 0.36}, {at: 90, lon: 20, lat: 50, z: 0.4}]} ice={() => 1}
    ui={(f) => (<g>
      <SeaDrop f={f} at={ev.sea} />
      <HandText f={f} at={ev.meters} x={760} y={180} text="THE SEA DROPS 120 m" size={96} rot={-3} color="#bfe6ff" />
    </g>)} />
);

const BERINGIA: [number, number][] = [[178, 72], [190, 71], [200, 70], [208, 66], [205, 60], [196, 56], [186, 55], [176, 58], [170, 62], [172, 68]];
const beringD = 'M ' + BERINGIA.map(([lo, la]) => { const p = W(lo, la); return `${p.x} ${p.y}`; }).join(' L ') + ' Z';

export const BeringMap: React.FC<{ev: Ev; len: number; steppe?: boolean; trek?: boolean}> = ({ev, steppe, trek}) => (
  <HideMapShot keys={[{at: 0, lon: -175, lat: 63, z: 0.7}, {at: ev.zoom ?? 60, lon: -170, lat: 62, z: 0.95}, ...(trek ? [{at: ev.americas, lon: -160, lat: 60, z: 0.8}] : [])]} ice={() => 0}
    draw={(f) => {
      const k = ease01(f, ev.land, ev.land + 20);
      const steps: [number, number][] = trek
        ? [[158, 66], [166, 66], [174, 65.5], [182, 65], [190, 64.5], [198, 64], [206, 63], [213, 62], [219, 61], [224, 60]]
        : [[160, 66], [168, 66], [176, 65.5], [184, 65], [192, 64.5], [200, 64], [208, 63.5], [214, 63]];
      const walkK = ease01(f, ev.walk, ev.walk + (trek ? 80 : 50));
      return (<g>
        <path d={beringD} fill={steppe ? '#d9a441' : '#e6cda0'} stroke="#2a1a10" strokeWidth={10} strokeDasharray="28 16" strokeLinejoin="round" opacity={k} />
        {steppe && k > 0.5 && Array.from({length: 16}, (_, i) => { const p = W(174 + (i % 8) * 4, 59 + Math.floor(i / 8) * 6 + (i % 3)); return <path key={i} d={`M ${p.x} ${p.y} l -6 -22 M ${p.x + 8} ${p.y} l 0 -26 M ${p.x + 16} ${p.y} l 6 -20`} stroke="#b98c2a" strokeWidth={5} strokeLinecap="round" />; })}
        {steppe && [[184, 62, 0], [194, 60, 6], [178, 59, 12]].map(([lo, la, d], i) => {
          const p = pop(f, ev.mammoths + d, 30, 9);
          return <g key={i}><Cue f={f} at={ev.mammoths + d} name="pop_a" vol={0.16} />{p > 0 && <g transform={`translate(${W(lo, la).x} ${W(lo, la).y}) scale(${0.22 * p})`}><Bison f={f} id={`bb${i}`} /></g>}</g>;
        })}
        {steps.map(([lo, la], i) => {
          const p = W(lo, la);
          const show = walkK * steps.length > i;
          return show ? <g key={i}><Cue f={f} at={ev.walk + (i / steps.length) * (trek ? 80 : 50)} name="snowstep" vol={0.12} /><Foot x={p.x + (i % 2 ? 10 : -10)} y={p.y} rot={70} s={0.9} /></g> : null;
        })}
        <MapLabel f={f} at={ev.land} lon={128} lat={68} text="SIBERIA" size={80} />
        <MapLabel f={f} at={ev.land + 8} lon={-150} lat={67} text="ALASKA" size={80} />
        {ev.beringia !== undefined && <MapLabel f={f} at={ev.beringia} lon={-178} lat={60} text="BERINGIA" size={90} />}
        {trek && <Arrow f={f} at={ev.americas - 8} x1={W(-136, 60).x} y1={W(-136, 60).y} x2={W(-128, 52).x} y2={W(-128, 52).y} bend={-0.2} width={14} color="#ffe36b" />}
        {trek && <MapLabel f={f} at={ev.americas} lon={-146} lat={53} text="THE AMERICAS →" size={80} />}
      </g>);
    }}
    ui={(f) => (<g>
      {ev.dry !== undefined && <HandText f={f} at={ev.dry} x={960} y={170} text="WALK TO ALASKA!" size={100} rot={-3} color="#ffe36b" />}
      {ev.notbridge !== undefined && <Label f={f} at={ev.notbridge} x={1480} y={170} text="NOT A BRIDGE — A HUGE STEPPE" size={44} rot={2} />}
    </g>)} />
);

export const WinterShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.06 - 0.05 * (f / len), cx: 960, cy: 560}}>
      <Tundra f={f} len={len} kind="taiga" />
      {Array.from({length: 6}, (_, i) => {
        const ph = ((f * (9 + i) + i * 420) % 2700) - 400;
        return <path key={i} d={`M ${ph} ${300 + i * 110} q 120 -40 240 0 q 60 20 120 -10`} fill="none" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.75 * ease01(f, ev.wind, ev.wind + 20)} />;
      })}
      {[[520, 860, 0.36], [760, 850, 0.32], [920, 870, 0.3]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + f * 0.9} ${y}) scale(${s * 1.6})`}><Reindeer f={f + i * 9} id={`win${i}`} walk calf={i === 2} /></g>
      ))}
      <Label f={f} at={ev.winters} x={420} y={170} text="LONG, DARK, BRUTAL WINTERS" size={48} rot={-2} fill="#bfe6ff" />
      <Label f={f} at={ev.summers} x={1440} y={170} text="SHORT SUMMERS" size={48} rot={2} fill="#ffe36b" />
      <Label f={f} at={ev.trees} x={1500} y={290} text="FEW TREES" size={48} rot={-1} />
      <HandText f={f} at={ev.wind} x={960} y={440} text="WIND. ALWAYS." size={96} rot={-3} />
    </ToonFrame>
  );
};

export const SpeciesShot: React.FC<{ev: Ev; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const grey = {skin: '#a7a29c', skinSh: '#8a857f', fur: '#7f7a74', furSh: '#66615c', hair: '#4a4641', beard: 'long' as const, spikes: 8};
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg />
      <path d="M -100 940 L 2100 946" stroke={INK} strokeWidth={7} />
      <HandText f={f} at={4} x={960} y={150} text="HUMAN SPECIES" size={90} rot={-2} color="#ffe36b" />
      {[0, 1, 2].map((i) => {
        const out = cl(f, ev.gone + i * 8, ev.gone + i * 8 + 14, 1, 0.25);
        return (
          <g key={i} opacity={out}>
            <g transform={`translate(${330 + i * 380} 930) scale(${0.62 - i * 0.04})`}><Caveman id={`sp${i}`} f={f + i * 5} look={{...grey, beard: i === 2 ? 'short' : 'long'}} point={0} mouth={0.05} spear={i !== 1} /></g>
            <Crossed f={f} at={ev.gone + i * 8 + 4} x={330 + i * 380} y={640} s={1.3} />
          </g>
        );
      })}
      <Label f={f} at={ev.neand} x={560} y={1010} text="NEANDERTHALS & OTHERS: GONE" size={46} rot={-1} />
      <g transform={`translate(1560 930) scale(${0.66 * pop(f, ev.us - 6)})`}><Caveman id="spUs" f={f} look={LOOKS[2]} point={pop(f, ev.us + 4)} mouth={0.25} /></g>
      <HandText f={f} at={ev.us} x={1560} y={300} text="ONLY US" size={110} rot={-4} color="#ffe36b" />
    </ToonFrame>
  );
};

export const NoFurShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.02 + 0.06 * (f / len), cx: 1250, cy: 520}}>
      <Tundra f={f} len={len} kind="river" />
      <HepuAt f={f} x={1330} y={1200} s={0.8} outfit="egypt" shiver={f < ev.invent ? 1 : 0.3} shockAt={ev.invent} />
      <Label f={f} at={ev.fur} x={420} y={260} text="NO FUR" size={60} rot={-3} />
      <Crossed f={f} at={ev.fur + 6} x={560} y={260} s={0.5} />
      <Label f={f} at={ev.blubber} x={440} y={400} text="NO BLUBBER" size={60} rot={2} />
      <Crossed f={f} at={ev.blubber + 6} x={630} y={400} s={0.5} />
      <Label f={f} at={ev.africa} x={460} y={560} text="ORIGIN: WARM AFRICA" size={52} rot={-2} fill="#ffd9a0" />
      <HandText f={f} at={ev.invent + 6} x={560} y={800} text="INVENT EVERYTHING!" size={100} rot={-4} color="#ffe36b" />
    </ToonFrame>
  );
};

/* ================= часть 3: одежда ================= */

export const NeedleShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const ex = 960 - 236 * 1.6, ey = 600;
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a" cam={{z: 1.02 + 0.1 * ease01(f, ev.eye - 10, ev.eye + 20), cx: ex + 200, cy: ey}}>
      <PaperBg tint="#efd9ae" />
      <HandText f={f} at={2} x={1300} y={170} text="INVENTION #1: CLOTHES" size={96} rot={-2} color="#ffe36b" />
      {/* «не просто шкура на плечах»: шкура падает и перечёркивается */}
      {f < ev.needles + 2 && pop(f, ev.notjust - 6) > 0 && (
        <g transform={`translate(960 ${-300 + 860 * pop(f, ev.notjust - 6, 30, 12)}) rotate(-8) scale(${1 - cl(f, ev.needles - 6, ev.needles + 2, 0, 1)})`} strokeLinejoin="round">
          <path d="M -260 -120 C -180 -170 180 -170 260 -120 L 300 -40 C 250 0 240 80 260 140 C 120 180 -120 180 -260 140 C -240 80 -250 0 -300 -40 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} />
          {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-200 + i * 56} ${-60 + (i % 2) * 70} q 14 22 2 44`} fill="none" stroke="#654324" strokeWidth={9} strokeLinecap="round" />)}
        </g>
      )}
      <Cue f={f} at={ev.notjust - 6} name="rustle" vol={0.2} />
      {f < ev.needles - 4 && <Crossed f={f} at={ev.notjust + 10} x={960} y={560} s={2} />}
      <Label f={f} at={ev.notjust} x={1500} y={330} text="NOT JUST A FUR ON YOUR BACK" size={40} rot={3} until={ev.needles - 4} />
      <Cue f={f} at={ev.needles} name="pop_b" vol={0.24} />
      {f >= ev.needles && <g transform={`translate(960 ${ey}) rotate(${-6 + 4 * Math.sin(f / 30)}) scale(${1.6 * pop(f, ev.needles, 30, 11)})`}><Needle /></g>}
      <Label f={f} at={ev.needles + 8} x={1100} y={800} text="BONE NEEDLE" size={52} rot={-2} />
      <Draw f={f} at={ev.eye} dur={28} d={`M ${ex - 300} ${ey + 260} C ${ex - 200} ${ey + 80} ${ex - 80} ${ey + 60} ${ex} ${ey} C ${ex + 60} ${ey - 40} ${ex + 40} ${ey - 160} ${ex + 160} ${ey - 220}`} color="#c97a45" width={9} outline />
      <Arrow f={f} at={ev.eye + 4} x1={ex - 220} y1={ey - 260} x2={ex - 20} y2={ey - 40} color="#ffe36b" />
      <HandText f={f} at={ev.eye + 8} x={ex - 260} y={ey - 300} text="A REAL EYE!" size={70} rot={-4} color="#ffe36b" />
      <Label f={f} at={ev.sinew} x={600} y={940} text="THREAD = ANIMAL SINEW" size={48} rot={2} fill="#ffd9a0" />
    </ToonFrame>
  );
};

export const DressShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const furOn = f >= ev.sewed + 6;
  const list: [string, number][] = [['HOODED PARKA', ev.parkas], ['TROUSERS', ev.trousers], ['MITTENS', ev.mittens], ['BOOTS', ev.boots], ['SEVERAL LAYERS', ev.layers]];
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 540}}>
      <Tundra f={f} len={len} kind="cliffs" />
      <HepuAt f={f} x={1340} y={1210} s={0.8} outfit={furOn ? 'fur' : 'egypt'} shiver={furOn ? 0 : 1} mood={furOn ? 'happy' : 'bored'} />
      <Cue f={f} at={ev.sewed + 4} name="pop_c" vol={0.28} />
      <Poof f={f} at={ev.sewed + 2} x={1340} y={700} s={1.2} />
      <g transform="translate(140 220) rotate(-2)">
        {pop(f, ev.sewed, 30, 12) > 0 && <path transform={`scale(${pop(f, ev.sewed, 30, 12)})`} d="M 0 0 L 620 -10 L 630 640 L 10 650 Z" fill="#f3e2bf" stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
        <Cue f={f} at={ev.sewed} name="card" vol={0.28} />
        {list.map(([t, a], i) => {
          const p = pop(f, a, 30, 12);
          return (
            <g key={t}>
              <Cue f={f} at={a} name="pencil" vol={0.18} />
              {p > 0 && <g opacity={Math.min(1, p * 2)}>
                <text x={110} y={92 + i * 118} fontFamily={HAND_FONT} fontWeight={700} fontSize={i === 4 ? 56 : 62} fill={i === 4 ? '#b8452f' : '#2a1408'}>{t}</text>
                <path d={`M 40 ${72 + i * 118} l 18 22 l 34 -44`} fill="none" stroke="#2f8a4f" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, p)} />
              </g>}
            </g>
          );
        })}
      </g>
    </ToonFrame>
  );
};

export const HairShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const lens = pop(f, ev.hollow - 8, 30, 11);
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.03, cx: 960, cy: 540}}>
      <Tundra f={f} len={len} kind="dawn" />
      <g transform="translate(560 1010) scale(1.3)"><Reindeer f={f} id="rd" /></g>
      <Label f={f} at={ev.reindeer} x={520} y={260} text="REINDEER" size={56} rot={-3} />
      {lens > 0 && (
        <g transform={`translate(1360 520) scale(${lens})`}>
          <Cue f={f} at={ev.hollow - 8} name="pop_a" vol={0.24} />
          <path d="M 240 240 L 400 420" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d="M 240 240 L 400 420" stroke="#8a5a2c" strokeWidth={30} strokeLinecap="round" />
          <circle r={330} fill="#f4fbff" stroke={INK} strokeWidth={14} />
          <circle r={300} fill="none" stroke="#bfe6ff" strokeWidth={10} />
          <g transform="rotate(-20)">
            <path d="M -260 -70 L 260 -70 L 260 70 L -260 70 Z" fill="#c9a26c" stroke={INK} strokeWidth={SW} />
            <path d="M -250 -34 L 250 -34 L 250 34 L -250 34 Z" fill="#fff8ea" stroke={INK} strokeWidth={5} />
            {Array.from({length: 7}, (_, i) => <circle key={i} cx={-200 + i * 66 + ((f / 2 + i * 9) % 20) - 10} cy={Math.sin(f / 8 + i) * 10} r={13} fill="#bfe6ff" stroke={INK} strokeWidth={3} />)}
          </g>
          <text x={0} y={250} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={50} fill="#2a1408">HOLLOW HAIR</text>
        </g>
      )}
      <HandText f={f} at={ev.air} x={1360} y={110} text="TRAPPED AIR = WARMTH" size={72} rot={-2} color="#ffe36b" />
      <Label f={f} at={ev.warmest} x={500} y={380} text="ONE OF THE WARMEST ON EARTH" size={42} rot={2} fill="#ffd9a0" />
    </ToonFrame>
  );
};

export const LiceShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#8a6238" vig="#2a1408" cam={{z: 1.02 + 0.05 * (f / len), cx: 960, cy: 560}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#8a6238" />
      {Array.from({length: 60}, (_, i) => <path key={i} d={`M ${random(`lfx${i}`) * 2100 - 90} ${random(`lfy${i}`) * 1200} q 12 24 2 48`} fill="none" stroke="#654324" strokeWidth={9} strokeLinecap="round" />)}
      <path d="M -100 760 C 400 720 1400 800 2100 740" fill="none" stroke="#f1e4c8" strokeWidth={10} strokeDasharray="34 26" />
      <JawBadge f={f} at={ev.jaw} n={1} x={1480} y={150} until={ev.lice + 40} />
      {f >= ev.lice && <g transform={`translate(${1000 + Math.sin(f / 14) * 30} ${540 + Math.cos(f / 11) * 14}) rotate(${Math.sin(f / 9) * 6}) scale(${1.5 * pop(f, ev.lice, 30, 9)})`}><Louse f={f} /></g>}
      <Cue f={f} at={ev.lice} name="boing" vol={0.2} />
      <Label f={f} at={ev.lice + 6} x={340} y={240} text="BODY LOUSE" size={56} rot={-3} />
      <Label f={f} at={ev.only} x={380} y={360} text="LIVES ONLY IN CLOTHES" size={44} rot={2} fill="#ffd9a0" />
      <IconPop f={f} at={ev.dna} x={1460} y={460} name="dna" s={1.4} label="DNA" />
      {f >= ev.eighty - 20 && <Counter f={f} a={ev.eighty - 20} b={ev.eighty + 4} from={0} to={80000} x={1400} y={760} fmt={(v) => `${Math.round(v / 1000) * 1000 >= 80000 ? '80,000+' : (Math.round(v / 1000)).toLocaleString('en-US') + ',000'}`} size={120} />}
      <HandText f={f} at={ev.eighty + 6} x={1400} y={860} text="YEARS AGO" size={64} />
      <HandText f={f} at={ev.older} x={720} y={960} text="CLOTHES ARE OLDER THAN THE BIG FREEZE" size={64} rot={-2} color="#ffe36b" />
    </ToonFrame>
  );
};

export const MittenShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const torn = pop(f, ev.torn, 30, 8);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.02 + 0.06 * (f / len), cx: 960, cy: 560}}>
      <NightBg f={f} len={len} wind={1} moon={false} />
      <HandText f={f} at={ev.life} x={960} y={170} text="LIFE OR DEATH" size={110} rot={-3} color="#ffe36b" />
      <g transform={`translate(960 640) rotate(${-8 + Math.sin(f / 10) * 3}) scale(1.5)`} strokeLinejoin="round">
        <path d="M -110 200 L -120 -40 C -130 -170 110 -190 110 -40 L 120 200 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} />
        <path d="M -116 -10 C -190 -30 -220 -140 -150 -160 C -110 -170 -100 -100 -110 -60 Z" fill="#8a6238" stroke={INK} strokeWidth={SW} />
        <path d="M -120 150 L 120 150 L 124 220 L -124 220 Z" fill="#f1e4c8" stroke={INK} strokeWidth={SW} />
        {torn > 0 && <g transform={`translate(10 -60) scale(${torn})`}>
          <path d="M -50 -10 L -30 -40 L 0 -20 L 20 -50 L 44 -10 L 30 30 L 0 20 L -30 40 Z" fill="#0d1530" stroke={INK} strokeWidth={6} />
          <path d="M -40 -30 l -20 -20 M 40 -30 l 18 -24 M 30 30 l 20 20" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </g>}
      </g>
      <Cue f={f} at={ev.torn} name="rustle" vol={0.22} />
      {torn > 0 && Array.from({length: 10}, (_, i) => {
        const k = ((f - ev.torn + i * 7) % 50) / 50;
        return <circle key={i} cx={1400 - k * 420 + i * 6} cy={480 + Math.sin(i) * 60 + k * 120} r={8} fill="#ffffff" stroke={INK} strokeWidth={2} opacity={1 - k} />;
      })}
      <Label f={f} at={ev.fingers} x={960} y={960} text="TORN MITTEN = LOST FINGERS" size={54} rot={-2} fill="#bfe6ff" />
    </ToonFrame>
  );
};

/* ================= часть 4: жильё и огонь ================= */

// куча костей мамонта (только кости, без живых мамонтов)
export const BonePile: React.FC = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={10} rx={300} ry={36} fill="#000" opacity={0.15} />
    {[[-200, -20, -10], [180, -24, 14], [-40, -6, 4]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M -90 0 L 90 0" stroke={INK} strokeWidth={40} /><path d="M -90 0 L 90 0" stroke="#efe2c2" strokeWidth={24} />
        {[-96, 96].map((xx) => <g key={xx}><circle cx={xx} cy={-12} r={20} fill="#efe2c2" stroke={INK} strokeWidth={6} /><circle cx={xx} cy={12} r={20} fill="#efe2c2" stroke={INK} strokeWidth={6} /></g>)}</g>
    ))}
    <path d="M -60 -60 C -80 -160 60 -200 110 -120 C 130 -80 110 -40 70 -30 L -40 -30 C -60 -34 -64 -48 -60 -60 Z" fill="#efe2c2" stroke={INK} strokeWidth={SW} />
    <ellipse cx={20} cy={-110} rx={16} ry={14} fill={INK} /><ellipse cx={-26} cy={-80} rx={12} ry={10} fill={INK} />
    {[-1, 1].map((sd) => <g key={sd}><path d={`M ${sd * 30} -40 C ${sd * 90} 0 ${sd * 200} -10 ${sd * 250} -110`} fill="none" stroke={INK} strokeWidth={34} /><path d={`M ${sd * 30} -40 C ${sd * 90} 0 ${sd * 200} -10 ${sd * 250} -110`} fill="none" stroke="#f7f1e0" strokeWidth={20} /></g>)}
  </g>
);

// новая хижина из костей (купол из челюстей и бивней-арок, не из ролика 1)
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

export const NoWoodShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 560}}>
      <Tundra f={f} len={len} kind="dawn" />
      <HandText f={f} at={ev.shelter} x={1300} y={190} text="PROBLEM #2: SHELTER" size={96} rot={-2} color="#ffe36b" />
      <Label f={f} at={ev.wood} x={1500} y={330} text="ALMOST NO WOOD" size={48} rot={3} />
      <HepuAt f={f} x={1500} y={1220} s={0.5} shockAt={ev.mammoths + 4} />
      {/* куча костей мамонта: череп, бивни, рёбра */}
      {pop(f, ev.mammoths - 6) > 0 && <g transform={`translate(640 1000) scale(${1.1 * pop(f, ev.mammoths - 6, 30, 9)})`}><BonePile /></g>}
      <Cue f={f} at={ev.mammoths - 6} name="thud" vol={0.24} />
      <HandText f={f} at={ev.mammoths + 2} x={640} y={420} text="...MAMMOTH BONES!" size={100} rot={-4} color="#fff4dc" />
    </ToonFrame>
  );
};

// кольцо из костей мамонтов (вид чуть сверху), детали появляются по очереди
export const RingShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const N = 30;
  const build = (i: number) => ev.circle + (ev.bones - ev.circle + 40) * (i / N);
  return (
    <ToonFrame f={f} bg="#e9dcc0" vig="#5a3a1a" cam={{z: 1.0 + 0.06 * (f / len), cx: 960, cy: 600}}>
      <Tundra f={f} len={len} kind="river" />
      <ellipse cx={960} cy={760} rx={640} ry={230} fill="#d9c7a0" stroke={INK} strokeWidth={6} />
      {Array.from({length: N}, (_, i) => {
        const a = (i / N) * Math.PI * 2 - Math.PI / 2;
        const x = 960 + Math.cos(a) * 600, y = 760 + Math.sin(a) * 210;
        const p = pop(f, build(i), 30, 10);
        if (p <= 0) return <Cue key={i} f={f} at={build(i)} name="thud" vol={0.08} />;
        const kind = i % 3;
        return (
          <g key={i} transform={`translate(${x} ${y - (1 - p) * 200}) scale(${0.8 + 0.2 * (y - 550) / 420})`}>
            {kind === 0 && <g><ellipse cx={0} cy={-40} rx={60} ry={52} fill="#efe2c2" stroke={INK} strokeWidth={6} /><circle cx={-20} cy={-50} r={12} fill={INK} /><circle cx={20} cy={-50} r={12} fill={INK} /><path d="M -10 -10 C -20 30 -60 30 -70 10 M 10 -10 C 20 30 60 30 70 10" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M -10 -10 C -20 30 -60 30 -70 10 M 10 -10 C 20 30 60 30 70 10" fill="none" stroke="#f7f1e0" strokeWidth={7} strokeLinecap="round" /></g>}
            {kind === 1 && <g><path d="M -70 0 C -60 -60 40 -90 80 -40" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M -70 0 C -60 -60 40 -90 80 -40" fill="none" stroke="#f7f1e0" strokeWidth={18} strokeLinecap="round" /></g>}
            {kind === 2 && <g><path d="M -60 0 C -60 -40 60 -40 60 0 L 40 -6 L 0 -20 L -40 -6 Z" fill="#e6d7b0" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M -50 -2 L -50 -50 M 50 -2 L 50 -50" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M -50 -2 L -50 -50 M 50 -2 L 50 -50" stroke="#efe2c2" strokeWidth={12} strokeLinecap="round" /></g>}
          </g>
        );
      })}
      <Label f={f} at={ev.kost} x={420} y={170} text="KOSTENKI, RUSSIA" size={52} rot={-3} />
      <Label f={f} at={ev.years} x={460} y={280} text="~25,000 YEARS AGO" size={46} rot={2} fill="#ffd9a0" />
      {f >= ev.bones && <Counter f={f} a={ev.bones} b={ev.sixty + 10} from={0} to={64} x={1450} y={230} fmt={(v) => `${Math.round(v)}`} size={170} />}
      <HandText f={f} at={ev.sixty + 6} x={1450} y={320} text="MAMMOTHS" size={70} />
      <Label f={f} at={ev.skulls} x={760} y={430} text="SKULLS" size={44} rot={-3} until={ev.jaw - 4} />
      <Label f={f} at={ev.jaws} x={960} y={420} text="JAWS" size={44} rot={2} until={ev.jaw - 4} />
      <Label f={f} at={ev.tusks} x={1160} y={430} text="TUSKS" size={44} rot={-2} until={ev.jaw - 4} />
      <JawBadge f={f} at={ev.jaw} n={2} x={960} y={440} />
      <HandText f={f} at={ev.one} x={960} y={1000} text="ONE BUILDING = 64 MAMMOTHS" size={78} rot={-2} color="#ffe36b" />
    </ToonFrame>
  );
};

export const UkraineShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const hide = ease01(f, ev.hides, ev.hides + 20);
  const pit = pop(f, ev.pits, 30, 11);
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.04 + 0.04 * (f / len), cx: 900, cy: 620}}>
      <Tundra f={f} len={len} kind="cliffs" />
      <g transform="translate(760 900)">
        <BoneDome />
        <Cue f={f} at={ev.hides} name="rustle" vol={0.22} />
        {hide > 0 && <path d="M -270 0 C -270 -230 270 -230 270 0 Z" fill="#a8763f" stroke={INK} strokeWidth={SW} strokeLinejoin="round" opacity={hide} transform={`translate(0 ${-(1 - hide) * 120}) scale(${0.9 + 0.1 * hide})`} />}
        {hide > 0.9 && <path d="M -50 0 C -50 -90 50 -90 50 0 Z" fill="#2a1408" stroke={INK} strokeWidth={6} />}
        {hide > 0.9 && Array.from({length: 6}, (_, i) => <path key={i} d={`M ${-200 + i * 80} -60 q 20 30 0 50`} fill="none" stroke="#7a5228" strokeWidth={8} strokeLinecap="round" />)}
      </g>
      <Label f={f} at={ev.ukraine} x={420} y={170} text="UKRAINE" size={56} rot={-3} />
      <Label f={f} at={ev.round} x={460} y={280} text="ROUND HUTS OF MAMMOTH BONE" size={42} rot={2} />
      {pit > 0 && (
        <g transform={`translate(1480 930) scale(${pit})`}>
          <ellipse cx={0} cy={0} rx={230} ry={70} fill="#5a4a3a" stroke={INK} strokeWidth={SW} />
          <ellipse cx={0} cy={6} rx={190} ry={50} fill="#bfe0ee" stroke={INK} strokeWidth={5} />
          {[-90, 0, 90].map((x, i) => <path key={i} d={`M ${x - 40} 10 C ${x - 30} -30 ${x + 30} -30 ${x + 40} 10 Z`} fill="#b8452f" stroke={INK} strokeWidth={5} />)}
        </g>
      )}
      <Cue f={f} at={ev.pits} name="plop" vol={0.2} />
      <Label f={f} at={ev.meat} x={1480} y={760} text="MEAT PIT" size={48} rot={-2} />
      <HandText f={f} at={ev.freezer} x={1480} y={500} text="NATURAL FREEZER!" size={84} rot={-4} color="#bfe6ff" />
    </ToonFrame>
  );
};

export const FireStartShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const strikes = [ev.strike, ev.strike + 14, ev.strike + 28, ev.sparks];
  const lastHit = strikes.filter((s) => f >= s).pop();
  const swing = strikes.reduce((acc, s) => acc + (f >= s - 8 && f < s ? (f - s + 8) / 8 : 0), 0);
  const flame = ease01(f, ev.grass + 6, ev.grass + 30);
  return (
    <ToonFrame f={f} bg="#2a1a14" vig="#0a0504" cam={{z: 1.04 + 0.05 * (f / len), cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2a1a14" />
      <ellipse cx={960} cy={980} rx={900} ry={160} fill="#3a2a20" />
      <HandText f={f} at={2} x={960} y={150} text="THEN CAME FIRE" size={96} rot={-2} color="#ffe36b" />
      {/* трава-гнездо */}
      <g transform="translate(960 900)">
        {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${-160 + i * 19} 30 q ${(i % 2 ? 1 : -1) * 30} -40 ${(i % 3 - 1) * 40} -90`} fill="none" stroke="#c9a14a" strokeWidth={9} strokeLinecap="round" />)}
        {flame > 0 && <g transform={`scale(${flame * 0.9})`}>
          <path d={`M 0 ${-260 + Math.sin(f / 3) * 10} C 80 -170 120 -90 90 -20 C 60 20 -60 20 -90 -20 C -120 -90 -70 -150 -40 -190 C -20 -140 -10 -140 0 ${-260 + Math.sin(f / 3) * 10} Z`} fill="#f08a3a" stroke={INK} strokeWidth={7} />
          <path d={`M 10 ${-170 + Math.sin(f / 2.5) * 8} C 60 -110 70 -50 40 -14 L -40 -14 C -64 -60 -30 -110 10 ${-170 + Math.sin(f / 2.5) * 8} Z`} fill="#ffd24a" />
        </g>}
      </g>
      <Cue f={f} at={ev.grass + 6} name="rustle" vol={0.2} />
      {/* кремень и пирит */}
      <g transform={`translate(${760 + swing * 60} ${520 - swing * 40}) rotate(${-20 + swing * 18})`}>
        <path d="M -90 -40 L 60 -70 L 110 0 L 40 60 L -80 40 Z" fill="#8e9aa3" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -40 -30 L 20 -46 M -20 10 L 50 -4" stroke="#c4ccd2" strokeWidth={6} strokeLinecap="round" />
      </g>
      <g transform="translate(1180 580)">
        <path d="M -100 -50 C -60 -100 80 -100 110 -40 C 130 20 80 70 0 70 C -80 70 -130 10 -100 -50 Z" fill="#c9a23a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {[[-40, -30], [20, -50], [50, 10], [-20, 20]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} l 24 -6 l -6 24 Z`} fill="#f2d36a" stroke={INK} strokeWidth={3} />)}
      </g>
      {strikes.map((s, i) => <Cue key={i} f={f} at={s} name="tick" vol={0.3} />)}
      {lastHit !== undefined && f - lastHit < 18 && Array.from({length: 14}, (_, i) => {
        const k = (f - lastHit) / 18, a = -0.6 + random(`spk${i}${lastHit}`) * 1.8;
        return <circle key={i} cx={1000 + Math.cos(a + Math.PI / 2) * 30 * i * k} cy={560 + Math.sin(a + Math.PI / 2) * 22 * i * k + 200 * k * k} r={7 * (1 - k) + 2} fill="#ffe36b" stroke="#f08a3a" strokeWidth={2} />;
      })}
      <Label f={f} at={ev.flint} x={560} y={340} text="FLINT" size={52} rot={-3} />
      <Label f={f} at={ev.pyrite} x={1380} y={380} text="PYRITE" size={52} rot={3} fill="#ffe36b" />
      <Label f={f} at={ev.grass} x={1380} y={980} text="DRY GRASS" size={46} rot={-2} />
    </ToonFrame>
  );
};

export const BoneFireShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const {fps} = useVideoConfig();
  const toss = ease01(f, ev.bones - 14, ev.bones + 4);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.04 + 0.04 * (f / len), cx: 960, cy: 620}}>
      <NightBg f={f} len={len} glow={1} />
      <g transform="translate(960 960) scale(1.05)"><Campfire f={f} bones size={1.1 + 0.15 * ease01(f, ev.bones, ev.bones + 20)} /></g>
      <HandText f={f} at={ev.what} x={960} y={180} text="WHAT TO BURN?" size={96} rot={-3} />
      <g transform="translate(400 1060) scale(0.6)"><Caveman id="bfc" f={f} look={LOOKS[0]} point={0.6 * (1 - toss)} mouth={0.2} spear={false} hold={toss < 1 ? <g transform="rotate(30)"><path d="M -60 0 L 60 0" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -60 0 L 60 0" stroke="#efe2c2" strokeWidth={20} strokeLinecap="round" /></g> : undefined} /></g>
      {toss > 0 && toss < 1 && <g transform={`translate(${500 + toss * 420} ${640 - Math.sin(toss * Math.PI) * 260 + toss * 260}) rotate(${toss * 540})`}><path d="M -60 0 L 60 0" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M -60 0 L 60 0" stroke="#efe2c2" strokeWidth={20} strokeLinecap="round" /></g>}
      <Cue f={f} at={ev.bones + 4} name="plop" vol={0.22} />
      <HepuAt f={f} x={1580} y={1260} s={0.55} mood="happy" shockAt={ev.jaw3} />
      <Label f={f} at={ev.bones} x={1500} y={300} text="BONES!" size={60} rot={3} />
      <Label f={f} at={ev.fat} x={420} y={300} text="BONES = FAT = FUEL" size={50} rot={-2} fill="#ffd9a0" />
      <JawBadge f={f} at={ev.jaw3} n={3} x={960} y={420} until={ev.skeletons + 60} />
      <HandText f={f} at={ev.skeletons} x={960} y={560} text="HEATED BY DINNER" size={92} rot={-3} color="#ffe36b" />
    </ToonFrame>
  );
};

export const LampShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const {fps} = useVideoConfig();
  const lit = ease01(f, ev.lamps - 6, ev.lamps + 14);
  return (
    <ToonFrame f={f} bg="#120a08" vig="#000000" cam={{z: 1.08 - 0.06 * (f / len), cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#1d120c" />
      <defs><radialGradient id="lampG" cx="0.5" cy="0.6" r="0.5"><stop offset="0" stopColor="#ffb860" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb860" stopOpacity="0" /></radialGradient></defs>
      {/* рёбра хижины изнутри */}
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-80 + i * 260} 1200 C ${-40 + i * 250} 600 ${700 + i * 40} 120 960 60`} fill="none" stroke={INK} strokeWidth={40} />)}
      {Array.from({length: 9}, (_, i) => <path key={`b${i}`} d={`M ${-80 + i * 260} 1200 C ${-40 + i * 250} 600 ${700 + i * 40} 120 960 60`} fill="none" stroke="#6b5a44" strokeWidth={24} />)}
      <ellipse cx={960} cy={760} rx={1000} ry={700} fill="url(#lampG)" opacity={lit} />
      <path d="M -200 1300 L -200 900 C 400 870 1500 880 2200 900 L 2200 1300 Z" fill="#3a2a1c" stroke={INK} strokeWidth={6} />
      <g transform="translate(960 900) scale(1.4)"><StoneLamp f={f} /></g>
      <Cue f={f} at={ev.lamps} name="plink" vol={0.2} />
      <HepuAt f={f} x={1560} y={1280} s={0.5} mood="happy" />
      <Label f={f} at={ev.lamps + 6} x={520} y={260} text="STONE LAMP" size={56} rot={-3} />
      <Label f={f} at={ev.fat} x={540} y={380} text="FUEL: ANIMAL FAT" size={46} rot={2} fill="#ffd9a0" />
      <HandText f={f} at={ev.nights} x={960} y={150} text="LONG WINTER NIGHTS" size={80} rot={-2} color="#ffe36b" />
    </ToonFrame>
  );
};
