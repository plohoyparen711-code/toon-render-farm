// Ракурсы зверей на quad-риге (12-04): лев, популятор, бизон, волк, верблюд, лошадь.
// 3/4 — боковой риг, сжатый по длине (FS), голова отдельно и не сжата (3/4 спереди) или прикрыта «затылком» (3/4 со спины).
// Анфас и со спины — параметрический рисунок: туловище, лапы-столбы, голова из набора черт (уши, грива, рога, сабли…).
// Единицы — как у рига вида (земля y = 0), так что масштаб в cast.tsx тот же.
import React from 'react';
import {Quad, QuadPose, quadStand, Species} from './quad';
import {U, Line, smooth, mirror, Pt, OUT, View} from './views';
import {LION} from './lion';
import {CAVE_LION} from './cavelion';
import {POPULATOR} from './populator';
import {BISON} from './bison';
import {DIRE_WOLF} from './wolf';
import {CAMEL} from './camel';
import {HORSE} from './horse';
import {BEAR} from './bear';

const FS = 0.66;
// step: фаза шага (рад) для видов спереди/сзади — лапы поочерёдно приподнимаются, тело чуть покачивается; undefined = стоит
export type QuadViewPose = {blink?: boolean; head?: number; legs?: QuadPose['legs']; dy?: number; tail?: number; step?: number};
const lift = (p: QuadViewPose, s: number, far: boolean) => p.step === undefined ? 0 : Math.max(0, Math.sin(p.step + (s > 0 ? 0 : Math.PI) + (far ? Math.PI / 2 : 0))) * 34;

type Foot = 'paw' | 'hoof' | 'cloven' | 'pad';
type Face = {
  y: number; sw: number; sh: number; taper: number;          // центр черепа, полуширина, полувысота, сужение к подбородку (0..1)
  mw: number; mh: number; my: number; muzzle: string;        // морда: полуширина, полувысота, сдвиг вниз от центра
  nose: 'cat' | 'dog' | 'horse' | 'bison'; noseC: string;
  eyeDx: number; eyeDy: number; eye: string; eyeS?: number;
  ear: 'round' | 'point' | 'long' | 'small' | 'side'; earDx: number; earDy: number; earS: number; earIn: string;
  ruff?: string; ruffS?: string; cheek?: string; sabers?: boolean; horns?: string; cap?: string; beard?: string; forelock?: string;
  stripes?: string;
};
type Cfg = {
  sp: Species; pivot: Pt; cover: [number, number, number, number]; coverFill?: string;
  base: string; shade: string; light: string; far: string; dark?: string;
  back: number; rump: number; belly: number; chest: number; hip: number;
  legFx: number; legFw: [number, number]; legHx: number; legHw: [number, number]; hock: number;
  foot: Foot; footW: number; hoofC?: string;
  neck?: {w: number; top: number; c?: string}; hump?: {y: number; w: number; h: number};
  shoulderC?: string; shag?: boolean; chestPatch?: string;
  tail: 'tuft' | 'short' | 'bushy' | 'horse' | 'thin'; tailC?: string; tailLen: number;
  mane?: string; spots?: string;
  face: Face;
};

