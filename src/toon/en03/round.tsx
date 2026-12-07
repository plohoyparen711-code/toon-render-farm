// Человечки «боб» (27.11, по разбору референса пользователя — свой вариант жанра, не копия персонажей):
// огромная круглая голова (≈40% роста), глаза — чёрные точки без белков, брови — короткие толстые штрихи,
// тело — маленький овальный «боб» уже головы, руки и ноги — тонкие чёрные линии без изломов, толстый контур,
// мягкая светотень. Движения минимальные и мягкие (живость даёт монтаж). Ступни в (0,0), рост ≈ 900.
import React from 'react';
import {INK} from '../HepuTest';
import {mix} from '../en01/shots1';

type V = [number, number];
export type RAct = 'idle' | 'look' | 'point' | 'wave' | 'shock' | 'walk' | 'think' | 'shrug' | 'hold' | 'talk' | 'sit' | 'work' | 'carry' | 'clap' | 'dance' | 'scared' | 'selfie' | 'gasp' | 'wow';
export type RLook = {
  skin: string; hair: string; cloth: string; clothSh?: string; trim?: string;
  hairStyle: 'bald' | 'short' | 'bob' | 'curly' | 'wreath' | 'nemes' | 'hepu';
  dress?: 'kilt' | 'gown' | 'toga' | 'robe' | 'suit';
  nose?: 'none' | 'big' | 'hook';
  beard?: 'none' | 'mustache' | 'full' | 'stubble';
  brows?: 'thin' | 'heavy';
  lashes?: boolean; crown?: 'diadem' | 'double' | null; sash?: boolean; bored?: boolean; tie?: boolean;
  // 26.11 «мягкий» вид (ролик 4): телосложение и головной убор
  build?: 'normal' | 'slim' | 'stout' | 'tall' | 'elder';
  hat?: 'none' | 'mortar' | 'cowboy' | 'topknot' | 'feather' | 'tophat' | 'bowler' | 'hood';
  hatC?: string;
};

const sm = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lv = (a: V, b: V, k: number): V => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// пропорции
const R = 140;            // радиус головы
const HEAD_Y = -655;      // центр головы
const BODY_T = -505, BODY_B = -265, BODY_W = 92;   // «боб» тела: верх, низ, полуширина
const SH: V = [BODY_W - 18, BODY_T + 46];           // плечо (правое)
const LW = 9;             // контур
const LIMB = 8;           // толщина рук и ног

type Pose = {hL: V; hR: V; tilt: number; mouth: number; wide: number; brow: number; gaze: number; bob: number; lids: number; seat: number; smile: number};
// 28.11: руки в покое свободно висят чуть в стороне от тела (раньше кисть попадала «внутрь» и рука сгибалась к поясу)
const REST_L: V = [-BODY_W - 28, -285], REST_R: V = [BODY_W + 28, -285];
const poseOf = (act: RAct, f: number, ph: number): Pose => {
  const s = Math.sin;
  const P: Pose = {hL: REST_L, hR: REST_R, tilt: s(f / 60 + ph) * 1.5, mouth: 0, wide: 0, brow: 0, gaze: 0, bob: 0, lids: 0, seat: 0, smile: 0};
  switch (act) {
    case 'look': P.gaze = 0.8; P.tilt = 5; break;
    case 'talk': P.mouth = Math.max(0, s(f / 2.8 + ph)) * 0.5; P.hR = [BODY_W + 70, -390 - Math.max(0, s(f / 6 + ph)) * 14]; break;
    case 'point': P.hR = [BODY_W + 230, -470]; P.gaze = 0.7; P.brow = 0.2; break;
    case 'wave': P.hR = [BODY_W + 110 + s(f / 4) * 26, -720]; P.mouth = 0.15; break;
    case 'shock': P.hL = [-R * 0.95, -640]; P.hR = [R * 0.95, -640]; P.wide = 1; P.mouth = 1; P.brow = 1; break;
    case 'think': P.hR = [26, -545]; P.gaze = -0.6; P.tilt = -5; P.brow = 0.5; P.lids = 0.4; break;
    case 'shrug': P.hL = [-BODY_W - 120, -430]; P.hR = [BODY_W + 120, -430]; P.brow = 0.7; P.tilt = 4; break;
    case 'hold': P.hL = [-36, -380]; P.hR = [36, -380]; break;
    case 'sit': P.seat = 1; P.hL = [-BODY_W - 22, -125]; P.hR = [BODY_W + 22, -125]; break;
    case 'work': { const k = sm(Math.max(0, s(f / 9 + ph))); P.hR = [BODY_W + 60, -330 - 90 * k]; P.hL = [BODY_W - 10, -320]; P.bob = 4 * k; P.brow = -0.2; break; }
    case 'carry': P.hL = [-40, -400]; P.hR = [40, -400]; break;
    case 'clap': { const c = Math.abs(s(f / 4)); P.hL = [-12 - c * 40, -420]; P.hR = [12 + c * 40, -420]; P.smile = 1; break; }
    case 'dance': { const c = s(f / 6 + ph); P.hL = [-BODY_W - 90, -620 + c * 30]; P.hR = [BODY_W + 90, -620 - c * 30]; P.bob = Math.abs(c) * 22; P.tilt = c * 6; P.smile = 1; break; }
    case 'scared': P.hL = [-50, -440 + s(f / 3) * 3]; P.hR = [50, -440 - s(f / 3) * 3]; P.wide = 0.7; P.brow = 0.9; P.mouth = 0.4; break;
    // превью: телефон поднят на уровень лица / вторая рука у щеки, глаза и рот распахнуты
    case 'wow': P.hR = [BODY_W + 230, -470]; P.hL = [-R * 0.95, -650]; P.wide = 1; P.mouth = 1; P.brow = 1; P.gaze = 0.7; break;
    case 'selfie': P.hR = [BODY_W + 170, -640]; P.hL = [-BODY_W - 28, -285]; P.smile = 1; P.wide = 0.6; P.tilt = -6; P.gaze = 0.6; break;
    case 'gasp': P.hR = [BODY_W + 150, -560]; P.hL = [-R * 0.95, -650]; P.wide = 1; P.mouth = 1; P.brow = 1; P.gaze = 0.7; P.tilt = 4; break;
    case 'walk': { const p = f / 24 + ph; P.hL = [-BODY_W - 28 + 26 * s(2 * Math.PI * p), -288]; P.hR = [BODY_W + 28 - 26 * s(2 * Math.PI * p), -288]; P.bob = Math.abs(Math.cos(2 * Math.PI * p)) * 8; break; }
  }
  return P;
};

