// 27.11 — 2.5D: плоские слои в манере референса, расставленные по глубине d (1 = плоскость героев),
// камера мягко едет/наезжает внутри кадра — ближние слои смещаются сильнее дальних (параллакс).
// Дальние слои — дымка и лёгкое размытие, ближний передний план — размытие (глубина резкости).
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, Easing, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {mix} from '../en01/shots1';
import {Roundie, RLook, RAct, FaceCtx} from '../en03/round';
import {LK} from './FxTest';
import {FlatFacade, FlatSpec, INKF, LWF, glow} from './flat4';

const R = (s: string) => random(s);
type CamP = {x: number; y: number; z: number};
const CamCtx2 = React.createContext<CamP>({x: 0, y: 0, z: 0});

/* слой на глубине d: сдвиг ∝ 1/(d - z), масштаб = d/(d - z) */
export const Lay: React.FC<{d: number; blur?: number; haze?: [string, number]; children: React.ReactNode; id: string}> = ({d, blur = 0, haze, children, id}) => {
  const c = React.useContext(CamCtx2);
  const k = d / (d - c.z);
  const tx = 960 - c.x / (d - c.z), ty = 540 - c.y / (d - c.z);
  const filt = blur > 0 || haze;
  return (
    <g transform={`translate(${tx} ${ty}) scale(${k}) translate(-960 -540)`}>
      {filt && <defs><filter id={`${id}f`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
        {haze ? <><feFlood floodColor={haze[0]} floodOpacity={haze[1]} result="fl" /><feComposite in="fl" in2="SourceGraphic" operator="in" result="tn" /><feMerge result="m"><feMergeNode in="SourceGraphic" /><feMergeNode in="tn" /></feMerge></> : <feMerge result="m"><feMergeNode in="SourceGraphic" /></feMerge>}
        {blur > 0 && <feGaussianBlur in="m" stdDeviation={blur} />}
      </filter></defs>}
      <g filter={filt ? `url(#${id}f)` : undefined}>{children}</g>
    </g>
  );
};

const Shot: React.FC<{len: number; from: CamP; to: CamP; night?: boolean; caption?: string; children: React.ReactNode}> = ({len, from, to, night, caption, children}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  const cam = {x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, z: from.z + (to.z - from.z) * t};
  return (
    <AbsoluteFill style={{background: '#121018'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <filter id="wob25" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={1} seed={7} /><feDisplacementMap in="SourceGraphic" scale={2.2} xChannelSelector="R" yChannelSelector="G" /></filter>
          <filter id="silF" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="0.06 0.14 0.03 0 0.13  0.06 0.14 0.03 0 0.13  0.07 0.15 0.04 0 0.16  0 0 0 1 0" /></filter>
          <radialGradient id="vig25" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={night ? 0.42 : 0.24} /></radialGradient>
        </defs>
        <CamCtx2.Provider value={cam}><FaceCtx.Provider value="stern"><g filter="url(#wob25)">{children}</g></FaceCtx.Provider></CamCtx2.Provider>
        <rect width={1920} height={1080} fill="url(#vig25)" />
        {caption && <text x={90} y={120} fontFamily="'Caveat', cursive" fontWeight={700} fontSize={84} fill="#ffffff" stroke={INKF} strokeWidth={9} paintOrder="stroke" opacity={interpolate(f, [6, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}>{caption}</text>}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- элементы ---------- */
const Man: React.FC<{x: number; y: number; s: number; look: RLook; act: RAct; id: string; facing?: 1 | -1; back?: boolean; sil?: boolean; f: number}> = ({x, y, s, look, act, id, facing = 1, back, sil, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter={sil ? 'url(#silF)' : undefined}>
    {!sil && <ellipse cx={0} cy={4} rx={120} ry={20} fill="#000" opacity={0.22} />}
    <Roundie f={f} id={id} act={act} look={look} facing={facing} back={back} />
  </g>
);
const House: React.FC<{x: number; y: number; k: number; s: FlatSpec; id: string; night?: boolean}> = ({x, y, k, s, id, night}) => <g transform={`translate(${x} ${y}) scale(${k})`}><FlatFacade id={id} s={s} night={night} /></g>;
const Lamp: React.FC<{x: number; y: number; k?: number; night?: boolean; id: string}> = ({x, y, k = 1, night, id}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {night && glow(0, -420, 260, '#ffd890', 0.55, `${id}g`)}
    <rect x={-9} y={-400} width={18} height={400} fill="#24202a" stroke={INKF} strokeWidth={4} />
    <path d="M -30 0 L -20 -40 L 20 -40 L 30 0 Z" fill="#24202a" stroke={INKF} strokeWidth={4} />
    <path d="M -34 -400 L 34 -400 L 44 -470 L -44 -470 Z" fill={night ? '#f6dc94' : '#e2dac4'} stroke={INKF} strokeWidth={LWF} />
    <path d="M 0 -400 V -470" stroke={INKF} strokeWidth={3} />
    <path d="M -54 -470 L 0 -510 L 54 -470 Z" fill="#24202a" stroke={INKF} strokeWidth={4} />
  </g>
);
const Tower: React.FC<{x: number; y: number; k: number; c: string}> = ({x, y, k, c}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-70} y={-420} width={140} height={420} fill={c} stroke={INKF} strokeWidth={LWF} />
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 70 - 14} y={-470} width={28} height={70} fill={c} stroke={INKF} strokeWidth={4} />)}
    <path d="M -70 -420 L 0 -640 L 70 -420 Z" fill={mix(c, '#20202c', 0.35)} stroke={INKF} strokeWidth={LWF} />
    <path d="M -22 -300 V -360 A 22 22 0 0 1 22 -360 V -300 Z" fill="#efd08a" stroke={INKF} strokeWidth={4} />
    <circle cx={0} cy={-200} r={34} fill="#efe6cc" stroke={INKF} strokeWidth={4} /><path d="M 0 -200 V -222 M 0 -200 L 14 -194" stroke={INKF} strokeWidth={4} />
  </g>
);
const Sky: React.FC<{night: boolean; hz: number; f: number}> = ({night, hz, f}) => (
  <g>
    <defs><linearGradient id={`sk25${night ? 'n' : 'd'}`} x1={0} y1={0} x2={0} y2={1}><stop offset="0" stopColor={night ? '#151a36' : '#5a5a8a'} /><stop offset="0.65" stopColor={night ? '#283058' : '#b0788a'} /><stop offset="1" stopColor={night ? '#4a4a6e' : '#eaa87c'} /></linearGradient></defs>
    <rect x={-400} y={-300} width={2720} height={hz + 300} fill={`url(#sk25${night ? 'n' : 'd'})`} />
    {night && Array.from({length: 50}, (_, i) => <circle key={i} cx={-200 + R(`s${i}`) * 2320} cy={-100 + R(`t${i}`) * (hz - 50)} r={1.6 + R(`u${i}`) * 1.4} fill="#f4f0e0" opacity={0.45 + 0.25 * Math.sin(f / 10 + i)} />)}
  </g>
);
const Cloud: React.FC<{x: number; y: number; s: number; c: string}> = ({x, y, s, c}) => <path d={`M ${x - 150 * s} ${y + 30 * s} Q ${x - 140 * s} ${y - 10 * s} ${x - 80 * s} ${y} Q ${x - 40 * s} ${y - 50 * s} ${x + 20 * s} ${y - 10 * s} Q ${x + 90 * s} ${y - 30 * s} ${x + 150 * s} ${y + 30 * s} Z`} fill={c} stroke={INKF} strokeWidth={4} />;

const HS: FlatSpec[] = [
  {w: 330, h: 470, floors: 3, wall: '#d8c8a8', roof: '#5a4a52', kind: 'timber'},
  {w: 260, h: 420, floors: 3, wall: '#b8ac98', roof: '#7a4436', kind: 'stone', door: 0.5, shutters: '#4a6a5a'},
  {w: 300, h: 450, floors: 3, wall: '#c89a7a', roof: '#4a4a5e', kind: 'plaster', door: 0.3},
  {w: 320, h: 400, floors: 3, wall: '#d4c4a0', roof: '#6a3e38', kind: 'timber'},
  {w: 280, h: 440, floors: 3, wall: '#a8a090', roof: '#5a4a52', kind: 'stone', door: 0.5},
];
const ST: RLook = {...LK.student, hat: 'mortar', build: 'tall'};
const S2: RLook = {...LK.student2, build: 'stout'};
const MS: RLook = {skin: '#f0d0b0', hair: '#e8e4dc', cloth: '#4a3a5a', trim: '#d8a030', hairStyle: 'short', dress: 'robe', beard: 'full', build: 'stout', nose: 'big', hat: 'mortar', hatC: '#2a2230'};
const CROWD: RLook[] = [LK.student, LK.student2, {...LK.student, hair: '#d8b070', cloth: '#2a3a2e'}, {...LK.student, hair: '#2a2420'}, {...LK.student2, hair: '#6a4a2a'}];
const HZN = '#3c3c62';

/* ---------- кадр 1: улица Оксфорда ночью ---------- */
const Street: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  return <Shot len={len} night caption="Oxford, 1096" from={{x: -60, y: 0, z: 0}} to={{x: 70, y: -15, z: 0.25}}>
    <Lay d={60} id="a0"><Sky night hz={720} f={f} /><circle cx={1520} cy={170} r={46} fill="#f2eedc" stroke={INKF} strokeWidth={4} />{glow(1520, 170, 220, '#d8dcff', 0.35, 'mn')}</Lay>
    <Lay d={20} id="a1"><Cloud x={420} y={190} s={1.1} c="#343a62" /><Cloud x={1250} y={130} s={0.8} c="#343a62" /></Lay>
    <Lay d={9} id="a2" haze={[HZN, 0.55]} blur={1.2}><Tower x={760} y={700} k={1} c="#9a9282" /><Tower x={1180} y={700} k={0.8} c="#9a9282" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <House key={i} id={`f${i}`} x={-300 + i * 330} y={720} k={0.5} s={HS[i % 5]} night />)}</Lay>
    <Lay d={5} id="a3" haze={[HZN, 0.3]}>
      <rect x={-500} y={700} width={2920} height={500} fill="#4a4858" />
      {[0, 1, 2, 3].map((i) => <House key={i} id={`m${i}`} x={540 + i * 220} y={760} k={0.66} s={HS[(i + 2) % 5]} night />)}
    </Lay>
    <Lay d={2.6} id="a4" haze={[HZN, 0.1]}>
      <rect x={-600} y={850} width={3100} height={400} fill="#4e4c5c" />
      {Array.from({length: 26}, (_, i) => <rect key={i} x={-400 + R(`c${i}`) * 2700} y={870 + R(`d${i}`) * 180} width={50} height={18} fill="#5a586c" stroke={INKF} strokeWidth={2.5} />)}
      <House id="l0" x={-520} y={880} k={1.05} s={HS[0]} night /><House id="l1" x={-140} y={880} k={1.05} s={HS[1]} night /><House id="l2" x={160} y={880} k={0.95} s={HS[3]} night />
      <House id="r0" x={1460} y={880} k={1.0} s={HS[2]} night /><House id="r1" x={1790} y={880} k={1.05} s={HS[4]} night /><House id="r2" x={2090} y={880} k={1.05} s={HS[0]} night />
      <Man f={f} id="w1" x={880} y={950} s={0.36} look={ST} act="walk" /><Man f={f + 9} id="w2" x={1010} y={965} s={0.36} look={S2} act="walk" />
    </Lay>
    <Lay d={1.6} id="a5"><Lamp id="lp1" x={1400} y={1080} k={1.25} night /><Lamp id="lp2" x={420} y={1060} k={1.1} night /></Lay>
    <Lay d={0.9} id="a6" blur={3}>{[[150, 1250], [430, 1300], [1720, 1270]].map(([x, y], i) => <Man key={i} f={f} id={`fg${i}`} x={x} y={y} s={0.85} look={CROWD[i]} act="idle" back sil />)}</Lay>
  </Shot>;
};

/* ---------- кадр 2: двое у стены колледжа ---------- */
const TwoShot: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  return <Shot len={len} night from={{x: -110, y: 0, z: 0.04}} to={{x: 110, y: 0, z: 0.1}}>
    <Lay d={40} id="b0"><Sky night hz={800} f={f} /></Lay>
    <Lay d={6} id="b1" haze={[HZN, 0.45]} blur={2.2}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <House key={i} id={`bb${i}`} x={-400 + i * 400} y={760} k={0.75} s={HS[(i + 1) % 5]} night />)}</Lay>
    <Lay d={2.2} id="b2">
      {/* каменная стена колледжа с воротами */}
      <rect x={-500} y={430} width={2920} height={500} fill="#a89c86" stroke={INKF} strokeWidth={LWF} />
      {Array.from({length: 30}, (_, i) => <rect key={i} x={-480 + (i % 10) * 290 + (Math.floor(i / 10) % 2) * 140} y={470 + Math.floor(i / 10) * 140} width={110} height={56} fill="none" stroke={mix('#a89c86', '#20182a', 0.3)} strokeWidth={3} />)}
      <rect x={-500} y={400} width={2920} height={40} fill="#958a76" stroke={INKF} strokeWidth={LWF} />
      <path d="M 1180 930 V 600 A 150 150 0 0 1 1480 600 V 930 Z" fill="#2a2636" stroke={INKF} strokeWidth={LWF} />
      <path d="M 1180 930 V 600 A 150 150 0 0 1 1480 600" fill="none" stroke="#c8bca2" strokeWidth={22} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${1200 + i * 43} 930 V ${600 - Math.sin(((i + 0.5) / 7) * Math.PI) * 120}`} stroke="#18161e" strokeWidth={8} />)}
      <rect x={1150} y={330} width={360} height={80} fill="#7a2e2e" stroke={INKF} strokeWidth={LWF} />
      <text x={1330} y={384} textAnchor="middle" fontFamily="'Playfair Display', serif" fontWeight={700} fontSize={40} fill="#f0d890">COLLEGIUM</text>
      <rect x={-500} y={930} width={2920} height={300} fill="#4e4c5c" />
      {Lamp({x: 1600, y: 940, k: 0.95, night: true, id: 'bl'})}
    </Lay>
    <Lay d={1.3} id="b3"><Man f={f} id="t1" x={700} y={1110} s={0.62} look={ST} act="talk" /><Man f={f + 9} id="t2" x={1060} y={1120} s={0.64} look={MS} act="think" facing={-1} /></Lay>
    <Lay d={0.7} id="b4" blur={4}>
      <path d="M -100 -40 L 600 -40 L 600 30 L -100 30 Z" fill="#3a2a22" stroke={INKF} strokeWidth={LWF} />
      <path d="M 380 30 v 40 M 520 30 v 40" stroke={INKF} strokeWidth={5} /><rect x={340} y={70} width={220} height={130} rx={8} fill="#5a3a26" stroke={INKF} strokeWidth={LWF} />
      <path d="M 410 120 q 40 -30 80 0 v 50 q -40 -20 -80 0 Z" fill="#d8b46a" stroke={INKF} strokeWidth={3} />
    </Lay>
  </Shot>;
};

/* ---------- кадр 3: лекция через головы ---------- */
const Lecture: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const W = '#cbbd9e';
  const bench = (y: number, k: number, key: string) => <g key={key}><rect x={-300} y={y - 60 * k} width={1050} height={60 * k} fill="#6a4a34" stroke={INKF} strokeWidth={LWF} /><rect x={1170} y={y - 60 * k} width={1050} height={60 * k} fill="#6a4a34" stroke={INKF} strokeWidth={LWF} /></g>;
  return <Shot len={len} caption="The first lecture" from={{x: 0, y: 0, z: 0}} to={{x: -30, y: -20, z: 0.3}}>
    <Lay d={6} id="c0">
      <rect x={-400} y={-300} width={2720} height={1100} fill={W} stroke={INKF} strokeWidth={LWF} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-400} y={-120 + i * 70} width={2720} height={22} fill="#5a4030" stroke={INKF} strokeWidth={3} />)}
      <path d="M 810 640 V 330 A 150 150 0 0 1 1110 330 V 640 Z" fill="#f2e2b2" stroke={INKF} strokeWidth={LWF} />
      <path d="M 960 180 V 640 M 810 430 H 1110" stroke={INKF} strokeWidth={5} />
      {glow(960, 430, 520, '#fff0c0', 0.5, 'cw')}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${960 + sd * 260} 260 h ${sd * 90} v 260 l ${-sd * 45} -30 l ${-sd * 45} 30 Z`} fill="#7a2e2e" stroke={INKF} strokeWidth={4} />)}
      {[-1, 1].map((sd) => <path key={`w${sd}`} d={`M ${960 + sd * 640 - 60} 600 V 360 A 60 60 0 0 1 ${960 + sd * 640 + 60} 360 V 600 Z`} fill="#e8d6a8" stroke={INKF} strokeWidth={4} />)}
      <rect x={-400} y={790} width={2720} height={400} fill="#7a5c44" stroke={INKF} strokeWidth={LWF} />
    </Lay>
    <Lay d={5.2} id="c1"><rect x={890} y={640} width={140} height={160} fill="#6a4a34" stroke={INKF} strokeWidth={LWF} /><rect x={870} y={625} width={180} height={22} fill="#7a5a40" stroke={INKF} strokeWidth={4} /><Man f={f} id="mst" x={1110} y={800} s={0.3} look={MS} act="talk" facing={-1} /></Lay>
    {[[4.2, 0], [3.2, 1], [2.3, 2]].map(([d, r]) => <Lay key={r} d={d} id={`c2${r}`}>
      {bench(900, 1, `b${r}`)}
      {[0, 1, 2, 3, 4, 5].map((i) => <Man key={i} f={f + i * 5 + r * 3} id={`sb${r}${i}`} x={(i < 3 ? 60 + i * 230 : 1300 + (i - 3) * 230) + (r % 2) * 60} y={880} s={0.3} look={CROWD[(i + r) % 5]} act="idle" back />)}
    </Lay>)}
    <Lay d={1.05} id="c3" blur={3.5}>{[[180, 1330], [640, 1380], [1250, 1360], [1730, 1320]].map(([x, y], i) => <Man key={i} f={f} id={`fh${i}`} x={x} y={y} s={0.9} look={CROWD[i]} act="idle" back sil />)}</Lay>
  </Shot>;
};

