// Ice Age Encounters, эп. 4 (elefanti d'Italia, 12-08): инфографика в тёмном стиле (глубокий фон, кремовый текст, золотые линии).
// Слоны — вырезки наших 3D-моделей строго сбоку (ice_age/blender/cutouts_ep4.py → public/iceage/ep4/art/cut_*.png), рост точный.
import React from 'react';
import {Easing} from 'remotion';
import {Human, humanStand, HumanPose} from './human';
import {HAND, k01, pop, SvgImg} from './scenes';
import {SP, Note} from './ep3_kit';

const INK = '#f1e4c6', PAPER = '#1a1612', RED = '#ec7a45', SOFT = '#8a7650', GREEN = '#9cc86f', COLD = '#8fc0d6', GOLD = '#c9a96a', CARD = '#221c16';
const human = (t: number, blinkAt = 9): HumanPose => ({dy: 0, lean: 0, head: 0, blink: t > blinkAt && t < blinkAt + 0.14, ...humanStand(), armN: {swing: 0, bend: 0.1}, armF: {swing: 0, bend: 0.1}});
const Dolly: React.FC<{t: number; d: number; children: React.ReactNode; z?: number; cx?: number; cy?: number}> = ({t, d, children, z = 0.05, cx = 960, cy = 600}) => (
  <g>
    <defs>
      <radialGradient id="d4-bg" cx="50%" cy="42%" r="80%"><stop offset="0%" stopColor="#2b241c" /><stop offset="55%" stopColor="#17130f" /><stop offset="100%" stopColor="#090807" /></radialGradient>
      <filter id="d4-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={5} /><feColorMatrix values="0 0 0 0 1  0 0 0 0 0.94  0 0 0 0 0.82  0 0 0 0.045 0" /></filter>
    </defs>
    <rect width={1920} height={1080} fill="url(#d4-bg)" />
    <rect width={1920} height={1080} filter="url(#d4-grain)" style={{mixBlendMode: 'screen'}} />
    <rect x={38} y={38} width={1844} height={1004} fill="none" stroke={GOLD} strokeWidth={2.5} opacity={0.5} />
    <rect x={46} y={46} width={1828} height={988} fill="none" stroke={GOLD} strokeWidth={1.2} opacity={0.3} />
    <g transform={`translate(${cx} ${cy}) scale(${(1 + z * k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin))).toFixed(4)}) translate(${-cx} ${-cy})`}>{children}</g>
  </g>
);
const Txt: React.FC<{x: number; y: number; s?: number; a?: 'start' | 'middle' | 'end'; o?: number; c?: string; children: React.ReactNode}> = ({x, y, s = 52, a = 'middle', o = 1, c = INK, children}) =>
  <text x={x} y={y} textAnchor={a} fontFamily={HAND} fontWeight={700} fontSize={s} fill={c} opacity={o}>{children}</text>;
const Ruler: React.FC<{x: number; y0: number; y1: number; text: string; o: number; c?: string; left?: boolean}> = ({x, y0, y1, text, o, c = INK, left}) => o <= 0 ? null : (
  <g opacity={o}>
    <line x1={x} y1={y0} x2={x} y2={y1} stroke={c} strokeWidth={4} />
    <line x1={x - 18} y1={y0} x2={x + 18} y2={y0} stroke={c} strokeWidth={4} /><line x1={x - 18} y1={y1} x2={x + 18} y2={y1} stroke={c} strokeWidth={4} />
    <Txt x={x + (left ? -30 : 30)} y={(y0 + y1) / 2 + 22} a={left ? 'end' : 'start'} s={68} c={c}>{text}</Txt>
  </g>
);

/* вырезка слона: x — центр, gy — земля, h — рост (м), pxm — пикселей на метр */
const CUTS = {antiquus: {pxm: 244.95, h: 4.158}, mammoth: {pxm: 284.35, h: 3.234}} as const;
type CutKind = keyof typeof CUTS;
export const Eleph: React.FC<{kind: CutKind; x: number; gy: number; h: number; pxm: number; o?: number; flip?: boolean; tone?: string}> = ({kind, x, gy, h, pxm, o = 1, flip, tone}) => {
  const c = CUTS[kind], f = (pxm / c.pxm) * (h / c.h), w = 1800 * f, hh = 1100 * f;
  return (
    <g opacity={o} transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <SvgImg src={`iceage/ep4/art/cut_${kind}.png`} x={x - w / 2} y={gy - hh} w={w} h={hh} fit="meet" style={tone ? {filter: tone} : undefined} />
    </g>
  );
};
const Man: React.FC<{x: number; gy: number; pxm: number; t: number; o?: number}> = ({x, gy, pxm, t, o = 1}) =>
  <g opacity={o} transform={`translate(${x} ${gy}) scale(${pxm * 0.001})`}><Human p={human(t, 2.4)} id={`m4-${Math.round(x)}`} /></g>;
