// Пробный кадр «мультяшная рисовка в коде» (22.11): египтянин Хепу на фоне недостроенной пирамиды.
// 0–45: скучает; 46: шок (глаза, челюсть, руки, брови); 78: надпись «МАМОНТЫ ЕЩЁ ЖИВЫ?!».
// Весь рисунок — SVG; «живой» контур — фильтр boil (смещение шумом, новый seed каждые 4 кадра), бумажное зерно поверх.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../abg/localfonts';
import {BoilFilter} from './boil';

export const HEPU_LEN = 150;

export const INK = '#1d100b';
export const SW = 7;
const SKIN = '#c97a45';
const SKIN_SH = '#97502b';
const SKIN_LT = '#e09a62';
export const HAND_FONT = "'Caveat', cursive";

export const cl =(f: number, a: number, b: number, x: number, y: number, e?: (t: number) => number) =>
  interpolate(f, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

/* ---------- фон ---------- */

const Palm: React.FC<{x: number; y: number; s: number; sway: number}> = ({x, y, s, sway}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 C -4 -30 6 -60 2 -95" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" />
    <path d="M 0 0 C -4 -30 6 -60 2 -95" fill="none" stroke="#5a3a22" strokeWidth={6} strokeLinecap="round" />
    <g transform={`translate(2 -95) rotate(${sway})`}>
      {[-150, -110, -70, -30, 10].map((a, i) => (
        <path key={i} transform={`rotate(${a})`} d="M 0 0 C 18 -10 40 -8 58 6 C 38 2 18 4 0 0 Z" fill="#2f6b4f" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      ))}
    </g>
  </g>
);

const Worker: React.FC<{x: number; y: number; s?: number; ph: number}> = ({x, y, s = 1, ph}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-26} r={5} fill={INK} />
    <path d={`M 0 -21 L ${-3 + Math.sin(ph) * 2} -8 L ${-6 + Math.sin(ph) * 4} 0 M ${-3 + Math.sin(ph) * 2} -8 L ${2 - Math.sin(ph) * 4} 0 M 0 -18 L 8 -24`}
      fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  </g>
);

const Block: React.FC<{x: number; y: number; w: number; h: number; d: number}> = ({x, y, w, h, d}) => (
  <g strokeLinejoin="round" stroke={INK} strokeWidth={5}>
    <path d={`M ${x} ${y} L ${x + d} ${y - d * 0.55} L ${x + w + d} ${y - d * 0.55} L ${x + w} ${y} Z`} fill="#fbe9c2" />
    <path d={`M ${x + w} ${y} L ${x + w + d} ${y - d * 0.55} L ${x + w + d} ${y + h - d * 0.55} L ${x + w} ${y + h} Z`} fill="#c9a26c" />
    <rect x={x} y={y} width={w} height={h} fill="#efd49e" />
    <path d={`M ${x + 12} ${y + h * 0.35} l 26 6 M ${x + w * 0.55} ${y + h * 0.7} l 30 -4`} stroke="#b88f5c" strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const EgyptBackground: React.FC<{f: number}> = ({f}) => {
  const t = f / HEPU_LEN;
  // параллакс: дальние слои двигаются меньше
  const pSky = -6 * t, pFar = -14 * t, pPyr = -22 * t, pFg = -40 * t;
  // пирамида: передняя грань освещена (солнце слева), правая — в тени
  const FL = [220, 800], FR = [860, 822], RB = [1070, 770], TL = [560, 332], TF = [705, 338], TR = [742, 322], TB = [600, 318];
  const lerp = (a: number[], b: number[], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const courses = Array.from({length: 13}, (_, i) => (i + 1) / 14);
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b1a2a" />
          <stop offset="0.42" stopColor="#d4502a" />
          <stop offset="0.72" stopColor="#f59a42" />
          <stop offset="1" stopColor="#ffd27c" />
        </linearGradient>
        <radialGradient id="sunGlow">
          <stop offset="0" stopColor="#fff1b8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffcf73" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-100} y={-100} width={2200} height={1300} fill="url(#sky)" />
      <g transform={`translate(${pSky} 0)`}>
        <circle cx={470} cy={540} r={330} fill="url(#sunGlow)" />
        <circle cx={470} cy={540} r={118} fill="#ffeaa6" />
        {[[180, 210, 300], [980, 150, 420], [1500, 260, 340]].map(([x, y, w], i) => {
          const dx = ((f * (0.4 + i * 0.15)) % 3000);
          return (
            <path key={i} transform={`translate(${x + dx * 0.05} ${y})`}
              d={`M 0 0 C 30 -26 ${w * 0.3} -34 ${w * 0.45} -14 C ${w * 0.6} -40 ${w * 0.9} -30 ${w} 0 Z`}
              fill="#f08a4f" stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={0.9} />
          );
        })}
      </g>
      {/* дальние скалы и Нил */}
      <g transform={`translate(${pFar} 0)`}>
        <path d="M -100 700 L -100 650 C 120 620 260 660 420 640 C 600 615 800 650 1000 632 C 1250 610 1500 655 1700 628 C 1850 610 2000 640 2100 630 L 2100 700 Z"
          fill="#d98a4c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 1200 700 C 1300 660 1500 650 1700 640 C 1850 634 2000 645 2100 640 L 2100 700 Z" fill="#b96a3a" />
        <rect x={-100} y={698} width={2300} height={40} fill="#2c7f7d" stroke={INK} strokeWidth={5} />
        {Array.from({length: 14}, (_, i) => {
          const x = (i * 157 + f * 1.2) % 2100 - 100;
          return <path key={i} d={`M ${x} ${712 + (i % 3) * 8} l 40 0`} stroke="#8fd1c2" strokeWidth={3} strokeLinecap="round" />;
        })}
        {[[1150, 700, 0.9], [1230, 702, 1.1], [1320, 699, 0.8], [1460, 701, 1.05], [1560, 700, 0.85], [1700, 702, 1.15], [1820, 700, 0.9], [60, 701, 0.9], [140, 700, 1.1]].map(([x, y, s], i) => (
          <Palm key={i} x={x} y={y} s={s} sway={Math.sin(f / 18 + i) * 4} />
        ))}
      </g>
      {/* пирамида */}
      <g transform={`translate(${pPyr} 0)`} strokeLinejoin="round">
        <path d={`M ${FL} L ${FR} L ${TF} L ${TL} Z`} fill="#f0c07a" stroke={INK} strokeWidth={SW} />
        <path d={`M ${FR} L ${RB} L ${TR} L ${TF} Z`} fill="#c4824a" stroke={INK} strokeWidth={SW} />
        <path d={`M ${TL} L ${TF} L ${TR} L ${TB} Z`} fill="#f7d99d" stroke={INK} strokeWidth={5} />
        {courses.map((k, i) => {
          const a = lerp(FL, TL, k), b = lerp(FR, TF, k), c = lerp(RB, TR, k);
          return (
            <g key={i}>
              <path d={`M ${a} L ${b}`} stroke="#b9854a" strokeWidth={3} />
              <path d={`M ${b} L ${c}`} stroke="#8f5a30" strokeWidth={3} />
            </g>
          );
        })}
        {/* рамп из сырцового кирпича */}
        <path d="M 236 806 L 336 808 L 646 342 L 606 338 Z" fill="#9c5a33" stroke={INK} strokeWidth={SW} />
        {Array.from({length: 11}, (_, i) => {
          const k = (i + 1) / 12;
          const a = lerp([236, 806], [606, 338], k), b = lerp([336, 808], [646, 342], k);
          return <path key={i} d={`M ${a} L ${b}`} stroke="#6e3a1e" strokeWidth={3} />;
        })}
        {/* леса наверху */}
        <g stroke={INK} strokeWidth={6} strokeLinecap="round">
          <path d="M 585 332 L 585 262 M 690 336 L 690 258 M 735 322 L 735 270 M 575 270 L 745 262" />
          <path d="M 585 332 L 585 262 M 690 336 L 690 258 M 735 322 L 735 270 M 575 270 L 745 262" stroke="#8a5a2e" strokeWidth={3} />
        </g>
        {/* рабочие ползут по рампу */}
        {Array.from({length: 7}, (_, i) => {
          const k = ((i / 7 + f / 900) % 1) * 0.9 + 0.04;
          const [x, y] = lerp([290, 800], [628, 342], k);
          return <Worker key={i} x={x} y={y} s={0.9 - k * 0.35} ph={f / 4 + i} />;
        })}
        <Worker x={640} y={334} s={0.6} ph={f / 5} />
        <Worker x={700} y={337} s={0.6} ph={f / 5 + 2} />
      </g>
      {/* передний план: песок и блоки */}
      <g transform={`translate(${pFg} 0)`}>
        <path d="M -100 1200 L -100 850 C 200 820 420 870 700 846 C 1000 822 1300 868 1600 842 C 1800 826 1950 846 2100 838 L 2100 1200 Z"
          fill="#eeb466" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -100 1200 L -100 960 C 200 930 380 990 640 980 C 760 976 860 1010 980 1200 Z" fill="#d79a55" />
        {[[120, 900], [520, 925], [860, 905], [1500, 930], [300, 1040], [760, 1060]].map(([x, y], i) => (
          <path key={i} d={`M ${x} ${y} q 40 -12 80 0`} fill="none" stroke="#b87a3e" strokeWidth={4} strokeLinecap="round" />
        ))}
        <Block x={620} y={880} w={150} h={90} d={46} />
        <Block x={745} y={925} w={120} h={80} d={40} />
      </g>
    </g>
  );
};

