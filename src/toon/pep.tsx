// 27.11 — «Пеп»: новая модель человечка (эталон качества — Paper Billions; берём приёмы, не копируем):
// крупная круглая голова прямо на корпусе-капсуле (одежда = корпус), тонкие ножки, руки-линии с круглыми кистями,
// лицо из точек-глаз, коротких бровей и маленького рта; мягкая тень на голове; позы с плавными переходами,
// шаг с опорной ногой (стопа не скользит), моргание, рот при речи, вторичное движение (галстук, бейдж).
import React from 'react';

export const PK = '#1e1a1e';
const mix = (a: string, b: string, k: number) => {
  const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};
const sm = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export type PepHair = 'short' | 'side' | 'bob' | 'long' | 'bald' | 'curly' | 'bun' | 'cap';
export type PepTop = 'suit' | 'shirt' | 'sweater' | 'robe' | 'jacket' | 'dress' | 'tunic' | 'coat';
export type PepLook = {
  skin: string; hair: string; hairStyle: PepHair; top: PepTop; cloth: string; cloth2?: string; tie?: string;
  glasses?: boolean; beard?: 'none' | 'full' | 'mustache' | 'stubble'; hat?: 'none' | 'mortar' | 'tophat' | 'bowler' | 'cowboy' | 'feather' | 'hood' | 'topknot' | 'crown' | 'helmet';
  hatC?: string; legs?: string; scale?: number; wide?: number; brows?: 'thin' | 'thick';
};
export type PepAct = 'idle' | 'talk' | 'point' | 'wave' | 'shrug' | 'think' | 'shock' | 'happy' | 'hold' | 'walk' | 'push' | 'clap' | 'sad' | 'look' | 'nod' | 'write' | 'sit';

type Pose = {aL: [number, number, number]; aR: [number, number, number]; tilt: number; lean: number; brow: number; eye: number; mouth: number; smile: number; gaze: number; bounce: number; sit: number};
// руки: [угол плеча°, угол локтя°, длина-коэф]; 0° — вниз, + — вперёд/вверх наружу
const BASE: Pose = {aL: [10, 10, 1], aR: [10, 10, 1], tilt: 0, lean: 0, brow: 0, eye: 1, mouth: 0, smile: 0.2, gaze: 0, bounce: 0, sit: 0};
const poseOf = (a: PepAct, f: number, ph: number): Pose => {
  const s = Math.sin, P = {...BASE, aL: [...BASE.aL] as [number, number, number], aR: [...BASE.aR] as [number, number, number]};
  const breathe = s(f / 22 + ph) * 0.6;
  P.tilt = s(f / 47 + ph) * 1.6;
  switch (a) {
    case 'talk': { const g = s(f / 7 + ph); P.aR = [55 + g * 14, 70 - g * 20, 1]; P.aL = [14, 14, 1]; P.mouth = Math.max(0, s(f / 2.6 + ph)) * 0.7; P.tilt = s(f / 13 + ph) * 3; P.brow = 0.2 + 0.2 * Math.max(0, g); break; }
    case 'point': P.aR = [100, 4, 1.05]; P.aL = [12, 12, 1]; P.gaze = 0.8; P.brow = 0.25; P.lean = 3; break;
    case 'wave': P.aR = [150, 40 + s(f / 3.5) * 28, 1]; P.smile = 1; break;
    case 'shrug': P.aL = [60, 90, 1]; P.aR = [60, 90, 1]; P.brow = 0.8; P.tilt = 6; P.mouth = 0.1; P.bounce = -4; break;
    case 'think': P.aR = [40, 150, 1]; P.aL = [30, 100, 1]; P.gaze = -0.6; P.brow = -0.3; P.tilt = -5; P.smile = 0; break;
    case 'shock': P.aL = [160, 30, 1]; P.aR = [160, 30, 1]; P.eye = 1.6; P.mouth = 1; P.brow = 1; P.bounce = -10; P.smile = 0; break;
    case 'happy': P.aL = [130, 30 + s(f / 4) * 10, 1]; P.aR = [130, 30 - s(f / 4) * 10, 1]; P.smile = 1.2; P.bounce = Math.abs(s(f / 5)) * -12; break;
    case 'hold': P.aL = [55, 60, 1]; P.aR = [55, 60, 1]; break;
    case 'push': P.aL = [80, 10, 1]; P.aR = [80, 10, 1]; P.lean = 10; P.brow = -0.2; break;
    case 'clap': { const c = Math.abs(s(f / 3)); P.aL = [70, 70 + c * 30, 1]; P.aR = [70, 70 + c * 30, 1]; P.smile = 1.1; break; }
    case 'sad': P.aL = [4, 4, 1]; P.aR = [4, 4, 1]; P.tilt = -8; P.brow = -0.6; P.smile = -0.8; P.lean = -2; break;
    case 'look': P.gaze = 1; P.tilt = 4; break;
    case 'nod': P.tilt = s(f / 4) * 6; P.smile = 0.6; break;
    case 'write': P.aR = [60, 50 + s(f / 2) * 8, 1]; P.aL = [40, 60, 1]; P.gaze = 0.5; P.tilt = 8; break;
    case 'sit': P.sit = 1; P.aL = [50, 40, 1]; P.aR = [50, 40, 1]; break;
    case 'walk': { const w = s((f / 18 + ph) * Math.PI * 2); P.aL = [10 + w * 24, 12, 1]; P.aR = [10 - w * 24, 12, 1]; break; }
  }
  P.bounce += breathe;
  return P;
};
const mixPose = (A: Pose, B: Pose, t: number): Pose => ({
  aL: [lerp(A.aL[0], B.aL[0], t), lerp(A.aL[1], B.aL[1], t), lerp(A.aL[2], B.aL[2], t)], aR: [lerp(A.aR[0], B.aR[0], t), lerp(A.aR[1], B.aR[1], t), lerp(A.aR[2], B.aR[2], t)],
  tilt: lerp(A.tilt, B.tilt, t), lean: lerp(A.lean, B.lean, t), brow: lerp(A.brow, B.brow, t), eye: lerp(A.eye, B.eye, t), mouth: lerp(A.mouth, B.mouth, t), smile: lerp(A.smile, B.smile, t), gaze: lerp(A.gaze, B.gaze, t), bounce: lerp(A.bounce, B.bounce, t), sit: lerp(A.sit, B.sit, t),
});

