// Ролик 3 — часть 3: первая пирамида, Хуфу, стройка, мокрый песок, «не рабы», посёлок строителей, бригады.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, cl} from '../HepuTest';
import {Cue, ease01, pop, Counter, JawBadge} from '../kit';
import {Ev, mix} from '../en01/shots1';
import {Sil, Glow, Rays} from '../en02/light';
import {walkX} from '../en02/people';
import {EgX as ChalkX} from './stage';
import {EG, GreatPyramid, StepPyramid, Block, Sledge, Palm, Jar, Torch, Village, SkyT, FarNile, Ground, PAL} from './egypt';
import {EgFrame, Outdoor, P, Hp, Hall, Split, PapyrusBg, Write, Gold, lightOf, torchLight, Lamp, Scroll, Dust, Frame, Hiero, Bread, BeerJar, Bone, Chisel, Mallet, RopeCoil, EgArm} from './stage';
import {Crowned, PyramidBuild} from './s12';
import {G, Basket} from './props3';

type Sh = {at: string | 0; n?: number; name: string; el: (e: (p: string, n?: number, off?: number) => number, len: number) => React.ReactNode};

const Fire: React.FC<{f: number; x: number; y: number; s?: number}> = ({f, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-40 + i * 40} 0 C ${-60 + i * 40} ${-60 - Math.sin(f / 3 + i) * 14} ${-20 + i * 40} ${-110 - Math.sin(f / 2.6 + i) * 18} ${-20 + i * 40 + Math.sin(f / 4 + i) * 8} ${-150} C ${10 + i * 40} ${-100} ${20 + i * 40} ${-50} ${0 + i * 40} 0 Z`} fill={['#ff8a3a', '#ffb347', '#ffd870'][i]} stroke={INK} strokeWidth={4} />)}
    {[-50, 0, 50].map((xx, i) => <rect key={i} x={xx - 50} y={-6} width={100} height={18} rx={8} fill="#6a4a26" stroke={INK} strokeWidth={4} transform={`rotate(${(i - 1) * 14} ${xx} 0)`} />)}
  </g>
);

/* ---------- кадры ---------- */

export const P3NotGreat: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p3n" horizon={620} />
      <GreatPyramid cx={1200} base={780} w={980} h={560} casing={false} />
      <Hp f={f} x={420} y={1060} s={0.62} act="point" />
      <ChalkX f={f} at={ev.great} x={1240} y={520} s={2.2} />
      <Write f={f} at={4} x={1200} y={140} text="the very first pyramid?" size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

export const P3Saqqara: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Rays f={f} x={1500} y={560} ang={160} spread={40} len={1900} n={6} c="#ffe0a0" k={0.1} />
      <Outdoor f={f} t="sunset" id="p3s" horizon={640} pyr={false} />
      <StepPyramid cx={900} base={820} w={1100} h={520} />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 13} id={`sq${i}`} x={300 + i * 90} y={940 + i * 10} s={0.22} look={[EG.w1, EG.scribe, EG.w2][i]} act="idle" />)}
      <Gold f={f} at={6} x={1500} y={170} text="SAQQARA" size={100} />
      <Write f={f} at={20} x={1500} y={270} text="the step pyramid" size={60} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// Джосер и Имхотеп с чертежом
export const P3Djoser: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const open = ease01(f, ev.imh, ev.imh + 14);
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 950}], 0.4)} bg="#3a2a1a">
      <Hall f={f} id="p3d" wall="#c09468" floor="#5a3e28" />
      <P f={f} id="djoser" x={560} y={1000} s={0.72} look={{...EG.boss, hair: '#1a1210', beard: 'long'}} act="idle" facing={1} crown="double" />
      
      <P f={f} id="imhotep" x={1360} y={1000} s={0.72} look={EG.scribe} act="point" facing={-1} />
      {/* чертёж на подставке */}
      <g transform="translate(960 760)">
        <rect x={-10} y={0} width={20} height={240} fill="#6a4a26" stroke={INK} strokeWidth={4} />
        <rect x={-200 * open} y={-170} width={400 * open + 1} height={200} fill="#efdcaa" stroke={INK} strokeWidth={6} />
        {open > 0.6 && [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-120 + i * 18} y={-20 - (i + 1) * 22} width={240 - i * 36} height={22} fill="none" stroke="#8a2a1a" strokeWidth={4} />)}
      </g>
      <Cue f={f} at={ev.imh} name="rustle" vol={0.14} />
      <Write f={f} at={2} x={560} y={180} text="pharaoh Djoser" size={64} color="#fff4dc" halo="#3a2410" />
      <Write f={f} at={ev.imh + 4} x={1360} y={180} text="architect Imhotep" size={64} color="#ffd45a" halo="#3a2410" />
    </EgFrame>
  );
};

// шесть ярусов вырастают один за другим
export const P3Stack: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const n = Math.min(6, Math.floor(cl(f, 4, len - 20, 0, 6.99)) + 1);
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p3k" horizon={600} pyr={false} />
      <g>
        {Array.from({length: n}, (_, i) => {
          const at = 4 + (i * (len - 24)) / 6, k = ease01(f, at, at + 8);
          const w = 1300 * (1 - i * 0.14), h = 80;
          return <g key={i} transform={`translate(0 ${-(1 - k) * 60})`} opacity={k}>
            <Block x={960 - 40} y={940 - i * h} w={w} h={h} d={0.05} />
          </g>;
        })}
      </g>
      {Array.from({length: 6}, (_, i) => <Cue key={i} f={f} at={4 + (i * (len - 24)) / 6 + 6} name="thud" vol={0.13} />)}
      <Counter f={f} a={4} b={len - 20} from={1} to={6} x={1600} y={260} fmt={(v) => `${Math.round(v)} / 6`} size={110} tick={9999} />
      <Write f={f} at={6} x={600} y={200} text="six stone platforms" size={66} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

export const P3Khufu: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 760, y: 520, r: 900}, {x: 1600, y: 300, r: 500}], 0.4)} bg="#3a2a1a">
      <Hall f={f} id="p3h" wall="#b48a60" floor="#5a3e28" />
      <g transform="translate(760 940)"><path d="M -150 0 L -150 -300 L -110 -300 L -110 -160 L 110 -160 L 110 -300 L 150 -300 L 150 0 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} /></g>
      <P f={f} id="khufu" x={760} y={990} s={0.74} look={{...EG.prince, beard: 'short'}} acts={[[0, 'idle'], [ev.big, 'point']]} facing={1} crown="nemes" />
      
      <Gold f={f} at={4} x={1400} y={200} text="KHUFU" size={110} />
      <Write f={f} at={ev.big} x={1400} y={330} text="...much bigger!" size={70} color="#ffd45a" halo="#3a2410" />
    </EgFrame>
  );
};

// размер: ступенчатая пирамида против контура Великой
export const P3Compare: React.FC<{ev: Ev; len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 6, 30);
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="p3c" />
      <path d="M 100 900 L 1820 900" stroke={INK} strokeWidth={8} />
      <g transform="translate(-250 80) scale(0.62)"><StepPyramid cx={900} base={1320} w={1100} h={520} /></g>
      <g opacity={k}><path d={`M 900 900 L ${1320} ${900 - 820 * k} L 1740 900 Z`} fill="#f1d7a0" stroke={INK} strokeWidth={SW} /><path d={`M ${1320} ${900 - 820 * k} L 1740 900 L 1380 900 Z`} fill="#c99f62" stroke={INK} strokeWidth={6} /></g>
      <Cue f={f} at={6} name="swish" vol={0.14} />
      <Write f={f} at={4} x={310} y={980} text="Djoser · 62 m" size={54} rot={0} sound={false} />
      <Write f={f} at={24} x={1320} y={980} text="Khufu · 146 m" size={54} rot={0} sound={false} />
    </EgFrame>
  );
};

// Гиза, рассвет: разметка верёвками
export const P3Giza: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, len - 10);
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Rays f={f} x={330} y={300} ang={25} spread={50} len={1900} n={7} c="#fff1c4" k={0.12} />
      <Outdoor f={f} t="dawn" id="p3g" horizon={560} pyr={false} />
      {/* квадрат основания: колышки и натянутая верёвка */}
      {[[400, 980], [1520, 980], [1300, 720], [620, 720]].map(([x, y], i, a) => {
        const [nx, ny] = a[(i + 1) % 4];
        const kk = cl(k, i / 4, (i + 1) / 4, 0, 1);
        return <g key={i}><path d={`M ${x} ${y} L ${x + (nx - x) * kk} ${y + (ny - y) * kk}`} stroke="#c8402a" strokeWidth={6} strokeDasharray="20 8" /><rect x={x - 6} y={y - 40} width={12} height={44} fill="#6a4a26" stroke={INK} strokeWidth={3} /></g>;
      })}
      <P f={f} id="sv1" x={360} y={1000} s={0.42} look={EG.scribe} act="point" facing={1} />
      <P f={f} id="sv2" x={1580} y={1000} s={0.42} look={EG.w2} act="work" facing={-1} />
      <Gold f={f} at={4} x={960} y={190} text="≈ 2560 BC" size={100} />
    </EgFrame>
  );
};
export const P3GizaWide: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <PyramidBuild f={f} id="p3gw" built={0.14} t="noon" />
      <Gold f={f} at={4} x={1460} y={170} text="GIZA" size={110} />
    </EgFrame>
  );
};

// вид сверху: блоки заполняют основание, счётчик до 2 миллионов
export const P3Blocks: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const N = 15 * 9;
  const k = ease01(f, 2, len - 4);
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#ecd096">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#ecd096" />
      {Array.from({length: Math.floor(N * k)}, (_, i) => { const c = i % 15, r = Math.floor(i / 15); return <g key={i}><rect x={420 + c * 72} y={200 + r * 72} width={68} height={68} fill="#f1d7a0" stroke={INK} strokeWidth={4} /><path d={`M ${420 + c * 72 + 68} ${200 + r * 72 + 4} l 0 64 l -64 0`} stroke="#c99f62" strokeWidth={6} fill="none" /></g>; })}
      <Counter f={f} a={2} b={len - 4} from={0} to={2300000} x={960} y={130} fmt={(v) => `${Math.round(v).toLocaleString('en-US')}`} size={110} tick={9999} />
      <Write f={f} at={8} x={960} y={1010} text="more than two million blocks" size={64} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// пирамида растёт: 20 лет
export const P3Years: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 0, len - 4);
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p3y" horizon={640} pyr={false} />
      <GreatPyramid cx={960} base={860} w={1100} h={640} built={0.15 + 0.8 * k} t="sunset" />
      <Counter f={f} a={0} b={len - 4} from={1} to={20} x={1640} y={250} fmt={(v) => `year ${Math.round(v)}`} size={90} tick={9999} />
    </EgFrame>
  );
};

// стол: железо, колесо, блок — перечёркнуты
const IronSword = () => <g><path d="M -10 -160 L 10 -160 L 10 40 L -10 40 Z" fill="#8e9aa3" stroke={INK} strokeWidth={5} /><rect x={-40} y={40} width={80} height={16} fill="#6a4a26" stroke={INK} strokeWidth={4} /><rect x={-8} y={56} width={16} height={60} fill="#6a4a26" stroke={INK} strokeWidth={4} /></g>;
const Wheel = () => <g><circle r={100} fill="none" stroke="#8a5a2c" strokeWidth={22} /><circle r={100} fill="none" stroke={INK} strokeWidth={4} /><circle r={18} fill="#6a4a26" stroke={INK} strokeWidth={4} />{[0, 45, 90, 135].map((a) => <path key={a} d="M -96 0 L 96 0" stroke="#8a5a2c" strokeWidth={12} transform={`rotate(${a})`} />)}</g>;
const Pulley = () => <g><path d="M 0 -150 L 0 -60" stroke={INK} strokeWidth={8} /><circle cy={0} r={60} fill="#a87a44" stroke={INK} strokeWidth={6} /><circle cy={0} r={12} fill={INK} /><path d="M -60 0 L -60 140 M 60 0 L 60 100" stroke="#c4a46c" strokeWidth={8} /><rect x={30} y={100} width={60} height={50} fill="#e9cf96" stroke={INK} strokeWidth={4} /></g>;
export const P3NoTools: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const items: [React.ReactNode, number, string][] = [[<IronSword />, ev.iron, 'iron'], [<Wheel />, ev.wheels, 'wheels'], [<Pulley />, ev.pulleys, 'pulleys']];
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 560, r: 1100}], 0.35)} bg="#5a3a22">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#7a5232" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M -200 ${i * 100} L 2200 ${i * 100 + 20}`} stroke="#6a4428" strokeWidth={6} />)}
      {items.map(([el, at, t], i) => <g key={t}>
        {pop(f, at - 6) > 0 && <g transform={`translate(${420 + i * 540} 520) scale(${1.3 * pop(f, at - 6)})`}>{el}</g>}
        <Cue f={f} at={at - 6} name="plop" vol={0.12} />
        <ChalkX f={f} at={at + 6} x={420 + i * 540} y={520} s={2} />
        <Write f={f} at={at} x={420 + i * 540} y={860} text={`no ${t}`} size={70} color="#fff4dc" halo="#3a2410" rot={0} sound={false} />
      </g>)}
    </EgFrame>
  );
};

