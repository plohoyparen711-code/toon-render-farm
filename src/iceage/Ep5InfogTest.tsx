// Ice Age ep5 (lupo terribile), 12-09: проба «современной инфографики» — белый + красный, Inter, тонкие линии, счётчики.
// 4 приёма по 4 с: A размер/вес (силуэты + шкалы), B La Brea (поле точек), C ДНК (ветвление во времени), D метка в 3D-сцене (30 m, ×6).
import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Quad, quadStand, QuadPose} from './quad';
import {DIRE_WOLF} from './wolf';
import {Human, humanStand, HumanPose} from './human';

export const EP5_INFOG_SEC = 17;
const W = '#FFFFFF', RED = '#E3201B', MUTE = 'rgba(255,255,255,0.55)', LINE = 'rgba(255,255,255,0.35)';
const NUM = 'IAE Inter', LAB = 'IAE Inter';
const k = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const fmt = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const InterFonts: React.FC = () => (
  <style>{`@font-face{font-family:'${NUM}';src:url(${staticFile('fonts/Inter-normal-800-latin.woff2')}) format('woff2');font-weight:800}
@font-face{font-family:'${LAB}';src:url(${staticFile('fonts/Inter-normal-600-latin.woff2')}) format('woff2');font-weight:600}`}</style>
);

/* подложка: кадр нашей прерии, приглушён и размыт, чтобы графика читалась */
const Plate: React.FC<{dim?: number; blur?: number}> = ({dim = 0.32, blur = 10}) => (
  <AbsoluteFill>
    <Img src={staticFile('iceage/ep5/prairie_still.png')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: `blur(${blur}px) brightness(${dim}) saturate(0.8)`, transform: 'scale(1.06)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.55) 100%)'}} />
  </AbsoluteFill>
);

const Lab: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 26, c = MUTE, a = 'start', o = 1, children}) =>
  <text x={x} y={y} fontFamily={LAB} fontWeight={600} fontSize={s} fill={c} textAnchor={a} letterSpacing={s * 0.16} opacity={o}>{children}</text>;
const Num: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 120, c = W, a = 'start', o = 1, children}) =>
  <text x={x} y={y} fontFamily={NUM} fontWeight={800} fontSize={s} fill={c} textAnchor={a} letterSpacing={-s * 0.03} opacity={o} style={{fontVariantNumeric: 'tabular-nums'}}>{children}</text>;
/* линия, которая «прорисовывается» */
const Draw: React.FC<{d: string; p: number; c?: string; w?: number; dash?: string}> = ({d, p, c = W, w = 3, dash}) => p <= 0 ? null :
  dash ? <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" opacity={p} />
    : <path d={d} fill="none" stroke={c} strokeWidth={w} pathLength={1} strokeDasharray={`${p} 1`} strokeLinecap="round" />;
const Chip: React.FC<{x: number; y: number; text: string; o: number; c?: string}> = ({x, y, text, o, c = RED}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <rect x={0} y={-30} width={text.length * 17 + 36} height={44} rx={4} fill={c} />
    <text x={18} y={0} fontFamily={LAB} fontWeight={600} fontSize={24} fill={W} letterSpacing={3.5}>{text}</text>
  </g>
);

const wolfPose = (t: number): QuadPose => ({dy: 0, head: 0, jaw: 0, tail: Math.sin(t * 1.3) * 2, legs: quadStand(DIRE_WOLF), blink: false});
const manPose = (): HumanPose => ({dy: 0, lean: 0, head: 0, blink: false, ...humanStand(), armN: {swing: 0, bend: 0.1}, armF: {swing: 0, bend: 0.1}});
const WOLF_BACK = 640;   // высота спины рисунка волка в его единицах (земля = 0)

