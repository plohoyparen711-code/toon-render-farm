// АВТОГЕНЕРАЦИЯ: ice_age/pl/make_ep1_pl.py — не править руками
// Ice Age Encounters, эп. 1 (Smilodon, IT; переделка в стиле эп. 3, 12-07): инфографика на бумаге.
// Тушь INK, бумага PAPER, рукописный HAND. Звери — те же кодовые риги, что в кадрах (Smilo, LION, BISON, HORSE, CAMEL, Human).
import React from 'react';
import {Easing} from 'remotion';
import {Quad, quadStand, quadGait, QuadPose, Species} from './quad';
import {LION} from './lion';
import {BISON} from './bison';
import {HORSE} from './horse';
import {CAMEL} from './camel';
import {DIRE_WOLF} from './wolf';
import {Human, humanStand, HumanPose} from './human';
import {Smilo, SmiloPose, standLegs, walkGait} from './smilo';
import {HAND, k01, pop} from './scenes';
import {SP, Note} from './ep3_kit';

const INK = '#3d2416', PAPER = '#f2eadb', RED = '#a64a30', SOFT = '#c9b48d', GREEN = '#4f7a3a', TAR = '#1d1714';
const MU = 1.2 / 560;                 // метров на единицу четвероногого рига
const SMU = 1 / 625;                  // метров на единицу рига смилодона (холка fatalis ~1 м)
const stand = (sp: Species, t: number, blinkAt = 9): QuadPose => ({dy: 0, head: 0, jaw: 0, tail: Math.sin(t * 1.4) * 3, legs: quadStand(sp), blink: t > blinkAt && t < blinkAt + 0.14});
const smi = (t: number, o: Partial<SmiloPose> = {}, blinkAt = 9): SmiloPose => ({dy: 0, head: 0, jaw: 0, blink: t > blinkAt && t < blinkAt + 0.14, tail: Math.sin(t * 1.3) * 3, legs: standLegs(), ...o});
const human = (t: number, blinkAt = 9, arms = 0): HumanPose => ({dy: 0, lean: 0, head: 0, blink: t > blinkAt && t < blinkAt + 0.14, ...humanStand(),
  armN: {swing: -arms * 150, bend: 0.1}, armF: {swing: -arms * 150, bend: 0.1}});
const Dolly: React.FC<{t: number; d: number; children: React.ReactNode; z?: number; cx?: number; cy?: number}> = ({t, d, children, z = 0.05, cx = 960, cy = 600}) => (
  <g>
    <rect width={1920} height={1080} fill={PAPER} />
    <g transform={`translate(${cx} ${cy}) scale(${(1 + z * k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin))).toFixed(4)}) translate(${-cx} ${-cy})`}>{children}</g>
    <rect x={38} y={38} width={1844} height={1004} fill="none" stroke={INK} strokeWidth={2} opacity={0.35} />
  </g>
);
const Txt: React.FC<{x: number; y: number; s?: number; a?: 'start' | 'middle' | 'end'; o?: number; c?: string; children: React.ReactNode}> = ({x, y, s = 52, a = 'middle', o = 1, c = INK, children}) =>
  <text x={x} y={y} textAnchor={a} fontFamily={HAND} fontWeight={700} fontSize={s} fill={c} opacity={o}>{children}</text>;
const Ruler: React.FC<{x: number; y0: number; y1: number; text: string; o: number; c?: string}> = ({x, y0, y1, text, o, c = INK}) => o <= 0 ? null : (
  <g opacity={o}>
    <line x1={x} y1={y0} x2={x} y2={y1} stroke={c} strokeWidth={4} />
    <line x1={x - 18} y1={y0} x2={x + 18} y2={y0} stroke={c} strokeWidth={4} /><line x1={x - 18} y1={y1} x2={x + 18} y2={y1} stroke={c} strokeWidth={4} />
    <Txt x={x + 30} y={(y0 + y1) / 2 + 16} a="start" s={48} c={c}>{text}</Txt>
  </g>
);
const Ground: React.FC<{y: number; x0?: number; x1?: number}> = ({y, x0 = 120, x1 = 1800}) => <line x1={x0} y1={y + 4} x2={x1} y2={y + 4} stroke={INK} strokeWidth={4} opacity={0.55} />;
// пунктирное кольцо-подсветка
const Ring: React.FC<{x: number; y: number; rx: number; ry: number; o: number}> = ({x, y, rx, ry, o}) => o <= 0 ? null :
  <ellipse cx={x} cy={y} rx={rx * (0.9 + 0.1 * o)} ry={ry * (0.9 + 0.1 * o)} fill={RED} fillOpacity={0.07 * o} stroke={RED} strokeWidth={6} strokeDasharray="26 16" opacity={o} />;

