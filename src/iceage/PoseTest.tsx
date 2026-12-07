// Пробный кадр «от позы к позе» (12-04): смилодон P1s из жёстких деталей.
// Голова — отдельная картинка, поворачивается целиком вокруг шеи; позы держатся (hold), переходы короткие.
// Моргание — подменной картинкой на 4 кадра. Сеткой гнётся только хвост. Дыхания нет.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Puppet, Bone} from './puppet';
import {Grade} from '../toon/fx';

export const POSE_TEST_LEN = 225;

const CW = 2611, AX = 1358, AY = 1353;          // холст поз и якорь (низ лап, центр туловища)
const PIV: [number, number] = [1960, 330];       // шея
const TAIL: Bone[] = [{name: 'tail', pivot: [285, 440], rect: [-100, 330, 260, 600], feather: 40}];

// ключи: [время, значение, длительность перехода, перелёт]
type K = [number, number, number?, number?];
const track = (t: number, keys: K[]) => {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t0, v1, d = 0.22, over = 0] = keys[i];
    if (t < t0) break;
    const prev = v;
    const e = over > 0 ? Easing.out(Easing.back(over)) : Easing.inOut(Easing.cubic);
    v = interpolate(t, [t0, t0 + d], [prev, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
  }
  return v;
};
const blinkAt = (f: number, times: number[]) => times.some((s) => f >= s * 30 && f < s * 30 + 4);

export const PoseTest: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 30;
  const Wd = 1150, s = Wd / CW;
  const left = 840 - AX * s, top = 975 - AY * s;
  const head = track(t, [[0, 0], [1.0, -4, 0.25, 1.6], [2.3, 7, 0.32], [3.8, 3, 0.25], [5.0, -2.5, 0.12, 2.2], [6.5, 0, 0.3]]);
  const tail = track(t, [[0, 0], [1.6, -16, 0.13, 1.4], [1.95, 0, 0.3], [4.3, 12, 0.14, 1.4], [4.6, -5, 0.14], [4.9, 0, 0.3]]);
  const closed = blinkAt(f, [0.6, 2.95, 5.0, 6.9]);
  const sz: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: Wd, height: (1361 * Wd) / CW};
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <div style={{position: 'absolute', left, top}}>
        <Puppet src="iceage/poses/P1s_body.png" bones={TAIL} pose={{tail: {rot: tail}}} width={Wd} grid={40} shadow={0.4} />
        <div style={{...sz, transformOrigin: `${PIV[0] * s}px ${PIV[1] * s}px`, transform: `rotate(${head}deg)`}}>
          <Img src={staticFile('iceage/poses/P1s_head.png')} style={sz} />
          <Img src={staticFile('iceage/poses/P1s_blink.png')} style={{...sz, opacity: closed ? 1 : 0}} />
        </div>
      </div>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="pst" g="golden" vig={0.25} f={f} grain={false} />
      </svg>
    </AbsoluteFill>
  );
};
