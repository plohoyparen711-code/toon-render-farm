// Проба американского льва кодом (12-04): наложение на эталон P6 и проход у ямы с асфальтом.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Quad, quadGait, quadStand, QuadPose} from './quad';
import {LION} from './lion';
import {Grade} from '../toon/fx';

export const LION_TEST_LEN = 240;

const pose = (t: number, start: number, blinkAt: number[], f: number, extra: Partial<QuadPose> = {}) => {
  const tau = Math.max(0, t - start);
  const g = t >= start ? quadGait(LION, tau) : {bx: 0, dy: 0, legs: quadStand(LION), T: LION.gait.T};
  const cyc = (tau / g.T) * Math.PI * 2;
  const p: QuadPose = {dy: g.dy, head: t >= start ? Math.sin(cyc * 2) * 1.5 : 0, jaw: 0, tail: t >= start ? Math.sin(cyc) * 4 : 0,
    blink: blinkAt.some((b) => f >= b * 30 && f < b * 30 + 4), legs: g.legs, ...extra};
  return {p, bx: g.bx};
};

export const LionTrace: React.FC = () => {
  const f = useCurrentFrame();
  const p = pose(0, 99, [], f).p;
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(520 760) scale(0.8)">
          <image href={staticFile('iceage/ref/P6.png')} x={-612.6} y={-643.8} width={1018.2} height={647.7} opacity={0.45} />
          <g opacity={0.6}><Quad sp={LION} p={p} id="lt" /></g>
        </g>
        <g transform="translate(1440 760) scale(0.8)"><Quad sp={LION} p={{...p, jaw: 0.9, head: -6}} id="lb" /></g>
      </svg>
    </AbsoluteFill>
  );
};

// лев стоит, рычит (пасть, голова вверх), идёт вдоль ямы; на двойках
export const LionWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const roar = t > 0.6 && t < 1.6 ? Math.sin(((t - 0.6) / 1.0) * Math.PI) : 0;
  const l = pose(t, 2.0, [0.3, 5.0], f, t < 2 ? {jaw: roar, head: -8 * roar, ear: 10 * roar} : {});
  const k = 0.62, x = 380 + l.bx * k, y = 960;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="lwg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x - 60 * k} cy={y + 4} rx={420 * k} ry={16} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${k})`}><Quad sp={LION} p={l.p} id="lw" /></g>
      </svg>
    </AbsoluteFill>
  );
};
