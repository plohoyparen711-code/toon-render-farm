// Ice Age Encounters, эп. 3: инфографика на бумаге (12-06). Всё рукописным HAND, тушь INK, бумага PAPER.
import React from 'react';
import {Easing} from 'remotion';
import {Quad, quadStand, QuadPose, Species} from './quad';
import {CAVE_LION} from './cavelion';
import {LION} from './lion';
import {BEAR} from './bear';
import {CaveLionFront} from './cavelion_views';
import {HAND, k01, pop} from './scenes';
import {SP, Note} from './ep3_kit';
import {LangContext} from './i18n';

const INK = '#3d2416', PAPER = '#f2eadb', RED = '#a64a30', SOFT = '#c9b48d';
const stand = (sp: Species, t: number, blinkAt = 9): QuadPose => ({dy: 0, head: 0, jaw: 0, tail: Math.sin(t * 1.4) * 3, legs: quadStand(sp), blink: t > blinkAt && t < blinkAt + 0.14});
// медленный наезд всего листа (бумага не стоит мёртво)
const Dolly: React.FC<{t: number; d: number; children: React.ReactNode; z?: number; cx?: number; cy?: number}> = ({t, d, children, z = 0.05, cx = 960, cy = 600}) => (
  <g>
    <rect width={1920} height={1080} fill={PAPER} />
    <g transform={`translate(${cx} ${cy}) scale(${(1 + z * k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin))).toFixed(4)}) translate(${-cx} ${-cy})`}>{children}</g>
  </g>
);
const Txt: React.FC<{x: number; y: number; s?: number; a?: 'start' | 'middle' | 'end'; o?: number; c?: string; children: React.ReactNode}> = ({x, y, s = 52, a = 'middle', o = 1, c = INK, children}) =>
  <text x={x} y={y} textAnchor={a} fontFamily={HAND} fontWeight={700} fontSize={s} fill={c} opacity={o}>{children}</text>;

/* размеры по шагам (3.9–3.12): 0 — силуэт и «?», 1 — африканский лев 200 кг, 2 — оба +10–15 %, 3 — высота и длина */
export const SizeStages: React.FC<SP & {stage: 0 | 1 | 2 | 3}> = ({t, d, stage}) => {
  const GY = 830, k1 = 0.56, k2 = k1 * 1.14;
  const a = stage >= 1 ? 1 : 0, b = stage === 0 ? 1 : stage >= 2 ? 1 : 0;
  const x1 = 620, x2 = stage === 0 ? 1080 : 1360;
  const len = 1160 * k2;   // ~2,5 м без хвоста
  return (
    <Dolly t={t} d={d}>
      <line x1={120} y1={GY + 4} x2={1800} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.6} />
      {a > 0 && <g transform={`translate(${x1} ${GY}) scale(${k1})`}><Quad sp={LION} p={stand(LION, t, 2.3)} id="ss-af" /></g>}
      {b > 0 && (stage === 0
        ? <g transform={`translate(${x2} ${GY}) scale(${k2})`} opacity={0.85}><g style={{filter: 'brightness(0.25)'}}><Quad sp={CAVE_LION} p={stand(CAVE_LION, t)} id="ss-q" /></g></g>
        : <g transform={`translate(${x2} ${GY}) scale(${k2})`}><Quad sp={CAVE_LION} p={stand(CAVE_LION, t, 3.1)} id="ss-cl" /></g>)}
      {stage === 0 && <Txt x={1080} y={420} s={150} o={pop(t, 0.3, 0.4)}>?</Txt>}
      {stage >= 1 && <Note x={x1 - 60} y={960} text="leone africano · 200 kg" t={stage === 1 ? t : 9} at={0.4} size={48} />}
      {stage >= 2 && <Note x={x2 - 70} y={960} text={stage === 3 ? 'leone delle caverne · 300–350 kg' : 'leone delle caverne · +10–15 %'} t={t} at={0.5} size={48} />}
      {stage === 3 && (
        <g opacity={k01(t, 1.2, 1.8)}>
          <line x1={x2 + 110} y1={GY} x2={x2 + 110} y2={GY - 560 * k2} stroke={INK} strokeWidth={4} />
          <line x1={x2 + 90} y1={GY - 560 * k2} x2={x2 + 130} y2={GY - 560 * k2} stroke={INK} strokeWidth={4} />
          <Txt x={x2 + 140} y={GY - 300 * k2} a="start" s={46}>1,2 m</Txt>
          <line x1={x2 - len + 60} y1={GY - 640 * k2} x2={x2 + 60} y2={GY - 640 * k2} stroke={RED} strokeWidth={4} strokeDasharray="14 10" />
          <Txt x={x2 - len / 2 + 60} y={GY - 660 * k2} s={46} c={RED}>2,5 m</Txt>
        </g>
      )}
    </Dolly>
  );
};

