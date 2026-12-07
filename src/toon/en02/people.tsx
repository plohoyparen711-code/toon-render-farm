// Люди ледникового периода (ролик 2, 25.11): разные мужчины, женщины, дети, старики; моргают, двигаются по позам.
// Ступни на y = 0, рост взрослого ≈ 880. Действия (act): idle, walk, talk, point, wave, clap, dance, work, carry,
// sit, scared, throw (t — фаза броска 0..1), hug (греется), look. Прыжков нет: в танце и радости — приседание на коленях.
import React from 'react';
import {INK, SW, Eye, cl} from '../HepuTest';
import {mix} from '../en01/shots1';
import {CLIPS, moFrame, moMix, MoFrame, contacts} from './mo';
import {Cue} from '../kit';
import {Human, humanHand, STAND} from './human';
import {HumanSide, sideHand, STAND_SIDE, CARRY_SIDE} from './humanSide';

export type Hair = 'spiky' | 'shaggy' | 'bun' | 'braids' | 'long' | 'tail' | 'hood' | 'band';
export type Look = {
  sex: 'm' | 'f'; age?: 'adult' | 'kid' | 'elder';
  skin: string; skinSh: string; coat: string; coatSh: string; trim: string; hair: string;
  hairStyle: Hair; beard?: 'none' | 'short' | 'long' | 'stubble'; nose?: 'round' | 'long' | 'button';
  beads?: string; paint?: string; long?: boolean; boots?: string;
  outfit?: 'parka' | 'linen' | 'bare';   // linen — египетский лён; bare — голый торс + юбка-схенти и перевязь (египетский Хепу)
  crown?: 'double' | 'nemes' | 'gold';   // головной убор фараона (рисуется в голове, двигается вместе с ней; лицо открыто)
  hepu?: boolean;               // черты Хепу: длинное лицо, крупный нос, тяжёлые брови, скучающий взгляд, помпоны на капюшоне
};

export const CAST: Record<string, Look> = {
  hunter: {sex: 'm', skin: '#d79a6a', skinSh: '#b07248', coat: '#9a7647', coatSh: '#76552f', trim: '#efe2c8', hair: '#3b2417', hairStyle: 'shaggy', beard: 'long', nose: 'round', beads: '#d9472b'},
  red: {sex: 'm', skin: '#e0a878', skinSh: '#b8805a', coat: '#6e4c2e', coatSh: '#4f341d', trim: '#c9b59a', hair: '#8a3a1a', hairStyle: 'spiky', beard: 'short', nose: 'long'},
  youth: {sex: 'm', skin: '#b8754a', skinSh: '#8f5532', coat: '#b08a55', coatSh: '#86663a', trim: '#f4ead8', hair: '#1f1a18', hairStyle: 'tail', beard: 'none', nose: 'button', paint: '#b8452f'},
  mother: {sex: 'f', skin: '#c98858', skinSh: '#9f6238', coat: '#8a5a3a', coatSh: '#653e24', trim: '#f1e4c8', hair: '#2a1a12', hairStyle: 'braids', nose: 'button', beads: '#3f9aa6', long: true},
  healer: {sex: 'f', skin: '#e2b08a', skinSh: '#bd8a62', coat: '#a5835a', coatSh: '#7e6240', trim: '#e8d9b8', hair: '#6a3a1e', hairStyle: 'bun', nose: 'round', beads: '#f2d36a', long: true},
  girl: {sex: 'f', age: 'kid', skin: '#d9a070', skinSh: '#b07a4c', coat: '#c0946a', coatSh: '#94704a', trim: '#fff4dc', hair: '#3a2214', hairStyle: 'long', nose: 'button', beads: '#d9472b'},
  boy: {sex: 'm', age: 'kid', skin: '#c58a5c', skinSh: '#9c6840', coat: '#7a5a3a', coatSh: '#5a4028', trim: '#efe2c8', hair: '#1f1612', hairStyle: 'spiky', nose: 'button'},
  elder: {sex: 'm', age: 'elder', skin: '#d0a07a', skinSh: '#a87a56', coat: '#8e8274', coatSh: '#6c6256', trim: '#efe8dc', hair: '#e8e4dc', hairStyle: 'band', beard: 'long', nose: 'long', beads: '#b8452f'},
  granny: {sex: 'f', age: 'elder', skin: '#c99872', skinSh: '#a07450', coat: '#7a6a8a', coatSh: '#5a4e68', trim: '#ece4d8', hair: '#dcd8d0', hairStyle: 'hood', nose: 'round', beads: '#f2d36a', long: true},
  hooded: {sex: 'f', skin: '#b87a52', skinSh: '#8f5a38', coat: '#5e6a7a', coatSh: '#46505e', trim: '#f4f4f0', hair: '#1a1210', hairStyle: 'hood', nose: 'button', long: true},
};

export const HEPU_FUR: Look = {sex: 'm', skin: '#c97a45', skinSh: '#a65e30', coat: '#8a6238', coatSh: '#654324', trim: '#f1e4c8', hair: '#2a1a10', hairStyle: 'hood', hepu: true};
export const HEPU_EGYPT: Look = {sex: 'm', skin: '#c97a45', skinSh: '#a65e30', coat: '#f1ead6', coatSh: '#d4c8aa', trim: '#f1ead6', hair: '#2a1a10', hairStyle: 'spiky', hepu: true, outfit: 'bare'};

export type Act = 'idle' | 'walk' | 'talk' | 'point' | 'wave' | 'clap' | 'dance' | 'work' | 'carry' | 'sit' | 'scared' | 'throw' | 'hug' | 'look' | 'flute' | 'shock';
const hashS = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;

/* ---------- анимационное ядро (версия 3, 25.11) ----------
   Ноги и руки — двухзвенная обратная кинематика (IK): задаём, где стоит ступня / где кисть, колено и локоть
   вычисляются сами. Ходьба — цикл ступней: опорная ступня стоит на земле и уезжает назад ровно со скоростью
   движения тела (WALK_SPEED), поэтому при перемещении персонажа через walkX ступни не скользят. */