/* 4.2–4.13: размеры. 0 — лев и fatalis рядом; 1 — постройка (короткая коробка, хвост, шея, лапы); 2 — populator и человек; 3 — 400 кг = 5 человек */
export const SmiloSize: React.FC<SP & {stage: 0 | 1 | 2 | 3}> = ({t, d, stage}) => {
  const GY = 860;
  if (stage === 0) {
    const PXM = 330;
    return (
      <Dolly t={t} d={d}>
        <Ground y={GY} />
        <g transform={`translate(640 ${GY}) scale(${PXM * MU})`}><Quad sp={LION} p={stand(LION, t, 2.2)} id="ss-l" /></g>
        <g transform={`translate(1400 ${GY}) scale(${PXM * SMU})`} opacity={k01(t, 0.2, 0.7)}><Smilo p={smi(t, {}, 3.1)} id="ss-s" /></g>
        <Note x={560} y={990} text="lew · 190 kg" t={t} at={0.4} size={48} />
        <Note x={1340} y={990} text="Smilodon fatalis · 160–280 kg" t={t} at={1.0} size={48} />
      </Dolly>
    );
  }
  if (stage === 1) {
    const PXM = 420, x = 980;
    const sc = PXM * SMU;
    const at = (u: number, v: number) => [x + u * sc, GY + v * sc] as const;
    const parts: [number, number, number, number, string, number][] = [[-575, -430, 90, 80, 'krótki ogon', 0.5], [330, -500, 140, 150, 'masywna szyja', 1.4], [130, -200, 150, 280, 'łapy kulturysty', 2.3]];
    return (
      <Dolly t={t} d={d} z={0.04}>
        <Ground y={GY} />
        <g transform={`translate(${x} ${GY}) scale(${sc})`}><Smilo p={smi(t, {}, 2.6)} id="ss-b" /></g>
        {parts.map(([u, v, rx, ry, txt, a0], i) => {
          const [px, py] = at(u, v), o = k01(t, a0, a0 + 0.4);
          return <g key={i}><Ring x={px} y={py} rx={rx * sc} ry={ry * sc} o={o} />
            {o > 0 && <Txt x={px + (i === 0 ? -40 : i === 1 ? 120 : 60)} y={py + (i === 1 ? -ry * sc - 30 : i === 2 ? ry * sc + 80 : -ry * sc - 30)} s={50} c={RED} o={o} a={i === 0 ? 'end' : 'start'}>{txt}</Txt>}
          </g>;
        })}
      </Dolly>
    );
  }
  if (stage === 2) {
    const PXM = 380, sx = 1180, hx = 560;
    const k = PXM * SMU * 1.2;                       // populator: холка ~1,2 м
    return (
      <Dolly t={t} d={d} z={0.04} cy={700}>
        <Ground y={GY} />
        <g transform={`translate(${hx} ${GY}) scale(${PXM * 0.001})`}><Human p={human(t, 2.4)} id="ss-h" /></g>
        <g transform={`translate(${sx} ${GY}) scale(${k})`} opacity={k01(t, 0.1, 0.6)}><Smilo p={smi(t, {head: -4}, 3.3)} id="ss-p" /></g>
        <Ruler x={1640} y0={GY} y1={GY - 1.2 * PXM} text="1,2 m" o={k01(t, 0.6, 1.1)} c={RED} />
        <line x1={hx - 60} y1={GY - 1.62 * PXM} x2={sx + 520 * k} y2={GY - 1.62 * PXM} stroke={RED} strokeWidth={3} strokeDasharray="14 10" opacity={k01(t, 1.2, 1.7)} />
        <Note x={1180} y={200} text="Smilodon populator · do 400+ kg" t={t} at={0.5} size={50} />
      </Dolly>
    );
  }
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Ground y={760} x0={80} x1={1840} />
      <g transform={`translate(560 760) scale(${300 * SMU * 1.2})`}><Smilo p={smi(t, {}, 2.8)} id="ss-w" /></g>
      <Txt x={500} y={900} s={60}>~ 400 kg</Txt>
      <Txt x={1000} y={600} s={140} o={pop(t, 0.3, 0.3)}>=</Txt>
      {Array.from({length: 5}, (_, i) => {
        const s = pop(t, 0.5 + i * 0.18, 0.3);
        return s > 0 && <g key={i} transform={`translate(${1220 + i * 135} 760) scale(${0.25 * s})`}><Human p={human(t + i, 9)} id={`ss-m${i}`} /></g>;
      })}
      <Note x={1490} y={900} text="5 dorosłych mężczyzn" t={t} at={1.4} size={50} />
    </Dolly>
  );
};

/* лев длинный и стройный — смилодон короткий и плотный (4.4–4.5) */
export const BuildCompare: React.FC<SP> = ({t, d}) => {
  const GY = 820, PXM = 300;
  const lg = quadGait(LION, t + 4, 1.4);
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Ground y={GY} />
      <g transform={`translate(560 ${GY}) scale(${PXM * MU})`}><Quad sp={LION} p={{dy: lg.dy, head: 0, jaw: 0, tail: Math.sin(t * 3) * 4, legs: lg.legs, blink: false}} id="bc-l" /></g>
      <g transform={`translate(1380 ${GY}) scale(${PXM * SMU})`} opacity={k01(t, 1.3, 1.8)}><Smilo p={smi(t, {}, 3.2)} id="bc-s" /></g>
      <Note x={500} y={960} text="długi, smukły: do pościgu" t={t} at={0.4} size={46} />
      <Note x={1360} y={960} text="krótki, krępy: niedźwiedź z głową kota" t={t} at={1.8} size={46} />
    </Dolly>
  );
};

