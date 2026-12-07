// Проба Smilodon populator кодом (12-04): наложение на эталон P5 и проход у ямы.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Quad, quadGait, quadStand, QuadPose} from './quad';
import {POPULATOR} from './populator';
import {Grade} from '../toon/fx';

export const POP_TEST_LEN = 240;

const pose = (t: number, start: number, blinkAt: number[], f: number): {p: QuadPose; bx: number} => {
  const tau = Math.max(0, t - start);
  const g = t >= start ? quadGait(POPULATOR, tau) : {bx: 0, dy: 0, legs: quadStand(POPULATOR), T: POPULATOR.gait.T};
  const cyc = (tau / g.T) * Math.PI * 2;
  return {bx: g.bx, p: {dy: g.dy, head: t >= start ? Math.sin(cyc * 2) * 3 : 0, jaw: t < start ? Math.max(0, Math.sin(t * 4)) * 0.5 : 0, tail: t >= start ? Math.sin(cyc) * 5 : 0,
    blink: blinkAt.some((b) => f >= b * 30 && f < b * 30 + 4), legs: g.legs}};
};

export const PopTrace: React.FC = () => {
  const f = useCurrentFrame();
  const p = pose(0, 99, [], f).p;
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(560 960) scale(0.74)">
          <image href={staticFile('iceage/ref/P5.png')} x={-604.4} y={-643.3} width={1169.4} height={647} opacity={0.5} />
          <g opacity={0.55}><Quad sp={POPULATOR} p={p} id="pt" /></g>
        </g>
        <g transform="translate(1440 960) scale(0.74)"><Quad sp={POPULATOR} p={p} id="pb" /></g>
      </svg>
    </AbsoluteFill>
  );
};

export const PopWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const c = pose(t, 1.2, [0.5, 5.0], f);
  const k = 0.72, x = 520 + c.bx * k, y = 975;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="pwg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x - 40 * k} cy={y + 4} rx={420 * k} ry={14} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${k})`}><Quad sp={POPULATOR} p={c.p} id="pw" /></g>
      </svg>
    </AbsoluteFill>
  );
};
