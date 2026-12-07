// Ice Age Encounters, эп. 2 (Arctodus simus, переделка в стиле эп. 3, 12-07): инфографика на бумаге.
// Тушь INK, бумага PAPER, рукописный HAND. Звери — те же кодовые риги, что в кадрах (BEAR, BearRearArt, Human).
import React from 'react';
import {Easing} from 'remotion';
import {Quad, quadStand, quadGait, QuadPose, Species} from './quad';
import {BEAR} from './bear';
import {BearRearArt} from './bear_rear';
import {CAMEL} from './camel';
import {DIRE_WOLF} from './wolf';
import {LION} from './lion';
import {Human, humanStand, HumanPose} from './human';
import {Smilo, standLegs} from './smilo';
import {HAND, k01, pop} from './scenes';
import {SP, Note} from './ep3_kit';

const INK = '#3d2416', PAPER = '#f2eadb', RED = '#a64a30', SOFT = '#c9b48d', GREEN = '#4f7a3a';
const MU = 1.2 / 560;                       // метров на единицу четвероногого рига
const stand = (sp: Species, t: number, blinkAt = 9): QuadPose => ({dy: 0, head: 0, jaw: 0, tail: Math.sin(t * 1.4) * 3, legs: quadStand(sp), blink: t > blinkAt && t < blinkAt + 0.14});
const human = (t: number, blinkAt = 9): HumanPose => ({dy: 0, lean: 0, head: 0, blink: t > blinkAt && t < blinkAt + 0.14, ...humanStand(), armN: {swing: 0, bend: 0.1}, armF: {swing: 0, bend: 0.1}});
const Dolly: React.FC<{t: number; d: number; children: React.ReactNode; z?: number; cx?: number; cy?: number}> = ({t, d, children, z = 0.05, cx = 960, cy = 600}) => (
  <g>
    <rect width={1920} height={1080} fill={PAPER} />
    <g transform={`translate(${cx} ${cy}) scale(${(1 + z * k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin))).toFixed(4)}) translate(${-cx} ${-cy})`}>{children}</g>
  </g>
);
const Txt: React.FC<{x: number; y: number; s?: number; a?: 'start' | 'middle' | 'end'; o?: number; c?: string; children: React.ReactNode}> = ({x, y, s = 52, a = 'middle', o = 1, c = INK, children}) =>
  <text x={x} y={y} textAnchor={a} fontFamily={HAND} fontWeight={700} fontSize={s} fill={c} opacity={o}>{children}</text>;
// мерка высоты: вертикальная линия с засечками и подписью
const Ruler: React.FC<{x: number; y0: number; y1: number; text: string; o: number; c?: string}> = ({x, y0, y1, text, o, c = INK}) => o <= 0 ? null : (
  <g opacity={o}>
    <line x1={x} y1={y0} x2={x} y2={y1} stroke={c} strokeWidth={4} />
    <line x1={x - 18} y1={y0} x2={x + 18} y2={y0} stroke={c} strokeWidth={4} /><line x1={x - 18} y1={y1} x2={x + 18} y2={y1} stroke={c} strokeWidth={4} />
    <Txt x={x + 30} y={(y0 + y1) / 2 + 16} a="start" s={48} c={c}>{text}</Txt>
  </g>
);
const BEAR_K = 1.6 / (640 * MU);              // Arctodus: холка рига 640 ед. → 1,6 м

