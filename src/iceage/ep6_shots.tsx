// Эпизод 6 (orso delle caverne, IT, 12-11): раскадровка по фразам озвучки. Ключ «глава.фраза»; массив = склейки внутри фразы [доля фразы, кадр].
// BL — 3D-кадры Blender (ep6_sets.py, SHOT=...): пока клипов нет — средний кадр-стоп (public/iceage/ep6/bl/<k>.png), потом mp4.
// AI — вставки автора (3 шт., ещё не сгенерированы → заглушка), PHO — фото Commons, DOC — документальная съёмка.
import React from 'react';
import {staticFile} from 'remotion';
import {SP, EuroMap, Footage} from './ep3_kit';
import {BigStat, Bars, Timeline, Choices, ChapterCard, Lower, Slate, DotField, SvgImage, Mark} from './ep5_infog';
import {Exhibit} from './ep5_schemes';
import {BearSizes, SkullFocus, JawCompare, Promise3, BodyDiet, HibCalendar, BoneLayers, Pharmacy, StoneChest, CutMarks, LionInDen, OchreBears, FootMap, GapTime, PopDecline, SpecGen} from './ep6_schemes';
import BL_READY from './ep6_bl_ready.json';

type Shot = (p: SP) => React.ReactNode;
export type Entry = Shot | [number, Shot][];

// ep6_bl_ready.json: {шот: длина клипа, с}. Кусок не выходит за конец клипа: сдвигаем начало, а если фраза длиннее клипа — замедляем (rate < 1)
const READY = BL_READY as Record<string, number>;
// 3D: клип, если отрендерен; иначе стоп-кадр середины. at — с какой секунды клипа начинать (разные куски одного плана в разных местах)
// рабочее окно клипа [с, по]: в начале b_hallin камера ещё в стене, в конце b_bones_2 упирается в сталагмит
const TRIM: Record<string, [number, number]> = {d_lion_2: [2.0, 99], b_hallin: [0.8, 99], b_bones_2: [0, 4.4]};
const BL = (k: string, at = 0): Shot => (p) => {
  const [t0, t1] = TRIM[k] ?? [0, 99], L = READY[k] ? Math.min(READY[k], t1) - t0 : 0;
  if (!L) return <g><rect width={1920} height={1080} fill="#000" /><SvgImage href={staticFile(`iceage/ep6/bl/${k}.png`)} x={0} y={0} width={1920} height={1080} preserveAspectRatio="xMidYMid slice" /></g>;
  const need = p.d + 0.15, rate = need > L ? Math.max(0.5, L / need) : 1, a = rate < 1 ? 0 : Math.min(at, Math.max(0, L - need));
  return <Footage {...p} src={`/iceage/ep6/bl/${k}`} at={t0 + a} s={1} push={1} grade="none" rate={rate} />;
};
const DOC = (n: string, at = 0, o: {s?: number; cx?: number; cy?: number; push?: number} = {}): Shot => (p) => <Footage {...p} src={`/iceage/footage/${n}`} at={at} grade="none" {...o} />;
// хроника из библиотеки эп. 2 (медведи): разные сюжеты вместо пяти «медведей в реке»
const DOC2 = (n: string, at = 0): Shot => (p) => <Footage {...p} src={`/iceage/ep2/footage/${n}`} at={at} grade="none" />;
const PHO = (f: string, sw: number, sh: number, o: {crop?: [number, number, number, number]; cap?: string; credit?: string; mute?: boolean} = {}): Shot => (p) => <Exhibit {...p} src={`iceage/ep6/photos/${f}`} sw={sw} sh={sh} {...o} />;
// фото Commons: [ширина, высота, автор · лицензия] (полный список — ice_age/ep6_photo_credits.md)
const PHOTOS: Record<string, [number, number, string]> = {
  skeleton_cave: [1920, 1453, 'Daderot · CC0'], skeleton_slo: [1920, 1336, 'Szilas · CC0'], engraving_1863: [1920, 1074, 'Biblioteca Univ. Sevilla · CC BY 2.0'],
  skull_mnhn: [1920, 1511, 'Jebulon · CC0'], skull_pd: [1920, 1440, 'Altaipanther · Public domain'], toirano_hall: [1920, 1280, 'Cristian Buda · CC BY-SA 4.0'],
  toirano_floor: [1920, 1280, 'Cristian Buda · CC BY-SA 4.0'], toirano_hall2: [1920, 1280, 'Cristian Buda · CC BY-SA 4.0'], drachen_inside: [1920, 1280, 'Schreckgespenst · CC BY-SA 4.0'],
  drachen_portal: [1920, 2880, 'Schreckgespenst · CC BY-SA 4.0'], jaw_romania: [1920, 1005, 'James St. John · CC BY 2.0'], chauvet_skull: [1920, 1280, 'Claude Valette · CC BY-SA 4.0'],
  marsicano_face: [1920, 1280, 'Marco Tersigni · CC BY 2.0'], marsicano_wood: [1920, 1280, 'Alastar 07 · CC BY-SA 4.0'], baerenschliff: [1875, 2500, 'Thilo Parg · CC BY-SA 3.0'],
};
const F = (k: string, cap: string, o: {crop?: [number, number, number, number]; mute?: boolean} = {}): Shot => PHO(`${k}.jpg`, PHOTOS[k][0], PHOTOS[k][1], {cap, credit: PHOTOS[k][2], ...o});
const AI = (text: string): Shot => (p) => <Slate {...p} kind="AI" text={text} />;
// ИИ-вставки (сгенерированы автором, 8 с, 24 fps). В ai_03 в левом нижнем углу надпись «18 fps» → кадрируем
const AIV = (n: string, at = 0, o: {s?: number; cx?: number; cy?: number} = {}): Shot => (p) => <Footage {...p} src={n} at={at} grade="none" {...o} />;
const MINERS = {s: 1.15, cx: 990, cy: 520};   // кадрирование: «18 fps» и скруглённая рамка за краем
const PH = (text: string): Shot => (p) => <Slate {...p} kind="FOTO" text={text} />;
const Over = (sh: Shot, ov: (p: SP) => React.ReactNode): Shot => (p) => <g>{sh(p)}{ov(p)}</g>;
const CH = (n: number, title: string): Shot => (p) => <ChapterCard {...p} n={n} title={title} />;
const Dark = (sh: Shot, o = 0.55): Shot => Over(sh, () => <rect width={1920} height={1080} fill="#000" opacity={o} />);

