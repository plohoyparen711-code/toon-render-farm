// Проба 12-06: пролёт камеры по Паданской равнине (Blender, мультяшный) + пещерный лев кодом.
// Фон и передний план травы рендерит _blender3d/iceage_sets.py -- fly; лев проецируется в мир той же камерой
// (cams.json: матрицы по кадрам, сенсор 36 мм по горизонтали), стоит на земле и идёт вровень с камерой.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Quad, quadGait, QuadPose} from './quad';
import {CAVE_LION} from './cavelion';
import cams from './padfly_cams.json';

export const PAD_FLY_LEN = 150;
const W = cams.w, H = cams.h, FPX = (cams.lens / cams.sensor) * W;
const MU = 1.2 / 560;          // метров на единицу рига: холка ~1.2 м
const SPEED = 1.4;             // шаг: ~0.7 м/с, спокойная ходьба
const X0 = -64.8;              // где начало рига (между лапами) стоит в кадре 0

const groundZ = (x: number) => {
  const g = cams.ground as number[][], i = Math.max(0, Math.min(g.length - 2, Math.floor((x - g[0][0]) / 0.1)));
  const u = (x - g[i][0]) / 0.1;
  return g[i][1] + (g[i + 1][1] - g[i][1]) * u;
};

const project = (f: number, P: [number, number, number]) => {
  const M = cams.cams[Math.min(f, cams.cams.length - 1)];
  const d = [P[0] - M[0][3], P[1] - M[1][3], P[2] - M[2][3]];
  const lx = M[0][0] * d[0] + M[1][0] * d[1] + M[2][0] * d[2];
  const ly = M[0][1] * d[0] + M[1][1] * d[1] + M[2][1] * d[2];
  const z = -(M[0][2] * d[0] + M[1][2] * d[1] + M[2][2] * d[2]);
  return {x: W / 2 + (FPX * lx) / z, y: H / 2 - (FPX * ly) / z, z};
};

const pad = (n: number) => String(n).padStart(4, '0');

export const PadFly: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30, tau = t + 4;                       // уже идёт: берём установившийся шаг
  const g = quadGait(CAVE_LION, tau, SPEED), g0 = quadGait(CAVE_LION, 4, SPEED);
  const cyc = (tau / g.T) * Math.PI * 2;
  const p: QuadPose = {dy: g.dy, head: Math.sin(cyc * 2) * 1.5 - (t > 2.6 && t < 4.2 ? 5 * Math.sin(((t - 2.6) / 1.6) * Math.PI) : 0),
    jaw: 0, tail: Math.sin(cyc) * 5, blink: f >= 52 && f < 56, legs: g.legs, ear: 0};
  const X = X0 + (g.bx - g0.bx) * MU;
  const s = project(f, [X, cams.lion_y, groundZ(X)]);
  const k = (FPX / s.z) * MU;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile(`iceage/padfly/bg/${pad(f)}.png`)} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <g transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${k.toFixed(5)})`}>
          {/* тень: как в Blender — умножение на 0.7, падает влево, как у травы */}
          <ellipse cx={-170} cy={6} rx={460} ry={30} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />
          <Quad sp={CAVE_LION} p={p} id="pfl" />
        </g>
      </svg>
      <Img src={staticFile(`iceage/padfly/fg/${pad(f)}.png`)} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
