// АВТОГЕНЕРАЦИЯ: ice_age/pl/make_ep1_pl.py — не править руками
// Эпизод 1 (Smilodon, IT) — переделка в стиле эп. 3 (12-07): раскадровка по фразам озвучки timings_pl.json.
// Новые Blender-локации без снежных гор (smilodon_sets.py: водопой Ла-Брея на закате и ночью, пампа с лагуной, редколесье днём / в огне / в пепле),
// звери и люди кодом через камеру хода, настоящая съёмка и фото с Commons (public/iceage/ep1/footage|photos), бумажные карты обеих Америк, инфографика ep1_infog.
import React from 'react';
import {Easing} from 'remotion';
import {SP, EuroMap, Note, MovePlate, MoveCams, MoveLion, Footage, EpCtx} from './ep3_kit';
import {WeightBars, Timeline} from './ep3_infog';
import {SmiloSize, BuildCompare, Saber, SaberCrack, Gape, KillSteps, TarTrap, SiteRatio, Podium, BoneCount, AgesRow, ListN, Hips, Choices1, Menu, HumanVsMeat,
  FireCore, ClimateHumans, CatTree, SpeciesTime, SkullHole, CoreLayers} from './ep1_infog_pl';
import {Smilo, SmiloPose, standLegs, walkGait} from './smilo';
import {SmiloView} from './smilo_views';
import {Human, humanGait, humanStand, HOLD} from './human';
import {HumanView} from './human_views';
import {GlyptoArt, glyptoGait} from './glyptodont';
import {View} from './views';
import {BISON} from './bison';
import {HORSE} from './horse';
import {CAMEL} from './camel';
import {SLOTH} from './sloth_v2';
import {DIRE_WOLF} from './wolf';
import {HAND, FONT, k01, SvgImg} from './scenes';
import timings from './timings_pl.json';
import PHOTOS from './ep1_photos.json';
import CRED from './ep1_credits.json';
import pCrane from './ep1cams/p_crane_move.json';
import pWade from './ep1cams/p_wade_move.json';
import pStuck from './ep1cams/p_stuck_move.json';
import pBehind from './ep1cams/p_behind_move.json';
import pEye from './ep1cams/p_eye_move.json';
import pReveal from './ep1cams/p_reveal_move.json';
import pShore from './ep1cams/p_shore_move.json';
import pChain from './ep1cams/p_chain_move.json';
import pViewer from './ep1cams/p_viewer_move.json';
import pBackoff from './ep1cams/p_backoff_move.json';
import pFeet from './ep1cams/p_feet_move.json';
import pDawn from './ep1cams/p_dawn_move.json';
import pNight from './ep1cams/p_night_move.json';
import aWide from './ep1cams/a_wide_move.json';
import aHerd from './ep1cams/a_herd_move.json';
import aGlypto from './ep1cams/a_glypto_move.json';
import aSloth from './ep1cams/a_sloth_move.json';
import aPopu from './ep1cams/a_popu_move.json';
import aStalk from './ep1cams/a_stalk_move.json';
import aDuel from './ep1cams/a_duel_move.json';
import wAmbush from './ep1cams/w_ambush_move.json';
import wTrail from './ep1cams/w_trail_move.json';
import wRise from './ep1cams/w_rise_move.json';
import wGlade from './ep1cams/w_glade_move.json';
import wFire from './ep1cams/w_fire_move.json';
import wFlee from './ep1cams/w_flee_move.json';
import wAsh from './ep1cams/w_ash_move.json';
import wLast from './ep1cams/w_last_move.json';

type Shot = (p: SP) => React.ReactNode;
export type Entry1 = Shot | [number, Shot][];
const MC = (x: unknown) => x as MoveCams;
const MU = 1.2 / 560;
const TT = timings as {chapter: number; n: number; start: number; end: number}[];
const cont = (a: string, b: string) => {
  const s = (k: string) => TT.find((x) => `${x.chapter}.${x.n}` === k)!.start;
  return Math.round((s(b) - s(a)) * 30);
};
let NID = 0;
const nid = (p: string) => `${p}${NID++}`;
type Fn = (t: number) => number;

/* ---------- актёры (масштаб к ригу: 1 ед. = MU·scale м) ---------- */
const SMS = 0.75, POPS = 0.9;                                          // fatalis холка ~1 м, populator ~1,2 м
type SmO = {u0?: number; path?: string; flip?: boolean; rev?: boolean; walk?: boolean; run?: boolean; limp?: boolean; crouch?: number; jaw?: Fn; head?: Fn; blinkAt?: number[];
  scale?: number; off?: [number, number]; sink?: Fn};
