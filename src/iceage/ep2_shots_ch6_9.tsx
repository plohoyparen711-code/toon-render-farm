// Раскадровка выпуска №2 (Arctodus simus), главы 6–9 (IT) — v4: идеальный баланс 2.5D-анимаций, HD-видео и уникальных 2K-артов без повторов.
import React from 'react';
import {Clip, DocPhoto} from './footage';
import {P, k01, pop, Tag, Cap, MapScene, VIEWS, Board, Bars, Skull} from './scenes';
import {Bear, Cat, DireWolf} from './cast';
import {WorldStage, PhotoCard, Actor} from './ep2_scenes';
import {HeightRuler, ChoiceCard, ScentWaves} from './ep2_gfx';
import type {Entry} from './shots';

const BEAR_RANGE = {lon: -104, lat: 43, s: 12.2};

export const EP2_SHOTS_CH6_9: Record<string, Entry> = {
  /* ---------------- ГЛАВА 6: битва титанов и конкуренты (19 фраз) ---------------- */
  '6.1': (p) => <g><PhotoCard {...p} bg="B13" zoom={[1.0, 1.1]} panX={[-20, 20]} snow darken={0.18} /><Cap text="LO SCONTRO TRA TITANI" t={p.t} at={0.15} y={540} size={82} c="#ffe27a" /></g>,
  '6.2': (p) => <Clip id="07_lions_feeding" f={p.f} from={2} tag="ATTORNO ALLA STESSA CARCASSA" t={p.t} />,
  '6.3': (p) => <Board f={p.f} bg="LAB"><Tag x={960} y={200} text="TRE RIVALI SPAVENTOSI" t={p.t} at={0.1} size={64} c="#ffe27a" /><g transform={`translate(360 800) scale(${0.75 * pop(p.t, 0.2)})`}><DireWolf id="r63w" f={p.f} /></g><g transform={`translate(960 800) scale(${0.78 * pop(p.t, 0.7)})`}><Cat id="r63s" f={p.f} /></g><g transform={`translate(1540 800) scale(${0.76 * pop(p.t, 1.2)})`}><Cat id="r63l" kind="lion" f={p.f} /></g></Board>,
  '6.4': [[0, (p) => <Clip id="23_wolves_snow" f={p.f} from={1} tag="AENOCYON DIRUS · METALUPO" t={p.t} />], [0.55, (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.02, 1.1]} panX={[-25, 25]} snow><Actor kind="wolf" id="w64a" f={p.f} x={420} depth="far" walk={1} /><Actor kind="wolf" id="w64b" f={p.f + 10} x={680} depth="mid" walk={1} /></WorldStage>]],
  '6.5': (p) => <WorldStage {...p} loc="OAK" zoom={[1.04, 1.12]} panX={[-20, 20]}><Actor kind="cat" id="c65" f={p.f} x={680} depth="mid" walk={1} walkFor={2.4} pose={{gape: 0.35}} /><Tag x={1360} y={260} text="SMILODON · 200 KG" t={p.t} at={0.2} size={52} c="#ffe27a" /></WorldStage>,
  '6.6': [[0, (p) => <Clip id="06_lion_pride" f={p.f} from={4} tag="PANTHERA ATROX · 400 KG" t={p.t} />], [0.55, (p) => <WorldStage {...p} loc="PAMPAS" zoom={[1.02, 1.1]} panX={[20, -20]} dust><Actor kind="lion" id="l66" f={p.f} x={680} depth="mid" walk={1} walkFor={2.5} /></WorldStage>]],
  '6.7': (p) => <Board f={p.f} bg="LAB"><line x1={1040} y1={140} x2={880} y2={980} stroke="#ffe27a" strokeWidth={8} opacity={0.45} /><g transform="translate(540 880) scale(0.95)"><Cat id="e2c67" f={p.f} pose={{gape: 0.4}} /></g><g transform="translate(1380 880) scale(-0.92 0.92)"><Bear id="e2b67" f={p.f} jaw={0.5} /></g><Tag x={960} y={500} text="VS" t={p.t} at={0.1} size={135} c="#ff8a6a" /></Board>,
  '6.8': (p) => <Board f={p.f} bg="LAB"><Bars {...p} title="CONFRONTO DI PESO" max={1000} rows={[{label: 'METALUPO', v: 70, c: '#7a8a98'}, {label: 'SMILODON', v: 200, c: '#e8742a'}, {label: 'LEONE AM.', v: 400, c: '#d9a44a'}, {label: 'ARCTODUS', v: 950, c: '#ffe27a'}]} /></Board>,
  '6.9': (p) => <Board f={p.f} bg="LAB"><Bars {...p} title="4–5 VOLTE PIÙ PESANTE" max={1000} rows={[{label: 'SMILODON', v: 200, c: '#e8742a'}, {label: 'ARCTODUS', v: 950, c: '#ffe27a'}]} at={0} /></Board>,
  '6.10': (p) => <Board f={p.f} bg="LAB"><g transform="translate(960 540) scale(1.4)"><Skull id="sk610" /></g><Tag x={960} y={210} text="ZANNE CHIRURGICHE, MA FRAGILI" t={p.t} at={0.2} size={56} c="#ff8a6a" /></Board>,
  '6.11': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.05, 1.15]} panX={[20, -20]}><Actor kind="cat" id="c611" f={p.f} x={560} depth="mid" pose={{crouch: 0.4, gape: 0.7}} /><Actor kind="bear" id="b611" f={p.f} x={1340} depth="mid" dir={-1} jaw={0.45} /></WorldStage>,
  '6.12': (p) => <g><WorldStage {...p} loc="BERINGIA" zoom={[1.08, 1.2]} shake={p.t > 0.25 && p.t < 0.9 ? 0.65 : 0} snow><Actor kind="bearRear" id="br612" f={p.f} x={960} depth="mid" scale={1.0} roar={0.9} /></WorldStage><Cap text="UN COLPO MORTALE" t={p.t} at={0.2} y={210} size={82} c="#ff8a6a" /></g>,
  '6.13': (p) => <WorldStage {...p} loc="PAMPAS" zoom={[1.02, 1.1]} panX={[-20, 20]} dust><Actor kind="lion" id="l613" f={p.f} x={520} depth="mid" dir={-1} walk={1} walkFor={2.4} /><Actor kind="bear" id="b613" f={p.f} x={1380} depth="mid" dir={-1} /></WorldStage>,
  '6.14': (p) => <Clip id="06_lion_pride" f={p.f} from={10} tag="SCONTRI RARISSIMI" t={p.t} />,
  '6.15': (p) => <Clip id="07_lions_feeding" f={p.f} from={8} tag="UN PREDATORE FERITO MUORE" t={p.t} />,
  '6.16': (p) => <PhotoCard {...p} bg="B12" zoom={[1.0, 1.12]} panY={[35, -20]} snow />,
  '6.17': [[0, (p) => <Clip id="23_wolves_snow" f={p.f} from={8} tag="I METALUPI SI RITIRANO" t={p.t} />], [0.5, (p) => <PhotoCard {...p} bg="B16" zoom={[1.02, 1.12]} panX={[20, -20]} snow />]],
  '6.18': (p) => <WorldStage {...p} loc="YUKON" zoom={[1.02, 1.1]} panX={[25, -25]} birds><Actor kind="bearRear" id="br618" f={p.f} x={1360} depth="mid" scale={0.95} dir={-1} roar={0.7} /><Actor kind="cat" id="c618" f={p.f} x={600} depth="near" scale={0.82} dir={-1} walk={1} walkFor={3.0} pose={{crouch: 0.25}} /></WorldStage>,
  '6.19': (p) => <Board f={p.f} bg="B1"><Cap text="IL RE DELLA CARCASSA" t={p.t} at={0.15} y={540} size={82} c="#ffe27a" /></Board>,

  /* ---------------- ГЛАВА 7: «медвежий барьер» и первые люди в Америке (14 фраз) ---------------- */
  '7.1': (p) => <g><PhotoCard {...p} bg="B9" zoom={[1.0, 1.09]} panX={[-20, 20]} snow darken={0.2} /><Cap text="LA BARRIERA DEGLI ORSI" t={p.t} at={0.15} y={540} size={82} c="#ffe27a" /></g>,
  '7.2': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.0, 1.08]} panX={[-30, 30]} snow birds><Actor kind="person" id="p72" f={p.f} x={360} depth="mid" walk={1} walkFor={3.0} /><Actor kind="bear" id="b72" f={p.f} x={1520} depth="far" dir={-1} view="q3f" /></WorldStage>,
  '7.3': (p) => <MapScene {...p} view={VIEWS.na} ice title="SIBERIA → BERINGIA · 20.000 ANNI FA" />,
  '7.4': (p) => <MapScene {...p} view={VIEWS.na} ice cities={[{n: 'Anchorage', at: 0.3}]} title="ESPANSIONE BLOCCATA?" />,
  '7.5': (p) => <Clip id="22_alaska_glacier_aerial" f={p.f} from={3} tag="GHIACCIAI IMMENSI" t={p.t} />,
  '7.6': (p) => <Board f={p.f} bg="B2"><Tag x={960} y={440} text="VALERIUS GEIST" t={p.t} at={0.15} size={58} c="#7ff0ff" /><Tag x={960} y={560} text="LA BARRIERA DEGLI ORSI" t={p.t} at={0.45} size={74} c="#ffe27a" /></Board>,
  '7.7': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.02, 1.1]} panX={[-25, 25]} snow><Actor kind="person" id="p77a" f={p.f} x={440} depth="mid" walk={1} walkFor={2.5} /><Actor kind="person" id="p77b" f={p.f + 12} x={240} depth="far" walk={1} walkFor={2.5} /></WorldStage>,
  '7.8': [[0, (p) => <Clip id="28_caribou_tundra" f={p.f} from={2} tag="ODORE NEL VENTO" t={p.t} />], [0.55, (p) => <g><PhotoCard {...p} bg="B6" zoom={[1.02, 1.1]} snow /><ScentWaves f={p.f} x={1020} y={560} dir={1} /></g>]],
  '7.9': (p) => <Clip id="31_campfire_night" f={p.f} from={1} tag="NESSUNA PAURA DEL FUOCO" t={p.t} />,
  '7.10': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.06, 1.16]} shake={p.t < 0.4 ? 0.35 : 0} snow><Actor kind="person" id="p710" f={p.f} x={500} depth="mid" view="back" /><Actor kind="bearRear" id="br710" f={p.f} x={1260} depth="mid" dir={-1} roar={0.75} /></WorldStage>,
  '7.11': (p) => <WorldStage {...p} loc="NTUNDRA" zoom={[1.04, 1.12]} snow mist={0.25}><Actor kind="bear" id="b711" f={p.f} x={960} depth="mid" view="front" /><Tag x={960} y={190} text="NESSUNA PAURA DELL'UOMO" t={p.t} at={0.2} size={56} c="#ff8a6a" /></WorldStage>,
  '7.12': (p) => <Board f={p.f} bg="LAB"><Tag x={960} y={480} text="GHIACCIO O PREDATORI?" t={p.t} at={0.15} size={74} c="#ffe27a" /><Tag x={960} y={590} text="UN DIBATTITO ANCORA APERTO" t={p.t} at={0.6} hand size={50} /></Board>,
  '7.13': (p) => <MapScene {...p} view={VIEWS.americas} ice ranges={[{k: 'arctodus', at: -1}]} title="13.000 ANNI FA" />,
  '7.14': (p) => <MapScene {...p} view={VIEWS.americas} cities={[{n: 'Anchorage', at: 0.1}, {n: 'Los Angeles', at: 0.6}, {n: 'Mexico City', at: 1.1}, {n: 'Buenos Aires', at: 1.6}]} title="ESPANSIONE IN TUTTE LE AMERICHE" />,

  /* ---------------- ГЛАВА 8: интерактивная встреча в сумерках (28 фраз) ---------------- */
  '8.1': (p) => <PhotoCard {...p} bg="B1" zoom={[1.0, 1.09]} panX={[-20, 20]} snow />,
  '8.2': (p) => <Clip id="24_aurora_alaska" f={p.f} from={0} tag="ALASKA · AURORA BOREALE" t={p.t} />,
  '8.3': (p) => <WorldStage {...p} loc="NTUNDRA" zoom={[1.03, 1.12]} shake={p.t < 0.5 ? 0.35 : 0} snow><Actor kind="person" id="p83" f={p.f} x={480} depth="mid" view="back" /><Actor kind="bearRear" id="br83" f={p.f} x={1320} depth="mid" dir={-1} roar={0.75} /></WorldStage>,
  '8.4': (p) => <Clip id="29_snow_blizzard" f={p.f} from={5} look="night" tag="30 METRI DI DISTANZA" t={p.t} />,
  '8.5': (p) => <Board f={p.f} bg="B9"><Cap text="HAI TRE SCELTE" t={p.t} at={0.1} y={540} size={96} c="#ffe27a" /></Board>,
  '8.6': (p) => <Board f={p.f} bg="B9"><ChoiceCard t={p.t} num="SCELTA 1" title="CORRI VIA" color="#ff6a4a" icon="x" /></Board>,
  '8.7': (p) => <WorldStage {...p} loc="NTUNDRA" zoom={[1.02, 1.1]} panX={[20, -20]} snow><Actor kind="person" id="p87" f={p.f} x={640} depth="mid" dir={-1} walk={1} /></WorldStage>,
  '8.8': (p) => <Board f={p.f} bg="B9"><ChoiceCard t={p.t} num="ERRORE FATALE" title="NON SCAPPARE" color="#ff6a4a" icon="x" /></Board>,
  '8.9': (p) => <PhotoCard {...p} bg="B17" zoom={[1.05, 1.16]} panX={[25, -25]} />,
  '8.10': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.02, 1.1]} panX={[-35, 35]} snow><Actor kind="bear" id="b810" f={p.f} x={340} depth="mid" walk={1} /><Actor kind="person" id="p810" f={p.f} x={1080} depth="mid" walk={1} /></WorldStage>,
  '8.11': (p) => <Clip id="25_brown_bear_river" f={p.f} from={11} tag="ISTINTO DI INSEGUIMENTO" t={p.t} />,
  '8.12': (p) => <WorldStage {...p} loc="NTUNDRA" zoom={[1.04, 1.14]} panX={[-30, 30]} snow><Actor kind="bear" id="b812" f={p.f} x={480} depth="near" scale={0.92} walk={1} /><Actor kind="person" id="p812" f={p.f} x={1180} depth="near" scale={0.9} walk={1} /></WorldStage>,
  '8.13': (p) => <Board f={p.f} bg="B10"><ChoiceCard t={p.t} num="SCELTA 2" title="SALI SU UN ALBERO" color="#ffd890" icon="warn" /></Board>,
  '8.14': (p) => <DocPhoto file="photo_beringia_tundra.jpg" t={p.t} d={p.d} sub="Steppa aperta senza alberi" tag="ALBERI RARISSIMI" />,
  '8.15': (p) => <PhotoCard {...p} bg="B7" zoom={[1.06, 1.18]} dust />,
  '8.16': (p) => <WorldStage {...p} loc="TAIGA" zoom={[1.04, 1.14]}><Actor kind="bearRear" id="br816" f={p.f} x={960} depth="mid" scale={0.98} roar={0.8} /><HeightRuler t={p.t} x={1360} yBot={925} yTop={215} label="> 4,5 M" color="#ff8a6a" /></WorldStage>,
  '8.17': (p) => <WorldStage {...p} loc="TAIGA" zoom={[1.1, 1.22]} shake={p.t < 0.4 ? 0.35 : 0}><Actor kind="bearRear" id="br817" f={p.f} x={960} depth="mid" scale={1.0} roar={0.9} /><Tag x={960} y={190} text="TI RAGGIUNGE DA TERRA" t={p.t} at={0.2} size={56} c="#ff8a6a" /></WorldStage>,
  '8.18': (p) => <Board f={p.f} bg="B9"><ChoiceCard t={p.t} num="SCELTA 3" title="RESTA CALMO" color="#9ef0b0" icon="check" /></Board>,
  '8.19': (p) => <Clip id="24_aurora_alaska" f={p.f} from={8} tag="DOMINA IL PANICO" t={p.t} />,
  '8.20': (p) => <Clip id="20_grizzly_alaska" f={p.f} from={4} tag="REGOLE CON I GRANDI ORSI" t={p.t} />,
  '8.21': (p) => <WorldStage {...p} loc="NTUNDRA" zoom={[1.02, 1.09]} snow><Actor kind="person" id="p821" f={p.f} x={560} depth="mid" view="front" />{[1, 2].map((i) => <circle key={i} cx={560} cy={620} r={34 + ((p.f * 3 + i * 50) % 120)} fill="none" stroke="#9ef0b0" strokeWidth={4} opacity={0.5} />)}<Actor kind="bear" id="b821" f={p.f} x={1360} depth="mid" dir={-1} /><Tag x={960} y={190} text="VOCE BASSA E FERMA" t={p.t} at={0.2} size={58} c="#ffe27a" /></WorldStage>,
  '8.22': (p) => <Clip id="21_grizzly_yellowstone" f={p.f} from={6} tag="NON SFIDARLO CON LO SGUARDO" t={p.t} />,
  '8.23': (p) => <WorldStage {...p} loc="NTUNDRA" zoom={[1.0, 1.08]} panX={[20, -20]} snow><Actor kind="person" id="p823" f={p.f} x={580} depth="mid" dir={-1} walk={1} walkFor={2.8} /><Actor kind="bear" id="b823" f={p.f} x={1380} depth="mid" dir={-1} /></WorldStage>,
  '8.24': (p) => <PhotoCard {...p} bg="B9" zoom={[1.02, 1.1]} snow />,
  '8.25': (p) => <Clip id="12_bison_herd" f={p.f} from={18} tag="LA SUA PRIORITÀ È LA CARCASSA" t={p.t} />,
  '8.26': (p) => <WorldStage {...p} loc="NTUNDRA" zoom={[1.0, 1.08]} panX={[25, -25]} snow><Actor kind="person" id="p826" f={p.f} x={520} depth="mid" dir={-1} walk={1} /><Actor kind="bear" id="b826" f={p.f} x={1440} depth="far" dir={-1} /></WorldStage>,
  '8.27': (p) => <Clip id="24_aurora_alaska" f={p.f} from={12} />,
  '8.28': (p) => <PhotoCard {...p} bg="B8" zoom={[1.0, 1.08]} snow />,

  /* ---------------- ГЛАВА 9: вымирание, гризли и очковый медведь (22 фразы) ---------------- */
  '9.1': (p) => <g><PhotoCard {...p} bg="B2" zoom={[1.0, 1.09]} panX={[-20, 20]} snow darken={0.22} /><Cap text="PERCHÉ È SCOMPARSO?" t={p.t} at={0.15} y={540} size={82} c="#ffe27a" /></g>,
  '9.2': (p) => <MapScene {...p} view={VIEWS.na} ice ranges={[{k: 'arctodus', at: -1}]} title="11.500 ANNI FA" />,
  '9.3': (p) => <Clip id="22_alaska_glacier_aerial" f={p.f} from={10} tag="IL CLIMA SI RISCALDA" t={p.t} />,
  '9.4': [[0, (p) => <PhotoCard {...p} bg="B4" zoom={[1.0, 1.08]} dust />], [0.5, (p) => <PhotoCard {...p} bg="B10" zoom={[1.0, 1.09]} panX={[-20, 20]} />]],
  '9.5': [[0, (p) => <Clip id="12_bison_herd" f={p.f} from={22} tag="MEGAFAUNA SCOMPARSA" t={p.t} />], [0.55, (p) => <Clip id="28_caribou_tundra" f={p.f} from={4} tag="PREDE ESTINTE" t={p.t} />]],
  '9.6': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.02, 1.1]} snow mist={0.3}><Actor kind="bear" id="b96" f={p.f} x={560} depth="mid" walk={1} walkFor={2.6} /><Tag x={1280} y={240} text="MENO CARCASSE" t={p.t} at={0.2} size={58} c="#ff8a6a" /></WorldStage>,
  '9.7': (p) => <Board f={p.f} bg="B2"><Cap text="DUE NUOVI CONCORRENTI" t={p.t} at={0.1} y={540} size={78} c="#ffe27a" /></Board>,
  '9.8': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.02, 1.1]} panX={[-25, 25]} snow><Actor kind="person" id="p98a" f={p.f} x={520} depth="mid" walk={1} walkFor={2.5} /><Actor kind="person" id="p98b" f={p.f + 15} x={320} depth="far" walk={1} walkFor={2.5} /><Tag x={1320} y={240} text="GLI ESSERI UMANI" t={p.t} at={0.2} size={58} c="#ffe27a" /></WorldStage>,
  '9.9': (p) => <MapScene {...p} view={BEAR_RANGE} ice cities={[{n: 'Anchorage', at: 0.2}]} title="L'ARRIVO DEL GRIZZLY" />,
  '9.10': (p) => <Clip id="20_grizzly_alaska" f={p.f} from={9} tag="PIÙ PICCOLO E AGILE" t={p.t} />,
  '9.11': (p) => <WorldStage {...p} loc="BERINGIA" zoom={[1.04, 1.12]} snow mist={0.38}><Actor kind="bearRear" id="br911" f={p.f} x={960} depth="mid" roar={0.2} opacity={1 - k01(p.t, 0.4, 2.4) * 0.65} /><Tag x={960} y={210} text="ESTINTO" t={p.t} at={0.2} size={88} c="#ff8a6a" /></WorldStage>,
  '9.12': (p) => <Board f={p.f} bg="B11"><Cap text="MA NON DEL TUTTO" t={p.t} at={0.1} y={540} size={84} c="#ffe27a" /></Board>,
  '9.13': (p) => <Clip id="21_grizzly_yellowstone" f={p.f} from={4} tag="NON È IL GRIZZLY" t={p.t} />,
  '9.14': (p) => <DocPhoto file="photo_spectacled_bear.jpg" t={p.t} d={p.d} sub="Tremarctos ornatus · Ande" tag="ORSO DAGLI OCCHIALI" />,
  '9.15': (p) => <PhotoCard {...p} bg="B15" zoom={[1.0, 1.1]} panX={[-20, 20]} mist={0.15} />,
  '9.16': (p) => <WorldStage {...p} loc="CLOUD" zoom={[1.02, 1.1]} panX={[-20, 20]} mist={0.2}><Actor kind="bear" id="b916" f={p.f} x={640} depth="mid" scale={0.68} walk={1} walkFor={2.6} /><Tag x={960} y={200} text="UN PICCOLO SOPRAVVISSUTO" t={p.t} at={0.2} size={58} c="#ffe27a" /></WorldStage>,
  '9.17': (p) => <g><PhotoCard {...p} bg="B11" zoom={[1.0, 1.08]} darken={0.2} /><Tag x={960} y={540} text="CHI È IL PROSSIMO?" t={p.t} at={0.1} size={90} c="#ffe27a" /></g>,
  '9.18': (p) => <WorldStage {...p} loc="BERINGIA_DAY" zoom={[1.02, 1.1]} snow><Actor kind="lion" id="l918" f={p.f} x={680} depth="mid" walk={1} walkFor={2.4} /><Tag x={960} y={200} text="LEONE DELLE CAVERNE?" t={p.t} at={0.1} size={66} c="#ffe27a" /></WorldStage>,
  '9.19': (p) => <Board f={p.f} bg="B4"><Cap text="RINOCERONTE LANOSO?" t={p.t} at={0.1} y={540} size={84} c="#ffe27a" /></Board>,
  '9.20': (p) => <g><PhotoCard {...p} bg="B16" zoom={[1.02, 1.12]} snow /><Tag x={960} y={200} text="I BRANCHI DI METALUPI?" t={p.t} at={0.1} size={66} c="#ffe27a" /></g>,
  '9.21': (p) => <Board f={p.f} bg="B8"><Cap text="SCRIVILO NEI COMMENTI" t={p.t} at={0.1} y={540} size={76} c="#ffe27a" /></Board>,
  '9.22': (p) => <g opacity={1 - k01(p.t, 1.2, 2.4)}><PhotoCard {...p} bg="B1" zoom={[1.0, 1.06]} snow darken={0.25} /><Cap text="ICE AGE ENCOUNTERS" t={p.t} at={0} y={540} size={92} c="#ffe27a" /></g>,
};
