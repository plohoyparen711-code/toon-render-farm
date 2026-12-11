// Ice Age Encounters — сцены пилота (Smilodon, главы 1–5). Каждая сцена = статичный кадр 1920×1080,
// внутри живут только актёры и эффекты. Ракурсы меняются склейками (framing через Frame: масштаб вокруг точки).
import React from 'react';
import {random, interpolate, Easing, staticFile, delayRender, continueRender} from 'remotion';
import {Skull, Knife, Bone, Sky, SmoothHills, Hills, Grass, TarPool, Tree, Palm, Tower, Fill, INK, SW, mix} from './art';
import {Cat, Bison, DireWolf, Sloth, Glyptodont, Camel, Horse, Person, Bear, BearRear, CatKind} from './cast';
import {WaterholeBG} from './bg_waterhole';
import {View} from './views';
import {useTr} from './i18n';
import {PoolCloseBG, TallGrassBG, GrassStrip, PampasBG, HuntBG, MuseumBG, TarSectionBG} from './bgs_code';
import {LABasinBG, WoodlandBG, AndesBG, DigSiteBG, LabBG, Soarers, CaveDenBG, BurnedBG, LakeCoreBG} from './bgs_new';
import {NightTundraBG, YukonCanyonBG, BerryTaigaBG, CloudForestBG} from './bgs_ep2';

/* нарисованный фон F1–F8 (2752×1536) на весь кадр */
// <image> внутри SVG Remotion не ждёт — держим кадр, пока картинка не загрузится и не раскодируется
const usePreload = (url: string) => {
  const [h] = React.useState(() => delayRender(`img ${url}`));
  React.useEffect(() => {
    const im = new Image();
    im.src = url;
    im.decode().then(() => continueRender(h), () => continueRender(h));
  }, [url, h]);
};
export const SvgImg: React.FC<{src: string; x?: number; y?: number; w?: number; h?: number; style?: React.CSSProperties; fit?: 'slice' | 'meet' | 'none'}> = ({src, x = 0, y = 0, w = 1920, h = 1080, style, fit = 'slice'}) => {
  const url = staticFile(src);
  usePreload(url);
  return <image href={url} x={x} y={y} width={w} height={h} preserveAspectRatio={fit === 'none' ? 'none' : `xMidYMid ${fit}`} style={style} />;
};
// 12-04: фоны сцен с героями нарисованы кодом; картинка остаётся только там, где кодового фона нет (F4)
const CODE_BG: Record<string, React.FC> = {F1b: WaterholeBG, F2: PoolCloseBG, F3: TallGrassBG, F5: PampasBG, F6: HuntBG, F7: MuseumBG, F8: TarSectionBG,
  BASIN: LABasinBG, WOOD: WoodlandBG, ANDES: AndesBG, DIG: DigSiteBG, LAB: LabBG, DEN: CaveDenBG, BURN: BurnedBG, CORE: LakeCoreBG,
  NTUNDRA: NightTundraBG, YUKON: YukonCanyonBG, TAIGA: BerryTaigaBG, CLOUD: CloudForestBG};