const House: React.FC<{x: number; gy: number; pxm: number; o?: number}> = ({x, gy, pxm, o = 1}) => {
  const w = 6 * pxm, fl = 3 * pxm;
  return (
    <g opacity={o} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <rect x={x - w / 2} y={gy - 2 * fl} width={w} height={2 * fl} fill="#3a3128" />
      <path d={`M${x - w / 2 - 20} ${gy - 2 * fl} L${x} ${gy - 2 * fl - 1.6 * pxm} L${x + w / 2 + 20} ${gy - 2 * fl}`} fill="#5a4632" />
      <line x1={x - w / 2} y1={gy - fl} x2={x + w / 2} y2={gy - fl} strokeDasharray="10 8" opacity={0.6} />
      {[-1, 1].map((s) => <rect key={s} x={x + s * w * 0.25 - 0.45 * pxm} y={gy - fl - 2.1 * pxm} width={0.9 * pxm} height={1.1 * pxm} fill="#e9c77a" opacity={0.85} />)}
      <rect x={x - 0.5 * pxm} y={gy - 2.2 * pxm} width={1 * pxm} height={2.2 * pxm} fill="#6b4e33" />
    </g>
  );
};
const Car: React.FC<{x: number; gy: number; pxm: number; o?: number}> = ({x, gy, pxm, o = 1}) => {
  const L = 4.4 * pxm, H = 1.45 * pxm, r = 0.33 * pxm;
  return (
    <g opacity={o} stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d={`M${x - L / 2} ${gy - r} L${x - L / 2} ${gy - H * 0.55} Q${x - L / 2} ${gy - H * 0.62} ${x - L * 0.36} ${gy - H * 0.64} L${x - L * 0.22} ${gy - H} L${x + L * 0.18} ${gy - H} L${x + L * 0.32} ${gy - H * 0.64} Q${x + L / 2} ${gy - H * 0.6} ${x + L / 2} ${gy - H * 0.45} L${x + L / 2} ${gy - r} Z`} fill="#4f6366" />
      {[-0.3, 0.3].map((s) => <circle key={s} cx={x + s * L} cy={gy - r} r={r} fill="#0e0c0a" />)}
    </g>
  );
};

/* ряд по росту: items слева направо, появляются по очереди; ruler — у кого мерка */
type Who = 'human' | 'african' | 'antiquus' | 'mammoth' | 'dwarf' | 'house' | 'car';
const H_OF: Record<Who, number> = {human: 1.75, african: 3.2, antiquus: 4.0, mammoth: 3.0, dwarf: 1.0, house: 7.6, car: 1.45};
export const SizeLine: React.FC<SP & {items: {w: Who; x: number; label?: string; ruler?: string; at?: number}[]; pxm?: number; gy?: number; title?: string}> = ({t, d, items, pxm = 150, gy = 900, title}) => (
  <Dolly t={t} d={d} z={0.04} cy={gy - 200}>
    <line x1={80} y1={gy + 4} x2={1840} y2={gy + 4} stroke={INK} strokeWidth={4} opacity={0.6} />
    {title && <Txt x={960} y={130} s={60}>{title}</Txt>}
    {items.map((it, i) => {
      const at = it.at ?? 0.2 + i * 0.45, o = k01(t, at, at + 0.45);
      const h = H_OF[it.w];
      const body = it.w === 'human' ? <Man x={it.x} gy={gy} pxm={pxm} t={t} o={o} />
        : it.w === 'house' ? <House x={it.x} gy={gy} pxm={pxm} o={o} />
        : it.w === 'car' ? <Car x={it.x} gy={gy} pxm={pxm} o={o} />
        : <Eleph kind={it.w === 'mammoth' ? 'mammoth' : 'antiquus'} x={it.x} gy={gy} h={h} pxm={pxm} o={o}
            tone={it.w === 'african' ? 'saturate(0.6) brightness(1.08)' : undefined} />;
      return <g key={i}>
        {body}
        {it.label && <Txt x={it.x} y={gy + 82} s={60} o={o}>{it.label}</Txt>}
        {it.ruler && <Ruler x={it.x + (it.w === 'human' ? 90 : (h * pxm) * 0.95)} y0={gy} y1={gy - h * pxm} text={it.ruler} o={k01(t, at + 0.5, at + 0.9)} c={it.w === 'antiquus' ? RED : INK} />}
      </g>;
    })}
  </Dolly>
);