/* A. Размер и вес: силуэты в одном масштабе + шкалы веса */
const SizeBeat: React.FC<{t: number}> = ({t}) => {
  const GY = 760, PXM = 330;                     // пикселей на метр
  const sDire = (0.80 * PXM) / WOLF_BACK, sIt = (0.66 * PXM) / WOLF_BACK;
  const pA = k(t, 0.1, 0.7), pB = k(t, 0.45, 1.05), pM = k(t, 0.25, 0.8);
  const kgD = 65 * k(t, 0.9, 2.2, Easing.out(Easing.quad)), kgI = 35 * k(t, 1.1, 2.2, Easing.out(Easing.quad));
  return (
    <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <Lab x={150} y={170} s={28} o={k(t, 0, 0.5)}>QUANTO ERA GRANDE</Lab>
      <line x1={150} y1={190} x2={150 + 520 * k(t, 0.1, 0.9)} y2={190} stroke={RED} strokeWidth={4} />
      {/* шкала высоты */}
      <g opacity={k(t, 0.2, 0.7)}>
        {[0, 0.5, 1.0, 1.5].map((m) => <g key={m}>
          <line x1={150} y1={GY - m * PXM} x2={1780} y2={GY - m * PXM} stroke={LINE} strokeWidth={m === 0 ? 3 : 1.5} strokeDasharray={m === 0 ? undefined : '6 10'} />
          <Lab x={140} y={GY - m * PXM + 9} s={22} a="end">{m.toFixed(1).replace('.', ',')} m</Lab>
        </g>)}
      </g>
      {/* человек — для масштаба, полупрозрачный */}
      <g opacity={0.32 * pM} transform={`translate(330 ${GY}) scale(${PXM * 0.001})`} style={{filter: 'brightness(0) invert(1)'}}><Human p={manPose()} id="i5-man" /></g>
      {/* ужасный волк — белый, лупо appenninico — серый */}
      <g opacity={pA} transform={`translate(${760 + 30 * (1 - pA)} ${GY}) scale(${sDire})`} style={{filter: 'brightness(0) invert(1)'}}><Quad sp={DIRE_WOLF} p={wolfPose(t)} id="i5-dw" /></g>
      <g opacity={pB * 0.6} transform={`translate(${1340 + 30 * (1 - pB)} ${GY}) scale(${sIt})`} style={{filter: 'brightness(0) invert(1)'}}><Quad sp={DIRE_WOLF} p={wolfPose(t + 1)} id="i5-iw" /></g>
      {/* подписи + вес */}
      <Lab x={760} y={GY + 60} s={24} c={W} a="middle" o={pA}>LUPO TERRIBILE</Lab>
      <Lab x={1340} y={GY + 60} s={24} a="middle" o={pB}>LUPO APPENNINICO</Lab>
      <Num x={760} y={GY - 0.80 * PXM - 160} s={130} a="middle" o={k(t, 0.9, 1.2)}>{fmt(kgD)}<tspan fontSize={54} fill={RED}> kg</tspan></Num>
      <Num x={1340} y={GY - 0.66 * PXM - 150} s={96} a="middle" c="rgba(255,255,255,0.8)" o={k(t, 1.1, 1.4)}>{fmt(kgI)}<tspan fontSize={42} fill={MUTE}> kg</tspan></Num>
      <Chip x={905} y={GY - 0.80 * PXM - 200} text="IL DOPPIO" o={k(t, 2.3, 2.6)} />
    </svg>
  );
};

/* B. La Brea: каждая точка = 20 особей; волки заполняют поле, остальные — меньше */
const BreaBeat: React.FC<{t: number}> = ({t}) => {
  const COLS = 25, R = 9.5, GAP = 27, x0 = 210, y0 = 360;
  const rows: {lab: string; n: number; c: string; at: number}[] = [
    {lab: 'LUPI TERRIBILI', n: 4000, c: RED, at: 0.4},
    {lab: 'TIGRI DAI DENTI A SCIABOLA', n: 2000, c: W, at: 1.5},
  ];
  return (
    <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <Lab x={150} y={170} s={28} o={k(t, 0, 0.5)}>LA BREA · LOS ANGELES</Lab>
      <line x1={150} y1={190} x2={150 + 520 * k(t, 0.1, 0.9)} y2={190} stroke={RED} strokeWidth={4} />
      <g opacity={k(t, 0.2, 0.6)}>
        <circle cx={1480} cy={162} r={8} fill={W} /><Lab x={1500} y={170} s={22}>= 20 ESEMPLARI</Lab>
      </g>
      {rows.map((r, ri) => {
        const dots = r.n / 20, shown = dots * k(t, r.at, r.at + 1.4, Easing.inOut(Easing.cubic));
        const bx = ri === 0 ? x0 : x0 + 860, rowsN = Math.ceil(dots / COLS);
        return <g key={ri}>
          {Array.from({length: dots}, (_, i) => {
            const cx = bx + (i % COLS) * GAP, cy = y0 + Math.floor(i / COLS) * GAP, f = Math.max(0, Math.min(1, shown - i));
            return <circle key={i} cx={cx} cy={cy} r={R * (0.4 + 0.6 * f)} fill={f > 0 ? r.c : 'rgba(255,255,255,0.08)'} opacity={f > 0 ? 0.35 + 0.65 * f : 1} />;
          })}
          <Num x={bx} y={y0 + rowsN * GAP + 110} s={110} c={r.c === RED ? W : 'rgba(255,255,255,0.8)'} o={k(t, r.at, r.at + 0.3)}>{fmt(r.n * k(t, r.at, r.at + 1.4, Easing.inOut(Easing.cubic)))}{ri === 0 && <tspan fill={RED}>+</tspan>}</Num>
          <Lab x={bx} y={y0 + rowsN * GAP + 160} s={24} c={W} o={k(t, r.at + 0.2, r.at + 0.5)}>{r.lab}</Lab>
        </g>;
      })}
      <Chip x={210} y={980} text="IL MAMMIFERO PIÙ COMUNE DEL SITO" o={k(t, 3.0, 3.3)} />
    </svg>
  );
};