// высота таза при прямой ноге: бедро 170 + голень 165 + лодыжка 26 − небольшой запас, чтобы колено не выгибалось «колесом»
export const LEG_H = 352;
// вид по действию (26.11): ходьба, бросок, перенос груза — в профиль (так записан мокап), остальное — анфас
export const SIDE_ACTS: Act[] = ['walk', 'throw', 'carry'];
const isSide = (a: Act) => NEW_LOOK && MOCAP_DEFAULT && SIDE_ACTS.includes(a);
// бросок в профиль по ключевым позам (26.11): готовность → замах (рука назад-вверх, вес на задней ноге)
// → выброс через верх (шаг вперёд, корпус вперёд; камень вылетает при t ≈ 0,6) → доводка вниз-вперёд.
// Углы рук — «от вертикали вниз», + вперёд; путь замах→выброс идёт через верх (−140° → −210°).
const TK: [number, {ru: number; rf: number; lu: number; lf: number; lean: number; drop: number; hx: number; fx: number}][] = [
  [0, {ru: 40, rf: 110, lu: 10, lf: 30, lean: 0, drop: 4, hx: 0, fx: 50}],
  [0.45, {ru: -140, rf: -160, lu: 70, lf: 85, lean: -9, drop: 16, hx: -20, fx: 70}],
  [0.6, {ru: -210, rf: -215, lu: -20, lf: -10, lean: 10, drop: 12, hx: 30, fx: 130}],
  [1, {ru: -330, rf: -310, lu: -10, lf: 5, lean: 14, drop: 18, hx: 45, fx: 130}],
];
const throwSide = (t: number): MoFrame => {
  let i = 0;
  while (i + 2 < TK.length && t >= TK[i + 1][0]) i++;
  const [ta, A] = TK[i], [tb, B] = TK[i + 1];
  const u = Math.max(0, Math.min(1, (t - ta) / (tb - ta))), k = u * u * (3 - 2 * u);
  const n = (key: keyof typeof A) => A[key] + (B[key] - A[key]) * k;
  const vec = (deg: number, L: number): [number, number] => [L * Math.sin((deg * Math.PI) / 180), L * Math.cos((deg * Math.PI) / 180)];
  const hipY = -LEG_H + n('drop'), hx = n('hx');
  const hL: V = [hx - 4, hipY], hR: V = [hx + 4, hipY];
  const aL: V = [-60, -26], aR: V = [n('fx'), -26];
  const eR = vec(n('ru'), 150), wR = vec(n('rf'), 140), eL = vec(n('lu'), 150), wL = vec(n('lf'), 140);
  return {hx, hy: hipY, lean: n('lean'), tilt: -n('lean') * 0.3,
    hL, kL: ik(hL, aL, 170, 165, 1), aL, rotL: 0, dL: 1,
    hR, kR: ik(hR, aR, 170, 165, 1), aR, rotR: 0, dR: 0,
    eL, wL: [eL[0] + wL[0], eL[1] + wL[1]], eR, wR: [eR[0] + wR[0], eR[1] + wR[1]]};
};
// кадр позы в профиль
const sideFrame = (act: Act, f: number, t: number, seed: number, look: Look, holding: boolean): MoFrame => {
  if (act === 'throw') return throwSide(t);
  if (act === 'walk') {
    const name = look.age === 'elder' ? 'walk3_s' : seed % 2 ? 'walk2_s' : 'walk3_s', c = CLIPS[name];
    const m = moFrame(name, f * (WALK_SPEED / (c.speed ?? WALK_SPEED)) + (seed % 97));
    const w = {...m, lean: m.lean * 0.8 + 3, tilt: m.tilt * 0.5};
    return holding ? {...w, eL: CARRY_SIDE.eL, wL: CARRY_SIDE.wL, eR: CARRY_SIDE.eR, wR: CARRY_SIDE.wR} : w;
  }
  if (act === 'carry') return {...CARRY_SIDE, lean: Math.sin(f / 40 + seed) * 1.5};
  return STAND_SIDE;
};

// действия, которые водит мокап CMU (mo.ts); остальные — прежние позы
const moClip = (act: Act, seed: number, look: Look): string | null => {
  if (act === 'walk') return look.age === 'elder' ? 'walk3' : seed % 2 ? 'walk2' : 'walk3';
  if (act === 'throw') return 'throw';
  // 27.11: мокап «wave» переступал ногами — машем процедурно, ноги стоят
  return null;
};
// кадр мокапа для действия (null — не мокап). Ходьба идёт с той скоростью, с которой персонаж едет по сцене (walkX)
export const moFor = (act: Act, f: number, t: number, seed: number, look: Look): MoFrame | null => {
  const name = moClip(act, seed, look);
  if (!name) return null;
  const c = CLIPS[name];
  if (act === 'throw') return moFrame(name, t * (c.T - 1));
  const rate = c.kind === 'cycle' ? WALK_SPEED / (c.speed ?? WALK_SPEED) : 0.9 + (seed % 5) * 0.05;
  return moFrame(name, f * rate + (seed % 97));
};
export const WALK = {stride: 150, T: 28, stance: 0.6};
export const WALK_SPEED = WALK.stride / (WALK.stance * WALK.T);
// x персонажа, идущего с «правильной» скоростью: от кадра from до кадра to
export const walkX = (x0: number, f: number, s: number, dir = 1, from = 0, to = 1e9) => x0 + dir * WALK_SPEED * s * Math.max(0, Math.min(f, to) - from);

type V = [number, number];
type Pose = {aL: V; aR: V; hL: V | null; hR: V | null; drop: number; hipX: number; fL: V; fR: V; rotL: number; rotR: number; bendL: number; bendR: number; lean: number; tilt: number; sway: number; mouth: number; brow: number; wide: number; seat: number; flute: number; hipW: number};

const sm = (k: number) => k * k * (3 - 2 * k);
const footCycle = (p: number, stride: number, lift: number): [number, number, number] => {
  const q = ((p % 1) + 1) % 1;
  if (q < WALK.stance) return [stride / 2 - (q / WALK.stance) * stride, 0, 0];
  const u = (q - WALK.stance) / (1 - WALK.stance);
  return [-stride / 2 + sm(u) * stride, -lift * Math.sin(Math.PI * u), -16 * Math.sin(Math.PI * u)];
};

