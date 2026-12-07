// Ролик 2 — графика без бумажных плашек (отзыв 25.11): надписи «углём» (пишутся), вырезанные на кости/камне,
// иней, облачко мыслей, ледяные титры глав, переход-изморозь, ледяная заставка и финальная карточка.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, HAND_FONT, cl, Hepu} from '../HepuTest';
import {ToonFrame} from '../MammothProbe';
import {Cue, pop, ease01} from '../kit';
import {NightBg} from './bits';
import {Safe} from '../camMove';

const textW = (t: string, size: number) => t.length * size * 0.52 + 20;

// надпись пишется слева направо (маска), как углём
export const Ink: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; color?: string; rot?: number; anchor?: 'start' | 'middle'; dur?: number; until?: number; sound?: boolean; halo?: string}> = ({f, at, x, y, text, size = 70, color = '#2a1408', rot = -2, anchor = 'middle', dur, until, sound = false, halo}) => {
  const w = textW(text, size);
  const d = dur ?? Math.max(10, text.length * 1.2);
  const k = ease01(f, at, at + d);
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  const x0 = anchor === 'middle' ? x - w / 2 : x;
  const id = `ink${Math.round(x)}${Math.round(y)}${text.length}`;
  return (
    <Safe x0={x0 - 10} x1={x0 + w + 10} y0={y - size * 0.7} y1={y + size * 0.7}><g opacity={out}>
      {sound && <Cue f={f} at={at} name="pencil" vol={0.12} />}
      {k > 0 && <>
        <defs><clipPath id={id}><rect x={x0 - 20} y={y - size * 1.2} width={(w + 40) * k} height={size * 2} /></clipPath></defs>
        <g clipPath={`url(#${id})`} transform={`rotate(${rot} ${x} ${y})`}>
          <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill={color}
            stroke={halo ?? 'none'} strokeWidth={halo ? size / 6 : 0} paintOrder="stroke" strokeLinejoin="round">{text}</text>
        </g>
      </>}
    </g></Safe>
  );
};

// вырезано на поверхности (кость, камень, лёд): тёмная бороздка + светлый край снизу
export const Carve: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; groove?: string; edge?: string; rot?: number; sound?: boolean}> = ({f, at, x, y, text, size = 60, groove = '#5a4630', edge = '#fff8ea', rot = 0, sound = true}) => {
  const k = ease01(f, at, at + 14);
  if (k <= 0) return sound ? <Cue f={f} at={at} name="stone" vol={0.16} /> : null;
  return (
    <Safe x0={x - textW(text, size) / 2} x1={x + textW(text, size) / 2} y0={y - size * 0.7} y1={y + size * 0.7}><g transform={`rotate(${rot} ${x} ${y})`} opacity={k}>
      {sound && <Cue f={f} at={at} name="stone" vol={0.16} />}
      <text x={x + 2} y={y + 4} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill={edge}>{text}</text>
      <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill={groove}>{text}</text>
    </g></Safe>
  );
};

// иней: буквы проступают кристаллами
export const Frost: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; rot?: number; until?: number; sound?: boolean}> = ({f, at, x, y, text, size = 110, rot = -3, until, sound = true}) => {
  const k = ease01(f, at, at + 16);
  const out = until !== undefined ? cl(f, until, until + 10, 1, 0) : 1;
  const w = textW(text, size);
  if (k <= 0) return sound ? <Cue f={f} at={at} name="ice_chime" vol={0.16} /> : null;
  return (
    <Safe x0={x - w / 2} x1={x + w / 2} y0={y - size * 0.7} y1={y + size * 0.7}><g transform={`rotate(${rot} ${x} ${y})`} opacity={out}>
      {sound && <Cue f={f} at={at} name="ice_chime" vol={0.16} />}
      <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size}
        fill="#f4fbff" stroke="#3f6f90" strokeWidth={size / 9} paintOrder="stroke" strokeLinejoin="round" opacity={k}>{text}</text>
      {Array.from({length: 9}, (_, i) => {
        const p = cl(f, at + i * 2, at + i * 2 + 12, 0, 1);
        const cx = x - w / 2 + random(`fx${text}${i}`) * w, cy = y - size * 0.6 + random(`fy${text}${i}`) * size * 1.1;
        const r = (8 + random(`fr${text}${i}`) * 10) * p * (1 - 0.4 * cl(f, at + 20, at + 40, 0, 1));
        return <g key={i} transform={`translate(${cx} ${cy})`} stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.9}>
          {[0, 60, 120].map((a) => <line key={a} x1={-r * Math.cos((a * Math.PI) / 180)} y1={-r * Math.sin((a * Math.PI) / 180)} x2={r * Math.cos((a * Math.PI) / 180)} y2={r * Math.sin((a * Math.PI) / 180)} />)}
        </g>;
      })}
    </g></Safe>
  );
};

