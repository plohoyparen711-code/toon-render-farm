// Проба «смилодон кодом» (12-04): стоит (позы с паузами: голова, моргание, хвост), потом идёт шагом
// с неподвижными стопами. Персонаж анимирован «на двойках» (каждая поза держится 2 кадра).
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Smilo, standLegs, walkGait, SmiloPose} from './smilo';
import {Grade} from '../toon/fx';

export const CODE_SMILO_LEN = 285;

type K = [number, number, number?, number?];
const track = (t: number, keys: K[]) => {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t0, v1, d = 0.22, over = 0] = keys[i];
    if (t < t0) break;
    const e = over > 0 ? Easing.out(Easing.back(over)) : Easing.inOut(Easing.cubic);
    v = interpolate(t, [t0, t0 + d], [v, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
  }
  return v;
};

const WALK = 3.7;

export const CodeSmiloTest: React.FC<{bare?: boolean; trace?: boolean}> = ({bare, trace}) => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;   // на двойках
  const tau = Math.max(0, t - WALK);
  const g = t >= WALK ? walkGait(tau) : {bx: 0, dy: 0, legs: standLegs()};
  const head = track(t, [[0, 0], [0.9, -5, 0.25, 1.6], [2.0, 8, 0.3], [3.2, 0, 0.25], [WALK + 0.2, 2, 0.4]])
    + (t >= WALK ? Math.sin((tau / 1.3) * Math.PI * 4) * 1.2 : 0);
  const tail = track(t, [[0, 0], [1.4, -14, 0.13, 1.4], [1.75, 0, 0.3], [2.9, 9, 0.14, 1.4], [3.2, 0, 0.3]])
    + (t >= WALK ? Math.sin((tau / 1.3) * Math.PI * 2) * 5 : 0);
  const blink = [0.5, 2.6, 4.9, 7.6].some((s) => f >= s * 30 && f < s * 30 + 4);
  const p: SmiloPose = {dy: g.dy, head, jaw: 0, blink, tail, legs: g.legs};
  const k = trace ? 1.2 : 0.74, x = trace ? 860 : 590 + g.bx * k, y = trace ? 900 : 990;
  return (
    <AbsoluteFill style={{background: bare ? '#7d9a7a' : '#000', overflow: 'hidden'}}>
      {!bare && <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />}
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        {/* коррекция — только на фон, персонаж остаётся сочным */}
        {!bare && <Grade id="csg" g="golden" vig={0.25} f={f} grain={false} />}
        <ellipse cx={x - 60 * k / 0.62} cy={y + 4} rx={390 * k / 0.62} ry={24} fill="#3a2410" opacity={0.3} />
        <g transform={`translate(${x} ${y}) scale(${k})`}>
          {trace && <image href={staticFile('iceage/poses/P1s.png')} x={-672.3} y={-640} width={1235} height={643.7} opacity={0.45} />}
          <g opacity={trace ? 0.6 : 1}><Smilo p={p} id="cs" /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
export const CodeSmiloBare: React.FC = () => <CodeSmiloTest bare />;
export const CodeSmiloTrace: React.FC = () => <CodeSmiloTest bare trace />;