/* большие числа на карточках (еда в день, мясо, зубы, бивни) */
export const BigNums: React.FC<SP & {items: {n: string; s: string; hi?: boolean}[]; title?: string}> = ({t, d, items, title}) => (
  <Dolly t={t} d={d} z={0.04}>
    {title && <Txt x={960} y={200} s={60}>{title}</Txt>}
    {items.map((it, i) => {
      const N = items.length, w = N === 1 ? 900 : N === 2 ? 720 : 520, gap = N === 1 ? 0 : N === 2 ? 800 : 580;
      const x = 960 + (i - (N - 1) / 2) * gap, s = pop(t, 0.25 + i * 0.55, 0.4);
      return s > 0 && <g key={i} transform={`translate(${x} 580) scale(${s}) rotate(${i % 2 ? 1.2 : -1.2})`}>
        <rect x={-w / 2} y={-230} width={w} height={460} rx={18} fill={CARD} stroke={GOLD} strokeWidth={4} />
        <Txt x={0} y={20} s={N === 3 ? 120 : 150} c={it.hi ? RED : INK}>{it.n}</Txt>
        <Txt x={0} y={140} s={N === 3 ? 44 : 52}>{it.s}</Txt>
      </g>;
    })}
  </Dolly>
);

/* регола островов: гигант уменьшается от поколения к поколению */
export const IslandShrink: React.FC<SP & {stage: 0 | 1}> = ({t, d, stage}) => {
  const GY = 860, PXM = 105, hs = [4.0, 3.1, 2.3, 1.6, 1.0], xs = [420, 850, 1180, 1440, 1650];
  return (
    <Dolly t={t} d={d} z={0.04} cy={700}>
      <line x1={120} y1={GY + 4} x2={1800} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.6} />
      {hs.map((h, i) => <Eleph key={i} kind="antiquus" x={xs[i]} gy={GY} h={h} pxm={PXM} o={stage === 1 ? 1 : k01(t, 0.2 + i * 0.5, 0.6 + i * 0.5)} />)}
      <path d={`M300 ${GY + 70} L1650 ${GY + 70}`} stroke={RED} strokeWidth={6} opacity={stage === 1 ? 1 : k01(t, 0.4, 2.4)} markerEnd="url(#is-arr)" />
      <defs><marker id="is-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill={RED} /></marker></defs>
      <Txt x={960} y={GY + 160} s={62} o={stage === 1 ? 1 : k01(t, 1.6, 2.2)}>generazione dopo generazione</Txt>
      <Txt x={420} y={330} s={66} o={k01(t, 0.3, 0.8)}>4 m · 10 t</Txt>
      <Txt x={1650} y={640} s={66} c={RED} o={stage === 1 ? 1 : k01(t, 2.3, 2.8)}>1 m · 300 kg</Txt>
      {stage === 1 && <Note x={960} y={200} text="−200 kg  ·  −4 cm  a generazione" t={t} at={0.3} size={56} />}
    </Dolly>
  );
};

/* три карточки: выбор или теории (sel 0 — все, иначе одна ярче; bad — крест; good — галочка) */
export const Cards3: React.FC<SP & {items: string[]; sel: number; bad?: number[]; good?: number; nums?: boolean}> = ({t, d, items, sel, bad = [], good = 0, nums = true}) => (
  <Dolly t={t} d={d} z={0.05}>
    {items.map((text, i) => {
      const n = i + 1, x = 380 + i * 580, on = sel === 0 || sel === n, s = pop(t, 0.15 + (sel === 0 ? i * 0.3 : 0), 0.35);
      return <g key={i} opacity={on ? 1 : 0.3} transform={`translate(${x} 540) scale(${s * (sel === n ? 1.12 : 1)})`}>
        <rect x={-240} y={-200} width={480} height={400} rx={18} fill={CARD} stroke={GOLD} strokeWidth={4} />
        {nums && <Txt x={0} y={-40} s={150}>{n}</Txt>}
        <Txt x={0} y={nums ? 110 : 20} s={text.length > 14 ? 46 : 58}>{text}</Txt>
        {bad.includes(n) && <path d="M-200 -160 L200 160 M200 -160 L-200 160" stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={k01(t, 0.5, 0.8)} />}
        {good === n && <path d="M120 -170 L165 -125 L235 -215" stroke={GREEN} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k01(t, 0.6, 1)} />}
      </g>;
    })}
  </Dolly>
);