// облачко мыслей: от (ox, oy) к центру (x, y), содержимое рисуется внутри
export const Thought: React.FC<{f: number; at: number; x: number; y: number; ox: number; oy: number; w?: number; h?: number; until?: number; children: React.ReactNode}> = ({f, at, x, y, ox, oy, w = 520, h = 340, until, children}) => {
  const p = pop(f, at, 30, 12);
  const out = until !== undefined ? cl(f, until, until + 10, 1, 0) : 1;
  if (p <= 0) return <Cue f={f} at={at} name="pop_b" vol={0.16} />;
  let cloud = '';
  const n = 12;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    const p0 = [x + Math.cos(a0) * w / 2, y + Math.sin(a0) * h / 2], p1 = [x + Math.cos(a1) * w / 2, y + Math.sin(a1) * h / 2];
    const am = (a0 + a1) / 2;
    const c = [x + Math.cos(am) * w / 2 * 1.22, y + Math.sin(am) * h / 2 * 1.22];
    cloud += `${i ? '' : `M ${p0[0]} ${p0[1]}`} Q ${c[0]} ${c[1]} ${p1[0]} ${p1[1]} `;
  }
  return (
    <g opacity={out}>
      <Cue f={f} at={at} name="pop_b" vol={0.16} />
      {[0.25, 0.5, 0.72].map((k, i) => <circle key={i} cx={ox + (x - ox) * k * 0.7} cy={oy + (y - oy) * k * 0.7} r={(10 + i * 10) * p} fill="#fff8ea" stroke={INK} strokeWidth={5} />)}
      <g transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`}>
        <path d={cloud + 'Z'} fill="#fff8ea" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <defs><clipPath id={`th${Math.round(x)}${Math.round(y)}`}><ellipse cx={x} cy={y} rx={w / 2 - 10} ry={h / 2 - 10} /></clipPath></defs>
        <g clipPath={`url(#th${Math.round(x)}${Math.round(y)})`}>{children}</g>
      </g>
    </g>
  );
};

// крестик, нарисованный мелом
export const ChalkX: React.FC<{f: number; at: number; x: number; y: number; s?: number; color?: string}> = ({f, at, x, y, s = 1, color = '#d9472b'}) => {
  const k1 = ease01(f, at, at + 6), k2 = ease01(f, at + 5, at + 11);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
      <Cue f={f} at={at} name="pencil" vol={0.12} />
      {k1 > 0 && <path d="M -60 -60 L 60 60" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k1} stroke={color} strokeWidth={16} />}
      {k2 > 0 && <path d="M 60 -60 L -60 60" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k2} stroke={color} strokeWidth={16} />}
    </g>
  );
};

/* ---------- ледяные титры глав (вместо красной ленты) ---------- */
export const IceChapter: React.FC<{num: string; title: string}> = ({num, title}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 8, 22), out = cl(f, 100, 118, 1, 0);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" data-qa-ignore="1">
        <g opacity={k * out} transform={`translate(0 ${(1 - k) * -40})`}>
          <path d="M 60 60 L 760 52 L 740 150 L 70 160 Z" fill="#e9f6fb" stroke="#3f6f90" strokeWidth={6} strokeLinejoin="round" opacity={0.92} />
          {[120, 260, 400, 560, 700].map((x, i) => <path key={i} d={`M ${x} 156 l 12 ${30 + (i % 2) * 24} l 12 ${-30 - (i % 2) * 24}`} fill="#e9f6fb" stroke="#3f6f90" strokeWidth={4} strokeLinejoin="round" />)}
          <text x={100} y={112} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#3f6f90">{num}</text>
          <text x={150} y={110} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={56} fill="#24414a">{title}</text>
        </g>
        <Cue f={f} at={8} name="ice_chime" vol={0.14} />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- переход-изморозь: иней затягивает кадр и сходит ---------- */