/* C. ДНК: ветвление во времени — волк/койот против Aenocyon, параллель: человек/шимпанзе */
const DnaBeat: React.FC<{t: number}> = ({t}) => {
  const X0 = 300, X1 = 1640, Y = 560;            // время: слева 7 млн лет назад, справа — сегодня
  const xOf = (ma: number) => X1 - (ma / 7) * (X1 - X0);
  const xs = xOf(5.7);
  const p1 = k(t, 0.2, 1.0, Easing.inOut(Easing.cubic)), p2 = k(t, 0.9, 2.0, Easing.inOut(Easing.cubic)), p3 = k(t, 2.4, 3.1);
  return (
    <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <Lab x={150} y={170} s={28} o={k(t, 0, 0.5)}>DNA ANTICO · 2021</Lab>
      <line x1={150} y1={190} x2={150 + 520 * k(t, 0.1, 0.9)} y2={190} stroke={RED} strokeWidth={4} />
      {/* ось времени */}
      <g opacity={k(t, 0.1, 0.5)}>
        <line x1={X0} y1={880} x2={X1} y2={880} stroke={LINE} strokeWidth={2} />
        {[7, 6, 5, 4, 3, 2, 1, 0].map((m) => <g key={m}>
          <line x1={xOf(m)} y1={872} x2={xOf(m)} y2={888} stroke={LINE} strokeWidth={2} />
          <Lab x={xOf(m)} y={925} s={22} a="middle">{m === 0 ? 'OGGI' : `${m} MLN`}</Lab>
        </g>)}
      </g>
      {/* общий ствол → развилка */}
      <Draw d={`M ${X0 - 60} ${Y} L ${xs} ${Y}`} p={p1} w={5} />
      <Draw d={`M ${xs} ${Y} C ${xs + 160} ${Y} ${xs + 160} ${Y - 190} ${xs + 320} ${Y - 190} L ${X1} ${Y - 190}`} p={p2} w={5} />
      <Draw d={`M ${xs} ${Y} C ${xs + 160} ${Y} ${xs + 160} ${Y + 190} ${xs + 320} ${Y + 190} L ${X1 - 300} ${Y + 190}`} p={p2} w={5} c={RED} />
      <circle cx={xs} cy={Y} r={14 * k(t, 0.9, 1.1)} fill={RED} />
      {/* вымирание: красная ветвь обрывается крестом незадолго до «сегодня» */}
      <g opacity={k(t, 2.0, 2.2)} transform={`translate(${X1 - 300} ${Y + 190})`} stroke={RED} strokeWidth={5} strokeLinecap="round">
        <line x1={-14} y1={-14} x2={14} y2={14} /><line x1={-14} y1={14} x2={14} y2={-14} />
      </g>
      <Lab x={X1} y={Y - 220} s={26} c={W} a="end" o={k(t, 1.6, 1.9)}>LUPI GRIGI · COYOTE · CANI</Lab>
      <Lab x={X1 - 270} y={Y + 200} s={26} c={RED} o={k(t, 1.8, 2.1)}>AENOCYON · LUPO TERRIBILE</Lab>
      {/* отметка развилки */}
      <Draw d={`M ${xs} ${Y + 30} L ${xs} 862`} p={k(t, 1.0, 1.4)} c={RED} w={2} dash="4 8" />
      <Num x={xs - 30} y={Y - 90} s={100} a="end" o={k(t, 1.1, 1.4)}>5–6</Num>
      <Lab x={xs - 30} y={Y - 50} s={24} a="end" c={W} o={k(t, 1.2, 1.5)}>MILIONI DI ANNI FA</Lab>
      {/* параллель */}
      <g opacity={p3}>
        <rect x={X0 - 60} y={Y + 70} width={560} height={120} rx={6} fill="rgba(255,255,255,0.07)" stroke={LINE} />
        <Lab x={X0 - 36} y={Y + 118} s={22}>NELLO STESSO PERIODO</Lab>
        <Lab x={X0 - 36} y={Y + 160} s={26} c={W}>UOMO ↔ SCIMPANZÉ</Lab>
      </g>
    </svg>
  );
};

