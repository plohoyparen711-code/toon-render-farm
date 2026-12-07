// Ice Age Encounters — персонажи и декорации (12-04). Рисовка «как ролик 2»: чёрный контур INK, ровная заливка
// + жёсткая тень с одной стороны. Все звери смотрят вправо, земля y=0. Масштаб 1 ≈ 250 px на метр в холке у смилодона.
import React from 'react';
import {random} from 'remotion';
import {INK, SW} from '../toon/HepuTest';
import {blob} from '../toon/soft';
import {mix} from '../toon/en01/shots1';

type V = [number, number];
export {INK, SW, mix};
const tr = (pts: V[], dx: number, dy: number): V[] => pts.map(([x, y]) => [x + dx, y + dy]);

/* заливка + тень клином + контур */
export const Fill: React.FC<{id: string; d: string; c: string; sh?: number; dir?: 'down' | 'left' | 'right'; sw?: number; op?: number}> = ({id, d, c, sh = 0.3, dir = 'down', sw = SW, op = 1}) => {
  const [x1, y1, x2, y2] = dir === 'down' ? [0, 0, 0, 1] : dir === 'left' ? [1, 0, 0, 0] : [0, 0, 1, 0];
  const s = mix(c, '#2a1608', sh);
  return (
    <g opacity={op}>
      <defs><linearGradient id={`${id}g`} x1={x1} y1={y1} x2={x2} y2={y2}><stop offset="0" stopColor={c} /><stop offset="0.62" stopColor={c} /><stop offset="0.62" stopColor={s} /><stop offset="1" stopColor={s} /></linearGradient></defs>
      <path d={d} fill={`url(#${id}g)`} stroke={INK} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />
    </g>
  );
};

/* ================= КОШКИ: смилодон (fatalis / populator) и лев ================= */
export type CatKind = 'fatalis' | 'populator' | 'lion' | 'gracilis';
type CatCfg = {fur: string; belly: string; torso: V[]; fl: V[]; hl: V[]; flTop: V; hlTop: V; tail: V[]; neck: V[]; headAt: V; spots: boolean; sabers: number; mane: boolean};
const SMIL_TORSO: V[] = [[-115, -212], [-20, -236], [70, -256], [135, -262], [190, -240], [198, -190], [178, -130], [70, -112], [-40, -120], [-115, -130], [-150, -170]];
const LION_TORSO: V[] = [[-190, -200], [-60, -212], [70, -222], [140, -226], [180, -205], [180, -170], [160, -138], [40, -132], [-100, -140], [-180, -150], [-212, -178]];
const FL: V[] = [[-46, -10], [46, -14], [44, 60], [30, 138], [50, 172], [50, 185], [-40, 185], [-30, 140], [-44, 60]];
const FL_LION: V[] = [[-28, -10], [28, -12], [24, 60], [18, 138], [34, 172], [34, 185], [-24, 185], [-20, 140], [-26, 60]];
const HL: V[] = [[-48, -22], [42, -26], [32, 58], [2, 112], [16, 168], [24, 178], [-26, 178], [-28, 118], [-46, 58]];
const CFG: Record<CatKind, CatCfg> = {
  fatalis: {fur: '#c99a5c', belly: '#ead0a0', torso: SMIL_TORSO, fl: FL, hl: HL, flTop: [128, -186], hlTop: [-95, -180], tail: [[-145, -195], [-178, -190], [-188, -166], [-160, -164]], neck: [[110, -250], [190, -292], [240, -255], [222, -196], [165, -172]], headAt: [222, -268], spots: true, sabers: 1, mane: false},
  populator: {fur: '#b98a52', belly: '#e2c492', torso: SMIL_TORSO, fl: FL, hl: HL, flTop: [128, -186], hlTop: [-95, -180], tail: [[-145, -195], [-176, -192], [-184, -170], [-158, -164]], neck: [[110, -250], [190, -292], [240, -255], [222, -196], [165, -172]], headAt: [222, -268], spots: true, sabers: 1.22, mane: false},
  gracilis: {fur: '#d2a86a', belly: '#f0dbb0', torso: SMIL_TORSO, fl: FL, hl: HL, flTop: [128, -186], hlTop: [-95, -180], tail: [[-145, -195], [-178, -190], [-188, -166], [-160, -164]], neck: [[110, -250], [190, -292], [240, -255], [222, -196], [165, -172]], headAt: [222, -268], spots: true, sabers: 0.8, mane: false},
  lion: {fur: '#d6a862', belly: '#f0d6a4', torso: LION_TORSO, fl: FL_LION, hl: HL.map(([x, y]) => [x * 0.75, y] as V), flTop: [125, -176], hlTop: [-150, -168], tail: [[-205, -190], [-280, -150], [-330, -90], [-340, -60], [-326, -58], [-300, -110], [-250, -160], [-210, -168]], neck: [[110, -225], [175, -262], [225, -236], [210, -180], [160, -160]], headAt: [210, -252], spots: false, sabers: 0, mane: true},
};