/* сабля 17–18 см рядом с кухонным ножом; serr — крупно зазубрины (1.16, 5.2–5.4) */
export const Saber: React.FC<SP & {serr?: boolean}> = ({t, d, serr}) => {
  const PX = 52;   // px на см
  const L = 18 * PX;
  const sab = `M0 0 C${L * 0.18} ${-40} ${L * 0.6} ${-30} ${L} ${40} C${L * 0.62} ${40} ${L * 0.2} ${70} 0 ${120} Z`;
  const g = k01(t, 0.2, 1.2, Easing.out(Easing.cubic));
  return (
    <Dolly t={t} d={d} z={serr ? 0.12 : 0.04} cx={serr ? 1250 : 960} cy={serr ? 470 : 600}>
      <g transform="translate(480 420)">
        <path d={sab} fill="#efe6cf" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${L * 0.08} 18 C${L * 0.4} 0 ${L * 0.7} 10 ${L * 0.94} 38`} stroke={SOFT} strokeWidth={10} fill="none" strokeLinecap="round" />
        {/* зазубрины по заднему краю */}
        {Array.from({length: 26}, (_, i) => { const u = 0.25 + i * 0.028, x = L * u, y = 40 * u * u - 34 + (u > 0.6 ? (u - 0.6) * 170 : 0);
          return <path key={i} d={`M${x} ${y} l7 -9 l7 9`} fill="none" stroke={INK} strokeWidth={3} opacity={serr ? 1 : 0.6} />; })}
      </g>
      {/* кухонный нож */}
      <g transform="translate(480 700)" opacity={g}>
        <path d={`M0 0 L${17 * PX} 0 C${17 * PX + 60} 10 ${17 * PX + 80} 40 ${17 * PX + 70} 70 L0 70 Z`} fill="#dfe3e4" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <rect x={-300} y={6} width={300} height={58} rx={20} fill="#6b4a33" stroke={INK} strokeWidth={5} />
      </g>
      <line x1={480} y1={930} x2={480 + L * g} y2={930} stroke={RED} strokeWidth={5} />
      <Txt x={480 + L / 2} y={1000} s={56} c={RED} o={k01(t, 1.0, 1.4)}>17–18 cm</Txt>
      {serr && <Note x={1250} y={250} text="płaskie jak ostrza, ząbkowane" t={t} at={0.5} size={50} />}
    </Dolly>
  );
};

/* раскрытие пасти: ты ~40° — смилодон >100° (5.5–5.10) */
export const Gape: React.FC<SP & {who: 'you' | 'smilo' | 'both'}> = ({t, d, who}) => {
  const Arc: React.FC<{x: number; y: number; a: number; c: string; label: string; o: number}> = ({x, y, a, c, label, o}) => {
    const R = 300, r = (deg: number) => [x + R * Math.cos((-deg * Math.PI) / 180), y + R * Math.sin((-deg * Math.PI) / 180)];
    const [ex, ey] = r(a);
    return o <= 0 ? null : <g opacity={o}>
      <path d={`M${x} ${y} L${x + R} ${y} A${R} ${R} 0 ${a > 180 ? 1 : 0} 0 ${ex} ${ey} Z`} fill={c} opacity={0.18} />
      <line x1={x} y1={y} x2={x + R + 40} y2={y} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + (R + 40) * Math.cos((-a * Math.PI) / 180)} y2={y + (R + 40) * Math.sin((-a * Math.PI) / 180)} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <circle cx={x} cy={y} r={14} fill={c} stroke={INK} strokeWidth={4} />
      <Txt x={x + 150} y={y + 110} s={64} c={c}>{label}</Txt>
    </g>;
  };
  const ay = k01(t, 0.3, 1.4, Easing.out(Easing.cubic)), as = k01(t, who === 'both' ? 1.2 : 0.3, who === 'both' ? 2.6 : 1.6, Easing.out(Easing.cubic));
  return (
    <Dolly t={t} d={d} z={0.04}>
      {(who === 'you' || who === 'both') && <Arc x={who === 'both' ? 360 : 760} y={700} a={40 * ay} c={INK} label={`ty · ${Math.round(40 * ay)}°`} o={1} />}
      {(who === 'smilo' || who === 'both') && <Arc x={who === 'both' ? 1160 : 760} y={700} a={105 * as} c={RED} label={`Smilodon · ${Math.round(105 * as)}°`} o={1} />}
    </Dolly>
  );
};

/* морской бой фактов: шаги убийства (5.24–5.30): 1 imboscata, 2 zampe, 3 sciabole */
export const KillSteps: React.FC<SP & {n: number}> = ({t, d, n}) => {
  const items = ['zasadzka', 'łapy przytrzymują', 'cięcie w gardło'];
  return (
    <Dolly t={t} d={d} z={0.04}>
      {items.map((txt, i) => {
        const x = 380 + i * 580, on = i + 1 === n, past = i + 1 < n, s = pop(t, on ? 0.1 : -1, 0.35);
        if (i + 1 > n) return null;
        return <g key={i} opacity={on ? 1 : past ? 0.45 : 0} transform={`translate(${x} 540) scale(${on ? s * 1.06 : 1})`}>
          <rect x={-250} y={-230} width={500} height={460} rx={18} fill="#efe3c8" stroke={on ? RED : INK} strokeWidth={on ? 7 : 4} />
          <g transform={`translate(${i === 1 ? 30 : 10} 60) scale(0.32)`}>
            <Smilo p={smi(t, i === 0 ? {dy: 90, pitch: 4, head: 6} : i === 1 ? {pitch: -16, head: 18, legs: standLegs()} : {head: 26, jaw: 1.1})} id={`ks${i}`} />
          </g>
          <Txt x={0} y={-150} s={110} c={on ? RED : INK}>{i + 1}</Txt>
          <Txt x={0} y={190} s={46}>{txt}</Txt>
        </g>;
      })}
    </Dolly>
  );
};

/* асфальт в разрезе: 0 — нефть поднимается и густеет; 1 — сверху пыль, листья, вода: «как водопой»; 2 — цикл ловушки */
export const TarTrap: React.FC<SP & {stage: 0 | 1 | 2}> = ({t, d, stage}) => {
  if (stage === 2) {
    const steps = ['zwierzę grzęźnie', 'krzycz', 'nadchodzi drapieżnik', 'on też grzęźnie'];
    const R = 300, cx = 960, cy = 560;
    return (
      <Dolly t={t} d={d} z={0.04}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="18 14" opacity={k01(t, 0.2, 0.8)} />
        {steps.map((s, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), sc = pop(t, 0.3 + i * 0.6, 0.35);
          return sc > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>
            <circle r={26} fill={i === 3 ? RED : PAPER} stroke={INK} strokeWidth={5} />
            <Txt x={i === 1 ? 50 : i === 3 ? -50 : 0} y={i === 0 ? -50 : i === 2 ? 90 : 16} a={i === 1 ? 'start' : i === 3 ? 'end' : 'middle'} s={50}>{s}</Txt>
          </g>;
        })}
        <Txt x={cx} y={cy + 20} s={60} c={RED} o={k01(t, 2.8, 3.3)}>i znowu…</Txt>
      </Dolly>
    );
  }
  const GY = 520, rise = k01(t, 0.2, 2.6);
  return (
    <Dolly t={t} d={d} z={0.04}>
      <rect x={120} y={GY} width={1680} height={480} fill="#b49a72" stroke={INK} strokeWidth={4} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M120 ${GY + 60 + i * 48} C600 ${GY + 40 + i * 50} 1300 ${GY + 80 + i * 46} 1800 ${GY + 55 + i * 49}`} stroke={INK} strokeWidth={2} opacity={0.2} fill="none" />)}
      {/* жила нефти и пятно на поверхности */}
      <path d={`M900 1000 C920 ${900 - rise * 100} 860 ${760 - rise * 80} 940 ${GY + 20} L1040 ${GY + 20} C1080 ${760 - rise * 80} 1000 ${900 - rise * 100} 1020 1000 Z`} fill={TAR} opacity={0.92} />
      <ellipse cx={990} cy={GY + 4} rx={360 * (0.3 + 0.7 * rise)} ry={26} fill={TAR} />
      {[0, 1, 2].map((i) => { const y = 980 - ((t * 120 + i * 160) % 440); return <path key={i} d={`M${960 + i * 18} ${y} l0 -40 m-14 14 l14 -14 l14 14`} stroke="#f2eadb" strokeWidth={5} fill="none" opacity={0.7} />; })}
      {stage === 1 && <g>
        <ellipse cx={990} cy={GY - 2} rx={380} ry={22} fill="#7f9aa0" opacity={k01(t, 0.4, 1.2) * 0.85} />
        {Array.from({length: 14}, (_, i) => { const o = k01(t, 0.2 + i * 0.06, 0.5 + i * 0.06);
          return <ellipse key={i} cx={680 + i * 46} cy={GY - 8 - (i % 3) * 3} rx={16} ry={6} fill={i % 2 ? '#8a6a3a' : '#6f7d3a'} opacity={o} transform={`rotate(${i * 37} ${680 + i * 46} ${GY - 8})`} />; })}
        <Note x={990} y={300} text="wygląda jak zwykły wodopój" t={t} at={1.4} size={54} />
      </g>}
      {stage === 0 && <>
        <Note x={1460} y={760} text="ropa naftowa" t={t} at={0.5} size={48} />
        <Note x={600} y={420} text="na powietrzu gęstnieje: asfalt" t={t} at={1.8} size={48} />
      </>}
    </Dolly>
  );
};

