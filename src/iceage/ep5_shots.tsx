// Эпизод 5 (lupo terribile, IT, 12-09): КАРКАС раскадровки по фразам озвучки. Ключ «глава.фраза»; массив = склейки внутри фразы [доля фразы, кадр].
// Готово сразу: ИИ-вставки автора (ep5/footage/ai_*), документальная съёмка (iceage/footage/*), инфографика нового стиля (ep5_infog), карты.
// Заглушки: S3 — будущие 3D-сцены Blender (волк/лошадь/бизон Hunyuan3D), PH — фото Commons, которые ещё ищем.
import React from 'react';
import {SP, EuroMap, Footage} from './ep3_kit';
import {SizeScale, DotField, DnaSplit, BigStat, Bars, Timeline, Choices, ChapterCard, Mark, Lower, Slate} from './ep5_infog';
import {ExtinctRow, EuroRivals, LegsCompare, HuntersRow, SofaDog, SilMatch, ScientistsQ, XRayWolf, Exhibit, SpineJoints, HuntTop, BoneDna, FamilyTree, GeneEdit, Surrogate, NewsWorld, FilmWolf, PonyWolf, RunnerBoxer, RivalRow} from './ep5_schemes';

type Shot = (p: SP) => React.ReactNode;
export type Entry = Shot | [number, Shot][];

const A = (n: string, at = 0, o: {s?: number; cx?: number; cy?: number; push?: number} = {}): Shot => (p) => <Footage {...p} src={n} at={at} grade="none" {...o} />;
const DOC = (n: string, at = 0, o: {s?: number; cx?: number; cy?: number; push?: number} = {}): Shot => (p) => <Footage {...p} src={`/iceage/footage/${n}`} at={at} grade="none" {...o} />;
// прерия: кадры Blender с кодовыми волками (ep5_prairie_shots.py), public/iceage/ep5/prairie/<кадр>.mp4
const PR = (k: string): Shot => (p) => <Footage {...p} src={`/iceage/ep5/prairie/${k}`} at={0} s={1} push={1} grade="none" />;
// фото Commons (public/iceage/ep5/photos); авторы — в описание (ice_age/ep5_photo_credits.md)
const PHO = (f: string, sw: number, sh: number, o: {crop?: [number, number, number, number]; cap?: string; credit?: string; mute?: boolean} = {}): Shot => (p) => <Exhibit {...p} src={`iceage/ep5/photos/${f}`} sw={sw} sh={sh} {...o} />;
const LUPA = (o = {}) => PHO('lupa.jpg', 1920, 1272, {credit: 'Carole Raddato · CC BY-SA 2.0', ...o});
const S3 = (text: string): Shot => (p) => <Slate {...p} kind="3D" text={text} />;
const PH = (text: string): Shot => (p) => <Slate {...p} kind="FOTO" text={text} />;
// кадр + слой меток поверх
const Over = (sh: Shot, ov: (p: SP) => React.ReactNode): Shot => (p) => <g>{sh(p)}{ov(p)}</g>;
const CH = (n: number, title: string): Shot => (p) => <ChapterCard {...p} n={n} title={title} />;

const poly = (pts: [number, number][]) => 'M' + pts.map(([lo, la]) => `${lo},${-la}`).join(' L') + ' Z';
// ареал Aenocyon dirus (упрощённо): юг Канады — США — Мексика — запад Южной Америки до Перу/Боливии
const R_DIRE = poly([[-124, 50], [-112, 52], [-100, 48], [-90, 44], [-80, 41], [-76, 37], [-80, 31], [-81, 25], [-87, 30], [-95, 28], [-97, 22], [-94, 17], [-88, 14], [-83, 9],
  [-78, 6], [-73, 4], [-70, -2], [-68, -10], [-66, -17], [-70, -18], [-75, -14], [-79, -8], [-81, -4], [-80, 1], [-79, 7], [-86, 12], [-96, 16], [-105, 20], [-110, 25], [-117, 32], [-121, 36], [-124, 42]]);