const CFG: Record<string, Cfg> = {
  lion: {
    sp: LION, pivot: [250, -470], cover: [300, -500, 80, 86], coverFill: '#a8743c',
    base: '#dba653', shade: '#c4903f', light: '#f3dcae', far: '#b07e3a',
    back: -520, rump: -500, belly: -236, chest: 168, hip: 176, legFx: 104, legFw: [118, 74], legHx: 104, legHw: [70, 56], hock: -190,
    foot: 'paw', footW: 128, tail: 'tuft', tailC: '#4e3122', tailLen: 380, chestPatch: '#f3dcae',
    face: {y: -500, sw: 98, sh: 88, taper: 0.62, mw: 54, mh: 40, my: 46, muzzle: '#f3dcae', nose: 'cat', noseC: '#3a2620', eyeDx: 42, eyeDy: -18, eye: '#c98a2a',
      ear: 'round', earDx: 76, earDy: 76, earS: 1, earIn: '#8a5a32', ruff: '#a8743c', ruffS: '#86592c'},
  },
  // пещерный лев (12-06): без гривы — вместо воротника светлые щёки; затылок в цвет шерсти
  cavelion: {
    sp: CAVE_LION, pivot: [250, -470], cover: [300, -500, 80, 86], coverFill: '#d6bb8c',
    base: '#d6bb8c', shade: '#bea072', light: '#f1e5c9', far: '#ab8f64',
    back: -520, rump: -500, belly: -236, chest: 158, hip: 170, legFx: 100, legFw: [112, 72], legHx: 100, legHw: [68, 54], hock: -190,
    foot: 'paw', footW: 122, tail: 'tuft', tailC: '#4e3122', tailLen: 380, chestPatch: '#f1e5c9',
    face: {y: -500, sw: 90, sh: 84, taper: 0.6, mw: 52, mh: 40, my: 46, muzzle: '#f1e5c9', nose: 'cat', noseC: '#4a2e24', eyeDx: 40, eyeDy: -18, eye: '#c98a2a',
      ear: 'round', earDx: 72, earDy: 74, earS: 1, earIn: '#8a6440', cheek: '#e8d6b0'},
  },  populator: {
    sp: POPULATOR, pivot: [340, -500], cover: [440, -524, 100, 92],
    base: '#a5642f', shade: '#8c5025', light: '#efc58e', far: '#7a4520',
    back: -620, rump: -560, belly: -270, chest: 214, hip: 196, legFx: 130, legFw: [140, 88], legHx: 116, legHw: [80, 64], hock: -200,
    foot: 'paw', footW: 150, tail: 'short', tailLen: 150, chestPatch: '#efc58e', spots: '#7d4720',
    face: {y: -522, sw: 116, sh: 92, taper: 0.6, mw: 62, mh: 42, my: 48, muzzle: '#efc58e', nose: 'cat', noseC: '#3c2218', eyeDx: 50, eyeDy: -20, eye: '#e0a33a', eyeS: 1.1,
      ear: 'round', earDx: 86, earDy: 84, earS: 1.05, earIn: '#6e3c1c', cheek: '#efc58e', sabers: true, stripes: '#7d4720'},
  },
  bison: {
    sp: BISON, pivot: [200, -440], cover: [290, -444, 86, 112], coverFill: '#7c5335',
    base: '#5c4031', shade: '#4b3427', light: '#73513a', far: '#3f2c22', dark: '#2f2420',
    back: -660, rump: -560, belly: -240, chest: 238, hip: 186, legFx: 126, legFw: [110, 58], legHx: 112, legHw: [62, 50], hock: -220,
    foot: 'cloven', footW: 86, hoofC: '#2a211c', shoulderC: '#7c5335', shag: true, tail: 'thin', tailC: '#2f2420', tailLen: 300,
    face: {y: -420, sw: 116, sh: 132, taper: 0.7, mw: 66, mh: 44, my: 96, muzzle: '#2f2420', nose: 'bison', noseC: '#120d0b', eyeDx: 70, eyeDy: 10, eye: '#1b110b',
      ear: 'side', earDx: 128, earDy: 10, earS: 1, earIn: '#4a3022', horns: '#3a3430', cap: '#7c5335', beard: '#4a3022'},
  },
  wolf: {
    sp: DIRE_WOLF, pivot: [330, -520], cover: [418, -522, 84, 90],
    base: '#8d806f', shade: '#776b5d', light: '#d8ccb6', far: '#6a6056', dark: '#5d544b',
    back: -560, rump: -540, belly: -300, chest: 132, hip: 136, legFx: 80, legFw: [84, 52], legHx: 80, legHw: [52, 44], hock: -200,
    foot: 'paw', footW: 98, tail: 'bushy', tailC: '#8d806f', tailLen: 400, chestPatch: '#d8ccb6', mane: '#5d544b',
    face: {y: -512, sw: 84, sh: 80, taper: 0.5, mw: 36, mh: 46, my: 52, muzzle: '#d8ccb6', nose: 'dog', noseC: '#1d1714', eyeDx: 36, eyeDy: -16, eye: '#d9a23a',
      ear: 'point', earDx: 58, earDy: 92, earS: 1.25, earIn: '#4a3f37', cheek: '#d8ccb6'},
  },
  camel: {
    sp: CAMEL, pivot: [270, -560], cover: [322, -590, 62, 54],
    base: '#d9a15f', shade: '#c08a4e', light: '#ecc488', far: '#ad7c46',
    back: -500, rump: -470, belly: -350, chest: 112, hip: 108, legFx: 64, legFw: [62, 40], legHx: 64, legHw: [44, 36], hock: -190,
    foot: 'pad', footW: 92, neck: {w: 60, top: -540}, hump: {y: -540, w: 110, h: 90}, tail: 'thin', tailC: '#a87440', tailLen: 220,
    face: {y: -592, sw: 56, sh: 52, taper: 0.7, mw: 44, mh: 30, my: 40, muzzle: '#ecc488', nose: 'horse', noseC: '#5a3f2c', eyeDx: 34, eyeDy: -12, eye: '#3a2618', eyeS: 0.85,
      ear: 'small', earDx: 50, earDy: 50, earS: 0.8, earIn: '#a87440'},
  },
  horse: {
    sp: HORSE, pivot: [280, -520], cover: [330, -520, 72, 92],
    base: '#c49a6c', shade: '#ab8259', light: '#dfc39c', far: '#8d6a4c',
    back: -540, rump: -500, belly: -290, chest: 128, hip: 132, legFx: 70, legFw: [70, 40], legHx: 70, legHw: [46, 38], hock: -230,
    foot: 'hoof', footW: 64, hoofC: '#2a211c', neck: {w: 76, top: -560}, tail: 'horse', tailC: '#5e4636', tailLen: 380, mane: '#5e4636',
    face: {y: -540, sw: 58, sh: 150, taper: 0.62, mw: 40, mh: 34, my: 128, muzzle: '#dfc39c', nose: 'horse', noseC: '#5a4438', eyeDx: 52, eyeDy: -40, eye: '#3a2618', eyeS: 0.9,
      ear: 'long', earDx: 34, earDy: 158, earS: 1, earIn: '#ab8259', forelock: '#5e4636'},
  },
  bear: {
    sp: BEAR, pivot: [276, -500], cover: [340, -506, 98, 96],
    base: '#6b503c', shade: '#533c2c', light: '#ba9469', far: '#4d382a',
    back: -630, rump: -570, belly: -260, chest: 236, hip: 218, legFx: 136, legFw: [142, 96], legHx: 122, legHw: [94, 74], hock: -200,
    foot: 'paw', footW: 148, tail: 'short', tailC: '#533c2c', tailLen: 110, chestPatch: '#ba9469',
    face: {y: -506, sw: 116, sh: 102, taper: 0.66, mw: 58, mh: 46, my: 50, muzzle: '#ba9469', nose: 'dog', noseC: '#36231c', eyeDx: 50, eyeDy: -18, eye: '#20130e', eyeS: 0.85,
      ear: 'round', earDx: 92, earDy: 88, earS: 0.95, earIn: '#4e3729'},
  },
};
export const QUAD_VIEW_IDS = Object.keys(CFG);