// крупно: медное зубило и деревянная колотушка — сколы; затем бухта верёвки
export const P3Copper: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const hit = Math.max(0, Math.sin(f / 4));
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#ecd096">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e9cf96" />
      <path d="M -200 560 L 2200 560 L 2200 1300 L -200 1300 Z" fill="#f8e6bc" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${random(`cpx${i}`) * 1900} ${600 + random(`cpy${i}`) * 400} l 20 6`} stroke="#c4a46c" strokeWidth={5} strokeLinecap="round" />)}
      {/* 27.11: инструменты в руках (предметы не висят в воздухе) */}
      <EgArm from={[200, 1300]} to={[700, 470]} w={120}><g transform="rotate(20)"><Chisel s={2.4} /></g></EgArm>
      <EgArm from={[1500, -200]} to={[980 + hit * 30, 300 + hit * 50]} w={120}><g transform={`rotate(${-50 + hit * 30})`}><Mallet s={2} /></g></EgArm>
      {Array.from({length: 6}, (_, i) => { const k = ((f + i * 5) % 20) / 20; return <circle key={i} cx={740 + Math.cos(i * 1.3) * k * 160} cy={660 - Math.abs(Math.sin(i * 1.3)) * k * 140} r={8} fill="#f8e6bc" stroke={INK} strokeWidth={3} opacity={1 - k} />; })}
      {[0, 1, 2].map((i) => <Cue key={i} f={f} at={6 + i * 25} name="stone" vol={0.1} />)}
      {pop(f, ev.ropes - 4) > 0 && <g transform={`translate(1460 820) scale(${2 * pop(f, ev.ropes - 4)})`}><RopeCoil x={0} y={0} /></g>}
      <Cue f={f} at={ev.ropes - 4} name="rustle" vol={0.12} />
      <Write f={f} at={16} x={760} y={160} text="copper tools" size={74} color="#2a1408" halo="#fff4dc" />
      <Write f={f} at={ev.ropes} x={1460} y={420} text="ropes" size={74} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// низкий ракурс: полозья салазок по песку
export const P3Runners: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <SkyT f={f} t="sunset" id="p3r" />
      <Ground t="sunset" y={560} id="p3r" />
      <g transform="translate(1100 940) scale(2.2)"><Sledge x={0} y={0} w={320} /></g>
      <path d="M 0 860 C 300 840 500 830 520 820" stroke="#6a4a24" strokeWidth={14} fill="none" />
      <Write f={f} at={4} x={420} y={240} text="wooden sledges" size={74} color="#fff4dc" halo="#5a2a40" />
    </EgFrame>
  );
};

// много людей: широкий план, бригады на пандусе
export const P3Crowd: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const lk = [EG.w1, EG.w2, EG.w3, EG.w4];
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p3w" horizon={500} />
      <GreatPyramid cx={1200} base={760} w={1100} h={600} built={0.5} />
      <path d="M 100 1000 L 520 1000 L 1080 640 L 900 640 Z" fill="#d9b67a" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 3}, (_, r) => Array.from({length: 6}, (_, i) => { const t = (i + r * 0.5) / 7; const x = 200 + t * 780 + r * 60, y = 990 - t * 340 - r * 6; return <P key={`${r}${i}`} f={f + i * 7 + r * 3} id={`cr${r}${i}`} x={x} y={y} s={0.16} look={lk[(i + r) % 4]} act="work" facing={1} />; }))}
      {Array.from({length: 14}, (_, i) => <P key={`g${i}`} f={f + i * 5} id={`gr${i}`} x={1000 + (i % 7) * 120} y={980 + Math.floor(i / 7) * 60} s={0.2} look={lk[i % 4]} act={i % 3 ? 'work' : 'idle'} facing={-1} />)}
      <Write f={f} at={4} x={560} y={200} text="...and a LOT of people" size={76} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// бригада тянет салазки (средний план, профиль)
export const P3Drag: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const lk = [EG.w1, EG.w2, EG.w3];
  const x = (i: number) => walkX(900 - i * 10 + i * 150, f, 0.5, -1);
  const sx = x(2) + 420;
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Outdoor f={f} t="dawn" id="p3dr" horizon={520} />
      <Sledge x={sx} y={1000} w={330} />
      {lk.map((_, i) => <path key={i} d={`M ${sx - 240} 960 Q ${(x(i) + sx) / 2} 840 ${x(i) + 30} 780`} fill="none" stroke="#6a4a24" strokeWidth={9} />)}
      {lk.map((l, i) => <P key={i} f={f + i * 9} id={`dr${i}`} x={x(i)} y={1000} s={0.5} look={l} act="walk" facing={-1} />)}
      {[0, 1].map((i) => <Cue key={i} f={f} at={10 + i * 40} name="rustle" vol={0.1} />)}
    </EgFrame>
  );
};

// крупно: вода льётся на песок перед полозьями
export const P3Water: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const wet = ease01(f, 10, 50);
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#ecd096">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e6c58a" />
      <ellipse cx={760} cy={900} rx={420 * wet + 1} ry={110 * wet + 1} fill="#b8925a" opacity={0.7} />
      <g transform="translate(1300 940) scale(2.6)"><Sledge x={0} y={0} w={300} /></g>
      <EgArm from={[-200, 120]} to={[560, 330]} w={130}><g transform="translate(110 40) rotate(-110)"><Jar x={0} y={0} s={2.6} /></g></EgArm>
      {Array.from({length: 14}, (_, i) => { const k = ((f + i * 3) % 18) / 18; return <circle key={i} cx={640 + Math.sin(i) * 20 - k * 30} cy={460 + k * 440} r={10 - k * 3} fill="#9fd4f0" stroke="#3a7aa0" strokeWidth={2} />; })}
      <Cue f={f} at={6} name="splash" vol={0.14} />
      <Write f={f} at={8} x={1300} y={200} text="pour water on the sand" size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// сухо против мокро
export const P3WetDry: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 14, 50);
  const side = (wet: boolean) => (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill={wet ? '#dfe8e0' : '#f2e2c0'} />
      <path d="M -200 760 L 2200 760 L 2200 1300 L -200 1300 Z" fill={wet ? '#a8845a' : '#e6c58a'} stroke={INK} strokeWidth={SW} />
      <g transform={`translate(${(wet ? 1440 : 480) + (wet ? 200 * k : 20 * Math.sin(f / 2) * (1 - k * 0.8))} 760)`}><Sledge x={0} y={0} w={260} /></g>
      {!wet && <path d={`M ${250} 760 C 280 ${700 - 30 * k} 330 ${690 - 30 * k} 360 760 Z`} fill="#e6c58a" stroke={INK} strokeWidth={5} />}
      <Write f={f} at={wet ? 10 : 2} x={wet ? 1440 : 480} y={260} text={wet ? 'wet: it slides!' : 'dry: it digs in'} size={66} color={wet ? '#2a6a4a' : '#8a2a1a'} halo="#fff4dc" rot={0} />
    </g>
  );
  return (
    <EgFrame f={f} light={null} bg="#f2e2c0">
      <Split id="p3wd" left={side(false)} right={side(true)} />
      <Cue f={f} at={14} name="swish" vol={0.14} />
    </EgFrame>
  );
};

// настенная роспись: колосс на салазках, человек льёт воду (плоский египетский рисунок)
export const P3Painting: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const fig = (x: number, y: number, s: number, c: string, i: number) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round">
    <circle cx={0} cy={-150} r={18} /><path d="M -14 -132 L 14 -132 L 18 -70 L -18 -70 Z" /><path d="M -18 -70 L 18 -70 L 22 -30 L -22 -30 Z" fill="#f4ead2" /><path d="M -10 -30 L -24 0 M 10 -30 L 20 0" fill="none" stroke={c} strokeWidth={10} /><path d="M 14 -124 L 50 -110" fill="none" stroke={c} strokeWidth={9} />
  </g>;
  return (
    <EgFrame f={f} light={torchLight([{x: 1200, y: 520, r: 900}, {x: 300, y: 600, r: 500}], 0.5)} bg="#3a2a1a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#d8b888" />
      {/* 26.11: рамка росписи, звёздная полоса, трещины и осыпавшаяся штукатурка, пол гробницы */}
      <rect x={-200} y={-200} width={2400} height={380} fill="#1e3466" />
      {Array.from({length: 22}, (_, i) => <path key={`s${i}`} d="M 0 -12 L 3 -3 L 12 0 L 3 3 L 0 12 L -3 3 L -12 0 L -3 -3 Z" fill="#e8c050" transform={`translate(${i * 90 + 20} ${60 + (i % 2) * 60})`} />)}
      {[[260, 300], [1700, 420], [900, 860]].map(([x, y], i) => <path key={`pl${i}`} d={`M ${x} ${y} c 40 -20 90 -10 110 20 c 20 40 -30 60 -70 50 c -40 -6 -70 -40 -40 -70 Z`} fill="#c0a070" stroke="#8a6a48" strokeWidth={3} />)}
      {[[600, 180], [1500, 180]].map(([x, y], i) => <path key={`ck${i}`} d={`M ${x} ${y} l 20 80 l -16 60 l 26 90 l -10 80`} stroke="#8a6a48" strokeWidth={4} fill="none" />)}
      <path d="M -200 900 L 2200 900 L 2200 1300 L -200 1300 Z" fill="#6a4a30" />
      <path d="M -200 180 L 2200 180 M -200 900 L 2200 900" stroke="#3a5a8a" strokeWidth={16} />
      {Array.from({length: 7}, (_, i) => fig(220 + i * 110, 800, 1.6, '#a85a34', i))}
      <path d="M 260 640 L 1180 720" stroke="#5a3a1a" strokeWidth={8} />
      <g transform="translate(1440 820)"><path d="M -260 0 L 260 0 L 240 -30 L -240 -30 Z" fill="#8a6a3a" stroke={INK} strokeWidth={5} />
        <path d="M -120 -30 L -120 -460 C -120 -540 120 -540 120 -460 L 120 -30 Z" fill="#c8b8a0" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-500} r={50} fill="#c8b8a0" stroke={INK} strokeWidth={6} /></g>
      {fig(1140, 820, 1.4, '#a85a34', 99)}
      <path d="M 1196 676 C 1220 700 1210 760 1180 810" stroke="#3a7aa0" strokeWidth={8} fill="none" strokeDasharray="10 8" />
      <Hiero x={240} y={260} n={40} seed="p3p" s={1.2} c="#3a5a8a" />
      <Write f={f} at={6} x={960} y={990} text="an ancient wall painting shows it" size={60} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// рубрика: Хепу в шоке
export const JawShot: React.FC<{ev: Ev; n: number; t?: 'noon' | 'sunset' | 'dawn' | 'night'; text?: string; bgPyr?: boolean}> = ({ev, n, t = 'noon', text, bgPyr = true}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf(t, t === 'night' ? [{x: 760, y: 560, r: 700, c: '#ffb060', k: 0.5}] : [])} bg={PAL[t].top}>
      <Outdoor f={f} t={t} id={`jaw${n}`} horizon={640} pyr={!bgPyr} />
      {bgPyr && <GreatPyramid cx={1450} base={760} w={800} h={460} casing={false} t={t} />}
      <Hp f={f} x={720} y={1300} s={1.2} acts={[[0, 'idle'], [ev.jaw, 'shock']]} />
      {text ? <Write f={f} at={ev.jaw} x={1320} y={200} text={text} size={80} color="#ffd45a" halo="#3a1c08" /> : <JawBadge f={f} at={ev.jaw} n={n} x={1320} y={190} />}
      <Cue f={f} at={ev.jaw + 2} name="boing" vol={0.12} />
    </EgFrame>
  );
};

// миф из кино: рабы под кнутом — перечёркнуто
export const P3Slaves: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 960, y: 520, r: 1000, c: '#fff1c4', k: 0.4}], 0.5)} bg="#1a1420">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#2a2030" />
      {/* 26.11: старый кинозал — бархатные кулисы, ламбрекен, ряды кресел, луч проектора */}
      {[-1, 1].map((sd) => <path key={sd} d={sd < 0 ? 'M -200 -200 L 340 -200 C 300 200 360 600 300 1300 L -200 1300 Z' : 'M 2120 -200 L 1580 -200 C 1620 200 1560 600 1620 1300 L 2120 1300 Z'} fill="#7a1e2a" stroke={INK} strokeWidth={SW} />)}
      {[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`fd${sd}${i}`} d={`M ${sd < 0 ? 40 + i * 90 : 1880 - i * 90} -200 C ${sd < 0 ? 30 + i * 90 : 1890 - i * 90} 400 ${sd < 0 ? 50 + i * 90 : 1870 - i * 90} 800 ${sd < 0 ? 40 + i * 90 : 1880 - i * 90} 1300`} stroke="#5a1420" strokeWidth={8} fill="none" />))}
      <path d="M -200 -200 L 2200 -200 L 2200 110 C 1800 150 1500 90 960 130 C 400 90 100 150 -200 110 Z" fill="#8a2432" stroke={INK} strokeWidth={SW} />
      <path d="M 960 -200 L 760 150 L 1160 150 Z" fill="#fff1c4" opacity={0.05} />
      {[0, 1].map((r) => <g key={`row${r}`}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-60 + i * 180 + r * 90} ${1180 + r * 90} l 0 -60 c 0 -30 120 -30 120 0 l 0 60 Z`} fill="#4a1a24" stroke={INK} strokeWidth={4} />)}</g>)}
      <Frame x={360} y={150} w={1200} h={720} id="p3sl" paper="#ffb070">
        <g transform="translate(360 150) scale(0.625)">
          <SkyT f={f} t="sunset" id="p3slk" /><Ground t="sunset" y={700} id="p3slk" />
          {[0, 1, 2, 3].map((i) => <P key={i} f={f + i * 7} id={`sl${i}`} x={400 + i * 220} y={980} s={0.5} look={[EG.w1, EG.w2, EG.w3, EG.w4][i]} act="scared" facing={1} />)}
          <P f={f} id="whip" x={1500} y={980} s={0.55} look={{...EG.thief, coat: '#2a2a2a', coatSh: '#1a1a1a', trim: '#8a2a1a'}} act="point" facing={-1} />
        </g>
      </Frame>
      <Write f={f} at={2} x={960} y={950} text="the movie version" size={60} color="#fff4dc" halo="#1a1420" rot={0} />
      <ChalkX f={f} at={ev.slaves} x={960} y={510} s={4} />
      <Gold f={f} at={ev.slaves + 6} x={960} y={1030} text="NOT SLAVES" size={70} />
    </EgFrame>
  );
};

