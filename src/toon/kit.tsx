// Набор рисованной моушен-графики для мультяшных роликов (22.11): всё в одном стиле — толстый неровный контур,
// плоская заливка с одной тенью, рукописный шрифт, «дрожащий» контур даёт ToonFrame (фильтр boil).
import React from 'react';
import {Audio, Sequence, spring, staticFile, useCurrentFrame} from 'remotion';
import {INK, SW, HAND_FONT, cl} from './HepuTest';
import {Safe} from './camMove';

export const PAPER = '#f3e2bf';
export const PAPER_SH = '#dcc59a';

// звук в момент события; at — в кадрах той же шкалы f, что и у компонента (сдвиг f относительно настоящего кадра учитывается)
// метка для QA-зонда: видна ровно в первый кадр звука
const SfxMark: React.FC<{name: string}> = ({name}) => (useCurrentFrame() === 0 ? React.createElement('g', {'data-qa-sfx': name}) : null);
// «дыры» в сцене: абсолютные кадры, где сцену закрывает врезка (En02)
export const HoleCtx = React.createContext<{from: number; holes: [number, number][]} | null>(null);
export const Cue: React.FC<{f: number; at: number; name: string; vol?: number}> = ({f, at, name, vol = 0.24}) => {
  const rf = useCurrentFrame();
  const c = Math.round(at - (f - rf));
  if (c < 0 || c > 100000) return null;
  // звук сцены не играет, пока поверх неё стоит врезка (другой кадр)
  const hc = React.useContext(HoleCtx);
  if (hc && hc.holes.some(([a, b]) => hc.from + c >= a - 2 && hc.from + c < b)) return null;
  return <Sequence from={c} durationInFrames={60} layout="none"><Audio src={staticFile(`sfx/toon/${name}.wav`)} volume={vol} /><SfxMark name={name} /></Sequence>;
};
const hash = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
export const popName = (s: string) => ['pop_a', 'pop_b', 'pop_c'][hash(s) % 3];

export const pop = (f: number, at: number, fps = 30, damping = 10) => (f < at ? 0 : spring({frame: f - at, fps, config: {damping, stiffness: 190}}));
export const ease01 = (f: number, a: number, b: number) => cl(f, a, b, 0, 1, (t) => t * t * (3 - 2 * t));

/* ---------- текст ---------- */

export const HandText: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; color?: string; rot?: number; anchor?: 'start' | 'middle' | 'end'; outline?: number; until?: number}> = ({f, at, x, y, text, size = 64, color = '#fff4dc', rot = 0, anchor = 'middle', outline, until}) => {
  const p = pop(f, at);
  const cue = <Cue f={f} at={at} name={popName(text)} vol={0.24} />;
  if (p <= 0) return cue;
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  if (out <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.4 + 0.6 * p})`} opacity={Math.min(1, p * 2) * out}>
      {cue}
      <text x={0} y={0} textAnchor={anchor} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size}
        fill={color} stroke={INK} strokeWidth={outline ?? size / 8} strokeLinejoin="round" paintOrder="stroke">{text}</text>
    </g>
  );
};

// бумажная карточка с подписью
export const Label: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; rot?: number; w?: number; fill?: string; until?: number}> = ({f, at, x, y, text, size = 46, rot = -2, w, fill = PAPER, until}) => {
  const p = pop(f, at);
  const cue = <Cue f={f} at={at} name="card" vol={0.3} />;
  if (p <= 0) return cue;
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  if (out <= 0) return null;
  const W = w ?? text.length * size * 0.6 + 60, H = size * 1.45;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.3 + 0.7 * p})`} opacity={out}>
      {cue}
      <path d={`M ${-W / 2} ${-H / 2 + 4} L ${W / 2 - 3} ${-H / 2} L ${W / 2 + 2} ${H / 2 - 2} L ${-W / 2 + 3} ${H / 2 + 3} Z`} fill="#000" opacity={0.2} transform="translate(8 10)" />
      <path d={`M ${-W / 2} ${-H / 2 + 4} L ${W / 2 - 3} ${-H / 2} L ${W / 2 + 2} ${H / 2 - 2} L ${-W / 2 + 3} ${H / 2 + 3} Z`} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <text x={0} y={4} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill="#2a1408">{text}</text>
    </g>
  );
};

