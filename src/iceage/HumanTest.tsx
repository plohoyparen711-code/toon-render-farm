// Проба человека-путника кодом (12-04): наложение на эталон P15, голый вид, прогулка у ямы.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Human, HumanPose, humanGait, humanStand, HOLD} from './human';
import {Grade} from '../toon/fx';

export const HUMAN_TEST_LEN = 270;

const pose = (t: number, start: number, blinkAt: number[], f: number, speed = 1): {p: HumanPose; bx: number} => {
  const blink = blinkAt.some((b) => f >= b * 30 && f < b * 30 + 4);
  if (t < start) {
    const s = humanStand();
    return {bx: 0, p: {dy: 0, lean: 0, head: 0, blink, n: s.n, f: s.f, armN: {hold: HOLD}, armF: {swing: 12, bend: 8}}};
  }
  const g = humanGait(t - start, speed);
  const cyc = ((t - start) / g.T) * Math.PI * 2;
  return {bx: g.bx, p: {dy: g.dy, lean: g.lean, head: Math.sin(cyc * 2) * 1.2, blink, n: g.n, f: g.f,
    armN: {hold: [HOLD[0], HOLD[1] + g.dy * 0.3]}, armF: {swing: 12 + g.swing, bend: 8 + Math.max(0, g.swing) * 0.8}}};
};

export const HumanTrace: React.FC = () => {
  const f = useCurrentFrame();
  const p = pose(0, 99, [], f).p;
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(560 1050) scale(0.6)">
          <image href={staticFile('iceage/ref/P15.png')} x={-281.4} y={-1710.1} width={568.4} height={1720.3} opacity={0.45} />
          <g opacity={0.6}><Human p={p} id="ht" /></g>
        </g>
        <g transform="translate(1300 1050) scale(0.6)"><Human p={p} id="hb" /></g>
      </svg>
    </AbsoluteFill>
  );
};

// путник стоит, моргает, поправляет взгляд и идёт вдоль ямы; на двойках
export const HumanWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const h = pose(t, 1.0, [0.5, 4.6], f);
  const k = 0.44, x = 260 + h.bx * k, y = 1010;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="hwg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x + 40 * k} cy={y + 3} rx={170 * k} ry={12} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${k})`}><Human p={h.p} id="hw" /></g>
      </svg>
    </AbsoluteFill>
  );
};