export const FrostWipe: React.FC<{dur?: number; out?: number; title?: boolean}> = ({dur = 12, out, title = true}) => {
  const f = useCurrentFrame();
  const k = f < dur ? ease01(f, 0, dur) : 1 - ease01(f, dur, dur + (out ?? dur));
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" data-qa-ignore="1">
        <defs><radialGradient id="fwG" cx="0.5" cy="0.5" r="0.75"><stop offset={1 - k} stopColor="#e9f6fb" stopOpacity={0} /><stop offset={Math.min(1, 1.15 - k)} stopColor="#e9f6fb" stopOpacity={1} /></radialGradient></defs>
        <rect width={1920} height={1080} fill="url(#fwG)" />
        <rect width={1920} height={1080} fill="#e9f6fb" opacity={Math.max(0, k * 1.4 - 0.4)} />
        {Array.from({length: 40}, (_, i) => {
          const a = random(`fwa${i}`) * Math.PI * 2, rr = (1 - k * 0.9) * 1100 * (0.6 + random(`fwr${i}`) * 0.5);
          const cx = 960 + Math.cos(a) * rr, cy = 540 + Math.sin(a) * rr * 0.6, r = 18 + random(`fws${i}`) * 26;
          return <g key={i} transform={`translate(${cx} ${cy}) rotate(${i * 17})`} stroke="#9fc6dc" strokeWidth={4} strokeLinecap="round" opacity={title ? k : Math.min(1, k * (1 - k) * 4)}>
            {[0, 60, 120].map((an) => <line key={an} x1={-r * Math.cos((an * Math.PI) / 180)} y1={-r * Math.sin((an * Math.PI) / 180)} x2={r * Math.cos((an * Math.PI) / 180)} y2={r * Math.sin((an * Math.PI) / 180)} />)}
          </g>;
        })}
        {title && k > 0.85 && <text x={960} y={560} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={90} fill="#3f6f90" opacity={(k - 0.85) / 0.15}>JAWDROP HISTORY</text>}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- ледяная заставка: Хепу ёжится, выдыхает облако пара — из него иней складывается в название ---------- */
const IceBg: React.FC<{f: number}> = ({f}) => (
  <g>
    <defs><linearGradient id="isBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#13284a" /><stop offset="0.6" stopColor="#2f5f86" /><stop offset="1" stopColor="#6fa3c4" /></linearGradient></defs>
    <rect x={-200} y={-200} width={2400} height={1500} fill="url(#isBg)" />
    {[0, 1, 2].map((i) => { const y = 180 + i * 80, w = Math.sin(f / 30 + i) * 40; return <path key={i} d={`M -200 ${y + w} C 300 ${y - 90} 800 ${y + 90} 1200 ${y - w} C 1600 ${y - 100} 1900 ${y + 40} 2200 ${y}`} fill="none" stroke={['#5ef2b0', '#6ad6f0', '#b88af2'][i]} strokeWidth={60 - i * 14} strokeLinecap="round" opacity={0.25} />; })}
    <path d="M -200 1300 L -200 860 C 300 830 900 880 1400 850 C 1800 830 2100 850 2200 846 L 2200 1300 Z" fill="#e9f3fa" stroke={INK} strokeWidth={7} />
    {Array.from({length: 60}, (_, i) => {
      const x = (random(`isx${i}`) * 2300 + f * (1 + random(`isv${i}`))) % 2300 - 180, y = (random(`isy${i}`) * 1200 + f * 2.4) % 1200 - 60;
      return <circle key={i} cx={x} cy={y} r={2.5 + random(`isr${i}`) * 4} fill="#ffffff" />;
    })}
  </g>
);

const Icicles: React.FC<{x: number; y: number; w: number; k: number; seed: string}> = ({x, y, w, k, seed}) => (
  <g>{Array.from({length: Math.floor(w / 46)}, (_, i) => {
    const h = (26 + random(`ic${seed}${i}`) * 60) * k;
    return <path key={i} d={`M ${x + i * 46} ${y} l 12 ${h} l 12 ${-h} Z`} fill="#e9f6fb" stroke="#3f6f90" strokeWidth={4} strokeLinejoin="round" />;
  })}</g>
);

export const IceSting: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const blow = 26;
  const cloud = ease01(f, blow, blow + 22);
  const t1 = ease01(f, blow + 10, blow + 30), t2 = ease01(f, blow + 18, blow + 38);
  return (
    <AbsoluteFill>
      <ToonFrame f={f} bg="#13284a" vig="#081426" cam={{z: 1, cx: 960, cy: 540}}>
        <IceBg f={f} />
        <g transform="translate(1500 850) scale(0.52)"><Hepu f={f} fps={fps} shockAt={99999} outfit="fur" act={f < blow ? 'shiver' : f < blow + 40 ? 'warmHands' : f < blow + 110 ? 'cheer' : 'wave'} legs seed={41} puff={f < blow} mood={f > blow + 40 ? 'happy' : undefined} /></g>
        {/* большое облако пара от Хепу */}
        {f >= blow && Array.from({length: 9}, (_, i) => {
          const k = cl(cloud, i / 14, 1, 0, 1);
          return <circle key={i} cx={1440 - k * (300 + i * 80)} cy={480 - k * (40 + (i % 3) * 50)} r={40 + k * 90} fill="#ffffff" opacity={0.55 * (1 - cl(f, blow + 30, blow + 60, 0, 1))} />;
        })}
      </ToonFrame>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <Cue f={f} at={blow} name="gust" vol={0.14} />
          <Cue f={f} at={blow + 12} name="ice_chime" vol={0.2} />
          <g opacity={t1} transform={`translate(640 380) rotate(-4) scale(${0.8 + 0.2 * t1})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={180} fill="#f4fbff" stroke="#24486a" strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">JAWDROP</text>
            <Icicles x={-330} y={24} w={660} k={cl(f, blow + 30, blow + 60, 0, 1)} seed="a" />
          </g>
          <g opacity={t2} transform={`translate(680 590) rotate(-4) scale(${0.8 + 0.2 * t2})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={160} fill="#bfe6ff" stroke="#24486a" strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">HISTORY</text>
            <Icicles x={-280} y={20} w={560} k={cl(f, blow + 36, blow + 66, 0, 1)} seed="b" />
          </g>
          <Cue f={f} at={blow + 46} name="twinkle" vol={0.1} />
          <g opacity={ease01(f, blow + 44, blow + 60)}><text x={660} y={740} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#e9f6fb" transform="rotate(-3 660 740)">history that makes your jaw drop</text></g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const IceEnd: React.FC<{ev: Record<string, number>; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  return (
    <AbsoluteFill>
      <ToonFrame f={f} bg="#13284a" vig="#081426" cam={{z: 1.015, cx: 960, cy: 540}}>
        <IceBg f={f} />
        <g transform="translate(1440 850) scale(0.56)"><Hepu f={f} fps={fps} shockAt={99999} outfit="fur" act={f < ev.closed + 20 ? 'idle' : 'wave'} legs seed={43} mood="happy" /></g>
      </ToonFrame>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(600 330) rotate(-4)">
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={150} fill="#f4fbff" stroke="#24486a" strokeWidth={15} paintOrder="stroke">JAWDROP</text>
            <text x={30} y={150} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={130} fill="#bfe6ff" stroke="#24486a" strokeWidth={13} paintOrder="stroke">HISTORY</text>
          </g>
          <Frost f={f} at={ev.closed + 30} x={600} y={700} text="Thanks for watching!" size={76} sound />
          <Frost f={f} at={ev.closed + 60} x={600} y={820} text="Subscribe for more jaw-droppers" size={56} sound={false} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export {NightBg};
