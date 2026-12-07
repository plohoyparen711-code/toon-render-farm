// Проба верблюда Camelops кодом (12-04): наложение на эталон P12 и проход иноходью у ямы.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Quad, quadGait, quadStand, QuadPose} from './quad';
import {CAMEL} from './camel';
import {Grade} from '../toon/fx';

export const CAMEL_TEST_LEN = 240;

const pose = (t: number, start: number, blinkAt: number[], f: number): {p: QuadPose; bx: number} => {
  const tau = Math.max(0, t - start);
  const g = t >= start ? quadGait(CAMEL, tau) : {bx: 0, dy: 0, legs: quadStand(CAMEL), T: CAMEL.gait.T};
  const cyc = (tau / g.T) * Math.PI * 2;
  return {bx: g.bx, p: {dy: g.dy, head: t >= start ? Math.sin(cyc * 2) * 3 : 0, jaw: t < start ? Math.max(0, Math.sin(t * 4)) * 0.5 : 0, tail: t >= start ? Math.sin(cyc) * 5 : 0,
    blink: blinkAt.some((b) => f >= b * 30 && f < b * 30 + 4), legs: g.legs}};
};

export const CamelTrace: React.FC = () => {
  const f = useCurrentFrame();
  const p = pose(0, 99, [], f).p;
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(480 1000) scale(1.2)">
          <image href={staticFile('iceage/ref/P12.png')} x={-356.3} y={-643.7} width={789.8} height={647.8} opacity={0.5} />
          <g opacity={0.55}><Quad sp={CAMEL} p={p} id="ct" /></g>
        </g>
        <g transform="translate(1380 1000) scale(1.2)"><Quad sp={CAMEL} p={p} id="cb" /></g>
      </svg>
    </AbsoluteFill>
  );
};

export const CamelWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const c = pose(t, 1.2, [0.5, 5.0], f);
  const k = 0.95, x = 420 + c.bx * k, y = 975;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="cwg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x - 40 * k} cy={y + 4} rx={260 * k} ry={14} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${k})`}><Quad sp={CAMEL} p={c.p} id="cw" /></g>
      </svg>
    </AbsoluteFill>
  );
};
