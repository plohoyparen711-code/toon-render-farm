// Проба бизона и ужасного волка кодом (12-04): наложение на эталоны и сцена «идут у водопоя».
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Quad, quadGait, quadStand, QuadPose, Species} from './quad';
import {BISON} from './bison';
import {DIRE_WOLF} from './wolf';
import {Grade} from '../toon/fx';

export const QUAD_TEST_LEN = 270;

const pose = (sp: Species, t: number, start: number, blinkAt: number[], f: number, speed = 1) => {
  const tau = Math.max(0, t - start);
  const g = t >= start ? quadGait(sp, tau, speed) : {bx: 0, dy: 0, legs: quadStand(sp), T: sp.gait.T};
  const cyc = (tau / g.T) * Math.PI * 2;
  const p: QuadPose = {dy: g.dy, head: t >= start ? Math.sin(cyc * 2) * 1.5 : 0, jaw: 0, tail: t >= start ? Math.sin(cyc) * 4 : 0,
    blink: blinkAt.some((b) => f >= b * 30 && f < b * 30 + 4), legs: g.legs};
  return {p, bx: g.bx};
};

export const QuadTrace: React.FC = () => {
  const f = useCurrentFrame();
  const b = {...pose(BISON, 0, 99, [], f).p}, w = {...pose(DIRE_WOLF, 0, 99, [], f).p};
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(470 860) scale(0.95)">
          <image href={staticFile('iceage/ref/P7.png')} x={-458.7} y={-643.2} width={878.6} height={647.3} opacity={0.45} />
          <g opacity={0.6}><Quad sp={BISON} p={b} id="tb" /></g>
        </g>
        <g transform="translate(1390 860) scale(0.72)">
          <image href={staticFile('iceage/ref/P9.png')} x={-635} y={-643.5} width={1203.6} height={647.5} opacity={0.45} />
          <g opacity={0.6}><Quad sp={DIRE_WOLF} p={w} id="tw" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const QuadBare: React.FC = () => {
  const f = useCurrentFrame();
  const b = pose(BISON, 0, 99, [], f).p, w = pose(DIRE_WOLF, 0, 99, [], f).p;
  return (
    <AbsoluteFill style={{background: '#7d9a7a'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform="translate(470 860) scale(0.95)"><Quad sp={BISON} p={b} id="bb" /></g>
        <g transform="translate(1390 860) scale(0.72)"><Quad sp={DIRE_WOLF} p={w} id="bw" /></g>
      </svg>
    </AbsoluteFill>
  );
};

// сцена: бизон медленно идёт вдоль ямы, ужасный волк трусит ближе к нам; на двойках
export const QuadWalk: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const b = pose(BISON, t, 0.6, [1.4, 5.2], f);
  const w = pose(DIRE_WOLF, t, 2.2, [0.9, 6.0], f, 1.15);
  const kb = 0.78, xb = 830 + b.bx * kb, yb = 905;
  const kw = 0.46, xw = -120 + w.bx * kw, yw = 1015;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="qwg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={xb - 60} cy={yb + 4} rx={360 * kb} ry={18} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${xb} ${yb}) scale(${kb})`}><Quad sp={BISON} p={b.p} id="wb" /></g>
        <ellipse cx={xw - 40} cy={yw + 4} rx={420 * kw} ry={14} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${xw} ${yw}) scale(${kw})`}><Quad sp={DIRE_WOLF} p={w.p} id="ww" /></g>
      </svg>
    </AbsoluteFill>
  );
};
