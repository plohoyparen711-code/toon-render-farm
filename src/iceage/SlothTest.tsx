// Проба наземного ленивца v3 (12-04): наложение на эталон P10 и короткая сцена у ямы (поза к позе).
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {SlothArt, SlothPose, SLOTH_REST} from './sloth';
import {Grade} from '../toon/fx';

export const SLOTH_TEST_LEN = 240;

export const SlothTrace: React.FC = () => (
  <AbsoluteFill style={{background: '#7d9a7a'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <g transform="translate(560 960) scale(1.2)">
        <image href={staticFile('iceage/ref/P10.png')} x={-595.1} y={-643.6} width={893.4} height={648.1} opacity={0.5} />
        <g opacity={0.55}><SlothArt p={SLOTH_REST} /></g>
      </g>
      <g transform="translate(1420 960) scale(1.2)"><SlothArt p={SLOTH_REST} /></g>
    </svg>
  </AbsoluteFill>
);

// ключевые позы: стоит → смотрит вниз → взмах ближней лапой с когтями → тянется дальней лапой вверх → назад
type K = {t: number; p: Partial<SlothPose>};
const KEYS: K[] = [
  {t: 0, p: {}}, {t: 1.2, p: {}}, {t: 1.6, p: {head: 14}}, {t: 2.8, p: {head: 14}},
  {t: 3.2, p: {head: 4, armN: -22, lean: -2}}, {t: 3.5, p: {head: 2, armN: 26, lean: 2}}, {t: 4.4, p: {head: 2, armN: 20, lean: 1}},
  {t: 4.9, p: {head: -10, armF: -14, jaw: 0.6, lean: -2}}, {t: 6.0, p: {head: -10, armF: -14, jaw: 0.6, lean: -2}},
  {t: 6.6, p: {}}, {t: 8, p: {}},
];
const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const poseAt = (t: number): SlothPose => {
  let i = 0;
  while (i < KEYS.length - 2 && t >= KEYS[i + 1].t) i++;
  const a = {...SLOTH_REST, ...KEYS[i].p}, b = {...SLOTH_REST, ...KEYS[i + 1].p};
  const u = ease(Math.max(0, Math.min(1, (t - KEYS[i].t) / (KEYS[i + 1].t - KEYS[i].t))));
  const L = (x: number, y: number) => x + (y - x) * u;
  return {head: L(a.head, b.head), jaw: L(a.jaw, b.jaw), armN: L(a.armN, b.armN), armF: L(a.armF, b.armF), lean: L(a.lean, b.lean), blink: false};
};

export const SlothWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const p = {...poseAt(t), blink: [0.7, 5.4].some((b) => f >= b * 30 && f < b * 30 + 4)};
  const s = 1.0, x = 760, y = 985;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="swg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x - 40} cy={y + 4} rx={300} ry={18} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${s})`}><SlothArt p={p} /></g>
      </svg>
    </AbsoluteFill>
  );
};