/* D. Метка прямо в 3D-сцене: «30 m» от зрителя до точки в траве, «×6» — размер стаи */
const SceneBeat: React.FC<{t: number}> = ({t}) => {
  const P = {x: 700, y: 470};                   // точка в траве у кромки деревьев (в кадре прерии)
  const pl = k(t, 0.3, 1.1, Easing.inOut(Easing.cubic)), dist = 30 * k(t, 0.5, 1.4);
  const ring = (t * 0.9) % 1;
  return (
    <svg viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      {/* мягкое затемнение снизу для текста */}
      <defs><linearGradient id="i5-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#i5-sh)" />
      {/* линия от зрителя к точке — по земле, в перспективе */}
      <Draw d={`M 1000 1080 Q 820 760 ${P.x} ${P.y + 18}`} p={pl} c={W} w={3} dash="2 14" />
      {/* мишень */}
      <g opacity={k(t, 1.0, 1.3)} transform={`translate(${P.x} ${P.y})`}>
        <ellipse rx={46} ry={14} fill="none" stroke={RED} strokeWidth={3} />
        <ellipse rx={46 + 50 * ring} ry={14 + 15 * ring} fill="none" stroke={RED} strokeWidth={2} opacity={1 - ring} />
        <line x1={0} y1={0} x2={0} y2={-150} stroke={W} strokeWidth={2} />
        <circle r={5} fill={RED} />
      </g>
      <g opacity={k(t, 1.2, 1.5)} transform={`translate(${P.x} ${P.y - 160})`} style={{filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.55))'}}>
        <Num x={0} y={0} s={110} a="middle">{fmt(dist)}<tspan fontSize={52} fill={RED}> m</tspan></Num>
      </g>
      {/* счётчик стаи слева внизу */}
      <g opacity={k(t, 2.0, 2.3)}>
        <Lab x={150} y={900} s={26} c={W}>IDAHO · 15.000 ANNI FA</Lab>
        <line x1={150} y1={920} x2={150 + 420 * k(t, 2.0, 2.6)} y2={920} stroke={RED} strokeWidth={4} />
        <Num x={150} y={1020} s={88}>×{Math.max(1, Math.round(6 * k(t, 2.3, 3.2, Easing.linear)))}</Num>
        <Lab x={330} y={1010} s={24}>LUPI NEL BRANCO</Lab>
      </g>
    </svg>
  );
};

const BEATS: {from: number; to: number; C: React.FC<{t: number}>; plate: 'blur' | 'scene'}[] = [
  {from: 0, to: 4.2, C: SizeBeat, plate: 'blur'},
  {from: 4.2, to: 8.6, C: BreaBeat, plate: 'blur'},
  {from: 8.6, to: 12.8, C: DnaBeat, plate: 'blur'},
  {from: 12.8, to: 17, C: SceneBeat, plate: 'scene'},
];

export const Ep5InfogTest: React.FC = () => {
  const f = useCurrentFrame(), {fps} = useVideoConfig(), t = f / fps;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <InterFonts />
      {BEATS.map((b, i) => {
        if (t < b.from - 0.4 || t > b.to + 0.01) return null;
        const lt = t - b.from;
        // мягкая смена: следующий приём проявляется 0,4 с поверх предыдущего, без вспышек
        const o = i === 0 ? 1 : k(t, b.from - 0.4, b.from, Easing.inOut(Easing.sin));
        return <AbsoluteFill key={i} style={{opacity: o}}>
          {b.plate === 'blur' ? <Plate /> : <Sequence from={Math.round((b.from - 0.4) * fps)} layout="none"><OffthreadVideo src={staticFile('iceage/ep5/prairie_hold.mp4')} muted style={{width: '100%', height: '100%'}} /></Sequence>}
          <b.C t={Math.max(0, lt)} />
        </AbsoluteFill>;
      })}
    </AbsoluteFill>
  );
};