const AM = {lon: -84, lat: 14, s: 6.6};
const NAV = {lon: -100, lat: 36, s: 15};
const LA = {lon: -118.3, lat: 34.06, s: 160};
const BER = {lon: -170, lat: 62, s: 11};
const FOSS = ([[-118.3, 34.06], [-97.5, 31], [-82.3, 29.6], [-99.1, 19.4], [-81.3, -4.6]] as [number, number][]).map(([lon, lat], i) => ({n: '', lon, lat, at: 0.5 + i * 0.9, kind: 'fossil' as const}));
const FOSS_LBL = [{text: 'Los Angeles', lon: -125, lat: 36, at: 0.8, rot: -60}, {text: 'Texas', lon: -99, lat: 33.5, at: 1.7}, {text: 'Florida', lon: -74.5, lat: 27.5, at: 2.6},
  {text: 'Città del Messico', lon: -93, lat: 15.5, at: 3.5}, {text: 'Talara · Perù', lon: -92, lat: -8.5, at: 4.4}];
const ITALY = {lon: 12.6, lat: 42.4, s: 115};

export const EP5_SHOTS: Record<string, Entry> = {
  // ---------- Глава 1: хук — Ромул и Рем из лаборатории ----------
  '1.1': Over(PR('1.1'), (p) => <Lower t={p.t} kicker="STATI UNITI" big="1 ottobre 2024" at={0.8} />),
  '1.2': [[0, PR('1.2')], [0.55, LUPA({cap: 'LUPA CAPITOLINA · ROMA'})]],
  '1.3': Over(PR('10.4'), () => <rect width={1920} height={1080} fill="#06101f" opacity={0.72} />),
  '1.4': [[0, (p) => <BigStat {...p} title="APRILE 2025" items={[{n: 2025, year: true, lab: 'LA NOTIZIA FA IL GIRO DEL MONDO', hi: true}]} />], [0.45, PR('10.2')],
    [0.75, (p) => <BigStat {...p} title="ESTINTO DA" items={[{n: 13000, suf: ' anni', lab: 'IL LUPO TERRIBILE', hi: true}]} />]],
  '1.5': A('ai_01_pack_prairie_dusk', 0.5),
  '1.6': [[0, A('ai_04b_wolves_watch_horses', 0)], [0.45, A('ai_06_wolves_vs_smilodon', 0.5)],
    [0.75, (p) => <DotField {...p} title="LA BREA · LOS ANGELES" per={20} rows={[{lab: 'LUPI TERRIBILI', n: 4000, hi: true, plus: true}]} />]],
  '1.7': [[0, Over(A('ai_01_pack_prairie_dusk', 4), (p) => <Lower t={p.t} kicker="QUANTO ERA GRANDE?" />)], [0.35, (p) => <EuroMap {...p} na am from={AM} rangePath={R_DIRE} range={0.3} ice={false} />],
    [0.65, (p) => <DnaSplit {...p} />]],
  '1.8': PR('1.8'),
  '1.9': PR('1.9'),
  '1.10': Over(PR('1.9'), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(0.92, p.t / 1.6)} />),

  // ---------- Глава 2: оригинал, ареал, Италия ----------
  '2.1': CH(2, "L'ORIGINALE"),
  '2.2': Over(PR('2.2'), (p) => <Lower t={p.t} kicker="NOME SCIENTIFICO" big="Aenocyon dirus" at={0.6} />),
  '2.3': (p) => <EuroMap {...p} from={ITALY} to={{lon: 10, lat: 46, s: 34}} ice={false} />,
  '2.4': (p) => <EuroMap {...p} na am from={{...AM, s: 5.2}} to={AM} ice={false} />,
  '2.5': (p) => <EuroMap {...p} na am from={AM} rangePath={R_DIRE} range={0.2} ice={false} />,
  '2.6': [[0, DOC('04_la_skyline', 2)], [0.5, (p) => <EuroMap {...p} na am from={NAV} rangePath={R_DIRE} range={-3} ice={false} places={FOSS.slice(0, 3)} labels={FOSS_LBL.slice(0, 3)} />]],
  '2.7': (p) => <EuroMap {...p} na am from={{lon: -92, lat: 14, s: 9}} rangePath={R_DIRE} range={-3} ice={false} places={FOSS} labels={FOSS_LBL} />,
  '2.8': (p) => <BigStat {...p} title="SUL CONTINENTE PER" items={[{n: 200000, suf: '+ anni', lab: 'UNO DEI PREDATORI PIÙ COMUNI', hi: true}]} />,
  '2.9': [[0, (p) => <EuroRivals {...p} />], [0.5, A('ai_01_pack_prairie_dusk', 2)]],
  '2.10': (p) => <EuroMap {...p} from={{lon: 10, lat: 46, s: 34}} to={ITALY} ice={false} />,
  '2.11': [[0, (p) => <EuroMap {...p} from={ITALY} to={{lon: 11.6, lat: 43.6, s: 420}} labels={[{text: 'Valdarno', lon: 11.6, lat: 43.5, at: 1.8, size: 60}]} ice={false} />],
    [0.5, PHO('etruscus_skulls.jpg', 1920, 1586, {cap: 'CANIDI FOSSILI · VALDARNO', credit: 'Ghedoghedo · CC BY-SA 4.0'})]],
  '2.12': A('ai_07_appennino_wolf', 0),
  '2.13': PR('2.13'),
  '2.14': (p) => <SizeScale {...p} title="UN CUGINO PIÙ GROSSO?" items={[{w: 'grey', x: 760, label: 'LUPO GRIGIO'}, {w: 'dire', x: 1300, label: 'LUPO TERRIBILE', hi: true}]} />,
  '2.15': (p) => <DnaSplit {...p} />,
  '2.16': (p) => <DnaSplit {...p} held />,

  // ---------- Глава 3: размер ----------
  '3.1': CH(3, 'QUANTO ERA GRANDE'),
  '3.2': (p) => <FilmWolf {...p} />,
  '3.3': (p) => <SizeScale {...p} title="NON COME UN CAVALLO" items={[{w: 'dire', x: 600, label: 'LUPO TERRIBILE', hi: true}, {w: 'horse', x: 1250, label: 'CAVALLO · 1,4 M'}]} />,
  '3.4': (p) => <PonyWolf {...p} />,
  '3.5': PR('3.5'),
  '3.6': (p) => <SizeScale {...p} title="LUNGO 1,5 M · ALTO AI TUOI FIANCHI" items={[{w: 'man', x: 420}, {w: 'dire', x: 980, label: 'LUPO TERRIBILE', hi: true}]} />,
  '3.7': (p) => <SizeScale {...p} title="QUANTO PESAVA" items={[{w: 'man', x: 330}, {w: 'dire', x: 900, label: 'LUPO TERRIBILE', kg: 65, hi: true}]} />,
  '3.8': (p) => <SizeScale {...p} title="QUANTO PESAVA" chip="IL DOPPIO" items={[{w: 'man', x: 330}, {w: 'dire', x: 760, label: 'LUPO TERRIBILE', kg: 65, hi: true}, {w: 'grey', x: 1340, label: 'LUPO APPENNINICO', kg: 35}]} />,
  '3.9': PHO('dirus_skulls_labrea.jpg', 1920, 1440, {cap: 'CRANI DI LUPO TERRIBILE · LA BREA', credit: 'Andreas Kohler · CC BY-SA 4.0'}),
  '3.10': PHO('skulls_plate.jpg', 1686, 450, {crop: [0, 0, 470, 450], cap: 'LUPO TERRIBILE · LUPO GRIGIO', credit: 'Merriam, Goldman · pubblico dominio'}),
  '3.11': [[0, PR('3.11')], [0.5, (p) => <Bars {...p} title="FORZA DEL MORSO (BFQ)" rows={[{lab: 'LUPO GRIGIO', v: 136, txt: '136'}, {lab: 'LUPO TERRIBILE', v: 163, txt: '163', hi: true}]} max={180} />]],
  '3.12': (p) => <LegsCompare {...p} />,
  '3.13': [[0, A('ai_04b_wolves_watch_horses', 2)], [0.5, PR('3.13')]],
  '3.14': (p) => <RunnerBoxer {...p} />,
  '4.1': [[0, CH(4, 'I POZZI DI CATRAME')], [0.45, DOC('04_la_skyline', 0)]],
  '4.2': [[0, (p) => <EuroMap {...p} na am from={NAV} to={LA} ice={false} labels={[{text: 'La Brea', lon: -118.3, lat: 34.0, at: 2.0, size: 60}]} />], [0.6, DOC('05_wilshire', 0)]],
  '4.3': [[0, DOC('01_labrea_trove', 10)], [0.35, DOC('01_labrea_trove', 25)], [0.7, DOC('01_labrea_trove', 70)]],
  '4.4': [[0, DOC('01_labrea_trove', 100)], [0.5, PHO('skull_wall.jpg', 1280, 1912, {crop: [0, 900, 1280, 760], cap: 'OSSA DI LA BREA', mute: true, credit: 'Maarten Heerlien · CC BY 2.0'})]],
  '4.5': [[0, DOC('04_la_skyline', 10)], [0.45, (p) => <DotField {...p} title="LA BREA · LOS ANGELES" per={20} rows={[{lab: 'LUPI TERRIBILI', n: 4000, hi: true, plus: true}]} />]],
  '4.6': (p) => <DotField {...p} title="IL MAMMIFERO PIÙ COMUNE" per={50} rows={[{lab: 'LUPI TERRIBILI', n: 4000, hi: true, plus: true}, {lab: 'TIGRI DAI DENTI A SCIABOLA', n: 2000}]} />,
  '4.7': A('ai_03_wolves_at_tar', 0),
  '4.8': A('ai_02_tar_pit_bison', 2),
  '4.9': A('ai_02_tar_pit_bison', 3.5),
  '4.10': A('ai_03_wolves_at_tar', 0),
  '4.11': Over(A('ai_03_wolves_at_tar', 3), (p) => <Lower t={p.t} kicker="ARRIVAVANO A BRANCHI" />),
  '4.12': [[0, DOC('18_museum_skeleton', 0)], [0.5, PHO('dirus_skulls_labrea.jpg', 1920, 1440, {crop: [300, 200, 1300, 1000], cap: 'CRANI DI LA BREA', credit: 'Andreas Kohler · CC BY-SA 4.0'})]],
  '4.13': PHO('skull_wall.jpg', 1280, 1912, {crop: [200, 500, 900, 700], mute: true, cap: 'DENTI SPEZZATI E CONSUMATI', credit: 'Maarten Heerlien · CC BY 2.0'}),
  '4.14': (p) => <SpineJoints {...p} />,
  '4.15': PR('4.15'),
  '5.1': CH(5, "LA CACCIA"),
  '5.2': [[0, DOC('13_horses_vertical', 0)], [0.3, DOC('12_bison_herd', 5)], [0.6, (p) => <SizeScale {...p} title="LE PREDE" items={[{w: 'dire', x: 420, label: 'LUPO TERRIBILE', hi: true}, {w: 'horse', x: 900, label: 'CAVALLO'}, {w: 'bison', x: 1450, label: 'BISONTE'}]} pxm={240} />]],
  '5.3': Over(DOC('13_horses_vertical', 3), (p) => <Lower t={p.t} kicker="ANALISI DELLE OSSA · PREDA PRINCIPALE" big="cavalli" at={1.2} />),
  '5.4': (p) => <SizeScale {...p} title="UNO CONTRO UNO" items={[{w: 'dire', x: 600, label: '65 KG', hi: true}, {w: 'bison', x: 1300, label: 'BISONTE · 700 KG'}]} />,
  '5.5': (p) => <BigStat {...p} title="UN BRANCO" items={[{n: 10, pre: '×', lab: 'LUPI COORDINATI', hi: true}]} />,
  '5.6': (p) => <HuntTop {...p} mode="prey" />,
  '5.7': A('ai_06_wolves_vs_smilodon', 0),
  '5.8': (p) => <RivalRow {...p} />,
  '5.9': A('ai_06_wolves_vs_smilodon', 4.5),
  '5.10': (p) => <BigStat {...p} title="IL NUMERO" items={[{n: 15, pre: '10–', lab: 'LUPI NEL BRANCO', hi: true}]} />,
  '5.11': A('ai_05_howl_night', 0),
  '5.12': A('ai_05_howl_night', 3.5),
  '5.13': (p) => <SizeScale {...p} title="UN BRANCO CONTRO UN FELINO DI 300 KG" items={[{w: 'dire', x: 330, hi: true}, {w: 'dire', x: 710, hi: true}, {w: 'dire', x: 1090, hi: true}, {w: 'smilo', x: 1480, label: 'SMILODON · 300 KG'}]} pxm={260} />,

  // ---------- Глава 6: ДНК ----------
  '6.1': CH(6, 'IL DNA'),
  '6.2': Over(PHO('merriam_skull.png', 578, 903, {box: [700, 760], credit: 'J. C. Merriam, 1911 · pubblico dominio'}), (p) => <Lower t={p.t} kicker="FINO AL 2021" big="Canis dirus" at={0.5} />),
  '6.3': [[0, (p) => <BigStat {...p} title="2021" items={[{n: 2021, year: true, lab: 'DNA ANTICO LETTO', hi: true}]} />]],
  '6.4': [[0, (p) => <BoneDna {...p} />], [0.5, (p) => <DotField {...p} title="CAMPIONI ANALIZZATI" per={1} rows={[{lab: 'OSSA ANALIZZATE', n: 46}, {lab: 'CON DNA UTILE', n: 5, hi: true}]} />]],
  '6.5': (p) => <DnaSplit {...p} />,
  '6.6': (p) => <DnaSplit {...p} held />,
  '6.7': (p) => <DnaSplit {...p} stage="parallel" held />,
  '6.8': (p) => <EuroMap {...p} na am from={AM} rangePath={R_DIRE} range={0.2} ice={false} />,
  '6.9': [[0, (p) => <EuroMap {...p} na am from={{lon: -150, lat: 58, s: 9}} to={AM} ice={false} />], [0.55, (p) => <DnaSplit {...p} stage="cross" />]],
  '6.10': (p) => <DnaSplit {...p} stage="cross" held />,
  '6.11': (p) => <DnaSplit {...p} t={p.t + 10} stage="cross" held />,
  '6.12': (p) => <DnaSplit {...p} t={p.t + 10} stage="cross" held />,
  '6.13': (p) => <FamilyTree {...p} mode="name" />,
  '6.14': PR('6.14'),
  '6.15': PR('6.15'),
  '6.16': (p) => <FamilyTree {...p} mode="last" />,
  '7.1': CH(7, "L'UOMO"),
  '7.2': PR('7.2'),
  '7.3': (p) => <EuroMap {...p} na am from={BER} to={{lon: -140, lat: 55, s: 8}} ice labels={[{text: 'Beringia', lon: -170, lat: 64, at: 0.8, size: 60}]} />,
  '7.4': [[0, PHO('whitesands.jpg', 1920, 1280, {cap: 'WHITE SANDS · NUOVO MESSICO', credit: 'NPS · pubblico dominio'})], [0.5, (p) => <BigStat {...p} title="WHITE SANDS · NUOVO MESSICO" items={[{n: 20000, suf: '+ anni', lab: 'IMPRONTE UMANE', hi: true}]} />]],
  '7.5': [[0, DOC('12_bison_herd', 20)], [0.5, (p) => <HuntersRow {...p} mode="dire" />]],
  '7.6': (p) => <HuntersRow {...p} mode="dog" />,
  '7.7': (p) => <Timeline {...p} title="IL CANE ARRIVA IN AMERICA" from={-25000} to={0} unit="ANNI FA" ev={[{y: -20000, lab: 'PRIMI UOMINI'}, {y: -13000, lab: 'FINE DEL LUPO TERRIBILE', hi: true}, {y: -10000, lab: 'CANI PIÙ ANTICHI'}]} />,
  '7.8': PHO('maremmano.jpg', 1920, 1440, {cap: 'DAL CHIHUAHUA AL MAREMMANO: TUTTI DAL LUPO GRIGIO', credit: 'Wonderchook · CC BY-SA 4.0'}),
  '7.9': (p) => <DnaSplit {...p} stage="cross" />,
  '7.10': A('ai_04b_wolves_watch_horses', 4),
  '7.11': [[0, DOC('23_wolves_snow', 0)], [0.5, PR('7.2')]],
  '7.12': PHO('cave_canem.jpg', 1600, 1271, {cap: 'CAVE CANEM · POMPEI', credit: 'Greg Willis · CC BY-SA 2.0'}),
  '7.13': (p) => <SofaDog {...p} />,
  '7.14': A('ai_01_pack_prairie_dusk', 6),
  '7.15': DOC('31_campfire_night', 6),

  // ---------- Глава 8: Ромул и Рем, Colossal ----------
  '8.1': CH(8, 'ROMOLO E REMO'),
  '8.2': A('ai_07_appennino_wolf', 1),
  '8.3': [[0, LUPA({crop: [560, 640, 760, 520], cap: 'ABBANDONATI SUL TEVERE'})], [0.55, LUPA({crop: [200, 120, 1400, 900], cap: 'LA LUPA E I GEMELLI'})]],
  '8.4': LUPA({cap: 'MUSEI CAPITOLINI · ROMA'}),
  '8.5': [[0, LUPA({crop: [90, 40, 520, 420]})], [0.5, (p) => <Timeline {...p} title="LA LUPA CAPITOLINA" from={-600} to={1600} unit="ANNO" ev={[{y: -500, lab: 'SI CREDEVA ETRUSCA'}, {y: 1100, lab: 'FUSA NEL MEDIOEVO', hi: true}]} />]],
  '8.6': (p) => <Timeline {...p} title="LA LUPA CAPITOLINA" from={-600} to={1600} unit="ANNO" ev={[{y: -500, lab: 'SI CREDEVA ETRUSCA'}, {y: 1100, lab: 'LA LUPA'}, {y: 1471, lab: 'I GEMELLI AGGIUNTI', hi: true}]} />,
  '8.7': PR('8.7'),
  '8.8': PR('8.16'),
  '8.9': [[0, (p) => <EuroMap {...p} na am from={NAV} labels={[{text: 'Ohio · 13.000 anni', lon: -82.8, lat: 40.2, at: 0.6, size: 46}, {text: 'Idaho · 72.000 anni', lon: -114.5, lat: 44, at: 2.4, size: 46}]} ice={false} />],
    [0.55, PHO('merriam_skull.png', 578, 903, {box: [700, 760], cap: 'CRANIO DI LUPO TERRIBILE', credit: 'J. C. Merriam, 1911 · pubblico dominio'})]],
  '8.10': (p) => <GeneEdit {...p} />,
  '8.11': (p) => <Surrogate {...p} />,
  '8.12': (p) => <BigStat {...p} title="OTTOBRE 2024" items={[{n: 2, lab: 'CUCCIOLI: ROMOLO E REMO', hi: true}]} />,
  '8.13': [[0, (p) => <BigStat {...p} title="GENNAIO 2025" items={[{n: 1, pre: '+', lab: 'KHALEESI', hi: true}]} />], [0.5, PR('8.15')]],
  '8.14': (p) => <NewsWorld {...p} />,
  '8.15': PR('8.15'),
  '8.16': [[0, PR('8.16')], [0.5, (p) => <BigStat {...p} title="LA RISERVA" items={[{n: 800, suf: ' ettari', lab: 'IN UN LUOGO SEGRETO', hi: true}]} />]],
  '8.17': (p) => <SizeScale {...p} title="QUANTO PESANO" items={[{w: 'grey', x: 700, label: 'A 6 MESI', kg: 30}, {w: 'dire', x: 1300, label: 'DA ADULTI', kg: 60, hi: true}]} />,
  '8.18': PR('8.18'),
  '8.19': (p) => <SilMatch {...p} />,
  '8.20': PR('10.16'),

  // ---------- Глава 9: встреча в Айдахо (наш 3D, от первого лица) ----------
  '9.1': [[0, Over(A('r_prairie_push', 0), (p) => <Lower t={p.t} kicker="IDAHO · 15.000 ANNI FA" />)]],
  '9.2': Over(A('r_prairie_push', 5), () => <rect width={1920} height={1080} fill="#1c2433" opacity={0.55} />),
  '9.3': PR('9.3'),
  '9.4': Over(PR('9.4'), () => <rect width={1920} height={1080} fill="#1c2433" opacity={0.5} />),
  '9.5': Over(PR('2.13'), (p) => <Mark t={p.t} x={990} y={600} big="30" unit="m" at={1.2} />),
  '9.6': PR('9.6'),
  '9.7': PR('9.7'),
  '9.8': PR('9.8'),
  '9.9': (p) => <Choices {...p} active={-1} />,
  '9.10': (p) => <Choices {...p} active={0} />,
  '9.11': PR('9.11'),
  '9.12': (p) => <Choices {...p} active={0} verdict="no" />,
  '9.13': PR('9.13'),
  '9.14': PR('9.14'),
  '9.15': (p) => <Choices {...p} active={1} />,
  '9.16': PR('9.16'),
  '9.17': (p) => <HuntTop {...p} mode="tree" />,
  '9.18': (p) => <Choices {...p} active={1} verdict="meh" />,
  '9.19': PR('9.19'),
  '9.20': (p) => <Choices {...p} active={2} />,
  '9.21': PR('9.21'),
  '9.22': PR('9.22'),
  '9.23': PR('9.23'),
  '9.24': (p) => <HuntTop {...p} mode="fan" />,
  '9.25': PR('9.25'),
  '9.26': (p) => <Choices {...p} active={2} verdict="yes" />,
  '9.27': PR('9.27'),
  '9.28': PR('9.28'),
  '9.29': PR('9.29'),
  '10.1': CH(10, "IL VERDETTO"),
  '10.2': PR('10.2'),
  '10.3': (p) => <ScientistsQ {...p} />,
  '10.4': Over(PR('10.4'), (p) => <Lower t={p.t} kicker="IUCN · NON SONO LUPI TERRIBILI" big="lupi grigi modificati" at={3.0} />),
  '10.5': (p) => <BigStat {...p} title="20 MODIFICHE" items={[{n: 20, lab: 'MODIFICHE', hi: true}, {n: 2.4, dec: 1, suf: ' mld', lab: 'LETTERE DEL DNA'}]} />,
  '10.6': (p) => <DnaSplit {...p} />,
  '10.7': (p) => <DnaSplit {...p} held />,
  '10.8': (p) => <DnaSplit {...p} t={p.t + 10} held />,
  '10.9': (p) => <XRayWolf {...p} />,
  '10.10': PR('10.10'),
  '10.11': A('ai_04b_wolves_watch_horses', 1),
  '10.12': [[0, (p) => <BigStat {...p} title="ESTINTO" items={[{n: 13000, suf: ' anni fa', lab: 'INSIEME ALLE SUE PREDE', hi: true}]} />], [0.5, DOC('12_bison_herd', 20)]],
  '10.13': PHO('dirus_skeleton.jpg', 1920, 1280, {cap: 'SCHELETRO DI LUPO TERRIBILE', credit: 'Eden, Janine and Jim · CC BY 2.0'}),
  '10.14': [[0, PR('10.14')], [0.55, (p) => <ExtinctRow {...p} />]],
  '10.15': [[0, (p) => <HuntersRow {...p} mode="wolves" />], [0.5, DOC('23_wolves_snow', 8)]],
  '10.16': PR('10.16'),
  '10.17': DOC('23_wolves_snow', 12),
  '10.18': A('ai_07_appennino_wolf', 0),
  '10.19': [[0, (p) => <EuroMap {...p} from={ITALY} ice={false} labels={[{text: 'Appennino', lon: 13.6, lat: 42.2, at: 0.8, size: 52}]} />], [0.5, (p) => <BigStat {...p} title="ANNI SETTANTA" items={[{n: 100, pre: '~', lab: 'LUPI IN ITALIA', hi: true}]} />]],
  '10.20': PR('8.7'),
  '10.21': DOC('23_wolves_snow', 20),
  '10.22': (p) => <BigStat {...p} title="OGGI IN ITALIA" items={[{n: 100, lab: 'ANNI SETTANTA'}, {n: 3000, suf: '+', lab: 'OGGI · DALLE ALPI ALLA CALABRIA', hi: true}]} />,
  '10.23': Over(A('ai_07_appennino_wolf', 4.5), (p) => <rect width={1920} height={1080} fill="#000" opacity={Math.min(1, Math.max(0, (p.t - (p.d - 1.8)) / 1.5))} />),
};