/* лев с подписями (8.5, 3.18): без гривы, огромные плечи, длинный хвост с тёмной кисточкой */
export const LionNotes: React.FC<SP & {mode?: 'side' | 'collar'}> = ({t, d, mode = 'side'}) => {
  if (mode === 'collar') {
    return (
      <Dolly t={t} d={d} z={0.08} cy={500}>
        <g transform="translate(960 1180) scale(1.45)"><CaveLionFront id="ln-f" p={{blink: t > 2.2 && t < 2.34}} /></g>
        <ellipse cx={960} cy={560} rx={240} ry={110} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="22 14" opacity={k01(t, 0.6, 1.2)} />
        <Note x={1430} y={520} text="solo un collare di pelo" t={t} at={1.0} size={50} />
      </Dolly>
    );
  }
  const GY = 860, k = 0.95, X = 900;
  const arrow = (x1: number, y1: number, x2: number, y2: number, at: number) => {
    const o = k01(t, at, at + 0.4);
    return o > 0 ? <path d={`M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 60} ${x2} ${y2}`} stroke={RED} strokeWidth={5} fill="none" strokeLinecap="round" opacity={o} /> : null;
  };
  return (
    <Dolly t={t} d={d} z={0.06}>
      <line x1={80} y1={GY + 4} x2={1840} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.5} />
      <g transform={`translate(${X} ${GY}) scale(${k})`}><Quad sp={CAVE_LION} p={stand(CAVE_LION, t, 3.3)} id="ln-s" /></g>
      {arrow(1430, 260, X + 270 * k, GY - 470 * k, 0.4)}
      <Note x={1560} y={230} text="nessuna criniera" t={t} at={0.4} size={50} />
      {arrow(760, 200, X + 40 * k, GY - 560 * k, 1.3)}
      <Note x={640} y={170} text="spalle enormi" t={t} at={1.3} size={50} />
      {arrow(300, 560, X - 560 * k, GY - 120 * k, 2.2)}
      <Note x={290} y={520} text="ciuffo scuro" t={t} at={2.2} size={50} />
    </Dolly>
  );
};

