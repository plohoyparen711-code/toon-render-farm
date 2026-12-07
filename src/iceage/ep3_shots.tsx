// Эпизод 3 (пещерный лев, IT): раскадровка по фразам озвучки. Ключ «глава.фраза»; массив = склейки внутри фразы
// [доля фразы, кадр]. Кадр получает {t, f, d}: секунды и кадры (30 fps) от начала склейки, d — её длина.
import React from 'react';
import {SP, Plate, FlyShot, Card, EuroMap, SizeCompare, Note, PhotoObj, MovePlate, MoveCams} from './ep3_kit';
import mvFace from './ep3cams/c1_face_move.json';
import mvLow from './ep3cams/c1_low_move.json';
import mvRun from './ep3cams/c1_run_move.json';
import mvToward from './ep3cams/c1_toward_move.json';
import mvAway from './ep3cams/c1_away_move.json';
import c1grass from './ep3cams/c1_grass_cam.json';
import c1run from './ep3cams/c1_run_cam.json';
import {EP3_SHOTS_2_9} from './ep3_shots_2_9';

type Shot = (p: SP) => React.ReactNode;
export type Entry = Shot | [number, Shot][];

const ITALY_N = {lon: 10.6, lat: 45.1, s: 150};
const MILANO = {lon: 9.5, lat: 45.45, s: 240};
const EUROPE = {lon: 16, lat: 48.5, s: 37};

export const EP3_SHOTS: Record<string, Entry> = {
  // ---------- Глава 1: хук ----------
  // «20 000 лет назад, в нескольких километрах от Милана, охотился лев крупнее любого современного»
  '1.1': [
    [0, (p) => <EuroMap {...p} from={ITALY_N} to={MILANO} pins={[{n: 'Milano', at: 1.2}]} note={{text: '20.000 anni fa', at: 0.4, x: 330, y: 150}} />],
    [0.56, (p) => <FlyShot {...p} />],
  ],
  // «до 350 кг, лапы длиннее»
  '1.2': (p) => <SizeCompare {...p} />,
  // «знаем, как он выглядел, до усов, благодаря двум детёнышам из вечной мерзлоты»
  '1.3': [
    [0, (p) => <MovePlate {...p} id="c1_face" cams={mvFace as MoveCams} lion={{speed: 0.7, u0: 0.3, blinkAt: [1.6]}} />],
    [0.3, (p) => <Card {...p} id="C2" />],
    [0.62, (p) => <g><Card {...p} id="C3" /><Note x={1460} y={170} text="Sparta · 28.000 anni" t={p.t} at={0.6} /></g>],
  ],
  // «и, скорее всего, у него не было гривы»
  '1.4': [
    [0, (p) => <MovePlate {...p} id="c1_toward" cams={mvToward as MoveCams} lion={{view: 'front', speed: 1.2, blinkAt: [1.9]}} />],
    [0.52, (p) => <Card {...p} id="C5" cx={900} cy={560} s={1.06} />],
  ],
  // «где он жил в Италии и Европе, поверх сегодняшних городов»
  '1.5': (p) => (
    <EuroMap {...p} from={EUROPE} to={{...EUROPE, s: 40}} range={0.5} ice
      pins={[{n: 'Londra', at: 2.4}, {n: 'Parigi', at: 2.8}, {n: 'Madrid', at: 3.2}, {n: 'Berlino', at: 3.6}, {n: 'Varsavia', at: 4.0}, {n: 'Milano', at: 4.5}]} />
  ),
  // «почему его рисовали в пещерах, как он выживал в морозы и что было при встрече с пещерным медведем»
  '1.6': [
    [0, (p) => <Card {...p} id="C9" />],
    [0.36, (p) => <Card {...p} id="C10" />],
    [0.69, (p) => <Card {...p} id="C15" />],
  ],
  // «но сначала — загадка, которая больше века ставила учёных в тупик»
  '1.7': (p) => <MovePlate {...p} id="c1_low" cams={mvLow as MoveCams} lion={{speed: 1.0, u0: 0.47, blinkAt: [2.4]}} grade="dusk" />,
  // «пещерный лев был охотником открытых степей, создан бегать при свете солнца»
  '1.8': [
    [0, (p) => <MovePlate {...p} id="c1_run" cams={mvRun as MoveCams} lion={{speed: 2.3, u0: 0.2, blinkAt: [2.1]}} />],
    [0.55, (p) => <MovePlate {...p} id="c1_away" cams={mvAway as MoveCams} lion={{view: 'back', speed: 1.2}} />],
  ],
  // «почему же его скелеты находят в глубине тёмных пещер… с проломленным черепом?»
  '1.9': [
    [0, (p) => <Card {...p} id="C1" />],
    [0.62, (p) => <Card {...p} id="C1" cx={470} cy={560} s={1.75} push={1.06} pan={[40, 0]} />],
  ],
  ...EP3_SHOTS_2_9,
};

void PhotoObj; void Plate; void c1grass; void c1run;