/* соотношение хищников и травоядных (3.17–3.19): flip — Ла-Брея */
export const SiteRatio: React.FC<SP & {flip?: boolean}> = ({t, d, flip}) => {
  const Bar: React.FC<{x: number; h: number; c: string; label: string; at: number}> = ({x, h, c, label, at}) => {
    const g = k01(t, at, at + 0.9, Easing.out(Easing.cubic));
    return <g><rect x={x - 110} y={820 - h * g} width={220} height={h * g} rx={10} fill={c} stroke={INK} strokeWidth={4} /><Txt x={x} y={890} s={46}>{label}</Txt></g>;
  };
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Txt x={960} y={180} s={62}>{flip ? 'La Brea' : 'zwykłe stanowisko skamieniałości'}</Txt>
      <Ground y={816} x0={420} x1={1500} />
      <Bar x={720} h={flip ? 150 : 560} c={SOFT} label="roślinożercy" at={0.3} />
      <Bar x={1200} h={flip ? 560 : 110} c={RED} label="drapieżniki" at={0.7} />
    </Dolly>
  );
};

/* подиум: 1 — ужасный волк, 2 — смилодон (3.20–3.21) */
export const Podium: React.FC<SP & {n: number}> = ({t, d, n}) => {
  const GY = 760;
  return (
    <Dolly t={t} d={d} z={0.04}>
      <rect x={760} y={GY} width={400} height={240} fill="#e2d2ae" stroke={INK} strokeWidth={5} />
      <rect x={1160} y={GY + 90} width={360} height={150} fill="#e9dcbd" stroke={INK} strokeWidth={5} />
      <Txt x={960} y={GY + 160} s={110}>1</Txt><Txt x={1340} y={GY + 200} s={90}>2</Txt>
      <g transform={`translate(1000 ${GY}) scale(${0.5 * pop(t, 0.2, 0.4)})`}><Quad sp={DIRE_WOLF} p={stand(DIRE_WOLF, t, 1.9)} id="pd-w" /></g>
      <Note x={960} y={240} text="wilk straszliwy" t={t} at={0.5} size={54} />
      {n >= 2 && <g transform={`translate(1370 ${GY + 90}) scale(${0.36 * pop(t, 0.2, 0.4)})`}><Smilo p={smi(t, {}, 1.4)} id="pd-s" /></g>}
      {n >= 2 && <Note x={1340} y={420} text="Smilodon" t={t} at={0.5} size={54} />}
    </Dolly>
  );
};