/* ---------- детали ---------- */
const Col: React.FC<{id: string; x: number; top: number; bot: number; w0: number; w1: number; fill: string; shade?: string; s?: 1 | -1}> = ({id, x, top, bot, w0, w1, fill, shade, s = 1}) => {
  const L = bot - top;
  const pts: Pt[] = [[x - w0 / 2, top], [x - w0 * 0.48, top + L * 0.35], [x - w1 * 0.42, top + L * 0.75], [x - w1 * 0.55, bot], [x + w1 * 0.55, bot], [x + w1 * 0.42, top + L * 0.75], [x + w0 * 0.44, top + L * 0.4], [x + w0 / 2, top]];
  return (
    <U id={id} d={smooth(pts)} fill={fill}>
      {shade && <path d={`M${x + s * w0 * 0.12} ${top - 10} C${x + s * w0 * 0.1} ${top + L * 0.4} ${x + s * w1 * 0.1} ${top + L * 0.8} ${x + s * w1 * 0.2} ${bot + 10} L${x + s * w0} ${bot + 10} L${x + s * w0} ${top - 10} Z`} fill={shade} opacity={0.5} />}
    </U>
  );
};
const FootF: React.FC<{id: string; x: number; w: number; t: Foot; fill: string; hoof?: string; back?: boolean}> = ({id, x, w, t, fill, hoof = '#2a211c', back}) => {
  if (t === 'paw' || t === 'pad') {
    const h = w * (t === 'pad' ? 0.3 : 0.42);
    const d = `M${x - w / 2} 0 C${x - w / 2} ${-h * 1.1} ${x + w / 2} ${-h * 1.1} ${x + w / 2} 0 Z`;
    return (
      <U id={id} d={d} fill={fill}>
        {!back && t === 'paw' && <Line d={`M${x - w * 0.18} -2 l0 ${-h * 0.5} M${x + w * 0.02} -2 l0 ${-h * 0.6} M${x + w * 0.2} -2 l0 ${-h * 0.5}`} w={3} />}
        {!back && t === 'pad' && <Line d={`M${x} -2 l0 ${-h * 0.7}`} w={3} />}
        {back && <ellipse cx={x} cy={-h * 0.3} rx={w * 0.22} ry={h * 0.22} fill="#3a2620" opacity={0.5} />}
      </U>
    );
  }
  const h = w * 0.62;
  const d = smooth([[x - w * 0.42, -h], [x + w * 0.42, -h], [x + w * 0.56, -4], [x + w * 0.5, 0], [x - w * 0.5, 0], [x - w * 0.56, -4]]);
  return (
    <U id={id} d={d} fill={hoof}>
      {t === 'cloven' && <Line d={`M${x} ${-h * 0.7} L${x} 0`} w={4} c="#57483f" />}
      {back ? <path d={`M${x - w * 0.36} 2 Q${x} ${-h * 0.6} ${x + w * 0.36} 2 Z`} fill="#57483f" /> : <Line d={`M${x - w * 0.24} ${-h * 0.8} L${x - w * 0.3} -6`} w={3} c="#57483f" />}
    </U>
  );
};
// бугристый контур (грива, борода, лохматые плечи): радиус чередуется
const shagPts = (cx: number, cy: number, rx: number, ry: number, n: number, amp: number, a0 = 0, a1 = Math.PI * 2): Pt[] =>
  Array.from({length: n}, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n, k = i % 2 ? 1 + amp : 1;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k] as Pt;
  });
