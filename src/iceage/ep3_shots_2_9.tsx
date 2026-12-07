// Эпизод 3, главы 2–9: раскадровка по фразам (12-06). Те же правила, что в ep3_shots.tsx:
// кадры Blender со львом (MovePlate/Plate), картинки C* (Card), настоящая съёмка с Commons (Footage), карты (EuroMap), инфографика (ep3_infog).
import React from 'react';
import {SP, Plate, FlyShot, Card, EuroMap, Note, PhotoObj, MovePlate, MoveCams, Footage} from './ep3_kit';
import {SizeStages, LionNotes, SplitTree, Timeline, WeightBars, DietChart, PrideCompare, Choices, Tips, BearVsLion} from './ep3_infog';
import timings from './timings_ep3_it.json';
import c1grass from './ep3cams/c1_grass_cam.json';
import c1run from './ep3cams/c1_run_cam.json';
import mvAlps from './ep3cams/c2_alps_move.json';
import mvFamily from './ep3cams/c4_family_move.json';
import mvBank from './ep3cams/c8_bank_move.json';
import mvFar from './ep3cams/c8_far_move.json';
import mvStare from './ep3cams/c8_stare_move.json';
import mvCharge from './ep3cams/c8_charge_move.json';
import mvLow8 from './ep3cams/c8_low_move.json';
import mvHold from './ep3cams/c8_hold_move.json';
import mvRetreat from './ep3cams/c8_retreat_move.json';
import mvLeave from './ep3cams/c8_leave_move.json';
import mvPo from './ep3cams/c9_po_move.json';
import mvToward from './ep3cams/c1_toward_move.json';

type Shot = (p: SP) => React.ReactNode;
type Entry = Shot | [number, Shot][];
const M = (x: unknown) => x as MoveCams;
const TT = timings as {chapter: number; n: number; start: number; end: number}[];
// кадров (30 fps) от начала фразы a до начала фразы b — чтобы следующий кадр продолжал тот же пролёт камеры
const cont = (a: string, b: string) => {
  const s = (k: string) => TT.find((x) => `${x.chapter}.${x.n}` === k)!.start;
  return Math.round((s(b) - s(a)) * 30);
};
// Commons-съёмка: у реплики Шове справа внизу логотип — кадрируем
const chauvet = (at: number) => (p: SP) => <Footage {...p} src="chauvet_replica" at={at} s={1.16} cx={900} cy={500} />;

const EUROPE = {lon: 16, lat: 48.5, s: 37};
const WORLD = {lon: 105, lat: 55, s: 10};
const ITALY = {lon: 12.6, lat: 43.6, s: 120};
const ADRIA = {lon: 13.2, lat: 44.6, s: 185};
const ITALY_N = {lon: 10.6, lat: 45.1, s: 150};
const GERMANY = {lon: 11, lat: 49.8, s: 120};
const FOSSIL_DOTS = [[-3, 43], [2, 47], [8, 50], [14, 51], [20, 49], [28, 52], [38, 55], [60, 58], [85, 62], [110, 66], [130, 68], [150, 69], [175, 67], [205, 65]]
  .map(([lon, lat], i) => ({n: '', lon, lat, at: 0.4 + i * 0.22, kind: 'fossil' as const}));

