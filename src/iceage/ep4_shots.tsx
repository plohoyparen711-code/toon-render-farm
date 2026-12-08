// Эпизод 4 (elefanti d'Italia, IT, 12-08): раскадровка по фразам озвучки. Ключ «глава.фраза»; массив = склейки внутри фразы
// [доля фразы, кадр]. Материал: 3D-кадры Blender со слонами (r_*.mp4 / st_*.jpg из ice_age/blender/ep4_sets.py),
// реалистичные ИИ-вставки автора (ai_*), картинки карлика в нашем стиле (I1–I4), фото Любы и Commons (ep4_media.json), карты, инфографика.
import React from 'react';
import {SP, Card, EuroMap, Note, Footage} from './ep3_kit';
import {WeightBars, SizeLine, BigNums, IslandShrink, Cards3, ClimateWave, TimelineK, DailyMenu, HeadCrest, ListN, PhotoFill} from './ep4_infog';
import media from './ep4_media.json';

type Shot = (p: SP) => React.ReactNode;
export type Entry = Shot | [number, Shot][];

// 3D-кадр Blender (свой мир, без цветокоррекции); ИИ-вставка (лёгкий тёплый тон, как в эп.3)
const R = (n: string, at = 0, o: {s?: number; cx?: number; cy?: number; push?: number} = {}): Shot => (p) => <Footage {...p} src={`r_${n}`} at={at} grade="none" push={1.03} {...o} />;
const A = (n: string, at = 0, o: {s?: number; cx?: number; cy?: number; push?: number; grade?: 'warm' | 'cold' | 'none'} = {}): Shot => (p) => <Footage {...p} src={n} at={at} {...o} />;
const C = (id: string, o: {s?: number; cx?: number; cy?: number; push?: number; pan?: [number, number]} = {}): Shot => (p) => <Card {...p} id={id} {...o} />;
// материал с Wikimedia Commons: если в ep4_media.json есть ключ — он, иначе запасной кадр
type Med = {v?: string; p?: string; at?: number; s?: number; cx?: number; cy?: number; portrait?: boolean; credit?: string};
const MD = media as Record<string, Med>;
const CM = (key: string, fb: Shot): Shot => (p) => {
  const m = MD[key];
  if (!m) return fb(p);
  if (m.v) return <Footage {...p} src={m.v} at={m.at ?? 0} s={m.s} cx={m.cx} cy={m.cy} />;
  if (m.portrait) return <PhotoFill {...p} src={`iceage/ep4/photos/${m.p}`} />;
  return <Card {...p} id={`ep4/photos/${m.p}`} s={m.s} cx={m.cx} cy={m.cy} />;
};
const N = (sh: Shot, text: string, at = 0.6, x = 1460, y = 170): Shot => (p) => <g>{sh(p)}<Note x={x} y={y} text={text} t={p.t} at={at} /></g>;

const EUROPE = {lon: 16, lat: 48.5, s: 37};
const ITALY = {lon: 12.6, lat: 42.4, s: 115};
const ITALY_N = {lon: 10.6, lat: 45.1, s: 150};
const ROMA = {lon: 12.38, lat: 41.9, s: 420};
const SICILY = {lon: 14.1, lat: 37.7, s: 230};
const STRAIT = {lon: 15.7, lat: 38.3, s: 520};
const GERMANY = {lon: 11.6, lat: 51.2, s: 210};
const WORLD = {lon: 105, lat: 55, s: 10};
const YAMAL = {lon: 70, lat: 68.5, s: 34};
const WRANGEL = {lon: 181, lat: 71.2, s: 40};
const AEGEAN = {lon: 26.5, lat: 37, s: 170};
const EASTMED = {lon: 27, lat: 33.5, s: 62};
const IBERIA = {lon: -4, lat: 40, s: 105};
// ареал Palaeoloxodon antiquus (упрощённо, lon,-lat): Испания — Англия — Германия — Греция
const ANTIQ = 'M-9,-37 L-9.5,-43.5 L-4.5,-47.5 L-5.5,-50 L-3.5,-53.3 L1.5,-53 L6,-53.6 L11,-54.2 L15,-53.6 L19,-52 L23,-49 L27,-45 L26.5,-41 L23.5,-37 L21,-39.3 L18,-40 L15.5,-38 L12,-37.6 L8,-39 L3,-41.8 L-2,-36.3 Z';
const CHOICES = ['gridare', 'scappare', 'allontanarti piano'];