const Eye: React.FC<{x: number; y: number; c: string; s?: number; blink?: boolean; m?: 1 | -1}> = ({x, y, c, s = 1, blink, m = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * m} ${s})`}>
    {blink ? <Line d="M-15 0 Q0 7 15 0" w={4.5} /> : (
      <g>
        <path d="M-16 0 Q0 -13 16 0 Q0 10 -16 0 Z" fill={c} stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={5} fill="#1c0f08" /><circle cx={2} cy={-3} r={1.8} fill="#fff6e0" />
      </g>
    )}
    <Line d="M-20 -10 Q0 -22 20 -9" w={3.5} />
  </g>
);
const Ear: React.FC<{id: string; f: Face; s: 1 | -1; fill: string; back?: boolean}> = ({id, f, s, fill, back}) => {
  const x = s * f.earDx, y = f.y - f.earDy, k = f.earS;
  let pts: Pt[], inner: Pt[] | null = null;
  if (f.ear === 'round') { pts = [[x - s * 26 * k, y + 16 * k], [x - s * 10 * k, y - 26 * k], [x + s * 24 * k, y - 30 * k], [x + s * 34 * k, y + 8 * k]]; inner = [[x - s * 12 * k, y + 8 * k], [x, y - 16 * k], [x + s * 18 * k, y - 18 * k], [x + s * 22 * k, y + 6 * k]]; }
  else if (f.ear === 'point') { pts = [[x - s * 30 * k, y + 20 * k], [x - s * 8 * k, y - 40 * k], [x + s * 6 * k, y - 62 * k], [x + s * 26 * k, y - 20 * k], [x + s * 30 * k, y + 16 * k]]; inner = [[x - s * 14 * k, y + 12 * k], [x, y - 30 * k], [x + s * 6 * k, y - 46 * k], [x + s * 18 * k, y + 8 * k]]; }
  else if (f.ear === 'long') { pts = [[x - s * 18 * k, y + 20 * k], [x - s * 12 * k, y - 30 * k], [x + s * 4 * k, y - 60 * k], [x + s * 18 * k, y - 26 * k], [x + s * 18 * k, y + 20 * k]]; inner = [[x - s * 8 * k, y + 10 * k], [x - s * 4 * k, y - 30 * k], [x + s * 4 * k, y - 46 * k], [x + s * 10 * k, y + 6 * k]]; }
  else if (f.ear === 'small') { pts = [[x - s * 14 * k, y + 14 * k], [x - s * 6 * k, y - 18 * k], [x + s * 12 * k, y - 20 * k], [x + s * 18 * k, y + 10 * k]]; }
  else { pts = [[x - s * 30, y - 10], [x + s * 10, y - 22], [x + s * 40, y - 6], [x + s * 10, y + 14]]; inner = [[x - s * 14, y - 4], [x + s * 10, y - 12], [x + s * 30, y - 4], [x + s * 6, y + 6]]; }
  return (
    <U id={id} d={smooth(pts)} fill={fill}>
      {inner && !back && <path d={smooth(inner)} fill={f.earIn} />}
      {back && f.ear === 'round' && <ellipse cx={x + s * 8 * k} cy={y - 4 * k} rx={7 * k} ry={9 * k} fill="#f6e6c4" />}
    </U>
  );
};
const facePts = (f: Face): Pt[] => {
  const {y, sw, sh, taper: t} = f;
  return [[-sw * 0.78, y - sh * 0.72], [0, y - sh], [sw * 0.78, y - sh * 0.72], [sw, y - sh * 0.1], [sw * (0.55 + t * 0.4), y + sh * 0.55], [sw * t * 0.6, y + sh * 0.92], [0, y + sh], [-sw * t * 0.6, y + sh * 0.92], [-sw * (0.55 + t * 0.4), y + sh * 0.55], [-sw, y - sh * 0.1]];
};

/* ---------- голова анфас / затылок ---------- */
const HeadFront: React.FC<{c: Cfg; id: string; blink?: boolean}> = ({c, id, blink}) => {
  const f = c.face, {y, sw, sh} = f;
  return (
    <g>
      {f.ruff && <U id={`${id}rf`} d={smooth(shagPts(0, y + 10, sw * 1.55, sh * 1.5, 22, 0.14))} fill={f.ruff}>
        {Array.from({length: 8}, (_, i) => { const a = Math.PI * (0.1 + i * 0.25); return <Line key={i} d={`M${Math.cos(a) * sw * 1.1} ${y + 10 + Math.sin(a) * sh * 1.05} L${Math.cos(a) * sw * 1.4} ${y + 10 + Math.sin(a) * sh * 1.35}`} w={5} c={f.ruffS} o={0.8} />; })}
      </U>}
      {f.beard && <U id={`${id}bd`} d={smooth(shagPts(0, y + sh * 1.05, sw * 0.8, sh * 0.6, 16, 0.12))} fill={f.beard} />}
      {f.horns && [-1, 1].map((s) => <path key={s} d={`M${s * sw * 0.7} ${y - sh * 0.62} C${s * sw * 1.4} ${y - sh * 0.7} ${s * sw * 1.6} ${y - sh * 0.95} ${s * sw * 1.45} ${y - sh * 1.25} C${s * sw * 1.38} ${y - sh * 1.0} ${s * sw * 1.2} ${y - sh * 0.86} ${s * sw * 0.7} ${y - sh * 0.4} Z`} fill={f.horns} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />)}
      {[-1, 1].map((s) => <Ear key={s} id={`${id}e${s}`} f={f} s={s as 1 | -1} fill={c.base} />)}
      {f.cheek && <U id={`${id}ck`} d={smooth([[-sw * 1.2, y - sh * 0.1], [-sw * 1.32, y + sh * 0.45], [-sw * 0.8, y + sh * 0.95], [0, y + sh * 1.05], [sw * 0.8, y + sh * 0.95], [sw * 1.32, y + sh * 0.45], [sw * 1.2, y - sh * 0.1]])} fill={f.cheek}>
        <Line d={`M${-sw * 1.2} ${y + sh * 0.3} l-18 8 M${sw * 1.2} ${y + sh * 0.3} l18 8`} w={3} o={0.5} />
      </U>}
      <U id={`${id}fc`} d={smooth(facePts(f))} fill={c.base}>
        <path d={`M${-sw} ${y - sh * 0.5} C${-sw * 0.5} ${y - sh * 0.9} ${sw * 0.5} ${y - sh * 0.9} ${sw} ${y - sh * 0.5} L${sw} ${y - sh * 1.2} L${-sw} ${y - sh * 1.2} Z`} fill={c.shade} opacity={0.45} />
        <path d={smooth([[-f.mw, y + f.my - f.mh * 0.6], [0, y + f.my - f.mh * 1.1], [f.mw, y + f.my - f.mh * 0.6], [f.mw * 0.9, y + f.my + f.mh * 0.6], [0, y + f.my + f.mh], [-f.mw * 0.9, y + f.my + f.mh * 0.6]])} fill={f.muzzle} />
        {f.stripes && <path d={`M-12 ${y - sh * 0.98} q-4 30 0 50 M12 ${y - sh * 0.98} q4 30 0 50`} stroke={f.stripes} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />}
        {c.dark && f.nose === 'dog' && <path d={`M-16 ${y - sh} L-10 ${y + f.my - f.mh} L10 ${y + f.my - f.mh} L16 ${y - sh} Z`} fill={c.dark} opacity={0.7} />}
      </U>
      {f.cap && <U id={`${id}cp`} d={smooth(shagPts(0, y - sh * 0.62, sw * 1.05, sh * 0.48, 18, 0.12))} fill={f.cap} />}
      {f.forelock && <U id={`${id}fl`} d={smooth([[-26, y - sh * 1.02], [0, y - sh * 1.1], [26, y - sh * 1.02], [18, y - sh * 0.72], [0, y - sh * 0.62], [-14, y - sh * 0.76]])} fill={f.forelock} />}
      {/* нос */}
      {f.nose === 'cat' && <g>
        <path d={smooth([[-f.mw * 0.5, y + f.my - f.mh * 0.9], [0, y + f.my - f.mh * 0.98], [f.mw * 0.5, y + f.my - f.mh * 0.9], [f.mw * 0.3, y + f.my - f.mh * 0.45], [0, y + f.my - f.mh * 0.3], [-f.mw * 0.3, y + f.my - f.mh * 0.45]])} fill={f.noseC} stroke={OUT} strokeWidth={3} />
        <Line d={`M0 ${y + f.my - f.mh * 0.3} L0 ${y + f.my + f.mh * 0.15} M0 ${y + f.my + f.mh * 0.15} C${-f.mw * 0.25} ${y + f.my + f.mh * 0.5} ${-f.mw * 0.55} ${y + f.my + f.mh * 0.5} ${-f.mw * 0.8} ${y + f.my + f.mh * 0.3} M0 ${y + f.my + f.mh * 0.15} C${f.mw * 0.25} ${y + f.my + f.mh * 0.5} ${f.mw * 0.55} ${y + f.my + f.mh * 0.5} ${f.mw * 0.8} ${y + f.my + f.mh * 0.3}`} w={3.5} />
      </g>}
      {f.nose === 'dog' && <g>
        <ellipse cx={0} cy={y + f.my - f.mh * 0.4} rx={f.mw * 0.55} ry={f.mh * 0.34} fill={f.noseC} stroke={OUT} strokeWidth={3} />
        <Line d={`M0 ${y + f.my - f.mh * 0.06} L0 ${y + f.my + f.mh * 0.4} M${-f.mw * 0.7} ${y + f.my + f.mh * 0.5} Q0 ${y + f.my + f.mh * 0.8} ${f.mw * 0.7} ${y + f.my + f.mh * 0.5}`} w={3.5} />
      </g>}
      {f.nose === 'horse' && <g>
        {[-1, 1].map((s) => <path key={s} d={`M${s * f.mw * 0.55} ${y + f.my - f.mh * 0.3} q${s * 8} 8 ${s * 2} 20`} stroke={f.noseC} strokeWidth={6} fill="none" strokeLinecap="round" />)}
        <Line d={`M${-f.mw * 0.5} ${y + f.my + f.mh * 0.6} Q0 ${y + f.my + f.mh * 0.8} ${f.mw * 0.5} ${y + f.my + f.mh * 0.6}`} w={3} />
      </g>}
      {f.nose === 'bison' && [-1, 1].map((s) => <ellipse key={s} cx={s * f.mw * 0.45} cy={y + f.my - f.mh * 0.1} rx={9} ry={13} fill={f.noseC} />)}
      <Eye x={-f.eyeDx} y={y + f.eyeDy} c={f.eye} s={f.eyeS} blink={blink} />
      <Eye x={f.eyeDx} y={y + f.eyeDy} c={f.eye} s={f.eyeS} blink={blink} m={-1} />
      {f.sabers && [-1, 1].map((s) => <path key={s} d={`M${s * 34 - 13} ${y + f.my + f.mh * 0.4} C${s * 34 - 15} ${y + f.my + 80} ${s * 34 - s * 2} ${y + f.my + 140} ${s * 34 - s * 6} ${y + f.my + 170} C${s * 34 + s * 4} ${y + f.my + 120} ${s * 34 + 13} ${y + f.my + 80} ${s * 34 + 13} ${y + f.my + f.mh * 0.4} Z`} fill="#f2e6cc" stroke={OUT} strokeWidth={3.6} strokeLinejoin="round" />)}
    </g>
  );
};
const HeadBack: React.FC<{c: Cfg; id: string}> = ({c, id}) => {
  const f = c.face, {y, sw, sh} = f;
  return (
    <g>
      {f.ruff && <U id={`${id}rf`} d={smooth(shagPts(0, y + 10, sw * 1.5, sh * 1.45, 22, 0.14))} fill={f.ruff} />}
      {f.beard && <U id={`${id}bd`} d={smooth(shagPts(0, y + sh * 1.0, sw * 0.7, sh * 0.5, 16, 0.12))} fill={f.beard} />}
      {f.horns && [-1, 1].map((s) => <path key={s} d={`M${s * sw * 0.7} ${y - sh * 0.62} C${s * sw * 1.4} ${y - sh * 0.7} ${s * sw * 1.6} ${y - sh * 0.95} ${s * sw * 1.45} ${y - sh * 1.25} C${s * sw * 1.38} ${y - sh * 1.0} ${s * sw * 1.2} ${y - sh * 0.86} ${s * sw * 0.7} ${y - sh * 0.4} Z`} fill={f.horns} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />)}
      {[-1, 1].map((s) => <Ear key={s} id={`${id}e${s}`} f={f} s={s as 1 | -1} fill={c.base} back />)}
      {f.cheek && [-1, 1].map((s) => <U key={s} id={`${id}ck${s}`} d={smooth([[s * sw * 0.9, y], [s * sw * 1.3, y + sh * 0.4], [s * sw * 1.1, y + sh * 0.8], [s * sw * 0.8, y + sh * 0.6]])} fill={f.cheek} />)}
      <U id={`${id}hb`} d={smooth(facePts({...f, taper: Math.max(f.taper, 0.75)}))} fill={f.cap ?? c.base}>
        <path d={`M${-sw} ${y - sh * 0.5} C${-sw * 0.5} ${y - sh * 0.9} ${sw * 0.5} ${y - sh * 0.9} ${sw} ${y - sh * 0.5} L${sw} ${y - sh * 1.2} L${-sw} ${y - sh * 1.2} Z`} fill={c.shade} opacity={0.35} />
        {f.stripes && <path d={`M-12 ${y - sh} q-4 40 0 70 M12 ${y - sh} q4 40 0 70`} stroke={f.stripes} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />}
        <path d={`M${-sw} ${y + sh * 0.4} C${-sw * 0.4} ${y + sh * 0.7} ${sw * 0.4} ${y + sh * 0.7} ${sw} ${y + sh * 0.4} L${sw} ${y + sh * 1.2} L${-sw} ${y + sh * 1.2} Z`} fill={c.shade} opacity={0.5} />
      </U>
      {f.forelock && <U id={`${id}fl`} d={smooth([[-20, y - sh * 0.9], [0, y - sh * 1.08], [20, y - sh * 0.9], [16, y - sh * 0.4], [0, y - sh * 0.2], [-16, y - sh * 0.4]])} fill={f.forelock} />}
    </g>
  );
};

/* ---------- туловище ---------- */
const shoulders = (c: Cfg): Pt[] => {
  const {back, belly, chest: w} = c, m = (back + belly) / 2;
  return [[-w * 0.92, belly], [-w, m], [-w * 0.78, back + (belly - back) * 0.14], [0, back], [w * 0.78, back + (belly - back) * 0.14], [w, m], [w * 0.92, belly], [0, belly + 26]];
};
const Body: React.FC<{c: Cfg; id: string; front: boolean}> = ({c, id, front}) => {
  const pts = shoulders(c);
  const d = c.shag ? smooth([...shagPts(0, (c.back + c.belly) / 2 - 10, c.chest * 1.04, (c.belly - c.back) * 0.54, 26, 0.06, Math.PI * 0.95, Math.PI * 2.05), [c.chest * 0.9, c.belly], [0, c.belly + 26], [-c.chest * 0.9, c.belly]]) : smooth(pts);
  return (
    <U id={id} d={d} fill={c.shoulderC ?? c.base}>
      <path d={`M${-c.chest * 1.1} ${c.belly - (c.belly - c.back) * 0.28} C${-c.chest * 0.5} ${c.belly - (c.belly - c.back) * 0.12} ${c.chest * 0.5} ${c.belly - (c.belly - c.back) * 0.12} ${c.chest * 1.1} ${c.belly - (c.belly - c.back) * 0.28} L${c.chest * 1.1} ${c.belly + 40} L${-c.chest * 1.1} ${c.belly + 40} Z`} fill={c.shade} />
      {front && c.chestPatch && <path d={smooth([[-c.chest * 0.36, c.back + (c.belly - c.back) * 0.3], [0, c.back + (c.belly - c.back) * 0.22], [c.chest * 0.36, c.back + (c.belly - c.back) * 0.3], [c.chest * 0.26, c.back + (c.belly - c.back) * 0.62], [0, c.back + (c.belly - c.back) * 0.7], [-c.chest * 0.26, c.back + (c.belly - c.back) * 0.62]])} fill={c.chestPatch} />}
      {!front && <path d={`M-10 ${c.back} C-8 ${c.back + 60} -6 ${c.back + 120} -4 ${c.back + 160} L4 ${c.back + 160} C6 ${c.back + 120} 8 ${c.back + 60} 10 ${c.back} Z`} fill={c.mane ?? c.shade} />}
      {c.shag && Array.from({length: 7}, (_, i) => <Line key={i} d={`M${-c.chest * 0.8 + i * c.chest * 0.27} ${c.back + 60 + (i % 2) * 30} q8 30 2 60`} w={5} c="#a0703f" o={0.7} />)}
      {c.spots && [[-0.6, 0.25], [0.55, 0.22], [-0.7, 0.55], [0.7, 0.5], [-0.3, 0.12], [0.3, 0.1]].map(([kx, ky], i) => <ellipse key={i} cx={kx * c.chest} cy={c.back + ky * (c.belly - c.back)} rx={12} ry={8} fill={c.spots} opacity={0.5} />)}
    </U>
  );
};
const Rump: React.FC<{c: Cfg; id: string}> = ({c, id}) => {
  const {rump: top, hip: w, hock, belly} = c, inner = c.legHx - c.legHw[0] * 0.5;
  const R: Pt[] = [[w * 0.74, top + 22], [w, top + (belly - top) * 0.3], [w * 1.04, top + (hock - top) * 0.55], [w * 0.92, hock + (top - hock) * 0.18], [c.legHx + c.legHw[0] * 0.3, hock + 6], [inner, hock], [inner * 0.8, belly - (belly - hock) * 0.1 + 0], [inner * 0.5, belly - 20]];
  const pts: Pt[] = [[0, top], ...R, [0, belly - 34], ...mirror(R)];
  return (
    <U id={id} d={smooth(pts)} fill={c.base}>
      {[-1, 1].map((s) => <path key={s} d={`M${s * w * 1.06} ${top + (belly - top) * 0.3} C${s * w * 0.96} ${top + (hock - top) * 0.6} ${s * w * 0.86} ${hock + 30} ${s * (c.legHx + c.legHw[0] * 0.2)} ${hock} L${s * w * 1.3} ${hock} L${s * w * 1.3} ${top} Z`} fill={c.shade} opacity={0.7} />)}
      <path d={`M-10 ${top} C-8 ${top + 50} -6 ${top + 90} -4 ${top + 120} L4 ${top + 120} C6 ${top + 90} 8 ${top + 50} 10 ${top} Z`} fill={c.mane ?? c.shade} />
      {[-1, 1].map((s) => <Line key={'l' + s} d={`M${s * w * 0.7} ${top + 60} C${s * w * 0.82} ${top + 120} ${s * w * 0.86} ${hock - 80} ${s * w * 0.8} ${hock - 20}`} w={3} o={0.4} />)}
      {c.spots && [[-0.6, 0.3], [0.6, 0.3], [-0.3, 0.12], [0.3, 0.12], [-0.7, 0.6], [0.7, 0.6]].map(([kx, ky], i) => <ellipse key={i} cx={kx * w} cy={top + ky * (hock - top)} rx={12} ry={8} fill={c.spots} opacity={0.5} />)}
    </U>
  );
};
const TailBack: React.FC<{c: Cfg; id: string; a: number}> = ({c, id, a}) => {
  const y0 = c.rump + 30, L = c.tailLen, col = c.tailC ?? c.base;
  let node: React.ReactNode;
  if (c.tail === 'short') node = <U id={id} d={smooth([[-26, y0 - 10], [26, y0 - 10], [30, y0 + L * 0.5], [0, y0 + L], [-30, y0 + L * 0.5]])} fill={c.base}><path d={`M-40 ${y0 + L * 0.65} L40 ${y0 + L * 0.65} L40 ${y0 + L + 10} L-40 ${y0 + L + 10} Z`} fill="#3a2620" opacity={0.6} /></U>;
  else if (c.tail === 'bushy') node = <U id={id} d={smooth([[-30, y0 - 10], [30, y0 - 10], [52, y0 + L * 0.4], [44, y0 + L * 0.8], [0, y0 + L], [-44, y0 + L * 0.8], [-52, y0 + L * 0.4]])} fill={col}><path d={`M-60 ${y0 + L * 0.8} L60 ${y0 + L * 0.8} L60 ${y0 + L + 10} L-60 ${y0 + L + 10} Z`} fill="#3a322c" /><path d={`M8 ${y0} L60 ${y0} L60 ${y0 + L} L12 ${y0 + L} Z`} fill={c.shade} opacity={0.5} /></U>;
  else if (c.tail === 'horse') node = <U id={id} d={smooth([[-24, y0 - 10], [24, y0 - 10], [44, y0 + L * 0.5], [36, y0 + L], [6, y0 + L * 0.94], [-30, y0 + L], [-44, y0 + L * 0.5]])} fill={col}><Line d={`M-10 ${y0 + 30} q-8 ${L * 0.4} -16 ${L * 0.8} M12 ${y0 + 30} q8 ${L * 0.4} 14 ${L * 0.8}`} w={4} c="#7a5d48" /></U>;
  else {
    const tuft = c.tail === 'tuft' ? 44 : 28;
    node = <g>
      <path d={`M0 ${y0} C6 ${y0 + L * 0.4} -4 ${y0 + L * 0.7} 0 ${y0 + L}`} stroke={OUT} strokeWidth={c.tail === 'tuft' ? 36 : 22} fill="none" strokeLinecap="round" />
      <path d={`M0 ${y0} C6 ${y0 + L * 0.4} -4 ${y0 + L * 0.7} 0 ${y0 + L}`} stroke={c.base} strokeWidth={c.tail === 'tuft' ? 27 : 14} fill="none" strokeLinecap="round" />
      <U id={id} d={smooth(shagPts(0, y0 + L + tuft * 0.4, tuft * 0.6, tuft, 12, 0.18))} fill={col} />
    </g>;
  }
  return <g transform={`rotate(${a} 0 ${y0})`}>{node}</g>;
};

/* ---------- ракурсы ---------- */
const Front: React.FC<{c: Cfg; p: QuadViewPose; id: string}> = ({c, p, id}) => {
  const hy = c.belly + 10;
  return (
    <g>
      {[-1, 1].map((s) => <g key={s} transform={`translate(0 ${-lift(p, s, true)})`}><Col id={`${id}h${s}`} x={s * c.legHx * 0.86} top={hy} bot={-10} w0={c.legHw[0] * 1.1} w1={c.legHw[1]} fill={c.far} /><FootF id={`${id}hp${s}`} x={s * c.legHx * 0.86} w={c.footW * 0.8} t={c.foot} fill={c.far} hoof={c.hoofC} /></g>)}
      {c.hump && <U id={`${id}hm`} d={smooth([[-c.hump.w, c.hump.y + 40], [-c.hump.w * 0.6, c.hump.y - c.hump.h * 0.7], [0, c.hump.y - c.hump.h], [c.hump.w * 0.6, c.hump.y - c.hump.h * 0.7], [c.hump.w, c.hump.y + 40]])} fill={c.base} />}
      <g transform={`translate(0 ${p.step === undefined ? 0 : Math.cos(p.step * 2) * 5 - 5})`}><Body c={c} id={`${id}b`} front /></g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(0 ${-lift(p, s, false)})`}>
          <Col id={`${id}f${s}`} x={s * c.legFx} top={c.back + (c.belly - c.back) * 0.45} bot={-30} w0={c.legFw[0]} w1={c.legFw[1]} fill={c.base} shade={c.shade} s={s as 1 | -1} />
          <FootF id={`${id}fp${s}`} x={s * c.legFx} w={c.footW} t={c.foot} fill={c.base} hoof={c.hoofC} />
        </g>
      ))}
      {c.neck && <U id={`${id}nk`} d={smooth([[-c.neck.w * 0.5, c.back + 30], [-c.neck.w * 0.42, c.face.y], [c.neck.w * 0.42, c.face.y], [c.neck.w * 0.5, c.back + 30]], true)} fill={c.base}>
        <path d={`M${c.neck.w * 0.1} ${c.face.y} L${c.neck.w} ${c.face.y} L${c.neck.w} ${c.back + 40} L${c.neck.w * 0.16} ${c.back + 40} Z`} fill={c.shade} opacity={0.5} />
      </U>}
      <g transform={`translate(0 ${p.dy ?? 0}) rotate(${p.head ?? 0} 0 ${c.face.y + c.face.sh})`}><HeadFront c={c} id={`${id}hd`} blink={p.blink} /></g>
    </g>
  );
};
const Back: React.FC<{c: Cfg; p: QuadViewPose; id: string}> = ({c, p, id}) => (
  <g>
    {[-1, 1].map((s) => <g key={s} transform={`translate(0 ${-lift(p, s, true)})`}><Col id={`${id}fc${s}`} x={s * c.legFx * 0.8} top={c.belly} bot={-14} w0={c.legFw[1] * 1.2} w1={c.legFw[1] * 0.9} fill={c.far} /><FootF id={`${id}fp${s}`} x={s * c.legFx * 0.8} w={c.footW * 0.8} t={c.foot} fill={c.far} hoof={c.hoofC} back /></g>)}
    <g transform={`translate(0 ${p.dy ?? 0}) rotate(${p.head ?? 0} 0 ${c.face.y + c.face.sh})`}>
      {c.neck && <U id={`${id}nk`} d={smooth([[-c.neck.w * 0.5, c.back + 30], [-c.neck.w * 0.42, c.face.y], [c.neck.w * 0.42, c.face.y], [c.neck.w * 0.5, c.back + 30]])} fill={c.base}>
        {c.mane && <path d={`M-14 ${c.face.y - 40} L14 ${c.face.y - 40} L16 ${c.back + 40} L-16 ${c.back + 40} Z`} fill={c.mane} />}
      </U>}
      <HeadBack c={c} id={`${id}hd`} />
    </g>
    {c.hump && <U id={`${id}hm`} d={smooth([[-c.hump.w, c.hump.y + 40], [-c.hump.w * 0.6, c.hump.y - c.hump.h * 0.7], [0, c.hump.y - c.hump.h], [c.hump.w * 0.6, c.hump.y - c.hump.h * 0.7], [c.hump.w, c.hump.y + 40]])} fill={c.base}><path d={`M${c.hump.w * 0.2} ${c.hump.y - c.hump.h} L${c.hump.w * 1.2} ${c.hump.y - c.hump.h} L${c.hump.w * 1.2} ${c.hump.y + 40} L${c.hump.w * 0.3} ${c.hump.y + 40} Z`} fill={c.shade} opacity={0.5} /></U>}
    <Body c={c} id={`${id}sh`} front={false} />
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(0 ${-lift(p, s, false)})`}>
        <Col id={`${id}hl${s}`} x={s * c.legHx} top={c.hock - 20} bot={-36} w0={c.legHw[0] * 0.66} w1={c.legHw[1]} fill={c.base} shade={c.shade} s={s as 1 | -1} />
        <FootF id={`${id}hp${s}`} x={s * c.legHx} w={c.footW * 0.9} t={c.foot} fill={c.base} hoof={c.hoofC} back />
      </g>
    ))}
    <Rump c={c} id={`${id}r`} />
    <TailBack c={c} id={`${id}t`} a={p.tail ?? 0} />
  </g>
);
const sidePose = (c: Cfg, p: QuadViewPose): QuadPose => ({dy: p.dy ?? 0, head: 0, jaw: 0, blink: !!p.blink, tail: p.tail ?? 0, legs: p.legs ?? quadStand(c.sp)});
const Q3: React.FC<{c: Cfg; p: QuadViewPose; id: string; back: boolean}> = ({c, p, id, back}) => {
  const sp = sidePose(c, p), H = c.sp.head, [px, py] = c.pivot, [cx, cy, rx, ry] = c.cover;
  const dx = px * FS - px, hs = back ? 0.8 : 0.94;
  return (
    <g>
      <g transform={`scale(${FS} 1)`}><Quad sp={c.sp} p={sp} id={`${id}sd`} noHead /></g>
      <g transform={`translate(${dx} ${sp.dy}) translate(${px} ${py}) scale(${hs} 1) translate(${-px} ${-py}) rotate(${p.head ?? 0} ${px} ${py})`}>
        <H p={{...sp, head: 0}} />
        {back && (
          <g>
            {/* затылок: заливка сливается с шеей слева (без контура), контур только по краю щеки справа */}
            <defs><clipPath id={`${id}cvc`}><path d={`M${cx - rx * 0.6} ${cy - ry * 1.02} C${cx + rx * 0.3} ${cy - ry * 1.12} ${cx + rx * 1.05} ${cy - ry * 0.6} ${cx + rx} ${cy} C${cx + rx * 0.95} ${cy + ry * 0.6} ${cx + rx * 0.3} ${cy + ry * 1.05} ${cx - rx * 0.6} ${cy + ry * 1.02} C${cx - rx * 1.25} ${cy + ry * 0.6} ${cx - rx * 1.25} ${cy - ry * 0.6} ${cx - rx * 0.6} ${cy - ry * 1.02} Z`} /></clipPath></defs>
            <g clipPath={`url(#${id}cvc)`}>
              <rect x={cx - rx * 1.7} y={cy - ry * 1.2} width={rx * 3} height={ry * 2.4} fill={c.coverFill ?? c.base} />
              <path d={`M${cx - rx * 1.7} ${cy + ry * 0.3} C${cx - rx * 0.3} ${cy + ry * 0.75} ${cx + rx * 0.4} ${cy + ry * 0.7} ${cx + rx} ${cy + ry * 0.2} L${cx + rx} ${cy + ry * 1.2} L${cx - rx * 1.7} ${cy + ry * 1.2} Z`} fill={c.shade} opacity={0.55} />
              <path d={`M${cx - rx * 1.7} ${cy - ry * 0.5} C${cx - rx * 0.5} ${cy - ry * 0.9} ${cx + rx * 0.4} ${cy - ry * 1.0} ${cx + rx} ${cy - ry * 0.5} L${cx + rx} ${cy - ry * 1.2} L${cx - rx * 1.7} ${cy - ry * 1.2} Z`} fill={c.shade} opacity={0.35} />
              {c.face.stripes && <path d={`M${cx - 20} ${cy - ry} q-4 30 2 56 M${cx + 8} ${cy - ry} q2 30 4 52`} stroke={c.face.stripes} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />}
            </g>
            <path d={`M${cx - rx * 0.2} ${cy - ry * 1.08} C${cx + rx * 0.5} ${cy - ry * 1.0} ${cx + rx * 1.05} ${cy - ry * 0.6} ${cx + rx} ${cy} C${cx + rx * 0.95} ${cy + ry * 0.6} ${cx + rx * 0.4} ${cy + ry * 1.0} ${cx - rx * 0.3} ${cy + ry * 1.05}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            {c.face.cheek && <U id={`${id}ck`} d={smooth([[cx + rx * 0.7, cy - ry * 0.1], [cx + rx * 1.12, cy + ry * 0.2], [cx + rx * 1.0, cy + ry * 0.6], [cx + rx * 0.6, cy + ry * 0.75]])} fill={c.face.cheek} />}
          </g>
        )}
      </g>
    </g>
  );
};

export const QuadView: React.FC<{kind: string; view: View; p?: QuadViewPose; id: string}> = ({kind, view, p = {}, id}) => {
  const c = CFG[kind];
  if (view === 'side') return <Quad sp={c.sp} p={sidePose(c, p)} id={id} />;
  if (view === 'front') return <Front c={c} p={p} id={id} />;
  if (view === 'back') return <Back c={c} p={p} id={id} />;
  return <Q3 c={c} p={p} id={id} back={view === 'q3b'} />;
};