/* ---------- табличка с датой ---------- */

// табличка падает и втыкается в песок: стоит на слое земли (ground — его сдвиг параллакса), стук в момент удара (landAt — настоящий кадр)
const Sign: React.FC<{f: number; fps: number; text: string; ground: number; landAt: number}> = ({f, fps, text, ground, landAt}) => {
  const s = spring({frame: f - 6, fps, config: {damping: 8, stiffness: 140, mass: 0.9}});
  const y = (1 - s) * -760;
  const rot = -7 + Math.sin(Math.max(0, f - 6) / 3) * 3 * Math.exp(-Math.max(0, f - 6) / 12);
  return (
    <g transform={`translate(${330 + ground} ${y})`}>
      {landAt >= 0 && <Sequence from={landAt} durationInFrames={40} layout="none"><Audio src={staticFile('sfx/toon/thud.wav')} volume={0.32} /></Sequence>}
      <path d="M -16 1100 L -12 760 L 14 760 L 18 1100 Z" fill="#8a5426" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={`translate(0 770) rotate(${rot})`}>
        <path d="M -190 -64 L 186 -72 L 194 52 L -184 60 Z" fill="#b97a3e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -170 -30 C -60 -36 60 -26 170 -34 M -160 30 C -40 24 80 34 175 26" fill="none" stroke="#8d5428" strokeWidth={4} strokeLinecap="round" />
        <circle cx={-168} cy={-48} r={6} fill={INK} />
        <circle cx={170} cy={-54} r={6} fill={INK} />
        <text x={2} y={24} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={84} fill="#2a1408">{text}</text>
      </g>
    </g>
  );
};

/* ---------- Хепу ---------- */

const Limb: React.FC<{len: number; w: number}> = ({len, w}) => (
  <g strokeLinecap="round">
    <line x1={0} y1={0} x2={0} y2={len} stroke={INK} strokeWidth={w + SW * 2} />
    <line x1={0} y1={0} x2={0} y2={len} stroke={SKIN} strokeWidth={w} />
    <line x1={w * 0.26} y1={6} x2={w * 0.26} y2={len - 6} stroke={SKIN_SH} strokeWidth={w * 0.4} />
  </g>
);

const Hand: React.FC = () => (
  <g stroke={INK} strokeWidth={SW} strokeLinejoin="round">
    <ellipse cx={-30} cy={-6} rx={18} ry={30} transform="rotate(-25 -30 -6)" fill={SKIN} />
    <ellipse cx={0} cy={18} rx={42} ry={50} fill={SKIN} />
    <path d="M 18 -14 C 34 0 36 30 22 50" fill="none" stroke={SKIN_SH} strokeWidth={10} strokeLinecap="round" />
  </g>
);

