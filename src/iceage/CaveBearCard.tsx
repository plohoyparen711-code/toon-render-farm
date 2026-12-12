// Кодовый пещерный медведь для 3D-локаций эп. 6 (12-11; копия WolfCard). Кадр тот же: x −760..840, y −900..40.
// Кодовый ужасный волк для вставки в 3D-локации Blender (12-09): прозрачный фон, вид сбоку, морда вправо.
// Поле: x −760..840, y −900..40 в единицах рига (земля y = 0), 1 ед. = 1 px.
// kind: walk / trot — тело на месте, лапы шагают (карточка в Blender едет со скоростью bodyX, формула в blender/code_cards.py);
// stand — стоит, дышит головой и ушами, моргает; lookdown — опускает голову; rise — поднимается из травы (из присяда);
// sink — ложится в траву; tailup — настораживается: хвост и голова вверх, уши торчком.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Quad, quadGait, quadStand, QuadPose} from './quad';
import {CAVE_BEAR} from './cave_bear';

export const CB_CARD_LEN = 300;
export const CB_SPEED: Record<string, number> = {walk: 1.0, trot: 1.8};
export type CaveBearCardProps = {kind: string};
const ss = (t: number) => { const u = Math.max(0, Math.min(1, t)); return u * u * (3 - 2 * u); };
const CROUCH = 200;
const LIE = 195;                                      // лежит: брюхо на земле
// лёжа: передние лапы вытянуты вперёд по земле, задние подогнуты под брюхо (вид сбоку, ничего не уходит в пол)
const lieLegs = (): QuadPose['legs'] => ({hn: {paw: [-150, 0], lift: 0}, hf: {paw: [-90, 0], lift: 0}, fn: {paw: [360, 0], lift: 0}, ff: {paw: [420, 0], lift: 0}});                                   // присяд: тело ниже на 230 ед., лапы на земле, суставы сгибаются

export const CaveBearCard: React.FC<CaveBearCardProps> = ({kind}) => {
  const f = useCurrentFrame(), t = f / 30;
  const blink = f % 97 < 4 || (f + 41) % 151 < 4;
  let p: QuadPose;
  if (kind === 'walk' || kind === 'trot') {
    const tau = t + 3.0, g = quadGait(CAVE_BEAR, tau, CB_SPEED[kind]);
    const cyc = (tau / g.T) * Math.PI * 2, k = kind === 'trot' ? 1.6 : 1;
    p = {dy: g.dy * k, head: Math.sin(cyc * 2) * 1.5 * k + (kind === 'trot' ? 6 : 0), jaw: kind === 'trot' ? 0.18 : 0,
      tail: Math.sin(cyc) * 4 + (kind === 'trot' ? 14 : 0), ear: 0, blink, legs: g.legs};
  } else {
    let dy = 0, head = 0, tail = 0, ear = 0;
    const idle = Math.sin(t * 0.9) * 1.6 + Math.sin(t * 0.37 + 1) * 2.2;  // голова чуть «живёт»
    head = idle; tail = Math.sin(t * 0.6) * 2.5; ear = Math.sin(t * 1.3) > 0.97 ? -8 : 0;
    if (kind === 'lookdown') { head = idle * 0.4 + 26 * ss((t - 0.4) / 1.4); ear = 6 * ss((t - 0.4) / 1.4); }
    if (kind === 'rise') { const u = ss((t - 0.1) / 1.0); dy = CROUCH * (1 - u); head = 10 * (1 - u) + idle * u; }
    if (kind === 'sink') { const u = ss((t - 0.1) / 0.9); dy = CROUCH * u; head = idle + 12 * u; }
    if (kind === 'sleep') { dy = LIE; head = 14; ear = 4; tail = 0; }       // спит: лёг, голова опущена, глаза закрыты (без «дыхания»)
    if (kind === 'wake') { dy = LIE; const u = ss((t - 1.4) / 0.9); head = 14 - 18 * u; ear = 4 - 10 * u; }   // открывает глаза в 1,2 с и поднимает голову
    if (kind === 'tailup') { const u = ss((t - 0.6) / 0.8); tail = 58 * u + Math.sin(t * 4) * 2 * u; head = idle * (1 - u) - 9 * u; ear = -10 * u; }
    const shut = kind === 'sleep' || (kind === 'wake' && t < 1.2);
    p = {dy, head, jaw: 0, tail, ear, blink: shut || (kind !== 'sleep' && blink), legs: kind === 'sleep' || kind === 'wake' ? lieLegs() : quadStand(CAVE_BEAR)};
  }
  return (
    <AbsoluteFill style={{background: 'transparent'}}>
      <svg viewBox="-760 -900 1600 940" width={1600} height={940}><Quad sp={CAVE_BEAR} p={p} id="cbc" /></svg>
    </AbsoluteFill>
  );
};

import {CaveBearSkull} from './cave_bear';
export const SkullCard: React.FC = () => (
  <AbsoluteFill style={{background: 'transparent'}}>
    <svg viewBox="-760 -900 1600 940" width={1600} height={940}><CaveBearSkull /></svg>
  </AbsoluteFill>
);