// двухзвенная IK: от корня A к концу B, длины l1, l2; dir +1 — сгиб в сторону +x (при вертикальной кости)
export const ik = (A: V, B: V, l1: number, l2: number, dir: number): V => {
  const dx = B[0] - A[0], dy = B[1] - A[1];
  const d = Math.max(1e-3, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / Math.hypot(dx, dy || 1e-3), uy = dy / Math.hypot(dx || 1e-3, dy);
  const px = A[0] + a * ux, py = A[1] + a * uy;
  return [px + dir * h * uy, py - dir * h * ux];
};
// прямая кинематика руки по углам (как раньше): кисть
const armFK = (sx: number, sy: number, side: number, up: number, fore: number, l1: number, l2: number): V => {
  const r1 = (up * Math.PI) / 180, r2 = ((up + fore) * Math.PI) / 180;
  const ex = sx - side * Math.sin(r1) * l1, ey = sy + Math.cos(r1) * l1;
  return [ex - side * Math.sin(r2) * l2, ey + Math.cos(r2) * l2];
};

const poseFor = (act: Act, f: number, t: number, ph: number): Pose => {
  const s = Math.sin;
  const P: Pose = {aL: [8 + s(f / 19 + ph) * 2, -8], aR: [8 + s(f / 21 + ph) * 2, -8], hL: null, hR: null, drop: 2 + 2 * s(f / 15 + ph), hipX: s(f / 61 + ph) * 4,
    fL: [-46, 0], fR: [46, 0], rotL: 0, rotR: 0, bendL: -1, bendR: 1, lean: 0, tilt: s(f / 47 + ph) * 3, sway: 0, mouth: 0, brow: 0, wide: 0, seat: 0, flute: 0, hipW: 46};
  switch (act) {
    case 'walk': {
      const p = f / WALK.T + ph;
      const [xL, yL, rL] = footCycle(p, WALK.stride, 44), [xR, yR, rR] = footCycle(p + 0.5, WALK.stride, 44);
      P.fL = [xL - 6, yL]; P.fR = [xR + 6, yR]; P.hipW = 14; P.rotL = rL; P.rotR = rR; P.bendL = 1; P.bendR = 1;
      const c = Math.cos(2 * Math.PI * p);
      P.aL = [6 + 22 * c, -12 - 16 * Math.max(0, -c)]; P.aR = [6 + 22 * c, -12 - 16 * Math.max(0, c)];
      P.drop = 4 + 8 * (0.5 + 0.5 * Math.cos(4 * Math.PI * p)); P.lean = 4; P.hipX = 0; P.tilt = -2 * Math.cos(4 * Math.PI * p); break;
    }
    case 'talk': {
      // спокойные жесты перед собой (26.11): кисть у пояса/груди, мелкие «удары» в ритм речи; иногда раскрывает ладонь
      // в сторону, иногда подключает вторую руку. Не машет руками в стороны.
      const beat = Math.max(0, s(f / 4.2 + ph)) * 16, g = s(f / 45 + ph), open = g > 0.5 ? (g - 0.5) * 2 : 0;
      P.hR = [104 + 8 * s(f / 9 + ph) + 40 * open, -486 - beat + 16 * open];
      if (g < -0.4) P.hL = [-100 - 6 * s(f / 8 + ph), -470 - Math.max(0, s(f / 4.6 + ph + 1)) * 12];
      P.mouth = Math.max(0, s(f / 2.6 + ph)) * 0.8; P.brow = 0.3 + 0.2 * open; P.tilt = 2 * s(f / 30 + ph); break;
    }
    case 'point': P.aR = [96, -6]; P.mouth = 0; P.brow = 0.5; break;
    case 'wave': P.hR = [176 + s(f / 4) * 34, -770 + Math.abs(s(f / 4)) * 10]; P.mouth = 0; break;
    // 27.11: хлопки — ладони сходятся перед грудью (раньше читалось как скрещённые руки)
    case 'clap': { const c = Math.abs(s(f / 4)); P.hL = [-14 - c * 46, -600 - c * 8]; P.hR = [14 + c * 46, -600 - c * 8]; P.mouth = 0; P.drop = 4 + 4 * c; break; }
    case 'dance': { const b = Math.abs(s(f / 6 + ph)); P.drop = 6 + 55 * b; P.bendL = -1; P.bendR = 1; P.fL = [-70, 0]; P.fR = [70, 0]; P.aL = [128 + s(f / 6) * 22, 22]; P.aR = [128 - s(f / 6) * 22, 22]; P.hipX = s(f / 12 + ph) * 14; P.sway = s(f / 12 + ph) * 10; P.tilt = s(f / 12 + ph) * 7; P.mouth = 0.6; break; }
    case 'work': { const k = sm(Math.max(0, s(f / 8 + ph))); P.aR = [10 + 60 * k, -20 + 90 * k]; P.aL = [-16, -70]; P.lean = 8; P.drop = 26; P.fL = [-60, 0]; P.fR = [60, 0]; P.brow = -0.3; break; }
    case 'carry': P.aL = [-6, -74]; P.aR = [-6, -74]; P.lean = -3; break;
    case 'sit': case 'flute': {
      P.seat = 1; P.drop = LEG_H - 172; P.fL = [96, 0]; P.fR = [156, 0]; P.bendL = 1; P.bendR = 1; P.hipX = 0;
      P.hL = [86, -212]; P.hR = [146, -200];
      if (act === 'flute') { P.flute = 1; P.hL = [-6, -455]; P.hR = [34, -440 + s(f / 5) * 3]; P.tilt = 4; P.brow = 0.3; }
      break;
    }
    // 27.11: испуг — ладони перед грудью (руки вверх читались как «ура»)
    case 'scared': P.hL = [-64, -560 + s(f / 3) * 4]; P.hR = [70, -575 - s(f / 3) * 4]; P.lean = -8; P.mouth = 0.9; P.wide = 1; P.brow = 1; P.fL = [-80, 0]; P.drop = 10; break;
    case 'throw': {
      const k = t;
      P.fL = [-70, 0]; P.fR = [k < 0.55 ? 46 : 46 + 70 * sm(Math.min(1, (k - 0.55) / 0.2)), 0]; P.bendL = 1; P.bendR = 1;
      P.aR = k < 0.55 ? [20 + 140 * sm(k / 0.55), 60 * sm(k / 0.55)] : k < 0.75 ? [160 - 100 * sm((k - 0.55) / 0.2), 60 - 70 * sm((k - 0.55) / 0.2)] : [60 - 40 * sm((k - 0.75) / 0.25), -10];
      P.aL = k < 0.55 ? [-10 - 20 * sm(k / 0.55), -40] : [-30, -40];
      P.lean = k < 0.55 ? -7 * sm(k / 0.55) : 9 * sm(Math.min(1, (k - 0.55) / 0.2)); P.drop = 10 + 14 * (k > 0.55 ? 1 : 0);
      P.mouth = k > 0.55 && k < 0.85 ? 0.6 : 0.1; P.brow = -0.4; break;
    }
    case 'shock': { // «отвисшая челюсть»: ладони к щекам, глаза распахнуты, рот вниз
      const k = Math.min(1, t || 1);
      P.hL = [-122, -700 + 4 * s(f / 3)]; P.hR = [122, -700 - 4 * s(f / 3)]; P.wide = k; P.mouth = k; P.brow = 1; P.lean = -3; break;
    }
    case 'hug': P.aL = [-26, -112 + s(f * 1.3) * 4]; P.aR = [-26, -112 - s(f * 1.3) * 4]; P.sway = s(f * 1.9) * 2.4; P.brow = 0.6; break;
    case 'look': P.aR = [-10, -150]; P.tilt = 6; P.brow = 0.6; break;
  }
  return P;
};

// плавный переход между позами (8 кадров)
const lerpV = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const mixPose = (A: Pose, B: Pose, k: number, handA: [V, V], handB: [V, V]): {P: Pose; hands: [V, V]} => {
  const n = (x: number, y: number) => x + (y - x) * k;
  return {P: {...B, drop: n(A.drop, B.drop), hipX: n(A.hipX, B.hipX), fL: lerpV(A.fL, B.fL, k), fR: lerpV(A.fR, B.fR, k), rotL: n(A.rotL, B.rotL), rotR: n(A.rotR, B.rotR),
    lean: n(A.lean, B.lean), tilt: n(A.tilt, B.tilt), sway: n(A.sway, B.sway), mouth: n(A.mouth, B.mouth), brow: n(A.brow, B.brow), wide: n(A.wide, B.wide), seat: k < 0.5 ? A.seat : B.seat, flute: n(A.flute, B.flute), hipW: n(A.hipW, B.hipW),
    bendL: k < 0.5 ? A.bendL : B.bendL, bendR: k < 0.5 ? A.bendR : B.bendR}, hands: [lerpV(handA[0], handB[0], k), lerpV(handA[1], handB[1], k)]};
};

const limb = (pts: number[][], w: number, color: string, cap: 'round' | 'butt' = 'round') => {
  const d = 'M ' + pts.map((p) => `${p[0]} ${p[1]}`).join(' L ');
  return (<g fill="none" strokeLinecap={cap} strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + SW * 2} /><path d={d} stroke={color} strokeWidth={w} /></g>);
};

// взгляд: каждые ~1,5–2,5 с глаза быстро перескакивают в новую точку (саккада), а не смотрят в одну
export const saccade = (f: number, seed: number, range = 1): number => {
  const per = 44 + (seed % 23);
  const k = Math.floor((f + seed * 7) / per);
  const a = (((k * 9301 + seed * 49297) % 233280) / 233280) * 2 - 1, b = ((((k - 1) * 9301 + seed * 49297) % 233280 + 233280) % 233280 / 233280) * 2 - 1;
  const u = Math.min(1, ((f + seed * 7) % per) / 3);
  return (b + (a - b) * sm(u)) * range;
};

/* ---------- форма тела (версия 4, 26.11): сужающиеся конечности и общий контур ----------
   taperPath — гладкий контур «колбаски» по точкам кости с разной толщиной (бедро толще колена, есть икра).
   Части тела рисуются в два прохода: сначала общий контур (всё тёмным, с толстой обводкой), потом заливки —
   внутренние стыки между частями исчезают, фигура читается одним силуэтом, а не «конструктором». */
