// Превью ролика 3 «Cleopatra Was Closer to the iPhone» (26.11): наша рисовка (Roundie + декорации ролика),
// крупные герои с яркой эмоцией, огромный рубленый заголовок с толстым контуром, сочный контровой свет.
// Рендер: npx remotion still src/index.ts Thumb03A out/thumbs/en03_A.png
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK} from '../HepuTest';
import {Roundie, RL, RAct, RLook} from '../en03/round';
import {SkyT, GreatPyramid, FarNile, Ground, Palm, Block} from '../en03/egypt';
import {IPhone} from '../en03/stage';
import {G, Scaffold, Tent, Cloud} from '../en03/props3';

const FONT = "'Rubik', 'Arial Black', sans-serif";

const Defs: React.FC = () => (
  <defs>
    {[['rim3Gold', '#ffd76a', 10, 14], ['rim3Blue', '#8fd8ff', 10, 14], ['rim3White', '#fff6e0', 7, 9]].map(([id, c, r, b]) => (
      <filter key={id as string} id={id as string} x="-25%" y="-25%" width="150%" height="150%">
        <feMorphology in="SourceAlpha" operator="dilate" radius={r as number} result="d" />
        <feGaussianBlur in="d" stdDeviation={b as number} result="bl" />
        <feFlood floodColor={c as string} result="c" />
        <feComposite in="c" in2="bl" operator="in" result="g" />
        <feMerge><feMergeNode in="g" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    ))}
    <filter id="punch3"><feColorMatrix type="saturate" values="1.25" /><feComponentTransfer><feFuncR type="linear" slope="1.08" intercept="-0.03" /><feFuncG type="linear" slope="1.08" intercept="-0.03" /><feFuncB type="linear" slope="1.08" intercept="-0.03" /></feComponentTransfer></filter>
    <radialGradient id="vig3" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#08030a" stopOpacity="0.7" /></radialGradient>
    <radialGradient id="phoneGlow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#bfe4ff" stopOpacity="0.9" /><stop offset="1" stopColor="#7ab8ff" stopOpacity="0" /></radialGradient>
  </defs>
);

// заголовок: белые рубленые буквы, толстый чёрный контур, тень
const Title: React.FC<{x: number; y: number; text: string; size: number; color?: string; rot?: number; anchor?: 'middle' | 'start'}> = ({x, y, text, size, color = '#ffffff', rot = 0, anchor = 'middle'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <text x={8} y={12} textAnchor={anchor} fontFamily={FONT} fontWeight={900} fontSize={size} fill="#000" opacity={0.5} letterSpacing={2}>{text}</text>
    <text x={0} y={0} textAnchor={anchor} fontFamily={FONT} fontWeight={900} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 7} strokeLinejoin="round" paintOrder="stroke" letterSpacing={2}>{text}</text>
  </g>
);