export const BG: React.FC<{id: string; blur?: number; dim?: number}> = ({id, blur = 0, dim = 0}) => {
  const Code = CODE_BG[id];
  return (
  <g>
    {Code ? <g style={blur ? {filter: `blur(${blur}px)`} : undefined}><Code /></g> : <SvgImg src={`iceage/art/${id}.jpg`} style={blur ? {filter: `blur(${blur}px)`} : undefined} />}
    {dim > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#0c0a1a" opacity={dim} />}
  </g>
  );
};
/* наезд на нарисованный фон ограничен ×1.45 (дальше картинка мылится), и край фона никогда не входит в кадр */
const clampS = (fr: {cx?: number; cy?: number; s?: number}) => {
  const s = Math.max(1, Math.min(fr.s ?? 1, 1.45)), hw = 960 / s, hh = 540 / s;
  const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  return {s, cx: cl(fr.cx ?? 960, hw, 1920 - hw), cy: cl(fr.cy ?? 540, hh, 1080 - hh)};
};
import {Animal} from '../toon/animals';
import {Fog, GroundMist, Haze, Fireflies, Grade, SunBeams, Bloom, Leaves, Smoke, Far} from '../toon/fx';
import {blob} from '../toon/soft';
import americas from './americas.json';

export type P = {t: number; f: number; d: number};
export const k01 = (t: number, a: number, b: number, e: (x: number) => number = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const pop = (t: number, a: number, dur = 0.35) => interpolate(t, [a, a + dur * 0.6, a + dur], [0, 1.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

export const FONT = 'IAE Rubik';
export const HAND = 'IAE Caveat';
export const Fonts: React.FC = () => (
  <style>{`@font-face{font-family:'${FONT}';src:url(${staticFile('fonts/Rubik-normal-900-latin.woff2')}) format('woff2');font-weight:900}
@font-face{font-family:'${HAND}';src:url(${staticFile('fonts/Caveat-normal-700-latin.woff2')}) format('woff2');font-weight:700}
@font-face{font-family:'${FONT}';src:url(${staticFile('fonts/Rubik-var-latin-ext.woff2')}) format('woff2');font-weight:300 900;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:'${HAND}';src:url(${staticFile('fonts/Caveat-700-latin-ext.woff2')}) format('woff2');font-weight:700;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}`}</style>
);

/* кадрирование: масштаб s вокруг точки (cx,cy) мира → центр экрана (статично) */
export const Frame: React.FC<{cx?: number; cy?: number; s?: number; children: React.ReactNode}> = ({cx = 960, cy = 540, s = 1, children}) => (
  <g transform={`translate(960 540) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
);

/* подпись в мире: плашка-ярлык со стрелкой-хвостиком */
export const Tag: React.FC<{x: number; y: number; text: string; t: number; at?: number; c?: string; size?: number; hand?: boolean; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, text, t, at = 0.2, c = '#fff6e0', size = 46, hand = false, anchor = 'middle'}) => {
  const tr = useTr();
  const s = pop(t, at);
  if (s <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <text x={0} y={0} textAnchor={anchor} fontFamily={hand ? HAND : FONT} fontWeight={hand ? 700 : 900} fontSize={hand ? size * 1.25 : size} fill={c} stroke={INK} strokeWidth={hand ? 8 : 10} paintOrder="stroke" strokeLinejoin="round" letterSpacing={hand ? 0 : 1}>{tr(text)}</text>
    </g>
  );
};
/* крупная «кинетическая» подпись снизу (ключевые цифры/слова) */
export const Cap: React.FC<{text: string; t: number; at?: number; y?: number; c?: string; size?: number}> = ({text, t, at = 0.1, y = 960, c = '#ffffff', size = 78}) => {
  const tr = useTr();
  const s = pop(t, at, 0.3);
  if (s <= 0) return null;
  return <g transform={`translate(960 ${y}) scale(${s})`}><text textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={c} stroke={INK} strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">{tr(text)}</text></g>;
};
export const EraTag: React.FC<{text: string; t: number}> = ({text, t}) => {
  const tr = useTr();
  return <g opacity={k01(t, 0.2, 0.6)}><rect x={60} y={56} width={tr(text).length * 22 + 60} height={62} rx={10} fill="#1a1210" opacity={0.75} /><text x={90} y={100} fontFamily={FONT} fontWeight={900} fontSize={34} fill="#ffd890" letterSpacing={2}>{tr(text)}</text></g>;
};

/* ===================== ВОДОПОЙ НА ЗАКАТЕ (мир главы 1) ===================== */
export type PoolState = {bisonX?: number; walk?: number; walkFor?: number; sink?: number; pull?: number; bellow?: number; person?: boolean; personX?: number; cat?: 'none' | 'eyes' | 'peek' | 'out'; catX?: number; gape?: number; dark?: number; moon?: boolean; catView?: View; personView?: View; wolfView?: View};
// фон F1b: пруд по центру (вода ~ y 600), дальний берег ~ y 480. Крупные планы (s ≥ 2) — фон F2, пруд вблизи.
export const Waterhole: React.FC<P & {s?: PoolState; frame?: {cx?: number; cy?: number; s?: number}}> = ({t, f, s = {}, frame = {}}) => {
  const {bisonX = -9999, walk = 0, walkFor, sink = 0, pull = 0, bellow = 0, person = false, personX = 330, cat = 'none', catX = 1700, gape = 0, dark = 0, moon = false, catView = 'side', personView = 'side'} = s;
  const close = (frame.s ?? 1) >= 2;
  if (close) {
    const bx = 960 + (bisonX - 1020) * 1.5, by = 860, lvl = by - 40 - sink * 170;
    return (
      <g>
        <BG id="F2" dim={dark * 0.5} />
        <defs><clipPath id="wbcc"><rect x={-200} y={-200} width={2400} height={lvl + 200} /></clipPath></defs>
        {bisonX > -1000 && <g clipPath="url(#wbcc)"><g transform={`translate(${bx} ${by}) scale(1.3)`}><Bison id="wbc" f={f} walk={walk} walkFor={walkFor} pull={pull} bellow={bellow} /></g></g>}
        {bisonX > -1000 && sink > 0 && <ellipse cx={bx - 60} cy={lvl} rx={380} ry={30} fill="#141010" stroke="#3a2e28" strokeWidth={4} />}
        <Grade id="wgrc" g={dark > 0.5 ? 'night' : 'golden'} vig={0.45} f={f} />
      </g>
    );
  }
  const by = 640, lvl = by - 14 - sink * 70;
  return (
    <g>
      <Frame {...clampS(frame)}>
        <BG id="F1b" dim={dark * 0.55} />
        {moon && <circle cx={1540} cy={170} r={54} fill="#f4eed6" opacity={0.85} stroke="#3d2416" strokeWidth={3} />}
        {cat !== 'none' && cat !== 'eyes' && <g transform={`translate(${catX} 492) scale(0.42)`}><Cat id="wcat" f={f} view={catView} pose={{gape, walk: cat === 'out' ? 1 : 0, crouch: cat === 'peek' ? 0.5 : 0}} fur={dark > 0.2 ? '#5a4030' : undefined} /></g>}
        {cat === 'eyes' && [0, 1].map((i) => <ellipse key={i} cx={catX + i * 26} cy={462} rx={9} ry={5 * (Math.sin(f / 40) > 0.95 ? 0.2 : 1)} fill="#ffe680" opacity={k01(t, 0.3, 0.8)} />)}
        {/* бизон: всё, что ниже уровня асфальта, скрыто */}
        <defs><clipPath id="wbc"><rect x={-200} y={-200} width={2400} height={lvl + 200} /></clipPath></defs>
        <g clipPath="url(#wbc)"><g transform={`translate(${bisonX} ${by}) scale(0.62)`}><Bison id="wb" f={f} walk={walk} walkFor={walkFor} pull={pull} bellow={bellow} /></g></g>
        {sink > 0 && <ellipse cx={bisonX - 30} cy={lvl} rx={170} ry={16} fill="#141010" stroke="#3a2e28" strokeWidth={3} />}
        {person && <g transform={`translate(${personX} 1100) scale(1.25)`}><Person id="wpp" f={f} view={personView} /></g>}
        <Soarers f={f} x={1380} y={130} r={110} s={0.5} c="#7a4a3a" />
      </Frame>
      <Grade id="wgr" g={dark > 0.5 ? 'night' : 'golden'} vig={0.45} f={f} />
    </g>
  );
};

/* ===================== ДОЛИНА ЛОС-АНДЖЕЛЕСА 20 000 ЛЕТ НАЗАД (общий план) ===================== */
export const Basin: React.FC<P & {frame?: {cx?: number; cy?: number; s?: number}}> = ({f, frame = {}}) => (
  <g><Frame {...clampS(frame)}><BG id="BASIN" /><Soarers f={f} x={700} y={210} r={170} s={0.7} c="#6a3a2e" /></Frame><Grade id="bsg" g="golden" vig={0.4} f={f} /></g>
);

/* ===================== ВЫСОКАЯ ТРАВА (обратный ракурс) ===================== */
export const TallGrass: React.FC<P & {eyes?: number; peek?: number; person?: boolean}> = ({t, f, eyes = 0, peek = 0, person = false}) => (
  <g>
    <BG id="F3" />
    {peek > 0 && <g transform={`translate(1020 ${790 + (1 - peek) * 320}) scale(1.4)`}><Cat id="gc" f={f} view="front" pose={{crouch: 0.5}} fur="#6a4a30" /></g>}
    <GrassStrip y={520} />
    {eyes > 0 && [0, 1].map((i) => <g key={i} opacity={eyes}><circle cx={900 + i * 120} cy={700} r={70} fill="#ffe27a" opacity={0.18} /><ellipse cx={900 + i * 120} cy={700} rx={36} ry={Math.sin(f / 30 + 1) > 0.97 ? 3 : 20} fill="#ffe680" stroke={INK} strokeWidth={5} /><ellipse cx={900 + i * 120} cy={700} rx={7} ry={Math.sin(f / 30 + 1) > 0.97 ? 2 : 18} fill={INK} /></g>)}
    {person && <g transform="translate(1500 1180) scale(0.9)" style={{filter: 'brightness(0.35)'}}><Person id="gp" f={f} view="back" /></g>}
    <Fireflies f={f} id="gff" n={14} y0={300} y1={900} />
    <Grade id="ggr" g="night" vig={0.6} f={f} />
  </g>
);

/* ===================== ПОРТРЕТ КОШКИ (студийный фон заката) ===================== */
export const CatStage: React.FC<P & {kind?: CatKind; pose?: Parameters<typeof Cat>[0]['pose']; hi?: Parameters<typeof Cat>[0]['hi']; frame?: {cx?: number; cy?: number; s?: number}; x?: number; s?: number; bg?: 'dusk' | 'pampas' | 'dark' | 'wood' | 'andes' | 'den' | 'burn' | 'core'; view?: View; children?: React.ReactNode}> = ({t, f, kind = 'fatalis', pose, hi, frame = {}, x = 960, s = 1.6, bg = 'dusk', view = 'side', children}) => (
  <g>
    {/* фон стоит на месте и чуть размыт (глубина), ракурс меняется только у зверя */}
    <BG id={bg === 'pampas' ? 'F5' : bg === 'dark' ? 'F7' : bg === 'wood' ? 'WOOD' : bg === 'andes' ? 'ANDES' : bg === 'den' ? 'DEN' : bg === 'burn' ? 'BURN' : bg === 'core' ? 'CORE' : 'F1b'} blur={bg === 'dark' ? 0 : 3} />
    <Frame {...frame}>
      <ellipse cx={x + 20 * s} cy={(bg === 'dark' ? 900 : 1000) + 4} rx={260 * s} ry={14 * s} fill="#1a0e08" opacity={0.3} />
      <g transform={`translate(${x} ${bg === 'dark' ? 900 : 1000}) scale(${s})`}><Cat id="cs" kind={kind} f={f} pose={pose} hi={view === 'side' ? hi : null} view={view} /></g>
      {children}
    </Frame>
    <Grade id="cgr" g={bg === 'pampas' || bg === 'andes' || bg === 'den' ? 'warm' : bg === 'dark' || bg === 'burn' ? 'night' : bg === 'wood' || bg === 'core' ? 'fresh' : 'golden'} vig={0.4} f={f} />
  </g>
);

/* ===================== ЛОС-АНДЖЕЛЕС СЕГОДНЯ ===================== */
export const LAToday: React.FC<P & {frame?: {cx?: number; cy?: number; s?: number}; labels?: number}> = ({t, f, frame = {}, labels = 0}) => (
  <g>
    <Frame {...clampS(frame)}>
      {/* фон F4: пруд Ла-Брея в парке (~ 910, 690), бульвар внизу */}
      <BG id="F4" />
      {labels > 0 && <><Tag x={910} y={600} text="LA BREA TAR PITS" t={t} at={0.3} size={52} /></>}
      {labels > 1 && <Tag x={960} y={1010} text="WILSHIRE BLVD" t={t} at={0.6} size={40} c="#ffe27a" />}
    </Frame>
    <Grade id="lgr" g="fresh" vig={0.3} f={f} />
  </g>
);

/* ===================== КАРТА АМЕРИК ===================== */
type LL = [number, number];
const RANGES: Record<string, LL[]> = {
  gracilis: [[-98, 40], [-88, 42], [-79, 41], [-75, 38], [-78, 33], [-81, 26], [-84, 29], [-90, 30], [-97, 29]],
  fatalis: [[-124, 49], [-114, 54], [-106, 51], [-100, 44], [-92, 37], [-84, 34], [-80, 30], [-80, 25], [-88, 21], [-92, 17], [-86, 12], [-80, 6], [-80, 0], [-81, -6], [-80, -9], [-76, -4], [-77, 6], [-84, 13], [-96, 16], [-106, 22], [-112, 29], [-118, 33], [-123, 39]],
  populator: [[-68, -3], [-55, 0], [-40, -3], [-35, -8], [-39, -16], [-43, -23], [-49, -29], [-56, -36], [-62, -40], [-66, -37], [-64, -27], [-62, -17], [-66, -10]],
  ice: [[-168, 66], [-140, 61], [-128, 50], [-114, 48], [-100, 46], [-92, 42], [-86, 39], [-80, 41], [-73, 41], [-66, 44], [-55, 48], [-50, 62], [-70, 80], [-120, 80], [-160, 75]],
  arctodus: [[-164, 66], [-145, 68], [-132, 65], [-120, 56], [-108, 49], [-95, 46], [-84, 43], [-78, 36], [-81, 27], [-88, 29], [-96, 26], [-99, 19], [-104, 21], [-112, 28], [-119, 34], [-124, 42], [-128, 52], [-148, 60]],
};
const RCOL: Record<string, string> = {gracilis: '#6ab0e0', fatalis: '#e8742a', populator: '#c84a6a', ice: '#ffffff', arctodus: '#d96b38'};
export const CITIES: Record<string, LL> = {
  'Los Angeles': [-118.24, 34.05], 'San Diego': [-117.16, 32.72], Dallas: [-96.8, 32.78], Gainesville: [-82.32, 29.65], 'Mexico City': [-99.13, 19.43],
  Alberta: [-113.5, 53.5], California: [-120, 37], Texas: [-99, 31], Florida: [-81.7, 28.3], 'Talara, Peru': [-81.27, -4.58],
  'Buenos Aires': [-58.4, -34.6], Montevideo: [-56.16, -34.9], Brazil: [-47.9, -15.8], Argentina: [-64, -33], Uruguay: [-56, -32.8],
  Anchorage: [-149.9, 61.22], Denver: [-104.99, 39.74], Chicago: [-87.63, 41.88], Wyoming: [-107.29, 43.08], Missouri: [-92.6, 37.9],
};
export type MapView = {lon: number; lat: number; s: number};
export const VIEWS: Record<string, MapView> = {
  americas: {lon: -82, lat: 8, s: 7.4}, na: {lon: -100, lat: 38, s: 15}, us: {lon: -102, lat: 31, s: 22}, sa: {lon: -60, lat: -22, s: 17}, world: {lon: -40, lat: 20, s: 4.2},
};
export const MapScene: React.FC<P & {view: MapView; ranges?: {k: string; at: number}[]; cities?: {n: string; at: number; dx?: number; dy?: number}[]; ice?: boolean; title?: string; dots?: {n: string; at: number}[]; children?: React.ReactNode}> = ({t, f, view, ranges = [], cities = [], ice = true, title, dots = []}) => {
  const cs = Math.cos((view.lat * Math.PI) / 180) * 0 + 0.9;
  const sx = view.s * cs, sy = view.s;
  const X = (lon: number) => 960 + (lon - view.lon) * sx, Y = (lat: number) => 540 - (lat - view.lat) * sy;
  const tf = `translate(${960 - view.lon * sx} ${540 + view.lat * sy}) scale(${sx} ${sy})`;
  const poly = (pts: LL[]) => blob(pts.map(([a, b]) => [X(a), Y(b)] as [number, number]), 'r', 0);
  const land = (americas as {countries: {n: string; d: string}[]}).countries.map((c) => c.d).join(' ');
  return (
    <g>
      {/* перекраска под плоский стиль фонов: приглушённое море, тёплая суша, тёмно-коричневый контур */}
      <rect x={0} y={0} width={1920} height={1080} fill="#6f97a0" />
      {Array.from({length: 22}, (_, i) => <path key={i} d={`M 0 ${i * 52 + 10} Q 480 ${i * 52 + 14 + Math.sin(i) * 6} 960 ${i * 52 + 10} T 1920 ${i * 52 + 10}`} stroke="#7fa4ac" strokeWidth={2} fill="none" />)}
      <defs><clipPath id="landc"><path d={land} transform={tf} /></clipPath></defs>
      <path d={land} transform={tf} fill="#3d2416" stroke="none" style={{transform: 'translate(6px, 8px)'}} opacity={0.25} />
      <path d={land} transform={tf} fill="#e6d2a4" stroke="#3d2416" strokeWidth={3} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      <g clipPath="url(#landc)">
        {ice && <path d={poly(RANGES.ice)} fill="#f4fbff" opacity={0.85} />}
        {ice && <path d={poly(RANGES.ice)} fill="none" stroke="#9ac8e0" strokeWidth={4} strokeDasharray="12 10" />}
        {ranges.map(({k, at}) => { const o = k01(t, at, at + 0.8); return <g key={k} opacity={o}><path d={poly(RANGES[k])} fill={RCOL[k]} opacity={0.55} /><path d={poly(RANGES[k])} fill="none" stroke={mix(RCOL[k], '#000000', 0.4)} strokeWidth={5} strokeDasharray="14 8" /></g>; })}
      </g>
      <path d={land} transform={tf} fill="none" stroke="#3d2416" strokeWidth={4} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      {ice && <Tag x={X(-100)} y={Y(62)} text="ICE SHEET" t={99} at={0} size={30} c="#2a5a7a" />}
      {dots.map(({n, at}) => { const [lo, la] = CITIES[n]; const s = pop(t, at); return s > 0 ? <g key={n} transform={`translate(${X(lo)} ${Y(la)}) scale(${s})`}><circle r={13} fill="#fff1c8" stroke={INK} strokeWidth={5} /><path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke="#8a2a10" strokeWidth={4} /></g> : null; })}
      {cities.map(({n, at, dx = 22, dy = -18}) => { const [lo, la] = CITIES[n]; const s = pop(t, at); if (s <= 0) return null; const x = X(lo), y = Y(la); const ring = k01(t, at, at + 0.9); return <g key={n}><circle cx={x} cy={y} r={14 + ring * 40} fill="none" stroke="#ffe27a" strokeWidth={4} opacity={1 - ring} /><g transform={`translate(${x} ${y}) scale(${s})`}><circle r={12} fill="#ffe27a" stroke={INK} strokeWidth={5} /></g><Tag x={x + dx} y={y + dy} text={n} t={t} at={at} hand size={40} anchor={dx < 0 ? 'end' : 'start'} /></g>; })}
      {title && <Tag x={960} y={120} text={title} t={t} at={0.15} size={56} />}
      <Grade id="mgr" g="dusty" vig={0.4} f={f} grain />
    </g>
  );
};

/* ===================== ПАМПАСЫ (Южная Америка, populator и добыча) ===================== */
export const Pampas: React.FC<P & {cat?: boolean; frame?: {cx?: number; cy?: number; s?: number}; catWalk?: boolean; catView?: View}> = ({t, f, cat = false, frame = {}, catWalk = false, catView = 'side'}) => (
  <g>
    <Frame {...frame}>
      {/* фон F5: равнина, горизонт ~ y 560; звери пасутся на среднем плане */}
      <BG id="F5" />
      <g transform="translate(1480 760) scale(0.5)"><Sloth id="ps" f={f} /></g>
      <g transform="translate(600 790) scale(0.5)"><Glyptodont id="pgl" f={f} /></g>
      <g transform="translate(1120 740) scale(0.36)"><Camel id="pcm" f={f} view="q3f" /></g>
      <g transform="translate(240 720) scale(0.36)"><Horse id="ph" f={f} /></g>
      <g transform="translate(380 705) scale(0.3)"><Horse id="ph2" f={f + 40} view="q3b" /></g>
      {cat && <g transform={`translate(${catWalk ? 620 : 960} 1010) scale(1.3)`}><Cat id="pc" kind="populator" f={f} view={catView} pose={{walk: catWalk ? 1 : 0}} /></g>}
    </Frame>
    <Grade id="pgr" g="warm" vig={0.35} f={f} />
  </g>
);

/* ===================== АСФАЛТ В РАЗРЕЗЕ ===================== */
export const TarSection: React.FC<P & {oil?: number; bones?: number; label?: boolean; animals?: number}> = ({t, f, oil = 1, bones = 0, label = false, animals = 0}) => (
  <g>
    {/* фон F8: пруд и нефтяная жила в разрезе, кости уже нарисованы; поверх — пузырьки нефти и проявление костей */}
    <BG id="F8" />
    {Array.from({length: 7}, (_, i) => { const q = ((f / 60 + i / 7) % 1); return <circle key={i} cx={950 + Math.sin(q * 9) * 16} cy={1080 - q * 560} r={12} fill="#2a201a" opacity={oil * (1 - q * 0.5)} />; })}
    {animals > 0 && <g transform="translate(960 300) scale(0.3)"><Bison id="tbi" f={f} pull={1} bellow={animals > 1 ? 1 : 0} /></g>}
    {label && <><Tag x={1380} y={300} text="NATURAL ASPHALT" t={t} at={0.3} size={48} /><Tag x={1280} y={760} text="crude oil" t={t} at={1.0} hand size={46} anchor="start" /></>}
    <Grade id="tgr" g="dusty" vig={0.35} f={f} />
  </g>
);

/* ===================== СРАВНЕНИЕ РАЗМЕРОВ (сетка в метрах) ===================== */
export const SizeGrid: React.FC<P & {items: {kind: 'lion' | 'fatalis' | 'populator' | 'person' | 'bear'; x: number; at: number; label?: string; sub?: string}[]; ground?: number; mpx?: number}> = ({t, f, items, ground = 900, mpx = 300}) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#203040" />
    {Array.from({length: mpx < 250 ? 8 : 4}, (_, i) => <g key={i}><path d={`M 80 ${ground - i * mpx * 0.5} L 1860 ${ground - i * mpx * 0.5}`} stroke="#3a5468" strokeWidth={i % 2 ? 2 : 4} strokeDasharray={i % 2 ? '10 10' : undefined} /><text x={70} y={ground - i * mpx * 0.5 + 10} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#6a8aa0">{(i * 0.5).toFixed(1)} m</text></g>)}
    <rect x={0} y={ground} width={1920} height={200} fill="#2a2018" />
    {items.map(({kind, x, at, label, sub}, i) => {
      const s = pop(t, at, 0.4);
      if (s <= 0) return null;
      const body = kind === 'person' ? <Person id={`sg${i}`} h={mpx * 1.75} c="#5a7a9a" /> : kind === 'bear' ? <g transform={`scale(${mpx / 250})`}><BearRear id={`sgb${i}`} f={f} roar={0.5} /></g> : <g transform={`scale(${mpx / 250})`}><Cat id={`sg${i}`} kind={kind === 'lion' ? 'lion' : kind} f={f} /></g>;
      return <g key={i}><g transform={`translate(${x} ${ground}) scale(${s})`}>{body}</g>{label && <Tag x={x} y={ground + 80} text={label} t={t} at={at + 0.2} size={42} />}{sub && <Tag x={x} y={ground + 140} text={sub} t={t} at={at + 0.4} size={36} c="#ffd890" />}</g>;
    })}
  </g>
);

/* ===================== ГРАФИКИ / ИКОНКИ ===================== */
// bg: вместо тёмной доски — размытый и притемнённый фон мира (DIG, LAB, F7, WOOD, BASIN, ANDES, F1b …)
export const Board: React.FC<{f: number; children: React.ReactNode; g?: 'dusty' | 'night' | 'cool'; bg?: string}> = ({f, children, g = 'dusty', bg}) => bg ? (
  <g><BG id={bg} blur={7} dim={0.62} />{children}<Grade id="bgr" g={g} vig={0.45} f={f} /></g>
) : (
  <g><rect x={0} y={0} width={1920} height={1080} fill="#2a2420" />{Array.from({length: 30}, (_, i) => <circle key={i} cx={random(`bd${i}`) * 1920} cy={random(`bdy${i}`) * 1080} r={80 + random(`bdr${i}`) * 200} fill="#3a322a" opacity={0.25} />)}{children}<Grade id="bgr" g={g} vig={0.45} f={f} /></g>
);
export const Bars: React.FC<P & {rows: {label: string; v: number; c: string; icon?: React.ReactNode}[]; max: number; title?: string; at?: number}> = ({t, rows, max, title, at = 0.2}) => {
  const tr = useTr();
  return (
    <g>
      {title && <Tag x={960} y={170} text={title} t={t} at={0.1} size={54} />}
      {rows.map((r, i) => { const y = 340 + i * 220, w = (r.v / max) * 1100 * k01(t, at + i * 0.3, at + i * 0.3 + 1.0); return <g key={i}><text x={560} y={y + 70} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#fff6e0" stroke={INK} strokeWidth={8} paintOrder="stroke">{tr(r.label)}</text><rect x={600} y={y} width={Math.max(w, 2)} height={110} rx={14} fill={r.c} stroke={INK} strokeWidth={SW} />{r.icon && <g transform={`translate(${600 + w + 90} ${y + 55})`}>{r.icon}</g>}</g>; })}
    </g>
  );
};
export const Counter: React.FC<{t: number; to: number; at?: number; dur?: number; x?: number; y?: number; size?: number; suffix?: string}> = ({t, to, at = 0.2, dur = 1.6, x = 960, y = 520, size = 180, suffix = ''}) => {
  const tr = useTr();
  const v = Math.round(to * k01(t, at, at + dur, Easing.out(Easing.cubic)));
  return <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill="#fff1c8" stroke={INK} strokeWidth={16} paintOrder="stroke">{v.toLocaleString('en-US')}{tr(suffix)}</text>;
};
/* дуга-транспортир для угла пасти */
export const Arc: React.FC<{x: number; y: number; r: number; a0: number; a1: number; c: string; k: number; label?: string; t: number}> = ({x, y, r, a0, a1, c, k, label, t}) => {
  const a = a0 + (a1 - a0) * k, rad = (d: number) => (d * Math.PI) / 180;
  const p = (d: number) => [x + Math.cos(rad(d)) * r, y + Math.sin(rad(d)) * r];
  const [x0, y0] = p(a0), [x1, y1] = p(a);
  return <g><path d={`M ${x} ${y} L ${x0} ${y0} A ${r} ${r} 0 ${Math.abs(a - a0) > 180 ? 1 : 0} 1 ${x1} ${y1} Z`} fill={c} opacity={0.35} /><path d={`M ${x0} ${y0} A ${r} ${r} 0 ${Math.abs(a - a0) > 180 ? 1 : 0} 1 ${x1} ${y1}`} fill="none" stroke={c} strokeWidth={8} /><path d={`M ${x0} ${y0} L ${x} ${y} L ${x1} ${y1}`} stroke={c} strokeWidth={6} fill="none" />{label && k > 0.9 && <Tag x={p((a0 + a1) / 2)[0] + 60} y={p((a0 + a1) / 2)[1] + 20} text={label} t={t} at={0} size={64} c={c} anchor="start" />}</g>;
};
/* лицо человека анфас, рот открывается */
export const Face: React.FC<{open: number}> = ({open}) => (
  <g>
    <ellipse cx={0} cy={0} rx={170} ry={210} fill="#d9a070" stroke={INK} strokeWidth={SW} />
    <path d="M -170 -40 C -170 -230 170 -230 170 -40 C 120 -140 -120 -140 -170 -40 Z" fill="#3a2a20" stroke={INK} strokeWidth={SW} />
    {[-60, 60].map((x) => <g key={x}><ellipse cx={x} cy={-30} rx={22} ry={16} fill="#fff8ea" stroke={INK} strokeWidth={4} /><circle cx={x} cy={-30} r={8} fill={INK} /></g>)}
    <path d="M 0 -10 L -14 50 L 12 50" stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <ellipse cx={0} cy={110} rx={46} ry={8 + open * 50} fill="#6a1a1a" stroke={INK} strokeWidth={5} />
  </g>
);
/* сцена охоты: силуэты на закате */
export const HuntStage: React.FC<P & {phase: 'wait' | 'pounce' | 'pin' | 'bite' | 'still'; k?: number}> = ({t, f, phase, k = 0}) => {
  const SIL = '#1a0e10';
  const down = phase === 'pin' || phase === 'bite' || phase === 'still';
  const catT = phase === 'wait' ? 'translate(560 900) scale(1.1)' : phase === 'pounce' ? `translate(${560 + k * 520} ${900 - Math.sin(k * Math.PI) * 220}) rotate(${-14 + k * 20}) scale(1.1)` : 'translate(1010 900) rotate(-9) scale(1.1)';
  return (
    <g>
      {/* фон F6: закат, земля-силуэт от y ≈ 886 */}
      <BG id="F6" />
      {/* добыча: стоит, или повалена (лежит, ноги скрыты землёй) */}
      <g transform={down ? 'translate(1330 1030) rotate(6) scale(0.9)' : 'translate(1380 890) scale(0.9)'}><g style={{filter: 'brightness(0)'}}><Bison id="hb" f={f} pull={phase === 'pin' ? 0.4 : 0} bellow={phase === 'pin' ? 0.6 : 0} /></g></g>
      <rect x={-100} y={898} width={2120} height={300} fill={SIL} />
      <g transform={catT}><g style={{filter: 'brightness(0)'}}><Cat id="hc" f={f} pose={{crouch: phase === 'wait' ? 0.7 : 0, gape: phase === 'bite' ? 0.9 * (1 - k * 0.6) : phase === 'pin' ? 0.3 : 0, pitch: phase === 'bite' ? 30 + k * 25 : phase === 'pin' ? 10 : 0}} /></g></g>
      <Grass id="hg" f={f} y={1100} n={40} h={phase === 'wait' ? 260 : 150} c={SIL} />
      <Grade id="hgr" g="warm" vig={0.5} f={f} />
    </g>
  );
};
export {Cat, Bison, DireWolf, Sloth, Glyptodont, Camel, Horse, Person, Skull, Knife, Bone, Sky, Grass, Tree, Fill, INK, SW, mix, Fog, Smoke, Leaves, SunBeams, Bloom, Fireflies, Grade, GroundMist};
