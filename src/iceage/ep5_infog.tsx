// Ice Age ep5 (lupo terribile), 12-09: инфографика в новом стиле (проба Ep5InfogTest одобрена к развитию):
// белый + красный #E3201B, Inter 800/600, тонкие линии, счётчики, плавные проявления. Всё — чистый SVG (кадр 1920×1080).
import React from 'react';
import {Easing, interpolate, staticFile, delayRender, continueRender} from 'remotion';
import {Quad, quadStand, QuadPose} from './quad';
import {DIRE_WOLF} from './wolf';
import {HORSE} from './horse';
import {BISON} from './bison';
import {Cat} from './cast';
import {Human, humanStand, HumanPose} from './human';
import {SP} from './ep3_kit';

/* <image> в SVG не ждёт загрузки → в рендере мигает пустая рамка. SvgImage держит кадр, пока картинка не загружена и не декодирована */
// 12-11: отдельный new Image() не гарантирует, что сам <image> уже нарисован (вкладки рендера параллельные) →
// держим кадр до события load самого элемента; страховка 4 с, чтобы рендер не повис, если load не придёт
export const SvgImage: React.FC<React.SVGProps<SVGImageElement> & {href: string}> = (props) => {
  const {href} = props;
  const [handle] = React.useState(() => delayRender('img ' + href, {timeoutInMilliseconds: 120000}));
  const done = React.useRef(false);
  const finish = React.useCallback(() => { if (!done.current) { done.current = true; continueRender(handle); } }, [handle]);
  React.useEffect(() => {
    const tm = setTimeout(finish, 4000);
    return () => { clearTimeout(tm); finish(); };
  }, [href, finish]);
  return <image {...props} onLoad={() => requestAnimationFrame(() => requestAnimationFrame(finish))} onError={finish} />;
};

export const W = '#FFFFFF', RED = '#E3201B', MUTE = 'rgba(255,255,255,0.58)', LINE = 'rgba(255,255,255,0.32)';
export const IF = 'IAE Inter';
export const k = (t: number, a: number, b: number, e = Easing.out(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const fmt = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const InterFonts: React.FC = () => (
  <style>{`@font-face{font-family:'${IF}';src:url(${staticFile('fonts/Inter-normal-800-latin.woff2')}) format('woff2');font-weight:800}
@font-face{font-family:'${IF}';src:url(${staticFile('fonts/Inter-normal-600-latin.woff2')}) format('woff2');font-weight:600}
@font-face{font-family:'${IF}';src:url(${staticFile('fonts/Inter-var-latin-ext.woff2')}) format('woff2');font-weight:100 900;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}`}</style>
);

/* подложка: кадр нашей прерии (или другой still), размыт и приглушён */
/* фон схем по главам: эпизод кладёт в IBgCtx {src, dim, tint} для текущей главы (CH_BG в Ep*.tsx); без него — общий фон */
export type IBgTheme = {src?: string; dim?: number; tint?: string; tintO?: number};
export const IBgCtx = React.createContext<IBgTheme>({});
export const IBg: React.FC<{src?: string; dim?: number}> = (props) => {
  const ctx = React.useContext(IBgCtx);
  const src = props.src ?? ctx.src ?? 'iceage/ep5/prairie_still.png', dim = props.dim ?? ctx.dim ?? 0.3;
  return (
  <g>
    <defs>
      <filter id="ib-blur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={14} /></filter>
      <radialGradient id="ib-vig" cx="50%" cy="55%" r="75%"><stop offset="35%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.6} /></radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="#0b0907" />
    <SvgImage href={staticFile(src)} x={-60} y={-40} width={2040} height={1160} preserveAspectRatio="xMidYMid slice" filter="url(#ib-blur)" opacity={dim} />
    {ctx.tint && <rect width={1920} height={1080} fill={ctx.tint} opacity={ctx.tintO ?? 0.35} style={{mixBlendMode: 'color'}} />}
    <rect width={1920} height={1080} fill="url(#ib-vig)" />
  </g>
  );
};

export const Lab: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 26, c = MUTE, a = 'start', o = 1, children}) =>
  <text x={x} y={y} fontFamily={IF} fontWeight={600} fontSize={s} fill={c} textAnchor={a} letterSpacing={s * 0.16} opacity={o}>{children}</text>;