/* ---------- кадр 4: вставка — рукопись на столе ---------- */
const Insert: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const fl = 0.5 + 0.5 * Math.sin(f / 3);
  return <Shot len={len} from={{x: 50, y: 15, z: 0}} to={{x: -50, y: -15, z: 0.15}}>
    <Lay d={3} id="d0"><rect x={-500} y={-400} width={2920} height={1900} fill="#6a4a34" />{Array.from({length: 12}, (_, i) => <path key={i} d={`M -500 ${-200 + i * 130} C 400 ${-230 + i * 130} 1300 ${-170 + i * 130} 2400 ${-200 + i * 130}`} stroke="#5a3e2c" strokeWidth={5} fill="none" />)}</Lay>
    <Lay d={2.2} id="d1"><g transform="translate(900 560) rotate(-4)">
      <path d="M -560 -330 Q -280 -360 0 -310 L 0 340 Q -280 300 -560 330 Z" fill="#efe2c2" stroke={INKF} strokeWidth={LWF} />
      <path d="M 560 -330 Q 280 -360 0 -310 L 0 340 Q 280 300 560 330 Z" fill="#e8d9b6" stroke={INKF} strokeWidth={LWF} />
      <rect x={-470} y={-250} width={110} height={110} fill="#8a2e2a" stroke={INKF} strokeWidth={4} />
      <text x={-415} y={-165} textAnchor="middle" fontFamily="'UnifrakturMaguntia', serif" fontSize={96} fill="#f0d890">O</text>
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M ${i < 4 ? -340 : -480} ${-230 + i * 40} H ${-60 - (i % 3) * 30}`} stroke="#4a3a30" strokeWidth={5} opacity={0.75} />)}
      {Array.from({length: 7}, (_, i) => <path key={`r${i}`} d={`M 60 ${-230 + i * 40} H ${470 - (i % 2) * 40}`} stroke="#4a3a30" strokeWidth={5} opacity={0.75} />)}
      <rect x={90} y={60} width={340} height={200} fill="#d8c8a0" stroke={INKF} strokeWidth={4} />
      <path d="M 110 240 L 200 140 L 260 200 L 320 120 L 410 240 Z" fill="#7a8a6a" stroke={INKF} strokeWidth={3} />
    </g></Lay>
    <Lay d={1.7} id="d2"><g transform="translate(1640 300)"><ellipse cx={0} cy={40} rx={80} ry={70} fill="#2a2630" stroke={INKF} strokeWidth={LWF} /><ellipse cx={0} cy={30} rx={34} ry={28} fill="#0e0c12" /></g></Lay>
    <Lay d={1.3} id="d3"><g transform="translate(1650 330)"><path d="M 0 0 C 80 -110 160 -190 260 -260 C 170 -150 90 -70 10 6 Z" fill="#f4eee0" stroke={INKF} strokeWidth={4} /></g></Lay>
    <Lay d={1.1} id="d4">{glow(240, 230, 360, '#ffd890', 0.5 + 0.1 * fl, 'cg')}<g transform="translate(240 260)"><circle cx={0} cy={0} r={96} fill="#c8b890" stroke={INKF} strokeWidth={LWF} /><circle cx={0} cy={0} r={48} fill="#f2ead2" stroke={INKF} strokeWidth={4} /><ellipse cx={0} cy={-8} rx={15} ry={22} fill="#ffcc60" stroke={INKF} strokeWidth={3} /></g></Lay>
    <Lay d={0.75} id="d5" blur={5}><g transform="translate(1560 1000) rotate(12)"><rect x={-260} y={-80} width={520} height={160} rx={8} fill="#6a2e2e" stroke={INKF} strokeWidth={LWF} /><rect x={-260} y={-80} width={520} height={28} fill="#e8dcc0" stroke={INKF} strokeWidth={3} /></g></Lay>
  </Shot>;
};

export const PAR_LEN = 120;
export const Par25: React.FC = () => {
  useLocalFonts();
  const shots = [Street, TwoShot, Lecture, Insert];
  return <AbsoluteFill style={{background: '#000'}}>{shots.map((S, i) => <Sequence key={i} from={i * PAR_LEN} durationInFrames={PAR_LEN}><S len={PAR_LEN} /></Sequence>)}</AbsoluteFill>;
};