/* размеры по шагам: 0 — гризли 300 кг; 1 — + Arctodus; 2 — человек рядом, холка 1,6 м; 3 — на дыбах 3,6–4 м */
export const BearSize: React.FC<SP & {stage: 0 | 1 | 2 | 3}> = ({t, d, stage}) => {
  const GY = 880;
  if (stage === 3) {
    const PXM = 190, hx = 760, bx = 1180;
    return (
      <Dolly t={t} d={d} z={0.05} cy={700}>
        <line x1={160} y1={GY + 4} x2={1760} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.6} />
        <g transform={`translate(${hx} ${GY}) scale(${PXM * 0.001})`}><Human p={human(t, 2.2)} id="bs3-h" /></g>
        <g transform={`translate(${bx} ${GY}) scale(${(PXM * 3.7) / 1372})`} opacity={k01(t, 0.2, 0.7)}><BearRearArt p={{jaw: 0.4 + 0.15 * Math.sin(t * 2), blink: t > 3.1 && t < 3.24}} /></g>
        <Ruler x={1480} y0={GY} y1={GY - 3.7 * PXM} text="3,6–4 m" o={k01(t, 0.8, 1.3)} c={RED} />
        <Ruler x={600} y0={GY} y1={GY - 1.75 * PXM} text="1,75 m" o={k01(t, 1.4, 1.9)} />
      </Dolly>
    );
  }
  const PXM = 300, gk = BEAR_K * 0.66 * PXM * MU, ak = BEAR_K * PXM * MU;
  const gx = stage === 0 ? 1040 : 520, ax = 1420;
  return (
    <Dolly t={t} d={d}>
      <line x1={100} y1={GY + 4} x2={1820} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.6} />
      {stage < 2 && <g transform={`translate(${gx} ${GY}) scale(${gk})`}><Quad sp={BEAR} p={stand(BEAR, t, 2.4)} id="bs-g" /></g>}
      {stage < 2 && <Note x={gx - 40} y={1000} text="grizzly · 300 kg" t={stage === 0 ? t : 9} at={0.4} size={48} />}
      {stage >= 1 && <g transform={`translate(${ax} ${GY}) scale(${ak})`} opacity={stage === 1 ? k01(t, 0.2, 0.7) : 1}><Quad sp={BEAR} p={stand(BEAR, t, 3.0)} id="bs-a" /></g>}
      {stage === 1 && <Note x={ax - 60} y={1000} text="Arctodus · 800–1000 kg" t={t} at={0.8} size={48} />}
      {stage === 2 && <>
        <g transform={`translate(${ax + 240} ${GY}) scale(${PXM * 0.001})`}><Human p={human(t, 2.6)} id="bs2-h" /></g>
        <Ruler x={ax - 760} y0={GY} y1={GY - 1.6 * PXM} text="1,6 m" o={k01(t, 0.5, 1.0)} c={RED} />
        <line x1={ax - 760} y1={GY - 1.6 * PXM} x2={ax + 330} y2={GY - 1.6 * PXM} stroke={RED} strokeWidth={3} strokeDasharray="14 10" opacity={k01(t, 0.9, 1.4)} />
      </>}
    </Dolly>
  );
};

