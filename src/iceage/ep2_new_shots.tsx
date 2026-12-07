// Эпизод 2 (Arctodus simus, IT) — переделка в стиле эп. 3 (12-07): раскадровка по фразам озвучки timings_ep2_it.json.
// Кадры Blender новых локаций (beringia_sets.py: закат, ночь с сиянием, грот Riverbluff, Natural Trap Cave, Ла-Брея) + звери кодом через камеру,
// настоящая съёмка с Commons (public/iceage/ep2/footage, общие — '/iceage/footage/…'), бумажные карты (EuroMap na) и инфографика ep2_infog.
import React from 'react';
import {SP, Card, EuroMap, Note, MovePlate, MoveCams, MoveLion, Footage} from './ep3_kit';
import {WeightBars, Timeline, Tips} from './ep3_infog';
import {BearSize, WeightEq, Ambio, ScentMap, Theories, Joints, DietSplit, Rivals, Choices2, LabNotes, Family} from './ep2_infog';
import {BEAR} from './bear';
import {DIRE_WOLF} from './wolf';
import timings from './timings_ep2_it.json';
import bKillWide from './ep2cams/b_kill_wide_move.json';
import bKillClose from './ep2cams/b_kill_close_move.json';
import bTurn from './ep2cams/b_turn_move.json';
import bRidge from './ep2cams/b_ridge_move.json';
import bStop from './ep2cams/b_stop_move.json';
import bRidgeSide from './ep2cams/b_ridge_side_move.json';
import bRise from './ep2cams/b_rise_move.json';
import bTrek from './ep2cams/b_trek_move.json';
import bBeside from './ep2cams/b_beside_move.json';
import bFar from './ep2cams/b_far_move.json';
import bCrane from './ep2cams/b_crane_move.json';
import bRiver from './ep2cams/b_river_move.json';
import bSunset from './ep2cams/b_sunset_move.json';
import nSky from './ep2cams/n_sky_move.json';
import nBear from './ep2cams/n_bear_move.json';
import nSpruce from './ep2cams/n_spruce_move.json';
import nRetreat from './ep2cams/n_retreat_move.json';
import nCarcass from './ep2cams/n_carcass_move.json';
import cWalk from './ep2cams/c_walk_move.json';
import cMarks from './ep2cams/c_marks_move.json';
import cBeds from './ep2cams/c_beds_move.json';
import tSurface from './ep2cams/t_surface_move.json';
import tDown from './ep2cams/t_down_move.json';
import lPits from './ep2cams/l_pits_move.json';
import lClose from './ep2cams/l_close_move.json';
import bIcewall from './ep2cams/b_icewall_move.json';
import bIcewalk from './ep2cams/b_icewalk_move.json';
import bForest from './ep2cams/b_forest_move.json';
import bBog from './ep2cams/b_bog_move.json';

type Shot = (p: SP) => React.ReactNode;
export type Entry2 = Shot | [number, Shot][];
const M = (x: unknown) => x as MoveCams;
const TT = timings as {chapter: number; n: number; start: number; end: number}[];
// кадров (30 fps) от начала фразы a до начала фразы b — следующий кадр продолжает тот же пролёт
const cont = (a: string, b: string) => {
  const s = (k: string) => TT.find((x) => `${x.chapter}.${x.n}` === k)!.start;
  return Math.round((s(b) - s(a)) * 30);
};

/* ---------- актёры ---------- */
const SC = 1.17;                                                      // Arctodus: холка 1,6 м
const BS = (o: Partial<MoveLion> = {}): MoveLion => ({sp: BEAR, speed: 1.1, scale: SC, ...o});                      // сбоку, идёт
const BF = (o: Partial<MoveLion> = {}): MoveLion => ({view: 'front', face: 'bear', scale: SC, speed: 1.1, ...o});  // анфас
const BB = (o: Partial<MoveLion> = {}): MoveLion => ({view: 'back', face: 'bear', scale: SC, speed: 1.1, ...o});   // со спины
const BR = (o: Partial<MoveLion> = {}): MoveLion => ({kind: 'rear', scale: SC, rear: (t) => ({jaw: 0.3 + 0.25 * Math.max(0, Math.sin(t * 1.7)), blink: t % 3.7 > 3.55}), ...o});
// смилодон у туши: стоит за ней (смещение от точки пути), голова к еде / поднята
const SMI_EAT = (o: Partial<MoveLion> = {}): MoveLion => ({kind: 'smilo', hold: true, path: 'smilo', u0: 0, off: [-1.78, 1.72], head: (t) => 14 + 3 * Math.sin(t * 2.5), ...o});
const SMI_UP = (o: Partial<MoveLion> = {}): MoveLion => ({kind: 'smilo', hold: true, path: 'smilo', u0: 0, off: [-1.78, 1.72], head: () => -6, blinkAt: [1.4], ...o});
const SMI_GO = (o: Partial<MoveLion> = {}): MoveLion => ({kind: 'smilo', path: 'smilo', u0: 0.05, flip: true, ...o});
const WOLF = (o: Partial<MoveLion> = {}): MoveLion => ({sp: DIRE_WOLF, speed: 1.3, scale: 0.82, path: 'wolf', flip: true, ...o});
const SMI_CLOSE = (o: Partial<MoveLion> = {}): MoveLion => ({kind: 'smilo', hold: true, u0: 0, off: [-1.78, 1.72], head: (t) => 14 + 3 * Math.sin(t * 2.5), ...o});