const smGait = (o: SmO) => (o.run ? [0.75, 440] : o.limp ? [1.9, 260] : [1.4, 300]) as [number, number];
// смилодон сбоку: шаг с неподвижными стопами, тело уходит по пути на bx
const SMILO = (o: SmO = {}): MoveLion => {
  const [T, S] = smGait(o), mv = o.walk !== false || !!o.run, sc = o.scale ?? SMS, id = nid('s1s');
  return {kind: 'node', u0: o.u0, path: o.path, flip: o.flip, rev: o.rev, off: o.off, scale: sc, sink: o.sink, shadow: 420,
    dx: (t) => (mv ? (walkGait(t + 4, T, S).bx - walkGait(4, T, S).bx) * MU * sc : 0),
    node: (t) => {
      const g = mv ? walkGait(t + 4, T, S) : {dy: 0, legs: standLegs()}, cr = o.crouch ?? 0;
      const p: SmiloPose = {dy: g.dy + cr * 90 + (o.limp ? Math.abs(Math.sin(t * 3.3)) * 16 : 0), head: (o.head ? o.head(t) : 0) + (mv ? Math.sin(t * 9) * 1.5 : 0) + cr * 6,
        jaw: o.jaw ? o.jaw(t) : 0, blink: (o.blinkAt ?? [2.7]).some((b) => t >= b && t < b + 0.13), tail: mv ? Math.sin(t * 4.5) * 4 : Math.sin(t * 1.3) * 3, pitch: cr * 4, legs: g.legs};
      return <Smilo p={p} id={id} />;
    }};
};
const POP = (o: SmO = {}) => SMILO({scale: POPS, ...o});
// смилодон анфас / со спины / 3/4: идёт по пути (walk) или стоит
const SMV = (view: View, o: SmO = {}): MoveLion => {
  const [T, S] = smGait(o), mv = o.walk === true || !!o.run, sc = o.scale ?? SMS, id = nid('s1v');
  return {kind: 'node', u0: o.u0, path: o.path, rev: o.rev, off: o.off, scale: sc, sink: o.sink, shadow: 200,
    dx: (t) => (mv ? (walkGait(t + 4, T, S).bx - walkGait(4, T, S).bx) * MU * sc : 0),
    node: (t) => {
      const g = mv ? walkGait(t + 4, T, S) : {dy: 0, legs: standLegs()}, cr = o.crouch ?? 0;
      return <SmiloView view={view} id={id} p={{blink: (o.blinkAt ?? [2.2]).some((b) => t >= b && t < b + 0.13), jaw: o.jaw ? o.jaw(t) : 0, head: o.head ? o.head(t) : 0, legs: g.legs, dy: g.dy + cr * 90, tail: Math.sin(t * 1.3) * 3}} />;
    }};
};
// человек («ты»): сбоку идёт / бежит / стоит с поднятыми руками; views — спина или лицо
type HuO = {u0?: number; path?: string; flip?: boolean; rev?: boolean; walk?: boolean; run?: boolean; arms?: Fn; off?: [number, number]; sink?: Fn; view?: View};
const HS = 0.001 / MU;                                                 // человек: 1 ед. = 1 мм
const HUMAN = (o: HuO = {}): MoveLion => {
  const id = nid('h1'), mv = o.walk === true || !!o.run, sp = o.run ? 2.1 : 1;
  if (o.view && o.view !== 'side') {
    return {kind: 'node', u0: o.u0, path: o.path, rev: o.rev, off: o.off, scale: HS, sink: o.sink, shadow: 260,
      dx: (t) => (mv ? t * 1.1 : 0), node: (t) => <HumanView view={o.view as View} id={id} p={{blink: t % 3.3 > 3.18, head: Math.sin(t * 0.7) * 2}} />};
  }
  return {kind: 'node', u0: o.u0, path: o.path, flip: o.flip, rev: o.rev, off: o.off, scale: HS, sink: o.sink, shadow: 260,
    dx: (t) => (mv ? (humanGait(t + 2, sp).bx - humanGait(2, sp).bx) * 0.001 : 0),
    node: (t) => {
      const blink = t % 3.3 > 3.18;
      if (mv) {
        const g = humanGait(t + 2, sp), cyc = (t / g.T) * Math.PI * 2;
        return <Human id={id} p={{dy: g.dy, lean: g.lean + (o.run ? 6 : 0), head: Math.sin(cyc * 2) * 1.2, blink, n: g.n, f: g.f, armN: {swing: -12 - g.swing * (o.run ? 2 : 1), bend: 20}, armF: {swing: 12 + g.swing * (o.run ? 2 : 1), bend: 8 + Math.max(0, g.swing) * 0.8}}} />;
      }
      const s = humanStand(), a = o.arms ? o.arms(t) : 0;
      return <Human id={id} p={{dy: 0, lean: 0, head: Math.sin(t * 0.7) * 2, blink, n: s.n, f: s.f, armN: a > 0 ? {swing: 165 * a, bend: 10} : {hold: HOLD}, armF: {swing: 12 + 150 * a, bend: 8}}} />;
    }};
};
// травоядные (Quad): бизон 1,6 м, лошадь, верблюд, ленивец, волк
const BIS = (o: Partial<MoveLion> = {}): MoveLion => ({sp: BISON, speed: 1.0, scale: 1.44, ...o});
const HOR = (o: Partial<MoveLion> = {}): MoveLion => ({sp: HORSE, speed: 1.2, scale: 1.16, ...o});
const CAM = (o: Partial<MoveLion> = {}): MoveLion => ({sp: CAMEL, speed: 1.0, scale: 1.6, ...o});
const SLO = (o: Partial<MoveLion> = {}): MoveLion => ({sp: SLOTH, speed: 0.6, scale: 1.6, walk: false, ...o});
const WOLF = (o: Partial<MoveLion> = {}): MoveLion => ({sp: DIRE_WOLF, speed: 1.3, scale: 0.72, ...o});
// бизон в асфальте: стоит в точке пути, увяз на sink м, дёргает ногами, мычит
const STUCK = (sink: number, o: Partial<MoveLion> = {}): MoveLion => BIS({hold: true, u0: 0, sink: (t) => sink + 0.02 * Math.sin(t * 2.1),
  head: (t) => Math.sin(t * 4.2) * 7, pitch: (t) => Math.sin(t * 3.1) * 3, ...o});
const BELLOW = (sink: number, o: Partial<MoveLion> = {}): MoveLion => STUCK(sink, {head: (t) => -12 * k01(t, 0.1, 0.5) + Math.sin(t * 4) * 3, jaw: (t) => 0.7 * k01(t, 0.1, 0.4) * (0.75 + 0.25 * Math.sin(t * 5)), ...o});
// глиптодонт кодом (GlyptoArt) — тот же рисунок, что в эп. 3 кадрах; 1 ед. ≈ 2,36 мм
const GLYPTO = (o: {u0?: number; path?: string; flip?: boolean; walk?: boolean} = {}): MoveLion => {
  const sc = 0.0023592 / MU;
  return {kind: 'node', u0: o.u0, path: o.path, flip: o.flip, scale: sc, shadow: 520,
    dx: (t) => (o.walk === false ? 0 : (glyptoGait(t + 4, true).bx - glyptoGait(4, true).bx) * 0.5307 * MU * sc),
    node: (t) => { const g = glyptoGait(o.walk === false ? 0 : t + 4, o.walk !== false); return <g transform={`translate(${-g.bx * 0.5307} 0)`}><g transform={`translate(${g.bx * 0.5307} 0)`}><GlyptoArt p={{...g.p, blink: t % 4 > 3.86}} /></g></g>; }};
};

/* ---------- монтажные блоки ---------- */
const tagMv = (f: Shot, src?: Shot): Shot => { if (!src || (src as {mv?: number}).mv) (f as {mv?: number}).mv = 1; return f; };
export const isMove = (f: unknown) => !!(f as {mv?: number} | null)?.mv;
const mv = (id: string, cams: unknown, actors: MoveLion[] = [], extra: {from?: number; grade?: string; nofg?: boolean; dim?: number} = {}) =>
  tagMv((p: SP) => <MovePlate {...p} id={id} cams={MC(cams)} lions={actors} {...(NOFG.has(id) ? {nofg: true} : {})} {...extra} />);