// рука: up — поворот плеча, fore — поворот локтя (в градусах, + = наружу).
// Рисуется одной ломаной: сначала весь контур, потом заливка — без колец на суставах.
const Arm: React.FC<{x: number; y: number; side: 1 | -1; up: number; fore: number; sleeve?: string; hold?: React.ReactNode; holdName?: string}> = ({x, y, side, up, fore, sleeve, hold, holdName}) => {
  const dir = (deg: number, len: number) => {
    const r = (deg * Math.PI) / 180;
    return [-Math.sin(r) * len, Math.cos(r) * len];
  };
  const e = dir(up, 225);
  const hd = dir(up + fore, 200);
  const h = [e[0] + hd[0], e[1] + hd[1]];
  const d = `M 0 0 L ${e[0]} ${e[1]} L ${h[0]} ${h[1]}`;
  const handRot = up + fore;
  return (
    <g transform={`translate(${x} ${y}) scale(${side} 1)`} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={d} stroke={INK} strokeWidth={(sleeve ? 70 : 54) + SW * 2} />
      <path d={d} stroke={sleeve ?? SKIN} strokeWidth={sleeve ? 70 : 54} />
      {!sleeve && <path d={`M ${e[0] * 0.15} ${e[1] * 0.15} L ${e[0] * 0.85} ${e[1] * 0.85}`} stroke={SKIN_LT} strokeWidth={10} opacity={0.7} />}
      {sleeve && <path d={`M ${h[0] - hd[0] * 0.08} ${h[1] - hd[1] * 0.08} L ${h[0]} ${h[1]}`} stroke="#f1e4c8" strokeWidth={84} />}
      <g transform={`translate(${h[0] + hd[0] * 0.12} ${h[1] + hd[1] * 0.12}) rotate(${handRot})`}>
        <Hand />
        {hold && <g data-qa-held={holdName ?? 'item'} transform={`scale(${side} 1)`}>{hold}</g>}
      </g>
    </g>
  );
};

export const Eye: React.FC<{id: string; cx: number; cy: number; r: number; lid: number; px: number; py: number; pr: number; lidFill?: string; sw?: number}> = ({id, cx, cy, r, lid, px, py, pr, lidFill = SKIN, sw = SW}) => {
  const ly = cy - r + 2 * r * lid;
  return (
    <g>
      <defs>
        <clipPath id={id}><circle cx={cx} cy={cy} r={r} /></clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill="#fff8ea" />
      <g clipPath={`url(#${id})`}>
        <path d={`M ${cx - r} ${cy + r * 0.55} Q ${cx} ${cy + r * 1.05} ${cx + r} ${cy + r * 0.55} L ${cx + r} ${cy + r} L ${cx - r} ${cy + r} Z`} fill="#ecdcc0" />
        <circle cx={cx + px} cy={cy + py} r={pr} fill={INK} />
        {lid > 0.01 && (
          <path d={`M ${cx - r - 8} ${cy - r - 8} L ${cx + r + 8} ${cy - r - 8} L ${cx + r + 8} ${ly} Q ${cx} ${ly + 16} ${cx - r - 8} ${ly} Z`}
            fill={lidFill} stroke={INK} strokeWidth={sw} />
        )}
      </g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INK} strokeWidth={sw} />
    </g>
  );
};

// голова одним контуром: при открытом рте вытягивается вниз (челюсть уезжает на jaw)
const headPath = (j: number) =>
  `M -150 -640 C -176 -780 -168 -940 -40 -982 C 46 -1010 150 -964 164 -840 C 172 -760 166 -690 150 -640 ` +
  `L 141 ${-646 + j} C 146 ${-575 + j} 92 ${-518 + j} 5 ${-516 + j} C -82 ${-518 + j} -142 ${-575 + j} -136 ${-646 + j} Z`;

// outfit: 'egypt' — рабочий с верёвкой (ролик 1), 'fur' — охотник ледникового периода в парке с капюшоном.
// shiver — дрожь от холода (0..1), mood: 'bored' (по умолчанию), 'happy' (улыбка, глаза открыты).
// 25.11 (ролик 2): act — действие (руки, рот, взгляд), legs — ноги и походка (walk — скорость шага, 0 = стоит),
// shockStyle — разные реакции шока ('cheeks' руки к щекам, 'wide' руки в стороны, 'jaw' только лицо),
// регулярное моргание с seed, look — взгляд влево/вправо, puff — пар изо рта на морозе.
const FUR = '#8a6238', FUR_SH = '#654324', FUR_LT = '#f1e4c8';
export type HepuAct = 'idle' | 'shiver' | 'warmHands' | 'wave' | 'point' | 'laugh' | 'think' | 'talk' | 'eat' | 'cheer' | 'carry' | 'shrug';
const lerpN = (a: number, b: number, k: number) => a + (b - a) * k;

// пары [плечо, локоть] для левой (экранной) и правой руки
const armsFor = (act: HepuAct, f: number, w: number, walking: boolean): [number, number, number, number] => {
  const s = Math.sin;
  switch (act) {
    case 'shiver': return [-28, -112 + s(f * 1.3) * 4, -28, -112 - s(f * 1.3) * 4];
    case 'warmHands': return [-12, -98 + s(f / 2.2) * 10, -12, -98 - s(f / 2.2) * 10];
    case 'wave': return [8 + s(f / 16) * 2, -6, 148, 18 + s(f / 3.5) * 26];
    case 'point': return [8 + s(f / 16) * 2, -6, 96, -8];
    case 'laugh': return [-14 + s(f / 3) * 4, -86, -14 - s(f / 3) * 4, -86];
    case 'think': return [-20, -100, -22 + s(f / 20) * 2, -96];
    case 'talk': return [26 + s(f / 7) * 14, 34 + s(f / 5) * 22, 32 + s(f / 6 + 1) * 16, 40 + s(f / 4.5) * 20];
    case 'eat': { const k = (s(f / 6) + 1) / 2; return [8, -6, lerpN(-10, -22, k), lerpN(-90, -150, k)]; }
    case 'cheer': return [150 + s(f / 5) * 10, 12, 150 - s(f / 5) * 10, 12];
    case 'carry': return [-6, -72, -6, -72];
    case 'shrug': { const k = (s(f / 12) + 1) / 2; return [40 + 20 * k, 70, 40 + 20 * k, 70]; }
    default: return walking ? [10 + s(w) * 22, -10, 10 - s(w) * 22, -10] : [10 + s(f / 16) * 2, -6, 10 + s(f / 17) * 2, -6];
  }
};

