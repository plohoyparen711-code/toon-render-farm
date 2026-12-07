// Превью роликов в «прокачанной» рисовке канала (23.11): крупный герой с утрированной эмоцией, контровой ореол,
// жёсткий свет, тёмная виньетка, 1–3 слова рукописным шрифтом. Без «дрожания» контура — картинка чёткая.
// Рендер: npx remotion still src/index.ts ThumbA out/thumbs/en01_A.png  (1920×1080 → в JPG 1280×720)
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, HAND_FONT, Hepu, EgyptBackground} from '../HepuTest';
import {Mammoth, WrangelBackground} from '../BuryTest';

const Defs: React.FC = () => (
  <defs>
    {[['rimGold', '#ffcf5a', 12, 16], ['rimIce', '#9fe6ff', 12, 16], ['rimWhite', '#fff4dc', 8, 10]].map(([id, c, r, b]) => (
      <filter key={id as string} id={id as string} x="-25%" y="-25%" width="150%" height="150%">
        <feMorphology in="SourceAlpha" operator="dilate" radius={r as number} result="d" />
        <feGaussianBlur in="d" stdDeviation={b as number} result="bl" />
        <feFlood floodColor={c as string} result="c" />
        <feComposite in="c" in2="bl" operator="in" result="g" />
        <feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    ))}
    <filter id="punch"><feColorMatrix type="saturate" values="1.3" /><feComponentTransfer><feFuncR type="linear" slope="1.12" intercept="-0.04" /><feFuncG type="linear" slope="1.12" intercept="-0.04" /><feFuncB type="linear" slope="1.12" intercept="-0.04" /></feComponentTransfer></filter>
    <radialGradient id="thVig" cx="0.5" cy="0.5" r="0.72"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0302" stopOpacity="0.75" /></radialGradient>
  </defs>
);

// крупная надпись: толстый контур, тень, лёгкий наклон
const Big: React.FC<{x: number; y: number; text: string; size: number; color?: string; rot?: number}> = ({x, y, text, size, color = '#fff4dc', rot = -4}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <text x={10} y={14} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill="#000" opacity={0.55}>{text}</text>
    <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 6.5} strokeLinejoin="round" paintOrder="stroke">{text}</text>
  </g>
);

const Sparks: React.FC<{n: number; color: string; seed: string}> = ({n, color, seed}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={random(`${seed}x${i}`) * 1920} cy={random(`${seed}y${i}`) * 1080} r={2 + random(`${seed}r${i}`) * 5} fill={color} opacity={0.4 + random(`${seed}o${i}`) * 0.6} />)}</g>
);

const Fire: React.FC = () => (
  <g>
    <defs><radialGradient id="fireBg" cx="0.62" cy="0.55" r="0.75"><stop offset="0" stopColor="#ffd36a" /><stop offset="0.35" stopColor="#f07a2a" /><stop offset="0.75" stopColor="#a8241c" /><stop offset="1" stopColor="#3a0a0c" /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#fireBg)" />
    {Array.from({length: 14}, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      return <path key={i} d={`M 1250 560 L ${1250 + Math.cos(a) * 1500} ${560 + Math.sin(a) * 1500} L ${1250 + Math.cos(a + 0.11) * 1500} ${560 + Math.sin(a + 0.11) * 1500} Z`} fill="#ffb04a" opacity={0.18} />;
    })}
  </g>
);

const Shell: React.FC<{children: React.ReactNode}> = ({children}) => {
  useLocalFonts();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Defs />
        <g filter="url(#punch)">{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

// A: огромный шокированный Хепу, из-за плеча выглядывает мамонт
export const ThumbA: React.FC = () => (
  <Shell>
    <Fire />
    <path d="M 120 900 L 520 330 L 920 900 Z" fill="#7a2a16" opacity={0.75} />
    <Sparks n={60} color="#ffe39a" seed="a" />
    <g filter="url(#rimGold)"><g transform="translate(560 900) scale(0.78) scale(-1 1)"><Mammoth id="thA" f={60} sp={1} trunkK={0.3} grass={false} /></g></g>
    <g filter="url(#rimGold)"><g transform="translate(1330 1460) scale(1.42)"><Hepu f={58} fps={30} shockAt={40} /></g></g>
    <rect width={1920} height={1080} fill="url(#thVig)" />
    <Big x={520} y={210} text="STILL" size={190} />
    <Big x={560} y={400} text="ALIVE?!" size={210} color="#ffe14a" />
  </Shell>
);

// B: пирамида и мамонт в одно время — кадр расколот молнией
export const ThumbB: React.FC = () => (
  <Shell>
    <defs>
      <clipPath id="thL"><path d="M 0 0 L 1040 0 L 900 420 L 1010 560 L 860 1080 L 0 1080 Z" /></clipPath>
      <clipPath id="thR"><path d="M 1040 0 L 1920 0 L 1920 1080 L 860 1080 L 1010 560 L 900 420 Z" /></clipPath>
    </defs>
    <g clipPath="url(#thL)"><g transform="translate(-180 -60) scale(1.15)"><EgyptBackground f={30} /></g><rect width={1920} height={1080} fill="#ff7a2a" opacity={0.18} /></g>
    <g clipPath="url(#thR)"><g transform="translate(250 -120) scale(1.2)"><WrangelBackground f={30} /></g><rect width={1920} height={1080} fill="#3aa0d0" opacity={0.15} /></g>
    <g clipPath="url(#thR)" filter="url(#rimIce)"><g transform="translate(1340 1020) scale(1.05)"><Mammoth id="thB" f={70} sp={1} trunkK={0.3} grass={false} /></g></g>
    <path d="M 1040 -20 L 900 420 L 1010 560 L 860 1100" fill="none" stroke={INK} strokeWidth={46} strokeLinejoin="round" />
    <path d="M 1040 -20 L 900 420 L 1010 560 L 860 1100" fill="none" stroke="#fff4a8" strokeWidth={22} strokeLinejoin="round" />
    <rect width={1920} height={1080} fill="url(#thVig)" />
    <Big x={960} y={200} text="SAME TIME?!" size={200} color="#ffe14a" rot={-3} />
    <Big x={420} y={960} text="2560 BC" size={110} rot={-4} />
    <Big x={1560} y={960} text="STILL HERE" size={100} color="#bfeeff" rot={3} />
  </Shell>
);

// C: самодовольный мамонт крупно, крошечная пирамида вдали
export const ThumbC: React.FC = () => (
  <Shell>
    <defs><linearGradient id="thCsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b5f8a" /><stop offset="0.6" stopColor="#8fd0e0" /><stop offset="1" stopColor="#ffe2a8" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#thCsky)" />
    <circle cx={420} cy={700} r={260} fill="#fff0b8" opacity={0.35} />
    <path d="M 300 760 L 420 590 L 540 760 Z" fill="#f0c07a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 420 590 L 540 760 L 460 760 Z" fill="#c4824a" />
    <path d="M -100 1100 L -100 760 C 400 730 900 780 1400 750 C 1700 735 1900 750 2100 745 L 2100 1100 Z" fill="#9bbd66" stroke={INK} strokeWidth={8} />
    <Sparks n={40} color="#ffffff" seed="c" />
    <g filter="url(#rimWhite)"><g transform="translate(1180 1320) scale(1.85)"><Mammoth id="thC" f={20} sp={0} trunkK={0.1} grass={false} /></g></g>
    <rect width={1920} height={1080} fill="url(#thVig)" />
    <Big x={560} y={230} text="I SAW THE" size={150} />
    <Big x={600} y={410} text="PYRAMIDS" size={190} color="#ffe14a" />
  </Shell>
);
