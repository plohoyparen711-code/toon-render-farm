// 27.11 — монтажный набор в манере эталона: медленный наезд, экран из 2–3 частей, чёрная карточка с печатающейся
// рукописной фразой, бирка на верёвочке (качается — вторичное движение), выпрыгивающая плашка, звук на действие.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, Easing} from 'remotion';
import {Cue} from './kit';
import {PK} from './pep';

export const HAND = "'Caveat', cursive";
const cl = (f: number, a: number, b: number, x: number, y: number) => interpolate(f, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
export const popK = (f: number, at: number) => (f < at ? 0 : spring({frame: f - at, fps: 30, config: {damping: 11, stiffness: 200}}));

/* кадр: SVG 1920×1080 + медленный наезд (push 0 — без движения) */
export const Frame: React.FC<{len: number; push?: number; cx?: number; cy?: number; bg?: string; children: React.ReactNode; over?: React.ReactNode}> = ({len, push = 0.05, cx = 960, cy = 540, bg = '#111', children, over}) => {
  const f = useCurrentFrame();
  const k = 1 + push * interpolate(f, [0, len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <g transform={`translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`}>{children}</g>
        {over}
      </svg>
    </AbsoluteFill>
  );
};

/* экран из частей: каждая часть — своя сцена 1920×1080, обрезанная по центру (cx — что показать) */
export const Split: React.FC<{panels: {node: React.ReactNode; cx?: number}[]; gap?: number; appear?: number[]}> = ({panels, gap = 12, appear}) => {
  const f = useCurrentFrame();
  const n = panels.length, w = (1920 - gap * (n - 1)) / n;
  return <g>
    <rect width={1920} height={1080} fill="#0c0b10" />
    {panels.map((p, i) => {
      const at = appear?.[i] ?? 0, k = at ? popK(f, at) : 1;
      const x = i * (w + gap), cx = p.cx ?? 960;
      return <g key={i} opacity={Math.min(1, k * 1.5)} transform={`translate(0 ${(1 - k) * 40})`}>
        <svg x={x} y={0} width={w} height={1080} viewBox={`${cx - w / 2} 0 ${w} 1080`} preserveAspectRatio="xMidYMid slice">{p.node}</svg>
        {at > 0 && <Cue f={f} at={at} name="card" vol={0.08} />}
      </g>;
    })}
  </g>;
};

/* чёрная карточка: фраза печатается по буквам (звук клавиш тихий), можно две строки */
export const BlackCard: React.FC<{text: string; text2?: string; at2?: number; size?: number; cps?: number}> = ({text, text2, at2 = 9999, size = 92, cps = 22}) => {
  const f = useCurrentFrame();
  const n1 = Math.floor(cl(f, 6, 6 + (text.length / cps) * 30, 0, text.length));
  const n2 = text2 ? Math.floor(cl(f, at2, at2 + (text2.length / cps) * 30, 0, text2.length)) : 0;
  return <g>
    <rect width={1920} height={1080} fill="#050507" />
    <text x={960} y={text2 ? 500 : 560} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={size} fill="#f4f0e8">{text.slice(0, n1)}</text>
    {text2 && <text x={960} y={620} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={size} fill="#f4d06a">{text2.slice(0, n2)}</text>}
    {Array.from({length: Math.ceil(text.length / 4)}, (_, i) => <Cue key={i} f={f} at={6 + i * 4 * 30 / cps} name="tick" vol={0.035} />)}
  </g>;
};

/* бирка на верёвочке: падает сверху и качается (затухающий маятник) */
export const Tag: React.FC<{x: number; y: number; text: string; at?: number; size?: number; c?: string; ink?: string; rope?: number}> = ({x, y, text, at = 6, size = 64, c = '#f4ecd8', ink = '#2a1e18', rope = 70}) => {
  const f = useCurrentFrame();
  const t = f - at;
  if (t < 0) return null;
  const drop = cl(t, 0, 8, -300, 0) + (t >= 8 ? Math.sin((t - 8) / 2.2) * 10 * Math.exp(-(t - 8) / 9) : 0);
  const sw = Math.sin(t / 5.5) * 9 * Math.exp(-t / 22);
  const w = text.length * size * 0.5 + 60, h = size * 1.35;
  return <g transform={`translate(${x} ${y + drop}) rotate(${sw})`}>
    <path d={`M 0 ${-rope - 400} V 0`} stroke={PK} strokeWidth={3} />
    <rect x={-w / 2} y={0} width={w} height={h} rx={10} fill={c} stroke={PK} strokeWidth={6} />
    <circle cx={0} cy={14} r={6} fill={PK} />
    <text x={0} y={h * 0.7} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={size} fill={ink}>{text}</text>
    <Cue f={f} at={at + 7} name="plop" vol={0.12} />
  </g>;
};

/* выпрыгивающая плашка (цифры, подписи) */
export const Pop: React.FC<{x: number; y: number; text: string; at?: number; size?: number; c?: string; ink?: string; rot?: number; until?: number; sfx?: string}> = ({x, y, text, at = 6, size = 80, c = '#f4d06a', ink = '#1e1a1e', rot = -3, until, sfx = 'pop_a'}) => {
  const f = useCurrentFrame();
  const k = popK(f, at), out = until !== undefined ? cl(f, until, until + 6, 1, 0) : 1;
  if (k <= 0) return null;
  const w = text.length * size * 0.52 + 70, h = size * 1.4;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * out})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={16} fill="#000" opacity={0.25} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={c} stroke={PK} strokeWidth={7} />
    <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={size} fill={ink}>{text}</text>
    <Cue f={f} at={at} name={sfx} vol={0.12} />
  </g>;
};

/* дата-подпись в углу, как «October 2026» у эталона */
export const Corner: React.FC<{text: string; at?: number}> = ({text, at = 4}) => {
  const f = useCurrentFrame();
  const n = Math.floor(cl(f, at, at + text.length * 1.6, 0, text.length));
  return <text x={90} y={130} fontFamily={HAND} fontWeight={700} fontSize={84} fill="#fff" stroke={PK} strokeWidth={10} paintOrder="stroke">{text.slice(0, n)}</text>;
};