/* ---------- линии, которые рисуются ---------- */

export const Draw: React.FC<{f: number; at: number; dur?: number; d: string; color?: string; width?: number; outline?: boolean; dash?: string; opacity?: number}> = ({f, at, dur = 20, d, color = INK, width = 8, outline = false, dash, opacity = 1}) => {
  const k = ease01(f, at, at + dur);
  const cue = dur >= 10 ? <Cue f={f} at={at} name="pencil" vol={0.16} /> : null;
  if (k <= 0) return cue;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={opacity}>
      {cue}
      {outline && <path d={d} pathLength={1} stroke={INK} strokeWidth={width + 8} strokeDasharray="1 1" strokeDashoffset={1 - k} />}
      {dash
        ? <g mask={undefined}><path d={d} pathLength={1} stroke={color} strokeWidth={width} strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={0} /><path d={d} stroke={color} strokeWidth={width} strokeDasharray={dash} opacity={k >= 1 ? 1 : 0} /></g>
        : <path d={d} pathLength={1} stroke={color} strokeWidth={width} strokeDasharray="1 1" strokeDashoffset={1 - k} />}
    </g>
  );
};

// стрелка-указатель: кривая от (x1,y1) к (x2,y2), наконечник появляется в конце
export const Arrow: React.FC<{f: number; at: number; x1: number; y1: number; x2: number; y2: number; bend?: number; color?: string; width?: number; dur?: number}> = ({f, at, x1, y1, x2, y2, bend = 0.25, color = '#fff4dc', width = 9, dur = 14}) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
  const k = ease01(f, at, at + dur);
  const cue = <Cue f={f} at={at} name="pencil" vol={0.2} />;
  if (k <= 0) return cue;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const hl = Math.max(30, width * 3.3);
  const head = `M ${x2 - Math.cos(ang - 0.5) * hl} ${y2 - Math.sin(ang - 0.5) * hl} L ${x2} ${y2} L ${x2 - Math.cos(ang + 0.5) * hl} ${y2 - Math.sin(ang + 0.5) * hl}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {cue}
      <path d={d} pathLength={1} stroke={INK} strokeWidth={width + 8} strokeDasharray="1 1" strokeDashoffset={1 - k} />
      <path d={d} pathLength={1} stroke={color} strokeWidth={width} strokeDasharray="1 1" strokeDashoffset={1 - k} />
      {k > 0.95 && <><path d={head} stroke={INK} strokeWidth={width + 8} /><path d={head} stroke={color} strokeWidth={width} /></>}
    </g>
  );
};

/* ---------- плашки ---------- */

// лента-заголовок главы (сверху слева), держится ~3 с
export const ChapterBanner: React.FC<{f: number; num: string; title: string; at?: number; hold?: number}> = ({f, num, title, at = 6, hold = 96}) => {
  const p = pop(f, at, 30, 14);
  const out = cl(f, at + hold, at + hold + 14, 0, 1);
  const cues = <><Cue f={f} at={at} name="card" vol={0.3} /><Cue f={f} at={at + 2} name="plink" vol={0.16} /></>;
  if (p <= 0 || out >= 1) return cues;
  const W = Math.max(520, title.length * 30 + 200);
  return (
    <g transform={`translate(${70 - (1 - p) * 700 - out * 800} 70) rotate(-2)`}>
      {cues}
      <path d={`M 0 0 L ${W} -6 L ${W - 30} 40 L ${W + 4} 86 L 4 92 Z`} fill="#000" opacity={0.25} transform="translate(8 10)" />
      <path d={`M 0 0 L ${W} -6 L ${W - 30} 40 L ${W + 4} 86 L 4 92 Z`} fill="#b8452f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <text x={30} y={48} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={36} fill="#ffd9a0">{num}</text>
      <text x={30 + num.length * 20 + 24} y={48} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#fff4dc" stroke={INK} strokeWidth={6} paintOrder="stroke">{title}</text>
    </g>
  );
};

// значок «челюсть отвисла»: фирменная плашка канала
export const JawBadge: React.FC<{f: number; at: number; n: number; x?: number; y?: number; until?: number}> = ({f, at, n, x = 1500, y = 160, until}) => {
  const p = pop(f, at, 30, 8);
  const cue = <Cue f={f} at={at} name="tada" vol={0.26} />;
  if (p <= 0) return cue;
  const out = until !== undefined ? cl(f, until, until + 10, 1, 0) : 1;
  return (
    <Safe x0={x - 285} x1={x + 335} y0={y - 95} y1={y + 95}><g transform={`translate(${x} ${y}) rotate(4) scale(${p})`} opacity={out}>
      {cue}
      <path d="M -270 -60 L 300 -70 L 320 60 L -260 70 Z" fill="#ffe36b" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <g transform="translate(-190 0) scale(0.9)">
        <circle cx={0} cy={-6} r={38} fill="#c97a45" stroke={INK} strokeWidth={5} />
        <circle cx={-13} cy={-14} r={11} fill="#fff8ea" stroke={INK} strokeWidth={3} /><circle cx={13} cy={-14} r={11} fill="#fff8ea" stroke={INK} strokeWidth={3} />
        <circle cx={-13} cy={-14} r={3} fill={INK} /><circle cx={13} cy={-14} r={3} fill={INK} />
        <ellipse cx={0} cy={16} rx={10} ry={16 + Math.sin(f / 3) * 2} fill="#4a0d14" stroke={INK} strokeWidth={3} />
      </g>
      <text x={60} y={6} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#2a1408">JAW-DROPPER #{n}</text>
    </g></Safe>
  );
};

/* ---------- фон-бумага для инфографики ---------- */

export const PaperBg: React.FC<{tint?: string}> = ({tint = PAPER}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill={tint} />
    {Array.from({length: 26}, (_, i) => (
      <path key={i} d={`M ${-100 + (i * 397) % 2100} ${(i * 263) % 1100} q 30 -8 60 0`} stroke={PAPER_SH} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
    ))}
  </g>
);

/* ---------- график, который рисуется ---------- */

// точки в координатах графика: x 0..1, y 0..1 (1 — верх)
export const HandChart: React.FC<{f: number; at: number; dur: number; x: number; y: number; w: number; h: number; pts: [number, number][]; color?: string; xLabels?: [number, string][]; yLabel?: string; fill?: string}> = ({f, at, dur, x, y, w, h, pts, color = '#d9472b', xLabels = [], yLabel, fill}) => {
  const P = pts.map(([px, py]) => [x + px * w, y + h - py * h]);
  let d = `M ${P[0][0]} ${P[0][1]}`;
  for (let i = 1; i < P.length; i++) {
    const [ax, ay] = P[i - 1], [bx, by] = P[i];
    d += ` C ${ax + (bx - ax) / 2} ${ay} ${ax + (bx - ax) / 2} ${by} ${bx} ${by}`;
  }
  const k = ease01(f, at, at + dur);
  const axes = pop(f, at - 10);
  return (
    <g>
      <Cue f={f} at={at} name="pencil" vol={0.18} />
      <g opacity={Math.min(1, axes * 2)}>
        <path d={`M ${x} ${y - 20} L ${x - 4} ${y + h} L ${x + w + 20} ${y + h + 4}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        {xLabels.map(([px, t], i) => (
          <g key={i}>
            <path d={`M ${x + px * w} ${y + h - 6} l 0 16`} stroke={INK} strokeWidth={5} />
            <text x={x + px * w} y={y + h + 50} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={36} fill="#2a1408">{t}</text>
          </g>
        ))}
        {yLabel && <text x={x - 20} y={y - 40} fontFamily={HAND_FONT} fontWeight={700} fontSize={38} fill="#2a1408">{yLabel}</text>}
      </g>
      {fill && k > 0 && (
        <g clipPath={undefined} opacity={0.35}>
          <path d={`${d} L ${P[P.length - 1][0]} ${y + h} L ${P[0][0]} ${y + h} Z`} fill={fill} clipPath={`inset(0 ${(1 - k) * 100}% 0 0)`} style={{clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}} />
        </g>
      )}
      <path d={d} pathLength={1} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - k} />
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - k} />
    </g>
  );
};