export type CatPose = {walk?: number; run?: number; crouch?: number; gape?: number; pitch?: number; look?: number; blink?: boolean; stuck?: number; eyeGlow?: boolean; shadowOnly?: boolean};

export const Cat: React.FC<{id: string; kind?: CatKind; f?: number; pose?: CatPose; hi?: 'legs' | 'neck' | 'tail' | 'front' | null; fur?: string}> = ({id, kind = 'fatalis', f = 0, pose = {}, hi = null, fur}) => {
  const c = CFG[kind];
  const FUR = fur ?? c.fur, SH = mix(FUR, '#3a2010', 0.35);
  const {walk = 0, run = 0, crouch = 0, gape = 0, pitch = 0, look = 0} = pose;
  const ph = f / (run ? 3.2 : 6);
  const amp = run ? 28 : walk ? 14 : 0;
  const sw = (k: number) => Math.sin(ph + k) * amp;
  const bob = run ? -Math.abs(Math.sin(ph)) * 18 : walk ? -Math.abs(Math.sin(ph)) * 4 : Math.sin(f / 22) * 1.5;
  const low = crouch * 70;
  const legSy = 1 - crouch * 0.38;
  const leg = (pts: V[], top: V, ang: number, col: string, k: string, far: boolean) => (
    <g transform={`translate(${top[0] + (far ? -22 : 0)} ${top[1] + low}) rotate(${ang}) scale(1 ${legSy * (-top[1] - low) / -top[1]})`}>
      <path d={blob(pts, `${id}${k}`, 0)} fill={col} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {!far && kind !== 'lion' && [0, 1, 2].map((i) => <path key={i} d={`M ${-8 + i * 14} ${pts[4][1] + 2} l 0 8`} stroke={INK} strokeWidth={4} strokeLinecap="round" />)}
    </g>
  );
  const highlight = (on: boolean) => (on ? {filter: `url(#${id}hl)`} : {});
  const head = c.headAt;
  const gapeDeg = gape * 95;
  const sab = c.sabers;
  return (
    <g>
      <defs>
        <filter id={`${id}hl`} x="-30%" y="-30%" width="160%" height="160%"><feMorphology operator="dilate" radius={6} in="SourceAlpha" result="d" /><feFlood floodColor="#ffd34a" /><feComposite in2="d" operator="in" result="o" /><feMerge><feMergeNode in="o" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <clipPath id={`${id}tc`}><path d={blob(c.torso, `${id}t`, 0)} /></clipPath>
      </defs>
      <ellipse cx={0} cy={4} rx={230} ry={18} fill="#000" opacity={0.22} />
      <g transform={`translate(0 ${bob})`}>
        {/* дальние лапы */}
        {leg(c.hl, c.hlTop, -sw(0) * 0.8, SH, 'h2', true)}
        {leg(c.fl, c.flTop, sw(0), SH, 'f2', true)}
        {/* хвост */}
        <g transform={`translate(0 ${low})`} {...highlight(hi === 'tail')}><path d={blob(c.tail, `${id}tl`, 0, true)} fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" /></g>
        {/* туловище */}
        <g transform={`translate(0 ${low})`}>
          <path d={blob(c.torso, `${id}t`, 0)} fill={FUR} stroke="none" />
          <g clipPath={`url(#${id}tc)`}>
            <ellipse cx={0} cy={-110} rx={260} ry={42} fill={c.belly} />
            <ellipse cx={0} cy={-150} rx={280} ry={14} fill={SH} opacity={0.35} />
            {c.spots && Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-150 + random(`${id}sx${i}`) * 300} cy={-230 + random(`${id}sy${i}`) * 80} rx={9 + random(`${id}sr${i}`) * 7} ry={6 + random(`${id}sq${i}`) * 4} fill={SH} opacity={0.35} />)}
          </g>
          <path d={blob(c.torso, `${id}t`, 0)} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        </g>
        {/* шея (до головы) */}
        <g transform={`translate(0 ${low})`} {...highlight(hi === 'neck')}>
          <path d={blob(c.neck, `${id}n`, 0)} fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {c.mane && <path d={blob([[110, -250], [150, -300], [210, -318], [258, -290], [262, -220], [230, -170], [170, -150], [120, -180]], `${id}mn`, 0)} fill="#8a5a2a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
        </g>
        {/* голова */}
        <g transform={`translate(${head[0]} ${head[1] + low}) rotate(${pitch})`}>
          {/* нижняя челюсть (поворачивается вокруг шарнира) */}
          <g transform={`translate(4 18) rotate(${gapeDeg})`}>
            <path d={blob([[-6, -4], [62, 0], [76, 10], [70, 22], [20, 28], [-8, 18]], `${id}lj`, 0)} fill={mix(FUR, '#ffffff', 0.18)} stroke={INK} strokeWidth={SW - 1} strokeLinejoin="round" />
            {gape > 0.05 && <path d="M 58 2 l 6 -12 l 6 12" fill="#fff8e4" stroke={INK} strokeWidth={3} />}
          </g>
          {gape > 0.05 && <path d={`M 4 18 L ${4 + Math.cos(0) * 70} 20 L ${4 + Math.cos((gapeDeg * Math.PI) / 180) * 70} ${18 + Math.sin((gapeDeg * Math.PI) / 180) * 70} Z`} fill="#6a1a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
          {/* череп/морда */}
          <path d={blob([[-34, -30], [6, -50], [52, -44], [86, -20], [100, 4], [92, 18], [56, 22], [10, 24], [-28, 16]], `${id}hd`, 0)} fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d={blob([[54, 4], [96, 4], [92, 18], [56, 22]], `${id}mz`, 0)} fill={mix(FUR, '#ffffff', 0.3)} stroke="none" />
          <ellipse cx={97} cy={0} rx={9} ry={7} fill={INK} />
          {/* ухо */}
          <path d={blob([[-20, -34], [-14, -62], [8, -48]], `${id}er`, 0)} fill={FUR} stroke={INK} strokeWidth={SW - 1} strokeLinejoin="round" />
          {/* глаз */}
          {pose.eyeGlow ? <g><circle cx={44} cy={-16} r={16} fill="#ffe27a" opacity={0.35} /><ellipse cx={44} cy={-16} rx={10} ry={6} fill="#ffe680" stroke={INK} strokeWidth={3} /></g> : <g>
            <ellipse cx={44} cy={-16} rx={11} ry={pose.blink ? 1.5 : 8} fill="#f2c84a" stroke={INK} strokeWidth={4} />
            {!pose.blink && <ellipse cx={46 + look * 3} cy={-16} rx={3} ry={7} fill={INK} />}
          </g>}
          <path d="M 28 -30 q 16 -8 32 -2" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          {/* усы */}
          {[0, 1].map((i) => <path key={i} d={`M 80 ${10 + i * 6} q 26 ${-2 + i * 6} 44 ${4 + i * 10}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.6} />)}
          {/* сабли */}
          {sab > 0 && <path d={`M 60 16 C 66 ${16 + 40 * sab} 62 ${16 + 70 * sab} 50 ${16 + 92 * sab} C 58 ${16 + 66 * sab} 52 ${16 + 40 * sab} 46 18 Z`} fill="#fbf3dc" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />}
        </g>
        {/* ближние лапы */}
        <g {...highlight(hi === 'legs' || hi === 'front')}>{leg(c.fl, c.flTop, -sw(0), FUR, 'f1', false)}</g>
        <g {...highlight(hi === 'legs')}>{leg(c.hl, c.hlTop, sw(0) * 0.8, FUR, 'h1', false)}</g>
      </g>
    </g>
  );
};

/* ================= БИЗОН ================= */
export const Bison: React.FC<{id: string; f?: number; walk?: number; pull?: number; bellow?: number}> = ({id, f = 0, walk = 0, pull = 0, bellow = 0}) => {
  const FUR = '#6a4428', DARK = '#4a2c18';
  const ph = f / 6;
  const lg = (x: number, k: number, far: boolean) => {
    const a = walk ? Math.sin(ph + k) * 12 : 0;
    const up = pull && (k === 0 || k === 2) ? Math.max(0, Math.sin(f / 5 + k)) * pull * 26 : 0;
    return <g transform={`translate(${x + (far ? -16 : 0)} -150) rotate(${a}) translate(0 ${-up})`}>
      <path d={blob([[-24, 0], [24, 0], [18, 90], [14, 140], [18, 150], [-16, 150], [-14, 140], [-20, 90]], `${id}l${x}`, 0)} fill={far ? DARK : FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -16 136 L 18 136 L 18 150 L -16 150 Z" fill="#2a1a10" stroke={INK} strokeWidth={4} />
    </g>;
  };
  const bel = bellow * Math.abs(Math.sin(f / 4));
  return (
    <g>
      {lg(-120, 0, true)}{lg(110, 1.6, true)}
      <path d={blob([[-190, -200], [-60, -232], [40, -300], [120, -305], [175, -250], [180, -170], [140, -130], [0, -125], [-150, -130], [-205, -160]], `${id}b`, 0)} fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={blob([[20, -300], [120, -308], [178, -250], [182, -170], [140, -140], [70, -180]], `${id}hump`, 0)} fill={DARK} stroke="none" opacity={0.85} />
      <path d={blob([[-205, -170], [-226, -150], [-232, -110], [-218, -112], [-208, -150]], `${id}tl`, 0)} fill={DARK} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <g transform={`translate(180 -205) rotate(${18 - bel * 14})`}>
        <path d={blob([[-30, -40], [30, -50], [80, -10], [92, 40], [70, 70], [20, 66], [-20, 30]], `${id}h`, 0)} fill={DARK} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 20 -40 C 10 -70 30 -90 50 -84 C 34 -76 30 -60 38 -44 Z" fill="#e6dcc0" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
        <path d={blob([[20, 60], [60, 70], [50, 110], [24, 100]], `${id}bd`, 0)} fill="#3a2212" stroke={INK} strokeWidth={4} />
        <circle cx={58} cy={4} r={6} fill="#1a0e08" /><circle cx={60} cy={2} r={2} fill="#fff" />
        {bellow > 0 && <path d={`M 76 48 Q 96 ${52 + bel * 20} 70 ${62 + bel * 16}`} fill="#4a1010" stroke={INK} strokeWidth={4} />}
      </g>
      {lg(-95, 3.1, false)}{lg(130, 4.7, false)}
    </g>
  );
};

/* ================= УЖАСНЫЙ ВОЛК ================= */
export const DireWolf: React.FC<{id: string; f?: number; walk?: number; howl?: number; c?: string}> = ({id, f = 0, walk = 0, howl = 0, c = '#8a7a66'}) => {
  const ph = f / 5, D = mix(c, '#20140a', 0.35);
  const lg = (x: number, k: number, far: boolean) => <g transform={`translate(${x + (far ? -14 : 0)} -120) rotate(${walk ? Math.sin(ph + k) * 16 : 0})`}><path d={blob([[-14, 0], [14, 0], [10, 80], [16, 120], [-10, 120], [-8, 80]], `${id}l${x}${k}`, 0)} fill={far ? D : c} stroke={INK} strokeWidth={SW - 1} strokeLinejoin="round" /></g>;
  return (
    <g>
      {lg(-90, 0, true)}{lg(80, 1.6, true)}
      <path d={blob([[-120, -150], [-170, -170], [-215, -150], [-226, -128], [-180, -138], [-125, -130]], `${id}t`, 0)} fill={c} stroke={INK} strokeWidth={SW - 1} strokeLinejoin="round" />
      <path d={blob([[-130, -160], [0, -178], [100, -180], [130, -150], [110, -110], [0, -104], [-120, -112]], `${id}b`, 0)} fill={c} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={`translate(118 -170) rotate(${-howl * 35})`}>
        <path d={blob([[-20, -10], [20, -30], [56, -20], [100, -4], [104, 10], [60, 22], [10, 30], [-20, 20]], `${id}h`, 0)} fill={c} stroke={INK} strokeWidth={SW - 1} strokeLinejoin="round" />
        <path d={blob([[0, -18], [8, -56], [26, -24]], `${id}e`, 0)} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={100} cy={2} rx={7} ry={6} fill={INK} />
        <ellipse cx={42} cy={-8} rx={6} ry={4} fill="#f2c84a" stroke={INK} strokeWidth={3} />
      </g>
      {lg(-70, 3.1, false)}{lg(100, 4.7, false)}
    </g>
  );
};

/* ================= ДОБЫЧА ПАМПАСОВ ================= */
export const Sloth: React.FC<{id: string; f?: number}> = ({id, f = 0}) => (
  <g>
    <path d={blob([[-120, 0], [-150, -120], [-110, -280], [-20, -360], [60, -340], [90, -240], [80, -100], [40, 0]], `${id}b`, 0)} fill="#7a5a3a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d={blob([[-120, -60], [-180, -40], [-200, 0], [-120, 0]], `${id}t`, 0)} fill="#6a4a2e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <g transform={`translate(30 -350) rotate(${Math.sin(f / 30) * 4})`}><path d={blob([[-30, -10], [20, -40], [70, -20], [80, 10], [30, 26], [-20, 20]], `${id}h`, 0)} fill="#6a4a2e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" /><circle cx={34} cy={-12} r={5} fill={INK} /></g>
    <path d={blob([[40, -260], [130, -300], [170, -320], [160, -290], [100, -240], [60, -220]], `${id}a`, 0)} fill="#6a4a2e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${160 + i * 6} ${-318 + i * 8} q 20 -4 26 -24`} stroke="#efe4c8" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    <path d="M -100 0 L -90 -40 L -30 -40 L -20 0 Z" fill="#5a3e26" stroke={INK} strokeWidth={SW - 1} />
  </g>
);
export const Glyptodont: React.FC<{id: string; f?: number}> = ({id}) => {
  const shell = 'M -170 -40 C -170 -230 170 -230 170 -40 Z';
  return (
    <g>
      {[-120, -60, 70, 125].map((x) => <path key={x} d={`M ${x - 22} -50 L ${x + 22} -50 L ${x + 20} 0 L ${x - 20} 0 Z`} fill="#4a3a2a" stroke={INK} strokeWidth={SW - 1} />)}
      <path d={blob([[-160, -70], [-240, -60], [-280, -40], [-266, -24], [-160, -40]], `${id}t`, 0)} fill="#5a4630" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx={-276} cy={-34} r={16} fill="#5a4630" stroke={INK} strokeWidth={5} />
      <defs><clipPath id={`${id}sc`}><path d={shell} /></clipPath></defs>
      <path d={shell} fill="#8a7050" />
      <g clipPath={`url(#${id}sc)`}>{Array.from({length: 7}, (_, r) => Array.from({length: 12}, (_, q) => <circle key={`${r}${q}`} cx={-180 + q * 32 + (r % 2) * 16} cy={-200 + r * 28} r={12} fill="none" stroke="#5a4630" strokeWidth={4} />))}</g>
      <path d={shell} fill="none" stroke={INK} strokeWidth={SW} />
      <path d={blob([[160, -80], [200, -96], [226, -70], [210, -46], [168, -46]], `${id}h`, 0)} fill="#5a4630" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx={204} cy={-76} r={4} fill={INK} />
    </g>
  );
};
export const Camel: React.FC<{id: string; f?: number; walk?: number}> = ({id, f = 0, walk = 0}) => {
  const C = '#c9a272', ph = f / 6;
  const lg = (x: number, k: number, far: boolean) => <g transform={`translate(${x + (far ? -14 : 0)} -190) rotate(${walk ? Math.sin(ph + k) * 12 : 0})`}><path d={blob([[-14, 0], [14, 0], [10, 170], [18, 190], [-12, 190], [-8, 170]], `${id}l${x}${k}`, 0)} fill={far ? mix(C, '#3a2010', 0.3) : C} stroke={INK} strokeWidth={SW - 1} strokeLinejoin="round" /></g>;
  return (
    <g>
      {lg(-90, 0, true)}{lg(80, 1.6, true)}
      <path d={blob([[-130, -200], [-60, -270], [20, -260], [110, -230], [120, -180], [0, -170], [-120, -170]], `${id}b`, 0)} fill={C} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={blob([[90, -230], [140, -330], [170, -370], [220, -360], [214, -340], [176, -330], [150, -260], [118, -190]], `${id}n`, 0)} fill={C} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx={186} cy={-356} r={4} fill={INK} />
      {lg(-70, 3.1, false)}{lg(100, 4.7, false)}
    </g>
  );
};

/* ================= ЧЕЛОВЕК (пиктограмма для масштаба и «ты») ================= */
export const Person: React.FC<{id: string; h?: number; back?: boolean; c?: string; f?: number; walk?: number; arm?: number}> = ({id, h = 437, back = false, c = '#2e3a4a', f = 0, walk = 0, arm = 0}) => {
  const s = h / 437, ph = f / 6, a = walk ? Math.sin(ph) * 14 : 0;
  return (
    <g transform={`scale(${s})`}>
      <g transform={`translate(-18 -210) rotate(${a})`}><path d="M -16 0 L 16 0 L 14 200 L 26 210 L -14 210 L -14 200 Z" fill={mix(c, '#000000', 0.2)} stroke={INK} strokeWidth={SW} strokeLinejoin="round" /></g>
      <g transform={`translate(18 -210) rotate(${-a})`}><path d="M -16 0 L 16 0 L 14 200 L 26 210 L -14 210 L -14 200 Z" fill={c} stroke={INK} strokeWidth={SW} strokeLinejoin="round" /></g>
      <path d="M -50 -220 C -54 -300 -48 -350 0 -356 C 48 -350 54 -300 50 -220 Z" fill={c} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={`translate(-50 -340) rotate(${12 - a + arm * -60})`}><path d="M -10 0 L 12 0 L 8 140 L -12 140 Z" fill={c} stroke={INK} strokeWidth={SW} strokeLinejoin="round" /></g>
      <g transform={`translate(50 -340) rotate(${-12 + a})`}><path d="M -12 0 L 10 0 L 12 140 L -8 140 Z" fill={c} stroke={INK} strokeWidth={SW} strokeLinejoin="round" /></g>
      <circle cx={0} cy={-392} r={38} fill={back ? '#3a2a20' : '#d9a070'} stroke={INK} strokeWidth={SW} />
      {back && <path d="M -36 -400 C -30 -440 30 -440 36 -400 C 20 -414 -20 -414 -36 -400 Z" fill="#2a1a12" />}
    </g>
  );
};

/* ================= ДЕКОРАЦИИ ================= */
export const Sky: React.FC<{id: string; top: string; mid: string; bot: string; horizon?: number}> = ({id, top, mid, bot, horizon = 620}) => (
  <g><defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset={horizon / 1080 * 0.7} stopColor={mid} /><stop offset={horizon / 1080} stopColor={bot} /></linearGradient></defs><rect x={-200} y={-200} width={2400} height={1500} fill={`url(#${id}sk)`} /></g>
);
export const Hills: React.FC<{id: string; y: number; c: string; amp?: number; n?: number}> = ({id, y, c, amp = 60, n = 7}) => {
  const pts: V[] = [[-200, 1300]];
  for (let i = 0; i <= n; i++) pts.push([-200 + (i * 2400) / n, y - random(`${id}${i}`) * amp]);
  pts.push([2200, 1300]);
  return <path d={`M ${pts.map((p) => p.join(' ')).join(' L ')} Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
};
export const SmoothHills: React.FC<{id: string; y: number; c: string; amp?: number; n?: number}> = ({id, y, c, amp = 60, n = 6}) => {
  const pts: V[] = [];
  for (let i = 0; i <= n; i++) pts.push([-300 + (i * 2600) / n, y - random(`${id}${i}`) * amp]);
  return <path d={`${blob(pts, id, 0, false)} L 2300 1400 L -300 1400 Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
};
/* трава: пучки лезвий, колышутся */
export const Grass: React.FC<{id: string; f: number; y: number; x0?: number; x1?: number; h?: number; n?: number; c?: string; dark?: number}> = ({id, f, y, x0 = -60, x1 = 1980, h = 120, n = 60, c = '#8a8a3a', dark = 0}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const x = x0 + (i / n) * (x1 - x0) + random(`${id}x${i}`) * 20, hh = h * (0.6 + random(`${id}h${i}`) * 0.6), sway = Math.sin(f / 26 + i * 0.7) * 6;
      const col = mix(c, '#1a1208', dark + random(`${id}c${i}`) * 0.25);
      return <g key={i}>{[-1, 0, 1].map((k) => <path key={k} d={`M ${x + k * 8} ${y} Q ${x + k * 14 + sway * 0.5} ${y - hh * 0.6} ${x + k * 22 + sway} ${y - hh * (k ? 0.85 : 1)} Q ${x + k * 10 + 6} ${y - hh * 0.5} ${x + k * 8 + 10} ${y} Z`} fill={col} stroke={INK} strokeWidth={3} strokeLinejoin="round" />)}</g>;
    })}
  </g>
);
/* асфальтовый пруд: чёрная гладь, блики, лужи воды сверху */
export const TarPool: React.FC<{id: string; f: number; cx: number; cy: number; rx: number; ry: number; water?: number; bubbles?: boolean; sky?: string}> = ({id, f, cx, cy, rx, ry, water = 0.4, bubbles = true, sky = '#e8a060'}) => (
  <g>
    <ellipse cx={cx} cy={cy} rx={rx + 26} ry={ry + 12} fill="#3a2a1e" stroke={INK} strokeWidth={5} />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#0f0c0b" stroke={INK} strokeWidth={5} />
    <defs><clipPath id={`${id}pc`}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath></defs>
    <g clipPath={`url(#${id}pc)`}>
      <ellipse cx={cx + rx * 0.1} cy={cy - ry * 0.2} rx={rx * 0.75} ry={ry * 0.45} fill={sky} opacity={0.22 * water + 0.06} />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${cx - rx + random(`${id}s${i}`) * rx * 1.6} ${cy - ry * 0.6 + i * ry * 0.22} q ${40} -4 ${90 + random(`${id}w${i}`) * 80} 0`} stroke="#fff3d8" strokeWidth={3} opacity={0.25 + 0.15 * Math.sin(f / 20 + i)} fill="none" strokeLinecap="round" />)}
      {bubbles && Array.from({length: 4}, (_, i) => { const per = 70 + i * 23, k = ((f + i * 31) % per) / per; return <circle key={`b${i}`} cx={cx - rx * 0.5 + random(`${id}b${i}`) * rx} cy={cy - ry * 0.3 + random(`${id}by${i}`) * ry * 0.8} r={3 + k * 12} fill="none" stroke="#5a4a40" strokeWidth={3} opacity={k < 0.85 ? 0.8 : (1 - k) * 5} />; })}
    </g>
  </g>
);
export const Tree: React.FC<{id: string; x: number; y: number; s?: number; c?: string; dark?: number}> = ({id, x, y, s = 1, c = '#4a6a3a', dark = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={blob([[-16, 0], [-12, -150], [-40, -220], [0, -190], [30, -230], [14, -150], [18, 0]], `${id}tr`, 0)} fill={mix('#5a3e28', '#000000', dark)} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {[[-80, -250, 80], [10, -310, 95], [90, -240, 75], [-10, -220, 80]].map(([cx, cy, rr], i) => <Fill key={i} id={`${id}c${i}`} d={blob(Array.from({length: 9}, (_, q) => [cx + Math.cos((q / 9) * Math.PI * 2) * rr, cy + Math.sin((q / 9) * Math.PI * 2) * rr * 0.8] as V), `${id}cr${i}`, 0)} c={mix(c, '#000000', dark + i * 0.04)} />)}
  </g>
);
export const Palm: React.FC<{id: string; x: number; y: number; s?: number; f?: number}> = ({id, x, y, s = 1, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 0 C -6 -150 10 -300 18 -420 L 30 -420 C 24 -300 14 -150 12 0 Z" fill="#8a6a4a" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 7}, (_, i) => { const a = -170 + i * 28 + Math.sin(f / 30 + i) * 3; return <path key={i} transform={`translate(24 -420) rotate(${a})`} d="M 0 0 C 50 -24 110 -20 150 18 C 110 4 60 4 0 10 Z" fill="#3f7a44" stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />; })}
  </g>
);
export const Tower: React.FC<{id: string; x: number; y: number; w: number; h: number; c?: string; lit?: number}> = ({id, x, y, w, h, c = '#7a8aa0', lit = 0.3}) => {
  const cols = Math.max(2, Math.floor(w / 34)), rows = Math.floor(h / 40);
  return (
    <g>
      <Fill id={`${id}w`} d={`M ${x} ${y} L ${x} ${y - h} L ${x + w} ${y - h} L ${x + w} ${y} Z`} c={c} dir="left" sh={0.25} />
      {Array.from({length: cols}, (_, i) => Array.from({length: rows}, (_, j) => <rect key={`${i}_${j}`} x={x + 10 + i * ((w - 20) / cols)} y={y - h + 14 + j * 40} width={(w - 20) / cols - 8} height={22} fill={random(`${id}${i}${j}`) < lit ? '#ffe39a' : mix(c, '#1a2030', 0.45)} />))}
    </g>
  );
};

/* ================= ПРЕДМЕТЫ ================= */
export const Knife: React.FC<{id: string; s?: number; serr?: boolean}> = ({s = 1, serr = false}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 0 L 230 0 C 250 0 270 10 280 30 L 0 30 Z" fill="#dfe6ea" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {serr && Array.from({length: 14}, (_, i) => <path key={i} d={`M ${10 + i * 18} 30 l 9 9 l 9 -9`} fill="#dfe6ea" stroke={INK} strokeWidth={3} />)}
    <path d="M -130 -4 L 0 -4 L 0 34 L -130 34 Q -144 15 -130 -4 Z" fill="#5a3a24" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {[-100, -60, -20].map((x) => <circle key={x} cx={x} cy={15} r={5} fill="#d8c8a0" />)}
  </g>
);
export const Bone: React.FC<{x: number; y: number; a?: number; s?: number; c?: string}> = ({x, y, a = 0, s = 1, c = '#e8dcc0'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d="M -50 -6 L 50 -6 C 52 -22 72 -22 70 -6 C 82 -4 82 6 70 8 C 72 24 52 24 50 8 L -50 8 C -52 24 -72 24 -70 8 C -82 6 -82 -4 -70 -6 C -72 -22 -52 -22 -50 -6 Z" fill={c} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
  </g>
);
/* череп смилодона (сбоку): челюсть приоткрыта, сабля видна целиком */
export const Skull: React.FC<{id: string; s?: number; gape?: number; broken?: boolean; c?: string; wire?: boolean}> = ({id, s = 1, gape = 0.15, broken = false, c = '#eadfc4', wire = false}) => {
  const st = wire ? {fill: 'none', stroke: '#7ff0ff', strokeWidth: 3} : {fill: c, stroke: INK, strokeWidth: SW};
  return (
    <g transform={`scale(${s})`}>
      <g transform={`translate(-40 40) rotate(${gape * 90})`}>
        <path d="M -10 -10 L 200 -6 L 214 8 L 190 26 L 40 34 L -20 20 Z" {...st} strokeLinejoin="round" />
      </g>
      <path d="M -170 -20 C -170 -120 -60 -170 40 -160 C 140 -150 220 -100 250 -40 L 240 20 L 120 30 L 20 40 L -60 50 C -120 40 -170 20 -170 -20 Z" {...st} strokeLinejoin="round" />
      <ellipse cx={30} cy={-70} rx={42} ry={36} fill={wire ? 'none' : '#4a3a2a'} stroke={wire ? '#7ff0ff' : INK} strokeWidth={wire ? 3 : 5} />
      <path d="M -120 -30 C -80 -60 -20 -50 0 -10 C -30 10 -90 10 -120 -30 Z" fill={wire ? 'none' : '#5a4a36'} stroke={wire ? '#7ff0ff' : INK} strokeWidth={wire ? 3 : 4} />
      <ellipse cx={210} cy={-30} rx={16} ry={12} fill={wire ? 'none' : '#4a3a2a'} stroke={wire ? '#7ff0ff' : INK} strokeWidth={wire ? 3 : 4} />
      {wire && Array.from({length: 8}, (_, i) => <path key={i} d={`M ${-160 + i * 50} ${-130 + Math.abs(i - 4) * 18} L ${-140 + i * 50} 40`} stroke="#7ff0ff" strokeWidth={1.5} opacity={0.6} />)}
      {/* сабля */}
      {broken ? <path d="M 120 24 C 128 70 126 100 118 120 L 92 112 L 100 120 C 98 90 94 60 92 28 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        : <path d="M 122 24 C 132 110 124 190 96 250 C 104 180 100 100 90 28 Z" {...(wire ? st : {fill: '#f6efdc', stroke: INK, strokeWidth: 5})} strokeLinejoin="round" />}
      {[150, 175, 200].map((x) => <path key={x} d={`M ${x} 26 l 6 16 l 6 -16`} fill={wire ? 'none' : '#f6efdc'} stroke={wire ? '#7ff0ff' : INK} strokeWidth={3} />)}
    </g>
  );
};