/* вес: медведь = маленькая машина = 12 взрослых (part 0 — машина, 1 — люди) */
const CarInk: React.FC = () => (
  <g>
    <path d="M-300 -40 L-290 -130 C-240 -150 -200 -230 -120 -240 L110 -240 C170 -236 210 -170 250 -140 C300 -130 310 -100 310 -40 Z" fill="#d9c49c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-170 -150 C-140 -200 -110 -215 -60 -218 L-10 -218 L-10 -150 Z M20 -218 L100 -218 C140 -214 170 -180 195 -150 L20 -150 Z" fill="#eef0ec" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-180, 180].map((x) => <g key={x}><circle cx={x} cy={-40} r={62} fill="#5a4636" stroke={INK} strokeWidth={7} /><circle cx={x} cy={-40} r={24} fill={SOFT} /></g>)}
  </g>
);
export const WeightEq: React.FC<SP & {part: 0 | 1}> = ({t, d, part}) => {
  const GY = 760;
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={80} y1={GY + 4} x2={1840} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.5} />
      <g transform={`translate(560 ${GY}) scale(0.62)`}><Quad sp={BEAR} p={stand(BEAR, t, 2.8)} id="we-b" /></g>
      <Txt x={420} y={900} s={60}>~ 900 kg</Txt>
      <Txt x={960} y={GY - 160} s={140} o={pop(t, 0.3, 0.3)}>=</Txt>
      {part === 0 && <g transform={`translate(1420 ${GY}) scale(${0.9 * pop(t, 0.5, 0.4)})`}><CarInk /></g>}
      {part === 1 && Array.from({length: 12}, (_, i) => {
        const s = pop(t, 0.3 + i * 0.09, 0.3); const x = 1150 + (i % 6) * 110, y = GY - Math.floor(i / 6) * 230;
        return s > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${0.12 * s})`}><Human p={human(t + i, 9)} id={`we-h${i}`} /></g>;
      })}
      <Note x={1440} y={900} text={part === 0 ? 'una piccola auto' : '12 persone adulte'} t={t} at={0.7} size={50} />
    </Dolly>
  );
};

/* иноходь: медведь и верблюд идут, ноги одной стороны вместе */
export const Ambio: React.FC<SP & {camel?: boolean}> = ({t, d, camel}) => {
  const GY = 800;
  const walk = (sp: Species, tt: number): QuadPose => {
    const g = quadGait(sp, tt + 4, 1.2); const cyc = ((tt + 4) / g.T) * Math.PI * 2;
    return {dy: g.dy, head: Math.sin(cyc * 2) * 1.5, jaw: 0, tail: Math.sin(cyc) * 4, legs: g.legs, blink: false};
  };
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={80} y1={GY + 4} x2={1840} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.5} />
      <g transform={`translate(${camel ? 640 : 1000} ${GY}) scale(0.7)`}><Quad sp={BEAR} p={walk(BEAR, t)} id="am-b" /></g>
      {camel && <g transform={`translate(1500 ${GY}) scale(0.42)`} opacity={k01(t, 0.3, 0.8)}><Quad sp={CAMEL} p={walk(CAMEL, t + 0.3)} id="am-c" /></g>}
      <Note x={camel ? 560 : 920} y={260} text="ambio: zampe dello stesso lato insieme" t={t} at={0.5} size={50} />
      {camel && <Note x={1480} y={420} text="come i cammelli" t={t} at={1.2} size={46} />}
    </Dolly>
  );
};

/* обоняние: вид сверху, круги запаха до 10 км, ветер, туша на краю */
export const ScentMap: React.FC<SP> = ({t, d}) => {
  const C = [760, 560];
  const rings = [1, 2, 3, 4, 5];
  return (
    <Dolly t={t} d={d} z={0.05} cx={C[0]} cy={C[1]}>
      {Array.from({length: 26}, (_, i) => {   // кустики тундры
        const x = 140 + ((i * 397) % 1640), y = 140 + ((i * 263) % 820);
        return <path key={i} d={`M${x} ${y} l-10 18 h20 Z`} fill={SOFT} opacity={0.6} />;
      })}
      {rings.map((r, i) => {
        const o = k01(t, 0.3 + i * 0.35, 0.8 + i * 0.35);
        return o > 0 && <circle key={r} cx={C[0]} cy={C[1]} r={r * 95} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="16 12" opacity={o * (1 - i * 0.12)} />;
      })}
      {[0, 1, 2].map((i) => <path key={i} d={`M${1800 - ((t * 120 + i * 260) % 700)} ${300 + i * 210} q40 -26 80 0 t80 0 t80 0`} stroke={INK} strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />)}
      <Txt x={1660} y={230} s={44} o={0.7}>vento</Txt>
      <g transform={`translate(${C[0]} ${C[1] + 30}) scale(0.16)`}><Quad sp={BEAR} p={stand(BEAR, t)} id="sc-b" /></g>
      <g transform={`translate(${C[0] + 470} ${C[1] - 40})`} opacity={k01(t, 1.6, 2.0)}>
        <ellipse cx={0} cy={0} rx={46} ry={22} fill="#7a5a40" stroke={INK} strokeWidth={4} />
        <path d="M30 -6 l26 -18 M30 4 l28 12" stroke={INK} strokeWidth={4} />
      </g>
      <line x1={C[0]} y1={C[1] + 90} x2={C[0] + 475} y2={C[1] + 90} stroke={INK} strokeWidth={3} opacity={k01(t, 2.0, 2.4)} />
      <Txt x={C[0] + 240} y={C[1] + 140} s={50} o={k01(t, 2.0, 2.4)}>10 km</Txt>
    </Dolly>
  );
};

/* три теории: sel — какая выделена (0 = все), bad — перечёркнуты, good — галочка на третьей */
const THEORIES = [
  {n: 1, top: 'super-predatore', sub: '50–60 km/h?'},
  {n: 2, top: 'cleptoparassita', sub: 'ruba le prede'},
  {n: 3, top: 'onnivoro', sub: 'mangia di tutto'},
];
export const Theories: React.FC<SP & {sel: number; bad?: number[]; good?: boolean}> = ({t, d, sel, bad = [], good}) => (
  <Dolly t={t} d={d} z={0.05}>
    {THEORIES.map((it, i) => {
      const x = 380 + i * 580, on = sel === 0 || sel === it.n, s = pop(t, 0.15 + (sel === 0 ? i * 0.3 : 0), 0.35);
      return <g key={i} opacity={on ? 1 : 0.3} transform={`translate(${x} 540) scale(${s * (sel === it.n ? 1.12 : 1)})`}>
        <rect x={-250} y={-210} width={500} height={420} rx={18} fill="#efe3c8" stroke={INK} strokeWidth={5} />
        <Txt x={0} y={-60} s={130}>{it.n}</Txt>
        <Txt x={0} y={70} s={52}>{it.top}</Txt>
        <Txt x={0} y={140} s={40} o={0.75}>{it.sub}</Txt>
        {bad.includes(it.n) && <path d="M-210 -170 L210 170 M210 -170 L-210 170" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={k01(t, 0.5, 0.8)} />}
        {good && it.n === 3 && <path d="M-120 -10 L-30 90 L150 -150" stroke={GREEN} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k01(t, 0.6, 1)} />}
      </g>;
    })}
  </Dolly>
);

/* суставы лапы: вперёд-назад — да, вбок — нет */
export const Joints: React.FC<SP> = ({t, d}) => {
  const sw = Math.sin(t * 2.2) * 14 * k01(t, 0.3, 0.8);
  return (
    <Dolly t={t} d={d} z={0.04}>
      <g transform={`translate(760 250) rotate(${sw})`}>
        <path d="M-60 0 C-70 160 -50 300 -44 430 L44 430 C50 300 70 160 60 0 Z" fill="#d9c49c" stroke={INK} strokeWidth={6} />
        <ellipse cx={0} cy={430} rx={60} ry={34} fill="#efe3c8" stroke={INK} strokeWidth={6} />
        <path d="M-44 470 L-36 560 L44 560 L48 470 Z" fill="#d9c49c" stroke={INK} strokeWidth={6} />
        <path d="M-70 600 C-70 560 90 560 90 600 Z" fill="#d9c49c" stroke={INK} strokeWidth={6} />
      </g>
      <g opacity={k01(t, 0.6, 1.0)}>
        <path d="M560 760 Q760 820 960 760" stroke={GREEN} strokeWidth={8} fill="none" markerEnd="" strokeLinecap="round" />
        <path d="M560 760 l30 -26 M560 760 l38 12 M960 760 l-30 -26 M960 760 l-38 12" stroke={GREEN} strokeWidth={8} strokeLinecap="round" />
        <Txt x={760} y={900} s={50} c={GREEN}>avanti e indietro ✓</Txt>
      </g>
      <g opacity={k01(t, 1.5, 1.9)}>
        <path d="M1240 560 L1560 560 M1520 530 L1560 560 L1520 590" stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M1330 460 L1470 660 M1470 460 L1330 660" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={k01(t, 2.0, 2.3)} />
        <Txt x={1400} y={760} s={50} c={RED}>sterzate laterali</Txt>
      </g>
    </Dolly>
  );
};

/* диета север / юг: столбики мясо / растения */
export const DietSplit: React.FC<SP & {south?: boolean}> = ({t, d, south}) => {
  const col = (x: number, meat: number, title: string, at: number) => {
    const g = k01(t, at, at + 0.9, Easing.out(Easing.cubic)), H = 520;
    return <g>
      <Txt x={x} y={250} s={54}>{title}</Txt>
      <rect x={x - 110} y={860 - H * meat * g} width={220} height={H * meat * g} fill={RED} stroke={INK} strokeWidth={4} />
      <rect x={x - 110} y={860 - H * g} width={220} height={H * (1 - meat) * g} fill="#8fa86a" stroke={INK} strokeWidth={4} />
      <Txt x={x + 140} y={860 - H * meat * g / 2} a="start" s={40} o={k01(t, at + 0.6, at + 1)}>carne</Txt>
      {meat < 0.95 && <Txt x={x + 140} y={860 - H * meat - H * (1 - meat) / 2} a="start" s={40} o={k01(t, at + 0.6, at + 1)}>piante</Txt>}
    </g>;
  };
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={400} y1={862} x2={1520} y2={862} stroke={INK} strokeWidth={4} />
      {col(660, 0.9, 'Beringia', 0.3)}
      {south && col(1260, 0.45, 'California · Messico', 0.4)}
    </Dolly>
  );
};

/* соперники за тушу: силуэты + вес */
export const Rivals: React.FC<SP & {n: number}> = ({t, d, n}) => {
  const GY = 760;
  const smilo = {dy: 0, head: 0, jaw: 0, blink: false, tail: Math.sin(t * 1.3) * 3, legs: standLegs()};
  const items: [number, React.ReactNode, string][] = [
    [380, <g transform="scale(0.36)"><Quad sp={DIRE_WOLF} p={stand(DIRE_WOLF, t)} id="rv-w" /></g>, 'metalupo · 70 kg'],
    [960, <g transform="scale(0.36)"><Smilo p={smilo} id="rv-s" /></g>, 'Smilodon · 200 kg'],
    [1540, <g transform="scale(0.46)"><Quad sp={LION} p={stand(LION, t)} id="rv-l" /></g>, 'leone americano · 400 kg'],
  ];
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={80} y1={GY + 4} x2={1840} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.5} />
      {items.slice(0, n).map(([x, node, txt], i) => <g key={i} opacity={k01(t, 0.2 + i * 0.25, 0.6 + i * 0.25)}>
        <g transform={`translate(${x} ${GY})`}>{node}</g>
        <Note x={x - 40} y={900} text={txt} t={t} at={0.4 + i * 0.25} size={44} />
      </g>)}
    </Dolly>
  );
};

/* выбор при встрече: 1 бежать, 2 на дерево, 3 стоять */
const CHOICES = [{n: 1, text: 'scappare'}, {n: 2, text: "salire sull'albero"}, {n: 3, text: 'restare fermo'}];
export const Choices2: React.FC<SP & {sel: number; bad?: number[]; good?: boolean}> = ({t, d, sel, bad = [], good}) => (
  <Dolly t={t} d={d} z={0.05}>
    {CHOICES.map((it, i) => {
      const x = 380 + i * 580, on = sel === 0 || sel === it.n, s = pop(t, 0.15 + (sel === 0 ? i * 0.3 : 0), 0.35);
      return <g key={i} opacity={on ? 1 : 0.3} transform={`translate(${x} 540) scale(${s * (sel === it.n ? 1.12 : 1)})`}>
        <rect x={-250} y={-200} width={500} height={400} rx={18} fill="#efe3c8" stroke={INK} strokeWidth={5} />
        <Txt x={0} y={-40} s={150}>{it.n}</Txt>
        <Txt x={0} y={110} s={52}>{it.text}</Txt>
        {bad.includes(it.n) && <path d="M-200 -160 L200 160 M200 -160 L-200 160" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={k01(t, 0.5, 0.8)} />}
        {good && it.n === 3 && <path d="M-120 20 L-30 120 L150 -120" stroke={GREEN} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k01(t, 0.6, 1)} />}
      </g>;
    })}
  </Dolly>
);

/* лаборатория: кость с изотопами азота и зуб под лупой */
export const LabNotes: React.FC<SP> = ({t, d}) => (
  <Dolly t={t} d={d} z={0.05}>
    <g transform="translate(560 540) rotate(-18)" opacity={k01(t, 0.2, 0.6)}>
      <path d="M-300 -26 L300 -26 L300 26 L-300 26 Z" fill="#efe3c8" stroke={INK} strokeWidth={6} />
      {[-1, 1].map((s) => <g key={s}><circle cx={s * 310} cy={-34} r={44} fill="#efe3c8" stroke={INK} strokeWidth={6} /><circle cx={s * 310} cy={34} r={44} fill="#efe3c8" stroke={INK} strokeWidth={6} /></g>)}
      <rect x={-300} y={-22} width={600} height={44} fill="#efe3c8" />
    </g>
    <Note x={560} y={300} text="isotopi di azoto ¹⁵N" t={t} at={0.6} size={50} />
    <g transform="translate(1380 560)" opacity={k01(t, 1.0, 1.4)}>
      <path d="M-70 -120 C-90 -20 -60 60 -40 140 L-10 60 L10 60 L40 140 C60 60 90 -20 70 -120 C30 -150 -30 -150 -70 -120 Z" fill="#f7f1e2" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={40} cy={-60} r={120} fill="none" stroke={INK} strokeWidth={10} />
      <line x1={125} y1={25} x2={240} y2={140} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <line key={i} x1={-10 + i * 30} y1={-110} x2={-30 + i * 30} y2={-40} stroke={RED} strokeWidth={4} opacity={0.8} />)}
    </g>
    <Note x={1380} y={860} text="usura dei denti" t={t} at={1.5} size={50} />
  </Dolly>
);

/* родня: Arctodus → очковый медведь; гризли, чёрный и белый — нет */
export const Family: React.FC<SP & {stage: 0 | 1}> = ({t, d, stage}) => {
  // три современных медведя тем же ригом, окраска фильтром: бурый как есть, чёрный темнее, белый светлый
  const KINDS: [string, string, number][] = [['grizzly', 'none', 0.5], ['orso nero', 'brightness(0.42) saturate(0.5)', 0.42], ['orso polare', 'grayscale(1) brightness(2.3) sepia(0.12)', 0.56]];
  const GY = stage === 1 ? 600 : 740;
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Txt x={960} y={200} s={64}>il parente più vicino?</Txt>
      <line x1={180} y1={GY + 4} x2={1740} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.4} />
      {KINDS.map(([s, flt, sc], i) => {
        const x = 420 + i * 540, o = k01(t, 0.2 + i * 0.3, 0.5 + i * 0.3), strike = k01(t, 0.7 + i * 0.4, 1.0 + i * 0.4);
        return <g key={s} opacity={o}>
          <g transform={`translate(${x + 40} ${GY}) scale(${sc})`} style={{filter: flt}} opacity={1 - 0.45 * strike}><Quad sp={BEAR} p={stand(BEAR, t + i, 2.5 + i * 0.7)} id={`fam${i}`} /></g>
          <Txt x={x} y={GY + 80} s={52}>{s}</Txt>
          <path d={`M${x - 120} ${GY + 62} L${x - 120 + 240 * strike} ${GY + 62}`} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={strike > 0 ? 1 : 0} />
        </g>;
      })}
      {stage === 1 && <g opacity={k01(t, 0.2, 0.6)}>
        <rect x={560} y={760} width={800} height={190} rx={20} fill="#efe3c8" stroke={GREEN} strokeWidth={6} />
        <Txt x={960} y={845} s={60} c={GREEN}>orso dagli occhiali</Txt>
        <Txt x={960} y={910} s={40} o={0.75}>Tremarctos ornatus</Txt>
      </g>}
    </Dolly>
  );
};
void Note;
