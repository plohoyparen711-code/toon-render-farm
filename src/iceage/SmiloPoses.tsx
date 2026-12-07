// Демо поз смилодона кодом (12-04): стоит → припадает → рычит (пасть ~60°) → сжимается → прыжок → приземление.
// Позы — ключи с короткими переходами и паузами между ними; анимация «на двойках».
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Smilo, SmiloPose, REST} from './smilo';
import {Grade} from '../toon/fx';

export const SMILO_POSES_LEN = 225;

type P2 = [number, number];
type Spec = {dy: number; pitch: number; head: number; jaw: number; tail: number; ear: number; wx: number; wy: number; legs: {hn: P2; fn: P2; hf: P2; ff: P2}};
const legs = (hn: number, fn: number, hf: number, ff: number, y = 0): Spec['legs'] => ({hn: [hn, y], fn: [fn, y], hf: [hf, y], ff: [ff, y]});
const STAND: Spec = {dy: 0, pitch: 0, head: 0, jaw: 0, tail: 0, ear: 0, wx: 0, wy: 0, legs: legs(REST.hn, REST.fn, REST.hf, REST.ff)};

// [время, поза, длительность перехода, перелёт]
const KEYS: [number, Spec, number, number][] = [
  [0, STAND, 0, 0],
  [0.9, {...STAND, dy: 88, pitch: 4, head: 11, tail: -6, ear: -8, legs: legs(-524, 92, -362, 184)}, 0.5, 0],              // крадётся: тело низко
  [2.5, {...STAND, dy: -6, pitch: -5, head: -17, jaw: 1, tail: 14, ear: -30}, 0.22, 1.6],                                // рёв
  [3.8, {...STAND, dy: 112, pitch: 8, head: 12, jaw: 0.12, tail: -4, ear: -26, legs: legs(-468, 58, -330, 138)}, 0.3, 0],  // сжался перед прыжком
  [4.5, {dy: -40, pitch: -18, head: -8, jaw: 0.85, tail: 22, ear: -34, wx: 270, wy: -190,
    legs: {hn: [-720, -110], hf: [-646, -74], fn: [330, -236], ff: [384, -196]}}, 0.2, 0],                                 // толчок, полёт
  [4.72, {dy: -20, pitch: -6, head: -4, jaw: 0.9, tail: 14, ear: -34, wx: 560, wy: -70,
    legs: {hn: [-650, -150], hf: [-596, -120], fn: [384, -40], ff: [424, -14]}}, 0.24, 0],                                  // лапы вперёд к земле
  [4.96, {dy: 92, pitch: 7, head: 9, jaw: 0.5, tail: 4, ear: -20, wx: 660, wy: 0, legs: legs(-420, 160, -296, 226)}, 0.14, 0],  // приземлился
  [5.8, {...STAND, wx: 660, ear: -6}, 0.45, 0],
];

const ease = Easing.inOut(Easing.cubic);
const specAt = (t: number): Spec => {
  let cur = KEYS[0][1];
  for (let i = 1; i < KEYS.length; i++) {
    const [t0, nxt, d, over] = KEYS[i];
    if (t < t0) break;
    const u = interpolate(t, [t0, t0 + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: over > 0 ? Easing.out(Easing.back(over)) : ease});
    const L = (a: number, b: number) => a + (b - a) * u;
    const LP = (a: P2, b: P2): P2 => [L(a[0], b[0]), L(a[1], b[1])];
    cur = {dy: L(cur.dy, nxt.dy), pitch: L(cur.pitch, nxt.pitch), head: L(cur.head, nxt.head), jaw: L(cur.jaw, nxt.jaw), tail: L(cur.tail, nxt.tail),
      ear: L(cur.ear, nxt.ear), wx: L(cur.wx, nxt.wx), wy: L(cur.wy, nxt.wy),
      legs: {hn: LP(cur.legs.hn, nxt.legs.hn), fn: LP(cur.legs.fn, nxt.legs.fn), hf: LP(cur.legs.hf, nxt.legs.hf), ff: LP(cur.legs.ff, nxt.legs.ff)}};
  }
  return cur;
};

export const SmiloPoses: React.FC = () => {
  const f = useCurrentFrame();
  const t = (f - (f % 2)) / 30;
  const s = specAt(t);
  // хвост подрагивает, пока кот крадётся; дыхание не делаем
  const twitch = t > 1.4 && t < 2.4 ? Math.round(Math.sin(t * 9)) * 4 : 0;
  const blink = [0.5, 2.0, 6.4].some((b) => f >= b * 30 && f < b * 30 + 4);
  const p: SmiloPose = {dy: s.dy, pitch: s.pitch, head: s.head, jaw: s.jaw, tail: s.tail + twitch, ear: s.ear, blink,
    legs: {hn: {paw: s.legs.hn, lift: 0}, fn: {paw: s.legs.fn, lift: 0}, hf: {paw: s.legs.hf, lift: 0}, ff: {paw: s.legs.ff, lift: 0}}};
  const k = 0.62, x = 470 + s.wx * k, y = 985 + s.wy * k;
  const sh = 1 - Math.min(1, -s.wy / 260) * 0.6;   // тень меньше, пока кот в воздухе
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Img src={staticFile('iceage/art/F1b.jpg')} style={{position: 'absolute', width: 1920, height: 1080, objectFit: 'cover'}} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute'}}>
        <Grade id="spg" g="golden" vig={0.25} f={f} grain={false} />
        <ellipse cx={x - 70} cy={989} rx={380 * sh} ry={22 * sh} fill="#3a2410" opacity={0.3 * sh} />
        <g transform={`translate(${x} ${y}) scale(${k})`}><Smilo p={p} id="sp" /></g>
      </svg>
    </AbsoluteFill>
  );
};