export const Num: React.FC<{x: number; y: number; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode}> = ({x, y, s = 120, c = W, a = 'start', o = 1, children}) =>
  <text x={x} y={y} fontFamily={IF} fontWeight={800} fontSize={s} fill={c} textAnchor={a} letterSpacing={-s * 0.03} opacity={o} style={{fontVariantNumeric: 'tabular-nums'}}>{children}</text>;
export const Draw: React.FC<{d: string; p: number; c?: string; w?: number; dash?: string}> = ({d, p, c = W, w = 3, dash}) => p <= 0 ? null :
  dash ? <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" opacity={p} />
    : <path d={d} fill="none" stroke={c} strokeWidth={w} pathLength={1} strokeDasharray={`${p} 1`} strokeLinecap="round" />;
export const Chip: React.FC<{x: number; y: number; text: string; o: number; c?: string; s?: number}> = ({x, y, text, o, c = RED, s = 24}) => o <= 0 ? null : (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <rect x={0} y={-s * 1.25} width={text.length * s * 0.72 + s * 1.5} height={s * 1.85} rx={4} fill={c} />
    <text x={s * 0.75} y={0} fontFamily={IF} fontWeight={600} fontSize={s} fill={W} letterSpacing={s * 0.15}>{text}</text>
  </g>
);
/* «шапка» приёма: подпись капсом + красная черта */
export const Head: React.FC<{t: number; text: string; x?: number; y?: number}> = ({t, text, x = 150, y = 170}) => (
  <g>
    <Lab x={x} y={y} s={28} o={k(t, 0, 0.5)}>{text}</Lab>
    <line x1={x} y1={y + 20} x2={x + 520 * k(t, 0.1, 0.9)} y2={y + 20} stroke={RED} strokeWidth={4} />
  </g>
);

const wolfPose = (t: number): QuadPose => ({dy: 0, head: 0, jaw: 0, tail: Math.sin(t * 1.3) * 2, legs: quadStand(DIRE_WOLF), blink: false});
const manPose = (): HumanPose => ({dy: 0, lean: 0, head: 0, blink: false, ...humanStand(), armN: {swing: 0, bend: 0.1}, armF: {swing: 0, bend: 0.1}});
const WOLF_BACK = 640;
const WHITE = {filter: 'brightness(0) invert(1)'};
export const WolfSil: React.FC<{x: number; gy: number; back: number; pxm: number; t: number; o?: number; id: string; flip?: boolean}> = ({x, gy, back, pxm, t, o = 1, id, flip}) =>
  <g opacity={o} transform={`translate(${x} ${gy}) scale(${(flip ? -1 : 1) * (back * pxm) / WOLF_BACK} ${(back * pxm) / WOLF_BACK})`} style={WHITE}><Quad sp={DIRE_WOLF} p={wolfPose(t)} id={id} /></g>;
export const ManSil: React.FC<{x: number; gy: number; pxm: number; o?: number; id: string}> = ({x, gy, pxm, o = 1, id}) =>
  <g opacity={o} transform={`translate(${x} ${gy}) scale(${pxm * 0.001})`} style={WHITE}><Human p={manPose()} id={id} /></g>;