/* климат ледниковой эпохи: волна холод/тепло, тёплые пики подписаны «interglaciali» */
export const ClimateWave: React.FC<SP & {warm?: boolean}> = ({t, d, warm}) => {
  const X0 = 200, X1 = 1720, Y0 = 560, A = 210;
  const f = (u: number) => Math.sin(u * Math.PI * 2 * 4.3 + 0.6) * 0.75 + Math.sin(u * Math.PI * 2 * 11 + 1.3) * 0.25;
  const g = k01(t, 0.1, 2.0, Easing.inOut(Easing.quad));
  const pts: string[] = []; for (let i = 0; i <= 200 * g; i++) { const u = i / 200; pts.push(`${(X0 + u * (X1 - X0)).toFixed(1)},${(Y0 - f(u) * A).toFixed(1)}`); }
  return (
    <Dolly t={t} d={d} z={0.04}>
      <rect x={X0} y={Y0 - A - 40} width={X1 - X0} height={A + 40} fill="#ec7a45" opacity={0.12} />
      <rect x={X0} y={Y0} width={X1 - X0} height={A + 40} fill="#8fc0d6" opacity={0.12} />
      <Txt x={X0 - 30} y={Y0 - A + 10} a="end" s={44} c={RED}>caldo</Txt>
      <Txt x={X0 - 30} y={Y0 + A} a="end" s={44} c={COLD}>freddo</Txt>
      <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke={INK} strokeWidth={2} strokeDasharray="10 10" opacity={0.5} />
      <polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <Txt x={(X0 + X1) / 2} y={Y0 + A + 120} s={40} o={0.7}>← 400.000 anni fa · · · oggi →</Txt>
      {warm && [0.055, 0.29, 0.52, 0.75].map((u, i) => (
        <g key={i} opacity={k01(t, 0.6 + i * 0.3, 1.0 + i * 0.3)}>
          <circle cx={X0 + u * (X1 - X0)} cy={Y0 - f(u) * A} r={16} fill={RED} />
        </g>
      ))}
      {warm && <Note x={960} y={190} text="interglaciali" t={t} at={1.6} size={60} />}
    </Dolly>
  );
};

/* шкала времени с любым диапазоном (лет назад): метки сверху/снизу, hi — красная */
export const TimelineK: React.FC<SP & {y0: number; y1: number; ticks: number[]; marks: {y: number; text: string; at?: number}[]; hi?: number[]}> = ({t, d, y0, y1, ticks, marks, hi = []}) => {
  const X0 = 220, X1 = 1700, Y = 560;
  const X = (y: number) => X0 + ((y0 - y) / (y0 - y1)) * (X1 - X0);
  const g = k01(t, 0.1, 1.2, Easing.out(Easing.quad));
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={X0} y1={Y} x2={X0 + (X1 - X0) * g} y2={Y} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {ticks.map((y) => <g key={y} opacity={k01(t, 0.3, 0.8)}><line x1={X(y)} y1={Y - 14} x2={X(y)} y2={Y + 14} stroke={INK} strokeWidth={4} /><Txt x={X(y)} y={Y + 64} s={34} o={0.7}>{y === 0 ? 'oggi' : y.toLocaleString('it-IT')}</Txt></g>)}
      <Txt x={X1 + 40} y={Y + 12} s={34} a="start" o={0.7}>anni fa</Txt>
      {marks.map((m, i) => {
        const s = pop(t, m.at ?? 0.6 + i * 0.5, 0.35); const on = hi.includes(i);
        return s > 0 && <g key={i} transform={`translate(${X(m.y)} ${Y}) scale(${s})`}>
          <circle r={on ? 20 : 12} fill={on ? RED : PAPER} stroke={INK} strokeWidth={4} />
          <line x1={0} y1={-24} x2={0} y2={i % 2 ? 120 : -120} stroke={INK} strokeWidth={2.5} opacity={0.6} />
          <Txt x={0} y={i % 2 ? 175 : -140} s={on ? 52 : 40} o={on ? 1 : 0.8} c={on ? RED : INK}>{m.text}</Txt>
        </g>;
      })}
    </Dolly>
  );
};