// нога (версия 3): IK от бедра к лодыжке, ступня ставится на землю; сапог плоский в опоре, носок чуть клонится в переносе
export const HEPU_WALK = {stride: 170, T: 28, stance: 0.6};
export const HEPU_WALK_SPEED = HEPU_WALK.stride / (HEPU_WALK.stance * HEPU_WALK.T);
const smoothK = (k: number) => k * k * (3 - 2 * k);
const hepuFoot = (p: number): [number, number, number] => {
  const q = ((p % 1) + 1) % 1, st = HEPU_WALK.stance, S = HEPU_WALK.stride;
  if (q < st) return [S / 2 - (q / st) * S, 0, 0];
  const u = (q - st) / (1 - st);
  return [-S / 2 + smoothK(u) * S, -52 * Math.sin(Math.PI * u), -14 * Math.sin(Math.PI * u)];
};
const ik2 = (A: number[], B: number[], l1: number, l2: number, dir: number) => {
  const dx = B[0] - A[0], dy = B[1] - A[1], dd = Math.hypot(dx, dy) || 1e-3;
  const d = Math.min(dd, l1 + l2 - 0.5);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const ux = dx / dd, uy = dy / dd;
  return [A[0] + a * ux + dir * h * uy, A[1] + a * uy - dir * h * ux];
};
// гладкий контур «колбаски» вдоль кости с разной толщиной
const taperD = (pts: number[][], ws: number[]) => {
  const n = pts.length, L: number[][] = [], R: number[][] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const d = Math.hypot(tx, ty) || 1; tx /= d; ty /= d;
    L.push([pts[i][0] - ty * ws[i] / 2, pts[i][1] + tx * ws[i] / 2]); R.push([pts[i][0] + ty * ws[i] / 2, pts[i][1] - tx * ws[i] / 2]);
  }
  const sm = (P: number[][]) => { let s = ''; for (let i = 1; i < P.length - 1; i++) s += ` Q ${P[i][0]} ${P[i][1]} ${(P[i][0] + P[i + 1][0]) / 2} ${(P[i][1] + P[i + 1][1]) / 2}`; return s + ` L ${P[P.length - 1][0]} ${P[P.length - 1][1]}`; };
  const R2 = [...R].reverse();
  return `M ${L[0][0]} ${L[0][1]}${sm(L)} L ${R2[0][0]} ${R2[0][1]}${sm(R2)} Z`;
};
const Leg: React.FC<{hip: number[]; sole: number[]; rot: number; dir: number; color: string; boot: string; trim: string; side: string}> = ({hip, sole, rot, dir, color, boot, trim, side}) => {
  const ank = [sole[0], sole[1] - 36];
  const knee = ik2(hip, ank, 210, 190, dir);
  // сужающаяся нога (бедро → колено → икра → щиколотка) и сапог — общий контур, без «трубки»
  const al = (a: number[], b: number[], k: number) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const legD = taperD([hip, al(hip, knee, 0.5), knee, al(knee, ank, 0.33), al(knee, ank, 0.8), ank], [118, 110, 84, 96, 78, 68]);
  const bootTf = `translate(${sole[0]} ${sole[1]}) rotate(${rot} 0 -36)`;
  const BOOT = 'M -66 -56 L 60 -56 C 100 -52 124 -22 120 4 L -70 4 C -78 -20 -76 -42 -66 -56 Z';
  return (
    <g strokeLinejoin="round">
      <path d={legD} fill={INK} stroke={INK} strokeWidth={SW * 2} />
      <path d={BOOT} transform={bootTf} fill={INK} stroke={INK} strokeWidth={SW * 2} />
      <path d={legD} fill={color} />
      <path d={BOOT} transform={bootTf} fill={boot} />
      <path d={`M ${knee[0] - 22} ${knee[1] - 6} q 22 14 44 0`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.35} />
      <g transform={bootTf}>
        <path d="M -72 -58 L 66 -58" stroke={trim} strokeWidth={22} />
        <path d="M -72 -58 L 66 -58" stroke={INK} strokeWidth={3} strokeDasharray="10 12" />
      </g>
      <rect data-qa-foot={side} x={sole[0] - 3} y={sole[1] - 3} width={6} height={6} fill="none" stroke="none" />
    </g>
  );
};

