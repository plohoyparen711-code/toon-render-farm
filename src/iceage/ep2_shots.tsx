// Раскадровка выпуска №2 (Arctodus simus), главы 1–5 (IT) — v4:
// Идеальный баланс: ~35% живые кодовые 2.5D-анимации (WorldStage/SizeGrid/Board/Map), ~35% реальные HD-видео и музейные фото, ~30% уникальные 2K-арты (без повторов подряд!).
import React from 'react';
import {Easing} from 'remotion';
import {Clip, DocPhoto} from './footage';
import {
  P, k01, pop, Tag, Cap, EraTag, MapScene, VIEWS, SizeGrid, Board, Bars, Counter,
  Skull, Bone,
} from './scenes';
import {Bear, BearRear, Person} from './cast';
import {WorldStage, PhotoCard, Actor} from './ep2_scenes';
import {CarIcon, ScentWaves, HeightRuler, Speedometer, DietCompare} from './ep2_gfx';
import {EP2_SHOTS_CH6_9} from './ep2_shots_ch6_9';
import type {Entry} from './shots';

const BEAR_RANGE = {lon: -104, lat: 43, s: 12.2};

export const EP2_SHOTS: Record<string, Entry> = {
  /* ---------------- ГЛАВА 1: погружение в Берингию (26 фраз) ---------------- */
  '1.1': (p) => <g opacity={k01(p.t, 0, 1.3)}><PhotoCard {...p} bg="B1" zoom={[1.0, 1.09]} panX={[-18, 18]} snow mist={0.2} /></g>,
  '1.2': (p) => <g><Clip id="22_alaska_glacier_aerial" f={p.f} from={1} tag="ALASKA · YUKON" t={p.t} /><EraTag text="20.000 ANNI FA · BERINGIA" t={p.t} /></g>,
  '1.3': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.04, 1.14]} panX={[-45, 45]} snow birds mist={0.18}><Actor kind="person" id="p13" f={p.f} x={340} depth="near" scale={0.88} walk={1} walkFor={3.2} /></WorldStage>,
  '1.4': (p) => <Clip id="29_snow_blizzard" f={p.f} from={2} look="cold" tag="ARIA GELIDA" t={p.t} />,
  '1.5': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.05, 1.15]} panX={[-35, 35]} birds><Actor kind="bison" id="bi15" f={p.f} x={1420} depth="far" bellow={0.35} /><Actor kind="cat" id="c15" f={p.f} x={420} depth="near" scale={0.85} walk={1} walkFor={2.4} pose={{crouch: 0.3}} /></WorldStage>,
  '1.6': (p) => <g><PhotoCard {...p} bg="B13" zoom={[1.04, 1.14]} panX={[20, -20]} snow /><Tag x={960} y={190} text="SMILODON · IL RE" t={p.t} at={0.2} size={62} c="#ffe27a" /></g>,
  '1.7': (p) => <Board f={p.f} bg="LAB"><g transform="translate(880 540) scale(1.4)"><Skull id="sk17" /></g><Tag x={960} y={200} text="ZANNE DA 18 CM" t={p.t} at={0.2} size={62} c="#ffe27a" /></Board>,
  '1.8': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.38, 1.54]} cx={920} cy={720} snow><Actor kind="cat" id="c18" f={p.f} x={880} depth="mid" view="q3f" pose={{look: 1}} /><Tag x={960} y={195} text="QUALCOSA CAMBIA" t={p.t} at={0.15} size={64} c="#ffd890" /></WorldStage>,
  '1.9': (p) => <Clip id="17_tall_grass" f={p.f} from={1} look="dusk" tag="IL VENTO GIRA" t={p.t} />,
  '1.10': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.08, 1.2]} panX={[40, -40]} snow><Actor kind="cat" id="c110" f={p.f} x={1020} depth="mid" dir={-1} walk={1} walkFor={2.8} pose={{crouch: 0.35, gape: 0.45}} /><Tag x={960} y={195} text="SI BLOCCA E ARRETRA" t={p.t} at={0.1} size={64} c="#ff8a6a" /></WorldStage>,
  '1.11': (p) => <Clip id="09_cougar_forest" f={p.f} from={2} look="dusk" />,
  '1.12': (p) => <PhotoCard {...p} bg="B6" zoom={[1.02, 1.12]} panY={[18, -18]} snow mist={0.22} />,
  '1.13': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.42, 1.58]} cx={640} cy={650} snow mist={0.28}><Actor kind="person" id="p113" f={p.f} x={640} depth="mid" view="front" /></WorldStage>,
  '1.14': (p) => <WorldStage {...p} loc="BERINGIA" grade="dusty" zoom={[1.02, 1.12]} panX={[35, -35]} snow mist={0.38}><Actor kind="bear" id="b114" f={p.f} x={1520} depth="far" dir={-1} walk={1} view="q3f" /><Actor kind="person" id="p114os" f={p.f} x={320} depth="near" scale={1.12} view="q3b" /></WorldStage>,
  '1.15': (p) => <PhotoCard {...p} bg="B17" zoom={[1.0, 1.1]} panX={[25, -25]} />,
  '1.16': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.38, 1.52]} cx={1120} cy={830} panX={[20, -20]} birds><Actor kind="bear" id="b116" f={p.f} x={1280} depth="mid" dir={-1} walk={1} /></WorldStage>,
  '1.17': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.06, 1.18]} panY={[45, -25]} shake={p.t < 0.7 ? 0.42 : 0} snow><Actor kind="person" id="p117" f={p.f} x={420} depth="near" scale={0.95} view="back" /><g transform={`translate(1320 925) scale(${-0.78} ${0.78 * (0.78 + k01(p.t, 0, 0.7, Easing.out(Easing.back(1.2))) * 0.28)})`}><BearRear id="br117" f={p.f} roar={0.65} /></g></WorldStage>,
  '1.18': (p) => <PhotoCard {...p} bg="B12" zoom={[1.0, 1.1]} panY={[30, -20]} snow />,
  '1.19': (p) => <g><WorldStage {...p} loc="BERINGIA" zoom={[1.14, 1.26]} panY={[65, -35]} snow><Actor kind="bearRear" id="br119" f={p.f} x={1060} depth="mid" scale={1.04} roar={0.85} /><HeightRuler t={p.t} x={1440} yBot={925} yTop={175} label="≈ 4 M" /></WorldStage><Cap text="QUASI 4 METRI" t={p.t} at={0.2} y={960} size={82} c="#ffe27a" /></g>,
  '1.20': (p) => <Board f={p.f} bg="B2"><g transform="translate(620 880) scale(0.9)"><BearRear id="br120" f={p.f} roar={0.65} /></g><Counter t={p.t} to={1000} at={0.15} dur={1.5} x={1340} y={560} size={120} suffix=" KG" /><Tag x={1340} y={400} text="UNA TONNELLATA" t={p.t} at={0.2} size={52} /></Board>,
  '1.21': (p) => <g><PhotoCard {...p} bg="B8" zoom={[1.0, 1.09]} panX={[-20, 20]} darken={0.22} /><Tag x={960} y={460} text="ARCTODUS SIMUS" t={p.t} at={0.15} size={102} c="#ffe27a" /><Tag x={960} y={565} text="l'orso gigante dal muso corto" t={p.t} at={0.5} hand size={56} /></g>,
  '1.22': (p) => <Clip id="25_brown_bear_river" f={p.f} from={2} tag="IL PIÙ GRANDE PREDATORE" t={p.t} />,
  '1.23': (p) => <Board f={p.f} bg="B1">{[['QUANTO ERA ENORME?', 380], ['LADRO O CACCIATORE?', 960], ['COME SOPRAVVIVERE?', 1540]].map(([txt, x], i) => <Tag key={i} x={x as number} y={790} text={txt as string} t={p.t} at={0.2 + i * 1.1} size={40} />)}<g transform={`translate(380 650) scale(${0.44 * pop(p.t, 0.2)})`}><BearRear id="q2a" f={p.f} /></g><g transform={`translate(960 650) scale(${0.48 * pop(p.t, 1.3)})`}><Bear id="q2b" f={p.f} /></g><g transform={`translate(1540 655) scale(${0.54 * pop(p.t, 2.4)})`}><Person id="q2c" f={p.f} /></g></Board>,
  '1.24': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.02, 1.1]} panX={[-25, 25]} birds><Actor kind="bear" id="b124" f={p.f} x={560} depth="mid" walk={1} /><Cap text="SCOPRIAMOLO INSIEME" t={p.t} at={0.1} y={205} size={74} c="#ffe27a" /></WorldStage>,
  '1.25': (p) => <MapScene {...p} view={VIEWS.americas} ice />,
  '1.26': (p) => <MapScene {...p} view={VIEWS.na} ice ranges={[{k: 'arctodus', at: 0.4}]} title="DOVE AVRESTI POTUTO INCONTRARLO?" />,

  /* ---------------- ГЛАВА 2: география и степь мамонтов (21 фраза) ---------------- */
  '2.1': (p) => <MapScene {...p} view={VIEWS.na} ice ranges={[{k: 'arctodus', at: 0.2}]} title="NORD AMERICA" />,
  '2.2': (p) => <WorldStage {...p} loc="PAMPAS" zoom={[1.02, 1.1]} panX={[-25, 25]} dust><Actor kind="bear" id="b22" f={p.f} x={480} depth="mid" walk={1} /></WorldStage>,
  '2.3': (p) => <MapScene {...p} view={VIEWS.na} ice ranges={[{k: 'arctodus', at: -1}]} dots={[{n: 'Alberta', at: 0.2}, {n: 'California', at: 0.8}, {n: 'Texas', at: 1.4}, {n: 'Florida', at: 2.0}]} />,
  '2.4': (p) => <MapScene {...p} view={BEAR_RANGE} ice ranges={[{k: 'arctodus', at: -1}]} />,
  '2.5': (p) => <MapScene {...p} view={BEAR_RANGE} ice ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Anchorage', at: 0}]} />,
  '2.6': (p) => <MapScene {...p} view={BEAR_RANGE} ice ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Anchorage', at: -1}, {n: 'Denver', at: 0}]} />,
  '2.7': (p) => <MapScene {...p} view={BEAR_RANGE} ice ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Anchorage', at: -1}, {n: 'Denver', at: -1}, {n: 'Chicago', at: 0}]} />,
  '2.8': (p) => <MapScene {...p} view={BEAR_RANGE} ice ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Anchorage', at: -1}, {n: 'Denver', at: -1}, {n: 'Chicago', at: -1}, {n: 'Los Angeles', at: 0}]} />,
  '2.9': (p) => <MapScene {...p} view={BEAR_RANGE} ice ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Anchorage', at: -1}, {n: 'Denver', at: -1}, {n: 'Chicago', at: -1}, {n: 'Los Angeles', at: -1}, {n: 'Dallas', at: 0}]} />,
  '2.10': (p) => <MapScene {...p} view={BEAR_RANGE} ice ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Anchorage', at: -1}, {n: 'Denver', at: -1}, {n: 'Chicago', at: -1}, {n: 'Los Angeles', at: -1}, {n: 'Dallas', at: -1}, {n: 'Mexico City', at: 0}]} />,
  '2.11': [[0, (p) => <PhotoCard {...p} bg="B5" zoom={[1.0, 1.09]} panX={[-15, 15]} />], [0.5, (p) => <Clip id="04_la_skyline" f={p.f} from={5} tag="OGGI È LA TUA CITTÀ" t={p.t} />]],
  '2.12': (p) => <PhotoCard {...p} bg="B10" zoom={[1.0, 1.09]} panX={[-20, 20]} />,
  '2.13': (p) => <PhotoCard {...p} bg="B2" zoom={[1.0, 1.09]} panX={[20, -20]} snow />,
  '2.14': (p) => <Clip id="22_alaska_glacier_aerial" f={p.f} from={6} tag="CALOTTA DI GHIACCIO" t={p.t} />,
  '2.15': (p) => <DocPhoto file="photo_beringia_tundra.jpg" t={p.t} d={p.d} sub="Alaska · Steppe-tundra" tag="LA STEPPA DEI MAMMUT" />,
  '2.16': [[0, (p) => <Clip id="28_caribou_tundra" f={p.f} from={0} tag="CARIBÙ E BISONTE" t={p.t} />], [0.5, (p) => <Clip id="13_horses_vertical" f={p.f} from={0} tag="CAVALLI E CAMMELLI" t={p.t} />]],
  '2.17': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.02, 1.1]} panX={[-25, 25]} snow birds><Actor kind="bear" id="b217" f={p.f} x={520} depth="mid" walk={1} /></WorldStage>,
  '2.18': (p) => <PhotoCard {...p} bg="B4" zoom={[1.0, 1.09]} panX={[20, -20]} dust />,
  '2.19': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.02, 1.1]} panX={[-30, 30]} birds><Actor kind="bear" id="b219" f={p.f} x={420} depth="mid" walk={1} /><Tag x={1360} y={240} text="NOMADE INSTANCABILE" t={p.t} at={0.2} size={52} c="#ffe27a" /></WorldStage>,
  '2.20': (p) => <PhotoCard {...p} bg="B6" zoom={[1.02, 1.12]} panX={[-20, 20]} snow />,
  '2.21': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.04, 1.12]} snow mist={0.32}><Actor kind="bear" id="b221" f={p.f} x={960} depth="far" view="q3f" /></WorldStage>,

  /* ---------------- ГЛАВА 3: анатомия, иноходь и обоняние (23 фразы) ---------------- */
  '3.1': (p) => <SizeGrid {...p} ground={960} mpx={220} items={[{kind: 'bear', x: 1120, at: 0.2, label: 'ARCTODUS'}]} />,
  '3.2': [[0, (p) => <Clip id="20_grizzly_alaska" f={p.f} from={2} tag="GRIZZLY MODERNO · 300 KG" t={p.t} />], [0.55, (p) => <Clip id="25_brown_bear_river" f={p.f} from={4} tag="ORSO BRUNO DELL'ALASKA" t={p.t} />]],
  '3.3': (p) => <SizeGrid {...p} ground={960} mpx={220} items={[{kind: 'person', x: 640, at: -1, label: 'TU'}, {kind: 'bear', x: 1220, at: 0.1, label: 'ARCTODUS'}]} />,
  '3.4': (p) => <Board f={p.f} bg="B4"><Bars {...p} title="CONFRONTO DI PESO" max={1000} rows={[{label: 'GRIZZLY', v: 300, c: '#9a7a5a'}, {label: 'ARCTODUS MEDIO', v: 800, c: '#ffe27a'}]} /></Board>,
  '3.5': (p) => <Board f={p.f} bg="B4"><Bars {...p} title="ESEMPLARI MASSIMI" max={1000} rows={[{label: 'GRIZZLY', v: 300, c: '#9a7a5a'}, {label: 'ARCTODUS MAX', v: 1000, c: '#ffe27a'}]} at={0} /><Counter t={p.t} to={1000} at={0.2} dur={1.6} y={940} size={110} suffix=" KG" /></Board>,
  '3.6': (p) => <Board f={p.f} bg="B5"><g transform={`translate(560 860) scale(${0.92 * pop(p.t, 0.1)})`}><Bear id="car_b" f={p.f} /></g><Tag x={980} y={660} text="=" t={p.t} at={0.25} size={120} c="#ffe27a" /><g transform={`scale(${pop(p.t, 0.35)})`} style={{transformOrigin: '1380px 840px'}}><CarIcon x={1380} y={840} s={1.15} /></g><Tag x={960} y={210} text="COME UN'UTILITARIA" t={p.t} at={0.15} size={74} c="#ffe27a" /></Board>,
  '3.7': (p) => <Board f={p.f} bg="B1">{Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${240 + (i % 6) * 140} ${540 + Math.floor(i / 6) * 280}) scale(${0.5 * pop(p.t, 0.07 * i)})`}><Person id={`m3_${i}`} f={p.f} /></g>)}<Tag x={1440} y={540} text="= 1 ARCTODUS" t={p.t} at={0.55} size={62} c="#ffe27a" /></Board>,
  '3.8': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.02, 1.09]} snow><Actor kind="person" id="p38" f={p.f} x={560} depth="mid" /><Actor kind="bear" id="b38" f={p.f} x={1280} depth="mid" dir={-1} /><HeightRuler t={p.t} x={900} yBot={925} yTop={575} label="1,60 M" /></WorldStage>,
  '3.9': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.12, 1.22]} cx={920} cy={660} snow><Actor kind="person" id="p39" f={p.f} x={620} depth="mid" /><Actor kind="bear" id="b39" f={p.f} x={1220} depth="mid" dir={-1} /></WorldStage>,
  '3.10': (p) => <SizeGrid {...p} ground={960} mpx={220} items={[{kind: 'person', x: 640, at: -1, label: '1,75 M'}, {kind: 'bear', x: 1220, at: -1, label: '1,60 M SPALLA'}]} />,
  '3.11': (p) => <g><PhotoCard {...p} bg="B12" zoom={[1.0, 1.09]} snow /><HeightRuler t={p.t} x={1520} yBot={960} yTop={150} label="3,6 – 4,0 M" /></g>,
  '3.12': (p) => <DocPhoto file="photo_arctodus_skeleton.jpg" t={p.t} d={p.d} sub="La Brea Tar Pits Museum · Arctodus simus" tag="SCHELETRO COMPLETO" />,
  '3.13': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.18, 1.28]} cx={960} cy={760}><Actor kind="bear" id="b313" f={p.f} x={960} depth="mid" /><Tag x={960} y={200} text="ZAMPE LUNGHE E DRITTE" t={p.t} at={0.2} size={62} c="#ffe27a" /></WorldStage>,
  '3.14': (p) => <Clip id="21_grizzly_yellowstone" f={p.f} from={2} tag="GRIZZLY: ZAMPE TOZZE" t={p.t} />,
  '3.15': (p) => <g><PhotoCard {...p} bg="B17" zoom={[1.04, 1.14]} panX={[-20, 20]} /><Tag x={960} y={195} text="SPALLE ALTISSIME" t={p.t} at={0.2} size={60} c="#ffe27a" /></g>,
  '3.16': (p) => <g><WorldStage {...p} loc="PAMPAS" zoom={[1.0, 1.07]} panX={[-25, 25]} dust><Actor kind="camel" id="cm316" f={p.f} x={420} depth="far" walk={1} /><Actor kind="bear" id="b316" f={p.f} x={720} depth="mid" walk={1} /></WorldStage><Tag x={960} y={195} text="ANDATURA ALL'AMBIO" t={p.t} at={0.2} size={64} c="#ffe27a" /></g>,
  '3.17': (p) => <Clip id="14_camel_vertical" f={p.f} from={1} tag="ENERGIA MINIMA" t={p.t} />,
  '3.18': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.38, 1.54]} cx={1120} cy={580} snow><Actor kind="bear" id="b318" f={p.f} x={960} depth="mid" /></WorldStage>,
  '3.19': (p) => <DocPhoto file="photo_arctodus_skull.jpg" t={p.t} d={p.d} sub="Royal Tyrrell Museum · Arctodus simus" tag="MUSO CORTO E LARGO" />,
  '3.20': (p) => <Board f={p.f} bg="LAB"><g transform="translate(860 540) scale(1.4)"><Skull id="e2sk3" /></g><ScentWaves f={p.f} x={1150} y={480} dir={-1} /><Tag x={960} y={200} text="CAVITÀ NASALI ENORMI" t={p.t} at={0.2} size={62} c="#ffe27a" /></Board>,
  '3.21': (p) => <Board f={p.f} bg="LAB"><g transform="translate(860 540) scale(1.3)"><Skull id="e2sk3b" wire /></g><Tag x={960} y={200} text="OLFATTO STRAORDINARIO" t={p.t} at={0.2} size={62} c="#7ff0ff" /></Board>,
  '3.22': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.02, 1.1]} snow><Actor kind="bear" id="b322" f={p.f} x={720} depth="mid" view="q3f" /><ScentWaves f={p.f} x={1120} y={560} dir={-1} /><Tag x={1360} y={240} text="FIUTA DA 10 KM" t={p.t} at={0.2} size={58} c="#ffe27a" /></WorldStage>,
  '3.23': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.04, 1.14]} snow mist={0.28}><Actor kind="person" id="p323" f={p.f} x={480} depth="mid" view="q3b" /><Actor kind="bear" id="b323" f={p.f} x={1460} depth="far" dir={-1} /></WorldStage>,

  /* ---------------- ГЛАВА 4: пещеры-ловушки и следы в камне (16 фраз) ---------------- */
  '4.1': (p) => <Clip id="18_museum_skeleton" f={p.f} from={0} tag="NON SOLO OSSA SPARSE" t={p.t} />,
  '4.2': (p) => <g><PhotoCard {...p} bg="B3" zoom={[1.0, 1.09]} dust darken={0.2} /><Cap text="LUOGHI INQUIETANTI" t={p.t} at={0.15} y={540} size={82} c="#ffe27a" /></g>,
  '4.3': [[0, (p) => <MapScene {...p} view={VIEWS.us} ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Wyoming', at: 0.2}]} title="NATURAL TRAP CAVE" />], [0.5, (p) => <DocPhoto file="photo_natural_trap_cave.jpg" t={p.t} d={p.d} sub="Wyoming · Bureau of Land Management" tag="NATURAL TRAP CAVE" />]],
  '4.4': (p) => <g><WorldStage {...p} loc="BCAVE_PLAIN" zoom={[1.02, 1.12]} dust><g transform="translate(640 870) scale(0.75)"><Bone x={0} y={0} s={1.4} /></g><g transform="translate(1160 880) scale(0.8)"><Skull id="sk44" /></g><HeightRuler t={p.t} x={1460} yBot={920} yTop={180} label="26 M" color="#ff8a6a" /></WorldStage><Cap text="BARATRO DI 26 METRI" t={p.t} at={0.2} y={190} size={74} c="#ffe27a" /></g>,
  '4.5': (p) => <Clip id="02_mammoth_dig" f={p.f} from={18} sub="Fossili del Pleistocene" tag="MIGLIAIA DI SCHELETRI" t={p.t} />,
  '4.6': (p) => <DocPhoto file="photo_arctodus_skeleton.jpg" t={p.t} d={p.d} sub="Capsula del tempo glaciale" tag="CAPSULA DEL TEMPO" />,
  '4.7': (p) => <MapScene {...p} view={VIEWS.us} ranges={[{k: 'arctodus', at: -1}]} cities={[{n: 'Missouri', at: 0.2}]} title="GROTTA DI RIVERBLUFF" />,
  '4.8': (p) => <Clip id="27_limestone_cave" f={p.f} from={1} tag="SIGILLATA DA 50.000 ANNI" t={p.t} />,
  '4.9': (p) => <WorldStage {...p} loc="BCAVE_PLAIN" zoom={[1.02, 1.1]} panX={[-20, 20]} dust><Actor kind="person" id="p49" f={p.f} x={520} depth="mid" walk={1} walkFor={2.6} /></WorldStage>,
  '4.10': (p) => <WorldStage {...p} loc="BCAVE" zoom={[1.06, 1.16]} cx={1140} cy={450} dust><Actor kind="person" id="p410" f={p.f} x={620} depth="mid" view="q3f" /></WorldStage>,
  '4.11': (p) => <Clip id="27_limestone_cave" f={p.f} from={8} />,
  '4.12': (p) => <g><PhotoCard {...p} bg="B7" zoom={[1.06, 1.18]} panX={[-20, -35]} dust /><Tag x={960} y={195} text="GRAFFI NELLA ROCCIA" t={p.t} at={0.2} size={66} c="#ff8a6a" /></g>,
  '4.13': (p) => <WorldStage {...p} loc="BCAVE" zoom={[1.0, 1.09]} panX={[-18, 18]} dust><Actor kind="person" id="p413" f={p.f} x={540} depth="mid" view="q3f" /><Actor kind="bearRear" id="br413" f={p.f} x={1080} depth="mid" scale={0.96} roar={0.55} /><HeightRuler t={p.t} x={1440} yBot={925} yTop={215} label="4,5 M" /></WorldStage>,
  '4.14': (p) => <Board f={p.f} bg="B7"><Cap text="50.000 ANNI NELLA PIETRA" t={p.t} at={0.2} y={540} size={74} c="#ffe27a" /></Board>,
  '4.15': (p) => <Clip id="01_labrea_trove" f={p.f} from={18} sub="La Brea Tar Pits, Los Angeles" t={p.t} />,
  '4.16': (p) => <Clip id="01_labrea_trove" f={p.f} from={42} sub="Intrappolati nell'asfalto" tag="LA BREA TAR PITS" t={p.t} />,

  /* ---------------- ГЛАВА 5: научный детектив — 3 теории питания (22 фразы) ---------------- */
  '5.1': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.02, 1.1]} birds><Actor kind="bear" id="b51" f={p.f} x={920} depth="mid" view="q3f" /><Tag x={960} y={195} text="COME SI PROCURAVA IL CIBO?" t={p.t} at={0.2} size={58} c="#ffe27a" /></WorldStage>,
  '5.2': (p) => <Clip id="25_brown_bear_river" f={p.f} from={8} tag="UN GIGANTE DA SFAMARE" t={p.t} />,
  '5.3': (p) => <Board f={p.f} bg="LAB"><Cap text="TRE TEORIE SCIENTIFICHE" t={p.t} at={0.1} y={540} size={82} c="#ffe27a" /></Board>,
  '5.4': (p) => <g><PhotoCard {...p} bg="B4" zoom={[1.02, 1.1]} panX={[-25, 25]} dust darken={0.15} /><Tag x={960} y={220} text="TEORIA 1: VELOCISTA" t={p.t} at={0.2} size={66} c="#ffe27a" /></g>,
  '5.5': (p) => <g><WorldStage {...p} loc="PAMPAS" zoom={[1.02, 1.1]} panX={[-35, 35]} dust><Actor kind="bear" id="b55" f={p.f} x={380} depth="mid" walk={1} /><Actor kind="horse" id="h55" f={p.f} x={1120} depth="mid" walk={1} /></WorldStage><Speedometer t={p.t} x={960} y={280} label="50–60 KM/H" /></g>,
  '5.6': (p) => <Clip id="13_horses_vertical" f={p.f} from={1} tag="INSEGUIMENTO IN CAMPO APERTO?" t={p.t} />,
  '5.7': (p) => <Board f={p.f} bg="LAB"><g transform="translate(960 560) scale(1.5)"><Bone x={0} y={0} s={1.8} /></g><path d="M920 495 L995 625" stroke="#ff6a4a" strokeWidth={10} strokeLinecap="round" opacity={pop(p.t, 0.4)} /><Tag x={960} y={210} text="MA C'È UN PROBLEMA" t={p.t} at={0.2} size={66} c="#ff8a6a" /></Board>,
  '5.8': (p) => <DocPhoto file="photo_arctodus_skeleton.jpg" t={p.t} d={p.d} sub="Articolazioni rigide" tag="SOLO IN LINEA RETTA" />,
  '5.9': (p) => <Board f={p.f} bg="B4"><g transform="translate(940 880) scale(0.95)"><Bear id="e2b59" f={p.f} /></g><g opacity={pop(p.t, 0.5)}><path d="M840 360 L1080 580 M1080 360 L840 580" stroke="#ff6a4a" strokeWidth={24} strokeLinecap="round" /></g><Tag x={960} y={210} text="NO CURVE BRUSCHE" t={p.t} at={0.2} size={64} c="#ff8a6a" /></Board>,
  '5.10': (p) => <Board f={p.f} bg="B1"><Tag x={960} y={440} text="1995 · PAUL MATHEUS" t={p.t} at={0.15} size={56} c="#7ff0ff" /><Tag x={960} y={560} text="TEORIA 2: CLEPTOPARASSITA" t={p.t} at={0.4} size={68} c="#ffe27a" /></Board>,
  '5.11': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.04, 1.14]} shake={p.t < 0.4 ? 0.35 : 0} snow><Actor kind="bearRear" id="br511" f={p.f} x={960} depth="mid" scale={1.0} roar={0.75} /><Tag x={960} y={195} text="IL BULLO DELL'ERA GLACIALE" t={p.t} at={0.2} size={60} c="#ff8a6a" /></WorldStage>,
  '5.12': (p) => <PhotoCard {...p} bg="B17" zoom={[1.02, 1.12]} panX={[-25, 25]} />,
  '5.13': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.02, 1.1]} snow><Actor kind="bear" id="b513" f={p.f} x={680} depth="mid" view="q3f" /><ScentWaves f={p.f} x={1120} y={580} dir={-1} /></WorldStage>,
  '5.14': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.02, 1.1]} birds><Actor kind="cat" id="c514" f={p.f} x={540} depth="mid" dir={-1} walk={1} walkFor={2.4} /><Actor kind="bearRear" id="br514" f={p.f} x={1360} depth="mid" dir={-1} roar={0.7} /></WorldStage>,
  '5.15': (p) => <Board f={p.f} bg="LAB"><Tag x={960} y={540} text="LA RISPOSTA DEFINITIVA?" t={p.t} at={0.15} size={76} c="#ffe27a" /></Board>,
  '5.16': (p) => <Board f={p.f} bg="LAB"><Tag x={960} y={200} text="ISOTOPI DI AZOTO E USURA DENTALE" t={p.t} at={0.2} size={54} c="#7ff0ff" /><g transform="translate(880 560) scale(1.3)"><Skull id="e2sk516" wire /></g></Board>,
  '5.17': (p) => <Board f={p.f} bg="LAB"><Tag x={960} y={450} text="BORJA FIGUEIRIDO · 2010" t={p.t} at={0.15} size={56} c="#7ff0ff" /><Tag x={960} y={570} text="UNA STORIA PIÙ RICCA" t={p.t} at={0.45} size={74} c="#ffe27a" /></Board>,
  '5.18': (p) => <Board f={p.f} bg="B10"><DietCompare t={p.t} /></Board>,
  '5.19': [[0, (p) => <Clip id="21_grizzly_yellowstone" f={p.f} from={1} tag="COME UN SUPER-GRIZZLY" t={p.t} />], [0.55, (p) => <WorldStage {...p} loc="TAIGA" zoom={[1.02, 1.1]} panX={[-20, 20]}><Actor kind="bear" id="b519" f={p.f} x={560} depth="mid" walk={1} walkFor={2.6} /></WorldStage>]],
  '5.20': (p) => <Clip id="12_bison_herd" f={p.f} from={16} tag="AL NORD: CARNE E CARCASSE" t={p.t} />,
  '5.21': (p) => <g><PhotoCard {...p} bg="B10" zoom={[1.04, 1.14]} panX={[20, -20]} /><Tag x={960} y={195} text="AL SUD: RADICI E BACCHE" t={p.t} at={0.2} size={60} c="#9ef0b0" /></g>,
  '5.22': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.04, 1.12]} snow><Actor kind="bearRear" id="br522" f={p.f} x={960} depth="mid" scale={1.0} roar={0.65} /><Tag x={960} y={195} text="OPPORTUNISTA SUPREMO" t={p.t} at={0.2} size={64} c="#ffe27a" /></WorldStage>,

  ...EP2_SHOTS_CH6_9,
};