/* ===== размер: силуэты в одном масштабе на шкале; items: человек/волки; kg — счётчики над ними ===== */
type SItem = {w: 'man' | 'dire' | 'grey' | 'pony' | 'horse' | 'bison' | 'smilo'; x: number; label?: string; kg?: number; hi?: boolean};
/* добыча/соперник в масштабе шкалы (смотрит влево, на волков); единицы рига ≈ высота в холке */
const PREY_U = {horse: 600, bison: 730};
const PREY_H = {horse: 1.4, bison: 1.8};
const SMILO_K = 0.0044;   // масштаб Cat fatalis на 1 px/м (холка ≈ 1 м) — подобран по кадру
export const PreySil: React.FC<{sp: 'horse' | 'bison'; x: number; gy: number; pxm: number; o?: number; id: string}> = ({sp, x, gy, pxm, o = 1, id}) => {
  const S = sp === 'horse' ? HORSE : BISON, sc = (PREY_H[sp] * pxm) / PREY_U[sp];
  return <g opacity={o} transform={`translate(${x} ${gy}) scale(${-sc} ${sc})`} style={WHITE}><Quad sp={S} p={{dy: 0, head: 0, jaw: 0, tail: 0, legs: quadStand(S), blink: false}} id={id} /></g>;
};
export const SizeScale: React.FC<SP & {title: string; items: SItem[]; chip?: string; pxm?: number}> = ({t, title, items, chip, pxm = 330}) => {
  const GY = 760;
  return (
    <g>
      <IBg />
      <Head t={t} text={title} />
      <g opacity={k(t, 0.2, 0.7)}>
        {[0, 0.5, 1.0, 1.5].map((m) => <g key={m}>
          <line x1={150} y1={GY - m * pxm} x2={1780} y2={GY - m * pxm} stroke={LINE} strokeWidth={m === 0 ? 3 : 1.5} strokeDasharray={m === 0 ? undefined : '6 10'} />
          <Lab x={140} y={GY - m * pxm + 9} s={22} a="end">{m.toFixed(1).replace('.', ',')} m</Lab>
        </g>)}
      </g>
      {items.map((it, i) => {
        const at = 0.15 + i * 0.3, o = k(t, at, at + 0.6);
        const back = it.w === 'dire' ? 0.8 : it.w === 'grey' ? 0.66 : it.w === 'horse' ? 1.4 : it.w === 'bison' ? 1.8 : it.w === 'smilo' ? 1.0 : 1.4;
        const body = it.w === 'man' ? <ManSil x={it.x} gy={GY} pxm={pxm} o={0.32 * o} id={`ss-m${i}`} />
          : it.w === 'pony' ? <g opacity={0.35 * o}><rect x={it.x - 0.6 * pxm} y={GY - 1.4 * pxm} width={1.2 * pxm} height={1.4 * pxm} rx={20} fill="none" stroke={W} strokeWidth={3} strokeDasharray="10 10" /></g>
          : it.w === 'horse' || it.w === 'bison' ? <PreySil sp={it.w} x={it.x} gy={GY} pxm={pxm} o={0.55 * o} id={`ss-p${i}`} />
          : it.w === 'smilo' ? <g opacity={0.55 * o} transform={`translate(${it.x} ${GY}) scale(${-pxm * SMILO_K} ${pxm * SMILO_K})`} style={WHITE}><Cat id={`ss-s${i}`} kind="fatalis" /></g>
          : <WolfSil x={it.x + 30 * (1 - o)} gy={GY} back={back} pxm={pxm} t={t + i} o={(it.hi ? 1 : 0.6) * o} id={`ss-w${i}`} />;
        const kg = it.kg ? it.kg * k(t, at + 0.7, at + 2.0, Easing.out(Easing.quad)) : 0;
        return <g key={i}>
          {body}
          {it.label && <Lab x={it.x} y={GY + 60} s={24} c={it.hi ? W : MUTE} a="middle" o={o}>{it.label}</Lab>}
          {it.kg && <Num x={it.x} y={GY - back * pxm - (it.hi ? 160 : 150)} s={it.hi ? 130 : 96} a="middle" c={it.hi ? W : 'rgba(255,255,255,0.8)'} o={k(t, at + 0.7, at + 1.0)}>
            {fmt(kg)}<tspan fontSize={it.hi ? 54 : 42} fill={it.hi ? RED : MUTE}> kg</tspan></Num>}
        </g>;
      })}
      {chip && <Chip x={150} y={960} text={chip} o={k(t, 2.4, 2.7)} />}
    </g>
  );
};