export const Hepu: React.FC<{f: number; fps: number; shockAt: number; closeAt?: number; outfit?: 'egypt' | 'fur'; shiver?: number; mood?: 'bored' | 'happy';
  act?: HepuAct; legs?: boolean; walk?: number; shockStyle?: 'cheeks' | 'wide' | 'jaw'; look?: number; puff?: boolean; seed?: number; shockLen?: number; hold?: React.ReactNode; holdName?: string; headOnly?: boolean}> = ({
  f, fps, shockAt, closeAt, outfit = 'egypt', shiver = 0, mood = 'bored', act, legs = false, walk = 0, shockStyle = 'cheeks', look, puff = false, seed = 0, shockLen, hold, holdName, headOnly = false}) => {
  const fur = outfit === 'fur';
  const happy = mood === 'happy' || act === 'cheer' || act === 'laugh';
  const v2 = act !== undefined || legs;   // новый режим (ролик 2+)
  const SHOCK = shockAt;
  // shockLen: через сколько кадров шок проходит (плавно), иначе держится до конца сцены
  const relax = shockLen === undefined ? 1 : cl(f, SHOCK + shockLen, SHOCK + shockLen + 10, 1, 0);
  const sp = spring({frame: f - SHOCK, fps, config: {damping: 8, stiffness: 190, mass: 0.75}}) * relax;
  const shocked = f >= SHOCK && relax > 0.05;
  const after = Math.max(0, f - SHOCK);
  const A: HepuAct = act ?? (shiver > 0.3 ? 'shiver' : 'idle');
  const walking = legs && walk > 0;
  const wp = f / HEPU_WALK.T + seed * 0.13;            // фаза шага
  const w = 2 * Math.PI * wp;

  // дыхание, моргание
  const breath = Math.sin(f / 14) * (shocked ? 0.3 : 1);
  const bl = (a: number) => (f >= a && f <= a + 6 ? Math.sin(((f - a) / 6) * Math.PI) : 0);
  const period = 92 + ((seed * 37) % 41);
  const blink = v2 ? bl(f - ((f + seed * 13) % period) + period - 7) : bl(24) + (SHOCK > 100 ? bl(82) : 0);
  const antic = cl(f, SHOCK - 8, SHOCK, 0, 1, Easing.inOut(Easing.quad)) * (shocked ? 0 : 1);
  const lid0 = happy ? 0.12 : v2 ? 0.3 : 0.46;
  const laughClose = A === 'laugh' ? 1 : 0;
  const lid = laughClose ? 0.96 : shocked && shockStyle !== 'jaw' || shocked ? Math.max(0, lid0 * (1 - sp * 1.4)) + blink * (shocked ? 0 : 0.8) : Math.min(1, lid0 + blink * 0.8 + antic * 0.12);

  const eyeR = 56 * (0.96 + 0.32 * sp);
  const pr = 10 - 4.5 * sp;
  const jit = (k: number) => (shocked ? (random(`j${k}-${Math.floor(f / 2)}`) - 0.5) * 4 : 0);
  const lookX = look !== undefined ? look * 16 : A === 'think' ? 10 : -16 + Math.sin(f / 30) * 3;
  // взгляд: саккады — глаза перескакивают в новую точку раз в 1,5–2,5 с
  const sacPer = 46 + (seed * 17) % 27, sacK = Math.floor((f + seed * 11) / sacPer), sacU = smoothK(Math.min(1, ((f + seed * 11) % sacPer) / 3));
  const sacA = random(`sac${seed}-${sacK}`) * 2 - 1, sacB = random(`sac${seed}-${sacK - 1}`) * 2 - 1;
  const sac = (sacB + (sacA - sacB) * sacU) * (look !== undefined ? 5 : 12);
  const px = shocked ? jit(1) : v2 ? lookX + sac : -16 + Math.sin(f / 30) * 3;
  const py = shocked ? jit(2) : A === 'think' ? -14 : 10;

  const shut = closeAt === undefined ? 1 : cl(f, closeAt, closeAt + 5, 1, 0);
  const talkJaw = A === 'talk' ? Math.max(0, Math.sin(f / 2.6)) * 30 : A === 'eat' ? Math.max(0, Math.sin(f / 3)) * 22 : A === 'laugh' ? 34 + Math.sin(f / 2.5) * 8 : A === 'cheer' ? 26 : 0;
  const jaw = Math.max(talkJaw, (118 * sp + (after > 12 ? Math.sin(f * 1.4) * 5 : 0)) * shut);
  const mouthW = 44 + jaw * 0.06;
  const mouthB = -585 + jaw * 0.95;
  const mouthD = `M ${-mouthW} -596 Q 0 ${happy && !shocked ? -580 : -630} ${mouthW} -596 C ${mouthW + 14} ${-596 + (mouthB + 596) * 0.55} ${mouthW * 0.75} ${mouthB} 0 ${mouthB} ` +
    `C ${-mouthW * 0.75} ${mouthB} ${-mouthW - 14} ${-596 + (mouthB + 596) * 0.55} ${-mouthW} -596 Z`;
  const browLift = A === 'think' ? 1 : 0;
  const browY = -846 - 34 * sp + antic * 6 - (happy ? 10 : 0);
  const arch = 6 + 26 * sp;
  const laughBob = A === 'laugh' ? Math.abs(Math.sin(f / 3)) * 10 : 0;
  const walkBob = walking ? 6 + 10 * Math.cos(2 * w) : 0;   // таз ниже всего в момент постановки ноги
  const headY = antic * 10 - 26 * sp + breath * 2 + laughBob;
  const headRot = (v2 && shocked && shockStyle === 'wide' ? 6 * sp : -4 * sp) + (shocked ? 0 : Math.sin(f / 22 + seed) * 1.5) + (A === 'think' ? 6 : 0) + (A === 'laugh' ? Math.sin(f / 4) * 3 : 0);
  // дрожь: плавная (синус), а не случайные рывки
  const shiverAmt = A === 'shiver' ? Math.max(shiver, 0.6) : shiver;
  const tremble = (shocked && after > 8 && !v2 ? (random(`t${Math.floor(f / 2)}`) - 0.5) * 3 : 0) + (v2 ? Math.sin(f * 1.9) * 3.2 * shiverAmt : (random(`sv${f}`) - 0.5) * 9 * shiver);

  // руки: действие + реакция шока
  const base = armsFor(A, f, w, walking);
  const shockArms: [number, number, number, number] = shockStyle === 'wide' ? [70, 26, 70, 26] : [126, 124, 121, 121];
  const k = shocked && shockStyle !== 'jaw' ? Math.min(1, sp) : 0;
  const [upL, foreL, upR, foreR] = v2
    ? [lerpN(base[0], shockArms[0], k), lerpN(base[1], shockArms[1], k), lerpN(base[2], shockArms[2], k), lerpN(base[3], shockArms[3], k)]
    : [10 + 116 * sp + (shocked ? 0 : Math.sin(f / 16) * 2), -6 + 130 * sp, (10 + 116 * sp + (shocked ? 0 : Math.sin(f / 16) * 2)) * 0.96, (-6 + 130 * sp) * 0.98];
  const cheerDip = A === 'cheer' && legs ? Math.abs(Math.sin(f / 5)) * 40 : 0;
  const bodyY = walkBob + cheerDip + (A === 'laugh' ? laughBob * 0.5 : 0);

  // ноги
  const pants = fur ? FUR_SH : SKIN, boot = fur ? '#4a3020' : '#8a5426', trim = fur ? FUR_LT : '#d6ac62';
  // ступни: в ходьбе — цикл с опорой, стоя — под бёдрами; таз опускается — колени сгибаются сами (IK)
  const [fxL, fyL, frL] = walking ? hepuFoot(wp) : [0, 0, 0];
  const [fxR, fyR, frR] = walking ? hepuFoot(wp + 0.5) : [0, 0, 0];
  const soleL = walking ? [fxL - 14, 448 + fyL] : [-110, 448], soleR = walking ? [fxR + 14, 448 + fyR] : [110, 448];
  const hw = walking ? 44 : 100;   // в шаге ноги идут под телом, а не врастопырку
  const hipL = [-hw, 30 + bodyY], hipR = [hw, 30 + bodyY];

  const drops = [[-130, -880, -9, -13], [140, -870, 10, -15], [-160, -760, -12, -6]];

  return (
    <g data-qa-char={`hepu${seed}`} data-qa-act={walking ? 'walk' : A}>
      {legs && !headOnly && (
        <g>
          <ellipse cx={0} cy={448} rx={240} ry={26} fill="#000" opacity={0.15} />
          <Leg hip={hipL} sole={soleL} rot={frL} dir={walking ? 1 : -1} color={pants} boot={boot} trim={trim} side="L" />
          <Leg hip={hipR} sole={soleR} rot={frR} dir={1} color={fur ? FUR : SKIN_SH} boot={boot} trim={trim} side="R" />
          {!fur && <path d="M -236 0 L 236 0 L 220 120 L -220 120 Z" fill="#f3ead2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" transform={`translate(0 ${bodyY})`} />}
        </g>
      )}
      <g transform={`translate(${tremble} ${bodyY})`}>
      {/* шея и тело */}
      {!headOnly && <g transform={`translate(0 ${breath * 2}) scale(1 ${1 + breath * 0.006})`}>
        <path d="M -58 -480 L -52 -650 L 54 -650 L 62 -480 Z" fill={SKIN} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 22 -480 L 26 -640 L 54 -640 L 62 -480 Z" fill={SKIN_SH} />
        <path d="M -232 40 C -244 -150 -252 -300 -204 -420 C -172 -470 -92 -492 -40 -500 L 50 -500 C 112 -492 182 -470 212 -420 C 252 -320 244 -150 238 40 Z"
          fill={SKIN} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 120 -480 C 190 -450 230 -360 236 -220 C 240 -120 236 -40 236 40 L 150 40 C 175 -80 180 -260 120 -480 Z" fill={SKIN_SH} />
        <path d="M -150 -440 C -100 -420 -60 -430 -20 -460 M 30 -460 C 70 -430 110 -420 160 -442" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <g key={i} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.7}>
            <path d={`M ${-150 + i * 6} ${-300 + i * 55} q 50 18 95 2`} />
            <path d={`M ${55 - i * 4} ${-298 + i * 55} q 45 14 92 -6`} />
          </g>
        ))}
        {!fur && <>
          {/* верёвка через плечо */}
          <path d="M -170 -470 C -60 -330 80 -150 210 10" fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" />
          <path d="M -170 -470 C -60 -330 80 -150 210 10" fill="none" stroke="#d6ac62" strokeWidth={34} strokeLinecap="round" />
          <path d="M -170 -470 C -60 -330 80 -150 210 10" fill="none" stroke="#9b7235" strokeWidth={34} strokeDasharray="6 22" />
        </>}
        {fur && <>
          {/* меховая парка: тело, тень, клочки меха, светлая опушка, шнуровка, пояс с бусами */}
          <path d="M -262 60 C -276 -150 -280 -310 -228 -430 C -190 -486 -100 -512 -40 -518 L 50 -518 C 118 -510 204 -486 240 -430 C 284 -320 274 -150 268 60 Z"
            fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M 130 -500 C 210 -460 256 -360 262 -220 C 266 -120 262 -40 262 60 L 160 60 C 190 -80 196 -270 130 -500 Z" fill={FUR_SH} />
          {Array.from({length: 14}, (_, i) => (
            <path key={i} d={`M ${-200 + (i % 5) * 92 + (Math.floor(i / 5) % 2) * 40} ${-380 + Math.floor(i / 5) * 130} q 14 22 2 44`} fill="none" stroke={FUR_SH} strokeWidth={9} strokeLinecap="round" />
          ))}
          <path d="M -6 -500 L 0 40" stroke={INK} strokeWidth={8} />
          {[-420, -330, -240].map((y, i) => <path key={i} d={`M -26 ${y} L 26 ${y + 22} M 26 ${y} L -26 ${y + 22}`} stroke="#d6ac62" strokeWidth={8} strokeLinecap="round" />)}
          <path d="M -270 -110 C -100 -84 100 -84 272 -110 L 272 -70 C 100 -44 -100 -44 -270 -70 Z" fill="#5a3a22" stroke={INK} strokeWidth={6} />
          {[-180, -120, -60, 60, 120, 180].map((x, i) => <circle key={i} cx={x} cy={-66 + Math.abs(x) * 0.06} r={11} fill={['#d9472b', '#f2d36a', '#3f9aa6'][i % 3]} stroke={INK} strokeWidth={4} />)}
          {Array.from({length: 12}, (_, i) => <path key={`h${i}`} d={`M ${-250 + i * 45} 56 l 10 26 l 12 -26`} fill={FUR_LT} stroke={INK} strokeWidth={4} strokeLinejoin="round" />)}
          <path d="M -150 -500 C -80 -440 80 -440 160 -500 C 130 -560 -120 -560 -150 -500 Z" fill={FUR_LT} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        </>}
      </g>}

      {/* капюшон за головой */}
      {fur && (
        <g transform={`translate(0 ${headY}) rotate(${headRot} 0 -600)`}>
          <path d="M -236 -560 C -280 -760 -230 -1050 0 -1080 C 230 -1050 282 -760 238 -560 C 160 -520 -160 -520 -236 -560 Z" fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M 120 -1040 C 220 -980 270 -820 238 -560 C 210 -548 180 -540 160 -536 C 200 -700 190 -900 120 -1040 Z" fill={FUR_SH} />
          {/* мягкая меховая опушка вместо «иголок» */}
          {Array.from({length: 15}, (_, i) => {
            const a = Math.PI * (0.03 + 0.94 * (i / 14));
            const x = -Math.cos(a) * 238, y = -800 - Math.sin(a) * 262;
            return <circle key={i} cx={x} cy={y} r={30} fill={FUR_LT} stroke={INK} strokeWidth={5} />;
          })}
        </g>
      )}

      {/* голова */}
      <g transform={`translate(0 ${headY}) rotate(${headRot} 0 -600)`}>
        <ellipse cx={-154} cy={-730} rx={30} ry={48} fill={SKIN} stroke={INK} strokeWidth={SW} />
        <ellipse cx={158} cy={-730} rx={30} ry={48} fill={SKIN_SH} stroke={INK} strokeWidth={SW} />
        <defs>
          <clipPath id={`hHead${seed}`}><path d={headPath(jaw)} /></clipPath>
          <clipPath id={`hMouth${seed}`}><path d={mouthD} /></clipPath>
        </defs>
        <path d={headPath(jaw)} fill={SKIN} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <g clipPath={`url(#hHead${seed})`}>
          <path d={`M 100 -1020 L 100 -960 C 165 -860 172 -700 150 -640 L 141 ${-646 + jaw} C 146 ${-575 + jaw} 118 ${-530 + jaw} 64 ${-506 + jaw} L 230 ${-480 + jaw} L 230 -960 Z`} fill={SKIN_SH} />
          <ellipse cx={-105} cy={-690} rx={34} ry={18} fill={fur ? '#e07a6a' : SKIN_LT} opacity={fur ? 0.45 : 0.6} />
          {[[-60, -540], [-35, -528], [-5, -522], [28, -528], [55, -540], [-78, -560], [76, -560]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y + jaw} r={3.2} fill={INK} opacity={0.55} />
          ))}
        </g>
        <path d={headPath(jaw)} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {/* рот */}
        {jaw < 8 ? (
          happy
            ? <path d="M -70 -604 Q 0 -540 72 -600 Q 0 -566 -70 -604 Z" fill="#4a0d14" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            : A === 'shiver' || shiver > 0.3
              ? <g><path d="M -60 -606 L 62 -604 L 60 -574 L -58 -576 Z" fill="#fff6dc" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={`M -60 ${-590 + Math.sin(f * 1.9) * 3} L 60 ${-589 + Math.sin(f * 1.9) * 3}`} stroke={INK} strokeWidth={4} />{[-30, 0, 30].map((x) => <path key={x} d={`M ${x} -604 L ${x} -576`} stroke={INK} strokeWidth={3} />)}</g>
              : A === 'think'
                ? <path d="M -40 -592 Q 10 -600 56 -584" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
                : <path d="M -62 -588 Q 0 -602 64 -582" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        ) : (
          <g>
            <path d={mouthD} fill="#4a0d14" />
            <g clipPath={`url(#hMouth${seed})`}>
              <ellipse cx={12} cy={mouthB - 6} rx={mouthW * 0.72} ry={30} fill="#d24f5c" stroke={INK} strokeWidth={5} />
              <g stroke={INK} strokeWidth={5} strokeLinejoin="round" fill="#fff6dc">
                <path d="M -40 -625 L -40 -582 L -4 -582 L -4 -625 Z" />
                <path d="M 6 -625 L 6 -580 L 40 -584 L 40 -625 Z" />
              </g>
            </g>
            <path d={mouthD} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          </g>
        )}
        {/* волосы */}
        <path d="M -162 -790 C -182 -930 -100 -1014 -4 -1014 C 104 -1012 178 -930 166 -792 L 150 -836 L 146 -900 L 118 -924 L 96 -906 L 70 -944 L 38 -922 L 6 -950 L -26 -926 L -60 -946 L -92 -922 L -122 -938 L -146 -892 L -150 -830 Z"
          fill="#24140f" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -70 -990 C -20 -1000 40 -996 90 -978 M -110 -960 C -80 -975 -50 -980 -20 -978" fill="none" stroke="#5a3a2a" strokeWidth={6} strokeLinecap="round" />
        {/* мешки под глазами */}
        <g fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={(v2 ? 0.45 : 0.75) - sp * 0.4}>
          <path d="M -112 -720 q 36 14 70 2" />
        </g>
        {/* нос-крючок */}
        <path d="M -6 -760 C 22 -742 72 -708 88 -672 C 96 -644 72 -626 50 -638 C 38 -624 14 -628 4 -644 C -12 -650 -16 -668 -4 -678 C 2 -705 -2 -735 -6 -760 Z"
          fill={fur ? '#d98a5a' : SKIN} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 30 -738 C 60 -712 80 -694 84 -668 C 70 -660 58 -664 48 -672 C 50 -698 44 -720 30 -738 Z" fill={SKIN_SH} />
        <ellipse cx={46} cy={-650} rx={10} ry={6} fill={INK} />
        {/* глаза */}
        <Eye id={`eyeL${seed}`} cx={-62} cy={-792} r={eyeR} lid={Math.min(1, lid)} px={px} py={py} pr={pr} />
        <Eye id={`eyeR${seed}`} cx={58} cy={-796} r={eyeR * 0.97} lid={Math.min(1, lid)} px={px} py={py} pr={pr} />
        {laughClose > 0 && <g fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round"><path d="M -100 -790 Q -62 -820 -24 -790" /><path d="M 22 -794 Q 58 -824 94 -794" /></g>}
        {/* брови */}
        <g fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round">
          <path d={`M -122 ${browY + 10 + 16 * sp} Q -64 ${browY - arch} -10 ${browY + 4 - antic * 4 - 22 * sp}`} />
          <path d={`M 6 ${browY + 2 - antic * 4 - 22 * sp - browLift * 24} Q 60 ${browY - arch - 4 - browLift * 30} 116 ${browY + 8 + 16 * sp - browLift * 10}`} />
        </g>
        {/* капля пота на лбу (скука) — только в старом режиме */}
        {!v2 && !shocked && !fur && shiver === 0 && !happy && (
          <path transform={`translate(-112 ${-860 + cl(f, 0, SHOCK - 2, 0, 70)})`} d="M 0 -18 C 8 -6 12 2 12 8 C 12 16 -12 16 -12 8 C -12 2 -8 -6 0 -18 Z"
            fill="#bfe6ff" stroke={INK} strokeWidth={4} />
        )}
        {/* пар изо рта на морозе */}
        {puff && Array.from({length: 3}, (_, i) => {
          const kk = ((f + seed * 7 + i * 6) % 54) / 54;
          if (kk > 0.6) return null;
          const q = kk / 0.6;
          return <circle key={`pf${i}`} cx={70 + q * 160 + i * 18} cy={-600 - q * 70 - i * 10} r={18 + q * 34 - i * 4} fill="#ffffff" stroke={INK} strokeWidth={3} opacity={0.85 * (1 - q)} />;
        })}
      </g>

      {/* разлетающиеся капли */}
      {shocked && after < 26 && drops.map(([x, y, vx, vy], i) => {
        const tt = after;
        const dx = x + vx * tt * 1.6, dy = y + vy * tt * 1.4 + 0.9 * tt * tt + headY;
        return (
          <path key={i} transform={`translate(${dx} ${dy}) rotate(${vx > 0 ? 30 : -30}) scale(${1.1 - tt / 40})`} d="M 0 -18 C 8 -6 12 2 12 8 C 12 16 -12 16 -12 8 C -12 2 -8 -6 0 -18 Z"
            fill="#bfe6ff" stroke={INK} strokeWidth={4} opacity={cl(after, 18, 26, 1, 0)} />
        );
      })}
      {/* комиксные линии шока */}
      {shocked && after < 18 && (
        <g stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={cl(after, 10, 18, 1, 0)}>
          {[-160, -130, -100, -80, -50, -20, -200].map((a, i) => {
            const r1 = 250 + (after % 4) * 4, r2 = r1 + 60;
            const rad = (a * Math.PI) / 180;
            return <line key={i} x1={Math.cos(rad) * r1} y1={-760 + Math.sin(rad) * r1} x2={Math.cos(rad) * r2} y2={-760 + Math.sin(rad) * r2} />;
          })}
        </g>
      )}

      {/* руки поверх */}
      {!headOnly && <>
      <Arm x={fur ? -214 : -196} y={-432} side={1} up={upL} fore={foreL} sleeve={fur ? FUR : undefined} />
      <Arm x={fur ? 218 : 200} y={-432} side={-1} up={upR} fore={foreR} sleeve={fur ? FUR_SH : undefined} hold={hold} holdName={holdName} />
      </>}
      </g>
    </g>
  );
};