/* счётчик: 166 000 костей → ~3 000 особей (3.22–3.23) */
export const BoneCount: React.FC<SP & {stage: 0 | 1}> = ({t, d, stage}) => {
  const v = Math.round((stage === 0 ? 166000 : 3000) * k01(t, 0.2, 1.8, Easing.out(Easing.cubic)));
  const txt = v.toLocaleString('pl-PL');
  return (
    <Dolly t={t} d={d} z={0.04}>
      {Array.from({length: stage === 0 ? 60 : 30}, (_, i) => {
        const x = 220 + (i * 157) % 1480, y = 700 + ((i * 89) % 260), o = k01(t, 0.1 + i * 0.02, 0.4 + i * 0.02);
        return stage === 0
          ? <g key={i} opacity={o * 0.8} transform={`translate(${x} ${y}) rotate(${(i * 47) % 180})`}><rect x={-46} y={-7} width={92} height={14} rx={7} fill="#e8dcc0" stroke={INK} strokeWidth={3} /><circle cx={-46} cy={0} r={12} fill="#e8dcc0" stroke={INK} strokeWidth={3} /><circle cx={46} cy={0} r={12} fill="#e8dcc0" stroke={INK} strokeWidth={3} /></g>
          : <g key={i} opacity={o} transform={`translate(${x} ${y + 60}) scale(0.11)`}><Smilo p={smi(t + i, {}, 99)} id={`bc${i}`} /></g>;
      })}
      <Txt x={960} y={420} s={170} c={RED}>{txt}</Txt>
      <Txt x={960} y={540} s={64}>{stage === 0 ? 'kości smilodona' : 'różnych osobników'}</Txt>
    </Dolly>
  );
};

/* возрасты и травмы: детёныш, молодой, старый, раненый (3.25) */
export const AgesRow: React.FC<SP> = ({t, d}) => {
  const GY = 760;
  const rows: [number, number, string, Partial<SmiloPose>][] = [[0.42, 300, 'kocięta', {head: 6}], [0.72, 720, 'młode', {}], [1, 1170, 'stare', {head: 10}], [1, 1620, 'ranne', {head: 14, pitch: 3}]];
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Ground y={GY} />
      {rows.map(([s, x, txt, o], i) => { const sc = pop(t, 0.2 + i * 0.5, 0.35);
        return sc > 0 && <g key={i}>
          <g transform={`translate(${x + 60} ${GY}) scale(${0.3 * s * sc})`}><Smilo p={smi(t + i, o, 99)} id={`ag${i}`} /></g>
          <Note x={x} y={900} text={txt} t={t} at={0.3 + i * 0.5} size={48} />
          {i === 3 && <path d={`M${x - 20} ${GY - 120} l40 40 m0 -40 l-40 40`} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={k01(t, 2, 2.3)} />}
        </g>; })}
    </Dolly>
  );
};

/* травмы (6.5–6.7): список по одной */
export const Injuries: React.FC<SP & {n: number}> = ({t, d, n}) => {
  const items = ['złamane i zrośnięte kości', 'stawy z artrozą', 'uszkodzone kręgosłupy'];
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Txt x={960} y={220} s={64}>kości z La Brea</Txt>
      {items.slice(0, n).map((s, i) => <g key={i} opacity={i + 1 === n ? k01(t, 0.1, 0.5) : 0.55}>
        <circle cx={560} cy={380 + i * 170} r={16} fill={RED} />
        <Txt x={620} y={398 + i * 170} a="start" s={64}>{s}</Txt>
      </g>)}
    </Dolly>
  );
};

/* тазобедренный сустав: норма и врождённая дисплазия (6.8–6.10) */
export const Hips: React.FC<SP & {bad?: boolean}> = ({t, d, bad}) => {
  const Hip: React.FC<{x: number; ok: boolean; o: number}> = ({x, ok, o}) => (
    <g transform={`translate(${x} 560)`} opacity={o}>
      <path d="M-200 -160 C-120 -230 40 -220 120 -150 C170 -100 160 -20 100 10 C40 40 -40 30 -110 50 C-190 70 -250 -60 -200 -160 Z" fill="#e8dcc0" stroke={INK} strokeWidth={6} />
      {/* впадина */}
      <circle cx={40} cy={-40} r={78} fill="#d6c7a4" stroke={INK} strokeWidth={5} strokeDasharray={ok ? undefined : '12 8'} />
      {/* головка бедра */}
      <circle cx={ok ? 40 : 96} cy={ok ? -40 : 2} r={64} fill="#efe6cf" stroke={ok ? INK : RED} strokeWidth={6} />
      <path d={`M${ok ? 70 : 126} ${ok ? 10 : 52} L${ok ? 170 : 220} 300 L${ok ? 250 : 300} 290 L${ok ? 130 : 180} ${ok ? -10 : 32} Z`} fill="#efe6cf" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Hip x={560} ok o={1} />
      <Note x={600} y={960} text="zdrowe biodro" t={t} at={0.3} size={50} />
      {bad && <><Hip x={1300} ok={false} o={k01(t, 0.4, 0.9)} /><Note x={1340} y={960} text="zdeformowane od urodzenia" t={t} at={1.0} size={50} /></>}
    </Dolly>
  );
};