/* ===== поле точек: одна точка = per особей ===== */
export const DotField: React.FC<SP & {title: string; per: number; rows: {lab: string; n: number; hi?: boolean; plus?: boolean}[]; chip?: string; big?: boolean}> = ({t, title, per, rows, chip, big}) => {
  const COLS = big ? 12 : 25, R = big ? 21 : 9.5, GAP = big ? 58 : 27, y0 = big ? 330 : 360;   // big: мало точек — крупнее, на пол-экрана
  return (
    <g>
      <IBg />
      <Head t={t} text={title} />
      <g opacity={k(t, 0.2, 0.6)}><circle cx={1480} cy={162} r={8} fill={W} /><Lab x={1500} y={170} s={22}>= {fmt(per)} {per === 1 ? 'ESEMPLARE' : 'ESEMPLARI'}</Lab></g>
      {rows.map((r, ri) => {
        const at = 0.4 + ri * 1.0, dots = Math.round(r.n / per), shown = dots * k(t, at, at + 1.4, Easing.inOut(Easing.cubic));
        const bx = 210 + ri * (rows.length > 2 ? 560 : 860), cols = rows.length > 2 ? 18 : COLS, rowsN = Math.ceil(dots / cols);
        const col = r.hi ? RED : W;
        return <g key={ri}>
          {Array.from({length: dots}, (_, i) => {
            const f = Math.max(0, Math.min(1, shown - i));
            return <circle key={i} cx={bx + (i % cols) * GAP} cy={y0 + Math.floor(i / cols) * GAP} r={R * (0.4 + 0.6 * f)} fill={f > 0 ? col : 'rgba(255,255,255,0.08)'} opacity={f > 0 ? 0.35 + 0.65 * f : 1} />;
          })}
          <Num x={bx} y={y0 + rowsN * GAP + 110} s={110} c={r.hi ? W : 'rgba(255,255,255,0.8)'} o={k(t, at, at + 0.3)}>{fmt(r.n * k(t, at, at + 1.4, Easing.inOut(Easing.cubic)))}{r.plus && <tspan fill={RED}>+</tspan>}</Num>
          <Lab x={bx} y={y0 + rowsN * GAP + 160} s={24} c={W} o={k(t, at + 0.2, at + 0.5)}>{r.lab}</Lab>
        </g>;
      })}
      {chip && <Chip x={210} y={980} text={chip} o={k(t, 2.6, 2.9)} />}
    </g>
  );
};