const poly = (pts: [number, number][]) => 'M' + pts.map(([lo, la]) => `${lo},${-la}`).join(' L') + ' Z';
// ареал Ursus spelaeus (упрощённо): север Испании — Франция — Альпы — Италия — Балканы — Карпаты — Кавказ — Урал
const R_CAVE = poly([[-8, 43.3], [-3, 43.6], [1, 44.5], [-1, 47.5], [3, 50.5], [8, 52], [14, 52.5], [20, 51.5], [27, 52], [35, 54], [45, 56], [55, 58], [59, 56], [57, 52],
  [48, 47], [42, 43], [36, 44.5], [30, 45], [27, 42.5], [23, 40], [20, 41], [18, 42.5], [16, 41], [17, 39.5], [15.6, 38], [12.5, 41.5], [10, 43.5], [7.5, 43.8], [3, 42.4], [0, 42.4], [-4, 42.6]]);
const EU = {lon: 22, lat: 49, s: 17};
const ITALY = {lon: 12.4, lat: 43.2, s: 105};
const LIG = {lon: 8.2, lat: 44.15, s: 900};
const ALPS = {lon: 11.5, lat: 46.5, s: 70};
const CAVES = ([['Toirano', 8.2, 44.13], ['Pocala', 13.7, 45.75], ['', 11.0, 43.8], ['', 13.6, 42.2], ['', 11.3, 46.4]] as [string, number, number][])
  .map(([n, lon, lat], i) => ({n: '', lon, lat, at: 0.4 + i * 0.8, kind: 'fossil' as const}));
const CAVE_LBL = [{text: 'Liguria', lon: 6.2, lat: 43.2, at: 2.0}, {text: 'Carso', lon: 14.6, lat: 46.4, at: 1.2}, {text: 'Toscana', lon: 9.6, lat: 43.0, at: 2.8},
  {text: 'Appennino', lon: 14.6, lat: 42.4, at: 3.6}, {text: 'Alpi', lon: 10.0, lat: 46.9, at: 4.4}];