// раскопки посёлка строителей
export const P3Dig: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p3dg" horizon={460} />
      {/* план стен: низкие кладки */}
      {[[200, 640, 600, 260], [880, 600, 520, 300], [1460, 660, 400, 240]].map(([x, y, w, h], i) => <g key={i}>
        <path d={`M ${x} ${y} l ${w} 0 l 60 ${h * 0.5} l ${-w} 0 Z`} fill="#c8a072" stroke={INK} strokeWidth={6} />
        <path d={`M ${x + 30} ${y + 14} l ${w - 60} 0 l 40 ${h * 0.4} l ${-w + 60} 0 Z`} fill="#e6c58a" />
        {[0.33, 0.66].map((t) => <path key={t} d={`M ${x + w * t} ${y + 4} l 40 ${h * 0.45}`} stroke="#a8804e" strokeWidth={14} />)}
      </g>)}
      <P f={f} id="arch1" x={520} y={1000} s={0.5} look={EG.carter} act="work" facing={1} />
      <P f={f} id="arch2" x={1320} y={1000} s={0.5} look={{...MODERNW}} act="point" facing={-1} />
      <Write f={f} at={4} x={960} y={160} text="the builders' town" size={76} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};
const MODERNW = {sex: 'f' as const, skin: '#d8a880', skinSh: '#b08060', hair: '#5a3a20', hairStyle: 'tail' as const, nose: 'button' as const, coat: '#c8b48a', coatSh: '#a8946a', trim: '#c8b48a'};