export const EP4_SHOTS: Record<string, Entry> = {
  // ---------- Глава 1: хук ----------
  '1.1': [
    [0, A('ai_01_rome_forest_aerial', 0)],
    [0.5, (p) => <EuroMap {...p} from={ITALY} to={ROMA} pins={[{n: 'Roma', at: 1.4}]} note={{text: '400.000 anni fa', at: 0.5, x: 420, y: 200}} />],
  ],
  '1.2': [
    [0, R('o_low', 0)],
    [0.41, (p) => <SizeLine {...p} items={[{w: 'human', x: 560, label: 'tu'}, {w: 'antiquus', x: 1220, ruler: '4 m', at: 0.3}]} />],
    [0.71, (p) => <BigNums {...p} items={[{n: '10+ t', s: 'di peso', hi: true}, {n: '3+ m', s: "zanne lunghe come un'auto"}]} />],
  ],
  '1.3': [
    [0, (p) => <EuroMap {...p} from={ITALY} to={SICILY} labels={[{text: 'Sicilia', lon: 14.1, lat: 37.55, at: 1.6, size: 64}]} />],
    [0.42, C('I1_dwarfs_hillside', {pan: [-40, 0]})],
    [0.71, (p) => <SizeLine {...p} items={[{w: 'antiquus', x: 700, ruler: '4 m', at: 0.1}, {w: 'dwarf', x: 1400, ruler: '1 m', at: 0.5}]} />],
  ],
  '1.4': C('I1_dwarfs_hillside', {s: 1.75, cx: 740, cy: 600, push: 1.05}),
  '1.5': [
    [0, (p) => <IslandShrink {...p} stage={0} />],
    [0.23, (p) => <EuroMap {...p} from={ITALY} pins={[{n: 'Milano', at: 0.4}, {n: 'Bologna', at: 0.8}, {n: 'Roma', at: 1.2}]} />],
    [0.43, A('ai_04_neanderthals_lake', 0)],
    [0.63, A('commons/el_mock_charge', 0)],
    [0.82, (p) => <Cards3 {...p} items={CHOICES} sel={0} />],
  ],
  '1.6': C('st_g_wide', {push: 1.06}),
  '1.7': [
    [0, A('ai_10_shepherd_cave', 0, {s: 1.6, cx: 620, cy: 520})],
    [0.55, C('I4_cyclops_skull', {pan: [-30, 0]})],
  ],
  '1.8': [
    [0, C('st_g_skull', {push: 1.05})],
    [0.52, C('st_g_skull', {s: 1.9, cx: 1035, cy: 675, push: 1.04, pan: [0, 0]})],
  ],
  '1.9': C('I4_cyclops_skull', {s: 1.55, cx: 900, cy: 560, push: 1.06, pan: [0, 0]}),

  // ---------- Глава 2: два элефанта Италии ----------
  '2.1': (p) => <EuroMap {...p} from={EUROPE} to={ITALY} />,
  '2.2': (p) => <ClimateWave {...p} />,
  '2.3': (p) => <ClimateWave {...p} warm />,
  '2.4': R('o_rear', 0),
  '2.5': [
    [0, A('ai_01_rome_forest_aerial', 3.9)],
    [0.34, R('o_track', 0)],
    [0.64, N(R('o_wide', 0), 'Palaeoloxodon antiquus', 1.0)],
  ],
  '2.6': (p) => <EuroMap {...p} from={EUROPE} rangePath={ANTIQ} range={0.2}
    labels={[{text: 'Spagna', lon: -4, lat: 40, at: 0.5}, {text: 'Germania', lon: 10.5, lat: 51, at: 1.0}, {text: 'Inghilterra', lon: -0.6, lat: 52.4, at: 1.5, size: 44}, {text: 'Grecia', lon: 22, lat: 39.5, at: 2.0}]} />,
  '2.7': [
    [0, (p) => <EuroMap {...p} from={ITALY} places={[
      {n: 'Toscana', lon: 11.1, lat: 43.4, at: 0.5}, {n: 'Umbria', lon: 12.5, lat: 42.9, at: 1.0, dx: 30}, {n: 'Lazio', lon: 12.8, lat: 41.8, at: 1.5},
      {n: 'Puglia', lon: 16.6, lat: 40.9, at: 2.0}].map((x) => ({...x, kind: 'fossil' as const}))} />],
    [0.45, (p) => <EuroMap {...p} from={{...ITALY, lon: 12.5, lat: 42}} to={ROMA} pins={[{n: 'Roma', at: 1.0}]}
      places={[{n: 'Castel di Guido', lon: 12.27, lat: 41.9, at: 2.4, kind: 'fossil', dx: -330, dy: 14}, {n: 'Ponte Galeria', lon: 12.33, lat: 41.82, at: 3.0, kind: 'fossil', dx: -300, dy: 50}]} />],
  ],
  '2.8': C('st_y_top', {push: 1.06}),
  '2.9': [
    [0, R('y_far', 0)],
    [0.55, N(R('y_rear', 0), 'mammut lanoso', 0.4)],
  ],
  '2.10': A('ai_03_mammoths_po_plain', 0),
  '2.11': [
    [0, (p) => <EuroMap {...p} from={ITALY_N} to={{...ITALY_N, s: 165}} pins={[{n: 'Milano', at: 0.6}, {n: 'Verona', at: 1.2}, {n: 'Bologna', at: 1.8}]} />],
    [0.5, (p) => <SizeLine {...p} items={[{w: 'antiquus', x: 640, label: 'zanne dritte'}, {w: 'mammoth', x: 1340, label: 'mammut lanoso'}]} />],
  ],
  '2.12': R('o_head', 0),
  '2.13': A('ai_02_hippos_river', 0),
  '2.14': [
    [0, A('hippo_river2', 2)],
    [0.3, (p) => <ListN {...p} title="nei boschi caldi d'Italia" items={[{s: 'ippopotami', at: 0.3}, {s: 'rinoceronti delle foreste', at: 3.6}, {s: 'cervi giganti', at: 5.2}, {s: 'uri', at: 6.3}]} />],
  ],
  '2.15': A('commons/el_dust', 20),

  // ---------- Глава 3: насколько большой ----------
  '3.1': R('o_far', 3.5),
  '3.2': (p) => <SizeLine {...p} items={[{w: 'human', x: 560, label: 'tu', ruler: '1,75 m'}, {w: 'african', x: 1180, label: 'elefante africano · 6 t', ruler: '3,2 m', at: 0.8}]} />,
  '3.3': R('o_left', 0),
  '3.4': [
    [0, (p) => <SizeLine {...p} pxm={135} items={[{w: 'human', x: 330}, {w: 'african', x: 860, ruler: '3,2 m', at: 0.1}, {w: 'antiquus', x: 1430, ruler: '4 m', at: 0.6}]} />],
    [0.53, (p) => <BigNums {...p} items={[{n: '4 m', s: 'alla spalla'}, {n: '13 t', s: 'in media', hi: true}]} />],
  ],
  '3.5': (p) => <WeightBars {...p} max={14000} rows={[{label: 'elefante africano', kg: 6000, text: '6 t'}, {label: 'zanne dritte', kg: 13000, text: '13 t', hi: true}, {label: 'camion carico', kg: 13000, text: '13 t'}]} />,
  '3.6': (p) => <SizeLine {...p} pxm={175} gy={940} items={[{w: 'human', x: 620, label: 'tu'}, {w: 'antiquus', x: 1250, at: 0.1}]} />,
  '3.7': (p) => <SizeLine {...p} pxm={105} items={[{w: 'house', x: 560, label: '1° piano'}, {w: 'antiquus', x: 1360, ruler: '4 m', at: 0.4}]} />,
  '3.8': (p) => <DailyMenu {...p} />,
  '3.9': [
    [0, R('s_left', 0)],
    [0.5, (p) => <BigNums {...p} items={[{n: '3+ m', s: 'zanne quasi dritte', hi: true}]} />],
  ],
  '3.10': (p) => <HeadCrest {...p} />,
  '3.11': [
    [0, R('m_mud', 0)],
    [0.5, N(C('ep4/photos/ph_antiquus_skel.jpg'), 'Roma · Elephas antiquus', 0.5)],
  ],
  '3.12': [
    [0, (p) => <EuroMap {...p} from={{...ITALY, lon: 12.5, lat: 42}} to={ROMA} pins={[{n: 'Roma', at: 0.8}]} places={[{n: 'La Polledrara', lon: 12.24, lat: 41.98, at: 2.4, kind: 'fossil', dx: -30, dy: -50}]} />],
    [0.4, CM('polledrara', C('st_m_wide', {s: 1.35, cx: 900, cy: 620}))],
    [0.72, (p) => <BigNums {...p} items={[{n: '330.000', s: 'anni fa'}]} />],
  ],
  '3.13': [
    [0, R('m_low', 2.9)],
    [0.5, CM('polledrara_legs', R('m_left', 0))],
  ],
  '3.14': N(C('st_m_wide', {s: 1.4, cx: 700, cy: 700}), 'utensili di pietra', 0.8),
  '3.15': CM('vultures', R('m_high', 0)),

  // ---------- Глава 4: кто на них охотился ----------
  '4.1': CM('el_real_bull', A('commons/el_bull', 6)),
  '4.2': (p) => <EuroMap {...p} from={EUROPE} to={{lon: 11, lat: 51, s: 70}} labels={[{text: 'Germania', lon: 10, lat: 50.3, at: 1.4, size: 56}]} places={[{n: 'Neumark-Nord', lon: 11.93, lat: 51.33, at: 2.2, kind: 'fossil'}]} />,
  '4.3': [
    [0, (p) => <BigNums {...p} items={[{n: '70+', s: 'elefanti', hi: true}, {n: '125.000', s: 'anni fa'}]} />],
    [0.5, CM('neumark_bones', C('I3_spinagallo_bones', {s: 1.35, cx: 900, cy: 820}))],
  ],
  '4.4': N(C('ep4/photos/ph_geiseltal.jpg', {s: 1.8, cx: 1250, cy: 700, pan: [-20, 0]}), 'segni di taglio', 0.5),
  '4.5': CM('neanderthal', A('ai_04_neanderthals_lake', 3.0, {s: 1.25, cx: 900, cy: 520})),
  '4.6': [
    [0, (p) => <BigNums {...p} items={[{n: '1', s: 'maschio adulto'}, {n: '2.500', s: 'pasti', hi: true}]} />],
    [0.44, (p) => <BigNums {...p} items={[{n: '25', s: 'persone'}, {n: '3 mesi', s: 'di carne', hi: true}]} />],
  ],
  '4.7': (p) => <ListN {...p} title="per non sprecare la carne" items={[{s: 'gruppi grandi', at: 1.6}, {s: 'ben organizzati', at: 3.2}]} mark="check" />,
  '4.8': [
    [0, (p) => <EuroMap {...p} from={ROMA} pins={[{n: 'Roma', at: 0.4}]} places={[{n: 'Castel di Guido', lon: 12.27, lat: 41.9, at: 1.4, kind: 'fossil', dx: -330, dy: 14}]} />],
    [0.35, CM('bone_tools', C('I3_spinagallo_bones', {s: 1.6, cx: 1350, cy: 780}))],
    [0.68, (p) => <BigNums {...p} items={[{n: 'cibo', s: 'carne e grasso'}, {n: 'utensili', s: "materia prima: l'osso", hi: true}]} />],
  ],
  '4.9': A('commons/el_herd2', 12.0),
  '4.10': [
    [0, A('ai_11_bull_branch', 3.9)],
    [0.5, A('commons/el_mock_charge', 7.7)],
  ],
  '4.11': N(R('o_high', 0), 'architetto del paesaggio', 0.5),
  '4.12': A('commons/el_bull', 0),
  '4.13': A('ai_05_matriarch_family', 4.3),
  '4.14': [
    [0, A('ai_06_lions_calf', 0)],
    [0.55, CM('lions_vs_elephants', A('commons/el_dust', 8))],
  ],
  '4.15': [
    [0, A('ai_05_matriarch_family', 0)],
    [0.45, N(A('commons/el_bath', 5), 'la matriarca', 0.5, 460, 170)],
  ],
  '4.16': [
    [0, N(C('ep4/photos/ph_footprints2.jpg'), 'orme fossili', 0.5)],
    [0.45, A('commons/el_herd', 12)],
  ],
  '4.17': R('y_rear', 2.2),

  // ---------- Глава 5: шерстистый мамонт и Люба ----------
  '5.1': N(R('y_head', 0), 'Mammuthus primigenius', 0.8),
  '5.2': (p) => <SizeLine {...p} items={[{w: 'human', x: 380}, {w: 'mammoth', x: 900, ruler: '3 m', label: 'mammut · 6 t', at: 0.3}, {w: 'african', x: 1480, label: 'africano · 6 t', at: 1.6}]} />,
  '5.3': R('y_far', 3.0),
  '5.4': [
    [0, (p) => <ListN {...p} title="contro il gelo" items={[{s: 'orecchie piccole', at: 0.3}, {s: 'coda corta', at: 2.2}, {s: 'grasso fino a 10 cm', at: 3.4}]} mark="check" />],
    [0.55, N(R('y_left', 0, {s: 1.2, cx: 1000, cy: 480}), 'pelo lungo quasi 1 m', 0.6)],
  ],
  '5.5': N(C('lyuba_01'), 'Lyuba', 0.8, 1600),
  '5.6': [
    [0, (p) => <EuroMap {...p} world from={WORLD} to={YAMAL} places={[{n: 'penisola di Jamal', lon: 70, lat: 70, at: 2.6, kind: 'fossil'}]} />],
    [0.45, A('ai_07_lyuba_herder', 0)],
    [0.78, (p) => <BigNums {...p} items={[{n: '1 mese', s: 'di vita'}, {n: '42.000', s: 'anni fa', hi: true}]} />],
  ],
  '5.7': [
    [0, C('lyuba_04', {s: 1.15, cx: 1050, cy: 440})],
    [0.5, C('lyuba_06', {s: 1.15, cx: 920, cy: 430})],
  ],
  '5.8': CM('mammoth_molar', C('st_y_bank', {s: 1.5, cx: 800, cy: 560})),
  '5.9': [
    [0, (p) => <BigNums {...p} items={[{n: '4', s: 'molari alla volta', hi: true}]} />],
    [0.4, CM('mammoth_molar_2', (p) => <BigNums {...p} items={[{n: '= 1 mattone', s: 'ogni molare'}]} />)],
  ],
  '5.10': (p) => <BigNums {...p} items={[{n: '×6', s: 'denti nuovi nella vita', hi: true}]} />,
  '5.11': (p) => <BigNums {...p} items={[{n: '~60 anni', s: "poi l'ultimo dente si consuma", hi: true}]} />,
  '5.12': [
    [0, CM('mammoth_tusk', R('y_mammoth', 0, {s: 1.4, cx: 1150, cy: 600}))],
    [0.5, (p) => <BigNums {...p} items={[{n: '4+ m', s: 'zanne a spirale', hi: true}]} />],
  ],
  '5.13': [
    [0, CM('tusk_rings', C('lyuba_06'))],
    [0.45, (p) => <BigNums {...p} items={[{n: '2×', s: 'il giro della Terra', hi: true}]} />],
  ],
  '5.14': C('st_s_wide', {push: 1.06}),
  '5.15': (p) => <EuroMap {...p} from={EUROPE} to={{lon: 15, lat: 38.5, s: 110}} labels={[{text: 'Sicilia', lon: 14.1, lat: 37.55, at: 3.0}, {text: 'Malta', lon: 14.4, lat: 35.7, at: 4.0, size: 36}, {text: 'Creta', lon: 24.9, lat: 35.1, at: 4.8, size: 40}]} />,

  // ---------- Глава 6: регола островов ----------
  '6.1': A('ai_08_elephants_swim', 0),
  '6.2': CM('el_swim_real', A('commons/el_swim', 0)),
  '6.3': (p) => <EuroMap {...p} from={SICILY} to={STRAIT} shelf={2.6} note={{text: 'mare −120 m', at: 3.2, x: 1500, y: 170}} labels={[{text: 'Calabria', lon: 16.25, lat: 38.7, at: 1.0}, {text: 'Sicilia', lon: 15.0, lat: 37.9, at: 1.6}]} />,
  '6.4': [
    [0, R('s_sea', 0)],
    [0.5, R('s_shore', 0)],
  ],
  '6.5': A('sea_strait', 22, {grade: 'none'}),
  '6.6': (p) => <ListN {...p} items={[{s: 'meno cibo', at: 0.2}, {s: 'meno spazio', at: 0.9}, {s: 'niente grandi predatori', at: 1.5}]} />,
  '6.7': R('s_left', 2.7),
  '6.8': (p) => <BigNums {...p} items={[{n: '200 kg', s: 'di cibo al giorno', hi: true}]} />,
  '6.9': N(C('ep4/photos/ph_falconeri2.jpg'), 'elefante nano · Sicilia', 0.6),
  '6.10': (p) => <IslandShrink {...p} stage={0} />,
  '6.11': N(C('I1_dwarfs_hillside', {s: 1.2, cx: 760, cy: 640}), 'la regola delle isole', 0.4, 960, 160),
  '6.12': [
    [0, N(C('ep4/photos/ph_falconeri_skel.jpg', {s: 1.4, cx: 1000, cy: 640}), 'Palaeoloxodon falconeri', 0.5)],
    [0.5, (p) => <SizeLine {...p} pxm={300} gy={920} items={[{w: 'human', x: 680, label: 'tu'}, {w: 'dwarf', x: 1250, ruler: '1 m', label: '300 kg', at: 0.3}]} />],
  ],
  '6.13': (p) => <BigNums {...p} items={[{n: '< 1 toro', s: '300 kg'}]} />,
  '6.14': [
    [0, (p) => <EuroMap {...p} from={SICILY} to={{lon: 15.0, lat: 37.1, s: 420}} places={[{n: 'grotta di Spinagallo', lon: 15.15, lat: 37.0, at: 1.8, kind: 'fossil', dx: -390, dy: 50}]} labels={[{text: 'Siracusa', lon: 15.45, lat: 37.2, at: 1.2, size: 40}]} />],
    [0.45, N(C('I3_spinagallo_bones', {pan: [-30, 0]}), '100+ elefanti nani', 0.8)],
  ],
  '6.15': [
    [0, (p) => <EuroMap {...p} from={SICILY} places={[{n: 'grotta di Puntali', lon: 13.08, lat: 38.12, at: 1.0, kind: 'fossil'}]} />],
    [0.5, (p) => <BigNums {...p} items={[{n: 'DNA', s: '2021 · grotta di Puntali'}]} />],
  ],
  '6.16': (p) => <IslandShrink {...p} stage={1} />,
  '6.17': A('hippo_river', 2),
  '6.18': [
    [0, (p) => <ListN {...p} items={[{s: 'ippopotami nani', at: 0.6}, {s: 'ghiri grandi come gatti', at: 2.0}, {s: 'un cigno gigante', at: 3.6}]} />],
    [0.7, C('I2_dwarf_swan', {s: 1.45, cx: 1180, cy: 380, pan: [0, 20]})],
  ],
  '6.19': C('I2_dwarf_swan', {s: 1.05, push: 1.05}),
  '6.20': C('st_g_wide', {s: 1.25, cx: 900, cy: 600, pan: [30, 0]}),

  // ---------- Глава 7: циклопы ----------
  '7.1': C('I4_cyclops_skull', {s: 1.2, cx: 1000, cy: 520, pan: [20, 0]}),
  '7.2': C('ep4/photos/ph_elephant_skull_front.jpg', {s: 1.25, cx: 1080, cy: 520}),
  '7.3': N(C('st_g_skull', {s: 1.5, cx: 1035, cy: 640, pan: [0, 0]}), "un'apertura sola", 0.6),
  '7.4': N(C('st_g_skull', {s: 2.1, cx: 1035, cy: 675, pan: [0, 0]}), 'cavità nasale', 0.6),
  '7.5': N(C('st_g_skull', {s: 1.9, cx: 520, cy: 650, pan: [0, 0]}), 'orbita', 0.5, 900, 170),
  '7.6': [
    [0, A('ai_10_shepherd_cave', 3.7, {s: 1.6, cx: 560, cy: 520})],
    [0.55, C('I3_spinagallo_bones', {s: 1.25, cx: 960, cy: 740})],
  ],
  '7.7': A('ai_10_shepherd_cave', 0, {s: 1.9, cx: 520, cy: 380}),
  '7.8': C('I4_cyclops_skull', {s: 1.9, cx: 900, cy: 520, pan: [0, 0]}),
  '7.9': C('I3_spinagallo_bones', {s: 1.8, cx: 700, cy: 860, pan: [40, 0]}),
  '7.10': [
    [0, CM('abel', (p) => <BigNums {...p} items={[{n: '1914', s: 'Othenio Abel'}]} />)],
    [0.4, CM('polyphemus', C('I4_cyclops_skull', {s: 1.1}))],
    [0.72, (p) => <EuroMap {...p} from={SICILY} labels={[{text: 'Sicilia · terra dei Ciclopi', lon: 14.1, lat: 37.5, at: 0.6, size: 56}]} />],
  ],
  '7.11': C('ep4/photos/ph_spinagallo.jpg', {push: 1.06}),
  '7.12': [
    [0, CM('empedocles', (p) => <BigNums {...p} items={[{n: 'V sec. a.C.', s: 'Empedocle'}]} />)],
    [0.45, A('sicily_coast', 0, {grade: 'none'})],
  ],
  '7.13': (p) => <PhotoFill {...p} src="iceage/ep4/photos/ph_cyclops_skull.jpg" />,
  '7.14': [
    [0, CM('polyphemus_2', C('I4_cyclops_skull', {s: 1.4, cx: 1400, cy: 400}))],
    [0.5, C('I1_dwarfs_hillside', {s: 1.5, cx: 600, cy: 640, pan: [0, 0]})],
  ],
  '7.15': R('o_pass', 0),

  // ---------- Глава 8: встреча в лесу ----------
  '8.1': A('oak_forest2', 0),
  '8.2': N(A('oak_forest2', 1.3), 'Roma · 400.000 anni fa', 0.5),
  '8.3': A('oak_forest', 0),
  '8.4': A('ai_11_bull_branch', 0),
  '8.5': [
    [0, R('o_approach', 1.85)],
    [0.5, (p) => <SizeLine {...p} pxm={175} gy={940} items={[{w: 'human', x: 620, label: 'tu'}, {w: 'antiquus', x: 1250, ruler: '4 m', at: 0.2}]} />],
  ],
  '8.6': A('commons/el_bull', 11),
  '8.7': R('o_head', 4.2, {s: 1.3, cx: 1000, cy: 480}),
  '8.8': (p) => <Cards3 {...p} items={CHOICES} sel={0} />,
  '8.9': (p) => <Cards3 {...p} items={CHOICES} sel={1} />,
  '8.10': A('commons/el_mock_charge', 17),
  '8.11': (p) => <Cards3 {...p} items={CHOICES} sel={1} bad={[1]} />,
  '8.12': R('o_feet', 0),
  '8.13': [
    [0, A('ai_12_mock_charge', 4.5)],
    [0.5, N(A('commons/el_bull', 18), '13 t', 0.4)],
  ],
  '8.14': (p) => <Cards3 {...p} items={CHOICES} sel={2} bad={[1]} />,
  '8.15': A('oak_forest', 16),
  '8.16': (p) => <Cards3 {...p} items={CHOICES} sel={2} bad={[1, 2]} />,
  '8.17': [
    [0, (p) => <BigNums {...p} items={[{n: '30+ km/h', s: 'nel bosco', hi: true}]} />],
    [0.5, R('o_far', 0)],
  ],
  '8.18': (p) => <Cards3 {...p} items={CHOICES} sel={3} bad={[1, 2]} />,
  '8.19': [
    [0, (p) => <Cards3 {...p} items={CHOICES} sel={3} bad={[1, 2]} good={3} />],
    [0.3, (p) => <ListN {...p} title="scelta 3" mark="check" items={[{s: 'resta calmo', at: 0.2}, {s: 'non guardarlo fisso', at: 0.9}, {s: 'allontanarti piano', at: 2.0}, {s: 'un ostacolo tra voi', at: 3.4}]} />],
  ],
  '8.20': N(A('ai_12_mock_charge', 0), 'finta carica', 0.6),
  '8.21': (p) => <ListN {...p} title="carica vera" items={[{s: 'orecchie abbassate', at: 0.4}, {s: 'proboscide arrotolata', at: 1.6}]} />,
  '8.22': A('oak_forest', 8),
  '8.23': R('o_left', 3.0),
  '8.24': R('o_wide', 4.5),
  '8.25': A('commons/el_mock_charge', 3.0),

  // ---------- Глава 9: вымирание ----------
  '9.1': A('wrangel', 92, {grade: 'cold'}),
  '9.2': [
    [0, (p) => <TimelineK {...p} y0={120000} y1={0} ticks={[120000, 80000, 40000, 0]} marks={[{y: 40000, text: 'zanne dritte · 40.000', at: 0.8}]} hi={[0]} />],
    [0.5, (p) => <EuroMap {...p} from={EUROPE} to={IBERIA} rangePath={ANTIQ} range={0} labels={[{text: 'penisola iberica', lon: -4, lat: 40, at: 1.6, size: 52}]} />],
  ],
  '9.3': [
    [0, A('tundra_river', 196, {grade: 'cold'})],
    [0.5, A('tundra_river', 125, {grade: 'cold'})],
  ],
  '9.4': A('ai_04_neanderthals_lake', 0, {s: 1.4, cx: 1250, cy: 560}),
  '9.5': (p) => <Cards3 {...p} items={['clima', 'caccia', 'entrambe']} sel={0} nums={false} />,
  '9.6': (p) => <Cards3 {...p} items={['clima', 'caccia', 'entrambe']} sel={1} nums={false} />,
  '9.7': [
    [0, (p) => <Cards3 {...p} items={['clima', 'caccia', 'entrambe']} sel={2} nums={false} />],
    [0.45, (p) => <BigNums {...p} items={[{n: '1', s: 'cucciolo'}, {n: '4–5 anni', s: 'tra un parto e l’altro', hi: true}]} />],
  ],
  '9.8': (p) => <Cards3 {...p} items={['clima', 'caccia', 'entrambe']} sel={3} good={3} nums={false} />,
  '9.9': C('ep4/photos/ph_falconeri_skel.jpg', {s: 1.5, cx: 700, cy: 560}),
  '9.10': C('st_y_top', {s: 1.25, cx: 1200, cy: 560, pan: [30, 0]}),
  '9.11': [
    [0, (p) => <EuroMap {...p} world from={WORLD} to={{lon: 164, lat: 69, s: 130}} places={[{n: 'isola di Wrangel', lon: 180.5, lat: 71.3, at: 2.4, kind: 'fossil', dx: -330, dy: 14}]} />],
    [0.52, A('ai_13_wrangel_last', 0)],
  ],
  '9.12': (p) => <EuroMap {...p} from={EASTMED} to={AEGEAN} places={[{n: 'Tilos', lon: 27.38, lat: 36.43, at: 2.4, kind: 'fossil'}]} />,
  '9.13': [
    [0, CM('giza', (p) => <EuroMap {...p} from={EASTMED} places={[{n: 'Giza', lon: 31.13, lat: 29.98, at: 0.6, kind: 'city'}]} />)],
    [0.45, (p) => <TimelineK {...p} y0={6000} y1={0} ticks={[6000, 4000, 2000, 0]} marks={[{y: 4500, text: 'piramidi di Giza', at: 0.4}, {y: 4000, text: 'ultimi mammut ed elefanti nani', at: 1.2}]} hi={[1]} />],
  ],
  '9.14': [
    [0, A('ai_13_wrangel_last', 3.7)],
    [0.4, C('I4_cyclops_skull', {s: 1.12, push: 1.05})],
    [0.72, C('I1_dwarfs_hillside', {s: 1.2, cx: 1200, cy: 600})],
  ],
};