export const taperPath = (pts: V[], ws: number[]): string => {
  const n = pts.length;
  const L: V[] = [], Rr: V[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const d = Math.hypot(tx, ty) || 1; tx /= d; ty /= d;
    const nx = -ty, ny = tx, w = ws[i] / 2;
    L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]);
    Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
  }
  const smooth = (P: V[]) => {
    let s = '';
    for (let i = 1; i < P.length - 1; i++) {
      const m = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2];
      s += ` Q ${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
    }
    return s + ` L ${P[P.length - 1][0].toFixed(1)} ${P[P.length - 1][1].toFixed(1)}`;
  };
  const R2 = [...Rr].reverse();
  const end = pts[n - 1], st = pts[0];
  return `M ${L[0][0].toFixed(1)} ${L[0][1].toFixed(1)}${smooth(L)} Q ${(end[0] + (end[0] - pts[n - 2][0]) * 0.25).toFixed(1)} ${(end[1] + (end[1] - pts[n - 2][1]) * 0.25).toFixed(1)} ${R2[0][0].toFixed(1)} ${R2[0][1].toFixed(1)}${smooth(R2)} Q ${(st[0] - (pts[1][0] - st[0]) * 0.2).toFixed(1)} ${(st[1] - (pts[1][1] - st[1]) * 0.2).toFixed(1)} ${L[0][0].toFixed(1)} ${L[0][1].toFixed(1)} Z`;
};
const along = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
export const legShape = (H: V, K: V, A: V, s = 1) => taperPath([H, along(H, K, 0.5), K, along(K, A, 0.33), along(K, A, 0.8), A], [78 * s, 72 * s, 54 * s, 62 * s, 50 * s, 44 * s]);
export const armShape = (S: V, E: V, W: V, s = 1) => taperPath([S, along(S, E, 0.5), E, along(E, W, 0.5), W], [62 * s, 54 * s, 44 * s, 42 * s, 38 * s]);
// часть тела для двухпроходной отрисовки
export type Part = {d: string; fill: string; tf?: string};
export const UnionParts: React.FC<{parts: Part[]}> = ({parts}) => (
  <g>
    {parts.map((p, i) => <path key={`o${i}`} d={p.d} transform={p.tf} fill={INK} stroke={INK} strokeWidth={SW * 2} strokeLinejoin="round" />)}
    {parts.map((p, i) => <path key={`f${i}`} d={p.d} transform={p.tf} fill={p.fill} />)}
  </g>
);
export const BOOT_D = 'M -46 -34 L 38 -34 C 66 -32 82 -8 78 12 L -48 12 C -54 -10 -54 -24 -46 -34 Z';

// где правая кисть персонажа (в его координатах, до масштаба сцены) — чтобы брошенный предмет вылетал ровно из руки
export const personHand = (id: string, look: Look, act: Act, f: number, t = 0, facing: 1 | -1 = 1): V => {
  const seed = hashS(id), ph = (seed % 100) / 16, P = poseFor(act, f, t, ph);
  const mo = MOCAP_DEFAULT ? moFor(act, f, t, seed, look) : null;
  if (isSide(act)) { const w = sideHand(sideFrame(act, f, t, seed, look, false)); return [w[0] * facing, w[1]]; }
  if (NEW_LOOK) {
    const hipY = mo ? (mo.hL[1] + mo.hR[1]) / 2 : -LEG_H + P.drop;
    const shY = hipY - 280 + (look.age === 'elder' ? 14 : 0);
    let pose: MoFrame;
    if (mo) pose = {...mo, lean: mo.lean * 0.8 + (act === 'walk' ? 3 : 0), tilt: mo.tilt * 0.5};
    else {
      const sh: V = [108 + P.sway, shY + 16];
      const h = P.hR ?? armFK(sh[0], sh[1], -1, P.aR[0], P.aR[1], 150, 140);
      const e = ik(sh, h, 150, 140, 1);
      pose = {...STAND, hL: [P.hipX - P.hipW, hipY], hR: [P.hipX + P.hipW, hipY], lean: P.lean, eR: [e[0] - sh[0], e[1] - sh[1]], wR: [h[0] - sh[0], h[1] - sh[1]]};
    }
    const w = humanHand(pose, 'A');
    return [w[0] * facing, w[1]];
  }
  const hipY = -LEG_H + P.drop, shY = hipY - 280 + (look.age === 'elder' ? 14 : 0);
  const h = P.hR ?? armFK(108 + P.sway, shY + 16, -1, P.aR[0], P.aR[1], 150, 140);
  const a = (P.lean * Math.PI) / 180, x = h[0], y = h[1] - hipY;
  return [(x * Math.cos(a) - y * Math.sin(a) + P.hipX) * facing, x * Math.sin(a) + y * Math.cos(a) + hipY];
};
// полёт брошенного предмета: из точки руки (from) в цель (to) по дуге высотой h
export const flightPos = (k: number, from: V, to: V, h = 220): V => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k - Math.sin(Math.PI * k) * h];

// тихие шаги: звук ровно в кадры, когда подошва мокапа касается земли (окна ходьбы — по расписанию действий)
const STEPS = ['step_a', 'step_b', 'step_c'];
const stepCues = (f: number, seed: number, look: Look, act0: Act, acts?: [number, Act, number?][]) => {
  const name = look.age === 'elder' ? 'walk3_s' : seed % 2 ? 'walk2_s' : 'walk3_s';
  const wins: [number, number][] = [];
  if (acts && acts.length) acts.forEach(([a, ac], i) => { if (ac === 'walk') wins.push([a, i + 1 < acts.length ? acts[i + 1][0] : a + 1800]); });
  else if (act0 === 'walk') wins.push([0, 1800]);
  if (!wins.length) return null;
  const c = CLIPS[name], T = c.T, rate = WALK_SPEED / (c.speed ?? WALK_SPEED), off = seed % 97;
  const out: React.ReactNode[] = [];
  for (const [a, b] of wins) {
    const i0 = a * rate + off, i1 = b * rate + off;
    for (const ci of contacts(name)) {
      for (let n = Math.ceil((i0 - ci) / T); ci + n * T < i1; n++) {
        const fr = Math.round((ci + n * T - off) / rate);
        if (fr < a + 2 || fr >= b) continue;
        out.push(<Cue key={`st${fr}`} f={f} at={fr} name={STEPS[(fr + seed) % 3]} vol={0.05} />);
      }
    }
  }
  return out;
};

// поза действия в виде кадра скелета (для плавного перехода мокап ↔ обычная поза)
const adjMo = (m: MoFrame, act: Act): MoFrame => ({...m, lean: m.lean * 0.8 + (act === 'walk' ? 3 : 0), tilt: m.tilt * 0.5});
const procFrame = (act: Act, f: number, t: number, ph: number, look: Look): MoFrame => {
  const P = poseFor(act, f, t, ph);
  const hipY = -LEG_H + P.drop, shY = hipY - 280 + (look.age === 'elder' ? 14 : 0);
  const hL: V = [P.hipX - P.hipW, hipY], hR: V = [P.hipX + P.hipW, hipY];
  const aL: V = [P.fL[0], P.fL[1] - 26], aR: V = [P.fR[0], P.fR[1] - 26];
  const sL: V = [-108 + P.sway, shY + 16], sR: V = [108 + P.sway, shY + 16];
  const wL = P.hL ?? armFK(sL[0], sL[1], 1, P.aL[0], P.aL[1], 150, 140), wR = P.hR ?? armFK(sR[0], sR[1], -1, P.aR[0], P.aR[1], 150, 140);
  const eL = ik(sL, wL, 150, 140, -1), eR = ik(sR, wR, 150, 140, 1);
  const d = (a: V, b: V): [number, number] => [a[0] - b[0], a[1] - b[1]];
  return {hx: 0, hy: hipY, lean: P.lean, tilt: P.tilt, hL, kL: ik(hL, aL, 170, 165, P.bendL), aL, rotL: P.rotL, dL: aL[0] < aR[0] ? 1 : 0,
    hR, kR: ik(hR, aR, 170, 165, P.bendR), aR, rotR: P.rotR, dR: aR[0] < aL[0] ? 1 : 0, eL: d(eL, sL), wL: d(wL, sL), eR: d(eR, sR), wR: d(wR, sR)};
};

// мокап включён для всех человечков (после одобрения теста; false — прежняя анимация)
export let MOCAP_DEFAULT = true;
// новый рисунок людей (human.tsx, вариант A) — одобрен 25.11
export const NEW_LOOK = true;
export const setMocapDefault = (v: boolean) => { MOCAP_DEFAULT = v; };

// acts — расписание действий [кадр, действие, t?]: между действиями плавный переход 8 кадров
export const Person: React.FC<{id: string; f: number; look: Look; act?: Act; t?: number; acts?: [number, Act, number?][]; facing?: 1 | -1; eyes?: number; hold?: React.ReactNode; holdName?: string; mood?: 'happy' | 'neutral' | 'sad'; mouth?: number; mocap?: boolean}> = ({id, f, look, act: act0 = 'idle', t: t0 = 0, acts, facing = 1, eyes, hold, holdName, mood = 'neutral', mouth, mocap = MOCAP_DEFAULT}) => {
  const seed = hashS(id);
  const ph = (seed % 100) / 16;
  const kid = look.age === 'kid', elder = look.age === 'elder', fem = look.sex === 'f';
  // текущее и предыдущее действие по расписанию
  let act = act0, t = t0, prevAct: Act | null = null, prevT = 0, since = 999;
  if (acts && acts.length) {
    let i = 0;
    while (i + 1 < acts.length && f >= acts[i + 1][0]) i++;
    act = acts[i][1]; t = acts[i][2] ?? t0; since = f - acts[i][0];
    if (i > 0) { prevAct = acts[i - 1][1]; prevT = acts[i - 1][2] ?? (prevAct === 'throw' ? 1 : 0); }
  }
  const P1 = poseFor(act, f, t, ph);
  const drop0 = P1.drop;
  const hipY1 = -LEG_H + drop0;
  const shY1 = hipY1 - 280 + (elder ? 14 : 0);
  const shX = 108;
  const handsOf = (P: Pose, shY: number): [V, V] => [
    P.hL ?? armFK(-shX + P.sway, shY + 16, 1, P.aL[0], P.aL[1], 150, 140),
    P.hR ?? armFK(shX + P.sway, shY + 16, -1, P.aR[0], P.aR[1], 150, 140),
  ];
  let P = P1, hands = handsOf(P1, shY1);
  if (prevAct && since < 14) {
    const P0 = poseFor(prevAct, f, prevT, ph);
    const m = mixPose(P0, P1, sm(since / 14), handsOf(P0, -LEG_H + P0.drop - 280 + (elder ? 14 : 0)), hands);
    P = m.P; hands = m.hands;
  }
  // мокап: кадр текущего действия (и плавный переход от предыдущего, если тот тоже мокап)
  let mo: MoFrame | null = mocap ? moFor(act, f, t, seed, look) : null;
  if (mo && prevAct && since < 14) {
    const m0 = moFor(prevAct, f, prevT, seed, look);
    if (m0) mo = moMix(m0, mo, sm(since / 14));
  }
  if (mo) {
    const hy = (mo.hL[1] + mo.hR[1]) / 2;
    P = {...P, drop: hy + LEG_H, hipX: (mo.hL[0] + mo.hR[0]) / 2, lean: mo.lean * 0.8 + (act === 'walk' ? 3 : 0), tilt: mo.tilt * 0.5, sway: 0,
      fL: [mo.aL[0], mo.aL[1] + 26], fR: [mo.aR[0], mo.aR[1] + 26], rotL: mo.rotL, rotR: mo.rotR, seat: 0};
  }
  const sit = P.seat > 0.5;
  const hipY = -LEG_H + P.drop;
  const shY = hipY - 280 + (elder ? 14 : 0);
  const headCY = shY - 150;
  const headS = kid ? 1.22 : 1;
  const period = 96 + (seed % 47);
  const mm = (f + seed) % period;
  const blink = mm >= period - 6 ? Math.sin(((mm - (period - 6)) / 6) * Math.PI) : 0;
  const mouthK = mouth ?? P.mouth;
  const happy = mood === 'happy' || act === 'dance' || act === 'clap';
  const px = (eyes ?? (act === 'look' ? 1 : saccade(f, seed, 0.7))) * 7;
  const coatBottom = sit ? hipY + 46 : hipY + (look.long ? 150 : 60);
  // руки через IK к кистям
  const shL: V = [-shX + P.sway, shY + 16], shR: V = [shX + P.sway, shY + 16];
  // 27.11: локоть всегда ниже линии плечо–кисть (раньше при переходе между позами локоть «выворачивался» над головой)
  const ikDown = (A: V, B: V): V => { const e1 = ik(A, B, 150, 140, 1), e2 = ik(A, B, 150, 140, -1); return e1[1] >= e2[1] ? e1 : e2; };
  let L = [shL, ikDown(shL, hands[0]), hands[0]];
  let R = [shR, ikDown(shR, hands[1]), hands[1]];
  // шок: ладони к щекам, локти наружу и вниз (иначе предплечья перекрещиваются перед лицом)
  if (act === 'shock' && !(prevAct && since < 14)) { L = [shL, [shL[0] - 92, shL[1] + 96], hands[0]]; R = [shR, [shR[0] + 92, shR[1] + 96], hands[1]]; }
  if (mo) {
    const add = (a: V, b: [number, number]): V => [a[0] + b[0], a[1] + b[1]];
    // руки мокапа — в системе корпуса; кисть с предметом остаётся там, где её ждёт сцена (hold)
    L = [shL, add(shL, mo.eL), add(shL, mo.wL)];
    R = [shR, add(shR, mo.eR), add(shR, mo.wR)];
    hands = [L[2] as V, R[2] as V];
  }
  // ноги через IK к ступням (лодыжка на 26 выше подошвы)
  const hipL: V = [P.hipX - P.hipW, hipY], hipR: V = [P.hipX + P.hipW, hipY];
  const ankL: V = [P.fL[0], P.fL[1] - 26], ankR: V = [P.fR[0], P.fR[1] - 26];
  let lL = [hipL, ik(hipL, ankL, 170, 165, P.bendL), ankL];
  let lR = [hipR, ik(hipR, ankR, 170, 165, P.bendR), ankR];
  if (mo) {
    // ноги прямо из мокапа (кости уже наших длин); в системе тела таз в (hipX, hipY)
    const off = (a: [number, number]): V => [a[0], a[1]];
    lL = [off(mo.hL), off(mo.kL), off(mo.aL)];
    lR = [off(mo.hR), off(mo.kR), off(mo.aR)];
  }
  const boot = look.boots ?? '#4a3020';
  const cuffD = (A: V[]) => { const e = A[1], w = A[2], k = 0.78; const c = [e[0] + (w[0] - e[0]) * k, e[1] + (w[1] - e[1]) * k]; const d = Math.hypot(w[0] - e[0], w[1] - e[1]) || 1; const nx = -(w[1] - e[1]) / d * 22, ny = (w[0] - e[0]) / d * 22; return `M ${c[0] - nx} ${c[1] - ny} L ${c[0] + nx} ${c[1] + ny}`; };
  const Boot = ({p, rot}: {p: number[]; rot: number}) => (
    <g transform={`translate(${p[0]} ${p[1] + 26}) rotate(${rot} 0 -26)`}>
      <path d="M -44 -30 L 40 -30 C 66 -28 80 -6 76 12 L -46 12 C -52 -8 -52 -22 -44 -30 Z" fill={boot} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -48 -32 L 44 -32" stroke={look.trim} strokeWidth={14} strokeLinecap="round" />
    </g>
  );
  const Mitt = ({p, c}: {p: number[]; c: string}) => (
    <g stroke={INK} strokeWidth={SW}><circle cx={p[0]} cy={p[1]} r={26} fill={c} /><ellipse cx={p[0] - 16} cy={p[1] - 14} rx={9} ry={14} fill={c} transform={`rotate(-30 ${p[0] - 16} ${p[1] - 14})`} /></g>
  );
  // одежда
  const tunic = `M ${-120 + P.sway} ${shY - 6} C ${-150 + P.sway} ${shY + 80} ${-140} ${hipY - 40} ${-132} ${coatBottom} L ${132} ${coatBottom} C ${140} ${hipY - 40} ${150 + P.sway} ${shY + 80} ${120 + P.sway} ${shY - 6} C ${60 + P.sway} ${shY - 30} ${-60 + P.sway} ${shY - 30} ${-120 + P.sway} ${shY - 6} Z`;
  let fringe = '';
  for (let i = 0; i <= 12; i++) fringe += `${i ? ' L' : 'M'} ${-132 + i * 22} ${coatBottom + (i % 2 ? 26 : 0)}`;
  // лицо
  const hx = P.sway * 1.2;
  const browY = headCY - 26 - P.brow * 10 - P.wide * 8;
  const eyeR = (kid ? 24 : 21) + P.wide * 5;
  const lid = Math.min(1, (happy ? 0.12 : elder ? 0.42 : 0.24) + blink * 0.85 - P.wide * 0.2);
  const hairD = (() => {
    switch (look.hairStyle) {
      case 'spiky': return `M -92 ${headCY - 10} C -100 ${headCY - 90} -40 ${headCY - 120} 0 ${headCY - 118} L -60 ${headCY - 150} L -20 ${headCY - 124} L 0 ${headCY - 168} L 24 ${headCY - 122} L 66 ${headCY - 148} L 54 ${headCY - 108} C 90 ${headCY - 90} 100 ${headCY - 40} 92 ${headCY - 10} C 60 ${headCY - 66} -60 ${headCY - 66} -92 ${headCY - 10} Z`;
      case 'shaggy': return `M -104 ${headCY + 30} C -120 ${headCY - 80} -60 ${headCY - 130} 0 ${headCY - 126} C 70 ${headCY - 130} 124 ${headCY - 70} 104 ${headCY + 30} L 92 ${headCY - 20} L 78 ${headCY + 10} L 70 ${headCY - 40} C 40 ${headCY - 70} -40 ${headCY - 70} -70 ${headCY - 40} L -78 ${headCY + 10} L -92 ${headCY - 20} Z`;
      case 'tail': return `M -94 ${headCY - 6} C -104 ${headCY - 96} -40 ${headCY - 124} 4 ${headCY - 122} C 60 ${headCY - 124} 104 ${headCY - 90} 94 ${headCY - 6} C 70 ${headCY - 64} -64 ${headCY - 64} -94 ${headCY - 6} Z`;
      case 'band': return `M -96 ${headCY + 10} C -110 ${headCY - 70} -60 ${headCY - 118} 0 ${headCY - 116} C 64 ${headCY - 118} 112 ${headCY - 70} 96 ${headCY + 10} C 80 ${headCY - 40} -80 ${headCY - 40} -96 ${headCY + 10} Z`;
      case 'bun': case 'braids': case 'long': return `M -98 ${headCY + 20} C -112 ${headCY - 90} -50 ${headCY - 126} 0 ${headCY - 124} C 56 ${headCY - 126} 116 ${headCY - 90} 98 ${headCY + 20} C 92 ${headCY - 40} 50 ${headCY - 80} 6 ${headCY - 70} C -30 ${headCY - 86} -80 ${headCY - 50} -98 ${headCY + 20} Z`;
      default: return '';
    }
  })();
  const beardD = look.beard === 'long' ? `M -78 ${headCY + 20} C -84 ${headCY + 110} -30 ${headCY + 170} 0 ${headCY + 176} C 34 ${headCY + 170} 86 ${headCY + 110} 80 ${headCY + 20} C 60 ${headCY + 60} 30 ${headCY + 70} 0 ${headCY + 70} C -30 ${headCY + 70} -60 ${headCY + 60} -78 ${headCY + 20} Z`
    : look.beard === 'short' ? `M -78 ${headCY + 30} C -76 ${headCY + 96} -30 ${headCY + 120} 0 ${headCY + 122} C 32 ${headCY + 120} 80 ${headCY + 96} 80 ${headCY + 30} C 60 ${headCY + 66} 30 ${headCY + 74} 0 ${headCY + 74} C -30 ${headCY + 74} -60 ${headCY + 66} -78 ${headCY + 30} Z` : '';
  const mouthY = headCY + 62;
  const mOpen = mouthK * 26;
  if (NEW_LOOK) {
    const sub = (a: number[], b: number[]): [number, number] => [a[0] - b[0], a[1] - b[1]];
    const pose: MoFrame = {
      hx: 0, hy: hipY, lean: P.lean, tilt: P.tilt,
      hL: lL[0] as [number, number], kL: lL[1] as [number, number], aL: lL[2] as [number, number], rotL: P.rotL, dL: mo ? mo.dL : (lL[2][0] < lR[2][0] ? 1 : 0),
      hR: lR[0] as [number, number], kR: lR[1] as [number, number], aR: lR[2] as [number, number], rotR: P.rotR, dR: mo ? mo.dR : (lR[2][0] < lL[2][0] ? 1 : 0),
      eL: sub(L[1], L[0]), wL: sub(L[2], L[0]), eR: sub(R[1], R[0]), wR: sub(R[2], R[0]),
    };
    // стоит — нога прямая (раньше таз чуть ниже длины ноги, и колени расходились «колесом»)
    if (!mo && !sit) {
      for (const k of ['L', 'R'] as const) {
        const h = pose[`h${k}`], a = pose[`a${k}`], d = Math.hypot(a[0] - h[0], a[1] - h[1]);
        if (d > 300) pose[`k${k}`] = [(h[0] + a[0]) / 2 + (k === 'L' ? -3 : 3), (h[1] + a[1]) / 2];
      }
    }
    // плавный переход из/в мокап (иначе при смене действия поза «перескакивает»)
    let fpose = pose;
    if (prevAct && since < 14 && (moFor(prevAct, f, prevT, seed, look) || mo)) {
      const m0 = moFor(prevAct, f, prevT, seed, look);
      const a0 = m0 ? adjMo(m0, prevAct) : procFrame(prevAct, f, prevT, ph, look);
      fpose = moMix(a0, pose, sm(since / 14));
    }
    // в Person ноги уже сдвинуты на hipX — Human считает таз по ним, корпус — тоже от них
    const kk = 380 / 361;
    return (
      <g transform={`scale(${facing} 1)`} data-qa-char={id} data-qa-act={act}>
        {MOCAP_DEFAULT && stepCues(f, seed, look, act0, acts)}
        {sit && <g><path d="M -120 0 C -140 -80 -100 -176 0 -176 C 100 -176 140 -80 120 0 Z" fill="#8d8c96" stroke={INK} strokeWidth={SW} strokeLinejoin="round" /><path d="M 50 -170 C 110 -150 132 -80 120 0 L 70 0 C 90 -60 84 -130 50 -170 Z" fill="#6f6e7a" /></g>}
        {(() => {
          // вид: профиль для ходьбы/броска/переноса; при смене вида — короткое перетекание (6 кадров)
          const side = isSide(act), sideP = prevAct && since < 6 ? isSide(prevAct) : side;
          const k = prevAct && since < 6 && side !== sideP ? sm(since / 6) : 1;
          const holding = !!hold;
          const hAct = act === 'talk' ? 'talk' : act === 'point' ? 'point' : act === 'wave' ? 'wave' : happy ? 'cheer' : 'idle';
          const shockAt = act === 'shock' ? f - Math.min(since, 400) : undefined;
          const front = <Human hepuAct={hAct} shockAt={shockAt} look={look} pose={fpose} style="A" f={f} id={id} kidScale={1} mood={happy ? 'happy' : mood === 'sad' ? 'sad' : 'neutral'} mouthOpen={mouthK} wide={P.wide} gaze={px / 7} flute={P.flute > 0.5} hold={hold} holdName={holdName} />;
          const sideEl = (a: Act, tt: number) => <HumanSide hepuAct={hAct} shockAt={shockAt} look={look} pose={sideFrame(a, f, tt, seed, look, holding)} f={f} id={id} mood={happy ? 'happy' : mood === 'sad' ? 'sad' : 'neutral'} mouthOpen={mouthK} hold={hold} holdName={holdName} />;
          const cur = side ? sideEl(act, t) : front;
          if (k >= 1) return cur;
          const prevEl = sideP ? sideEl(prevAct as Act, prevT) : front;
          return <><g opacity={1 - k}>{prevEl}</g><g opacity={k}>{cur}</g></>;
        })()}
        <rect data-qa-foot="L" x={P.fL[0] * kk - 3} y={P.fL[1] * kk - 3} width={6} height={6} fill="none" /><rect data-qa-foot="R" x={P.fR[0] * kk - 3} y={P.fR[1] * kk - 3} width={6} height={6} fill="none" />
      </g>
    );
  }
  return (
    <g transform={`scale(${facing} 1)`} data-qa-char={id} data-qa-act={act}>
      <ellipse cx={0} cy={0} rx={sit ? 190 : 130} ry={16} fill="#000" opacity={0.15} />
      {/* камень-сиденье */}
      {sit && <g><path d="M -120 0 C -140 -80 -100 -176 0 -176 C 100 -176 140 -80 120 0 Z" fill="#8d8c96" stroke={INK} strokeWidth={SW} strokeLinejoin="round" /><path d="M 50 -170 C 110 -150 132 -80 120 0 L 70 0 C 90 -60 84 -130 50 -170 Z" fill="#6f6e7a" /></g>}
      {/* ноги и туловище: общий контур (два прохода), сужающиеся конечности */}
      {(() => {
        const bodyTf = `translate(${P.hipX} 0) rotate(${P.lean} 0 ${hipY})`;
        const bootTf = (a: V, rot: number) => `translate(${a[0]} ${a[1] + 26}) rotate(${rot} 0 -26)`;
        const mittD = (p: V) => `M ${p[0] - 26} ${p[1]} a 26 26 0 1 0 52 0 a 26 26 0 1 0 -52 0 Z`;
        // дальняя нога — та, что сзади по ходу шага (меньший x ступни), рисуется отдельным силуэтом
        const legs = mo
          ? [{l: lL, rot: P.rotL, f: P.fL, d: mo.dL}, {l: lR, rot: P.rotR, f: P.fR, d: mo.dR}].sort((a, b) => b.d - a.d)
          : [{l: lL, rot: P.rotL, f: P.fL, d: 0}, {l: lR, rot: P.rotR, f: P.fR, d: 0}].sort((a, b) => a.f[0] - b.f[0]);
        const back = legs[0], front = legs[1];
        return (<g>
          <UnionParts parts={[{d: legShape(back.l[0], back.l[1], back.l[2]), fill: mix(look.coatSh, '#000000', 0.12)}, {d: BOOT_D, fill: boot, tf: bootTf(back.l[2], back.rot)}]} />
          <path d="M -50 -36 L 42 -36" transform={bootTf(back.l[2], back.rot)} stroke={look.trim} strokeWidth={14} strokeLinecap="round" />
          <UnionParts parts={[
            {d: legShape(front.l[0], front.l[1], front.l[2]), fill: look.coatSh},
            {d: BOOT_D, fill: boot, tf: bootTf(front.l[2], front.rot)},
            {d: armShape(L[0], L[1], L[2]), fill: look.coatSh, tf: bodyTf},
            {d: mittD(L[2]), fill: look.skinSh, tf: bodyTf},
            {d: tunic, fill: look.coat, tf: bodyTf},
          ]} />
          <path d="M -50 -36 L 42 -36" transform={bootTf(front.l[2], front.rot)} stroke={look.trim} strokeWidth={14} strokeLinecap="round" />
          {/* колено — лёгкая складка ткани */}
          {[back, front].map((g, i) => <path key={i} d={`M ${g.l[1][0] - 14} ${g.l[1][1] - 4} q 14 10 28 0`} fill="none" stroke={mix(look.coatSh, '#000000', 0.3)} strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}
        </g>);
      })()}
      <rect data-qa-foot="L" x={P.fL[0] - 3} y={P.fL[1] - 3} width={6} height={6} fill="none" /><rect data-qa-foot="R" x={P.fR[0] - 3} y={P.fR[1] - 3} width={6} height={6} fill="none" />
      <g transform={`translate(${P.hipX} 0) rotate(${P.lean} 0 ${hipY})`}>
        {/* туника: тень и детали поверх общего контура */}
        <path d={`M ${40 + P.sway} ${shY} C ${100} ${shY + 80} ${110} ${hipY} ${110} ${coatBottom} L ${132} ${coatBottom} C ${140} ${hipY - 40} ${150 + P.sway} ${shY + 80} ${120 + P.sway} ${shY - 6} Z`} fill={look.coatSh} />
        <path d={fringe} fill="none" stroke={look.trim} strokeWidth={16} strokeLinejoin="round" />
        <path d={fringe} fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-80 + i * 50 + P.sway * 0.5} ${shY + 70 + (i % 2) * 40} q 10 18 0 34`} fill="none" stroke={look.coatSh} strokeWidth={7} strokeLinecap="round" />)}
        <path d={`M ${-136} ${hipY - 20} C -40 ${hipY - 4} 40 ${hipY - 4} 136 ${hipY - 20}`} fill="none" stroke="#4a3020" strokeWidth={16} strokeLinecap="round" />
        {/* воротник-опушка */}
        <path d={`M ${-104 + P.sway} ${shY - 4} C ${-50 + hx} ${shY + 40} ${50 + hx} ${shY + 40} ${104 + P.sway} ${shY - 4} C ${70 + hx} ${shY - 40} ${-70 + hx} ${shY - 40} ${-104 + P.sway} ${shY - 4} Z`} fill={look.trim} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {look.beads && [-60, -30, 0, 30, 60].map((x, i) => <circle key={i} cx={x + hx} cy={shY + 34 + Math.abs(x) * -0.18} r={9} fill={i % 2 ? look.beads : '#f4ead8'} stroke={INK} strokeWidth={3} />)}
        {/* голова */}
        <g transform={`translate(${hx} 0) rotate(${P.tilt} 0 ${headCY + 80}) translate(0 ${headCY}) scale(${headS}) translate(0 ${-headCY})`}>
          {look.hairStyle === 'hood' && <path d={`M -126 ${headCY + 70} C -150 ${headCY - 60} -100 ${headCY - 150} 0 ${headCY - 154} C 100 ${headCY - 150} 150 ${headCY - 60} 126 ${headCY + 70} Z`} fill={look.coat} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
          {(look.hairStyle === 'long' || look.hairStyle === 'braids') && <path d={`M -100 ${headCY - 20} C -120 ${headCY + 80} -110 ${headCY + 150} -84 ${headCY + 170} L 84 ${headCY + 170} C 110 ${headCY + 150} 120 ${headCY + 80} 100 ${headCY - 20} Z`} fill={look.hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" opacity={look.hairStyle === 'braids' ? 0 : 1} />}
          {look.hairStyle === 'bun' && <circle cx={0} cy={headCY - 128} r={40} fill={look.hair} stroke={INK} strokeWidth={SW} />}
          <ellipse cx={-90} cy={headCY + 4} rx={16} ry={24} fill={look.skin} stroke={INK} strokeWidth={SW} />
          <ellipse cx={90} cy={headCY + 4} rx={16} ry={24} fill={look.skinSh} stroke={INK} strokeWidth={SW} />
          <path d={`M -86 ${headCY - 20} C -92 ${headCY - 100} -40 ${headCY - 118} 0 ${headCY - 118} C 44 ${headCY - 118} 92 ${headCY - 100} 86 ${headCY - 20} C ${fem ? 84 : 88} ${headCY + 60} ${fem ? 40 : 54} ${headCY + 104} 0 ${headCY + 106} C ${fem ? -40 : -54} ${headCY + 104} ${fem ? -84 : -88} ${headCY + 60} -86 ${headCY - 20} Z`} fill={look.skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M 40 ${headCY - 110} C 90 ${headCY - 80} 92 ${headCY + 40} 40 ${headCY + 100} C 76 ${headCY + 40} 80 ${headCY - 60} 40 ${headCY - 110} Z`} fill={look.skinSh} />
          {(fem || kid) && <><ellipse cx={-52} cy={headCY + 38} rx={18} ry={10} fill="#e07a6a" opacity={0.45} /><ellipse cx={52} cy={headCY + 38} rx={18} ry={10} fill="#e07a6a" opacity={0.4} /></>}
          {look.paint && <path d={`M -70 ${headCY + 14} l 24 -6 M -70 ${headCY + 28} l 24 -6 M 46 ${headCY + 8} l 24 6 M 46 ${headCY + 22} l 24 6`} stroke={look.paint} strokeWidth={7} strokeLinecap="round" />}
          {elder && <path d={`M -60 ${headCY - 70} q 30 -8 60 0 q 30 8 60 0 M -64 ${headCY + 52} q 10 8 20 0 M 44 ${headCY + 52} q 10 8 20 0`} fill="none" stroke={look.skinSh} strokeWidth={5} strokeLinecap="round" />}
          <Eye id={`${id}eL`} cx={-34} cy={headCY - 2} r={eyeR} lid={lid} px={px} py={act === 'look' ? -4 : 2} pr={7} lidFill={look.skin} sw={5} />
          <Eye id={`${id}eR`} cx={34} cy={headCY - 4} r={eyeR} lid={lid} px={px} py={act === 'look' ? -4 : 2} pr={7} lidFill={look.skin} sw={5} />
          {fem && <path d={`M -56 ${headCY - 14} l -12 -8 M -54 ${headCY - 22} l -8 -12 M 56 ${headCY - 16} l 12 -8 M 54 ${headCY - 24} l 8 -12`} stroke={INK} strokeWidth={4} strokeLinecap="round" />}
          {/* брови */}
          <path d={`M -60 ${browY + 6 + P.brow * 4} Q -36 ${browY - 8} -12 ${browY + 2 - P.brow * 6}`} fill="none" stroke={look.hairStyle === 'hood' ? '#3a2414' : look.hair === '#e8e4dc' || look.hair === '#dcd8d0' ? '#9a948a' : look.hair} strokeWidth={fem ? 9 : 14} strokeLinecap="round" />
          <path d={`M 12 ${browY + 2 - P.brow * 6} Q 36 ${browY - 10} 60 ${browY + 4 + P.brow * 4}`} fill="none" stroke={look.hairStyle === 'hood' ? '#3a2414' : look.hair === '#e8e4dc' || look.hair === '#dcd8d0' ? '#9a948a' : look.hair} strokeWidth={fem ? 9 : 14} strokeLinecap="round" />
          {/* нос */}
          {look.nose === 'long' ? <path d={`M -2 ${headCY - 4} C 14 ${headCY + 14} 30 ${headCY + 34} 22 ${headCY + 44} C 14 ${headCY + 52} -2 ${headCY + 46} -8 ${headCY + 40}`} fill={look.skin} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            : look.nose === 'button' ? <ellipse cx={6} cy={headCY + 30} rx={14} ry={11} fill={look.skinSh} stroke={INK} strokeWidth={5} />
              : <ellipse cx={8} cy={headCY + 28} rx={24} ry={19} fill={look.skin} stroke={INK} strokeWidth={6} />}
          {/* рот */}
          {mOpen > 4
            ? <ellipse cx={4} cy={mouthY + mOpen * 0.3} rx={happy ? 26 : 18} ry={mOpen * 0.55 + 4} fill="#4a0d14" stroke={INK} strokeWidth={5} />
            : happy ? <path d={`M -26 ${mouthY - 4} Q 4 ${mouthY + 24} 34 ${mouthY - 4} Q 4 ${mouthY + 8} -26 ${mouthY - 4} Z`} fill="#4a0d14" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              : mood === 'sad' ? <path d={`M -20 ${mouthY + 8} Q 4 ${mouthY - 6} 28 ${mouthY + 8}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                : <path d={`M -20 ${mouthY} Q 4 ${mouthY + 8} 28 ${mouthY - 2}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
          {fem && mOpen <= 4 && !happy && <path d={`M -16 ${mouthY + 2} Q 4 ${mouthY + 10} 24 ${mouthY}`} fill="none" stroke="#b8452f" strokeWidth={4} strokeLinecap="round" opacity={0.6} />}
          {beardD && <path d={beardD} fill={look.hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
          {beardD && mOpen > 4 && <ellipse cx={4} cy={mouthY + mOpen * 0.3} rx={16} ry={mOpen * 0.5 + 3} fill="#4a0d14" stroke={INK} strokeWidth={4} />}
          {look.beard === 'stubble' && <g fill={INK} opacity={0.4}>{[-40, -20, 0, 20, 40].map((x) => <circle key={x} cx={x} cy={headCY + 84 - Math.abs(x) * 0.4} r={3} />)}</g>}
          {/* волосы поверх */}
          {hairD && <path d={hairD} fill={look.hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
          {look.hairStyle === 'band' && <path d={`M -94 ${headCY - 54} C -40 ${headCY - 74} 40 ${headCY - 74} 94 ${headCY - 54}`} fill="none" stroke="#b8452f" strokeWidth={16} strokeLinecap="round" />}
          {look.hairStyle === 'tail' && <path d={`M -80 ${headCY - 60} C -150 ${headCY - 40} -160 ${headCY + 40} -130 ${headCY + 90} C -120 ${headCY + 40} -110 ${headCY - 10} -80 ${headCY - 30} Z`} fill={look.hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
          {look.hairStyle === 'braids' && [-1, 1].map((sd) => <g key={sd}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={sd * (92 + i * 2)} cy={headCY + 20 + i * 36} rx={18} ry={22} fill={look.hair} stroke={INK} strokeWidth={5} />)}<circle cx={sd * 98} cy={headCY + 156} r={9} fill={look.beads ?? '#d9472b'} stroke={INK} strokeWidth={3} /></g>)}
          {look.hairStyle === 'hood' && <path d={`M -112 ${headCY + 40} C -124 ${headCY - 60} -80 ${headCY - 132} 0 ${headCY - 134} C 80 ${headCY - 132} 124 ${headCY - 60} 112 ${headCY + 40}`} fill="none" stroke={look.trim} strokeWidth={26} strokeLinecap="round" />}
        </g>
        {/* ближняя рука */}
        <UnionParts parts={[{d: armShape(R[0], R[1], R[2]), fill: look.coat}, {d: `M ${R[2][0] - 27} ${R[2][1]} a 27 27 0 1 0 54 0 a 27 27 0 1 0 -54 0 Z`, fill: look.skin}]} />
        <path d={cuffD(R)} stroke={look.trim} strokeWidth={12} strokeLinecap="round" />
        <ellipse cx={R[2][0] - 16} cy={R[2][1] - 14} rx={9} ry={14} fill={look.skin} stroke={INK} strokeWidth={5} transform={`rotate(-30 ${R[2][0] - 16} ${R[2][1] - 14})`} />
        {hold && <g transform={`translate(${R[2][0]} ${R[2][1]})`} data-qa-held={holdName ?? 'item'}>{hold}</g>}
        {P.flute > 0.5 && (() => {
          // флейта от губ к рукам (держит наискосок, как блок-флейту)
          const mx = hx + 6, my = headCY + 58, ex = (L[2][0] + R[2][0]) / 2 + 30, ey = (L[2][1] + R[2][1]) / 2 + 30;
          return <g strokeLinecap="round"><path d={`M ${mx} ${my} L ${ex} ${ey}`} stroke={INK} strokeWidth={34} /><path d={`M ${mx} ${my} L ${ex} ${ey}`} stroke="#efe2c2" strokeWidth={22} />
            {[0.35, 0.5, 0.65].map((k) => <circle key={k} cx={mx + (ex - mx) * k} cy={my + (ey - my) * k} r={4} fill="#2a1408" />)}</g>;
        })()}
      </g>
    </g>
  );
};

export {cl};
