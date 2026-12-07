// Проба ракурсов пещерного льва (12-06): сбоку (эталон), новый анфас, новый вид со спины — стоя и в шаге.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Quad, quadGait} from './quad';
import {CAVE_LION} from './cavelion';
import {CaveLionFront, CaveLionBack} from './cavelion_views';

export const Ep3ViewsTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30;
  const g = quadGait(CAVE_LION, t + 4, 1.4);
  const step = ((t + 4) / g.T) * Math.PI * 2;
  const blink = f % 90 < 4;
  return (
    <AbsoluteFill style={{background: '#efe6d2'}}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <line x1={0} y1={800} x2={1920} y2={800} stroke="#cbbd9f" strokeWidth={4} />
        <g transform="translate(330 800) scale(0.5)"><Quad sp={CAVE_LION} p={{dy: g.dy, head: 0, jaw: 0, tail: 0, legs: g.legs, blink}} id="vs" /></g>
        <g transform="translate(760 800) scale(0.62)"><CaveLionFront id="vf0" p={{blink}} /></g>
        <g transform="translate(1060 800) scale(0.62)"><CaveLionFront id="vf1" p={{step, blink}} /></g>
        <g transform="translate(1420 800) scale(0.62)"><CaveLionBack id="vb0" /></g>
        <g transform="translate(1720 800) scale(0.62)"><CaveLionBack id="vb1" p={{step}} /></g>
      </svg>
    </AbsoluteFill>
  );
};