/* ===== ДНК: развилка во времени ===== */
// held: схема уже нарисована (соседняя фраза) — не рисуем заново, анимируется только новая стадия
export const DnaSplit: React.FC<SP & {stage?: 'split' | 'parallel' | 'cross'; title?: string; held?: boolean}> = ({t: t0, stage = 'split', title = 'DNA ANTICO · 2021', held}) => {
  const t = held ? t0 + 5 : t0, ts = held ? t0 + 2.1 : t0;
  const X0 = 300, X1 = 1640, Y = 560;
  const xOf = (ma: number) => X1 - (ma / 7) * (X1 - X0);
  const xs = xOf(5.7);
  const p1 = k(t, 0.2, 1.0, Easing.inOut(Easing.cubic)), p2 = k(t, 0.9, 2.0, Easing.inOut(Easing.cubic));
  return (
    <g>
      <IBg />
      <Head t={t} text={title} />
      <g opacity={k(t, 0.1, 0.5)}>
        <line x1={X0} y1={880} x2={X1} y2={880} stroke={LINE} strokeWidth={2} />
        {[7, 6, 5, 4, 3, 2, 1, 0].map((m) => <g key={m}>
          <line x1={xOf(m)} y1={872} x2={xOf(m)} y2={888} stroke={LINE} strokeWidth={2} />
          <Lab x={xOf(m)} y={925} s={22} a="middle">{m === 0 ? 'OGGI' : `${m} MLN`}</Lab>
        </g>)}
      </g>
      <Draw d={`M ${X0 - 60} ${Y} L ${xs} ${Y}`} p={p1} w={5} />
      <Draw d={`M ${xs} ${Y} C ${xs + 160} ${Y} ${xs + 160} ${Y - 190} ${xs + 320} ${Y - 190} L ${X1} ${Y - 190}`} p={p2} w={5} />
      <Draw d={`M ${xs} ${Y} C ${xs + 160} ${Y} ${xs + 160} ${Y + 190} ${xs + 320} ${Y + 190} L ${X1 - 300} ${Y + 190}`} p={p2} w={5} c={RED} />
      <circle cx={xs} cy={Y} r={14 * k(t, 0.9, 1.1)} fill={RED} />
      <g opacity={k(t, 2.0, 2.2)} transform={`translate(${X1 - 300} ${Y + 190})`} stroke={RED} strokeWidth={5} strokeLinecap="round">
        <line x1={-14} y1={-14} x2={14} y2={14} /><line x1={-14} y1={14} x2={14} y2={-14} />
      </g>
      <Lab x={X1} y={Y - 220} s={26} c={W} a="end" o={k(t, 1.6, 1.9)}>LUPI GRIGI · COYOTE · CANI</Lab>
      <Lab x={X1 - 270} y={Y + 200} s={26} c={RED} o={k(t, 1.8, 2.1)}>AENOCYON · LUPO TERRIBILE</Lab>
      <Draw d={`M ${xs} ${Y + 30} L ${xs} 862`} p={k(t, 1.0, 1.4)} c={RED} w={2} dash="4 8" />
      <Num x={xs - 30} y={Y - 90} s={100} a="end" o={k(t, 1.1, 1.4)}>5–6</Num>
      <Lab x={xs - 30} y={Y - 50} s={24} a="end" c={W} o={k(t, 1.2, 1.5)}>MILIONI DI ANNI FA</Lab>
      {stage === 'parallel' && <g opacity={k(ts, 2.4, 3.1)}>
        <rect x={X0 - 60} y={Y - 330} width={560} height={120} rx={6} fill="rgba(255,255,255,0.07)" stroke={LINE} />
        <Lab x={X0 - 36} y={Y - 282} s={22}>NELLO STESSO PERIODO</Lab>
        <Lab x={X0 - 36} y={Y - 240} s={26} c={W}>UOMO ↔ SCIMPANZÉ</Lab>
      </g>}
      {stage === 'cross' && <g opacity={k(ts, 2.3, 2.8)}>
        {/* серые волки скрещиваются с койотами/собаками (дуги), с Aenocyon — нет */}
        <Draw d={`M ${X1 - 380} ${Y - 190} C ${X1 - 330} ${Y - 120} ${X1 - 250} ${Y - 120} ${X1 - 200} ${Y - 190}`} p={k(ts, 2.3, 2.9)} c={W} w={3} dash="3 9" />
        <Draw d={`M ${X1 - 340} ${Y - 170} L ${X1 - 340} ${Y + 170}`} p={k(ts, 2.6, 3.0)} c={RED} w={3} dash="3 9" />
        <g transform={`translate(${X1 - 340} ${Y})`} opacity={k(ts, 3.0, 3.2)} stroke={RED} strokeWidth={6} strokeLinecap="round"><line x1={-22} y1={-22} x2={22} y2={22} /><line x1={-22} y1={22} x2={22} y2={-22} /></g>
      </g>}
    </g>
  );
};

/* ===== одно-два больших числа ===== */
export const BigStat: React.FC<SP & {title: string; items: {n: number; pre?: string; suf?: string; lab: string; hi?: boolean; dec?: number; year?: boolean}[]; chip?: string}> = ({t, title, items, chip}) => (
  <g>
    <IBg />
    <Head t={t} text={title} />
    {items.map((it, i) => {
      const N = items.length, x = N === 1 ? 960 : 960 + (i - (N - 1) / 2) * 720, at = 0.3 + i * 0.6;
      const v = it.year ? it.n : it.n * k(t, at, at + 1.5, Easing.out(Easing.quad));
      const s = N === 1 ? 240 : 190;
      return <g key={i}>
        <Num x={x} y={600} s={s} a="middle" o={k(t, at, at + 0.3)} c={it.hi ? W : 'rgba(255,255,255,0.85)'}>
          {it.pre && <tspan fill={RED}>{it.pre}</tspan>}{it.year ? String(it.n) : it.dec ? v.toFixed(it.dec).replace('.', ',') : fmt(v)}{it.suf && <tspan fontSize={s * 0.4} fill={it.hi ? RED : MUTE}>{it.suf}</tspan>}
        </Num>
        <line x1={x - 160 * k(t, at + 0.3, at + 0.9)} y1={650} x2={x + 160 * k(t, at + 0.3, at + 0.9)} y2={650} stroke={it.hi ? RED : LINE} strokeWidth={4} />
        <Lab x={x} y={710} s={28} c={W} a="middle" o={k(t, at + 0.4, at + 0.8)}>{it.lab}</Lab>
      </g>;
    })}
    {chip && <Chip x={960 - (chip.length * 17 + 36) / 2} y={900} text={chip} o={k(t, 2.4, 2.7)} />}
  </g>
);