// размеры (стопы в 0)
const LEG = 150, TH = 230, TW = 150, HR = 96;

export const Pep: React.FC<{f: number; id: string; look: PepLook; act?: PepAct; acts?: [number, PepAct][]; facing?: 1 | -1; back?: boolean; hold?: React.ReactNode; lw?: number}> = ({f, id, look, act = 'idle', acts, facing = 1, back, hold, lw = 5}) => {
  const ph = ((id.charCodeAt(0) * 7 + id.length * 13) % 29) / 5;
  let cur = act, P: Pose;
  if (acts && acts.length) {
    let i = 0; while (i + 1 < acts.length && f >= acts[i + 1][0]) i++;
    cur = acts[i][1];
    const since = f - acts[i][0];
    P = poseOf(cur, f, ph);
    if (i > 0 && since < 9) P = mixPose(poseOf(acts[i - 1][1], f, ph), P, sm(since / 9));
  } else P = poseOf(cur, f, ph);
  const W = TW * (look.wide ?? 1);
  const walking = cur === 'walk';
  // шаг: опорная нога стоит, другая переносится дугой
  const cyc = (f / 18 + ph) % 1;
  const legPos = (o: number) => {
    if (!walking) return {x: o * 24, y: 0};
    const t = (cyc + (o > 0 ? 0.5 : 0)) % 1;
    return t < 0.5 ? {x: o * 10 + lerp(30, -30, t / 0.5), y: 0} : {x: o * 10 + lerp(-30, 30, sm((t - 0.5) / 0.5)), y: -Math.sin(((t - 0.5) / 0.5) * Math.PI) * 22};
  };
  const bob = walking ? -Math.abs(Math.sin(cyc * Math.PI * 2)) * 6 : 0;
  const sitDrop = P.sit * 110;
  const hipY = -LEG + bob + P.bounce * 0.3 + sitDrop;
  const top = hipY - TH + P.bounce * 0.7;
  const headY = top - HR * 0.62 + P.bounce;
  const blink = ((f + ph * 37) % (110 + Math.round(ph * 9))) > 105 + Math.round(ph * 9);
  const sk = look.skin, cl = look.cloth, sh = mix(cl, '#141018', 0.28);
  // корпус-капсула
  const body = `M ${-W * 0.42} ${top + 40} C ${-W * 0.5} ${top + 4} ${-W * 0.2} ${top - 6} 0 ${top - 6} C ${W * 0.2} ${top - 6} ${W * 0.5} ${top + 4} ${W * 0.42} ${top + 40} C ${W * 0.54} ${top + TH * 0.55} ${W * 0.52} ${hipY - 30} ${W * 0.34} ${hipY} C ${W * 0.12} ${hipY + 14} ${-W * 0.12} ${hipY + 14} ${-W * 0.34} ${hipY} C ${-W * 0.52} ${hipY - 30} ${-W * 0.54} ${top + TH * 0.55} ${-W * 0.42} ${top + 40} Z`;
  const long = look.top === 'robe' || look.top === 'dress' || look.top === 'coat';
  const arm = (side: -1 | 1, a: [number, number, number]) => {
    const sx = side * W * 0.4, sy = top + 46;
    const r1 = (a[0] * Math.PI) / 180, r2 = ((a[0] + a[1]) * Math.PI) / 180, L = 78 * a[2];
    const ex = sx + side * Math.sin(r1) * L, ey = sy + Math.cos(r1) * L;
    const hx = ex + side * Math.sin(r2) * L * 0.95, hy = ey + Math.cos(r2) * L * 0.95;
    return {d: `M ${sx} ${sy} Q ${ex} ${ey} ${hx} ${hy}`, hx, hy};
  };
  const L = arm(-1, P.aL), Rr = arm(1, P.aR);
  const legs = [-1, 1].map((o) => { const p = legPos(o); const hx = o * W * 0.16; return P.sit > 0.5 ? `M ${hx} ${hipY} L ${hx + 90} ${hipY + 4} L ${hx + 96} ${hipY + LEG - 30}` : `M ${hx} ${hipY} L ${p.x} ${p.y - 6}`; });
  const feet = [-1, 1].map((o) => { const p = legPos(o); return P.sit > 0.5 ? {x: o * W * 0.16 + 104, y: hipY + LEG - 30} : {x: p.x + 10, y: p.y - 4}; });
  const eyeY = -6, eyeX = 30, gx = P.gaze * 10;
  // волосы
  const hair = (): React.ReactNode => {
    const c = look.hair, s = look.hairStyle;
    if (s === 'bald') return <path d={`M ${-HR * 0.7} ${-HR * 0.1} Q ${-HR * 0.95} ${-HR * 0.05} ${-HR * 0.92} ${HR * 0.2}`} stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" />;
    if (s === 'curly') return <g>{Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.02 + i * 0.12); return <circle key={i} cx={Math.cos(a) * HR * 0.92} cy={Math.sin(a) * HR * 0.82 - 4} r={HR * 0.27} fill={c} stroke={PK} strokeWidth={lw} />; })}{Array.from({length: 9}, (_, i) => { const a = Math.PI * (1.02 + i * 0.12); return <circle key={`i${i}`} cx={Math.cos(a) * HR * 0.92} cy={Math.sin(a) * HR * 0.82 - 4} r={HR * 0.27 - lw / 2} fill={c} />; })}</g>;
    const cap = s === 'side' ? `M ${-HR * 1.02} ${HR * 0.05} C ${-HR * 1.1} ${-HR * 1.15} ${HR * 1.1} ${-HR * 1.15} ${HR * 1.02} ${HR * 0.05} C ${HR * 0.8} ${-HR * 0.35} ${HR * 0.1} ${-HR * 0.5} ${-HR * 0.2} ${-HR * 0.42} C ${-HR * 0.6} ${-HR * 0.3} ${-HR * 0.9} ${-HR * 0.3} ${-HR * 1.02} ${HR * 0.05} Z`
      : false ? `M ${-HR * 1.08} ${HR * (s === 'long' ? 1.3 : 0.75)} C ${-HR * 1.25} ${-HR * 1.25} ${HR * 1.25} ${-HR * 1.25} ${HR * 1.08} ${HR * (s === 'long' ? 1.3 : 0.75)} L ${HR * 0.8} ${HR * (s === 'long' ? 1.3 : 0.75)} C ${HR * 0.9} ${-HR * 0.2} ${HR * 0.4} ${-HR * 0.55} 0 ${-HR * 0.55} C ${-HR * 0.4} ${-HR * 0.55} ${-HR * 0.9} ${-HR * 0.2} ${-HR * 0.8} ${HR * (s === 'long' ? 1.3 : 0.75)} Z`
        : `M ${-HR * 1.0} ${-HR * 0.05} C ${-HR * 1.08} ${-HR * 1.12} ${HR * 1.08} ${-HR * 1.12} ${HR * 1.0} ${-HR * 0.05} C ${HR * 0.7} ${-HR * 0.42} ${-HR * 0.7} ${-HR * 0.42} ${-HR * 1.0} ${-HR * 0.05} Z`;
    return <g>
      <path d={cap} fill={c} stroke={PK} strokeWidth={lw} strokeLinejoin="round" />
      <path d={`M ${-HR * 0.5} ${-HR * 0.72} Q 0 ${-HR * 0.9} ${HR * 0.45} ${-HR * 0.74}`} stroke={mix(c, '#ffffff', 0.25)} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      {s === 'bun' && <circle cx={0} cy={-HR * 1.08} r={HR * 0.3} fill={c} stroke={PK} strokeWidth={lw} />}
    </g>;
  };
  const hat = (): React.ReactNode => {
    const c = look.hatC ?? '#2a2630', h = look.hat;
    if (!h || h === 'none') return null;
    if (h === 'mortar') return <g><path d={`M ${-HR * 0.8} ${-HR * 0.62} Q 0 ${-HR * 0.9} ${HR * 0.8} ${-HR * 0.62} L ${HR * 0.76} ${-HR * 0.86} L ${-HR * 0.76} ${-HR * 0.86} Z`} fill={c} stroke={PK} strokeWidth={lw} /><path d={`M ${-HR * 1.2} ${-HR * 0.95} L 0 ${-HR * 1.2} L ${HR * 1.2} ${-HR * 0.95} L 0 ${-HR * 0.72} Z`} fill={c} stroke={PK} strokeWidth={lw} strokeLinejoin="round" /><path d={`M 0 ${-HR * 0.96} Q ${HR * 0.7} ${-HR * 0.9} ${HR * 0.8} ${-HR * 0.45}`} stroke="#d8a838" strokeWidth={5} fill="none" /></g>;
    if (h === 'tophat') return <g><rect x={-HR * 0.62} y={-HR * 1.75} width={HR * 1.24} height={HR * 1.0} fill={c} stroke={PK} strokeWidth={lw} /><rect x={-HR * 0.62} y={-HR * 0.95} width={HR * 1.24} height={HR * 0.16} fill="#8a2a2a" /><path d={`M ${-HR * 1.02} ${-HR * 0.72} Q 0 ${-HR * 0.85} ${HR * 1.02} ${-HR * 0.72} L ${HR * 0.9} ${-HR * 0.8} L ${-HR * 0.9} ${-HR * 0.8} Z`} fill={c} stroke={PK} strokeWidth={lw} /></g>;
    if (h === 'bowler') return <g><path d={`M ${-HR * 0.75} ${-HR * 0.7} C ${-HR * 0.8} ${-HR * 1.5} ${HR * 0.8} ${-HR * 1.5} ${HR * 0.75} ${-HR * 0.7} Z`} fill={c} stroke={PK} strokeWidth={lw} /><path d={`M ${-HR * 1.05} ${-HR * 0.66} Q 0 ${-HR * 0.8} ${HR * 1.05} ${-HR * 0.66}`} stroke={PK} strokeWidth={lw + 8} fill="none" strokeLinecap="round" /><path d={`M ${-HR * 1.05} ${-HR * 0.66} Q 0 ${-HR * 0.8} ${HR * 1.05} ${-HR * 0.66}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
    if (h === 'cowboy') return <g><path d={`M ${-HR * 0.7} ${-HR * 0.72} C ${-HR * 0.8} ${-HR * 1.55} ${-HR * 0.1} ${-HR * 1.3} 0 ${-HR * 1.45} C ${HR * 0.1} ${-HR * 1.3} ${HR * 0.8} ${-HR * 1.55} ${HR * 0.7} ${-HR * 0.72} Z`} fill={c} stroke={PK} strokeWidth={lw} /><path d={`M ${-HR * 1.4} ${-HR * 0.9} Q 0 ${-HR * 0.5} ${HR * 1.4} ${-HR * 0.9} Q 0 ${-HR * 0.62} ${-HR * 1.4} ${-HR * 0.9} Z`} fill={c} stroke={PK} strokeWidth={lw} /></g>;
    if (h === 'feather') return <g>{[-0.4, 0, 0.4].map((u, i) => <path key={i} d={`M ${u * HR} ${-HR * 0.8} Q ${u * HR * 1.6} ${-HR * 1.5} ${u * HR * 1.3} ${-HR * 1.9} Q ${u * HR * 0.8} ${-HR * 1.4} ${u * HR} ${-HR * 0.8} Z`} fill={['#d84a3a', '#2a9a7a', '#e8b030'][i]} stroke={PK} strokeWidth={lw - 1} />)}<path d={`M ${-HR * 0.95} ${-HR * 0.5} Q 0 ${-HR * 0.95} ${HR * 0.95} ${-HR * 0.5}`} stroke={PK} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M ${-HR * 0.95} ${-HR * 0.5} Q 0 ${-HR * 0.95} ${HR * 0.95} ${-HR * 0.5}`} stroke="#3a8a6a" strokeWidth={12} fill="none" strokeLinecap="round" /></g>;
    if (h === 'hood') return <path d={`M ${-HR * 0.98} ${HR * 0.3} C ${-HR * 1.08} ${-HR * 1.05} ${HR * 1.08} ${-HR * 1.05} ${HR * 0.98} ${HR * 0.3} C ${HR * 0.92} ${-HR * 0.55} ${-HR * 0.92} ${-HR * 0.55} ${-HR * 0.98} ${HR * 0.3} Z`} fill={c} stroke={PK} strokeWidth={lw} />;
    if (h === 'crown') return <g><path d={`M ${-HR * 0.7} ${-HR * 0.62} L ${-HR * 0.78} ${-HR * 1.25} L ${-HR * 0.4} ${-HR * 0.95} L 0 ${-HR * 1.38} L ${HR * 0.4} ${-HR * 0.95} L ${HR * 0.78} ${-HR * 1.25} L ${HR * 0.7} ${-HR * 0.62} Z`} fill="#e8b830" stroke={PK} strokeWidth={lw} strokeLinejoin="round" />{[-0.4, 0, 0.4].map((u) => <circle key={u} cx={u * HR} cy={-HR * 0.78} r={8} fill={u ? '#c8402a' : '#3a6ab0'} stroke={PK} strokeWidth={2} />)}</g>;
    if (h === 'helmet') return <g><path d={`M ${-HR * 0.98} ${-HR * 0.15} C ${-HR * 1.05} ${-HR * 1.2} ${HR * 1.05} ${-HR * 1.2} ${HR * 0.98} ${-HR * 0.15} Z`} fill="#9aa0aa" stroke={PK} strokeWidth={lw} /><path d={`M -8 ${-HR * 0.2} V ${HR * 0.25}`} stroke={PK} strokeWidth={14} /><path d={`M -8 ${-HR * 0.2} V ${HR * 0.25}`} stroke="#9aa0aa" strokeWidth={8} /><path d={`M ${-HR * 0.5} ${-HR * 0.85} Q 0 ${-HR * 1.05} ${HR * 0.5} ${-HR * 0.85}`} stroke="#ffffff" strokeWidth={5} opacity={0.4} fill="none" /></g>;
    if (h === 'topknot') return <g><circle cx={0} cy={-HR * 1.05} r={HR * 0.22} fill={look.hair} stroke={PK} strokeWidth={lw} /><rect x={-HR * 0.12} y={-HR * 0.92} width={HR * 0.24} height={HR * 0.12} fill="#c8402a" /></g>;
    return null;
  };
  return (
    <g transform={`scale(${facing * (look.scale ?? 1)} ${look.scale ?? 1}) rotate(${P.lean * 0.4})`}>
      <defs>
        <clipPath id={`${id}hc`}><circle cx={0} cy={0} r={HR} /></clipPath>
        <clipPath id={`${id}bc`}><path d={body} /></clipPath>
      </defs>
      {/* ножки */}
      {legs.map((d, i) => <path key={i} d={d} stroke={look.legs ?? PK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      {feet.map((p, i) => <ellipse key={`f${i}`} cx={p.x} cy={p.y} rx={17} ry={8} fill={PK} />)}
      {/* задняя рука */}
      <path d={L.d} stroke={PK} strokeWidth={lw + 8} fill="none" strokeLinecap="round" />
      <path d={L.d} stroke={mix(cl, '#000000', 0.12)} strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={L.hx} cy={L.hy} r={11} fill={sk} stroke={PK} strokeWidth={lw - 1} />
      {/* корпус */}
      {long && <path d={`M ${-W * 0.46} ${hipY - 30} L ${-W * 0.5} ${-22} Q 0 ${-6} ${W * 0.5} ${-22} L ${W * 0.46} ${hipY - 30} Z`} fill={cl} stroke={PK} strokeWidth={lw} strokeLinejoin="round" />}
      <path d={body} fill={cl} stroke={PK} strokeWidth={lw} strokeLinejoin="round" />
      <g clipPath={`url(#${id}bc)`}>
        <ellipse cx={W * 0.42} cy={(top + hipY) / 2 + 10} rx={W * 0.3} ry={TH * 0.62} fill={sh} opacity={0.55} />
        <ellipse cx={-W * 0.3} cy={top + 40} rx={W * 0.12} ry={TH * 0.25} fill="#ffffff" opacity={0.1} />
        {!back && (look.top === 'suit' || look.top === 'jacket' || look.top === 'coat') && <g>
          <path d={`M -26 ${top - 6} L 0 ${top + 70} L 26 ${top - 6} Z`} fill={look.cloth2 ?? '#f4f2ee'} stroke={PK} strokeWidth={3} />
          {look.tie && <g transform={`rotate(${Math.sin(f / 9 + ph) * 3} 0 ${top + 4})`}><path d={`M -8 ${top + 4} L 8 ${top + 4} L 6 ${top + 68} L 0 ${top + 80} L -6 ${top + 68} Z`} fill={look.tie} stroke={PK} strokeWidth={3} /></g>}
          <path d={`M -26 ${top - 6} L -6 ${top + 90} M 26 ${top - 6} L 6 ${top + 90}`} stroke={PK} strokeWidth={4} />
          {[0, 1, 2].map((k) => <circle key={k} cx={0} cy={top + 110 + k * 34} r={4} fill={PK} />)}
          {look.top === 'jacket' && <path d={`M 0 ${top + 70} V ${hipY - 4}`} stroke="#c8c8c8" strokeWidth={3} strokeDasharray="6 4" />}
        </g>}
        {!back && look.top === 'shirt' && <g><path d={`M -24 ${top - 4} L 0 ${top + 22} L 24 ${top - 4}`} fill="none" stroke={PK} strokeWidth={4} />{look.tie && <path d={`M -7 ${top + 18} L 7 ${top + 18} L 5 ${top + 80} L 0 ${top + 90} L -5 ${top + 80} Z`} fill={look.tie} stroke={PK} strokeWidth={3} />}{[0, 1, 2, 3].map((k) => <circle key={k} cx={0} cy={top + 40 + k * 36} r={3.5} fill={PK} />)}</g>}
        {!back && look.top === 'sweater' && <g><path d={`M -34 ${top - 2} Q 0 ${top + 26} 34 ${top - 2}`} stroke={look.cloth2 ?? '#f4f2ee'} strokeWidth={9} fill="none" /><path d={`M ${-W} ${hipY - 18} H ${W}`} stroke={sh} strokeWidth={10} /></g>}
        {!back && (look.top === 'robe' || look.top === 'tunic' || look.top === 'dress') && <path d={`M -36 ${top - 2} Q 0 ${top + 34} 36 ${top - 2}`} stroke={look.cloth2 ?? mix(cl, '#ffffff', 0.4)} strokeWidth={10} fill="none" />}
        {look.top === 'tunic' && <rect x={-W} y={hipY - 70} width={W * 2} height={14} fill={look.cloth2 ?? '#c8a040'} />}
      </g>
      {/* голова */}
      <g transform={`translate(${facing < 0 ? 0 : 0} ${headY}) rotate(${P.tilt})`}>
        {!back && look.hairStyle !== 'bob' && look.hairStyle !== 'long' && look.hat !== 'hood' && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * HR * 0.98} cy={8} rx={14} ry={20} fill={sk} stroke={PK} strokeWidth={lw - 1} />)}
        {look.hat === 'hood' && <path d={`M ${-HR * 1.25} ${HR * 0.9} C ${-HR * 1.4} ${-HR * 1.45} ${HR * 1.4} ${-HR * 1.45} ${HR * 1.25} ${HR * 0.9} Z`} fill={look.hatC ?? '#5a4434'} stroke={PK} strokeWidth={lw} />}
        {(look.hairStyle === 'bob' || look.hairStyle === 'long') && <path d={`M ${-HR * 1.08} ${HR * (look.hairStyle === 'long' ? 1.3 : 0.75)} C ${-HR * 1.25} ${-HR * 1.25} ${HR * 1.25} ${-HR * 1.25} ${HR * 1.08} ${HR * (look.hairStyle === 'long' ? 1.3 : 0.75)} Z`} fill={look.hair} stroke={PK} strokeWidth={lw} />}
        <circle cx={0} cy={0} r={HR} fill={sk} stroke={PK} strokeWidth={lw} />
        <g clipPath={`url(#${id}hc)`}><circle cx={HR * 0.55} cy={HR * 0.25} r={HR * 0.95} fill={mix(sk, '#5a3030', 0.16)} opacity={0.55} /><circle cx={-HR * 0.35} cy={-HR * 0.4} r={HR * 0.3} fill="#ffffff" opacity={0.12} /></g>
        {back ? <path d={`M ${-HR * 1.0} ${HR * 0.25} C ${-HR * 1.1} ${-HR * 1.12} ${HR * 1.1} ${-HR * 1.12} ${HR * 1.0} ${HR * 0.25} C ${HR * 0.5} ${HR * 0.45} ${-HR * 0.5} ${HR * 0.45} ${-HR * 1.0} ${HR * 0.25} Z`} fill={look.hairStyle === 'bald' ? sk : look.hair} stroke={PK} strokeWidth={lw} /> : <>
          {/* лицо */}
          {[-1, 1].map((sd) => blink
            ? <path key={sd} d={`M ${sd * eyeX + gx - 8} ${eyeY} q 8 4 16 0`} stroke={PK} strokeWidth={4} fill="none" strokeLinecap="round" />
            : <g key={sd}><ellipse cx={sd * eyeX + gx} cy={eyeY} rx={6.5 * Math.min(1.3, P.eye)} ry={8 * P.eye} fill={PK} />{P.eye > 1.2 && <circle cx={sd * eyeX + gx - 2} cy={eyeY - 4} r={2.4} fill="#fff" />}</g>)}
          {[-1, 1].map((sd) => <path key={`b${sd}`} d={`M ${sd * (eyeX - 14) + gx} ${eyeY - 24 - P.brow * 8 + (P.brow < 0 ? sd * 0 : 0)} L ${sd * (eyeX + 12) + gx} ${eyeY - 26 - P.brow * 10 - (P.brow < 0 ? -P.brow * 8 : 0)}`} stroke={look.brows === 'thick' ? look.hair : PK} strokeWidth={look.brows === 'thick' ? 8 : 5} strokeLinecap="round" />)}
          {look.glasses && <g fill="none" stroke={PK} strokeWidth={3.5}><circle cx={-eyeX + gx} cy={eyeY} r={20} /><circle cx={eyeX + gx} cy={eyeY} r={20} /><path d={`M ${-eyeX + 20 + gx} ${eyeY} H ${eyeX - 20 + gx} M ${-eyeX - 20 + gx} ${eyeY - 2} L ${-HR * 0.95} ${eyeY - 8} M ${eyeX + 20 + gx} ${eyeY - 2} L ${HR * 0.95} ${eyeY - 8}`} /></g>}
          {P.mouth > 0.15
            ? <ellipse cx={gx * 0.6} cy={34} rx={10 + P.mouth * 4} ry={4 + P.mouth * 12} fill="#5a1e26" stroke={PK} strokeWidth={3} />
            : <path d={`M ${-14 + gx * 0.6} ${32} Q ${gx * 0.6} ${32 + P.smile * 12} ${14 + gx * 0.6} ${32}`} stroke={PK} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
          {look.beard === 'mustache' && <path d={`M -26 ${24} Q -12 ${14} 0 ${22} Q 12 ${14} 26 ${24} Q 12 ${30} 0 ${26} Q -12 ${30} -26 ${24} Z`} fill={look.hair} stroke={PK} strokeWidth={3} />}
          {look.beard === 'full' && <path d={`M ${-HR * 0.9} ${HR * 0.05} C ${-HR * 0.9} ${HR * 0.9} ${-HR * 0.3} ${HR * 1.25} 0 ${HR * 1.25} C ${HR * 0.3} ${HR * 1.25} ${HR * 0.9} ${HR * 0.9} ${HR * 0.9} ${HR * 0.05} C ${HR * 0.6} ${HR * 0.5} ${HR * 0.3} ${HR * 0.28} 0 ${HR * 0.3} C ${-HR * 0.3} ${HR * 0.28} ${-HR * 0.6} ${HR * 0.5} ${-HR * 0.9} ${HR * 0.05} Z`} fill={look.hair} stroke={PK} strokeWidth={lw} />}
          {look.beard === 'stubble' && <path d={`M ${-HR * 0.6} ${HR * 0.3} C ${-HR * 0.4} ${HR * 0.85} ${HR * 0.4} ${HR * 0.85} ${HR * 0.6} ${HR * 0.3}`} fill={mix(sk, '#000000', 0.16)} opacity={0.5} />}
        </>}
        {!back && hair()}
        {hat()}
      </g>
      {/* передняя рука и предмет */}
      {hold && <g transform={`translate(${Rr.hx} ${Rr.hy})`}>{hold}</g>}
      <path d={Rr.d} stroke={PK} strokeWidth={lw + 8} fill="none" strokeLinecap="round" />
      <path d={Rr.d} stroke={mix(cl, '#000000', 0.06)} strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={Rr.hx} cy={Rr.hy} r={11} fill={sk} stroke={PK} strokeWidth={lw - 1} />
    </g>
  );
};

/* люди эпох ролика 4 */
export const PL: Record<string, PepLook> = {
  student: {skin: '#f2d2b4', hair: '#5a3a22', hairStyle: 'side', top: 'robe', cloth: '#2c2a3c', cloth2: '#8a2a2a', hat: 'mortar'},
  student2: {skin: '#ecc4a0', hair: '#b06a3a', hairStyle: 'curly', top: 'robe', cloth: '#3e2e2e', cloth2: '#2a4a8a'},
  master: {skin: '#f0d0b0', hair: '#e8e4dc', hairStyle: 'bald', top: 'robe', cloth: '#4a3a5a', cloth2: '#d8a030', beard: 'full', hat: 'mortar', wide: 1.15},
  monk: {skin: '#ecc8a6', hair: '#6a4a2a', hairStyle: 'short', top: 'robe', cloth: '#6a5040', hat: 'hood', hatC: '#5a4434'},
  aztec: {skin: '#c08a5c', hair: '#1a1412', hairStyle: 'short', top: 'tunic', cloth: '#f1ead6', cloth2: '#c8402a', hat: 'feather'},
  aztecW: {skin: '#c8905e', hair: '#1a1412', hairStyle: 'long', top: 'dress', cloth: '#f4ecd8', cloth2: '#2a8a8a'},
  inventor: {skin: '#f2d6b6', hair: '#6a4a2a', hairStyle: 'side', top: 'suit', cloth: '#3a3440', tie: '#8a2a2a', beard: 'mustache', hat: 'tophat'},
  clerk: {skin: '#f0d2b2', hair: '#2a2420', hairStyle: 'short', top: 'suit', cloth: '#2e3446', tie: '#c8a040', glasses: true},
  darwin: {skin: '#f0d0b0', hair: '#e8e4dc', hairStyle: 'bald', top: 'coat', cloth: '#3a3a3a', beard: 'full'},
  lincoln: {skin: '#ecc8a6', hair: '#1e1a1a', hairStyle: 'short', top: 'suit', cloth: '#1e1c24', tie: '#1e1c24', beard: 'full', hat: 'tophat', scale: 1.08},
  samurai: {skin: '#f0d2ae', hair: '#1a1412', hairStyle: 'short', top: 'robe', cloth: '#3a4a6a', cloth2: '#c8402a', hat: 'topknot'},
  cowboy: {skin: '#e8b88a', hair: '#6a4a2a', hairStyle: 'short', top: 'shirt', cloth: '#8a5a34', hat: 'cowboy', hatC: '#7a5030', beard: 'stubble'},
  woman: {skin: '#f2d4b8', hair: '#c8803a', hairStyle: 'bob', top: 'sweater', cloth: '#3a7a6a'},
  modern: {skin: '#f2d6b6', hair: '#2a2420', hairStyle: 'short', top: 'jacket', cloth: '#1e1e24', glasses: true},
  king: {skin: '#f0d0b0', hair: '#8a4a2a', hairStyle: 'short', top: 'robe', cloth: '#8a2a2a', cloth2: '#e8b830', beard: 'full', hat: 'crown', wide: 1.1},
  guard: {skin: '#ecc8a6', hair: '#3a2a20', hairStyle: 'short', top: 'tunic', cloth: '#4a5a8a', cloth2: '#c8a040', hat: 'helmet', beard: 'stubble'},
  townsman: {skin: '#ecc4a0', hair: '#6a4a2a', hairStyle: 'short', top: 'tunic', cloth: '#7a6a4a', cloth2: '#5a4a34', beard: 'stubble'},
  townswoman: {skin: '#f2d4b8', hair: '#8a5a2a', hairStyle: 'long', top: 'dress', cloth: '#8a5a5a', cloth2: '#f4ecd8'},
  hepu: {skin: '#d49866', hair: '#2a1a10', hairStyle: 'short', top: 'tunic', cloth: '#f1ead6', cloth2: '#c9a24a', brows: 'thick', hat: 'bowler'},
};