/* дерево ДНК (2.6): общий предок → две ветви, «più di 500.000 anni fa» */
export const SplitTree: React.FC<SP> = ({t, d}) => {
  const g = k01(t, 0.3, 1.6, Easing.inOut(Easing.quad));
  return (
    <Dolly t={t} d={d} z={0.04}>
      <path d={`M300 540 L${300 + 520 * Math.min(1, g * 2)} 540`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {g > 0.5 && <>
        <path d={`M820 540 C960 540 980 330 ${820 + 640 * (g - 0.5) * 2} 330`} stroke={SOFT} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M820 540 C960 540 980 750 ${820 + 640 * (g - 0.5) * 2} 750`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      </>}
      <circle cx={820} cy={540} r={16} fill={RED} opacity={k01(t, 0.9, 1.2)} />
      <g transform="translate(1600 330) scale(0.24)" opacity={k01(t, 1.5, 2)}><Quad sp={LION} p={stand(LION, t)} id="st-af" /></g>
      <g transform="translate(1600 750) scale(0.28)" opacity={k01(t, 1.5, 2)}><Quad sp={CAVE_LION} p={stand(CAVE_LION, t)} id="st-cl" /></g>
      <Txt x={1460} y={420} s={44} a="end" o={k01(t, 1.7, 2.2)}>leone africano</Txt>
      <Txt x={1460} y={840} s={44} a="end" o={k01(t, 1.7, 2.2)}>leone delle caverne</Txt>
      <Note x={820} y={680} text="più di 500.000 anni fa" t={t} at={1.1} size={48} />
      <Txt x={300} y={500} s={40} a="start" o={0.75}>DNA antico</Txt>
    </Dolly>
  );
};

/* шкала времени (7.2, 9.1): метки «N anni fa», подсветка одной */
export const Timeline: React.FC<SP & {marks: {y: number; text: string}[]; hi: number}> = ({t, d, marks, hi}) => {
  const X0 = 220, X1 = 1700, Y = 560, Y0 = 50000, Y1 = 10000;
  const X = (y: number) => X0 + ((Y0 - y) / (Y0 - Y1)) * (X1 - X0);
  const g = k01(t, 0.1, 1.2, Easing.out(Easing.quad));
  const pl = React.useContext(LangContext) === 'pl';
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * g} y2={Y} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {[50000, 40000, 30000, 20000, 10000].map((y) => <g key={y} opacity={k01(t, 0.3, 0.8)}><line x1={X(y)} y1={Y - 14} x2={X(y)} y2={Y + 14} stroke={INK} strokeWidth={4} /><Txt x={X(y)} y={Y + 64} s={34} o={0.7}>{(y / 1000).toFixed(0)}{pl ? '\u00a0000' : '.000'}</Txt></g>)}
      <Txt x={X1 + 40} y={Y + 12} s={34} a="start" o={0.7}>{pl ? 'lat temu' : 'anni fa'}</Txt>
      {marks.map((m, i) => {
        const s = pop(t, 0.6 + i * 0.35, 0.35); const on = i === hi;
        return s > 0 && <g key={i} transform={`translate(${X(m.y)} ${Y}) scale(${s})`}>
          <circle r={on ? 20 : 12} fill={on ? RED : PAPER} stroke={INK} strokeWidth={4} />
          <line x1={0} y1={-24} x2={0} y2={i % 2 ? 120 : -120} stroke={INK} strokeWidth={2.5} opacity={0.6} />
          <Txt x={0} y={i % 2 ? 175 : -140} s={on ? 54 : 40} o={on ? 1 : 0.75} c={on ? RED : INK}>{m.text}</Txt>
        </g>;
      })}
    </Dolly>
  );
};

/* весы / полосы (5.4, 6.8): подпись, значение, масштаб */
export const WeightBars: React.FC<SP & {rows: {label: string; kg: number; text: string; hi?: boolean}[]; max: number; title?: string}> = ({t, d, rows, max, title}) => (
  <Dolly t={t} d={d} z={0.04}>
    {title && <Txt x={960} y={200} s={60}>{title}</Txt>}
    {rows.map((r, i) => {
      const y = 380 + i * 190, w = 1000 * (r.kg / max) * k01(t, 0.3 + i * 0.4, 1.2 + i * 0.4, Easing.out(Easing.cubic));
      return <g key={i}>
        <Txt x={620} y={y + 18} a="end" s={46}>{r.label}</Txt>
        <rect x={660} y={y - 34} width={Math.max(0, w)} height={68} rx={8} fill={r.hi ? RED : SOFT} stroke={INK} strokeWidth={3.5} opacity={0.9} />
        <Txt x={680 + w} y={y + 18} a="start" s={46} o={k01(t, 1.1 + i * 0.4, 1.5 + i * 0.4)}>{r.text}</Txt>
      </g>;
    })}
  </Dolly>
);

/* диета (4.4–4.7): полосы по одной, n — сколько показано */
const DIET = [
  {label: 'renne', v: 0.9, text: '★★★'}, {label: 'cuccioli di orso', v: 0.75, text: '★★★'},
  {label: 'cavalli selvatici', v: 0.4, text: '★'}, {label: 'bisonti', v: 0.35, text: '★'}, {label: 'giovani mammut', v: 0.18, text: 'a volte'},
];
export const DietChart: React.FC<SP & {n: number; from?: number}> = ({t, d, n, from = 0}) => (
  <Dolly t={t} d={d} z={0.04}>
    <Txt x={960} y={170} s={64}>la dieta del leone delle caverne</Txt>
    <line x1={560} y1={230} x2={1360} y2={230} stroke={INK} strokeWidth={3} opacity={0.5} />
    {DIET.slice(0, n).map((r, i) => {
      const y = 330 + i * 145, old = i < from;
      const w = 900 * r.v * (old ? 1 : k01(t, 0.2 + (i - from) * 0.45, 1.0 + (i - from) * 0.45, Easing.out(Easing.cubic)));
      return <g key={i}>
        <Txt x={640} y={y + 16} a="end" s={48}>{r.label}</Txt>
        <rect x={680} y={y - 30} width={Math.max(0, w)} height={60} rx={8} fill={i < 2 ? RED : SOFT} stroke={INK} strokeWidth={3.5} opacity={0.9} />
      </g>;
    })}
  </Dolly>
);

/* прайд: африканский до 15 против 2–4 (4.13–4.14); cross — перечеркнуть большой прайд */
export const PrideCompare: React.FC<SP & {cross?: boolean}> = ({t, d, cross}) => {
  const mini = (sp: Species, x: number, y: number, k: number, key: string, at: number) => {
    const o = k01(t, at, at + 0.3); return o > 0 && <g key={key} opacity={o} transform={`translate(${x} ${y}) scale(${k})`}><Quad sp={sp} p={stand(sp, t + x * 0.01)} id={key} /></g>;
  };
  const af = Array.from({length: 15}, (_, i) => mini(LION, 160 + (i % 5) * 140, 440 + Math.floor(i / 5) * 190, 0.17, `pa${i}`, 0.3 + i * 0.06));
  const cl = [0, 1, 2].map((i) => mini(CAVE_LION, 1220 + i * 190, 660, 0.25, `pc${i}`, 1.6 + i * 0.15));
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Txt x={500} y={230} s={54}>savana: fino a 15</Txt>
      <Txt x={1430} y={230} s={54}>steppa: 2–4</Txt>
      <line x1={980} y1={290} x2={980} y2={900} stroke={INK} strokeWidth={3} opacity={0.35} strokeDasharray="10 12" />
      {af}{cl}
      {cross && <path d="M140 300 L880 960 M880 300 L140 960" stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={0.85 * k01(t, 0.8, 1.2)} />}
    </Dolly>
  );
};

/* три варианта (гл. 8): sel — какой выделен (0 = все), bad — какие перечёркнуты */
export const Choices: React.FC<SP & {sel: number; bad?: number[]; good?: boolean}> = ({t, d, sel, bad = [], good}) => {
  const items = [
    {n: 1, text: 'scappare'}, {n: 2, text: 'nascondersi'}, {n: 3, text: 'restare in piedi'},
  ];
  return (
    <Dolly t={t} d={d} z={0.05}>
      {items.map((it, i) => {
        const x = 380 + i * 580, on = sel === 0 || sel === it.n, o = on ? 1 : 0.3, s = pop(t, 0.15 + (sel === 0 ? i * 0.3 : 0), 0.35);
        return <g key={i} opacity={o} transform={`translate(${x} 540) scale(${s * (sel === it.n ? 1.12 : 1)})`}>
          <rect x={-240} y={-200} width={480} height={400} rx={18} fill="#efe3c8" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={-40} s={150}>{it.n}</Txt>
          <Txt x={0} y={110} s={58}>{it.text}</Txt>
          {bad.includes(it.n) && <path d="M-200 -160 L200 160 M200 -160 L-200 160" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={k01(t, 0.5, 0.8)} />}
          {good && it.n === 3 && <path d="M-120 20 L-30 120 L150 -120" stroke="#4f7a3a" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k01(t, 0.6, 1)} />}
        </g>;
      })}
    </Dolly>
  );
};

/* советы (8.19): список действий появляется по одному */
export const Tips: React.FC<SP & {items: string[]}> = ({t, d, items}) => (
  <Dolly t={t} d={d} z={0.04}>
    <Txt x={960} y={220} s={66}>scelta 3</Txt>
    {items.map((s, i) => <g key={i} opacity={k01(t, 0.3 + i * 0.7, 0.7 + i * 0.7)}>
      <path d={`M560 ${375 + i * 150} l22 24 l44 -50`} stroke="#4f7a3a" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Txt x={660} y={392 + i * 150} a="start" s={60}>{s}</Txt>
    </g>)}
  </Dolly>
);

/* пещерный медведь рядом со львом (6.8) */
export const BearVsLion: React.FC<SP> = ({t, d}) => {
  const GY = 840;
  return (
    <Dolly t={t} d={d}>
      <line x1={120} y1={GY + 4} x2={1800} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.6} />
      <g transform={`translate(760 ${GY}) scale(0.62)`} opacity={k01(t, 0.2, 0.8)}><Quad sp={BEAR} p={stand(BEAR, t, 2.6)} id="bv-b" /></g>
      <g transform={`translate(1520 ${GY}) scale(0.5)`} opacity={k01(t, 0.9, 1.5)}><Quad sp={CAVE_LION} p={stand(CAVE_LION, t, 3.4)} id="bv-l" /></g>
      <Note x={560} y={970} text="orso delle caverne · 500–600 kg" t={t} at={0.6} size={46} />
      <Note x={1440} y={970} text="leone · 350 kg" t={t} at={1.3} size={46} />
    </Dolly>
  );
};