/* ===== горизонтальные полосы (доли) ===== */
export const Bars: React.FC<SP & {title: string; rows: {lab: string; v: number; hi?: boolean; txt?: string}[]; max?: number}> = ({t, title, rows, max}) => {
  const M = max ?? Math.max(...rows.map((r) => r.v));
  return (
    <g>
      <IBg />
      <Head t={t} text={title} />
      {rows.map((r, i) => {
        const y = 330 + i * 150, at = 0.3 + i * 0.25, w = 1100 * (r.v / M) * k(t, at, at + 1.2, Easing.out(Easing.cubic));
        return <g key={i}>
          <Lab x={150} y={y - 18} s={24} c={r.hi ? W : MUTE} o={k(t, at, at + 0.3)}>{r.lab}</Lab>
          <rect x={150} y={y} width={1100} height={46} fill="rgba(255,255,255,0.07)" />
          <rect x={150} y={y} width={Math.max(2, w)} height={46} fill={r.hi ? RED : 'rgba(255,255,255,0.75)'} />
          <Num x={150 + w + 24} y={y + 40} s={46} o={k(t, at + 0.5, at + 0.8)}>{r.txt ?? fmt(r.v)}</Num>
        </g>;
      })}
    </g>
  );
};

/* ===== линия времени с событиями ===== */
export const Timeline: React.FC<SP & {title: string; from: number; to: number; unit: string; ev: {y: number; lab: string; hi?: boolean}[]}> = ({t, title, from, to, unit, ev}) => {
  const X0 = 220, X1 = 1700, Y = 600, xOf = (y: number) => X0 + ((y - from) / (to - from)) * (X1 - X0);
  return (
    <g>
      <IBg />
      <Head t={t} text={title} />
      <Draw d={`M ${X0} ${Y} L ${X1} ${Y}`} p={k(t, 0.1, 1.0, Easing.inOut(Easing.cubic))} c={LINE} w={3} />
      {ev.map((e, i) => {
        const at = 0.6 + i * 0.45, x = xOf(e.y), up = i % 2 === 0;
        return <g key={i} opacity={k(t, at, at + 0.4)}>
          <circle cx={x} cy={Y} r={e.hi ? 13 : 9} fill={e.hi ? RED : W} />
          <line x1={x} y1={Y + (up ? -20 : 20)} x2={x} y2={Y + (up ? -110 : 110)} stroke={e.hi ? RED : LINE} strokeWidth={2} />
          <Num x={x} y={Y + (up ? -130 : 170)} s={54} a="middle" c={e.hi ? W : 'rgba(255,255,255,0.85)'}>{fmt(Math.abs(e.y))}</Num>
          <Lab x={x} y={Y + (up ? -200 : 210)} s={22} a="middle" c={e.hi ? W : MUTE}>{e.lab}</Lab>
        </g>;
      })}
      <Lab x={X1} y={Y + 300} s={22} a="end">{unit}</Lab>
    </g>
  );
};

/* ===== список выборов (сцена встречи): активный — красный ===== */
export const Choices: React.FC<SP & {active: number; verdict?: 'no' | 'meh' | 'yes'; items?: string[]}> = ({t, active, verdict, items = ['SCAPPARE', "SALIRE SULL'ALBERO", 'RESTARE IN PIEDI E GRIDARE']}) => (
  <g>
    <IBg dim={0.22} />
    <Head t={t} text="TRE SCELTE" />
    {items.map((it, i) => {
      const y = 380 + i * 170, on = i === active, o = k(t, 0.1 + i * 0.12, 0.5 + i * 0.12);
      return <g key={i} opacity={o * (on ? 1 : 0.4)}>
        <Num x={150} y={y + 40} s={92} c={on ? RED : W}>{i + 1}</Num>
        <Lab x={270} y={y + 22} s={40} c={W}>{it}</Lab>
        {on && verdict && <g opacity={k(t, 0.8, 1.1)}>
          <Chip x={270} y={y + 90} s={26} text={verdict === 'no' ? 'ERRORE GRAVISSIMO' : verdict === 'meh' ? 'SOLO PER UN PO’' : 'FUNZIONA'} c={RED} o={1} />
        </g>}
      </g>;
    })}
  </g>
);