// пекарня: печь, формы для хлеба
export const P3Bakery: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 1200, y: 760, r: 900, c: '#ff9a40'}], 0.5)} bg="#3a2a1a">
      <Hall f={f} id="p3bk" wall="#a8805a" floor="#6a4a30" paint={false} cols={false} />
      {/* 26.11: полки с конусами хлеба, мешки зерна, зернотёрка, корыто с тестом, корзины на стене, окошко */}
      <rect x={1560} y={260} width={220} height={180} fill="#fbe3b6" stroke={INK} strokeWidth={SW} /><path d="M 1670 260 L 1670 440 M 1560 350 L 1780 350" stroke="#6a4a30" strokeWidth={10} />
      {[0, 1].map((r) => <g key={`sh${r}`}><rect x={180} y={420 + r * 170} width={620} height={18} fill="#6a4a30" stroke={INK} strokeWidth={4} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M ${210 + i * 74} ${420 + r * 170} L ${236 + i * 74} ${340 + r * 170} L ${262 + i * 74} ${420 + r * 170} Z`} fill={['#d89a5a', '#c8844a', '#e0a868'][(i + r) % 3]} stroke={INK} strokeWidth={4} />)}</g>)}
      <rect x={840} y={520} width={220} height={16} fill="#6a4a30" stroke={INK} strokeWidth={4} /><path d="M 860 536 L 880 570 M 1040 536 L 1020 570" stroke="#6a4a30" strokeWidth={8} />
      {[[900, 520], [1000, 520]].map(([x, y], i) => <G key={`hb${i}`} x={x} y={y} s={0.7}><Basket fill={i ? 'grain' : 'bread'} /></G>)}
      {[[1460, 1010], [1550, 1020]].map(([x, y], i) => <g key={`sk${i}`} transform={`translate(${x - 1360} ${y})`}><path d="M -50 0 C -70 -80 -40 -130 0 -130 C 40 -130 70 -80 50 0 Z" fill="#e0cc9a" stroke={INK} strokeWidth={5} /><path d="M -20 -126 L 20 -126" stroke={INK} strokeWidth={6} /></g>)}
      <g transform="translate(920 1040)"><path d="M -120 0 L -110 -50 L 110 -50 L 120 0 Z" fill="#9a8a78" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={-56} rx={60} ry={14} fill="#c8b8a0" stroke={INK} strokeWidth={4} /><path d="M -90 -50 C -60 -66 60 -66 90 -50" stroke="#f4ecd8" strokeWidth={8} fill="none" /></g>
      <g transform="translate(1200 900)"><path d="M -220 0 C -220 -300 220 -300 220 0 Z" fill="#a86a40" stroke={INK} strokeWidth={SW} /><path d="M -80 0 C -80 -110 80 -110 80 0 Z" fill="#ff9a40" stroke={INK} strokeWidth={6} /><Glow id="p3bkg" x={0} y={-40} r={300} c="#ffb060" k={0.8} /></g>
      {Array.from({length: 7}, (_, i) => <Bread key={i} x={300 + i * 70} y={980 - (i % 2) * 20} s={0.9} />)}{[0, 1, 2, 3].map((i) => <BeerJar key={`bj${i}`} x={1500 + i * 90} y={1000} s={0.8} />)}
      <P f={f} id="baker" x={680} y={1000} s={0.6} look={EG.wom2} act="work" facing={1} />
      <Cue f={f} at={4} name="crackle" vol={0.14} />
      <Write f={f} at={4} x={560} y={200} text="bakeries & breweries" size={76} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// пивоварня: ряды кувшинов
export const P3Brewery: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={torchLight([{x: 700, y: 600, r: 900}], 0.45)} bg="#3a2a1a">
      <Hall f={f} id="p3br" wall="#b08860" floor="#5a3e28" paint={false} />
      {Array.from({length: 3}, (_, r) => Array.from({length: 8}, (_, i) => <BeerJar key={`${r}${i}`} x={420 + i * 150 + r * 40} y={760 + r * 110} s={0.9} foam={r === 2} />))}
      <P f={f} id="brewer" x={1560} y={1040} s={0.6} look={EG.w4} act="work" facing={-1} />
      <Cue f={f} at={4} name="splash" vol={0.1} />
      <Write f={f} at={4} x={760} y={200} text="breweries" size={84} color="#fff4dc" halo="#3a2410" />
    </EgFrame>
  );
};

// кости животных — горка (мясо!)
export const P3Bones: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#ecd096">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#d8b47a" />
      {Array.from({length: 26}, (_, i) => <Bone key={i} x={560 + random(`bnx${i}`) * 800} y={500 + random(`bny${i}`) * 400 - Math.abs(random(`bnx${i}`) - 0.5) * 200} rot={random(`bnr${i}`) * 180} s={1.4} />)}
      <g transform="translate(1500 620) rotate(-30)"><rect x={-8} y={0} width={16} height={180} fill="#8a5a2c" stroke={INK} strokeWidth={4} /><path d="M -30 0 L 30 0 L 24 -60 L -24 -60 Z" fill="#c8b48a" stroke={INK} strokeWidth={4} /></g>
      <Cue f={f} at={4} name="bone" vol={0.14} />
      <Write f={f} at={4} x={960} y={160} text="tons of animal bones" size={80} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// раздача хлеба и пива
export const P3Pay: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset')} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p3py" horizon={560} />
      <rect x={560} y={760} width={500} height={60} fill="#9a6a34" stroke={INK} strokeWidth={SW} /><rect x={580} y={820} width={20} height={160} fill="#7a5228" /><rect x={1020} y={820} width={20} height={160} fill="#7a5228" />
      {[0, 1, 2].map((i) => <Bread key={i} x={640 + i * 60} y={760} s={0.8} />)}
      {pop(f, ev.beer - 4) > 0 && <BeerJar x={940} y={760} s={0.9 * pop(f, ev.beer - 4)} />}
      <Cue f={f} at={ev.beer - 4} name="plink" vol={0.12} />
      <P f={f} id="payscribe" x={420} y={1000} s={0.56} look={EG.scribe} act="point" facing={1} hold={<Scroll s={0.6} />} holdName="scroll" />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 8} id={`line${i}`} x={1260 + i * 200} y={1000 + i * 10} s={0.56 - i * 0.04} look={[EG.w1, EG.w3, EG.w2][i]} act={i === 0 ? 'clap' : 'idle'} facing={-1} />)}
      <Write f={f} at={4} x={960} y={170} text="paid in bread..." size={74} color="#2a1408" halo="#fbe3b6" />
      <Write f={f} at={ev.beer} x={960} y={270} text="...and beer" size={74} color="#8a2a1a" halo="#fbe3b6" />
    </EgFrame>
  );
};

// вечерняя трапеза у огня
export const P3Feast: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={{dark: 0.5, tint: '#05030a', pools: [{x: 960, y: 900, r: 900, c: '#ff9a40', k: 0.7, flick: 0.06}]}} bg="#1c2a50">
      <Outdoor f={f} t="night" id="p3f" horizon={600} />
      <Village f={f} t="night" y={700} />
      <Fire f={f} x={960} y={1000} s={1.2} />
      {[0, 1, 2, 3].map((i) => <P key={i} f={f + i * 7} id={`fe${i}`} x={[520, 760, 1180, 1420][i]} y={1040} s={0.5} look={[EG.w1, EG.wom, EG.w3, EG.w2][i]} act={i % 2 ? 'talk' : 'sit'} facing={i < 2 ? 1 : -1} mood="happy" hold={i % 2 ? undefined : <Bread x={0} y={0} s={0.6} />} holdName="bread" />)}
      <Cue f={f} at={6} name="munch" vol={0.14} />
      <Write f={f} at={4} x={960} y={180} text="well fed!" size={90} color="#ffd45a" halo="#1c1020" />
    </EgFrame>
  );
};

// бригада позирует у блока
export const P3Team: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('dawn')} bg="#7fb0d8">
      <Outdoor f={f} t="dawn" id="p3tm" horizon={540} />
      <Block x={960} y={800} w={700} h={300} marks />
      {[0, 1, 2, 3, 4].map((i) => <P key={i} f={f + i * 6} id={`tm${i}`} x={420 + i * 270} y={1040 + (i % 2) * 20} s={0.55} look={[EG.w1, EG.w2, EG.boss, EG.w3, EG.w4][i]} act={i === 2 ? 'point' : i % 2 ? 'wave' : 'clap'} facing={i < 2 ? 1 : -1} mood="happy" />)}
      <Write f={f} at={4} x={960} y={170} text="teams with names" size={80} color="#2a1408" halo="#fbe3b6" />
    </EgFrame>
  );
};

// крупно: кисть пишет красной охрой на камне
export const P3PaintName: React.FC<{ev: Ev; len: number}> = ({len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 4, len - 6);
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#e9cf96">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e9cf96" />
      {Array.from({length: 20}, (_, i) => <path key={i} d={`M ${random(`pnx${i}`) * 1900} ${random(`pny${i}`) * 1000} l 24 6`} stroke="#c4a46c" strokeWidth={6} strokeLinecap="round" />)}
      <Hiero x={360} y={520} n={14} seed="p3pn" s={2.6} c="#b8402a" k={k} w={8} />
      <EgArm from={[1700, -200]} to={[360 + Math.floor(14 * k) * 104 + 110, 340]} w={110}><g transform="rotate(30) translate(0 100)"><rect x={-10} y={-200} width={20} height={200} fill="#c49a5a" stroke={INK} strokeWidth={5} /><path d="M -12 0 L 12 0 L 6 40 L -6 40 Z" fill="#b8402a" stroke={INK} strokeWidth={4} /></g></EgArm>
      <Write f={f} at={6} x={960} y={180} text="names painted on the stones" size={70} color="#2a1408" halo="#fff4dc" />
    </EgFrame>
  );
};

// «Друзья Хуфу»
export const P3Friends: React.FC<{ev: Ev}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#5ea4dc">
      <Outdoor f={f} t="noon" id="p3fr" horizon={500} />
      <Block x={760} y={860} w={900} h={420} marks />
      <rect x={480} y={520} width={420} height={170} rx={85} fill="none" stroke="#b8402a" strokeWidth={10} />
      <Hiero x={540} y={605} n={8} seed="khufu" s={1.4} c="#b8402a" w={6} />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 5} id={`fk${i}`} x={1360 + i * 180} y={1020 + (i % 2) * 20} s={0.48} look={[EG.w1, EG.w3, EG.w4][i]} act={i === 1 ? 'clap' : 'wave'} facing={-1} mood="happy" />)}
      <Cue f={f} at={10} name="clap" vol={0.12} />
      <Gold f={f} at={6} x={960} y={170} text={'"FRIENDS OF KHUFU"'} size={96} />
    </EgFrame>
  );
};

// «Пьяницы Менкаура» у меньшей пирамиды
export const P3Drunk: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <EgFrame f={f} light={lightOf('sunset', [{x: 960, y: 800, r: 600, c: '#ffb070', k: 0.4}])} bg="#ffb070">
      <Outdoor f={f} t="sunset" id="p3dk" horizon={600} pyr={false} />
      <GreatPyramid cx={1300} base={760} w={560} h={330} built={0.8} t="sunset" />
      {[0, 1, 2].map((i) => <P key={i} f={f + i * 9} id={`dk${i}`} x={420 + i * 260} y={1020 + (i % 2) * 20} s={0.55} look={[EG.w2, EG.w4, EG.w1][i]} act={i === 1 ? 'dance' : 'wave'} facing={1} mood="happy" hold={i !== 1 ? <BeerJar x={0} y={40} s={0.5} /> : undefined} holdName="beer" />)}
      <Hp f={f} x={1640} y={1040} s={0.5} act="clap" facing={-1} mood="happy" />
      <Write f={f} at={4} x={1300} y={170} text="a later pyramid..." size={64} color="#fff4dc" halo="#5a2a40" until={ev.drunk - 2} />
      <Gold f={f} at={ev.drunk} x={960} y={170} text={'"DRUNKARDS OF MENKAURE"'} size={84} />
      <Cue f={f} at={ev.drunk + 6} name="toot" vol={0.12} />
    </EgFrame>
  );
};

/* ---------- монтажный лист части 3 ---------- */
export const PARTS3 = (): Sh[][] => [[
  {at: 0, name: 'не Великая', el: (e) => <P3NotGreat ev={{great: e('great pyramid')}} />},
  {at: 'it was a step', name: 'Саккара', el: () => <P3Saqqara ev={{}} />},
  {at: 'josur', name: 'Джосер и Имхотеп', el: (e) => <P3Djoser ev={{imh: e('imhotep')}} />},
  {at: 'six giant', name: 'шесть ярусов', el: (_, len) => <P3Stack ev={{}} len={len} />},
  {at: 'about a hundred', name: 'Хуфу', el: (e) => <P3Khufu ev={{big: e('wanted')}} />},
  {at: 'much bigger', name: 'сравнение', el: (_, len) => <P3Compare ev={{}} len={len} />},
  {at: 'around 2560', name: 'разметка', el: (_, len) => <P3Giza ev={{}} len={len} />},
  {at: 'at giza', name: 'Гиза', el: () => <P3GizaWide ev={{}} />},
  {at: 'more than two', name: 'блоки', el: (_, len) => <P3Blocks ev={{}} len={len} />},
  {at: 'about 20', name: '20 лет', el: (_, len) => <P3Years ev={{}} len={len} />},
  {at: 'they had no', name: 'без железа', el: (e) => <P3NoTools ev={{iron: e('no iron'), wheels: e('no wheels'), pulleys: e('no pulleys')}} />},
  {at: 'just copper', name: 'медь', el: (e) => <P3Copper ev={{ropes: e('ropes')}} />},
  {at: 'wooden sledges', name: 'салазки', el: () => <P3Runners ev={{}} />},
  {at: 'a lot of people', name: 'толпа', el: () => <P3Crowd ev={{}} />},
  {at: 'to drag a', name: 'тянут', el: () => <P3Drag ev={{}} />},
  {at: 'poured water', name: 'вода', el: () => <P3Water ev={{}} />},
  {at: 'wet sand', name: 'сухо/мокро', el: () => <P3WetDry ev={{}} />},
  {at: 'wall painting', name: 'роспись', el: () => <P3Painting ev={{}} />},
  {at: "and here's the first", name: 'челюсть 1', el: (e) => <JawShot ev={{jaw: e('jaw dropper')}} n={1} />},
  {at: "it wasn't built", name: 'не рабы', el: (e) => <P3Slaves ev={{slaves: e('slaves')}} />},
  {at: 'archaeologists found', name: 'раскопки', el: () => <P3Dig ev={{}} />},
  {at: 'bakeries', name: 'пекарня', el: () => <P3Bakery ev={{}} />},
  {at: 'and tons', name: 'кости', el: () => <P3Bones ev={{}} />},
  {at: 'the workers were', name: 'оплата', el: (e) => <P3Pay ev={{beer: e('and beer')}} />},
  {at: 'well fed', name: 'ужин', el: () => <P3Feast ev={{}} />},
  {at: 'they even formed', name: 'бригада', el: () => <P3Team ev={{}} />},
  {at: 'painted those', name: 'краска', el: (_, len) => <P3PaintName ev={{}} len={len} />},
  {at: 'one team called', name: 'Друзья Хуфу', el: () => <P3Friends ev={{}} />},
  {at: 'another one', name: 'Пьяницы Менкаура', el: (e) => <P3Drunk ev={{drunk: e('drunkards')}} />},
]];
