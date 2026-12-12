// Кодовый пещерный лев для вставки в 3D-логово Blender (12-11): прозрачный фон, вид сбоку, морда вправо.
// Поле как у WolfCard: x −760..840, y −900..40 в единицах рига. kind: walk — идёт; stalk — крадётся (голова и тело ниже, медленнее).
// Тело на месте, лапы шагают; карточка в Blender едет со скоростью тела: v = S/T·speed (S=300, T=1,25) ед./с.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Quad, quadGait} from './quad';
import {CAVE_LION} from './cavelion';

export const LION_CARD_LEN = 300;
export const LION_SPEED: Record<string, number> = {walk: 1.0, stalk: 0.75};
export const LionCard: React.FC<{kind: string}> = ({kind}) => {
  const f = useCurrentFrame(), t = f / 30;
  const blink = f % 97 < 4 || (f + 41) % 151 < 4;
  const sp = LION_SPEED[kind] ?? 1, tau = t + 3.0, g = quadGait(CAVE_LION, tau, sp);
  const cyc = (tau / g.T) * Math.PI * 2, low = kind === 'stalk';
  const p = {dy: g.dy + (low ? 40 : 0), head: Math.sin(cyc * 2) * 1.2 + (low ? 14 : 0), jaw: 0, tail: Math.sin(cyc) * 5 + (low ? -6 : 0), ear: low ? -6 : 0, blink, legs: g.legs};
  return (
    <AbsoluteFill style={{background: 'transparent'}}>
      <svg viewBox="-760 -900 1600 940" width={1600} height={940}><Quad sp={CAVE_LION} p={p} id="lc" /></svg>
    </AbsoluteFill>
  );
};