/* ---------- надпись ---------- */

export type Lang = 'en' | 'ru';
const TX = {
  en: {sign: '2560 BC', shout: ['MAMMOTHS', 'STILL ALIVE?!']},
  ru: {sign: '2560 до н. э.', shout: ['МАМОНТЫ', 'ЕЩЁ ЖИВЫ?!']},
};

const Shout: React.FC<{f: number; fps: number; at: number; lines: string[]}> = ({f, fps, at, lines}) => {
  const s = spring({frame: f - at, fps, config: {damping: 11, stiffness: 200}});
  if (f < at) return null;
  const sc = 1.7 - 0.7 * s;
  return (
    <g transform={`translate(470 205) rotate(-5) scale(${sc})`} opacity={Math.min(1, s * 2)}>
      {lines.map((w, i) => (
        <text key={i} x={0} y={i * 128} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={i ? 136 : 150}
          fill={i ? '#ffe36b' : '#fff4dc'} stroke={INK} strokeWidth={16} strokeLinejoin="round" paintOrder="stroke" letterSpacing={2}>
          {w}
        </text>
      ))}
    </g>
  );
};

/* ---------- сцена ---------- */

export const HepuTest: React.FC<{shockAt?: number; lang?: Lang; len?: number; shoutLines?: string[] | null; signText?: string | null; signAt?: number; closeUp?: boolean}> = ({shockAt = 46, lang = 'ru', len = HEPU_LEN, shoutLines, signText, signAt = 6, closeUp = false}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const seed = Math.floor(f / 6);
  const T = TX[lang];

  // камера: медленный наезд, на шоке — рывок к лицу и тряска
  const punch = spring({frame: f - shockAt, fps, config: {damping: 14, stiffness: 160}});
  // closeUp — крупный план лица (вариант сцены, чтобы не повторять общий план)
  const z = closeUp ? 1.75 + 0.03 * (f / len) + 0.12 * punch : 1 + 0.025 * (f / len) + 0.1 * punch;
  const cx = (closeUp ? 1290 : 960 + (1290 - 960) * punch) + 45 * Math.sin(f / 170), cy = (closeUp ? 400 : 540 + (430 - 540) * punch) + 18 * Math.cos(f / 210);
  const amp = f >= shockAt ? 16 * Math.exp(-(f - shockAt) / 6) : 0;
  const sx = (random(`sx${f}`) - 0.5) * amp, sy = (random(`sy${f}`) - 0.5) * amp;

  return (
    <AbsoluteFill style={{background: '#2a0f12'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <BoilFilter seed={seed} />
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 7} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <radialGradient id="warm" cx="0.25" cy="0.45" r="0.8">
            <stop offset="0" stopColor="#ffcf6a" stopOpacity="0.28" />
            <stop offset="1" stopColor="#ffcf6a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#2a0806" stopOpacity="0.55" />
          </radialGradient>
        </defs>
        <g transform={`translate(${sx} ${sy}) translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>
          <g filter="url(#boil)">
            <EgyptBackground f={f} />
            {signText !== null && <Sign f={f - signAt + 6} fps={fps} text={signText ?? T.sign} ground={-40 * (f / HEPU_LEN)} landAt={signAt + 5} />}
            {shockAt < 99999 && <Sequence from={shockAt} durationInFrames={40} layout="none"><Audio src={staticFile('sfx/toon/boing.wav')} volume={0.26} /></Sequence>}
            <g transform={`translate(${1330 - 45 * (f / len)} 1110)`}>
              <Hepu f={f} fps={fps} shockAt={shockAt} />
            </g>
          </g>
          {/* пыль в воздухе */}
          {Array.from({length: 36}, (_, i) => {
            const x = (random(`dx${i}`) * 2100 + f * (0.6 + random(`dv${i}`))) % 2100 - 90;
            const y = random(`dy${i}`) * 900 + 120 + Math.sin(f / 20 + i) * 10;
            return <circle key={i} cx={x} cy={y} r={2 + random(`dr${i}`) * 3} fill="#fff1c9" opacity={0.35 + random(`do${i}`) * 0.3} />;
          })}
        </g>
        <rect width={1920} height={1080} fill="url(#warm)" style={{mixBlendMode: 'screen'}} />
        <rect width={1920} height={1080} fill="url(#vig)" />
        <g filter="url(#boil)">
          {shoutLines !== null && <Shout f={f} fps={fps} at={shockAt + 32} lines={shoutLines ?? T.shout} />}
          {shoutLines !== null && shockAt < 99999 && <Sequence from={shockAt + 32} durationInFrames={30} layout="none"><Audio src={staticFile('sfx/toon/pop_b.wav')} volume={0.24} /></Sequence>}
        </g>
        <rect width={1920} height={1080} filter="url(#grain)" opacity={0.13} style={{mixBlendMode: 'overlay'}} />
      </svg>
    </AbsoluteFill>
  );
};
