// Проба наземного ленивца кодом, v2 (12-04): наложение стойки на эталон P10, поза на четырёх
// и сцена «идёт, останавливается, встаёт на дыбы».
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Quad, QuadPose} from './quad';
import {SLOTH, slothUp, slothWalk, slothRear} from './sloth_v2';
import {Grade} from '../toon/fx';

export const SLOTH_TEST_LEN = 300;

export const SlothTrace: React.FC = () => (
  <AbsoluteFill style={{background: '#7d9a7a'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform="translate(520 900) scale(1.05)">
        <image href={staticFile('iceage/ref/P10.png')} x={-595.1} y={-643.6} width={893.4} height={648.1} opacity={0.45} />
        <g opacity={0.6}><Quad sp={SLOTH} p={slothUp()} id="s0" /></g>
      </g>
      <g transform="translate(1250 1000) scale(0.7)"><Quad sp={SLOTH} p={slothUp({jaw: 0.5})} id="s1" /></g>
      <g transform="translate(1660 560) scale(0.62)"><Quad sp={SLOTH} p={slothWalk(0).p} id="s2" /></g>
    </svg>
  </AbsoluteFill>
);

export const SlothWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const start = 0.4, stop = 4.8;
  const tau = Math.min(Math.max(0, t - start), stop - start);
  const w = slothWalk(tau);
  const k = Math.min(1, Math.max(0, (t - 5.2) / 1.2));
  const jaw = t > 7.0 && t < 8.4 ? Math.sin(((t - 7.0) / 1.4) * Math.PI) * 0.6 : 0;
  const p: QuadPose = {...slothRear(k, w.p), jaw, blink: [1.2, 7.6].some((b) => f >= b * 30 && f < b * 30 + 4)};
  const s = 0.82, x = 360 + w.bx * s, y = 975;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="swg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x - 120 * s} cy={y + 4} rx={300 * s} ry={16} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${s})`}><Quad sp={SLOTH} p={p} id="sw" /></g>
      </svg>
    </AbsoluteFill>
  );
};