/* ---------- карты ---------- */
const NA = {lon: -108, lat: 45, s: 16};
const BERING = {lon: -163, lat: 64, s: 52};
const US = {lon: -102, lat: 39, s: 34};
const WYO = {lon: -106, lat: 43, s: 90};
const SOUTH = {lon: -92, lat: 24, s: 14};
const FOSSILS = [[-150, 66], [-139, 64], [-114, 51], [-110, 44], [-105, 40], [-118, 34], [-121, 38], [-98, 31], [-82, 29], [-90, 38], [-93, 37.9], [-84, 40], [-101, 21], [-99, 19.5], [-107, 43.2]]
  .map(([lon, lat], i) => ({n: '', lon, lat, at: 0.5 + i * 0.45, kind: 'fossil' as const}));
const CITY_PINS = ['Anchorage', 'Denver', 'Chicago', 'Los Angeles', 'Dallas', 'Città del Messico'];
const cityMap = (k: number) => (p: SP) => <EuroMap {...p} na from={US} to={{...US, s: 36}} range={-3} ice={false}
  pins={CITY_PINS.slice(0, k + 1).map((n, i) => ({n, at: i === k ? 0.15 : -1, dy: n === 'Dallas' ? 40 : undefined}))} />;
const F = (src: string, at: number, extra: Partial<React.ComponentProps<typeof Footage>> = {}) => (p: SP) => <Footage {...p} src={src} at={at} {...extra} />;
const ART = (id: string, extra: Partial<React.ComponentProps<typeof Card>> = {}) => (p: SP) => <Card {...p} id={`art/${id}.jpg`} {...extra} />;
const PH = (id: string, extra: Partial<React.ComponentProps<typeof Card>> = {}) => (p: SP) => <Card {...p} id={`footage/${id}.jpg`} {...extra} />;
const withNote = (shot: Shot, text: string, x = 1420, y = 170, at = 0.6) => (p: SP) => <g>{shot(p)}<Note x={x} y={y} text={text} t={p.t} at={at} /></g>;
const SPEED = [{label: 'umano', kg: 25, text: '25 km/h'}, {label: 'Arctodus', kg: 50, text: '~50 km/h', hi: true}];
const WEIGHTS = [{label: 'metalupo', kg: 70, text: '70 kg'}, {label: 'Smilodon', kg: 200, text: '200 kg'}, {label: 'leone americano', kg: 400, text: '400 kg'}, {label: 'Arctodus', kg: 900, text: '900 kg', hi: true}];

const mv = (id: string, cams: unknown, actors: MoveLion[] = [], extra: {from?: number; grade?: string; nofg?: boolean; dim?: number} = {}) =>
  (p: SP) => <MovePlate {...p} id={id} cams={M(cams)} lions={actors} {...extra} />;

