// Пробный кадр «фон + марионетка» (12-04). Две версии: живопись (F1+P1) и плоский вектор (F1f+P1f).
// 0–4 с: стоит, дышит, опускает голову и поднимает, хвост дёргается; 4–9 с: медленно идёт.
import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Puppet, SMILODON_P1, SMILODON_P1F, Pose, Bone, Tint} from './puppet';
import {DustMotes, Bloom, Grade, Haze} from '../toon/fx';
import {k01} from './scenes';

export const PAINT_TEST_LEN = 270;

type Cfg = {bg: string; src: string; bones: Bone[]; imgW: number; footImgY: number; W: number; x0: number; footY: number; maskY: number; sun: [number, number]; tint: Tint[]; flat?: boolean};
const PAINT: Cfg = {bg: 'iceage/art/F1.jpg', src: 'iceage/art/P1.png', bones: SMILODON_P1, imgW: 1156, footImgY: 726, W: 760, x0: 260, footY: 940, maskY: 900, sun: [1277, 332],
  tint: [{c: 'rgba(255,165,80,1)', k: 0.22, dir: 'right'}, {c: 'rgba(255,214,150,1)', k: 0.12, dir: 'top'}]};
const FLAT: Cfg = {bg: 'iceage/art/F1f.jpg', src: 'iceage/art/P1f.png', bones: SMILODON_P1F, imgW: 1549, footImgY: 848, W: 820, x0: 150, footY: 965, maskY: 925, sun: [1320, 247],
  tint: [{c: 'rgba(255,150,70,1)', k: 0.12, dir: 'right'}], flat: true};

const Scene: React.FC<{c: Cfg}> = ({c}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const s = c.W / c.imgW;
  const BG: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, backgroundImage: `url(${staticFile(c.bg)})`, backgroundSize: '1920px 1080px'};
  const wk = k01(t, 4, 4.6);
  const ph = Math.max(0, t - 4) * Math.PI * 2 * 0.85;
  const sw = Math.sin(ph) * 9 * wk;
  const x = c.x0 + Math.max(0, t - 4.3) * 52;
  const sniff = k01(t, 1.2, 2.0) * (1 - k01(t, 2.8, 3.6));
  const pose: Pose = {
    chest: {sy: 1 + 0.014 * Math.sin((t * Math.PI * 2) / 3.1), sx: 1 + 0.006 * Math.sin((t * Math.PI * 2) / 3.1)},
    head: {rot: -1.5 + Math.sin(t * 0.9) * 1.2 + sniff * 9 + Math.sin(ph * 2) * 1.4 * wk},
    tail: {rot: Math.sin(t * 2.4) * 7 + Math.sin(t * 5.1) * 2},
    hindN: {rot: sw}, foreF: {rot: sw * 0.9},
    hindF: {rot: -sw}, foreN: {rot: -sw * 0.9},
    body: {dy: -Math.abs(Math.sin(ph)) * 4 * wk},
  };
  const mask = `linear-gradient(to bottom, transparent 0px, transparent ${c.maskY}px, black ${c.maskY + 50}px)`;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <div style={BG} />
      {!c.flat && <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}><Haze id="pth" y0={300} y1={700} c="#ffc890" k={0.25} /></svg>}
      <div style={{position: 'absolute', left: x, top: c.footY - c.footImgY * s}}>
        <Puppet src={c.src} bones={c.bones} pose={pose} width={c.W} shadow={0.45} tint={c.tint} />
      </div>
      {/* трава переднего плана: тот же фон поверх нижней полосы — лапы «утопают» в траве */}
      <div style={{...BG, WebkitMaskImage: mask, maskImage: mask}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Bloom id="ptb" x={c.sun[0]} y={c.sun[1]} r={520} c="#ffcf8a" k={c.flat ? 0.2 : 0.35} />
        {!c.flat && <DustMotes f={f} id="ptd" x0={700} y0={250} x1={1800} y1={800} n={36} />}
        <Grade id="ptg" g="golden" vig={c.flat ? 0.25 : 0.4} f={f} grain={!c.flat} />
      </svg>
    </AbsoluteFill>
  );
};

export const PaintTest: React.FC = () => <Scene c={PAINT} />;
export const FlatTest: React.FC = () => <Scene c={FLAT} />;