/* ---------- иконки (центр в 0,0, размер ~120) ---------- */

const o = {stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

export const Icon: React.FC<{name: string; f?: number}> = ({name, f = 0}) => {
  switch (name) {
    case 'ziggurat': return (<g {...o}>
      <path d="M -70 50 L 70 50 L 60 20 L -60 20 Z" fill="#d9a45a" /><path d="M -50 20 L 50 20 L 42 -10 L -42 -10 Z" fill="#e8b96c" />
      <path d="M -30 -10 L 30 -10 L 24 -36 L -24 -36 Z" fill="#f2cd85" /><path d="M -6 50 L -6 -36 L 6 -36 L 6 50" fill="#b9813f" /></g>);
    case 'tablet': return (<g {...o}><path d="M -50 -60 L 46 -64 L 52 60 L -46 64 Z" fill="#c9915a" />
      {[-34, -10, 14, 38].map((yy, i) => <g key={i} stroke={INK} strokeWidth={4}>{[-30, -8, 14, 34].map((xx, j) => <path key={j} d={`M ${xx} ${yy} l 8 -6 l 2 10`} fill="#7a4f2a" />)}</g>)}</g>);
    case 'crown': return (<g {...o}><path d="M -55 30 L -60 -30 L -28 0 L 0 -45 L 28 0 L 60 -30 L 55 30 Z" fill="#ffd24a" /><path d="M -55 30 L 55 30 L 52 48 L -52 48 Z" fill="#e0a82a" /></g>);
    case 'swords': return (<g {...o}><path d="M -50 50 L 40 -40 M 50 50 L -40 -40" stroke={INK} strokeWidth={22} /><path d="M -50 50 L 40 -40 M 50 50 L -40 -40" stroke="#c9d1d6" strokeWidth={10} />
      <path d="M -30 10 L -10 30 M 30 10 L 10 30" stroke="#8a5a2c" strokeWidth={10} /></g>);
    case 'scroll': return (<g {...o}><path d="M -50 -45 L 50 -45 L 50 45 L -50 45 Z" fill="#f3e2bf" /><ellipse cx={-50} cy={0} rx={12} ry={48} fill="#dcc59a" /><ellipse cx={50} cy={0} rx={12} ry={48} fill="#dcc59a" />
      <path d="M -28 -20 L 28 -20 M -28 0 L 28 0 M -28 20 L 16 20" stroke="#7a5a3a" strokeWidth={5} /></g>);
    case 'jug': return (<g {...o}><path d="M -30 -50 L 30 -50 L 26 -30 C 60 -10 56 40 30 56 L -30 56 C -56 40 -60 -10 -26 -30 Z" fill="#c4703c" />
      <path d="M -30 -50 C -20 -64 20 -64 30 -50" fill="#f5f0e0" /><path d="M 40 -20 C 70 -20 70 20 46 24" fill="none" /></g>);
    case 'coins': return (<g {...o}><path d="M -46 56 C -70 10 -40 -30 -16 -36 L -24 -52 L 24 -52 L 16 -36 C 40 -30 70 10 46 56 Z" fill="#b08a55" />
      <circle cx={-40} cy={56} r={16} fill="#ffd24a" /><circle cx={-10} cy={62} r={16} fill="#ffd24a" /><text x={0} y={18} textAnchor="middle" fontFamily={HAND_FONT} fontSize={48} fontWeight={700} fill={INK} stroke="none">$</text></g>);
    case 'pharaoh': return (<g {...o}><path d="M -50 60 L -46 -20 C -40 -60 40 -60 46 -20 L 50 60 Z" fill="#f2cd85" />
      {[-30, -10, 10, 30].map((xx, i) => <path key={i} d={`M ${xx} -30 L ${xx} 60`} stroke="#2f6bb3" strokeWidth={8} />)}<circle cx={0} cy={-48} r={10} fill="#ffd24a" /></g>);
    case 'pyramid': return (<g {...o}><path d="M -70 50 L 0 -55 L 70 50 Z" fill="#f0c07a" /><path d="M 0 -55 L 70 50 L 18 50 Z" fill="#c4824a" /></g>);
    case 'stonehenge': return (<g {...o}>{[-60, -20, 20, 60].map((xx, i) => <path key={i} d={`M ${xx - 14} 50 L ${xx - 12} -20 L ${xx + 12} -22 L ${xx + 14} 50 Z`} fill="#9aa3a6" />)}
      <path d="M -76 -20 L -6 -26 L -4 -40 L -76 -36 Z M 6 -26 L 76 -22 L 76 -36 L 4 -40 Z" fill="#b7bec1" /></g>);
    case 'sarcophagus': return (<g {...o}><path d="M -30 -66 C -12 -76 12 -76 30 -66 L 40 60 C 20 72 -20 72 -40 60 Z" fill="#ffd24a" />
      <ellipse cx={0} cy={-40} rx={18} ry={20} fill="#c97a45" /><path d="M -18 -2 L 18 -2 M -22 18 L 22 18 M -24 38 L 24 38" stroke="#2f6bb3" strokeWidth={6} /></g>);
    case 'thermo': return (<g {...o}><path d="M -14 40 L -14 -60 C -14 -78 14 -78 14 -60 L 14 40" fill="#fff8ea" /><circle cx={0} cy={56} r={26} fill="#d9472b" />
      <path d={`M 0 50 L 0 ${30 - 80 * Math.min(1, Math.max(0, f))}`} stroke="#d9472b" strokeWidth={12} /></g>);
    case 'spear': return (<g {...o}><path d="M -60 60 L 50 -50" stroke={INK} strokeWidth={16} /><path d="M -60 60 L 50 -50" stroke="#8a5a2c" strokeWidth={7} />
      <path d="M 50 -50 L 40 -20 L 64 -64 L 20 -40 Z" fill="#8e9aa3" /></g>);
    case 'skull': return (<g {...o}><path d="M -44 10 C -50 -50 50 -50 44 10 C 44 30 30 34 26 50 L -26 50 C -30 34 -44 30 -44 10 Z" fill="#f5f0e0" />
      <circle cx={-18} cy={0} r={12} fill={INK} /><circle cx={18} cy={0} r={12} fill={INK} /><path d="M -12 50 L -12 36 M 0 50 L 0 36 M 12 50 L 12 36" strokeWidth={4} /></g>);
    case 'germ': return (<g {...o}>{Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M ${Math.cos(a) * 40} ${Math.sin(a) * 40} L ${Math.cos(a) * 62} ${Math.sin(a) * 62}`} strokeWidth={8} />; })}
      <circle cx={0} cy={0} r={42} fill="#8fc45a" /><circle cx={-14} cy={-8} r={7} fill={INK} /><circle cx={14} cy={-8} r={7} fill={INK} /><path d="M -14 16 Q 0 6 14 16" fill="none" strokeWidth={5} /></g>);
    case 'storm': return (<g {...o}><path d="M -60 0 C -70 -40 -20 -60 0 -40 C 20 -70 70 -50 60 -10 C 80 0 70 30 50 30 L -50 30 C -76 30 -80 6 -60 0 Z" fill="#c9d6e2" />
      {[-30, 0, 30].map((xx, i) => <path key={i} d={`M ${xx} 44 l -6 14 M ${xx + 6} 66 l -4 10`} stroke="#ffffff" strokeWidth={8} />)}</g>);
    case 'iceGrass': return (<g {...o}><path d="M -70 50 L 70 50 L 70 10 L -70 10 Z" fill="#bfe3f0" />
      {[-50, -25, 0, 25, 50].map((xx, i) => <path key={i} d={`M ${xx} 44 l -6 -40 M ${xx + 4} 44 l 8 -36`} stroke="#7cb35a" strokeWidth={5} />)}<path d="M -60 18 l 30 -4 M 10 22 l 40 -6" stroke="#ffffff" strokeWidth={5} /></g>);
    case 'fire': return (<g {...o}><path d={`M 0 ${-70 + Math.sin(f / 3) * 6} C 40 -30 60 0 40 40 C 30 60 -30 60 -40 40 C -60 0 -30 -20 -20 -40 C -10 -20 0 -20 0 ${-70 + Math.sin(f / 3) * 6} Z`} fill="#f08a3a" />
      <path d="M 0 -20 C 20 0 26 20 14 40 L -14 40 C -26 20 -14 0 0 -20 Z" fill="#ffd24a" /></g>);
    case 'trophy': return (<g {...o}><path d="M -40 -50 L 40 -50 C 40 0 20 20 0 24 C -20 20 -40 0 -40 -50 Z" fill="#ffd24a" /><path d="M -10 24 L 10 24 L 12 44 L -12 44 Z" fill="#e0a82a" />
      <path d="M -34 44 L 34 44 L 34 58 L -34 58 Z" fill="#8a5a2c" /><path d="M -40 -40 C -70 -40 -64 0 -34 -6 M 40 -40 C 70 -40 64 0 34 -6" fill="none" /></g>);
    case 'calendar': return (<g {...o}><path d="M -50 -50 L 50 -50 L 50 56 L -50 56 Z" fill="#fff8ea" /><path d="M -50 -50 L 50 -50 L 50 -22 L -50 -22 Z" fill="#d9472b" />
      <path d="M -30 -60 L -30 -40 M 30 -60 L 30 -40" strokeWidth={8} /></g>);
    case 'hourglass': return (<g {...o}><path d="M -40 -60 L 40 -60 M -40 60 L 40 60" strokeWidth={10} /><path d="M -32 -60 C -32 -10 32 -10 32 -60 Z M -32 60 C -32 10 32 10 32 60 Z" fill="#fff8ea" />
      <path d="M -20 60 C -20 34 20 34 20 60 Z" fill="#e8b96c" /></g>);
    case 'wheat': return (<g {...o}><path d="M 0 60 L 0 -50" stroke="#c9a14a" strokeWidth={6} />
      {[-40, -20, 0].map((yy, i) => <g key={i}><ellipse cx={-14} cy={yy} rx={10} ry={18} fill="#e8c35a" transform={`rotate(-30 -14 ${yy})`} /><ellipse cx={14} cy={yy} rx={10} ry={18} fill="#e8c35a" transform={`rotate(30 14 ${yy})`} /></g>)}</g>);
    case 'mutation': return (<g {...o}><circle cx={0} cy={0} r={40} fill="#f5f0e0" /><path d="M -20 -20 L 20 20 M 20 -20 L -20 20" stroke="#d9472b" strokeWidth={12} /></g>);
    case 'trash': return (<g {...o}><path d="M -40 -40 L 40 -40 L 32 56 L -32 56 Z" fill="#9aa3a6" /><path d="M -50 -40 L 50 -40 M -16 -52 L 16 -52" strokeWidth={8} />
      <path d="M -14 -20 L -12 40 M 14 -20 L 12 40" strokeWidth={5} /></g>);
    case 'island': return (<g {...o}><path d="M -80 30 C -60 -10 -20 -30 20 -24 C 60 -20 80 10 70 30 Z" fill="#86a95c" /><path d="M -110 40 L 110 40" stroke="#3f9aa6" strokeWidth={10} /></g>);
    case 'drop': return (<g {...o}><path d="M 0 -60 C 24 -24 40 0 40 20 C 40 46 -40 46 -40 20 C -40 0 -24 -24 0 -60 Z" fill="#bfe6ff" /></g>);
    case 'house': return (<g {...o}><path d="M -50 56 L -50 -4 L 0 -50 L 50 -4 L 50 56 Z" fill="#e8b96c" /><path d="M -64 0 L 0 -60 L 64 0" fill="none" strokeWidth={10} /><path d="M -12 56 L -12 20 L 12 20 L 12 56" fill="#8a5a2c" /></g>);
    case 'shop': return (<g {...o}><path d="M -56 56 L -56 -10 L 56 -10 L 56 56 Z" fill="#f3e2bf" /><path d="M -64 -10 L -56 -44 L 56 -44 L 64 -10 Z" fill="#d9472b" /><path d="M -30 56 L -30 16 L 0 16 L 0 56" fill="#7fbfc2" /></g>);
    case 'bush': return (<g {...o}><path d="M -10 56 L -6 20 M 10 56 L 6 24" stroke="#5a3a22" strokeWidth={8} />
      <path d="M -60 30 C -80 0 -50 -30 -24 -24 C -20 -56 20 -60 30 -30 C 60 -40 80 0 60 30 Z" fill="#6f9a4a" /><circle cx={-20} cy={0} r={6} fill="#d9472b" /><circle cx={24} cy={-10} r={6} fill="#d9472b" /></g>);
    case 'dna': return (<g {...o}>{Array.from({length: 7}, (_, i) => { const y = -60 + i * 20, k = Math.sin(i * 0.9); return <path key={i} d={`M ${-36 * k} ${y} L ${36 * k} ${y}`} stroke="#7a5a3a" strokeWidth={5} />; })}
      <path d="M -36 -60 C 36 -40 36 -20 -36 0 C -36 0 36 20 36 60 M 36 -60 C -36 -40 -36 -20 36 0 C 36 0 -36 20 -36 60" fill="none" stroke="#d9472b" strokeWidth={8} /></g>);
    case 'cross': return (<g {...o}><path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke={INK} strokeWidth={26} /><path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke="#d9472b" strokeWidth={14} /></g>);
    default: return null;
  }
};

export const IconPop: React.FC<{f: number; at: number; x: number; y: number; name: string; s?: number; label?: string; labelSize?: number; until?: number}> = ({f, at, x, y, name, s = 1, label, labelSize = 40, until}) => {
  const p = pop(f, at, 30, 9);
  const cue = <Cue f={f} at={at} name={popName(name + x)} vol={0.26} />;
  if (p <= 0) return cue;
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  if (out <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * p})`} opacity={out}>
      {cue}
      <Icon name={name} f={f} />
      {label && <text x={0} y={100} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={labelSize} fill="#fff4dc" stroke={INK} strokeWidth={labelSize / 7} paintOrder="stroke">{label}</text>}
    </g>
  );
};

// крупный счётчик лет «2560 BC → …»
export const Counter: React.FC<{f: number; a: number; b: number; from: number; to: number; x: number; y: number; fmt: (v: number) => string; size?: number; tick?: number}> = ({f, a, b, from, to, x, y, fmt, size = 120, tick = 5}) => {
  const k = ease01(f, a, b);
  const v = from + (to - from) * k;
  const ticks = Array.from({length: Math.max(0, Math.floor((b - a) / tick))}, (_, i) => <Cue key={i} f={f} at={a + i * tick} name="tick" vol={0.14} />);
  const tw = fmt(v).length * size * 0.52 + 20;
  return <Safe x0={x - tw / 2} x1={x + tw / 2} y0={y - size * 0.85} y1={y + size * 0.2}><g>{ticks}<text x={x} y={y} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill="#ffe36b" stroke={INK} strokeWidth={size / 8} paintOrder="stroke">{fmt(v)}</text></g></Safe>;
};

export {INK, SW, HAND_FONT, cl};