// в этих пролётах камера на уровне высокой травы: передний план закрыл бы зверя целиком
const NOFG = new Set(['p_reveal', 'p_chain', 'w_glade']);
const F = (src: string, at: number, extra: Partial<React.ComponentProps<typeof Footage>> = {}) => (p: SP) => <Footage {...p} src={src} at={at} {...extra} />;
const withNote = (shot: Shot, text: string, x = 1420, y = 170, at = 0.6) => tagMv((p: SP) => <g>{shot(p)}<Note x={x} y={y} text={text} t={p.t} at={at} /></g>, shot);
// фото предмета: на тёмной музейной стене, целиком (без обрезки), тонкая бумажная рамка, медленный наезд, подпись автора
type PhK = keyof typeof PHOTOS;
const Museum: React.FC<SP & {slug: PhK; push?: number}> = ({t, d, slug, push = 1.05}) => {
  const ep = React.useContext(EpCtx);
  const [w0, h0] = PHOTOS[slug] as number[];
  const k = Math.min(1640 / w0, 900 / h0), w = w0 * k, h = h0 * k, x = 960 - w / 2, y = 540 - h / 2;
  const z = 1 + (push - 1) * k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin));
  const c = (CRED as Record<string, {author?: string; license?: string}>)[slug];
  const who = (c?.author ?? '').replace(/\s+/g, ' ').slice(0, 48);
  return (
    <g>
      <rect width={1920} height={1080} fill="#2a231e" />
      <radialGradient id="mus-l" cx="50%" cy="42%" r="70%"><stop offset="0%" stopColor="#4a3d32" /><stop offset="100%" stopColor="#1b1612" /></radialGradient>
      <rect width={1920} height={1080} fill="url(#mus-l)" />
      <g transform={`translate(960 540) scale(${z.toFixed(4)}) translate(-960 -540)`}>
        <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} fill="#000" opacity={0.35} transform="translate(12 16)" />
        <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} fill="#efe6d2" />
        <SvgImg key={slug} src={`iceage/${ep}/photos/${slug}.jpg`} x={x} y={y} w={w} h={h} fit="meet" />
      </g>
      <text x={1880} y={1056} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={19} fill="#fff" opacity={0.5}>{`${who} · ${c?.license ?? ''} · Wikimedia Commons`}</text>
    </g>
  );
};
const PH = (slug: PhK, note?: string, nx = 1500, ny = 160) => (p: SP) => <g><Museum {...p} slug={slug} />{note && <Note x={nx} y={ny} text={note} t={p.t} at={0.5} size={54} />}</g>;

/* ---------- карты обеих Америк ---------- */
const poly = (pts: [number, number][]) => 'M' + pts.map(([lo, la]) => `${lo},${-la}`).join(' L') + ' Z';
const R_FAT = poly([[-122, 53], [-110, 54], [-100, 47], [-90, 42], [-82, 36], [-80, 30], [-81, 25], [-86, 29], [-94, 28], [-97, 22], [-94, 17], [-88, 14], [-83, 9], [-79, 4], [-80, -1], [-81, -6], [-79, -8],
  [-76, -4], [-77, 3], [-82, 8], [-88, 12], [-96, 15], [-104, 19], [-110, 24], [-116, 30], [-120, 35], [-124, 41], [-125, 48]]);
const R_POP = poly([[-63, -2], [-48, -2], [-36, -6], [-38, -15], [-43, -23], [-49, -28], [-54, -33], [-57, -37], [-62, -39], [-66, -35], [-65, -27], [-63, -19], [-66, -12], [-68, -6]]);
const R_GRA = poly([[-97, 39], [-88, 41], [-79, 41], [-75, 38], [-79, 33], [-80, 26], [-83, 28], [-89, 30], [-96, 30]]);
const R_ALL = `${R_FAT} ${R_POP}`;
const AM = {lon: -76, lat: 6, s: 6.4};
const NAV = {lon: -100, lat: 38, s: 15};
const USV = {lon: -100, lat: 33, s: 24};
const SAV = {lon: -60, lat: -22, s: 15};
const PLATA = {lon: -57, lat: -33, s: 46};
const FOSS = ([[-113.5, 53.5], [-118.3, 34.06], [-97.5, 31], [-82.3, 29.6], [-99.1, 19.4], [-81.3, -4.6]] as [number, number][]).map(([lon, lat], i) => ({n: '', lon, lat, at: 0.6 + i * 1.15, kind: 'fossil' as const}));
const FOSS_LBL = [{text: 'Alberta', lon: -113, lat: 56.5, at: 0.9}, {text: 'Kalifornia', lon: -125, lat: 36.5, at: 2.0, rot: -60}, {text: 'Teksas', lon: -99, lat: 33.5, at: 3.1},
  {text: 'Floryda', lon: -81.5, lat: 27, at: 4.3}, {text: 'Talara · Peru', lon: -84, lat: -7.5, at: 6.6}];
const CITY = ['Los Angeles', 'San Diego', 'Dallas', 'Gainesville', 'Miasto Meksyk'];
const cityMap = (k: number) => (p: SP) => <EuroMap {...p} na am from={USV} to={{...USV, s: 25}} rangePath={R_FAT} range={-3} ice={false}
  pins={CITY.slice(0, k + 1).map((n, i) => ({n, at: i === k ? 0.12 : -1, dy: n === 'San Diego' ? 44 : undefined}))} />;
const W = (rows: {label: string; kg: number; text: string; hi?: boolean}[], max: number, title?: string) => (p: SP) => <WeightBars {...p} rows={rows} max={max} title={title} />;
const TIPS = ['stój prosto', 'podnieś ręce', 'nie odwracaj się plecami', 'nie uciekaj', 'rób hałas'];

/* ---------- пути и точки (см. smilodon_sets.MOVES) ---------- */
const sinkIn = (a: number, b: number, t0 = 0, t1 = 1.4): Fn => (t) => a + (b - a) * k01(t, t0, t1);

