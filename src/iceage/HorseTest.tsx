// Проба лошади кодом (12-04): наложение на эталон P13 и проход шагом у ямы.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Quad, quadGait, quadStand, QuadPose} from './quad';
import {HORSE} from './horse';
import {Grade} from '../toon/fx';

export const HORSE_TEST_LEN = 240;

const pose = (t: number, start: number, blinkAt: number[], f: number): {p: QuadPose; bx: number} => {
  const tau = Math.max(0, t - start);
  const g = t >= start ? quadGait(HORSE, tau) : {bx: 0, dy: 0, legs: quadStand(HORSE), T: HORSE.gait.T};
  const cyc = (tau / g.T) * Math.PI * 2;
  return {bx: g.bx, p: {dy: g.dy, head: t >= start ? Math.sin(cyc * 2) * 3 : 0, jaw: t < start ? Math.max(0, Math.sin(t * 4)) * 0.5 : 0, tail: t >= start ? Math.sin(cyc) * 5 : 0,
    blink: blinkAt.some((b) => f >= b * 30 && f < b * 30 + 4), legs: g.legs}};
};

export const HorseTrace: React.FC = () => {
  const f = useCurrentFrame();
  const p = pose(0, 99, [], f).p;
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(500 1000) scale(1.05)">
          <image href={staticFile('iceage/ref/P13.png')} x={-432.9} y={-643.9} width={876.7} height={648.3} opacity={0.5} />
          <g opacity={0.55}><Quad sp={HORSE} p={p} id="ht" /></g>
        </g>
        <g transform="translate(1420 1000) scale(1.05)"><Quad sp={HORSE} p={p} id="hb" /></g>
      </svg>
    </AbsoluteFill>
  );
};

export const HorseWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const c = pose(t, 1.2, [0.5, 5.0], f);
  const k = 0.95, x = 420 + c.bx * k, y = 975;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="hwg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x - 40 * k} cy={y + 4} rx={300 * k} ry={14} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${k})`}><Quad sp={HORSE} p={c.p} id="hw" /></g>
      </svg>
    </AbsoluteFill>
  );
};