export const EP2_NEW_SHOTS: Record<string, Entry2> = {
  // ---------- Глава 1: встреча на закате ----------
  '1.1': mv('b_crane', bCrane),
  '1.2': [[0, mv('b_crane', bCrane, [], {from: 63})],
    [0.45, (p) => <EuroMap {...p} na from={BERING} to={{...BERING, s: 60}} shelf={0} ice labels={[{text: 'Alaska', lon: -152, lat: 64.5, at: 0.4}, {text: 'Yukon', lon: -136, lat: 63.5, at: 0.9}, {text: 'Beringia', lon: -170, lat: 65.5, at: 1.4, size: 40}]} />]],
  '1.3': F('bison_snow', 4, {grade: 'cold'}),
  '1.4': mv('b_river', bRiver),
  '1.5': [[0, mv('b_kill_wide', bKillWide, [SMI_EAT()])], [0.5, mv('b_kill_close', bKillClose, [SMI_CLOSE()])]],
  '1.6': withNote(mv('b_kill_close', bKillClose, [SMI_CLOSE()], {from: 90}), 'Smilodon'),
  '1.7': withNote(mv('b_kill_wide', bKillWide, [SMI_EAT()], {from: 60}), 'zanne di 18 cm'),
  '1.8': mv('b_sunset', bSunset),
  '1.9': mv('b_sunset', bSunset, [], {from: cont('1.8', '1.9')}),
  '1.10': mv('b_kill_close', bKillClose, [SMI_CLOSE({head: (t) => 14 - 18 * Math.min(1, t / 0.5)})]),
  '1.11': mv('b_kill_close', bKillClose, [SMI_CLOSE({head: () => -8, blinkAt: [1.2]})], {from: 70}),
  '1.12': [[0, mv('b_kill_close', bKillClose, [SMI_CLOSE({head: () => -4, jaw: (t) => Math.min(1, t / 0.4) * 0.8})], {from: 100})],
    [0.45, mv('b_kill_wide', bKillWide, [SMI_GO({speed: 0.8})])]],
  '1.13': mv('b_turn', bTurn, [BF({speed: 0.8})], {grade: 'dusk'}),
  '1.14': mv('b_ridge', bRidge, [BF()], {grade: 'dusk'}),
  '1.15': mv('b_ridge_side', bRidgeSide, [BS({flip: true, u0: 0.4})]),
  '1.16': [[0, mv('b_ridge_side', bRidgeSide, [BS({flip: true, u0: 0.4})], {from: cont('1.15', '1.16')})], [0.5, mv('b_beside', bBeside, [BS({u0: 0.05})])]],
  '1.17': mv('b_stop', bStop, [BF({speed: 0.7})], {grade: 'dusk'}),
  '1.18': mv('b_rise', bRise, [BR()], {grade: 'dusk'}),
  '1.19': [[0, mv('b_rise', bRise, [BR()], {from: cont('1.18', '1.19'), grade: 'dusk'})], [0.5, (p) => <BearSize {...p} stage={3} />]],
  '1.20': ART('B12'),
  '1.21': withNote(mv('b_trek', bTrek, [BS({u0: 0.1})]), 'Arctodus simus'),
  '1.22': (p) => <EuroMap {...p} na from={{...NA, s: 14}} to={NA} range={0.5} ice />,
  '1.23': [[0, (p) => <BearSize {...p} stage={1} />], [0.36, ART('B13')], [0.7, ART('B14')]],
  '1.24': mv('b_far', bFar, [BS({u0: 0.1})]),
  '1.25': mv('b_far', bFar, [BS({u0: 0.1})], {from: cont('1.24', '1.25')}),
  '1.26': (p) => <EuroMap {...p} na from={BERING} to={NA} ice />,

  // ---------- Глава 2: где его встретить ----------
  '2.1': (p) => <EuroMap {...p} na from={NA} range={0.2} ice />,
  '2.2': [[0, F('caribou_robson', 20)], [0.5, mv('b_trek', bTrek, [BS({u0: 0.3})], {from: 40})]],
  '2.3': (p) => <EuroMap {...p} na from={NA} to={{...NA, s: 17}} range={-3} places={FOSSILS} note={{text: 'più di 100 siti', at: 1.0, x: 1500, y: 170}} />,
  '2.4': (p) => <EuroMap {...p} na from={NA} to={US} range={-3} />,
  '2.5': cityMap(0), '2.6': cityMap(1), '2.7': cityMap(2), '2.8': cityMap(3), '2.9': cityMap(4), '2.10': cityMap(5),
  '2.11': [[0, F('/iceage/footage/04_la_skyline', 2)], [0.5, ART('B5')]],
  '2.12': mv('b_forest', bForest),
  '2.13': F('arctic_greening', 85, {grade: 'none'}),
  '2.14': [[0, (p) => <EuroMap {...p} na from={NA} ice labels={[{text: 'calotta di ghiaccio', lon: -95, lat: 58, at: 0.6, size: 50}]} />], [0.5, mv('b_icewall', bIcewall)]],
  '2.15': [[0, mv('b_icewalk', bIcewalk, [BS({flip: true, u0: 0.1})])], [0.55, F('/iceage/footage/22_alaska_glacier_aerial', 3, {grade: 'cold'})]],
  '2.16': [[0, F('bison_yukon', 58)], [0.22, F('horses_nevada', 8)], [0.44, F('/iceage/footage/14_camel_vertical', 10.4)], [0.64, F('/iceage/footage/28_caribou_tundra', 3)], [0.82, F('/iceage/ep3/footage/ai_03_mammoths', 1, {grade: 'none', s: 1.9, cx: 1340, cy: 400, push: 1.03})]],
  '2.17': [[0, F('grizzly_lake', 10)], [0.5, mv('b_trek', bTrek, [BS({u0: 0.38})], {from: 30})]],
  '2.18': mv('b_far', bFar, [BS({u0: 0.35})], {from: 60}),
  '2.19': mv('b_beside', bBeside, [BS({u0: 0.0})]),
  '2.20': [[0, withNote(mv('b_icewalk', bIcewalk, [BS({flip: true, u0: 0.3})], {from: 40}), 'decine di km al giorno')], [0.55, mv('b_sunset', bSunset, [BB({speed: 1.0})])]],
  '2.21': mv('b_sunset', bSunset, [BB({speed: 1.0})], {from: cont('2.20', '2.21') - 120}),

  // ---------- Глава 3: размеры ----------
  '3.1': (p) => <BearSize {...p} stage={0} />,
  '3.2': [[0, F('grizzly_alaska', 5)], [0.5, (p) => <BearSize {...p} stage={0} />]],
  '3.3': (p) => <BearSize {...p} stage={1} />,
  '3.4': (p) => <WeightBars {...p} rows={[{label: 'grizzly', kg: 300, text: '300 kg'}, {label: 'Arctodus', kg: 800, text: '800 kg', hi: true}]} max={1000} />,
  '3.5': (p) => <WeightBars {...p} rows={[{label: 'grizzly', kg: 300, text: '300 kg'}, {label: 'Arctodus', kg: 800, text: '800 kg', hi: true}, {label: 'i più grandi', kg: 1000, text: '~1000 kg', hi: true}]} max={1000} />,
  '3.6': (p) => <WeightEq {...p} part={0} />,
  '3.7': (p) => <WeightEq {...p} part={1} />,
  '3.8': (p) => <BearSize {...p} stage={2} />,
  '3.9': (p) => <BearSize {...p} stage={2} />,
  '3.10': mv('b_stop', bStop, [BF({walk: false, hold: true, u0: 1, blinkAt: [2.5]})], {from: 90}),
  '3.11': [[0, (p) => <BearSize {...p} stage={3} />], [0.5, mv('b_rise', bRise, [BR()], {from: 60})]],
  '3.12': mv('b_beside', bBeside, [BS({u0: 0.15})], {from: 40}),
  '3.13': (p) => <Ambio {...p} />,
  '3.14': [[0, F('brown_bears_pd', 40)], [0.45, (p) => <BearSize {...p} stage={1} />]],
  '3.15': withNote(mv('b_ridge_side', bRidgeSide, [BS({flip: true, u0: 0.35})]), 'spalle altissime', 600, 170),
  '3.16': (p) => <Ambio {...p} camel />,
  '3.17': [[0, mv('b_trek', bTrek, [BS({u0: 0.05})])], [0.5, mv('b_far', bFar, [BS({u0: 0.2})])]],
  '3.18': mv('b_stop', bStop, [BF({walk: false, hold: true, u0: 1, blinkAt: [1.5]})], {from: 120}),
  '3.19': withNote(PH('photo_arctodus_skull'), 'muso corto e largo', 1440, 160, 0.8),
  '3.20': PH('photo_arctodus_skull', {cx: 1100, cy: 540, s: 1.5, pan: [30, 0]}),
  '3.21': mv('b_ridge', bRidge, [BF({head: (t) => -8 + 4 * Math.sin(t * 3)})], {from: 110, grade: 'dusk'}),
  '3.22': (p) => <ScentMap {...p} />,
  '3.23': mv('b_turn', bTurn, [BF({speed: 0.8})], {grade: 'dusk'}),

  // ---------- Глава 4: где его нашли ----------
  '4.1': PH('photo_arctodus_skeleton'),
  '4.2': (p) => <EuroMap {...p} na from={NA} to={US} places={[{n: 'Natural Trap Cave', lon: -108.2, lat: 44.97, at: 0.8, kind: 'fossil'}, {n: 'Riverbluff', lon: -93.3, lat: 37.2, at: 1.5, kind: 'fossil'}, {n: 'La Brea', lon: -118.36, lat: 34.06, at: 2.2, kind: 'fossil', dy: 40}]} />,
  '4.3': [[0, (p) => <EuroMap {...p} na from={US} to={WYO} places={[{n: 'Natural Trap Cave', lon: -108.2, lat: 44.97, at: 1.2, kind: 'fossil'}]} labels={[{text: 'Wyoming', lon: -107.5, lat: 43, at: 0.6}]} />], [0.45, mv('t_surface', tSurface)]],
  '4.4': [[0, mv('t_surface', tSurface, [], {from: cont('4.3', '4.4') - 100})], [0.45, withNote(mv('t_down', tDown), '26 m', 1600, 170, 1.0)]],
  '4.5': [[0, mv('t_down', tDown, [], {from: 80})], [0.35, F('horses_nevada', 12)], [0.65, PH('photo_natural_trap_cave')]],
  '4.6': [[0, F('/iceage/footage/27_limestone_cave', 3, {grade: 'cold'})], [0.5, PH('photo_arctodus_skeleton', {cx: 900, cy: 520, s: 1.3})]],
  '4.7': (p) => <EuroMap {...p} na from={US} to={{lon: -93, lat: 38, s: 80}} places={[{n: 'Riverbluff', lon: -93.3, lat: 37.2, at: 1.2, kind: 'fossil'}]} labels={[{text: 'Missouri', lon: -92.5, lat: 38.6, at: 0.6}]} />,
  '4.8': withNote(F('cave_chasm', 5, {grade: 'warm'}), 'sigillata 50.000 anni'),
  '4.9': [[0, mv('c_walk', cWalk)], [0.5, mv('c_beds', cBeds)]],
  '4.10': mv('c_marks', cMarks),
  '4.11': mv('c_marks', cMarks, [], {from: cont('4.10', '4.11')}),
  '4.12': [[0, ART('B7')], [0.5, mv('c_marks', cMarks, [], {from: 100})]],
  '4.13': withNote(mv('c_marks', cMarks, [], {from: 150}), 'oltre 4,5 m', 1450, 170, 0.4),
  '4.14': ART('B7', {cx: 1000, cy: 420, s: 1.4}),
  '4.15': mv('l_pits', lPits),
  '4.16': [[0, (p) => <EuroMap {...p} na from={US} to={{lon: -118.3, lat: 34.1, s: 140}} places={[{n: 'La Brea', lon: -118.36, lat: 34.06, at: 1.0, kind: 'fossil'}]} pins={[{n: 'Los Angeles', at: 0.5, dy: 50}]} />],
    [0.28, mv('l_pits', lPits, [{kind: 'smilo', u0: 0.25, off: [0, 2.5]}, WOLF({path: undefined, flip: false, u0: 0.1, off: [0, 9]})], {from: 30})], [0.62, mv('l_close', lClose)], [0.82, F('tar_pits_voa', 8)]],

  // ---------- Глава 5: охотник или вор ----------
  '5.1': PH('photo_arctodus_skeleton', {cx: 1100, cy: 480, s: 1.5}),
  '5.2': mv('b_kill_wide', bKillWide, [BS({path: 'bear', flip: true, u0: 0.2})]),
  '5.3': (p) => <Theories {...p} sel={0} />,
  '5.4': (p) => <Theories {...p} sel={1} />,
  '5.5': [[0, F('horses_nevada', 2)], [0.45, mv('b_trek', bTrek, [BS({speed: 1.6, u0: 0.0})])], [0.75, (p) => <WeightBars {...p} rows={[{label: 'cavallo', kg: 60, text: '60 km/h'}, {label: 'Arctodus?', kg: 55, text: '50–60 km/h?', hi: true}]} max={70} />]],
  '5.6': ART('B12', {cx: 1000, cy: 480, s: 1.25}),
  '5.7': (p) => <Joints {...p} />,
  '5.8': (p) => <Joints {...p} />,
  '5.9': [[0, F('elk_wolf', 15)], [0.5, (p) => <Theories {...p} sel={1} bad={[1]} />]],
  '5.10': withNote((p) => <Theories {...p} sel={2} />, 'Paul Matheus, 1995', 960, 150, 0.8),
  '5.11': ART('B13'),
  '5.12': mv('b_trek', bTrek, [BS({u0: 0.4})], {from: 100}),
  '5.13': [[0, (p) => <ScentMap {...p} />], [0.5, mv('b_kill_wide', bKillWide, [SMI_EAT(), BS({path: 'bear', flip: true, u0: 0.0})])]],
  '5.14': [[0, mv('b_rise', bRise, [BR()])], [0.4, mv('b_kill_wide', bKillWide, [SMI_GO(), BS({path: 'bear', flip: true, u0: 0.55})], {from: 40})], [0.72, F('/iceage/footage/23_wolves_snow', 2, {grade: 'cold'})]],
  '5.15': (p) => <Theories {...p} sel={2} />,
  '5.16': (p) => <LabNotes {...p} />,
  '5.17': withNote((p) => <Theories {...p} sel={3} />, 'Figueirido et al.', 960, 150, 0.8),
  '5.18': (p) => <Theories {...p} sel={3} bad={[1, 2]} />,
  '5.19': [[0, (p) => <Theories {...p} sel={3} good />], [0.5, F('grizzly_cubs_grass', 80)]],
  '5.20': [[0, (p) => <DietSplit {...p} />], [0.5, mv('b_kill_close', bKillClose, [BS({hold: true, u0: 0, off: [0.93, -2.25], flip: true, head: () => 16})])]],
  '5.21': [[0, (p) => <DietSplit {...p} south />], [0.5, F('grizzly_cubs_grass', 120)]],
  '5.22': [[0, F('brown_bears_pd', 66)], [0.5, mv('b_far', bFar, [BS({u0: 0.5})], {from: 90})]],

  // ---------- Глава 6: король туши ----------
  '6.1': ART('B13', {cx: 900, cy: 540, s: 1.15}),
  '6.2': mv('b_kill_wide', bKillWide, [WOLF({u0: 0.3}), SMI_UP(), BS({path: 'bear', flip: true, u0: 0.3})]),
  '6.3': (p) => <Rivals {...p} n={3} />,
  '6.4': [[0, (p) => <Rivals {...p} n={1} />], [0.5, F('wolf_broll', 8, {grade: 'cold'})]],
  '6.5': [[0, (p) => <Rivals {...p} n={2} />], [0.5, mv('b_kill_close', bKillClose, [SMI_CLOSE({head: () => -6})])]],
  '6.6': [[0, (p) => <Rivals {...p} n={3} />], [0.5, F('/iceage/footage/07_lions_feeding', 2)]],
  '6.7': (p) => <Rivals {...p} n={3} />,
  '6.8': (p) => <WeightBars {...p} rows={WEIGHTS} max={950} />,
  '6.9': (p) => <WeightBars {...p} rows={WEIGHTS} max={950} />,
  '6.10': [[0, mv('b_kill_close', bKillClose, [SMI_CLOSE({head: () => -4, jaw: (t) => 0.5 + 0.3 * Math.sin(t * 3)})], {from: 40})], [0.5, ART('B13', {cx: 700, cy: 500, s: 1.5})]],
  '6.11': [[0, mv('b_beside', bBeside, [BS({u0: 0.3})], {from: 60})], [0.5, mv('b_stop', bStop, [BF({walk: false, hold: true, u0: 1})], {from: 100})]],
  '6.12': [[0, mv('b_rise', bRise, [BR({rear: (t) => ({armN: -25 * Math.max(0, Math.sin(t * 2.4)), jaw: 0.6})})], {from: 90})], [0.5, ART('B13', {cx: 1200, cy: 500, s: 1.4})]],
  '6.13': F('/iceage/footage/06_lion_pride', 3),
  '6.14': mv('b_kill_wide', bKillWide, [SMI_UP(), BS({path: 'bear', flip: true, hold: true, u0: 0.75})]),
  '6.15': F('/iceage/footage/09_cougar_forest', 2),
  '6.16': [[0, mv('b_turn', bTurn, [BF({speed: 0.9})], {grade: 'dusk'})], [0.4, mv('b_rise', bRise, [BR()], {grade: 'dusk'})]],
  '6.17': [[0, F('elk_wolf', 35)], [0.5, F('wolf_broll', 75, {grade: 'cold'})]],
  '6.18': mv('b_kill_wide', bKillWide, [SMI_GO({speed: 1.0}), BS({path: 'bear', flip: true, u0: 0.6})], {from: 30}),
  '6.19': mv('b_kill_close', bKillClose, [BS({hold: true, u0: 0, off: [0.93, -2.25], flip: true, head: (t) => 14 + 4 * Math.sin(t * 2)})]),

  // ---------- Глава 7: медвежий барьер ----------
  '7.1': mv('n_sky', nSky),
  '7.2': ART('B14'),
  '7.3': ART('B9'),
  '7.4': (p) => <EuroMap {...p} na from={{...BERING, lon: -175, s: 40}} to={BERING} shelf={0} ice labels={[{text: 'Siberia', lon: -185, lat: 67, at: 0.4}, {text: 'Beringia', lon: -170, lat: 65.5, at: 1.0, size: 40}, {text: 'Alaska', lon: -152, lat: 64.5, at: 1.6}]} note={{text: '> 20.000 anni fa', at: 2.2, x: 1500, y: 170}} />,
  '7.5': [[0, (p) => <EuroMap {...p} na from={BERING} to={NA} ice />], [0.5, (p) => <Timeline {...p} marks={[{y: 22000, text: 'Beringia'}, {y: 13000, text: 'espansione'}]} hi={0} />]],
  '7.6': mv('b_icewall', bIcewall),
  '7.7': [[0, mv('b_icewalk', bIcewalk, [BS({flip: true, u0: 0.2})])], [0.5, withNote(mv('b_ridge', bRidge, [BF()], {grade: 'dusk'}), 'la barriera degli orsi', 1400, 170, 0.5)]],
  '7.8': F('/iceage/ep3/footage/ai_07_hunters_fire', 1, {grade: 'none'}),
  '7.9': [[0, F('/iceage/footage/28_caribou_tundra', 5)], [0.5, (p) => <ScentMap {...p} />]],
  '7.10': [[0, mv('b_ridge_side', bRidgeSide, [BS({flip: true, u0: 0.45})], {from: 40})], [0.4, mv('b_ridge', bRidge, [BF()], {from: 40, grade: 'dusk'})], [0.7, F('/iceage/footage/31_campfire_night', 3, {grade: 'none'})]],
  '7.11': ART('B14', {cx: 1100, cy: 520, s: 1.3}),
  '7.12': mv('n_bear', nBear, [BR()]),
  '7.13': (p) => <EuroMap {...p} na from={NA} to={{...NA, s: 17}} ice />,
  '7.14': [[0, (p) => <Timeline {...p} marks={[{y: 22000, text: 'Beringia'}, {y: 13000, text: 'Arctodus declina'}, {y: 12500, text: 'umani verso sud'}]} hi={1} />],
    [0.4, (p) => <EuroMap {...p} na from={NA} to={SOUTH} />], [0.75, F('/iceage/footage/30_andes_mountains', 1)]],

  // ---------- Глава 8: ночная встреча, три выбора ----------
  '8.1': mv('n_sky', nSky, [], {from: 40}),
  '8.2': mv('n_sky', nSky, [], {from: 40 + cont('8.1', '8.2')}),
  '8.3': [[0, F('aurora', 10, {grade: 'none'})], [0.5, F('aurora', 66, {grade: 'none'})]],
  '8.4': mv('n_bear', nBear, [BR()]),
  '8.5': mv('n_bear', nBear, [BR()], {from: cont('8.4', '8.5')}),
  '8.6': (p) => <Choices2 {...p} sel={0} />,
  '8.7': (p) => <Choices2 {...p} sel={1} />,
  '8.8': mv('n_retreat', nRetreat, [BR()]),
  '8.9': (p) => <Choices2 {...p} sel={1} bad={[1]} />,
  '8.10': [[0, mv('b_beside', bBeside, [BS({speed: 1.8, u0: 0.0})])], [0.5, mv('b_trek', bTrek, [BS({speed: 1.8, u0: 0.0})])]],
  '8.11': (p) => <WeightBars {...p} rows={SPEED} max={60} title="su una breve corsa" />,
  '8.12': F('elk_wolf', 10),
  '8.13': mv('b_ridge', bRidge, [BF({speed: 1.6})], {from: 150, grade: 'dusk'}),
  '8.14': (p) => <Choices2 {...p} sel={2} />,
  '8.15': mv('n_spruce', nSpruce),
  '8.16': mv('b_river', bRiver, [], {from: 40}),
  '8.17': mv('c_marks', cMarks, [], {from: 60}),
  '8.18': withNote(mv('n_spruce', nSpruce, [BR({off: [3.2, 0.4]})], {from: 30}), '4,5 m', 1500, 170, 1.0),
  '8.19': mv('n_spruce', nSpruce, [BR({off: [3.2, 0.4], rear: (t) => ({armN: -20 * Math.max(0, Math.sin(t * 2.2)), jaw: 0.5})})], {from: 30 + cont('8.18', '8.19')}),
  '8.20': (p) => <Choices2 {...p} sel={3} />,
  '8.21': mv('n_bear', nBear, [BR()], {from: 60}),
  '8.22': F('grizzly_alaska', 30),
  '8.23': (p) => <Tips {...p} items={['voce bassa e calma']} />,
  '8.24': (p) => <Tips {...p} items={['voce bassa e calma', 'non urlare, non lanciare', 'non fissarlo negli occhi']} />,
  '8.25': mv('n_retreat', nRetreat, [BR()], {from: 20}),
  '8.26': mv('n_carcass', nCarcass, [BS({flip: true, u0: 0.0, speed: 0.9})]),
  '8.27': [[0, mv('n_carcass', nCarcass, [BS({flip: true, u0: 0.1, speed: 0.9})], {from: 60})], [0.6, mv('n_retreat', nRetreat, [BR()], {from: 100})]],
  '8.28': [[0, (p) => <Choices2 {...p} sel={3} good />], [0.45, F('aurora', 38, {grade: 'none'})]],

  // ---------- Глава 9: почему исчез ----------
  '9.1': mv('b_sunset', bSunset, [BB({speed: 0.9})]),
  '9.2': (p) => <Timeline {...p} marks={[{y: 20000, text: 'era glaciale'}, {y: 11500, text: 'fine'}]} hi={1} />,
  '9.3': mv('b_forest', bForest, [], {from: 40}),
  '9.4': [[0, mv('b_bog', bBog)], [0.5, F('bog_drone', 15, {grade: 'none'})]],
  '9.5': [[0, F('/iceage/ep3/footage/ai_03_mammoths', 3, {grade: 'none', s: 1.9, cx: 1340, cy: 400, push: 1.03})], [0.28, F('horses_nevada', 14)], [0.52, F('bison_nd', 20)], [0.76, F('/iceage/footage/14_camel_vertical', 10.4)]],
  '9.6': mv('b_kill_wide', bKillWide, [], {from: 40, dim: 0.15}),
  '9.7': ART('B9', {cx: 900, cy: 520, s: 1.25}),
  '9.8': [[0, F('/iceage/ep3/footage/ai_07_hunters_fire', 4, {grade: 'none'})], [0.5, F('/iceage/footage/31_campfire_night', 6, {grade: 'none'})]],
  '9.9': [[0, (p) => <EuroMap {...p} na from={{...BERING, lon: -178}} to={BERING} shelf={0} labels={[{text: 'Asia', lon: -186, lat: 66.5, at: 0.4}, {text: 'Alaska', lon: -152, lat: 64.5, at: 1.0}]} />], [0.5, F('brown_bears_pd', 40)]],
  '9.10': [[0, F('grizzly_lake', 25)], [0.5, F('grizzly_cubs_grass', 150)]],
  '9.11': mv('b_sunset', bSunset, [BB({speed: 0.9})], {from: 70}),
  '9.12': (p) => <Family {...p} stage={0} />,
  '9.13': (p) => <Family {...p} stage={0} />,
  '9.14': [[0, (p) => <Family {...p} stage={1} />], [0.35, F('cloud_forest', 3)], [0.65, F('spectacled_1', 4)]],
  '9.15': [[0, F('spectacled_wien', 10)], [0.5, F('spectacled_cubs', 22)]],
  '9.16': [[0, F('spectacled_wien', 40)], [0.5, mv('b_sunset', bSunset, [BB({speed: 0.9})], {from: 20})]],
  '9.17': mv('n_sky', nSky, [], {from: 80}),
  '9.18': F('/iceage/ep3/footage/ai_lioness_po', 1, {grade: 'none'}),
  '9.19': withNote(F('/iceage/footage/29_snow_blizzard', 3, {grade: 'cold'}), 'rinoceronte lanoso?', 960, 170, 0.3),
  '9.20': F('wolf_broll', 50, {grade: 'cold'}),
  '9.21': mv('b_crane', bCrane, [], {from: 40}),
  '9.22': withNote(mv('b_river', bRiver, [], {from: 60}), 'Ice Age Encounters', 960, 540, 0.3),
};