/* полосы веса (тёмная копия WeightBars из эп.3) */
export const WeightBars: React.FC<SP & {rows: {label: string; kg: number; text: string; hi?: boolean}[]; max: number; title?: string}> = ({t, d, rows, max, title}) => (
  <Dolly t={t} d={d} z={0.04}>
    {title && <Txt x={960} y={200} s={60}>{title}</Txt>}
    {rows.map((r, i) => {
      const y = 380 + i * 190, w = 1000 * (r.kg / max) * k01(t, 0.3 + i * 0.4, 1.2 + i * 0.4, Easing.out(Easing.cubic));
      return <g key={i}>
        <Txt x={620} y={y + 18} a="end" s={46}>{r.label}</Txt>
        <rect x={660} y={y - 34} width={Math.max(0, w)} height={68} rx={8} fill={r.hi ? RED : SOFT} stroke={GOLD} strokeWidth={2.5} opacity={0.95} />
        <Txt x={680 + w} y={y + 18} a="start" s={46} o={k01(t, 1.1 + i * 0.4, 1.5 + i * 0.4)}>{r.text}</Txt>
      </g>;
    })}
  </Dolly>
);

/* меню на день: 200 кг растений (стог), 100+ л воды (ванны) */
export const DailyMenu: React.FC<SP> = ({t, d}) => (
  <BigNums t={t} d={d} title="ogni giorno" items={[{n: '200 kg', s: 'di foglie, rami e cortecce'}, {n: '100+ l', s: "d'acqua"}]} />
);

/* голова гиганта крупно: костный гребень на макушке (вырезка смотрит вправо, макушка ~ (1250, 90), глаз ~ (1280, 326) из 1800×1100) */
export const HeadCrest: React.FC<SP> = ({t, d}) => {
  const f = 2.2, x0 = 960 - 1250 * f, y0 = 62;   // макушка (1250, 90) → экран (960, 260)
  const o = k01(t, 0.6, 1.1);
  return (
    <Dolly t={t} d={d} z={0.05} cx={960} cy={420}>
      <SvgImg src="iceage/ep4/art/cut_antiquus.png" x={x0} y={y0} w={1800 * f} h={1100 * f} fit="meet" />
      <path d="M690 330 Q960 140 1240 320" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - o)} />
      <Note x={1500} y={170} text="cresta ossea" t={t} at={1.0} />
    </Dolly>
  );
};

/* список с галочками и заголовком; at — когда появляется пункт (с начала склейки) */
export const ListN: React.FC<SP & {title?: string; items: {s: string; at?: number}[]; mark?: 'check' | 'dot'}> = ({t, d, title, items, mark = 'dot'}) => (
  <Dolly t={t} d={d} z={0.04}>
    {title && <Txt x={960} y={210} s={64}>{title}</Txt>}
    {items.map((it, i) => {
      const at = it.at ?? 0.3 + i * 0.7, y = (title ? 380 : 300) + i * 150 + (4 - items.length) * 50;
      return <g key={i} opacity={k01(t, at, at + 0.4)}>
        {mark === 'check'
          ? <path d={`M520 ${y - 17} l22 24 l44 -50`} stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : <circle cx={550} cy={y - 14} r={14} fill={RED} />}
        <Txt x={620} y={y} a="start" s={60}>{it.s}</Txt>
      </g>;
    })}
  </Dolly>
);

/* вертикальное фото на весь кадр: размытая копия на фоне + само фото целиком (без серых полос и подписей; авторы — в описании) */
export const PhotoFill: React.FC<SP & {src: string}> = ({t, d, src}) => {
  const z = 1 + 0.04 * k01(t, 0, Math.max(1, d), Easing.inOut(Easing.quad));
  return (
    <g>
      <rect width={1920} height={1080} fill="#2a2420" />
      <SvgImg src={src} x={-60} y={-60} w={2040} h={1200} style={{filter: 'blur(28px) brightness(0.55)'}} />
      <g transform={`translate(960 540) scale(${z.toFixed(4)}) translate(-960 -540)`}>
        <SvgImg src={src} x={0} y={0} w={1920} h={1080} fit="meet" />
      </g>
    </g>
  );
};