// шаг: опорная ступня стоит, пока тело едет со скоростью R_WALK_V (px за кадр в масштабе 1)
export const R_STRIDE = 128, R_T = 24, R_STANCE = 0.6;   // скорость = WALK_SPEED прежних людей (walkX в сценах)
export const R_WALK_V = R_STRIDE / (R_STANCE * R_T);
const foot = (p: number): V => {
  const q = ((p % 1) + 1) % 1;
  if (q < R_STANCE) return [R_STRIDE / 2 - (q / R_STANCE) * R_STRIDE, 0];
  const u = (q - R_STANCE) / (1 - R_STANCE);
  return [-R_STRIDE / 2 + sm(u) * R_STRIDE, -30 * Math.sin(Math.PI * u)];
};

// рука-линия: плавная дуга от плеча к кисти, «локоть» без излома (провисает вниз-наружу)
// 28.11: если кисть перед телом — дуга выходит из плеча наружу и «локоть» лежит снаружи силуэта (рука видна целиком)
const noodle = (a: V, b: V, side: number) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const inside = side * b[0] < BODY_W - 14;
  if (inside) {
    const ex = side * (BODY_W + 46), ey = Math.max(a[1], b[1]) + 34;
    return `M ${a[0]} ${a[1]} C ${side * (BODY_W + 34)} ${a[1] + 30} ${ex} ${ey - 10} ${ex - side * 6} ${ey} S ${b[0] + side * 40} ${b[1] + 20} ${b[0]} ${b[1]}`;
  }
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const sag = Math.max(0, 230 - d) * 0.35;
  return `M ${a[0]} ${a[1]} Q ${mx + side * sag * 0.6} ${my + sag} ${b[0]} ${b[1]}`;
};