const Shell: React.FC<{children: React.ReactNode}> = ({children}) => {
  useLocalFonts();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Defs />
        <g filter="url(#punch3)">{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

// герой крупным планом: (x, y) — центр головы на экране, s — масштаб
const Hero: React.FC<{x: number; y: number; s: number; look: RLook; act: RAct; id: string; facing?: 1 | -1; hold?: React.ReactNode; rim?: string}> = ({x, y, s, look, act, id, facing = 1, hold, rim = 'rim3White'}) => (
  <g filter={`url(#${rim})`}><g transform={`translate(${x} ${y + 655 * s}) scale(${s})`}><Roundie f={40} id={id} look={look} act={act} facing={facing} hold={hold} blinkSeed={99} /></g></g>
);

const Phone: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><circle r={260} fill="url(#phoneGlow)" /><IPhone s={0.9} on={1} /></g>
);

// стройка Великой пирамиды на закате (общий фон A и C)
const BuildSite: React.FC<{t?: 'sunset' | 'dawn' | 'noon'}> = ({t = 'sunset'}) => (
  <g>
    <SkyT f={20} t={t} id={`th3${t}`} />
    <FarNile f={20} t={t} y={640} pyramids={false} />
    <Ground t={t} y={700} id={`th3g${t}`} />
    <GreatPyramid cx={1380} base={760} w={1100} h={560} built={0.82} t={t} />
    <G x={1720} y={760} s={1.1}><Scaffold h={260} w={180} /></G>
    {[[1060, 780], [1150, 780], [1105, 740]].map(([x, y], i) => <Block key={i} x={x} y={y} w={90} h={46} />)}
    <G x={1820} y={800} s={0.5}><Tent /></G>
    {[60, 1880].map((x) => <Palm key={x} x={x} y={800} s={1.3} c="#3a4a2a" f={20} />)}
  </g>
);

// A: Клеопатра в шоке с сияющим айфоном на фоне стройки пирамиды
export const Thumb03A: React.FC = () => (
  <Shell>
    <BuildSite />
    <rect width={1920} height={1080} fill="url(#vig3)" />
    <Hero x={720} y={560} s={1.55} look={RL.cleo} act="gasp" id="t3aC" rim="rim3Gold" hold={<g transform="translate(20 -110) rotate(10)"><Phone s={0.85} /></g>} />
    <Hero x={1560} y={760} s={0.7} look={RL.hepu} act="shock" id="t3aH" facing={-1} />
    <Title x={960} y={190} text="CLEOPATRA" size={210} />
  </Shell>
);

// B: раскол «пирамида | айфон», Клеопатра на линии — и ближе к айфону
export const Thumb03B: React.FC = () => (
  <Shell>
    <defs>
      <clipPath id="t3L"><path d="M 0 0 L 1000 0 L 880 1080 L 0 1080 Z" /></clipPath>
      <clipPath id="t3R"><path d="M 1000 0 L 1920 0 L 1920 1080 L 880 1080 Z" /></clipPath>
      <radialGradient id="t3Rbg" cx="0.7" cy="0.55" r="0.8"><stop offset="0" stopColor="#4aa0ff" /><stop offset="0.6" stopColor="#163a7a" /><stop offset="1" stopColor="#060c24" /></radialGradient>
    </defs>
    <g clipPath="url(#t3L)">
      <SkyT f={20} t="dawn" id="t3bl" /><Ground t="dawn" y={760} id="t3bl" />
      <GreatPyramid cx={420} base={860} w={820} h={520} built={0.9} t="dawn" />
      <G x={140} y={860} s={0.9}><Scaffold h={220} w={160} /></G>
    </g>
    <g clipPath="url(#t3R)">
      <rect x={880} width={1040} height={1080} fill="url(#t3Rbg)" />
      {Array.from({length: 9}, (_, i) => <rect key={i} x={1000 + i * 110} y={700 - ((i * 37) % 5) * 60} width={90} height={500} fill="#0c1a3a" opacity={0.7} />)}
      <g transform="translate(1560 560) rotate(8)"><Phone s={2.2} /></g>
    </g>
    <path d="M 1000 -20 L 880 1100" stroke={INK} strokeWidth={30} />
    <path d="M 1000 -20 L 880 1100" stroke="#fff4c8" strokeWidth={12} />
    <rect width={1920} height={1080} fill="url(#vig3)" />
    <Hero x={930} y={600} s={1.25} look={RL.cleo} act="wow" id="t3bC" rim="rim3Gold" />
    <Title x={430} y={1000} text="2560 BC" size={120} color="#ffe14a" />
    <Title x={1550} y={1000} text="2007" size={130} color="#bfe8ff" />
    <Title x={960} y={170} text="WHO'S CLOSER?" size={170} />
  </Shell>
);

// C: селфи Клеопатры с айфоном, Цезарь в шоке, пирамида строится позади
export const Thumb03C: React.FC = () => (
  <Shell>
    <BuildSite t="noon" />
    <G x={420} y={170} s={0.9}><Cloud w={360} /></G>
    <rect width={1920} height={1080} fill="url(#vig3)" />
    <Hero x={560} y={640} s={1.2} look={RL.caesar} act="shock" id="t3cJ" facing={1} />
    <Hero x={1060} y={560} s={1.45} look={RL.cleo} act="selfie" id="t3cC" rim="rim3Gold" hold={<g transform="translate(-10 -110) rotate(-14)"><Phone s={0.8} /></g>} />
    <Title x={960} y={180} text="2,500 YEARS?!" size={190} color="#ffe14a" />
  </Shell>
);