export const EP1_NEW_SHOTS: Record<string, Entry1> = {
  // ---------- Глава 1: вечер у водопоя ----------
  '1.1': mv('p_crane', pCrane, [], {nofg: true}),
  '1.2': withNote(mv('p_crane', pCrane, [], {from: cont('1.1', '1.2'), nofg: true}), '20 000 lat temu', 1450, 170, 0.4),
  '1.3': mv('p_viewer', pViewer, [HUMAN({view: 'back', u0: 0})]),
  '1.4': [[0, mv('p_shore', pShore, [], {nofg: true})], [0.5, mv('p_feet', pFeet, [], {nofg: true})]],
  '1.5': mv('p_wade', pWade, [BIS({u0: 0.05})]),
  '1.6': mv('p_wade', pWade, [BIS({u0: 0.86, hold: true, head: (t) => 4 * k01(t, 0, 0.6)})], {from: cont('1.5', '1.6')}),
  '1.7': mv('p_stuck', pStuck, [STUCK(0.12)]),
  '1.8': mv('p_stuck', pStuck, [STUCK(0.16, {head: (t) => Math.sin(t * 6) * 9})], {from: cont('1.7', '1.8')}),
  '1.9': mv('p_wade', pWade, [STUCK(0.3, {u0: 1, path: undefined, sink: sinkIn(0.18, 0.34)})], {from: 120}),
  '1.10': mv('p_stuck', pStuck, [BELLOW(0.34)], {from: 80}),
  '1.11': mv('p_behind', pBehind, [], {nofg: true}),
  '1.12': mv('p_behind', pBehind, [], {from: cont('1.11', '1.12'), nofg: true, dim: 0.1}),
  '1.13': mv('p_eye', pEye, [SMV('front', {u0: 0.55, crouch: 0.6, blinkAt: [9]})]),
  '1.14': withNote(mv('p_reveal', pReveal, [SMILO({u0: 0.05})], {nofg: true}), 'cięższy od lwa', 1380, 170, 0.3),
  '1.15': withNote(mv('p_reveal', pReveal, [SMILO({u0: 0.05})], {from: cont('1.14', '1.15'), nofg: true}), 'łapy grube jak uda', 1380, 170, 0.4),
  '1.16': [[0, mv('p_eye', pEye, [SMV('front', {u0: 0.62, crouch: 0.3, jaw: (t) => 1.1 * k01(t, 0.6, 1.4), blinkAt: [9]})], {from: 60})], [0.48, (p) => <Saber {...p} />]],
  '1.17': withNote(mv('p_chain', pChain, [STUCK(0.34), SMILO({path: 'smilo', u0: 0.15, flip: true})]), 'Smilodon fatalis', 1420, 170, 0.5),
  '1.18': mv('p_dawn', pDawn, [], {nofg: true}),
  '1.19': [[0, F('/iceage/footage/05_wilshire', 1, {grade: 'none'})], [0.5, PH('ph_labrea_lake')]],
  '1.20': PH('ph_labrea_2026', 'La Brea Tar Pits', 1460, 150),
  '1.21': mv('p_reveal', pReveal, [SMILO({u0: 0.3, walk: false, head: (t) => -6 + 3 * Math.sin(t)})], {from: 100, nofg: true}),
  '1.22': [[0, (p) => <SmiloSize {...p} stage={0} />], [0.36, (p) => <KillSteps {...p} n={3} />], [0.68, mv('w_ash', wAsh, [], {nofg: true})]],
  '1.23': mv('p_night', pNight, [STUCK(0.4)]),
  '1.24': mv('p_night', pNight, [STUCK(0.4)], {from: cont('1.23', '1.24')}),
  '1.25': (p) => <EuroMap {...p} na am from={{...AM, s: 5.6}} to={AM} ice={false} />,

  // ---------- Глава 2: где его встретить ----------
  '2.1': (p) => <EuroMap {...p} na am from={AM} rangePath={R_ALL} range={0.3} ice={false} />,
  '2.2': (p) => <SpeciesTime {...p} n={3} />,
  '2.3': [[0, (p) => <SpeciesTime {...p} n={1} />], [0.45, (p) => <EuroMap {...p} na am from={NAV} to={{lon: -86, lat: 36, s: 24}} rangePath={R_GRA} range={0.6} ice={false}
    labels={[{text: 'Smilodon gracilis', lon: -86, lat: 43, at: 1.4, size: 44}]} />]],
  '2.4': (p) => <SpeciesTime {...p} n={3} />,
  '2.5': PH('ph_skel_fatalis', 'Smilodon fatalis', 1500, 150),
  '2.6': (p) => <EuroMap {...p} na am from={{lon: -96, lat: 26, s: 7.5}} to={{lon: -94, lat: 22, s: 7.8}} rangePath={R_FAT} range={0.2} ice={false} places={FOSS} labels={FOSS_LBL} />,
  '2.7': (p) => <EuroMap {...p} na am from={{lon: -96, lat: 26, s: 7.8}} to={USV} rangePath={R_FAT} range={-3} ice={false} />,
  '2.8': cityMap(0), '2.9': cityMap(1), '2.10': cityMap(2), '2.11': cityMap(3), '2.12': cityMap(4),
  '2.13': F('/iceage/footage/04_la_skyline', 3, {grade: 'none'}),
  '2.14': (p) => <EuroMap {...p} na am from={AM} to={SAV} rangePath={R_POP} range={1.4} ice={false} labels={[{text: 'Andy', lon: -71, lat: -24, at: 1.0, rot: 80, size: 50}]} />,
  '2.15': (p) => <EuroMap {...p} na am from={SAV} to={PLATA} rangePath={R_POP} range={-3} ice={false} pins={[{n: 'Buenos Aires', at: 3.4, dy: 46}, {n: 'Montevideo', at: 4.4}]}
    labels={[{text: 'Brazylia', lon: -52, lat: -24, at: 0.6}, {text: 'Argentyna', lon: -62, lat: -30, at: 1.4}, {text: 'Urugwaj', lon: -56, lat: -32.4, at: 2.2, size: 38}]} />,
  '2.16': [[0, mv('a_wide', aWide, [HOR({path: 'h1', u0: 0.1}), HOR({path: 'h2', u0: 0.2}), GLYPTO({path: 'g1', u0: 0.2})])], [0.27, mv('a_sloth', aSloth, [SLO({u0: 0})])],
    [0.54, mv('a_herd', aHerd, [CAM({path: 'c1', u0: 0.15}), HOR({path: 'h2', u0: 0.05}), HOR({u0: 0.12})])], [0.8, mv('a_glypto', aGlypto, [GLYPTO({u0: 0.12})])]],
  '2.17': [[0, mv('a_popu', aPopu, [POP({u0: 0.05})])],
    [0.5, W([{label: 'lew', kg: 190, text: '190 kg'}, {label: 'S. fatalis', kg: 280, text: '160–280 kg'}, {label: 'S. populator', kg: 400, text: 'do 400+ kg', hi: true}], 420, 'największy ze wszystkich')]],

  // ---------- Глава 3: ловушка ----------
  '3.1': mv('a_stalk', aStalk, [POP({walk: false, crouch: 0.5, head: () => 4}), HOR({path: 'h1', u0: 0.2}), HOR({path: 'h2', u0: 0.3})]),
  '3.2': mv('a_popu', aPopu, [POP({u0: 0.05})], {from: 100}),
  '3.3': [[0, mv('p_crane', pCrane, [], {from: 60, nofg: true})], [0.5, PH('ph_labrea_1')]],
  '3.4': PH('ph_labrea_2', 'to nie smoła', 1460, 150),
  '3.5': (p) => <TarTrap {...p} stage={0} />,
  '3.6': F('/iceage/ep2/footage/tar_pits_voa', 52),
  '3.7': (p) => <TarTrap {...p} stage={1} />,
  '3.8': mv('p_wade', pWade, [HOR({u0: 0.3, sink: (t) => 0.3 * k01(t, 1.6, 2.6)})]),
  '3.9': [[0, mv('p_stuck', pStuck, [HOR({hold: true, u0: 0, sink: (t) => 0.32 + 0.02 * Math.sin(t * 3), head: (t) => Math.sin(t * 5) * 8})])],
    [0.34, mv('p_wade', pWade, [CAM({hold: true, u0: 1, sink: () => 0.45, head: (t) => Math.sin(t * 4) * 6})], {from: 100})], [0.68, mv('p_chain', pChain, [STUCK(0.3)])]],
  '3.10': mv('p_stuck', pStuck, [BELLOW(0.36)], {from: 40}),
  '3.11': [[0, mv('p_eye', pEye, [SMV('front', {u0: 0.1, walk: true, crouch: 0.3})])], [0.5, mv('p_chain', pChain, [STUCK(0.36), WOLF({path: 'wolf', u0: 0.1}), WOLF({path: 'wolf2', u0: 0.0})])]],
  '3.12': mv('p_chain', pChain, [STUCK(0.36), SMILO({path: 'smilo', u0: 0.35, flip: true})], {from: 50}),
  '3.13': mv('p_wade', pWade, [STUCK(0.36, {u0: 1}), WOLF({u0: 0.82, hold: true, sink: sinkIn(0.05, 0.3, 0.2, 1.6), head: (t) => Math.sin(t * 6) * 8, flip: false})], {from: 60}),
  '3.14': mv('p_chain', pChain, [STUCK(0.36), WOLF({path: 'wolf2', u0: 0.35})], {from: 90}),
  '3.15': (p) => <TarTrap {...p} stage={2} />,
  '3.16': F('/iceage/footage/01_labrea_trove', 12),
  '3.17': (p) => <SiteRatio {...p} />,
  '3.18': (p) => <SiteRatio {...p} flip />,
  '3.19': F('/iceage/footage/18_museum_skeleton', 1),
  '3.20': (p) => <Podium {...p} n={1} />,
  '3.21': (p) => <Podium {...p} n={2} />,
  '3.22': (p) => <BoneCount {...p} stage={0} />,
  '3.23': (p) => <BoneCount {...p} stage={1} />,
  '3.24': PH('ph_skull_labrea'),
  '3.25': (p) => <AgesRow {...p} />,
  '3.26': mv('w_glade', wGlade, [SMILO({path: 'limp', u0: 0.1, limp: true, flip: true})]),

  // ---------- Глава 4: размеры и постройка ----------
  '4.1': PH('ph_skel_ucmp'),
  '4.2': [[0, (p) => <SmiloSize {...p} stage={0} />], [0.55, W([{label: 'lew', kg: 190, text: '~190 kg'}, {label: 'Smilodon fatalis', kg: 280, text: '160–280 kg', hi: true}], 320)]],
  '4.3': PH('ph_skel_white'),
  '4.4': (p) => <BuildCompare {...p} />,
  '4.5': withNote(mv('w_trail', wTrail, [SMILO({u0: 0.05})]), 'niedźwiedź z głową kota', 1300, 170, 0.6),
  '4.6': (p) => <SmiloSize {...p} stage={1} />,
  '4.7': mv('a_popu', aPopu, [POP({u0: 0.2})], {from: 30}),
  '4.8': W([{label: 'lew', kg: 190, text: '~190 kg'}, {label: 'S. populator', kg: 400, text: '220 – 400+ kg', hi: true}], 440),
  '4.9': [[0, (p) => <SmiloSize {...p} stage={3} />], [0.55, (p) => <SmiloSize {...p} stage={2} />]],
  '4.10': (p) => <SmiloSize {...p} stage={2} />,
  '4.11': mv('a_duel', aDuel, [POP({walk: false, head: () => -3}), HUMAN({path: 'b', u0: 0, flip: true})]),
  '4.12': W([{label: 'ty', kg: 80, text: '~80 kg'}, {label: 'S. populator', kg: 400, text: '~400 kg', hi: true}], 440),
  '4.13': withNote(mv('a_popu', aPopu, [POP({u0: 0.4})], {from: 60}), 'ciężar na barkach i przednich łapach', 1260, 170, 0.5),
  '4.14': mv('w_rise', wRise, [], {nofg: true}),
  '4.15': mv('w_trail', wTrail, [SMILO({u0: 0.3})], {from: 40}),
  '4.16': mv('w_ambush', wAmbush, [SMILO({walk: false, crouch: 0.7, head: () => 8})]),
  '4.17': [[0, mv('a_stalk', aStalk, [SMILO({walk: false, crouch: 0.9, head: () => 10})], {from: 30, grade: 'dusk'})],
    [0.36, mv('w_ambush', wAmbush, [SMILO({walk: false, crouch: 0.7, head: () => 8}), HOR({path: 'prey', u0: 0.25})], {from: 60})],
    [0.7, mv('w_ambush', wAmbush, [SMILO({run: true, u0: 0}), HOR({path: 'prey', u0: 0.5, speed: 2.2})], {from: 110})]],

  // ---------- Глава 5: сабли и слабый укус ----------
  '5.1': PH('ph_skull_amnh'),
  '5.2': (p) => <Saber {...p} />,
  '5.3': PH('ph_pop_skull', 'Smilodon populator', 1500, 150),
  '5.4': (p) => <Saber {...p} serr />,
  '5.5': PH('ph_gape'),
  '5.6': (p) => <Gape {...p} who="smilo" />,
  '5.7': mv('p_backoff', pBackoff, [HUMAN({view: 'front', u0: 0})]),
  '5.8': mv('p_backoff', pBackoff, [HUMAN({view: 'front', u0: 0})], {from: cont('5.7', '5.8')}),
  '5.9': (p) => <Gape {...p} who="you" />,
  '5.10': [[0, (p) => <Gape {...p} who="both" />], [0.62, PH('ph_canines')]],
  '5.11': mv('w_glade', wGlade, [SMILO({walk: false, head: () => -10, jaw: (t) => 1.05 * k01(t, 0.8, 1.6)})]),
  '5.12': mv('w_glade', wGlade, [SMILO({walk: false, head: () => -10, jaw: () => 1.05})], {from: cont('5.11', '5.12')}),
  '5.13': mv('w_glade', wGlade, [SMILO({walk: false, head: (t) => -10 + 10 * k01(t, 0, 0.8), jaw: (t) => 1.05 * (1 - k01(t, 0, 0.6))})], {from: cont('5.11', '5.13')}),
  '5.14': [[0, PH('ph_skull_amnh', 'McHenry, 2007', 1500, 150)], [0.55, withNote(F('/iceage/footage/06_lion_pride', 4), 'lew', 1500, 170, 0.3)]],
  '5.15': W([{label: 'lew', kg: 100, text: '100 %'}, {label: 'Smilodon', kg: 33, text: '~ 1/3', hi: true}], 110, 'siła ugryzienia'),
  '5.16': mv('w_trail', wTrail, [SMILO({u0: 0.1, blinkAt: [1.8]})], {from: 20}),
  '5.17': mv('w_trail', wTrail, [SMILO({u0: 0.1, blinkAt: [9]})], {from: cont('5.16', '5.17') + 20}),
  '5.18': (p) => <Saber {...p} />,
  '5.19': PH('ph_canines'),
  '5.20': (p) => <SaberCrack {...p} />,
  '5.21': F('/iceage/footage/01_labrea_trove', 64),
  '5.22': mv('a_stalk', aStalk, [SMILO({walk: false, crouch: 0.6, head: () => 6})], {from: 60}),
  '5.23': mv('w_ambush', wAmbush, [SMILO({walk: false, crouch: 0.7, head: () => 8})], {from: 120}),
  '5.24': (p) => <KillSteps {...p} n={1} />,
  '5.25': (p) => <KillSteps {...p} n={2} />,
  '5.26': (p) => <KillSteps {...p} n={3} />,
  '5.27': PH('ph_skel_fatalis', 'mięśnie szyi', 1500, 150),
  '5.28': mv('w_rise', wRise, [], {from: 100, nofg: true, dim: 0.2}),
  '5.29': (p) => <Saber {...p} />,
  '5.30': (p) => <KillSteps {...p} n={3} />,
  '5.31': (p) => <SmiloSize {...p} stage={1} />,
  '5.32': mv('p_eye', pEye, [SMV('front', {u0: 0.25, walk: true, crouch: 0.2, blinkAt: [9]})], {grade: 'dusk'}),
  '5.33': [[0, mv('p_eye', pEye, [SMV('front', {u0: 0.55, crouch: 0.2, blinkAt: [9]})], {from: 120, grade: 'dusk'})],
    [0.5, W([{label: 'ty', kg: 80, text: '~80 kg'}, {label: 'Smilodon', kg: 200, text: '200 kg', hi: true}], 230)]],

  // ---------- Глава 6: одиночка или стая ----------
  '6.1': mv('w_glade', wGlade, [SMILO({path: 's2', walk: false, head: () => 8, flip: true}), SMILO({walk: false, head: () => -4})], {from: 30}),
  '6.2': [[0, F('/iceage/footage/08_tiger_walking', 6, {grade: 'none'})], [0.5, F('/iceage/footage/06_lion_pride', 20, {grade: 'none'})]],
  '6.3': mv('w_glade', wGlade, [SMILO({path: 'limp', u0: 0.1, limp: true, flip: true})], {from: 60}),
  '6.4': F('/iceage/footage/01_labrea_trove', 90),
  '6.5': (p) => <ListN {...p} title="kości z La Brea" items={['złamane i zrośnięte kości', 'stawy z artrozą', 'uszkodzone kręgosłupy']} n={1} />,
  '6.6': (p) => <ListN {...p} title="kości z La Brea" items={['złamane i zrośnięte kości', 'stawy z artrozą', 'uszkodzone kręgosłupy']} n={2} />,
  '6.7': (p) => <ListN {...p} title="kości z La Brea" items={['złamane i zrośnięte kości', 'stawy z artrozą', 'uszkodzone kręgosłupy']} n={3} />,
  '6.8': [[0, F('/iceage/ep2/footage/labrea_sci', 30.1)], [0.5, (p) => <Hips {...p} />]],
  '6.9': (p) => <Hips {...p} bad />,
  '6.10': mv('w_glade', wGlade, [SMILO({path: 'limp', u0: 0.3, limp: true, flip: true})], {from: 90}),
  '6.11': mv('w_trail', wTrail, [SMILO({u0: 0.2, limp: true})], {from: 60}),
  '6.12': PH('ph_skel_ucmp'),
  '6.13': PH('ph_skel_ucmp'),
  '6.14': mv('w_glade', wGlade, [SMILO({path: 's2', walk: false, head: () => 14, flip: true}), SMILO({walk: false, head: () => 12}), SMILO({path: 'limp', u0: 0.45, limp: true, flip: true})]),
  '6.15': F('/iceage/footage/08_tiger_walking', 30, {grade: 'none'}),
  '6.16': F('/iceage/footage/07_lions_feeding', 5, {grade: 'none'}),
  '6.17': mv('p_dawn', pDawn, [], {from: 60, nofg: true}),
  '6.18': mv('p_chain', pChain, [STUCK(0.4), WOLF({path: 'wolf', u0: 0.4}), SMILO({path: 'smilo', u0: 0.5, flip: true, limp: true})], {from: 20}),
  '6.19': [[0, mv('p_night', pNight, [STUCK(0.42)], {from: 40})], [0.5, mv('p_chain', pChain, [STUCK(0.42), SMILO({path: 'smilo', u0: 0.55, flip: true, limp: true})], {from: 60})]],
  '6.20': mv('a_duel', aDuel, [POP({walk: false, head: () => 6}), POP({path: 'b', walk: false, flip: true, head: () => 6})]),
  '6.21': [[0, (p) => <EuroMap {...p} na am from={SAV} to={{...PLATA, s: 30}} ice={false} labels={[{text: 'Argentyna', lon: -64, lat: -33, at: 0.6, size: 56}]} />], [0.5, PH('ph_pop_skull', '2019, Argentyna', 1500, 150)]],
  '6.22': (p) => <SkullHole {...p} stage={0} />,
  '6.23': (p) => <SkullHole {...p} stage={1} />,
  '6.24': (p) => <SkullHole {...p} stage={2} />,
  '6.25': mv('a_herd', aHerd, [HOR({u0: 0.2}), HOR({path: 'h2', u0: 0.1}), CAM({path: 'c1', u0: 0.25})], {from: 60}),
  '6.26': mv('a_duel', aDuel, [POP({walk: false, head: () => -6, jaw: (t) => 0.9 * k01(t, 0.6, 1.2)}), POP({path: 'b', walk: false, flip: true, head: () => 2, jaw: (t) => 0.6 * k01(t, 1.2, 1.8)})], {from: 40}),
  '6.27': mv('a_duel', aDuel, [POP({walk: false, head: () => -6, jaw: () => 0.9}), POP({path: 'b', walk: false, flip: true, head: () => 2, jaw: () => 0.6})], {from: 90}),
  '6.28': mv('w_glade', wGlade, [SMILO({path: 'limp', u0: 0.6, limp: true, flip: true, walk: false})], {from: 120, dim: 0.15}),
  '6.29': mv('w_rise', wRise, [], {from: 40, nofg: true}),
  '6.30': [[0, mv('w_glade', wGlade, [SMILO({path: 's2', walk: false, head: () => 14, flip: true}), SMILO({walk: false, head: () => 12})], {from: 60})],
    [0.34, mv('w_glade', wGlade, [SMILO({path: 'limp', u0: 0.2, limp: true, flip: true})], {from: 100})], [0.68, mv('a_duel', aDuel, [POP({walk: false, jaw: () => 0.9}), POP({path: 'b', walk: false, flip: true})], {from: 120})]],
  '6.31': F('/iceage/footage/06_lion_pride', 40, {grade: 'none'}),

  // ---------- Глава 7: три выбора ----------
  '7.1': mv('p_crane', pCrane, [], {from: 100, nofg: true}),
  '7.2': mv('p_crane', pCrane, [], {from: 100 + cont('7.1', '7.2'), nofg: true}),
  '7.3': mv('p_viewer', pViewer, [HUMAN({view: 'back', u0: 0})], {from: 60}),
  '7.4': mv('p_wade', pWade, [STUCK(0.34, {u0: 1})], {from: 30}),
  '7.5': mv('p_stuck', pStuck, [BELLOW(0.36)], {from: 20}),
  '7.6': mv('p_behind', pBehind, [], {from: 40, nofg: true}),
  '7.7': mv('p_eye', pEye, [SMV('front', {u0: 0.05, walk: true, crouch: 0.4, blinkAt: [9]})]),
  '7.8': mv('p_eye', pEye, [SMV('front', {u0: 0.05, walk: true, crouch: 0.4, blinkAt: [9]})], {from: cont('7.7', '7.8')}),
  '7.9': mv('p_viewer', pViewer, [HUMAN({view: 'back', u0: 0})], {from: 110, dim: 0.12}),
  '7.10': (p) => <Choices1 {...p} sel={0} />,
  '7.11': (p) => <Choices1 {...p} sel={1} />,
  '7.12': mv('p_reveal', pReveal, [HUMAN({run: true, u0: 0.45})]),
  '7.13': (p) => <Choices1 {...p} sel={1} bad={[1]} />,
  '7.14': [[0, mv('p_reveal', pReveal, [HUMAN({run: true, u0: 0.55})], {from: 50})], [0.5, F('jaguar_pantanal', 12, {grade: 'none'})]],
  '7.15': mv('w_trail', wTrail, [SMILO({run: true, u0: 0})]),
  '7.16': mv('p_reveal', pReveal, [HUMAN({run: true, u0: 0.5}), SMILO({run: true, u0: 0.0})]),
  '7.17': mv('p_reveal', pReveal, [HUMAN({run: true, u0: 0.5}), SMILO({run: true, u0: 0.0})], {from: cont('7.16', '7.17')}),
  '7.18': mv('p_eye', pEye, [SMV('front', {u0: 0.7, crouch: 0.2, jaw: (t) => 0.6 * k01(t, 0.4, 1.0), blinkAt: [9]})], {from: 140, grade: 'dusk'}),
  '7.19': (p) => <KillSteps {...p} n={2} />,
  '7.20': (p) => <KillSteps {...p} n={3} />,
  '7.21': (p) => <Choices1 {...p} sel={2} />,
  '7.22': mv('p_viewer', pViewer, [HUMAN({view: 'back', u0: 0})], {from: 30}),
  '7.23': (p) => <Choices1 {...p} sel={2} warn />,
  '7.24': mv('p_eye', pEye, [SMV('front', {u0: 0.45, crouch: 0.7, blinkAt: [9]})], {from: 40}),
  '7.25': mv('p_eye', pEye, [SMV('front', {u0: 0.45, crouch: 0.7, blinkAt: [1.6]})], {from: 40 + cont('7.24', '7.25')}),
  '7.26': mv('p_chain', pChain, [STUCK(0.38), SMILO({path: 'smilo', u0: 0.25, flip: true})], {from: 10}),
  '7.27': withNote(mv('p_stuck', pStuck, [BELLOW(0.38)], {from: 60}), '10 metrów', 1450, 170, 0.4),
  '7.28': (p) => <Choices1 {...p} sel={3} />,
  '7.29': mv('p_backoff', pBackoff, [HUMAN({view: 'front', walk: true, u0: 0})]),
  '7.30': F('cougar_p22', 8, {grade: 'none'}),
  '7.31': (p) => <ListN {...p} title="wybór 3" items={TIPS} n={1} good />,
  '7.32': mv('p_reveal', pReveal, [HUMAN({u0: 0.7, flip: true, arms: (t) => k01(t, 0.1, 0.5)}), SMILO({u0: 0.12, walk: false, crouch: 0.4})], {from: 60}),
  '7.33': (p) => <ListN {...p} title="wybór 3" items={TIPS} n={3} good />,
  '7.34': (p) => <ListN {...p} title="wybór 3" items={TIPS} n={4} good />,
  '7.35': (p) => <ListN {...p} title="wybór 3" items={TIPS} n={5} good />,
  '7.36': F('puma_brazil', 2, {grade: 'none'}),
  '7.37': mv('p_chain', pChain, [STUCK(0.4), SMILO({path: 'smilo', u0: 0.4, flip: true, walk: false})], {from: 40}),
  '7.38': mv('a_herd', aHerd, [HOR({u0: 0.3}), CAM({path: 'c1', u0: 0.35})], {from: 100}),
  '7.39': (p) => <Menu {...p} />,
  '7.40': [[0, mv('w_rise', wRise, [], {nofg: true})], [0.5, mv('w_trail', wTrail, [SMILO({u0: 0.15})], {from: 80})]],
  '7.41': (p) => <HumanVsMeat {...p} />,
  '7.42': (p) => <HumanVsMeat {...p} meat />,
  '7.43': mv('p_viewer', pViewer, [HUMAN({view: 'back', u0: 0})], {from: 90}),
  '7.44': mv('p_backoff', pBackoff, [HUMAN({view: 'front', walk: true, u0: 0})], {from: 30}),
  '7.45': mv('p_chain', pChain, [STUCK(0.42), SMILO({path: 'smilo', u0: 0.55, flip: true})], {from: 70}),
  '7.46': mv('p_backoff', pBackoff, [HUMAN({view: 'front', walk: true, u0: 0.25})], {from: 100}),
  '7.47': mv('p_feet', pFeet, [], {from: 40, nofg: true}),
  '7.48': mv('p_shore', pShore, [], {from: 60, nofg: true}),
  '7.49': [[0, mv('p_night', pNight, [STUCK(0.5), WOLF({hold: true, u0: 0, off: [3.2, 0.6], sink: () => 0.32, head: (t) => Math.sin(t * 5) * 6, flip: true})], {from: 80})],
    [0.5, F('/iceage/footage/01_labrea_trove', 40)]],
  '7.50': mv('p_backoff', pBackoff, [HUMAN({view: 'front', u0: 0.55, sink: sinkIn(0, 0.35, 1.2, 3.4)})], {from: 120}),
  '7.51': F('/iceage/footage/18_museum_skeleton', 6),
  '7.52': mv('p_crane', pCrane, [], {from: 140, nofg: true}),
  '7.53': mv('p_eye', pEye, [SMV('front', {u0: 0.6, crouch: 0.2, blinkAt: [2.4]})], {from: 160}),
  '7.54': mv('p_feet', pFeet, [], {from: 100, nofg: true}),

  // ---------- Глава 8: почему исчез ----------
  '8.1': mv('w_rise', wRise, [], {from: 120, nofg: true}),
  '8.2': mv('w_trail', wTrail, [SMILO({u0: 0.4})], {from: 100}),
  '8.3': F('/iceage/footage/03_climate_clues', 10),
  '8.4': F('/iceage/footage/03_climate_clues', 47.4),
  '8.5': [[0, mv('w_trail', wTrail, [HUMAN({walk: true, u0: 0.1}), HUMAN({walk: true, u0: 0.04})])], [0.5, mv('a_herd', aHerd, [HOR({u0: 0.4, speed: 2}), HOR({path: 'h2', u0: 0.35, speed: 2})], {from: 30})]],
  '8.6': F('/iceage/footage/02_mammoth_dig', 7.9),
  '8.7': (p) => <FireCore {...p} stage={0} />,
  '8.8': (p) => <CoreLayers {...p} />,
  '8.9': mv('w_rise', wRise, [], {from: 60, nofg: true}),
  '8.10': (p) => <Timeline {...p} marks={[{y: 13000, text: 'znikają razem'}]} hi={0} />,
  '8.11': mv('w_glade', wGlade, [], {nofg: true, from: 40}),
  '8.12': (p) => <FireCore {...p} stage={1} />,
  '8.13': mv('w_fire', wFire, [], {nofg: true}),
  '8.14': [[0, mv('w_trail', wTrail, [], {nofg: true, from: 60})], [0.5, mv('w_ash', wAsh, [], {nofg: true})]],
  '8.15': mv('w_fire', wFire, [], {nofg: true, from: cont('8.13', '8.15') % 160}),
  '8.16': F('/iceage/footage/15_fire_aerial', 4),
  '8.17': mv('w_trail', wTrail, [HUMAN({walk: true, u0: 0.3}), HUMAN({walk: true, u0: 0.24})], {from: 60}),
  '8.18': [[0, F('/iceage/footage/16_fire_forest', 3)], [0.5, mv('w_flee', wFlee, [HOR({u0: 0.1, speed: 2.4}), BIS({u0: 0.0, speed: 1.6}), SMILO({run: true, u0: 0.25})])]],
  '8.19': (p) => <ClimateHumans {...p} />,
  '8.20': (p) => <ClimateHumans {...p} and />,
  '8.21': [[0, mv('w_ash', wAsh, [], {nofg: true, from: 60})], [0.45, mv('w_last', wLast, [SMV('back', {u0: 0.0, walk: true, limp: true})])]],
  '8.22': (p) => <EuroMap {...p} na am from={AM} rangePath={R_ALL} range={0.2} ice={false} />,
  '8.23': [[0, (p) => <EuroMap {...p} na am from={AM} to={{...AM, s: 6.8}} rangePath={R_ALL} range={-3} ice={false} labels={[{text: 'Ameryka Północna', lon: -100, lat: 42, at: 1.4}, {text: 'Ameryka Południowa', lon: -60, lat: -14, at: 2.2}]} />],
    [0.42, (p) => <Timeline {...p} marks={[{y: 13000, text: '~13 000 lat temu'}]} hi={0} />], [0.72, PH('ph_pop_mount')]],
  '8.24': mv('w_last', wLast, [SMV('back', {u0: 0.25, walk: true, limp: true})], {from: 60}),

  // ---------- Глава 9: кто остался ----------
  '9.1': mv('w_ash', wAsh, [], {from: 120, nofg: true}),
  '9.2': PH('ph_skel_white'),
  '9.3': F('/iceage/footage/08_tiger_walking', 50, {grade: 'none'}),
  '9.4': (p) => <CatTree {...p} stage={0} />,
  '9.5': (p) => <CatTree {...p} stage={0} />,
  '9.6': (p) => <CatTree {...p} stage={0} />,
  '9.7': mv('w_last', wLast, [SMV('back', {u0: 0.45, walk: true})], {from: 120}),
  '9.8': (p) => <CatTree {...p} stage={1} />,
  '9.9': F('jaguars_pair', 3, {grade: 'none'}),
  '9.10': [[0, withNote(F('jaguar_pantanal', 40, {grade: 'none'}), 'jaguar', 1500, 170, 0.3)], [0.5, withNote(F('cougar_p39', 5, {grade: 'none'}), 'puma', 1500, 170, 0.3)]],
  '9.11': F('puma_brazil', 0, {grade: 'none'}),
  '9.12': F('cougar_p55', 10, {grade: 'none'}),
  '9.13': withNote(F('clouded_zoo', 2, {grade: 'none'}), 'pantera mglista', 1440, 170, 1.4),
  '9.14': [[0, F('/iceage/footage/11_clouded_leopard', 10, {grade: 'none'})], [0.55, F('clouded_zoo', 16, {grade: 'none'})]],
  '9.15': F('clouded_zoo', 26, {grade: 'none'}),
  '9.16': F('clouded_zoo', 27, {grade: 'none'}),
  '9.17': PH('ph_skel_fatalis'),
  '9.18': F('/iceage/footage/05_wilshire', 8, {grade: 'none'}),
  '9.19': [[0, F('/iceage/footage/04_la_skyline', 20, {grade: 'none'})], [0.5, PH('ph_labrea_lake')]],
  '9.20': [[0, F('/iceage/ep2/footage/tar_pits_voa', 80)], [0.5, mv('p_feet', pFeet, [], {nofg: true, from: 60})]],
  '9.21': mv('p_shore', pShore, [], {nofg: true, from: 100}),
  '9.22': mv('p_night', pNight, [], {from: 120}),
  '9.23': PH('ph_labrea_1'),
  '9.24': [[0, mv('p_chain', pChain, [STUCK(0.42), WOLF({path: 'wolf', u0: 0.5}), SMILO({path: 'smilo', u0: 0.6, flip: true})], {from: 100})], [0.5, (p) => <BoneCount {...p} stage={1} />]],
  '9.25': mv('p_eye', pEye, [SMV('front', {u0: 0.68, blinkAt: [2.0]})], {from: 140}),
  '9.26': PH('ph_labrea_2'),
  '9.27': PH('ph_labrea_2026'),
  '9.28': mv('p_feet', pFeet, [], {nofg: true, from: 120}),
  '9.29': mv('p_dawn', pDawn, [], {nofg: true}),
  '9.30': withNote(F('/iceage/footage/21_grizzly_yellowstone', 4, {grade: 'none'}), 'Arctodus?', 1500, 170, 0.2),
  '9.31': withNote(F('/iceage/footage/06_lion_pride', 60, {grade: 'none'}), 'lew jaskiniowy?', 1440, 170, 0.2),
  '9.32': withNote(F('/iceage/footage/29_snow_blizzard', 6, {grade: 'cold'}), 'nosorożec włochaty?', 1440, 170, 0.3),
  '9.33': mv('p_dawn', pDawn, [], {nofg: true, from: 80}),
  '9.34': mv('p_crane', pCrane, [], {nofg: true, from: 120}),
};