/* ===== карточка главы ===== */
export const ChapterCard: React.FC<SP & {n: number; title: string}> = ({t, n, title}) => (
  <g>
    <IBg dim={0.26} />
    <g opacity={k(t, 0.1, 0.6)}>
      <Num x={960} y={470} s={150} a="middle" c={RED}>{String(n).padStart(2, '0')}</Num>
      <line x1={960 - 260 * k(t, 0.3, 1.0)} y1={520} x2={960 + 260 * k(t, 0.3, 1.0)} y2={520} stroke={W} strokeWidth={2} opacity={0.6} />
      <Lab x={960} y={600} s={52} c={W} a="middle">{title}</Lab>
    </g>
  </g>
);

/* ===== метки поверх любого кадра: точка/кольцо + число/подпись ===== */
export const Mark: React.FC<{t: number; x: number; y: number; big?: string; unit?: string; lab?: string; at?: number; up?: number}> = ({t, x, y, big, unit, lab, at = 0.4, up = 150}) => {
  const ring = ((t - at) * 0.9) % 1;
  return (
    <g style={{filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.55))'}}>
      <g opacity={k(t, at, at + 0.3)} transform={`translate(${x} ${y})`}>
        <ellipse rx={40} ry={13} fill="none" stroke={RED} strokeWidth={3} />
        {t > at && <ellipse rx={40 + 44 * ring} ry={13 + 14 * ring} fill="none" stroke={RED} strokeWidth={2} opacity={1 - ring} />}
        <line x1={0} y1={0} x2={0} y2={-up * k(t, at, at + 0.4)} stroke={W} strokeWidth={2} />
        <circle r={5} fill={RED} />
      </g>
      {big && <Num x={x} y={y - up - 12} s={96} a="middle" o={k(t, at + 0.3, at + 0.6)}>{big}{unit && <tspan fontSize={44} fill={RED}> {unit}</tspan>}</Num>}
      {lab && <Lab x={x} y={y - up - (big ? 110 : 16)} s={24} c={W} a="middle" o={k(t, at + 0.4, at + 0.7)}>{lab}</Lab>}
    </g>
  );
};
/* подпись-«шапка» поверх видео (низ слева) */
export const Lower: React.FC<{t: number; kicker: string; big?: string; at?: number}> = ({t, kicker, big, at = 0.4}) => (
  <g style={{filter: 'drop-shadow(0 3px 12px rgba(0,0,0,0.6))'}}>
    <Lab x={150} y={big ? 880 : 960} s={26} c={W} o={k(t, at, at + 0.4)}>{kicker}</Lab>
    <line x1={150} y1={(big ? 880 : 960) + 20} x2={150 + 420 * k(t, at, at + 0.7)} y2={(big ? 880 : 960) + 20} stroke={RED} strokeWidth={4} />
    {big && <Num x={150} y={990} s={88} o={k(t, at + 0.3, at + 0.6)}>{big}</Num>}
  </g>
);

/* ===== заглушка будущего кадра (3D / фото): видно, что тут будет ===== */
export const Slate: React.FC<SP & {kind: '3D' | 'FOTO' | 'AI'; text: string}> = ({t, kind, text}) => (
  <g>
    <rect width={1920} height={1080} fill={kind === '3D' ? '#1b2330' : kind === 'FOTO' ? '#2a2216' : '#262626'} />
    <rect x={60} y={60} width={1800} height={960} fill="none" stroke={LINE} strokeWidth={2} strokeDasharray="14 12" />
    <text x={960} y={470} textAnchor="middle" fontFamily={IF} fontWeight={800} fontSize={110} fill={kind === '3D' ? '#7fb2ff' : '#ffcf7a'} opacity={0.9}>{kind}</text>
    <foreignObject x={260} y={520} width={1400} height={400}>
      <div style={{color: '#fff', font: `600 46px ${IF}`, textAlign: 'center', lineHeight: 1.3, opacity: 0.85}}>{text}</div>
    </foreignObject>
    <rect x={0} y={1072} width={1920 * Math.min(1, t / 8)} height={8} fill={LINE} />
  </g>
);