/* три выбора (7.10–7.28) */
export const Choices1: React.FC<SP & {sel: number; bad?: number[]; good?: boolean; warn?: boolean}> = ({t, d, sel, bad = [], good, warn}) => {
  const items = [{n: 1, text: 'uciekaj'}, {n: 2, text: 'stój nieruchomo'}, {n: 3, text: 'stań do walki'}];
  return (
    <Dolly t={t} d={d} z={0.05}>
      {items.map((it, i) => {
        const x = 380 + i * 580, on = sel === 0 || sel === it.n, s = pop(t, 0.15 + (sel === 0 ? i * 0.3 : 0), 0.35);
        return <g key={i} opacity={on ? 1 : 0.3} transform={`translate(${x} 540) scale(${s * (sel === it.n ? 1.12 : 1)})`}>
          <rect x={-240} y={-200} width={480} height={400} rx={18} fill="#efe3c8" stroke={INK} strokeWidth={5} />
          <Txt x={0} y={-40} s={150}>{it.n}</Txt>
          <Txt x={0} y={110} s={58}>{it.text}</Txt>
          {bad.includes(it.n) && <path d="M-200 -160 L200 160 M200 -160 L-200 160" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={k01(t, 0.5, 0.8)} />}
          {warn && it.n === 2 && <Txt x={150} y={-120} s={120} c={RED} o={k01(t, 0.5, 0.8)}>!</Txt>}
          {good && it.n === 3 && <path d="M-120 20 L-30 120 L150 -120" stroke={GREEN} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k01(t, 0.6, 1)} />}
        </g>;
      })}
    </Dolly>
  );
};

/* меню: бизоны, лошади, верблюды, молодые мамонты (7.39) — звери проходят строем */
export const Menu: React.FC<SP> = ({t, d}) => {
  const GY = 760;
  const row: [Species, number, number, string][] = [[BISON, 380, 0.44, 'bizony'], [HORSE, 860, 0.36, 'konie'], [CAMEL, 1340, 0.42, 'wielbłądy']];
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Ground y={GY} />
      <Txt x={960} y={200} s={64}>menu smilodona</Txt>
      {row.map(([sp, x, k, txt], i) => { const g = quadGait(sp, t + 4 + i, 1); const o = k01(t, 0.3 + i * 0.6, 0.7 + i * 0.6);
        return <g key={i} opacity={o}>
          <g transform={`translate(${x + 110} ${GY}) scale(${k})`}><Quad sp={sp} p={{dy: g.dy, head: 0, jaw: 0, tail: Math.sin(t * 3) * 4, legs: g.legs, blink: false}} id={`mn${i}`} /></g>
          <Note x={x} y={900} text={txt} t={t} at={0.4 + i * 0.6} size={48} />
        </g>; })}
      <Note x={1680} y={900} text="młode mamuty" t={t} at={2.2} size={48} />
    </Dolly>
  );
};

/* человек «маленький, костлявый, шумный» рядом с бизоном (7.41–7.42) */
export const HumanVsMeat: React.FC<SP & {meat?: boolean}> = ({t, d, meat}) => {
  const GY = 860, PXM = 300;
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Ground y={GY} />
      <g transform={`translate(560 ${GY}) scale(${PXM * 0.001})`}><Human p={human(t, 1.7)} id="hm-h" /></g>
      <Note x={560} y={980} text="~ 70 kg" t={t} at={0.4} size={50} />
      {meat && <g opacity={k01(t, 0.2, 0.7)}>
        <g transform={`translate(1360 ${GY}) scale(${PXM * MU * 1.25})`}><Quad sp={BISON} p={stand(BISON, t, 2.6)} id="hm-b" /></g>
        <Note x={1300} y={980} text="setki kilogramów" t={t} at={0.8} size={50} />
      </g>}
    </Dolly>
  );
};

/* радиоуглерод: 172 даты (8.7) и уголь в иле озера, пик пожаров ~13 000 лет назад (8.12–8.13) */
export const FireCore: React.FC<SP & {stage: 0 | 1}> = ({t, d, stage}) => {
  const X0 = 240, X1 = 1680, Y = 820, H = 460;
  const X = (ka: number) => X0 + ((50 - ka) / 40) * (X1 - X0);   // 50 000 … 10 000 лет назад
  const char = (ka: number) => 0.12 + 0.05 * Math.sin(ka * 1.7) + 0.04 * Math.sin(ka * 4.1) + 0.85 * Math.exp(-((ka - 13.2) ** 2) / 0.5);
  const g = k01(t, 0.2, 2.4, Easing.inOut(Easing.quad));
  const pts = Array.from({length: 161}, (_, i) => 50 - (i / 160) * 40).filter((ka) => ka >= 50 - 40 * g);
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={X0} y1={Y} x2={X1} y2={Y} stroke={INK} strokeWidth={5} />
      {[50, 40, 30, 20, 10].map((ka) => <g key={ka}><line x1={X(ka)} y1={Y - 12} x2={X(ka)} y2={Y + 12} stroke={INK} strokeWidth={4} /><Txt x={X(ka)} y={Y + 62} s={34} o={0.7}>{`${ka}\u00a0000`}</Txt></g>)}
      <Txt x={X1 + 30} y={Y + 10} s={34} a="start" o={0.7}>lat temu</Txt>
      {stage === 0 && Array.from({length: 172}, (_, i) => {
        const ka = 13 + ((i * 7.31) % 33) * (i % 5 === 0 ? 1 : 0.9), y = Y - 40 - ((i * 37) % 300);
        return <circle key={i} cx={X(Math.min(50, ka))} cy={y} r={7} fill={i % 4 === 0 ? RED : SOFT} stroke={INK} strokeWidth={1.5} opacity={k01(t, i * 0.012, i * 0.012 + 0.2)} />;
      })}
      {stage === 0 && <Note x={960} y={240} text="172 datowania radiowęglowe" t={t} at={0.6} size={54} />}
      {stage === 1 && <>
        <path d={`M${X(50)} ${Y} ${pts.map((ka) => `L${X(ka).toFixed(1)} ${(Y - H * char(ka)).toFixed(1)}`).join(' ')} L${X(pts[pts.length - 1] ?? 50)} ${Y} Z`} fill="#4a3a30" opacity={0.85} />
        <Note x={X(13.2) - 270} y={Y - H - 50} text="węgiel drzewny: najwięcej od 50 000 lat" t={t} at={2.4} size={46} />
      </>}
    </Dolly>
  );
};

