// Ролик 3 — титры глав (папирусная лента), переход «песок», заставка и финальная карточка в египетском духе.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, HAND_FONT, cl} from '../HepuTest';
import {Cue, ease01} from '../kit';
import {Glow} from '../en02/light';
import {EgFrame, Hp, Write, lightOf} from './stage';
import {SkyT, FarNile, Ground, GreatPyramid, Palm} from './egypt';

/* ---------- титр главы: папирусная лента с золотым текстом ---------- */
export const EgChapter: React.FC<{num: string; title: string}> = ({num, title}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = ease01(f, 8, 24), out = cl(f, 100, 118, 1, 0);
  const w = Math.max(560, title.length * 30 + 200);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" data-qa-ignore="1">
        {/* внизу слева: верх кадра занят надписями сцен */}
        <g opacity={out} transform="translate(0 850)">
          <defs><clipPath id="egch"><rect x={40} y={40} width={(w + 40) * k} height={140} /></clipPath></defs>
          <g clipPath="url(#egch)">
            <rect x={60} y={58} width={w} height={104} fill="#efdcaa" stroke={INK} strokeWidth={6} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M 66 ${74 + i * 24} L ${54 + w} ${74 + i * 24}`} stroke="#e0c890" strokeWidth={4} />)}
            <circle cx={120} cy={110} r={34} fill="#ffd45a" stroke={INK} strokeWidth={5} />
            <text x={120} y={114} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={42} fill="#3a1c08">{num}</text>
            <text x={176} y={112} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#3a1c08">{title}</text>
          </g>
          <rect x={46 + (w + 20) * k} y={50} width={30} height={120} rx={14} fill="#d8c08a" stroke={INK} strokeWidth={6} />
          <rect x={40} y={50} width={30} height={120} rx={14} fill="#d8c08a" stroke={INK} strokeWidth={6} />
        </g>
        <Cue f={f} at={8} name="rustle" vol={0.14} />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- переход: песчаная буря затягивает кадр и сходит ---------- */
// chapter — титр главы прямо на песке, пока кадр закрыт (27.11: плашка в углу перекрывала надписи); hold — сколько кадров держать
export const SandWipe: React.FC<{dur?: number; out?: number; title?: boolean; chapter?: [string, string]; hold?: number}> = ({dur = 12, out, title = true, chapter, hold = 0}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = f < dur ? ease01(f, 0, dur) : f < dur + hold ? 1 : 1 - ease01(f, dur + hold, dur + hold + (out ?? dur));
  if (chapter) {
    if (k <= 0) return null;
    return (
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080" data-qa-ignore="1">
          <defs><radialGradient id="swC" cx="0.5" cy="0.5" r="0.75"><stop offset={1 - k} stopColor="#e8c890" stopOpacity={0} /><stop offset={Math.min(1, 1.15 - k)} stopColor="#e8c890" stopOpacity={1} /></radialGradient></defs>
          <rect width={1920} height={1080} fill="url(#swC)" />
          <rect width={1920} height={1080} fill="#e8c890" opacity={Math.max(0, k * 1.4 - 0.4)} />
          {Array.from({length: 40}, (_, i) => <path key={i} d={`M ${random(`swl${i}`) * 1920} ${random(`swy${i}`) * 1080} q 30 -6 60 0`} stroke="#c8a468" strokeWidth={5} fill="none" opacity={k} />)}
          <g opacity={Math.max(0, (k - 0.7) / 0.3)}>
            <circle cx={960} cy={420} r={56} fill="#ffd45a" stroke={INK} strokeWidth={6} />
            <text x={960} y={426} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#3a1c08">{chapter[0]}</text>
            <text x={960} y={570} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={100} fill="#5a3410">{chapter[1]}</text>
          </g>
          <Cue f={f} at={2} name="rustle" vol={0.1} />
        </svg>
      </AbsoluteFill>
    );
  }
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" data-qa-ignore="1">
        <defs><radialGradient id="swG" cx="0.5" cy="0.5" r="0.75"><stop offset={1 - k} stopColor="#e8c890" stopOpacity={0} /><stop offset={Math.min(1, 1.15 - k)} stopColor="#e8c890" stopOpacity={1} /></radialGradient></defs>
        <rect width={1920} height={1080} fill="url(#swG)" />
        <rect width={1920} height={1080} fill="#e8c890" opacity={Math.max(0, k * 1.4 - 0.4)} />
        {Array.from({length: 60}, (_, i) => {
          const a = random(`swa${i}`) * Math.PI * 2, rr = (1 - k * 0.9) * 1100 * (0.6 + random(`swr${i}`) * 0.5);
          return <circle key={i} cx={960 + Math.cos(a) * rr} cy={540 + Math.sin(a) * rr * 0.6} r={4 + random(`sws${i}`) * 8} fill="#b8925a" opacity={title ? k : Math.min(1, k * (1 - k) * 4)} />;
        })}
        {title && k > 0.85 && <text x={960} y={560} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={90} fill="#8a5a20" opacity={(k - 0.85) / 0.15}>JAWDROP HISTORY</text>}
      </svg>
    </AbsoluteFill>
  );
};

const NightGiza: React.FC<{f: number}> = ({f}) => (
  <g>
    <SkyT f={f} t="night" id="egst" moon={[1560, 220]} />
    <FarNile f={f} t="night" y={640} pyramids={false} />
    <GreatPyramid cx={520} base={760} w={900} h={520} casing={false} t="night" />
    <GreatPyramid cx={1120} base={760} w={560} h={330} casing={false} t="night" shadow={false} />
    <Ground t="night" y={740} id="egst" />
    {[160, 1840].map((x, i) => <Palm key={i} x={x} y={1000} s={1.6} c="#1a2030" f={f} />)}
  </g>
);

/* ---------- заставка: ночь в Гизе, Хепу зажигает факел — золотые буквы ---------- */
export const EgSting: React.FC<{len: number}> = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const lit = 24;
  const t1 = ease01(f, lit + 6, lit + 26), t2 = ease01(f, lit + 14, lit + 34);
  return (
    <AbsoluteFill>
      <EgFrame f={f} light={{dark: 0.45, tint: '#02040c', pools: [{x: 1460, y: 560, r: 900 * ease01(f, lit, lit + 20) + 1, c: '#ffb060', k: 0.8, flick: 0.06}]}} bg="#060a1c" vig="#000">
        <NightGiza f={f} />
        {/* Хепу спокойно стоит с факелом с первого кадра; факел разгорается, руки не дёргаются */}
        <Hp f={f} x={1460} y={1040} s={0.62} act="idle" hold={<g><rect x={-8} y={-10} width={16} height={130} fill="#6a4a26" stroke={INK} strokeWidth={4} /><g transform={`scale(${0.25 + 0.75 * ease01(f, lit, lit + 14)})`}><path d={`M 0 ${-90 + Math.sin(f / 3) * 8} C 28 -50 30 -20 16 -6 L -16 -6 C -30 -20 -28 -50 0 ${-90 + Math.sin(f / 3) * 8} Z`} fill="#ffb347" stroke={INK} strokeWidth={5} /></g></g>} holdName="torch" />
        <Cue f={f} at={lit} name="crackle" vol={0.14} />
        <Glow id="egstg" x={1530} y={680} r={520} c="#ffb060" k={0.7 * ease01(f, lit, lit + 20)} />
      </EgFrame>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <Cue f={f} at={lit + 8} name="stone" vol={0.2} />
          <g opacity={t1} transform={`translate(640 380) rotate(-3) scale(${0.85 + 0.15 * t1})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={180} fill="#ffd45a" stroke="#4a2a08" strokeWidth={18} paintOrder="stroke" strokeLinejoin="round">JAWDROP</text>
          </g>
          <g opacity={t2} transform={`translate(680 580) rotate(-3) scale(${0.85 + 0.15 * t2})`}>
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={160} fill="#f4e4b0" stroke="#4a2a08" strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">HISTORY</text>
          </g>
          <Cue f={f} at={lit + 46} name="twinkle" vol={0.1} />
          <g opacity={ease01(f, lit + 44, lit + 60)}><text x={660} y={740} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#f4e4b0" transform="rotate(-3 660 740)">history that makes your jaw drop</text></g>
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- финальная карточка ---------- */
export const EgEnd: React.FC<{ev: Record<string, number>; len: number}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <AbsoluteFill>
      <EgFrame f={f} light={lightOf('night', [{x: 1440, y: 600, r: 800, c: '#ffb060', k: 0.6, flick: 0.05}])} bg="#060a1c" vig="#000">
        <NightGiza f={f} />
        <Hp f={f} x={1440} y={1040} s={0.66} acts={[[0, 'idle'], [ev.closed + 20, 'wave']]} mood="happy" />
      </EgFrame>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(600 330) rotate(-3)">
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={150} fill="#ffd45a" stroke="#4a2a08" strokeWidth={15} paintOrder="stroke">JAWDROP</text>
            <text x={30} y={150} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={130} fill="#f4e4b0" stroke="#4a2a08" strokeWidth={13} paintOrder="stroke">HISTORY</text>
          </g>
          <Write f={f} at={ev.closed + 30} x={600} y={700} text="Thanks for watching!" size={76} color="#f4e4b0" halo="#2a1408" />
          <Write f={f} at={ev.closed + 60} x={600} y={820} text="Subscribe for more jaw-droppers" size={56} color="#ffd45a" halo="#2a1408" sound={false} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