export const EP3_SHOTS_2_9: Record<string, Entry> = {
  // ---------- Глава 2: царство львов ----------
  '2.1': (p) => <EuroMap {...p} from={{lon: 9.5, lat: 45.4, s: 120}} to={EUROPE} ice />,
  '2.2': (p) => <Footage {...p} src="lions_pride" at={2} />,
  '2.3': (p) => <Footage {...p} src="ai_01_blizzard" at={0} grade="none" />,
  '2.4': (p) => <g><MovePlate {...p} id="c2_alps" cams={M(mvAlps)} lion={{speed: 1.0, u0: 0.1, blinkAt: [2.2]}} /><Note x={1420} y={170} text="Panthera spelaea" t={p.t} at={0.6} /></g>,
  '2.5': (p) => <Footage {...p} src="lion_male" at={2} />,
  '2.6': (p) => <SplitTree {...p} />,
  '2.7': (p) => <Card {...p} id="C5" cx={1100} cy={470} s={1.6} pan={[-30, 0]} />,
  '2.8': (p) => <EuroMap {...p} world from={{lon: 16, lat: 50, s: 30}} to={WORLD} />,
  '2.9': (p) => <EuroMap {...p} world from={WORLD} range={0.4}
    labels={[{text: 'Spagna', lon: -4, lat: 40, at: 0.8}, {text: 'Gran Bretagna', lon: -2, lat: 54.5, at: 1.4, size: 36}, {text: 'Siberia', lon: 100, lat: 62, at: 4.5, size: 56}, {text: 'Beringia', lon: 190, lat: 66.5, at: 7.0, size: 40}, {text: 'Alaska', lon: 210, lat: 63, at: 8.0}]} />,
  '2.10': (p) => <EuroMap {...p} world from={{lon: 30, lat: 50, s: 18}} to={{lon: 12.6, lat: 43.6, s: 60}} />,
  '2.11': (p) => <EuroMap {...p} from={ITALY} to={ADRIA} shelf={2.6} note={{text: 'mare −120 m', at: 3.0, x: 1500, y: 170}} />,
  '2.12': (p) => <EuroMap {...p} from={ADRIA} shelf={0} labels={[{text: 'Veneto', lon: 11.8, lat: 45.6, at: 0.5}, {text: 'Croazia', lon: 15.6, lat: 45.2, at: 1.2}, {text: 'pianura', lon: 13.6, lat: 44.6, at: 1.9, size: 54, rot: -28}]} />,
  // реалистичная нейро-вставка (делал автор): только там, где нет настоящей документальной съёмки
  '2.13': (p) => <Footage {...p} src="ai_lioness_po" at={0} s={1.02} push={1.03} />,
  '2.14': (p) => <EuroMap {...p} from={ITALY} places={[
    {n: 'Piemonte', lon: 7.9, lat: 44.9, at: 0.8}, {n: 'Liguria', lon: 8.4, lat: 44.2, at: 1.6, dy: 46}, {n: 'Veneto', lon: 11.6, lat: 45.7, at: 2.4},
    {n: 'Friuli', lon: 13.1, lat: 46.1, at: 3.0}, {n: 'Italia centrale', lon: 12.9, lat: 42.6, at: 4.0}].map((x) => ({...x, kind: 'fossil' as const}))} />,
  '2.15': (p) => <EuroMap {...p} from={ITALY_N} to={{...ITALY_N, s: 160}} pins={[{n: 'Torino', at: 1.6}, {n: 'Milano', at: 2.4}, {n: 'Verona', at: 3.0}, {n: 'Venezia', at: 3.6}, {n: 'Bologna', at: 4.2}]} />,
  '2.16': (p) => <Footage {...p} src="lazaret_dig" at={70} />,
  '2.17': (p) => <Footage {...p} src="permafrost_tunnel" at={150} grade="cold" />,

  // ---------- Глава 3: Спарта ----------
  '3.1': [
    [0, (p) => <EuroMap {...p} world from={WORLD} to={{lon: 140, lat: 68, s: 26}} places={[{n: 'fiume Semyuelyakh', lon: 143, lat: 70.3, at: 3.2, dx: -40, dy: 60}]} />],
    [0.48, (p) => <Card {...p} id="C2" />],
  ],
  '3.2': (p) => <Footage {...p} src="permafrost_tunnel" at={230} grade="cold" />,
  '3.3': (p) => <g><Card {...p} id="C3" /><Note x={1500} y={170} text="Boris e Sparta" t={p.t} at={0.8} /></g>,
  '3.4': (p) => <g><Footage {...p} src="lion_cubs" at={10} /><Note x={1460} y={170} text="Sparta · 1–2 mesi" t={p.t} at={0.6} /></g>,
  '3.5': (p) => <Footage {...p} src="permafrost_tunnel" at={190} grade="cold" />,
  '3.6': [
    [0, (p) => <Timeline {...p} marks={[{y: 28000, text: 'Sparta · 28.000'}]} hi={0} />],
    [0.42, (p) => <Card {...p} id="C3" cx={1150} cy={520} s={1.7} pan={[-40, -10]} />],
  ],
  '3.7': (p) => <Card {...p} id="C4" />,
  '3.8': [
    [0, (p) => <Card {...p} id="C4" cx={700} cy={560} s={1.5} />],
    [0.55, (p) => <Footage {...p} src="caribou_herd" at={50} grade="cold" />],
  ],
  '3.9': (p) => <SizeStages {...p} stage={0} />,
  '3.10': (p) => <SizeStages {...p} stage={1} />,
  '3.11': (p) => <SizeStages {...p} stage={2} />,
  '3.12': (p) => <SizeStages {...p} stage={3} />,
  '3.13': (p) => <Card {...p} id="C10" cx={960} cy={640} s={1.35} pan={[-50, 0]} />,
  '3.14': (p) => <Footage {...p} src="lion_male" at={8} />,
  '3.15': [
    [0, (p) => <EuroMap {...p} from={EUROPE} to={{lon: 4.4, lat: 44.6, s: 120}} places={[{n: 'Grotta Chauvet', lon: 4.42, lat: 44.39, at: 0.7}]} />],
    [0.5, chauvet(40)],
  ],
  '3.16': (p) => <Card {...p} id="C6" />,
  '3.17': chauvet(52),
  '3.18': (p) => <LionNotes {...p} mode="collar" />,
  '3.19': (p) => <LionNotes {...p} mode="collar" t={p.t + 4} />,
  '3.20': (p) => <Card {...p} id="C5" />,
  '3.21': (p) => <Plate {...p} id="c1_grass" cam={c1grass} lion={{speed: 0.7, u0: 0.1, blinkAt: [2.6]}} grade="cold" />,
  '3.22': (p) => <Footage {...p} src="ai_03_mammoths" at={0} grade="none" />,

  // ---------- Глава 4: охота ----------
  '4.1': [
    [0, (p) => <Card {...p} id="C7" />],
    [0.55, (p) => <Footage {...p} src="lazaret_dig" at={120} />],
  ],
  '4.2': (p) => <Card {...p} id="C7" cx={1100} cy={520} s={1.6} />,
  '4.3': (p) => <EuroMap {...p} world from={{...WORLD, s: 9.4}} to={WORLD} range={0} places={FOSSIL_DOTS} />,
  '4.4': [
    [0, (p) => <Footage {...p} src="lions_pride" at={20} />],
    [0.55, (p) => <DietChart {...p} n={1} />],
  ],
  '4.5': [
    [0, (p) => <Footage {...p} src="caribou_herd" at={40} grade="cold" />],
    [0.45, (p) => <DietChart {...p} n={2} />],
  ],
  '4.6': (p) => <Card {...p} id="C13" cx={1250} cy={640} s={1.6} />,
  '4.7': [
    [0, (p) => <Footage {...p} src="przewalski" at={0} s={1.5} cx={1180} cy={520} />],
    [0.3, (p) => <Footage {...p} src="bison" at={30} />],
    [0.6, (p) => <DietChart {...p} n={5} from={2} />],
  ],
  '4.8': (p) => <Footage {...p} src="lions_pride" at={13} s={1.2} />,
  '4.9': (p) => <Footage {...p} src="lions_pride" at={30} />,
  '4.10': chauvet(100),
  '4.11': [
    [0, (p) => <Card {...p} id="C9" />],
    [0.52, chauvet(55)],
  ],
  '4.12': (p) => <Card {...p} id="C9" cx={760} cy={540} s={1.5} pan={[-40, 0]} />,
  '4.13': [
    [0, (p) => <PrideCompare {...p} />],
    [0.5, (p) => <MovePlate {...p} id="c4_family" cams={M(mvFamily)} lions={[{speed: 1.1, u0: 0.36}, {speed: 1.1, u0: 0.46}, {speed: 1.1, u0: 0.56}]} />],
  ],
  '4.14': [
    [0, (p) => <Footage {...p} src="winter_crags" at={4} grade="cold" />],
    [0.5, (p) => <PrideCompare {...p} cross />],
  ],
  '4.15': (p) => <Footage {...p} src="hyenas" at={3} />,
  '4.16': (p) => <Footage {...p} src="wolves_it" at={5} grade="none" />,

  // ---------- Глава 5: гиены ----------
  '5.1': (p) => <Card {...p} id="C11" cx={1150} cy={560} s={1.4} />,
  '5.2': (p) => <g><Footage {...p} src="hyenas" at={10} /><Note x={1400} y={170} text="Crocuta crocuta spelaea" t={p.t} at={0.8} /></g>,
  '5.3': (p) => <Footage {...p} src="hyenas" at={17} s={1.3} />,
  '5.4': [
    [0, (p) => <WeightBars {...p} max={110} rows={[{label: 'iena di oggi', kg: 60, text: '~60 kg'}, {label: 'iena delle caverne', kg: 105, text: 'oltre 100 kg', hi: true}]} />],
    [0.55, (p) => <Card {...p} id="C12" cx={900} cy={600} s={1.45} />],
  ],
  '5.5': (p) => <Card {...p} id="C11" />,
  '5.6': (p) => <Footage {...p} src="hyenas" at={5} s={1.2} />,
  '5.7': (p) => <Footage {...p} src="ai_04_hyenas_snow" at={1} grade="none" />,
  '5.8': [
    [0, (p) => <EuroMap {...p} from={ITALY} to={{lon: 12.9, lat: 41.6, s: 260}} pins={[{n: 'Roma', at: 1.4}]} places={[{n: 'Grotta Guattari', lon: 13.08, lat: 41.23, at: 2.4, dy: 50}]} />],
    [0.42, (p) => <Card {...p} id="C12" />],
  ],
  '5.9': [
    [0, (p) => <Footage {...p} src="wolves_it" at={12} grade="none" />],
    [0.5, (p) => <Footage {...p} src="hyenas" at={14} />],
  ],
  '5.10': [
    [0, (p) => <Footage {...p} src="winter_crags" at={14} grade="cold" />],
    [0.5, (p) => <Footage {...p} src="caribou_herd" at={51} grade="cold" />],
  ],
  '5.11': (p) => <Card {...p} id="C1" push={1.1} />,

  // ---------- Глава 6: западня ----------
  '6.1': (p) => <Card {...p} id="C1" cx={470} cy={560} s={1.6} />,
  '6.2': [
    [0, (p) => <Footage {...p} src="cave_janicja" at={228} />],
    [0.5, (p) => <Footage {...p} src="cave_janicja" at={78} />],
  ],
  '6.3': chauvet(155),
  '6.4': (p) => <Footage {...p} src="cave_janicja" at={88} s={1.2} />,
  '6.5': (p) => <FlyShot {...p} from={70} />,
  '6.6': (p) => <Card {...p} id="C14" />,
  '6.7': [
    [0, (p) => <EuroMap {...p} from={EUROPE} to={{lon: 11, lat: 47, s: 110}} labels={[{text: 'Alpi', lon: 10.5, lat: 47.2, at: 2.4, size: 60}]} />],
    [0.45, (p) => <Card {...p} id="C13" />],
  ],
  '6.8': [
    [0, (p) => <Footage {...p} src="brown_bear" at={10} />],
    [0.42, (p) => <BearVsLion {...p} />],
  ],
  '6.9': (p) => <Footage {...p} src="ai_05_bear_den" at={0} grade="none" />,
  '6.10': chauvet(130),
  '6.11': [
    [0, (p) => <Footage {...p} src="ai_06_lion_tunnel" at={0} grade="none" />],
    [0.8, (p) => <Footage {...p} src="cave_janicja" at={228} s={1.15} />],
  ],
  '6.12': (p) => <Card {...p} id="C13" cx={700} cy={500} s={1.5} />,
  '6.13': chauvet(158),
  '6.14': (p) => <Card {...p} id="C15" />,
  '6.15': (p) => <Card {...p} id="C15" cx={1000} cy={430} s={1.6} />,
  '6.16': [
    [0, (p) => <Footage {...p} src="cave_janicja" at={84} />],
    [0.5, (p) => <Card {...p} id="C14" cx={1200} cy={600} s={1.6} pan={[50, 0]} />],
  ],
  '6.17': (p) => <Card {...p} id="C1" cx={470} cy={560} s={1.9} pan={[20, 0]} />,
  '6.18': [
    [0, (p) => <EuroMap {...p} from={EUROPE} to={GERMANY} places={[{n: 'Zoolithenhöhle', lon: 11.29, lat: 49.89, at: 2.0}]} />],
    [0.4, (p) => <Card {...p} id="C16" />],
  ],
  '6.19': (p) => <Card {...p} id="C16" cx={1000} cy={600} s={1.5} />,
  '6.20': (p) => <Card {...p} id="C1" push={1.12} />,

  // ---------- Глава 7: люди ----------
  '7.1': (p) => <Plate {...p} id="pad_low" push={1.08} />,
  '7.2': (p) => <Timeline {...p} marks={[{y: 45000, text: 'Homo sapiens · 45.000'}]} hi={0} />,
  '7.3': (p) => <Footage {...p} src="ai_07_hunters_fire" at={0} grade="none" />,
  '7.4': (p) => <Card {...p} id="C6" cx={1150} cy={520} s={1.5} />,
  '7.5': (p) => <Footage {...p} src="lazaret_dig" at={95} />,
  '7.6': [
    [0, (p) => <EuroMap {...p} from={EUROPE} to={GERMANY} places={[{n: 'Siegsdorf', lon: 12.64, lat: 47.82, at: 1.8}]} note={{text: '2023', at: 0.5, x: 260, y: 170}} />],
    [0.5, (p) => <Card {...p} id="C17" />],
  ],
  '7.7': [
    [0, (p) => <Card {...p} id="C17" cx={960} cy={560} s={1.25} />],
    [0.5, (p) => <g><Card {...p} id="C17" cx={1000} cy={540} s={1.9} /><Note x={1500} y={170} text="48.000 anni fa" t={p.t} at={0.5} /></g>],
  ],
  '7.8': (p) => <Card {...p} id="C18" />,
  '7.9': [
    [0, (p) => <EuroMap {...p} from={GERMANY} to={{lon: 10.4, lat: 51.3, s: 160}} places={[{n: 'Einhornhöhle', lon: 10.4, lat: 51.62, at: 1.6}]} />],
    [0.45, (p) => <Card {...p} id="C19" cx={900} cy={600} s={1.6} />],
  ],
  '7.10': (p) => <Card {...p} id="C19" />,
  '7.11': chauvet(43),
  '7.12': (p) => <PhotoObj {...p} id="C21" credit="Löwenmensch · foto Chatsam, CC BY-SA 3.0" />,
  '7.13': [
    [0, (p) => <EuroMap {...p} from={GERMANY} to={{lon: 10.2, lat: 48.6, s: 160}} places={[{n: 'Hohlenstein-Stadel', lon: 10.17, lat: 48.55, at: 1.6}]} />],
    [0.3, (p) => <g><PhotoObj {...p} id="C21" credit="Löwenmensch · foto Chatsam, CC BY-SA 3.0" /><Note x={1500} y={180} text="30 cm · 40.000 anni" t={p.t} at={0.8} /></g>],
    [0.66, (p) => <Card {...p} id="C20" />],
  ],
  '7.14': (p) => <g><Footage {...p} src="ai_09_carving" at={3} grade="none" /><Note x={460} y={170} text="400 ore" t={p.t} at={0.5} /></g>,
  '7.15': (p) => <Card {...p} id="C20" push={1.1} />,
  '7.16': (p) => <MovePlate {...p} id="c8_hold" cams={M(mvHold)} lion={{view: 'front', walk: false, blinkAt: [3.6]}} from={60} grade="cold" />,

  // ---------- Глава 8: встреча ----------
  '8.1': (p) => <Plate {...p} id="pad_river" push={1.08} />,
  '8.2': (p) => <g><MovePlate {...p} id="c8_bank" cams={M(mvBank)} nofg /><Note x={360} y={170} text="20.000 anni fa" t={p.t} at={0.5} /></g>,
  '8.3': (p) => <MovePlate {...p} id="c8_low" cams={M(mvLow8)} nofg />,
  '8.4': (p) => <MovePlate {...p} id="c8_far" cams={M(mvFar)} lion={{speed: 0.8, u0: 0.32, flip: true, blinkAt: [5.0]}} />,
  '8.5': (p) => <LionNotes {...p} />,
  '8.6': (p) => <MovePlate {...p} id="c8_stare" cams={M(mvStare)} lion={{view: 'front', walk: false, blinkAt: [1.2]}} />,
  '8.7': (p) => <Choices {...p} sel={0} />,
  '8.8': (p) => <Choices {...p} sel={1} />,
  '8.9': (p) => <MovePlate {...p} id="c8_charge" cams={M(mvCharge)} lion={{view: 'front', speed: 4.5}} />,
  '8.10': (p) => <Choices {...p} sel={1} bad={[1]} />,
  '8.11': [
    [0, (p) => <Footage {...p} src="lions_pride" at={8} />],
    [0.5, (p) => <MovePlate {...p} id="c8_charge" cams={M(mvCharge)} lion={{view: 'front', speed: 4.5}} from={60} />],
  ],
  '8.12': (p) => <g><MovePlate {...p} id="c8_charge" cams={M(mvCharge)} lion={{view: 'front', speed: 4.5}} /><Note x={1460} y={170} text="60 km/h · 40 m in 3 s" t={p.t} at={0.8} /></g>,
  '8.13': (p) => <MovePlate {...p} id="c8_charge" cams={M(mvCharge)} lion={{view: 'front', speed: 4.5}} from={110} />,
  '8.14': (p) => <Choices {...p} sel={2} bad={[1]} />,
  '8.15': (p) => <MovePlate {...p} id="c8_low" cams={M(mvLow8)} lion={{view: 'front', speed: 0.9, head: () => 6}} />,
  '8.16': (p) => <Choices {...p} sel={2} bad={[1, 2]} />,
  '8.17': (p) => <Footage {...p} src="caribou_herd" at={22} />,
  '8.18': (p) => <Choices {...p} sel={3} bad={[1, 2]} />,
  '8.19': [
    [0, (p) => <MovePlate {...p} id="c8_hold" cams={M(mvHold)} lion={{view: 'front', walk: false, blinkAt: [2.4]}} />],
    [0.5, (p) => <Tips {...p} items={['alto e largo', 'occhi negli occhi', 'voce profonda']} />],
  ],
  '8.20': [
    [0, (p) => <Footage {...p} src="brown_bear" at={24} />],
    [0.4, (p) => <MovePlate {...p} id="c8_hold" cams={M(mvHold)} lion={{view: 'front', walk: false, blinkAt: [1.5]}} from={110} />],
  ],
  '8.21': (p) => <Footage {...p} src="lion_male" at={11} s={1.4} cx={1000} cy={420} grade="cold" />,
  '8.22': [
    [0, (p) => <MovePlate {...p} id="c8_stare" cams={M(mvStare)} lion={{view: 'front', walk: false, blinkAt: [1.0]}} from={40} />],
    [0.45, (p) => <Footage {...p} src="caribou_herd" at={14} />],
  ],
  '8.23': (p) => <MovePlate {...p} id="c8_retreat" cams={M(mvRetreat)} lion={{view: 'front', walk: false, blinkAt: [2.0]}} />,
  '8.24': (p) => <MovePlate {...p} id="c8_leave" cams={M(mvLeave)} lion={{view: 'back', speed: 1.2}} />,

  // ---------- Глава 9: исчезновение ----------
  '9.1': [
    [0, (p) => <Plate {...p} id="pad_crane" push={1.1} />],
    [0.45, (p) => <Timeline {...p} marks={[{y: 45000, text: 'sapiens'}, {y: 28000, text: 'Sparta'}, {y: 14000, text: 'ultimi leoni · 14.000'}]} hi={2} />],
  ],
  '9.2': (p) => <Timeline {...p} t={p.t + 3} marks={[{y: 45000, text: 'sapiens'}, {y: 28000, text: 'Sparta'}, {y: 14000, text: 'ultimi leoni · 14.000'}]} hi={2} />,
  '9.3': (p) => <Card {...p} id="C22" />,
  '9.4': [
    [0, (p) => <Card {...p} id="C22" cx={1200} cy={560} s={1.5} />],
    [0.45, (p) => <Footage {...p} src="forest_russia" at={30} />],
  ],
  '9.5': (p) => <Footage {...p} src="caribou_herd" at={50} grade="cold" />,
  '9.6': [
    [0, (p) => <Footage {...p} src="ai_07_hunters_fire" at={4} s={1.5} cx={1350} cy={430} grade="none" />],
    [0.45, (p) => <Card {...p} id="C19" cx={1100} cy={520} s={1.5} />],
  ],
  '9.7': (p) => <Footage {...p} src="ai_10_last_lion" at={0} grade="none" />,
  '9.8': (p) => <MovePlate {...p} id="c9_po" cams={M(mvPo)} nofg grade="dusk" />,
  '9.9': (p) => <Card {...p} id="C6" cx={800} cy={540} s={1.4} />,
  '9.10': (p) => <Footage {...p} src="lion_male" at={3} />,
  '9.11': [
    [0, chauvet(46)],
    [0.5, (p) => <PhotoObj {...p} id="C21" credit="Löwenmensch · foto Chatsam, CC BY-SA 3.0" />],
  ],
  '9.12': (p) => <Card {...p} id="C24" />,
  '9.13': (p) => <MovePlate {...p} id="c1_toward" cams={M(mvToward)} lion={{view: 'front', speed: 1.2, blinkAt: [2.0]}} grade="dusk" />,
};

void cont;