const pin = (n: string, lon: number, lat: number, at = 0.6, dx = 0, dy = 0) => ({places: [{n: '', lon, lat, at, kind: 'fossil' as const}], labels: [{text: n, lon: lon + dx, lat: lat + dy, at: at + 0.3}]});

const CHO = ['SCAPPARE CORRENDO', 'RESTARE IMMOBILE AL BUIO', 'INDIETREGGIARE CON LA TORCIA'];

export const EP6_SHOTS: Record<string, Entry> = {
  // ---------- Глава 1: хук — дети в пещере Бàсура ----------
  '1.1': [[0, Over(BL('w_wide'), (p) => <Lower t={p.t} kicker="LIGURIA" big="14.000 anni fa" at={0.6} />)], [0.55, (p) => <EuroMap {...p} from={ITALY} to={LIG} ice={false} {...pin('Toirano', 8.2, 44.13, 1.6, 0.05, 0.03)} />]],
  '1.2': [[0, AIV('ai_01_family_torches', 0)], [0.5, BL('b_kids')]],
  '1.3': [[0, BL('b_crawl')], [0.6, BL('b_hallin')]],
  '1.4': BL('b_bones'),
  '1.5': [[0, BL('g_skull')], [0.5, (p) => <SkullFocus {...p} mode="size" />]],
  '1.6': [[0, BL('b_prints')], [0.55, F('baerenschliff', 'ROCCIA LEVIGATA DAGLI ORSI')]],
  '1.7': [[0, (p) => <EuroMap {...p} from={LIG} ice={false} {...pin('Bàsura · Toirano', 8.2, 44.13, 0.3, 0.05, 0.03)} />], [0.55, F('toirano_hall', 'GROTTE DI TOIRANO')]],
  '1.8': [[0, Over(BL('s_low'), (p) => <Lower t={p.t} kicker="ORSO DELLE CAVERNE" at={0.8} />)]],
  '1.9': (p) => <Promise3 {...p} />,
  '1.10': BL('b_hall', 2),
  '1.11': BL('d_pov'),
  '1.12': Dark(BL('b_hallin_2', 3), 0.35),
  '1.13': Over(F('skeleton_slo', 'IL PADRONE DELLA GROTTA'), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.9, Math.max(0, (p.t - p.d + 1.4) / 1.4))} />),

  // ---------- Глава 2: кто он и какой большой ----------
  '2.1': [[0, CH(2, 'IL PADRONE DELLA GROTTA')], [0.45, Over(BL('s_wide'), (p) => <Lower t={p.t} kicker="NOME SCIENTIFICO" big="Ursus spelaeus" at={0.4} />)]],
  '2.2': (p) => <EuroMap {...p} world from={EU} rangePath={R_CAVE} range={0.4} ice={false} />,
  '2.3': (p) => <EuroMap {...p} world from={EU} to={ITALY} rangePath={R_CAVE} range={-3} ice={false} />,
  '2.4': (p) => <EuroMap {...p} from={ITALY} ice={false} places={CAVES} labels={CAVE_LBL} />,
  '2.5': [[0, (p) => <EuroMap {...p} from={ITALY} to={{lon: 13.7, lat: 45.75, s: 420}} ice={false} {...pin('Grotta Pocala', 13.7, 45.75, 1.8, 0.1, 0.06)} />],
    [0.55, (p) => <BigStat {...p} title="GROTTA POCALA · TRIESTE" items={[{n: 100, suf: '+', lab: 'INDIVIDUI', hi: true}]} />]],
  '2.6': [[0, BL('a_wide')], [0.5, BL('s_mouth')]],
  '2.7': BL('s_low_2', 3),
  '2.8': (p) => <BearSizes {...p} mode="compare" />,
  '2.9': (p) => <BearSizes {...p} mode="kg" title="UN MASCHIO ADULTO" />,
  '2.10': (p) => <BearSizes {...p} mode="stand" />,
  '2.11': [[0, (p) => <SkullFocus {...p} mode="name" />], [0.4, (p) => <SkullFocus {...p} mode="dome" />]],
  '2.12': [[0, F('marsicano_wood', 'ORSO MARSICANO · ABRUZZO')], [0.45, (p) => <BearSizes {...p} mode="kg" />]],
  '2.13': (p) => <BearSizes {...p} mode="double" title="IL DOPPIO" />,
  '2.14': [[0, F('skeleton_slo', 'SCHELETRO · MUSEO NAZIONALE DELLA SLOVENIA')], [0.55, BL('s_eat')]],
  '2.15': BL('s_low', 5),
  '2.16': (p) => <BearSizes {...p} mode="sex" />,
  '2.17': F('skull_mnhn', 'CRANIO DI ORSO DELLE CAVERNE'),
  '2.18': (p) => <SkullFocus {...p} mode="teeth" title="NON SERVIVANO PER CACCIARE" />,
  '2.19': Over(BL('s_mouth_2', 3), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.9, Math.max(0, (p.t - p.d + 1.2) / 1.2))} />),

  // ---------- Глава 3: зубы и растения ----------
  '3.1': [[0, CH(3, 'UN GIGANTE VEGETARIANO')], [0.5, (p) => <JawCompare {...p} stage={0} />]],
  '3.2': (p) => <JawCompare {...p} stage={1} />,
  '3.3': (p) => <JawCompare {...p} stage={2} />,
  '3.4': (p) => <JawCompare {...p} stage={3} />,
  '3.5': BL('s_eat_2', 1),
  '3.6': (p) => <JawCompare {...p} stage={4} />,
  '3.7': BL('s_eat', 2.5),
  '3.8': [[0, F('jaw_romania', 'MANDIBOLA · MOLARI CONSUMATI')], [0.5, BL('w_low')]],
  '3.9': [[0, F('skull_pd', 'LA CHIMICA DELLE OSSA', {mute: true, crop: [0, 0, 1680, 1290]})], [0.5, (p) => <Bars {...p} title="CHE COSA MANGIAVA" rows={[{lab: 'PIANTE', v: 90, hi: true, txt: '≈ 90 %'}, {lab: 'CARNE', v: 10, txt: '≈ 10 %'}]} max={100} />]],
  '3.10': BL('s_eat_2', 4),
  '3.11': (p) => <BodyDiet {...p} />,
  '3.12': BL('s_wide', 2),
  '3.13': (p) => <BigStat {...p} title="OGNI GIORNO" items={[{n: 40, pre: '', suf: ' kg', lab: 'DI VEGETALI · PER MESI', hi: true}]} />,
  '3.14': BL('s_low_2', 1),
  '3.15': (p) => <EuroMap {...p} world from={{lon: 24, lat: 46, s: 40}} ice={false} {...pin('Romania', 22.5, 45.2, 0.5, 0.6, 0.6)} note={{text: 'MOLTA CARNE', at: 1.4, x: 990, y: 470}} />,
  '3.16': DOC('20_grizzly_alaska', 3),
  '3.17': (p) => <BodyDiet {...p} panda />,
  '3.18': BL('a_stream'),
  '3.19': [[0, BL('s_wide', 4)], [0.5, BL('s_eat', 3)]],
  '3.20': BL('w_wide_2', 2),
  '3.21': Dark(BL('w_mouth', 1), 0.3),

  // ---------- Глава 4: спячка и кладбище медведей ----------
  '4.1': [[0, CH(4, 'IL LETARGO')], [0.45, BL('w_mouth_2')]],
  '4.2': [[0, BL('w_mouth_3', 4)], [0.5, BL('d_side', 1)]],
  '4.3': (p) => <HibCalendar {...p} />,
  '4.4': (p) => <HibCalendar {...p} cub title="NEL BUIO NASCONO I CUCCIOLI" />,
  '4.5': BL('w_cubs'),
  '4.6': BL('w_wide', 4),
  '4.7': BL('g_piles_2', 2),
  '4.8': [[0, BL('b_bones_2', 2)], [0.5, (p) => <BoneLayers {...p} />]],
  '4.9': (p) => <BoneLayers {...p} title="PER MIGLIAIA DI ANNI" from={5} />,
  '4.10': BL('g_piles'),
  '4.11': [[0, F('baerenschliff', 'BÄRENSCHLIFF · LUCIDA COME VETRO', {crop: [0, 500, 1875, 1400]})], [0.55, BL('b_hall_2', 4)]],
  '4.12': Over(BL('b_bones', 3), (p) => <Lower t={p.t} kicker="GROTTA DELLA BÀSURA · TOIRANO" at={0.4} />),
  '4.13': Over(BL('b_hall', 1), (p) => <Lower t={p.t} kicker="IL CIMITERO DEGLI ORSI" at={0.2} />),
  '4.14': F('toirano_hall2', 'GROTTE DI TOIRANO · OGGI'),
  '4.15': Over(BL('g_wide'), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.9, Math.max(0, (p.t - p.d + 1.4) / 1.4))} />),

  // ---------- Глава 5: кости дракона ----------
  '5.1': [[0, CH(5, 'LE OSSA DI DRAGO')]],
  '5.2': BL('b_kids', 1),
  '5.3': BL('b_bones_2', 4),
  '5.4': Dark(BL('b_crawl_2', 3), 0.25),
  '5.5': BL('g_wide', 1),
  '5.6': [[0, AIV('ai_02_peasant_skull', 0)], [0.55, BL('g_skull_2', 1)]],
  '5.7': (p) => <SkullFocus {...p} mode="size" title="NESSUNO HA MAI VISTO UN ORSO COSÌ" />,
  '5.8': BL('s_mouth_2', 2),
  '5.9': BL('g_skull', 3),
  '5.10': (p) => <SkullFocus {...p} mode="dragon" />,
  '5.11': [[0, (p) => <EuroMap {...p} from={ALPS} to={{lon: 15.37, lat: 47.33, s: 260}} ice={false} {...pin('Mixnitz', 15.37, 47.33, 1.8, 0.1, 0.05)} />], [0.5, F('drachen_portal', 'DRACHENHÖHLE · MIXNITZ')]],
  '5.12': [[0, F('drachen_inside', 'DRACHENHÖHLE · OGGI')], [0.5, BL('g_wide', 3)]],
  '5.13': BL('g_piles', 3),
  '5.14': (p) => <Pharmacy {...p} />,
  '5.15': F('skeleton_cave', 'OSSA CREDUTE DI DRAGO', {mute: true}),
  '5.16': [[0, (p) => <BigStat {...p} title="DRACHENHÖHLE · DOPO LA GUERRA" items={[{n: 1920, year: true, lab: 'LA GROTTA DIVENTA UNA MINIERA', hi: true}]} />],
    [0.5, AIV('ai_03_miners_bones', 0, MINERS)]],
  '5.17': (p) => <DotField {...p} big title="DAL FANGO DELLA DRACHENHÖHLE" per={500} rows={[{lab: 'ORSI DELLE CAVERNE', n: 30000, hi: true, plus: true}]} />,
  '5.18': AIV('ai_03_miners_bones', 4, MINERS),
  '5.19': [[0, F('engraving_1863', 'URSUS SPELAEUS · INCISIONE OTTOCENTESCA')], [0.45, Over(BL('g_skull_2', 2), (p) => <Lower t={p.t} kicker="JOHANN CHRISTIAN ROSENMÜLLER · 1794" big="Ursus spelaeus" at={0.5} />)]],
  '5.20': BL('g_piles_2', 4),
  '5.21': BL('s_mouth', 2),
  '5.22': Over(BL('w_mouth', 3), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.9, Math.max(0, (p.t - p.d + 1.4) / 1.4))} />),

  // ---------- Глава 6: культ дell'orso? ----------
  '6.1': [[0, CH(6, "IL CULTO DELL'ORSO?")], [0.4, (p) => <EuroMap {...p} from={ALPS} to={{lon: 9.45, lat: 46.97, s: 260}} ice={false} {...pin('Drachenloch', 9.45, 46.97, 1.8, 0.1, 0.05)} />]],
  '6.2': (p) => <StoneChest {...p} mode="altar" />,
  '6.3': (p) => <StoneChest {...p} mode="altar" />,
  '6.4': (p) => <BigStat {...p} title="SECONDO BÄCHLER" items={[{n: 1, pre: 'N.', lab: 'IL PRIMO CULTO RELIGIOSO DELLA STORIA', hi: true}]} />,
  '6.5': (p) => <BigStat {...p} title="DRACHENLOCH" items={[{n: 1923, year: true, lab: 'LA NOTIZIA FA IL GIRO DEL MONDO', hi: true}]} />,
  '6.6': (p) => <StoneChest {...p} mode="doubt" />,
  '6.7': (p) => <StoneChest {...p} mode="doubt" />,
  '6.8': BL('g_piles_2', 1),
  '6.9': BL('b_hall_2', 5),
  '6.10': [[0, (p) => <EuroMap {...p} from={{lon: 3, lat: 46, s: 40}} to={{lon: 4.41, lat: 44.39, s: 260}} ice={false} {...pin('Chauvet', 4.41, 44.39, 1.6, 0.1, 0.05)} />], [0.5, F('chauvet_skull', 'CHAUVET (REPLICA) · UN CRANIO SU UN MASSO')]],
  '6.11': (p) => <OchreBears {...p} />,
  '6.12': BL('d_head'),
  '6.13': BL('s_mouth_2', 4),
  '6.14': BL('s_low', 2),
  '6.15': BL('w_wide_2', 3),

  // ---------- Глава 7: соседи по пещере + сцена встречи ----------
  '7.1': [[0, CH(7, 'LA STESSA GROTTA')], [0.45, BL('s_mouth', 1)]],
  '7.2': BL('w_mouth_2', 2),
  '7.3': F('toirano_hall', 'LE STESSE GROTTE · BÀSURA', {crop: [300, 100, 1400, 1000]}),
  '7.4': (p) => <CutMarks {...p} />,
  '7.5': BL('w_mouth_3', 1),
  '7.6': (p) => <LionInDen {...p} chip={false} />,
  '7.7': (p) => <LionInDen {...p} />,
  '7.8': BL('d_lion'),
  '7.9': BL('d_lion_2'),
  '7.10': Over(BL('w_wide', 1), (p) => <Lower t={p.t} kicker="40.000 ANNI FA" at={0.4} />),
  '7.11': BL('w_mouth_3', 5),
  '7.12': BL('d_walk'),
  '7.13': BL('d_pov', 1),
  '7.14': BL('d_side_2'),
  '7.15': BL('d_eye', 0.6),
  '7.16': (p) => <Choices {...p} active={-1} items={CHO} />,
  '7.17': (p) => <Choices {...p} active={0} items={CHO} />,
  '7.18': (p) => <Choices {...p} active={1} items={CHO} />,
  '7.19': (p) => <Choices {...p} active={2} items={CHO} />,
  '7.20': BL('d_low'),
  '7.21': Over(BL('d_pov_2', 3), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.9, Math.max(0, (p.t - p.d + 1.2) / 1.2))} />),

  // ---------- Глава 8: разбор выборов ----------
  '8.1': (p) => <Choices {...p} active={0} verdict="no" items={CHO} />,
  '8.2': DOC('20_grizzly_alaska', 14),
  '8.3': (p) => <Choices {...p} active={1} verdict="no" items={CHO} />,
  '8.4': Dark(BL('d_pov_2', 2), 0.55),   // 12-11: было 0.82 — 3,5 с почти чёрного экрана
  '8.5': (p) => <Choices {...p} active={2} verdict="yes" items={CHO} />,
  '8.6': BL('d_back'),
  '8.7': BL('d_retreat'),
  '8.8': (p) => <BearSizes {...p} mode="kg" title="ERBIVORO, MA DI MEZZA TONNELLATA" />,
  '8.9': DOC('12_bison_herd', 2),
  '8.10': BL('s_low_2', 4),
  '8.11': Over(BL('a_stream_2', 3), (p) => <Lower t={p.t} kicker="SE INCONTRI UN ORSO" big="Spazio e una via di fuga" at={0.5} />),
  '8.12': [[0, DOC2('grizzly_cubs_grass', 1)], [0.5, (p) => <BigStat {...p} title="QUANDO AVVENGONO GLI INCIDENTI" items={[{n: 1, lab: 'SORPRESO DA VICINO', hi: true}, {n: 2, lab: 'PROTEGGE I CUCCIOLI', hi: true}, {n: 3, lab: 'SI SENTE IN TRAPPOLA', hi: true}]} />]],
  '8.13': BL('d_exit'),
  '8.14': BL('b_crawl', 1),
  '8.15': Over(BL('b_hallin', 1), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.9, Math.max(0, (p.t - p.d + 1.2) / 1.2))} />),

  // ---------- Глава 9: следы Бàсуры ----------
  '9.1': [[0, CH(9, 'LE IMPRONTE DELLA BÀSURA')], [0.45, BL('b_prints', 1)]],
  '9.2': [[0, F('toirano_floor', 'BÀSURA · IL FANGO DELLE IMPRONTE')], [0.5, BL('b_bones_2', 1)]],
  '9.3': (p) => <FootMap {...p} stage={1} />,
  '9.4': BL('b_kids', 2),
  '9.5': (p) => <FootMap {...p} stage={1} />,
  '9.6': [[0, AIV('ai_01_family_torches', 4.6)], [0.38, (p) => <FootMap {...p} stage={2} />]],
  '9.7': (p) => <BigStat {...p} title="IMPRONTE DI PERSONE CHE STRISCIANO" items={[{n: 1, pre: 'N.', lab: 'PRIMA SCOPERTA AL MONDO', hi: true}]} />,
  '9.8': (p) => <FootMap {...p} stage={3} />,
  '9.9': (p) => <FootMap {...p} stage={4} />,
  '9.10': BL('b_hall', 4),
  '9.11': (p) => <FootMap {...p} stage={5} />,
  '9.12': BL('b_crawl_2', 4),
  '9.13': (p) => <FootMap {...p} stage={6} />,
  '9.14': BL('b_bones', 5),
  '9.15': BL('b_hallin_2', 2),
  '9.16': (p) => <GapTime {...p} />,
  '9.17': Dark(BL('b_crawl', 5), 0.4),
  '9.18': BL('b_hall_2', 6),
  '9.19': F('skull_mnhn', 'CRANIO DI ORSO DELLE CAVERNE'),

  // ---------- Глава 10: почему исчез, наследство ----------
  '10.1': [[0, CH(10, "L'ULTIMO INVERNO")], [0.45, BL('w_wide_2', 5)]],
  '10.2': (p) => <Timeline {...p} title="ESTINZIONE" from={-40000} to={-10000} unit="ANNI FA" ev={[{y: -40000, lab: 'NEANDERTHAL E ORSI'}, {y: -26000, lab: 'IL FREDDO PIÙ INTENSO'}, {y: -24000, lab: "ULTIMI ORSI DELLE CAVERNE", hi: true}, {y: -14000, lab: 'BAMBINI NELLA BÀSURA'}]} />,
  '10.3': BL('w_low_2', 4),
  '10.4': (p) => <PopDecline {...p} title="MENO PIANTE, MENO ORSI" />,
  '10.5': DOC2('grizzly_lake', 33),
  '10.6': (p) => <SpecGen {...p} />,
  '10.7': DOC('27_limestone_cave', 2),
  '10.8': Over(BL('w_low_2', 1), (p) => <Lower t={p.t} kicker="IL DNA ANTICO" big="Un declino durato millenni" at={0.4} />),
  '10.9': BL('w_mouth', 6),
  '10.10': BL('a_wide', 1),
  '10.11': (p) => <BigStat {...p} title="2018 · DNA ANTICO" items={[{n: 2, pre: '≤', suf: ' %', lab: 'DNA DI ORSO DELLE CAVERNE NEGLI ORSI BRUNI', hi: true, dec: 0}]} />,
  '10.12': (p) => <BigStat {...p} title="COME IN NOI" items={[{n: 2, pre: '≤', suf: ' %', lab: 'ORSI BRUNI', hi: true}, {n: 2, pre: '≈', suf: ' %', lab: 'NEANDERTHAL IN NOI'}]} />,
  '10.13': BL('a_stream', 1),
  '10.14': DOC2('grizzly_lake', 21),
  '10.15': [[0, F('marsicano_face', 'ORSO MARSICANO')], [0.5, (p) => <EuroMap {...p} from={ITALY} to={{lon: 13.8, lat: 41.85, s: 300}} ice={false} {...pin('ABRUZZO', 13.8, 41.85, 0.3, 0.1, 0.05)} />]],
  '10.16': (p) => <DotField {...p} big title="ORSI MARSICANI OGGI" per={1} rows={[{lab: 'APPENNINO CENTRALE', n: 60, hi: true}]} />,
  '10.17': [[0, BL('a_wide_2', 2)], [0.5, F('marsicano_wood', 'PARCO NAZIONALE DELLA MAJELLA', {crop: [500, 200, 1200, 900]})]],
  '10.18': BL('a_bear'),
  '10.19': BL('a_wide', 4),
  '10.20': Over(BL('a_stream', 4), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.92, Math.max(0, (p.t - p.d + 2.5) / 2.5))} />),
};
