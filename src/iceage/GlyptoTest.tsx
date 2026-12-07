// Проба глиптодонта кодом (12-04): наложение на эталон P11 и проход у ямы.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {GlyptoArt, glyptoGait} from './glyptodont';
import {Grade} from '../toon/fx';

export const GLYPTO_TEST_LEN = 240;

export const GlyptoTrace: React.FC = () => {
  const p = glyptoGait(0, false).p;
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(560 900) scale(0.72)">
          <image href={staticFile('iceage/ref/P11.png')} x={-738} y={-644.2} width={1310.2} height={649} opacity={0.5} />
          <g opacity={0.55}><GlyptoArt p={p} /></g>
        </g>
        <g transform="translate(1440 900) scale(0.72)"><GlyptoArt p={p} /></g>
      </svg>
    </AbsoluteFill>
  );
};

export const GlyptoWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const start = 0.8;
  const g = glyptoGait(Math.max(0, t - start), t >= start);
  const p = {...g.p, blink: [0.4, 5.2].some((b) => f >= b * 30 && f < b * 30 + 4)};
  const s = 0.62, x = 520 + g.bx * 0.5307 * s, y = 980;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="gwg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x} cy={y + 4} rx={420 * s} ry={16} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${s})`}><GlyptoArt p={p} /></g>
      </svg>
    </AbsoluteFill>
  );
};