/* «clima OPPURE umani» → «clima E umani» (8.19–8.20) */
export const ClimateHumans: React.FC<SP & {and?: boolean}> = ({t, d, and}) => (
  <Dolly t={t} d={d} z={0.05}>
    <Txt x={620} y={580} s={110}>klimat</Txt>
    <Txt x={1300} y={580} s={110}>ludzie</Txt>
    {!and && <><Txt x={960} y={580} s={80} c={INK} o={0.7}>albo</Txt>
      <path d="M840 520 L1080 600" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={k01(t, 1.6, 2.0)} /></>}
    {and && <Txt x={960} y={600} s={150} c={RED} o={pop(t, 0.3, 0.35)}>+</Txt>}
    {and && <Note x={960} y={800} text="w tym samym czasie" t={t} at={1.2} size={56} />}
  </Dolly>
);

/* семейство кошачьих (9.6–9.10): ветвь саблезубых без живых — и ветвь современных кошек */
export const CatTree: React.FC<SP & {stage: 0 | 1}> = ({t, d, stage}) => {
  const g = k01(t, 0.2, 1.4);
  const live = ['lew', 'tygrys', 'jaguar', 'puma', 'pantera mglista'];
  return (
    <Dolly t={t} d={d} z={0.04}>
      <Txt x={960} y={160} s={60}>rodzina kotowatych</Txt>
      <path d={`M960 980 L960 ${980 - 260 * g}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d={`M960 720 C900 640 640 600 520 ${720 - 330 * g}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" opacity={g} />
      <path d={`M960 720 C1020 640 1240 600 1380 ${720 - 300 * g}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" opacity={g} />
      <Note x={520} y={330} text="szablozębne" t={t} at={0.8} size={50} />
      <g opacity={k01(t, 1.0, 1.4)}><Txt x={330} y={470} s={46}>Smilodon</Txt><Txt x={330} y={530} s={40} c={RED}>✝ brak żyjących przedstawicieli</Txt></g>
      <Note x={1380} y={360} text="dzisiejsze koty" t={t} at={1.2} size={50} />
      {stage === 1 && live.map((n, i) => <Txt key={n} x={1600} y={450 + i * 54} s={42} o={k01(t, 0.3 + i * 0.25, 0.6 + i * 0.25)} c={i === 2 || i === 3 ? RED : INK}>{n}</Txt>)}
    </Dolly>
  );
};

/* виды по времени (2.2–2.5): gracilis >1 млн лет, затем fatalis и populator; ~13 000 лет — конец */
export const SpeciesTime: React.FC<SP & {n: number}> = ({t, d, n}) => {
  const X0 = 240, X1 = 1680, X = (ma: number) => X0 + ((2.5 - ma) / 2.5) * (X1 - X0);
  const rows: [string, number, number, string][] = [['Smilodon gracilis', 2.5, 0.5, SOFT], ['Smilodon fatalis', 1.0, 0.013, RED], ['Smilodon populator', 1.0, 0.013, '#b9733e']];
  return (
    <Dolly t={t} d={d} z={0.04}>
      <line x1={X0} y1={860} x2={X1} y2={860} stroke={INK} strokeWidth={5} />
      {[2.5, 2, 1.5, 1, 0.5, 0].map((m) => <g key={m}><line x1={X(m)} y1={848} x2={X(m)} y2={872} stroke={INK} strokeWidth={4} /><Txt x={X(m)} y={920} s={34} o={0.7}>{m === 0 ? 'dziś' : `${String(m).replace('.', ',')} mln`}</Txt></g>)}
      {rows.slice(0, n).map(([name, a, b, c], i) => { const g = k01(t, 0.2 + (i === n - 1 ? 0 : -9), 1.2, Easing.out(Easing.cubic));
        return <g key={i}><rect x={X(a)} y={300 + i * 170} width={(X(b) - X(a)) * g} height={70} rx={12} fill={c} stroke={INK} strokeWidth={4} />
          <Txt x={X(a)} y={280 + i * 170} a="start" s={48}>{name}</Txt></g>; })}
    </Dolly>
  );
};

/* список по одному пункту (6.5–6.7 травмы, 7.31–7.35 советы): n — сколько показано, последний проявляется */
export const ListN: React.FC<SP & {title: string; items: string[]; n: number; good?: boolean}> = ({t, d, title, items, n, good}) => (
  <Dolly t={t} d={d} z={0.04}>
    <Txt x={960} y={200} s={66}>{title}</Txt>
    {items.slice(0, n).map((s, i) => {
      const y = 360 + i * (items.length > 4 ? 120 : 160), last = i === n - 1;
      return <g key={i} opacity={last ? k01(t, 0.05, 0.4) : 0.55}>
        {good ? <path d={`M540 ${y - 10} l22 24 l44 -50`} stroke={GREEN} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : <circle cx={580} cy={y} r={16} fill={RED} />}
        <Txt x={640} y={y + 18} a="start" s={last ? 64 : 58}>{s}</Txt>
      </g>;
    })}
  </Dolly>
);

/* сабля с трещиной: предмет дёрнулся — клык ломается (5.20) */
export const SaberCrack: React.FC<SP> = ({t, d}) => {
  const L = 900, tw = Math.sin(t * 9) * 6 * k01(t, 0.3, 0.8) * (1 - k01(t, 1.6, 2.0));
  const c = k01(t, 1.4, 1.8);
  return (
    <Dolly t={t} d={d} z={0.05}>
      <g transform={`translate(520 460) rotate(${tw})`}>
        <path d={`M0 0 C${L * 0.18} -40 ${L * 0.6} -30 ${L} 40 C${L * 0.62} 40 ${L * 0.2} 70 0 120 Z`} fill="#efe6cf" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {c > 0 && <path d={`M${L * 0.52} -18 l18 30 l-22 24 l20 32 l-14 30`} stroke={RED} strokeWidth={8} fill="none" strokeLinejoin="round" strokeDasharray={300} strokeDashoffset={300 * (1 - c)} />}
      </g>
      <path d="M1500 620 c40 -30 90 -30 120 0" stroke={INK} strokeWidth={6} fill="none" opacity={k01(t, 0.3, 0.6) * (1 - c)} />
      <Note x={960} y={860} text="długie, cienkie, kruche" t={t} at={0.4} size={56} />
    </Dolly>
  );
};

/* череп populator сверху: пробоина между глазами; fit — клык входит в отверстие; heal — кольцо зажившей кости (6.22–6.24) */
export const SkullHole: React.FC<SP & {stage: 0 | 1 | 2}> = ({t, d, stage}) => {
  const cx = 960, cy = 560, hx = cx, hy = cy - 40;
  const tooth = stage >= 1 ? k01(t, 0.3, 1.6, Easing.inOut(Easing.cubic)) : 0;
  return (
    <Dolly t={t} d={d} z={0.05} cy={hy}>
      {/* вид сверху: вытянутая черепная коробка, скуловые дуги, глазницы */}
      <path d={`M${cx - 120} 960 C${cx - 260} 820 ${cx - 300} 560 ${cx - 230} 380 C${cx - 160} 220 ${cx - 70} 170 ${cx} 160 C${cx + 70} 170 ${cx + 160} 220 ${cx + 230} 380 C${cx + 300} 560 ${cx + 260} 820 ${cx + 120} 960 Z`} fill="#e3d4b2" stroke={INK} strokeWidth={7} />
      <path d={`M${cx - 230} 560 C${cx - 380} 600 ${cx - 400} 760 ${cx - 260} 820 M${cx + 230} 560 C${cx + 380} 600 ${cx + 400} 760 ${cx + 260} 820`} stroke={INK} strokeWidth={7} fill="none" />
      <ellipse cx={cx - 150} cy={cy - 120} rx={70} ry={52} fill="#5a4636" stroke={INK} strokeWidth={5} />
      <ellipse cx={cx + 150} cy={cy - 120} rx={70} ry={52} fill="#5a4636" stroke={INK} strokeWidth={5} />
      <path d={`M${cx} 200 L${cx} 940`} stroke={INK} strokeWidth={3} opacity={0.35} strokeDasharray="10 10" />
      {stage === 2 && <ellipse cx={hx} cy={hy} rx={64 + 6 * Math.sin(t * 2)} ry={50} fill="none" stroke={GREEN} strokeWidth={14} opacity={k01(t, 0.4, 1.0) * 0.8} />}
      <ellipse cx={hx} cy={hy} rx={38} ry={28} fill={TAR} stroke={RED} strokeWidth={6} opacity={pop(t, 0.2, 0.3)} />
      {stage >= 1 && <g transform={`translate(${hx} ${hy - 420 * (1 - tooth)}) scale(0.5)`}>
        <path d="M-60 -520 C-40 -300 -30 -120 0 0 C30 -120 40 -300 60 -520 Z" fill="#efe6cf" stroke={INK} strokeWidth={10} />
      </g>}
      <Note x={1500} y={260} text={stage === 0 ? 'między oczami' : stage === 1 ? 'pasuje' : 'zrośnięta kość'} t={t} at={stage === 1 ? 1.6 : 0.6} size={54} />
    </Dolly>
  );
};

/* керн из ила озера: слои с пыльцой, растениями и пеплом (8.8) */
export const CoreLayers: React.FC<SP> = ({t, d}) => {
  const X = 820, W = 280, Y0 = 180, H = 760;
  const layers: [number, string][] = [[0.12, '#8c7a5c'], [0.1, '#6e604a'], [0.08, '#a08c66'], [0.06, '#2f2722'], [0.14, '#86765a'], [0.09, '#3a312a'], [0.11, '#9a8762'], [0.3, '#7a6a52']];
  let y = Y0;
  const g = k01(t, 0.1, 1.2, Easing.out(Easing.cubic));
  return (
    <Dolly t={t} d={d} z={0.04}>
      <g clipPath="url(#core-clip)">
        <clipPath id="core-clip"><rect x={X} y={Y0} width={W} height={H * g} rx={20} /></clipPath>
        {layers.map(([h, c], i) => { const yy = y; y += h * H; return <rect key={i} x={X} y={yy} width={W} height={h * H} fill={c} />; })}
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={X + 20 + ((i * 53) % (W - 40))} cy={Y0 + 30 + ((i * 97) % (H - 60))} r={3 + (i % 3)} fill="#d8c79a" opacity={0.6} />)}
      </g>
      <rect x={X} y={Y0} width={W} height={H} rx={20} fill="none" stroke={INK} strokeWidth={6} opacity={g} />
      <Note x={1440} y={330} text="pyłki" t={t} at={0.8} size={54} />
      <Note x={1440} y={520} text="rośliny" t={t} at={1.6} size={54} />
      <Note x={1440} y={710} text="popiół z pożarów" t={t} at={2.4} size={54} />
      <Note x={480} y={560} text="muł jeziorny" t={t} at={0.4} size={54} />
    </Dolly>
  );
};

export {walkGait};