// 27.11: режим лица (отзыв «без милых личиков»): full — как было; none — без лица; dots — только глаза-точки; stern — точки + прямые брови + нос-штрих
export type FaceMode = 'full' | 'none' | 'dots' | 'stern';
export const FaceCtx = React.createContext<FaceMode>('full');
export const Roundie: React.FC<{f: number; look: RLook; act?: RAct; acts?: [number, RAct][]; facing?: 1 | -1; id: string; hold?: React.ReactNode; blinkSeed?: number; back?: boolean; lineC?: string; soft?: boolean}> = ({f, look, act = 'idle', acts, facing = 1, id, hold, blinkSeed = 0, back = false, lineC, soft = false}) => {
  const K = lineC ?? (soft ? '#2a1a24' : INK);
  const face = React.useContext(FaceCtx);
  const ph = (id.length * 7 + id.charCodeAt(0)) % 17;
  let cur = act, prev: RAct | null = null, since = 999;
  if (acts && acts.length) {
    let i = 0;
    while (i + 1 < acts.length && f >= acts[i + 1][0]) i++;
    cur = acts[i][1]; since = f - acts[i][0]; if (i > 0) prev = acts[i - 1][1];
  }
  let P = poseOf(cur, f, ph);
  const TR = 12;
  if (prev && since < TR) {
    const A = poseOf(prev, f, ph), k = sm(since / TR);
    P = {hL: lv(A.hL, P.hL, k), hR: lv(A.hR, P.hR, k), tilt: lerp(A.tilt, P.tilt, k), mouth: lerp(A.mouth, P.mouth, k), wide: lerp(A.wide, P.wide, k), brow: lerp(A.brow, P.brow, k), gaze: lerp(A.gaze, P.gaze, k), bob: lerp(A.bob, P.bob, k), lids: lerp(A.lids, P.lids, k), seat: lerp(A.seat, P.seat, k), smile: lerp(A.smile, P.smile, k)};
  }
  const walking = cur === 'walk';
  const p = f / R_T + ph;
  const fL: V = walking ? foot(p) : [-34, 0], fR: V = walking ? foot(p + 0.5) : [34, 0];
  const seatDrop = P.seat * 150;
  const bob = -P.bob + seatDrop, breath = Math.sin(f / 26 + ph) * 2.5;
  const per = 120 + ((blinkSeed + ph * 13) % 60), mm = (f + ph * 31) % per;
  const blink = mm > per - 4;
  const skinSh = mix(look.skin, '#000000', 0.14), clothSh = look.clothSh ?? mix(look.cloth, '#000000', 0.22);
  const bt = BODY_T + bob + breath * 0.4, bb = BODY_B + bob;
  const hy = HEAD_Y + bob + breath * 0.6;
  const shL: V = [-(BODY_W - 8), bt + 40], shR: V = [BODY_W - 8, bt + 40];
  const hipL: V = [-34, bb - 8], hipR: V = [34, bb - 8];
  const line = (d: string, w = LIMB) => <path d={d} fill="none" stroke={K} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
  const leg = (h: V, ft: V) => P.seat > 0.5 ? line(`M ${h[0]} ${h[1]} L ${h[0] + 110} ${h[1] + 6} L ${h[0] + 116} ${-10}`) : line(`M ${h[0]} ${h[1]} L ${ft[0]} ${ft[1] - 10}`);
  // тело-боб
  const bodyD = `M ${-BODY_W + 10} ${bt + 10} C ${-BODY_W - 6} ${bt + 70} ${-BODY_W - 4} ${bb - 30} ${-BODY_W + 18} ${bb} L ${BODY_W - 18} ${bb} C ${BODY_W + 4} ${bb - 30} ${BODY_W + 6} ${bt + 70} ${BODY_W - 10} ${bt + 10} C ${BODY_W - 40} ${bt - 12} ${-BODY_W + 40} ${bt - 12} ${-BODY_W + 10} ${bt + 10} Z`;
  const long = look.dress === 'gown' || look.dress === 'toga' || look.dress === 'robe';
  const skirtD = long ? `M ${-BODY_W + 14} ${bb - 40} L ${BODY_W - 14} ${bb - 40} L ${BODY_W + 24} ${-60} C ${BODY_W - 10} ${-48} ${-BODY_W + 10} ${-48} ${-BODY_W - 24} ${-60} Z` : '';
  const kilt = look.dress === 'kilt';
  const torso = kilt ? look.skin : look.cloth;
  const gx = P.gaze * 16;
  const Eye = ({sd}: {sd: number}) => {
    const x = sd * R * 0.36, y = -R * 0.05;
    if (blink) return line(`M ${x - 13} ${y} L ${x + 13} ${y}`, 7);
    const w = P.wide;
    return <g>
      <ellipse cx={x + gx} cy={y} rx={9 + w * 5} ry={12 + w * 8} fill={K} />
      {w > 0.5 && <circle cx={x + gx - 3} cy={y - 5 - w * 2} r={3} fill="#fff" />}
      {(look.bored || P.lids > 0) && w < 0.5 && line(`M ${x - 16} ${y - 6} L ${x + 16} ${y - 6}`, 7)}
      
    </g>;
  };
  const browY = -R * 0.34 - P.brow * 14 - P.wide * 12;
  const heavy = look.brows === 'heavy';
  const buildT = ({stout: 'scale(1.14 0.97)', slim: 'scale(0.9 1.02)', tall: 'scale(0.96 1.1)', elder: 'scale(1.03 0.94)', normal: ''} as Record<string, string>)[look.build ?? 'normal'];
  const lite = (c: string, k = 0.22) => mix(c, '#fff6e6', k), dark = (c: string, k = 0.2) => mix(c, '#3a1a2a', k);
  return (
    <g transform={`scale(${facing} 1)`} data-qa-char={id} data-qa-act={cur}>
     <g transform={buildT}>
      {soft && <defs>
        <radialGradient id={`${id}hg`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor={lite(look.skin, 0.28)} /><stop offset="0.6" stopColor={look.skin} /><stop offset="1" stopColor={dark(look.skin, 0.18)} /></radialGradient>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stopColor={lite(torso, 0.18)} /><stop offset="0.55" stopColor={torso} /><stop offset="1" stopColor={dark(torso, 0.22)} /></linearGradient>
        <linearGradient id={`${id}cg`} x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor={lite(look.cloth, 0.16)} /><stop offset="0.6" stopColor={look.cloth} /><stop offset="1" stopColor={dark(look.cloth, 0.22)} /></linearGradient>
        <linearGradient id={`${id}hr`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={lite(look.hair, 0.22)} /><stop offset="1" stopColor={look.hair} /></linearGradient>
        <radialGradient id={`${id}sh`}><stop offset="0" stopColor="#000" stopOpacity={0.3} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
      </defs>}
      {soft ? <ellipse cx={0} cy={4} rx={130} ry={22} fill={`url(#${id}sh)`} /> : <ellipse cx={0} cy={4} rx={120} ry={16} fill="#000" opacity={0.18} />}
      {P.seat > 0.5 && <path d={`M -80 ${bb - 6} L 80 ${bb - 6} L 70 0 L -70 0 Z`} fill="#8a6a48" stroke={K} strokeWidth={LW} strokeLinejoin="round" />}
      {/* ноги-линии и маленькие ступни */}
      {leg(hipL, fL)}{leg(hipR, fR)}
      {(P.seat > 0.5 ? [[hipL[0] + 126, 0], [hipR[0] + 126, 0]] as V[] : [fL, fR]).map((q, i) => <ellipse key={i} cx={q[0] + (i ? 10 : -10)} cy={q[1] - 8} rx={20} ry={10} fill={K} />)}
      {/* юбка/подол */}
      {long && <path d={skirtD} fill={soft ? `url(#${id}cg)` : look.cloth} stroke={K} strokeWidth={LW} strokeLinejoin="round" />}
      {long && soft && [-0.45, 0.1, 0.6].map((u, i) => <path key={`fo${i}`} d={`M ${u * BODY_W} ${bb - 20} C ${u * BODY_W + 6} ${bb + 60} ${u * BODY_W * 1.25 - 4} ${-140} ${u * BODY_W * 1.3} ${-70}`} fill="none" stroke={dark(look.cloth, 0.18)} strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
      {long && <path d={`M 10 ${bb - 30} L ${BODY_W + 20} ${-62} C ${BODY_W - 10} ${-52} 40 -50 20 -50 Z`} fill={clothSh} opacity={0.5} />}
      {/* тело */}
      <path d={bodyD} fill={soft ? `url(#${id}bg)` : torso} stroke={K} strokeWidth={LW} strokeLinejoin="round" />
      {soft && !kilt && <><path d={`M ${-BODY_W * 0.45} ${bt + 60} C ${-BODY_W * 0.3} ${bt + 120} ${-BODY_W * 0.4} ${bb - 60} ${-BODY_W * 0.2} ${bb - 10}`} fill="none" stroke={dark(torso, 0.16)} strokeWidth={5} strokeLinecap="round" opacity={0.6} /><path d={`M ${BODY_W * 0.1} ${bt + 90} C ${BODY_W * 0.2} ${bt + 140} ${BODY_W * 0.1} ${bb - 50} ${BODY_W * 0.3} ${bb - 14}`} fill="none" stroke={dark(torso, 0.16)} strokeWidth={5} strokeLinecap="round" opacity={0.5} /><path d={`M ${-BODY_W + 18} ${bt + 30} C ${-BODY_W + 10} ${bt + 70} ${-BODY_W + 12} ${bt + 110} ${-BODY_W + 22} ${bt + 140}`} fill="none" stroke={lite(torso, 0.35)} strokeWidth={6} strokeLinecap="round" opacity={0.6} /></>}
      {soft && kilt && <path d={`M ${-BODY_W * 0.3} ${bt + 50} C 0 ${bt + 64} 0 ${bt + 64} ${BODY_W * 0.3} ${bt + 50}`} fill="none" stroke={dark(look.skin, 0.12)} strokeWidth={5} strokeLinecap="round" opacity={0.6} />}
      <path d={`M ${BODY_W * 0.25} ${bt + 4} C ${BODY_W * 0.95} ${bt + 30} ${BODY_W * 0.95} ${bb - 30} ${BODY_W * 0.55} ${bb - 4} L ${BODY_W - 20} ${bb - 4} C ${BODY_W - 2} ${bb - 34} ${BODY_W + 2} ${bt + 70} ${BODY_W - 14} ${bt + 14} Z`} fill={kilt ? skinSh : clothSh} opacity={0.65} />
      {kilt && <><path d={`M ${-BODY_W + 2} ${bb - 70} L ${BODY_W - 2} ${bb - 70} L ${BODY_W + 14} ${bb + 70} L ${-BODY_W - 14} ${bb + 70} Z`} fill={look.cloth} stroke={K} strokeWidth={LW} strokeLinejoin="round" />
        {[-0.5, 0, 0.5].map((u) => <path key={u} d={`M ${u * BODY_W} ${bb - 60} L ${u * BODY_W * 1.15} ${bb + 64}`} stroke={clothSh} strokeWidth={5} />)}
        <path d={`M ${-BODY_W + 2} ${bb - 70} L ${BODY_W - 2} ${bb - 70}`} stroke={look.trim ?? '#c9a24a'} strokeWidth={16} /></>}
      {look.dress === 'suit' && !back && <><path d={`M -30 ${bt - 4} L 0 ${bt + 90} L 30 ${bt - 4} Z`} fill="#f6f2ea" stroke={K} strokeWidth={5} strokeLinejoin="round" />{look.tie !== false && <path d={`M -8 ${bt + 14} L 8 ${bt + 14} L 5 ${bt + 80} L 0 ${bt + 90} L -5 ${bt + 80} Z`} fill={look.trim ?? '#8a2a1a'} stroke={K} strokeWidth={3} />}<path d={`M -30 ${bt - 4} L -12 ${bt + 60} M 30 ${bt - 4} L 12 ${bt + 60}`} stroke={K} strokeWidth={5} /></>}
      {(look.dress === 'gown' || look.dress === 'robe') && !back && <path d={`M -54 ${bt + 4} Q 0 ${bt + 50} 54 ${bt + 4}`} fill="none" stroke={look.trim ?? '#d8a030'} strokeWidth={16} strokeLinecap="round" />}
      {look.dress === 'toga' && <path d={`M -60 ${bt + 10} C -10 ${bt + 110} 40 ${bb - 40} 84 ${bb + 30}`} fill="none" stroke={look.trim ?? '#a83a2a'} strokeWidth={16} strokeLinecap="round" />}
      {look.sash && <><path d={`M -60 ${bt + 12} C -10 ${bt + 90} 30 ${bb - 80} ${BODY_W - 10} ${bb - 74}`} fill="none" stroke={K} strokeWidth={28} strokeLinecap="round" /><path d={`M -60 ${bt + 12} C -10 ${bt + 90} 30 ${bb - 80} ${BODY_W - 10} ${bb - 74}`} fill="none" stroke="#d6ac62" strokeWidth={16} strokeLinecap="round" /></>}
      {/* голова */}
      <g transform={`translate(0 ${hy}) rotate(${P.tilt})`}>
        {look.hairStyle === 'bob' && <path d={`M ${-R - 16} 0 C ${-R - 24} ${-R * 1.25} ${R + 24} ${-R * 1.25} ${R + 16} 0 L ${R + 12} ${R * 0.95} L ${-R - 12} ${R * 0.95} Z`} fill={soft ? `url(#${id}hr)` : look.hair} stroke={K} strokeWidth={LW} strokeLinejoin="round" />}
        {look.hairStyle === 'nemes' && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * R * 0.8} ${-R * 0.5} C ${sd * R * 1.25} ${-R * 0.1} ${sd * R * 1.3} ${R * 0.9} ${sd * R * 1.15} ${R * 1.35} L ${sd * R * 0.55} ${R * 1.35} L ${sd * R * 0.8} ${R * 0.3} Z`} fill="#e8c040" stroke={K} strokeWidth={LW} strokeLinejoin="round" />)}
        {soft && look.hairStyle !== 'nemes' && look.hairStyle !== 'bob' && look.hat !== 'hood' && [-1, 1].map((sd) => <ellipse key={`ear${sd}`} cx={sd * R * 1.02} cy={R * 0.12} rx={R * 0.17} ry={R * 0.22} fill={dark(look.skin, 0.06)} stroke={K} strokeWidth={LW - 2} />)}
        <ellipse rx={R * 1.04} ry={R} fill={soft ? `url(#${id}hg)` : look.skin} stroke={K} strokeWidth={LW} />
        {soft && <ellipse cx={-R * 0.45} cy={-R * 0.5} rx={R * 0.32} ry={R * 0.2} transform={`rotate(-30 ${-R * 0.45} ${-R * 0.5})`} fill="#ffffff" opacity={0.18} />}
        {/* мягкая тень на голове */}
        <path d={`M ${R * 0.45} ${-R * 0.85} C ${R * 1.12} ${-R * 0.45} ${R * 1.1} ${R * 0.55} ${R * 0.35} ${R * 0.93} C ${R * 0.9} ${R * 0.35} ${R * 0.88} ${-R * 0.35} ${R * 0.45} ${-R * 0.85} Z`} fill={skinSh} opacity={0.55} />
        {/* волосы сверху */}
        {look.hairStyle === 'short' && <path d={`M ${-R * 1.06} ${-R * 0.05} C ${-R * 1.12} ${-R * 1.15} ${R * 1.12} ${-R * 1.15} ${R * 1.06} ${-R * 0.05} C ${R * 0.9} ${-R * 0.42} ${R * 0.4} ${-R * 0.5} ${R * 0.1} ${-R * 0.36} C ${-R * 0.2} ${-R * 0.55} ${-R * 0.8} ${-R * 0.5} ${-R * 1.06} ${-R * 0.05} Z`} fill={soft ? `url(#${id}hr)` : look.hair} stroke={K} strokeWidth={LW} strokeLinejoin="round" />}
        {look.hairStyle === 'bob' && <path d={`M ${-R * 1.08} ${R * 0.1} C ${-R * 1.12} ${-R * 1.2} ${R * 1.12} ${-R * 1.2} ${R * 1.08} ${R * 0.1} C ${R * 0.95} ${-R * 0.35} ${R * 0.6} ${-R * 0.42} 0 ${-R * 0.42} C ${-R * 0.6} ${-R * 0.42} ${-R * 0.95} ${-R * 0.35} ${-R * 1.08} ${R * 0.1} Z`} fill={soft ? `url(#${id}hr)` : look.hair} stroke={K} strokeWidth={LW} strokeLinejoin="round" />}
        {look.hairStyle === 'curly' && Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.05 + (i / 8) * 0.9); return <circle key={i} cx={Math.cos(a) * R * 0.95} cy={Math.sin(a) * R * 0.92} r={34} fill={look.hair} stroke={K} strokeWidth={6} />; })}
        {look.hairStyle === 'wreath' && <><path d={`M ${-R * 1.04} ${-R * 0.15} C ${-R * 1.1} ${-R * 1.15} ${R * 1.1} ${-R * 1.15} ${R * 1.04} ${-R * 0.15} C ${R * 0.7} ${-R * 0.5} ${-R * 0.7} ${-R * 0.5} ${-R * 1.04} ${-R * 0.15} Z`} fill={look.hair} stroke={K} strokeWidth={LW} strokeLinejoin="round" />{Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.1 + (i / 8) * 0.8); const cx = Math.cos(a) * R * 1.0, cy = Math.sin(a) * R * 0.98 + 8; return <ellipse key={i} cx={cx} cy={cy} rx={22} ry={12} transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`} fill="#6a9a3a" stroke={K} strokeWidth={4} />; })}</>}
        {look.hairStyle === 'nemes' && <><path d={`M ${-R * 1.08} ${-R * 0.1} C ${-R * 1.14} ${-R * 1.25} ${R * 1.14} ${-R * 1.25} ${R * 1.08} ${-R * 0.1} C ${R * 0.7} ${-R * 0.45} ${-R * 0.7} ${-R * 0.45} ${-R * 1.08} ${-R * 0.1} Z`} fill="#e8c040" stroke={K} strokeWidth={LW} strokeLinejoin="round" />{[0, 1, 2].map((i) => <path key={i} d={`M ${-R * (0.9 - i * 0.15)} ${-R * (0.5 + i * 0.2)} Q 0 ${-R * (0.7 + i * 0.2)} ${R * (0.9 - i * 0.15)} ${-R * (0.5 + i * 0.2)}`} fill="none" stroke="#3a6ab0" strokeWidth={12} />)}</>}
        {look.hairStyle === 'hepu' && <path d={`M ${-R * 1.06} ${-R * 0.1} C ${-R * 1.1} ${-R * 1.15} ${R * 1.1} ${-R * 1.15} ${R * 1.06} ${-R * 0.1} L ${R * 0.7} ${-R * 0.42} L ${R * 0.42} ${-R * 0.28} L ${R * 0.15} ${-R * 0.48} L ${-R * 0.12} ${-R * 0.3} L ${-R * 0.42} ${-R * 0.48} L ${-R * 0.72} ${-R * 0.3} Z`} fill={soft ? `url(#${id}hr)` : look.hair} stroke={K} strokeWidth={LW} strokeLinejoin="round" />}
        {look.crown === 'diadem' && <><path d={`M ${-R * 1.02} ${-R * 0.42} C ${-R * 0.5} ${-R * 0.6} ${R * 0.5} ${-R * 0.6} ${R * 1.02} ${-R * 0.42}`} fill="none" stroke={K} strokeWidth={26} strokeLinecap="round" /><path d={`M ${-R * 1.02} ${-R * 0.42} C ${-R * 0.5} ${-R * 0.6} ${R * 0.5} ${-R * 0.6} ${R * 1.02} ${-R * 0.42}`} fill="none" stroke="#ffd45a" strokeWidth={14} strokeLinecap="round" /><path d={`M 0 ${-R * 0.55} C -16 ${-R * 0.85} 16 ${-R * 0.95} 6 ${-R * 0.66}`} fill="#ffd45a" stroke={K} strokeWidth={5} /></>}
        {look.crown === 'double' && <g transform={`translate(0 ${-R * 0.75})`}><path d={`M ${-R * 0.95} ${R * 0.25} L ${-R * 0.95} ${-R * 0.5} L ${-R * 0.35} ${-R * 0.5} L ${-R * 0.35} ${-R * 0.15} L ${R * 0.95} ${-R * 0.15} L ${R * 0.95} ${R * 0.25} Z`} fill="#c8402a" stroke={K} strokeWidth={LW} strokeLinejoin="round" /><path d={`M ${-R * 0.35} ${-R * 0.15} C ${-R * 0.5} ${-R} ${R * 0.1} ${-R * 1.4} ${R * 0.3} ${-R * 1.5} C ${R * 0.55} ${-R * 1.1} ${R * 0.5} ${-R * 0.5} ${R * 0.42} ${-R * 0.15} Z`} fill="#f4eee0" stroke={K} strokeWidth={LW} strokeLinejoin="round" /></g>}
        {soft && (look.hairStyle === 'short' || look.hairStyle === 'bob') && <path d={`M ${-R * 0.7} ${-R * 0.62} C ${-R * 0.35} ${-R * 0.9} ${R * 0.15} ${-R * 0.92} ${R * 0.4} ${-R * 0.78}`} fill="none" stroke={lite(look.hair, 0.4)} strokeWidth={8} strokeLinecap="round" opacity={0.7} />}
        {/* 26.11: головные уборы эпох */}
        {look.hat === 'mortar' && <g><path d={`M ${-R * 0.95} ${-R * 0.55} C ${-R * 0.9} ${-R * 0.95} ${R * 0.9} ${-R * 0.95} ${R * 0.95} ${-R * 0.55} Z`} fill={look.hatC ?? '#2a2430'} stroke={K} strokeWidth={LW} /><path d={`M ${-R * 1.25} ${-R * 0.95} L 0 ${-R * 1.2} L ${R * 1.25} ${-R * 0.95} L 0 ${-R * 0.72} Z`} fill={look.hatC ?? '#2a2430'} stroke={K} strokeWidth={LW} strokeLinejoin="round" /><path d={`M 0 ${-R * 0.96} C ${R * 0.6} ${-R * 0.9} ${R * 0.9} ${-R * 0.6} ${R * 0.95} ${-R * 0.3}`} fill="none" stroke="#d8a030" strokeWidth={6} /><circle cx={R * 0.95} cy={-R * 0.25} r={10} fill="#d8a030" /></g>}
        {look.hat === 'cowboy' && <g><path d={`M ${-R * 1.5} ${-R * 0.5} C ${-R * 1.2} ${-R * 0.3} ${R * 1.2} ${-R * 0.3} ${R * 1.5} ${-R * 0.5} C ${R * 1.1} ${-R * 0.62} ${-R * 1.1} ${-R * 0.62} ${-R * 1.5} ${-R * 0.5} Z`} fill={look.hatC ?? '#8a5a2a'} stroke={K} strokeWidth={LW} /><path d={`M ${-R * 0.75} ${-R * 0.55} C ${-R * 0.85} ${-R * 1.3} ${-R * 0.2} ${-R * 1.25} 0 ${-R * 1.1} C ${R * 0.2} ${-R * 1.25} ${R * 0.85} ${-R * 1.3} ${R * 0.75} ${-R * 0.55} Z`} fill={look.hatC ?? '#8a5a2a'} stroke={K} strokeWidth={LW} /><path d={`M ${-R * 0.75} ${-R * 0.66} C 0 ${-R * 0.74} 0 ${-R * 0.74} ${R * 0.75} ${-R * 0.66}`} fill="none" stroke={dark(look.hatC ?? '#8a5a2a', 0.4)} strokeWidth={12} /></g>}
        {look.hat === 'topknot' && <g><ellipse cx={0} cy={-R * 1.02} rx={R * 0.2} ry={R * 0.16} fill={look.hair} stroke={K} strokeWidth={LW - 2} /><path d={`M ${-R * 0.12} ${-R * 1.12} C ${-R * 0.1} ${-R * 1.35} ${R * 0.3} ${-R * 1.35} ${R * 0.35} ${-R * 1.1}`} fill="none" stroke={look.hair} strokeWidth={16} strokeLinecap="round" /></g>}
        {look.hat === 'feather' && <g><path d={`M ${-R * 1.02} ${-R * 0.38} C ${-R * 0.5} ${-R * 0.58} ${R * 0.5} ${-R * 0.58} ${R * 1.02} ${-R * 0.38}`} fill="none" stroke={look.hatC ?? '#2a8a8a'} strokeWidth={22} strokeLinecap="round" />{[-0.35, 0, 0.35].map((u, i) => { const bx = u * R, by = -R * 0.52, tx = bx + u * R * 0.5, ty = -R * (1.55 + (i === 1 ? 0.25 : 0)); const c = ['#2a9a6a', '#e8b030', '#d8503a'][i]; return <g key={i}><path d={`M ${bx} ${by} C ${bx - 26} ${(by + ty) / 2} ${tx - 22} ${ty + 20} ${tx} ${ty} C ${tx + 22} ${ty + 20} ${bx + 26} ${(by + ty) / 2} ${bx} ${by} Z`} fill={c} stroke={K} strokeWidth={4} /><path d={`M ${bx} ${by} L ${tx} ${ty + 6}`} stroke={dark(c, 0.35)} strokeWidth={3} /></g>; })}</g>}
        {look.hat === 'tophat' && <g><path d={`M ${-R * 1.25} ${-R * 0.55} L ${R * 1.25} ${-R * 0.55} L ${R * 1.2} ${-R * 0.68} L ${-R * 1.2} ${-R * 0.68} Z`} fill={look.hatC ?? '#1e1c24'} stroke={K} strokeWidth={LW} /><path d={`M ${-R * 0.72} ${-R * 0.66} L ${-R * 0.78} ${-R * 1.7} L ${R * 0.78} ${-R * 1.7} L ${R * 0.72} ${-R * 0.66} Z`} fill={look.hatC ?? '#1e1c24'} stroke={K} strokeWidth={LW} strokeLinejoin="round" /><path d={`M ${-R * 0.72} ${-R * 0.85} L ${R * 0.72} ${-R * 0.85}`} stroke="#8a2a2a" strokeWidth={14} /></g>}
        {look.hat === 'bowler' && <g><path d={`M ${-R * 1.15} ${-R * 0.5} C ${-R * 0.6} ${-R * 0.62} ${R * 0.6} ${-R * 0.62} ${R * 1.15} ${-R * 0.5}`} fill="none" stroke={look.hatC ?? '#2a2420'} strokeWidth={20} strokeLinecap="round" /><path d={`M ${-R * 0.8} ${-R * 0.55} C ${-R * 0.85} ${-R * 1.35} ${R * 0.85} ${-R * 1.35} ${R * 0.8} ${-R * 0.55} Z`} fill={look.hatC ?? '#2a2420'} stroke={K} strokeWidth={LW} /></g>}
        {look.hat === 'hood' && <path d={`M ${-R * 1.2} ${R * 0.6} C ${-R * 1.35} ${-R * 1.3} ${R * 1.35} ${-R * 1.3} ${R * 1.2} ${R * 0.6} C ${R * 1.0} ${-R * 0.7} ${-R * 1.0} ${-R * 0.7} ${-R * 1.2} ${R * 0.6} Z`} fill={look.hatC ?? '#5a4a3a'} stroke={K} strokeWidth={LW} />}
        {/* 28.11: вид со спины — затылок закрыт волосами/немесом, лица нет */}
        {back && (look.hairStyle === 'nemes'
          ? <g><path d={`M ${-R * 1.1} ${R * 0.2} C ${-R * 1.2} ${-R * 1.25} ${R * 1.2} ${-R * 1.25} ${R * 1.1} ${R * 0.2} L ${R * 0.3} ${R * 1.3} L ${-R * 0.3} ${R * 1.3} Z`} fill="#e8c040" stroke={K} strokeWidth={LW} strokeLinejoin="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-R * (1.05 - i * 0.12)} ${-R * 0.6 + i * R * 0.4} L ${R * (1.05 - i * 0.12)} ${-R * 0.6 + i * R * 0.4}`} stroke="#3a6ab0" strokeWidth={14} />)}</g>
          : look.hairStyle === 'bald' ? <path d={`M ${-R * 0.5} ${R * 0.5} Q 0 ${R * 0.62} ${R * 0.5} ${R * 0.5}`} fill="none" stroke={skinSh} strokeWidth={8} strokeLinecap="round" />
            : <path d={`M ${-R * 1.06} ${R * (look.hairStyle === 'bob' ? 0.95 : 0.35)} C ${-R * 1.14} ${-R * 1.2} ${R * 1.14} ${-R * 1.2} ${R * 1.06} ${R * (look.hairStyle === 'bob' ? 0.95 : 0.35)} C ${R * 0.6} ${R * (look.hairStyle === 'bob' ? 1.05 : 0.55)} ${-R * 0.6} ${R * (look.hairStyle === 'bob' ? 1.05 : 0.55)} ${-R * 1.06} ${R * (look.hairStyle === 'bob' ? 0.95 : 0.35)} Z`} fill={look.hair} stroke={K} strokeWidth={LW} strokeLinejoin="round" />)}
        {/* 26.11: мягкий вид со спины — блик и прядь на затылке, тень шеи */}
        {soft && back && look.hairStyle !== 'nemes' && look.hairStyle !== 'bald' && <><path d={`M ${-R * 0.6} ${-R * 0.55} C ${-R * 0.2} ${-R * 0.85} ${R * 0.3} ${-R * 0.85} ${R * 0.6} ${-R * 0.5}`} fill="none" stroke={lite(look.hair, 0.35)} strokeWidth={9} strokeLinecap="round" opacity={0.6} />{[-0.4, 0, 0.4].map((u, i) => <path key={`nb${i}`} d={`M ${u * R} ${R * 0.05} C ${u * R + 6} ${R * 0.3} ${u * R - 4} ${R * 0.45} ${u * R + 4} ${R * 0.6}`} fill="none" stroke={dark(look.hair, 0.3)} strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}</>}
        {back && look.hairStyle === 'wreath' && Array.from({length: 9}, (_, i) => { const a = Math.PI * (0.95 + (i / 8) * 1.1); const cx = Math.cos(a) * R * 1.0, cy = Math.sin(a) * R * 0.4 - R * 0.1; return <ellipse key={`wb${i}`} cx={cx} cy={cy} rx={22} ry={12} fill="#6a9a3a" stroke={K} strokeWidth={4} />; })}
        {back && look.crown === 'diadem' && <path d={`M ${-R * 1.02} ${-R * 0.3} C ${-R * 0.5} ${-R * 0.12} ${R * 0.5} ${-R * 0.12} ${R * 1.02} ${-R * 0.3}`} fill="none" stroke="#ffd45a" strokeWidth={16} strokeLinecap="round" />}
        {!back && face !== 'full' && <>
          {face !== 'none' && [-1, 1].map((sd) => { const x = sd * R * 0.34 + gx * 0.6, y = -R * 0.02; return blink ? <path key={`e${sd}`} d={`M ${x - 9} ${y} L ${x + 9} ${y}`} stroke={K} strokeWidth={5} strokeLinecap="round" /> : <ellipse key={`e${sd}`} cx={x} cy={y} rx={7 + P.wide * 2} ry={8 + P.wide * 4} fill={K} />; })}
          {face === 'stern' && [-1, 1].map((sd) => { const lift = P.brow > 0.5 ? 12 : P.brow < 0 ? -6 : 0; return <path key={`b${sd}`} d={`M ${sd * R * 0.18} ${-R * 0.24 - lift + (P.brow < 0 ? 6 : 0)} L ${sd * R * 0.52} ${-R * 0.27 - lift}`} stroke={heavy ? look.hair : K} strokeWidth={heavy ? 12 : 8} strokeLinecap="round" />; })}
          {face === 'stern' && <path d={`M ${6} ${R * 0.08} L ${16} ${R * 0.3} L ${2} ${R * 0.32}`} fill="none" stroke={mix(look.skin, '#000000', 0.35)} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />}
          {face !== 'none' && P.mouth > 0.5 && <ellipse cx={0} cy={R * 0.58 + P.mouth * 8} rx={9 + P.mouth * 4} ry={6 + P.mouth * 9} fill={K} opacity={0.85} />}
          {look.beard === 'mustache' && <path d={`M -50 ${R * 0.42} C -30 ${R * 0.3} -8 ${R * 0.33} 0 ${R * 0.4} C 8 ${R * 0.33} 30 ${R * 0.3} 50 ${R * 0.42} C 30 ${R * 0.47} 10 ${R * 0.45} 0 ${R * 0.43} C -10 ${R * 0.45} -30 ${R * 0.47} -50 ${R * 0.42} Z`} fill={look.hair} stroke={K} strokeWidth={4} />}
          {look.beard === 'full' && <path d={`M ${-R * 0.92} ${R * 0.05} C ${-R * 0.95} ${R * 0.9} ${-R * 0.4} ${R * 1.35} 0 ${R * 1.45} C ${R * 0.4} ${R * 1.35} ${R * 0.95} ${R * 0.9} ${R * 0.92} ${R * 0.05} C ${R * 0.6} ${R * 0.4} ${-R * 0.6} ${R * 0.4} ${-R * 0.92} ${R * 0.05} Z`} fill={soft ? `url(#${id}hr)` : look.hair} stroke={K} strokeWidth={6} strokeLinejoin="round" />}
          {look.beard === 'stubble' && <path d={`M ${-R * 0.7} ${R * 0.35} C ${-R * 0.5} ${R * 0.95} ${R * 0.5} ${R * 0.95} ${R * 0.7} ${R * 0.35}`} fill={mix(look.skin, '#000000', 0.12)} opacity={0.6} />}
        </>}
        {!back && face === 'full' && <>
        {/* брови — короткие толстые штрихи */}
        {soft
          ? [-1, 1].map((sd) => { const a = sd * R * 0.18, b = sd * R * 0.52, lift = P.brow > 0.5 ? 10 : P.brow < 0 ? -12 : 0, th = heavy ? 9 : 6; return <path key={`br${sd}`} d={`M ${a} ${browY + 2 - lift * 0.3} C ${(a + b) / 2} ${browY - 8 - lift} ${(a + b) / 2} ${browY - 8 - lift} ${b} ${browY + 4} C ${(a + b) / 2} ${browY - 8 - lift + th * 2} ${(a + b) / 2} ${browY - 8 - lift + th * 2} ${a} ${browY + 2 - lift * 0.3 + th} Z`} fill={heavy ? look.hair : K} />; })
          : [-1, 1].map((sd) => <g key={`br${sd}`}>{line(`M ${sd * R * 0.22} ${browY} L ${sd * R * 0.5} ${browY - (P.brow > 0.5 ? 4 : 0)}`, heavy ? 15 : 10)}</g>)}
        {false && soft && [-1, 1].map((sd) => <ellipse key={`bl${sd}`} cx={sd * R * 0.62} cy={R * 0.3} rx={24} ry={13} fill="#ee7a7a" opacity={0.28} />)}
        <Eye sd={-1} /><Eye sd={1} />
        {look.beard === 'mustache' && <path d={`M -56 ${R * 0.42} C -36 ${R * 0.28} -8 ${R * 0.32} 0 ${R * 0.4} C 8 ${R * 0.32} 36 ${R * 0.28} 56 ${R * 0.42} C 34 ${R * 0.48} 10 ${R * 0.46} 0 ${R * 0.44} C -10 ${R * 0.46} -34 ${R * 0.48} -56 ${R * 0.42} Z`} fill={look.hair} stroke={K} strokeWidth={5} />}
        {look.beard === 'full' && (soft
          ? <g><path d={`M ${-R * 0.92} ${R * 0.05} C ${-R * 0.95} ${R * 0.9} ${-R * 0.4} ${R * 1.35} 0 ${R * 1.45} C ${R * 0.4} ${R * 1.35} ${R * 0.95} ${R * 0.9} ${R * 0.92} ${R * 0.05} C ${R * 0.75} ${R * 0.45} ${R * 0.45} ${R * 0.42} ${R * 0.3} ${R * 0.5} C ${R * 0.15} ${R * 0.42} ${-R * 0.15} ${R * 0.42} ${-R * 0.3} ${R * 0.5} C ${-R * 0.45} ${R * 0.42} ${-R * 0.75} ${R * 0.45} ${-R * 0.92} ${R * 0.05} Z`} fill={`url(#${id}hr)`} stroke={K} strokeWidth={6} strokeLinejoin="round" />{[-0.45, 0, 0.45].map((u, i) => <path key={i} d={`M ${u * R} ${R * 0.75} C ${u * R + 6} ${R * 0.95} ${u * R * 0.8} ${R * 1.1} ${u * R * 0.6} ${R * 1.25}`} fill="none" stroke={dark(look.hair, 0.25)} strokeWidth={4} strokeLinecap="round" />)}</g>
          : <path d={`M ${-R * 0.9} ${R * 0.2} C ${-R * 0.85} ${R * 1.0} ${R * 0.85} ${R * 1.0} ${R * 0.9} ${R * 0.2} C ${R * 0.5} ${R * 0.5} ${-R * 0.5} ${R * 0.5} ${-R * 0.9} ${R * 0.2} Z`} fill={look.hair} stroke={K} strokeWidth={6} />)}
        {look.beard === 'stubble' && Array.from({length: 14}, (_, i) => <circle key={i} cx={-50 + (i % 7) * 17} cy={R * 0.55 + Math.floor(i / 7) * 14} r={2.8} fill={mix(look.skin, '#000000', 0.45)} />)}
        {/* рот */}
        {/* 27.11: открытый рот растёт вниз от линии рта (верх всегда ниже носа) */}
        {P.mouth > 0.5
          ? soft ? <g><ellipse cx={0} cy={R * 0.6 + (12 + P.mouth * 18)} rx={16 + P.mouth * 6} ry={12 + P.mouth * 18} fill="#5a1a24" stroke={K} strokeWidth={4} /><ellipse cx={0} cy={R * 0.6 + (22 + P.mouth * 30)} rx={10 + P.mouth * 4} ry={6 + P.mouth * 4} fill="#e8707a" /></g>
            : <ellipse cx={0} cy={R * 0.6 + (12 + P.mouth * 18)} rx={14 + P.mouth * 6} ry={12 + P.mouth * 18} fill={K} />
          : soft && P.mouth <= 0.1 && P.smile > 0.5 ?<path d={`M -22 ${R * 0.58} Q 0 ${R * 0.62 + 8 + P.smile * 16} 22 ${R * 0.58} Q 0 ${R * 0.62 + P.smile * 6} -22 ${R * 0.58} Z`} fill={P.smile > 0.3 ? '#5a1a24' : 'none'} stroke={K} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
          : P.mouth > 0.1 ? <ellipse cx={0} cy={R * 0.6 + 4 + P.mouth * 14} rx={14} ry={4 + P.mouth * 14} fill={K} />
            : line(`M -18 ${R * 0.6} Q 0 ${R * 0.6 + (look.bored ? 0 : 4) + P.smile * 14} 18 ${R * 0.6}`, 7)}
        {/* нос — поверх рта */}
        {look.nose === 'big' && <ellipse cx={4} cy={R * 0.2} rx={30} ry={26} fill={mix(look.skin, '#a85a6a', 0.45)} stroke={K} strokeWidth={6} />}
        {look.nose === 'hook' && <path d={`M -8 ${-R * 0.06} C 6 ${R * 0.16} 36 ${R * 0.3} 22 ${R * 0.42} C 12 ${R * 0.5} -14 ${R * 0.46} -16 ${R * 0.36} C -8 ${R * 0.32} -10 ${R * 0.12} -8 ${-R * 0.06} Z`} fill={mix(look.skin, '#000000', 0.06)} stroke={K} strokeWidth={6} strokeLinejoin="round" />}
        {look.lashes && [-1, 1].map((sd) => <ellipse key={`c${sd}`} cx={sd * R * 0.6} cy={R * 0.28} rx={20} ry={11} fill="#e07a6a" opacity={0.35} />)}
        </>}
      </g>
      {/* ближняя рука, предмет */}
      {hold && <g transform={`translate(${P.hR[0]} ${P.hR[1]})`}>{hold}</g>}
      {line(noodle(shL, P.hL, -1))}
      {line(noodle(shR, P.hR, 1))}
      {[P.hL, P.hR].map((h, i) => <circle key={i} cx={h[0]} cy={h[1]} r={9} fill={K} />)}
     </g>
    </g>
  );
};

/* ---------- персонажи ролика 3 ---------- */
export const RL: Record<string, RLook> = {
  cleo: {skin: '#e6c29a', hair: '#1a1412', cloth: '#f6f0e2', trim: '#d8a030', hairStyle: 'bob', dress: 'gown', lashes: true, crown: 'diadem'},
  worker: {skin: '#d6a274', hair: '#1a1412', cloth: '#f1ead6', trim: '#c9a24a', hairStyle: 'short', dress: 'kilt', beard: 'stubble'},
  worker2: {skin: '#c08a5c', hair: '#1a1412', cloth: '#efe6d2', trim: '#8a6a3a', hairStyle: 'bald', dress: 'kilt', nose: 'big', bored: true},
  caesar: {skin: '#f0d4b4', hair: '#8a7a6a', cloth: '#f4f0e6', trim: '#a83a2a', hairStyle: 'wreath', dress: 'toga', nose: 'hook', bored: true},
  pharaoh: {skin: '#d2a070', hair: '#1a1412', cloth: '#fbf4e2', trim: '#d8a030', hairStyle: 'nemes', dress: 'kilt'},
  hepu: {skin: '#d49866', hair: '#2a1a10', cloth: '#f1ead6', trim: '#c9a24a', hairStyle: 'hepu', dress: 'kilt', nose: 'hook', brows: 'heavy', bored: true, sash: true},
  scribe: {skin: '#d2a070', hair: '#1a1412', cloth: '#f6f0e0', hairStyle: 'bald', dress: 'robe'},
  modern: {skin: '#f2d6b6', hair: '#2a2420', cloth: '#2e3038', trim: '#8a2a1a', hairStyle: 'short', dress: 'suit', nose: 'big'},
};

/* ---------- перевод прежних описаний людей (Look/Act) в новый стиль ---------- */
import type {Look, Act} from '../en02/people';
export const fromLook = (lk: Look, crown?: 'double' | 'nemes' | 'gold'): RLook => {
  if (lk.hepu) return RL.hepu;
  const linen = lk.outfit === 'linen' || lk.outfit === 'bare';
  const fem = lk.sex === 'f';
  const romanish = !!lk.trim && /a83a2a|8a5aa8|7a3a8a|2a4a8a/i.test(lk.trim) && linen;
  const redCoat = /a83a2a|7a2a1e/i.test(lk.coat), blueCoat = /2a4a8a/i.test(lk.coat);
  const dress: RLook['dress'] = !linen ? (redCoat ? 'robe' : 'suit') : fem ? 'gown' : romanish ? 'toga' : lk.long || lk.age === 'elder' ? 'robe' : 'kilt';
  const hair: RLook['hairStyle'] = crown === 'nemes' ? 'nemes' : fem || lk.hairStyle === 'long' || lk.hairStyle === 'braids' ? 'bob' : lk.hairStyle === 'shaggy' && lk.beard === 'long' ? 'curly' : 'short';
  return {
    skin: lk.skin, hair: lk.hair, cloth: lk.coat, clothSh: lk.coatSh, trim: lk.trim !== lk.coat ? lk.trim : lk.beads,
    hairStyle: hair, dress,
    nose: lk.nose === 'long' && !fem ? 'hook' : lk.nose === 'round' && lk.age === 'elder' ? 'big' : 'none',
    beard: lk.beard === 'long' || lk.beard === 'short' ? 'full' : lk.beard === 'stubble' ? 'stubble' : 'none',
    lashes: fem, crown: crown === 'gold' ? 'diadem' : crown === 'double' ? 'double' : null,
    bored: lk.age === 'elder', tie: !linen && !redCoat && !blueCoat,
  };
};
export const fromAct = (a: Act): RAct => (({idle: 'idle', walk: 'walk', talk: 'talk', point: 'point', wave: 'wave', clap: 'clap', dance: 'dance', work: 'work', carry: 'carry', sit: 'sit', scared: 'scared', throw: 'point', hug: 'hold', look: 'look', flute: 'hold', shock: 'shock'} as Record<Act, RAct>)[a] ?? 'idle');
