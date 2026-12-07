// Пробный кадр (22.11): мамонт Бурый и детёныш на острове Врангеля, всё в SVG.
// 0–50: жуёт траву (детёныш пасётся); 52: замечает зрителя — глаз, уши, хобот вверх, шерсть дыбом; 80: «ЕЩЁ 500 ЛЕТ!».
import React from 'react';
import {AbsoluteFill, Audio, Easing, random, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Eye} from './HepuTest';
import {BoilFilter} from './boil';

export const BURY_LEN = 150;

const FUR = '#9b4b25';
const FUR_SH = '#6d3118';
const FUR_LT = '#c7743f';
const IVORY = '#f4e6c4';

type P = [number, number];
const lerpP = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const lerpPose = (a: P[], b: P[], k: number) => a.map((p, i) => lerpP(p, b[i], k));
const cubic = (p: P[]) => `M ${p[0][0]} ${p[0][1]} C ${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]}`;

// позы хобота (координаты мамонта, смотрит вправо, земля y=0)
const T_GROUND: P[] = [[318, -380], [372, -320], [384, -140], [356, -26]];
const T_MOUTH: P[] = [[318, -380], [392, -334], [376, -246], [306, -292]];
const T_UP: P[] = [[318, -380], [404, -430], [446, -540], [392, -624]];

const Leg: React.FC<{x: number; fill: string; lift?: number}> = ({x, fill, lift = 0}) => (
  <g transform={`translate(0 ${-lift})`}>
    <path d={`M ${x - 36} -200 L ${x - 34} -10 Q ${x} 6 ${x + 34} -10 L ${x + 36} -200 Z`} fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {[-18, 0, 18].map((d, i) => (
      <path key={i} d={`M ${x + d - 9} -6 q 9 -14 18 0`} fill={IVORY} stroke={INK} strokeWidth={4} />
    ))}
  </g>
);

// Мамонт. sp — испуг (0..1+ с перелётом), chew — фаза жевания, trunk — поза хобота
export const Mammoth: React.FC<{id: string; f: number; sp: number; trunkK: number; calf?: boolean; grass: boolean; walk?: boolean; sad?: number}> = ({id, f, sp, trunkK, calf, grass, walk, sad = 0}) => {
  const wph = f / 4.5;
  const step = walk ? Math.sin(wph) : 0;
  const breath = Math.sin(f / 13) * 3 + (walk ? Math.abs(Math.sin(wph)) * -6 : 0);
  const bristle = 20 + 26 * sp;
  // бахрома шерсти снизу
  // длинная неровная бахрома: ноги видны коротко, тело — «стог шерсти»
  const n = 18;
  let fringe = '';
  for (let i = 0; i <= n; i++) {
    const x = -222 + (434 * i) / n;
    const len = bristle * (0.7 + random(`${id}fr${i}`) * 0.7);
    const y = i % 2 ? -132 + len + Math.sin(f / 5 + i) * 3 : -136 + random(`${id}fb${i}`) * 8;
    fringe += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const body = `M 205 -400 C 190 -452 135 -482 60 -484 C -40 -486 -160 -470 -222 -404 C -286 -334 -284 -200 -222 -132${fringe} L 212 -142 C 240 -200 244 -320 205 -400 Z`;

  // хобот: земля → рот (жуёт) → вверх (испуг)
  const base = lerpPose(T_GROUND, T_MOUTH, trunkK);
  const tp = lerpPose(base, T_UP, Math.min(1.15, sp));
  const trunk = cubic(tp);
  const tip = tp[3];

  const chewing = trunkK > 0.8 && sp < 0.1;
  const mouthRy = sp > 0.1 ? 6 + 12 * sp : chewing ? 4 + Math.abs(Math.sin(f / 3.2)) * 6 : 4;
  const lid = sp > 0.1 ? Math.max(0, 0.42 * (1 - sp * 1.5)) : 0.42 + sad * 0.2 + (f % 70 > 64 ? 0.55 : 0);
  const eyeR = 21 * (1 + 0.6 * sp);
  const headRot = -9 * sp + 9 * sad + (walk ? Math.sin(wph * 2) * 1.5 : 0);
  const earRot = -34 * sp + 18 * sad + Math.sin(f / 9) * 3;
  const tuftUp = 1 + 1.2 * sp;
  const tuskK = calf ? 0.45 : 1;

  return (
    <g>
      <defs>
        <clipPath id={`${id}body`}><path d={body} /></clipPath>
      </defs>
      <ellipse cx={0} cy={6} rx={300} ry={30} fill="#000" opacity={0.18} />
      {/* хвост */}
      <path d={`M -250 -330 C -285 -290 ${-300 + Math.sin(f / 6) * 8} -240 ${-292 + Math.sin(f / 6) * 10} ${-190 - 40 * sp}`} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <path d={`M -250 -330 C -285 -290 ${-300 + Math.sin(f / 6) * 8} -240 ${-292 + Math.sin(f / 6) * 10} ${-190 - 40 * sp}`} fill="none" stroke={FUR_SH} strokeWidth={8} strokeLinecap="round" />
      {/* дальние ноги, ближние ноги */}
      <Leg x={-140} fill={FUR_SH} lift={Math.max(0, step) * 20} />
      <Leg x={96} fill={FUR_SH} lift={Math.max(0, -step) * 20} />
      <Leg x={-100} fill={FUR} lift={Math.max(0, -step) * 20} />
      <Leg x={140} fill={FUR} lift={Math.max(0, step) * 20} />
      {/* тело */}
      <g transform={`translate(0 ${breath * 0.4}) scale(1 ${1 + breath * 0.003})`}>
        <path d={body} fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <g clipPath={`url(#${id}body)`}>
          <path d="M -290 -230 C -200 -190 -40 -200 80 -215 C 160 -225 220 -250 250 -290 L 250 -60 L -290 -60 Z" fill={FUR_SH} />
          <path d="M -200 -420 C -120 -470 20 -478 150 -455" fill="none" stroke={FUR_LT} strokeWidth={26} strokeLinecap="round" opacity={0.8} />
          {Array.from({length: 26}, (_, i) => {
            const x = -220 + random(`${id}fx${i}`) * 420;
            const y = -450 + random(`${id}fy${i}`) * 260;
            return <path key={i} d={`M ${x} ${y} q 10 14 2 30`} fill="none" stroke={FUR_SH} strokeWidth={5} strokeLinecap="round" />;
          })}
        </g>
        <path d={body} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      {/* голова */}
      <g transform={`rotate(${headRot} 180 -380)`}>
        {/* дальний бивень */}
        <path d={`M 292 -322 C ${292 + 58 * tuskK} -272 ${292 + 130 * tuskK} -290 ${292 + 160 * tuskK} -372`} fill="none" stroke={INK} strokeWidth={30 * Math.max(0.7, tuskK)} strokeLinecap="round" />
        <path d={`M 292 -322 C ${292 + 58 * tuskK} -272 ${292 + 130 * tuskK} -290 ${292 + 160 * tuskK} -372`} fill="none" stroke="#d9c9a2" strokeWidth={17 * Math.max(0.7, tuskK)} strokeLinecap="round" />
        <path d="M 150 -430 C 150 -532 230 -578 290 -538 C 336 -508 346 -432 326 -366 C 316 -330 290 -306 255 -300 C 214 -298 174 -320 160 -362 Z"
          fill={FUR} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 300 -520 C 330 -480 340 -420 322 -370 C 312 -340 292 -318 262 -306 C 300 -350 312 -440 300 -520 Z" fill={FUR_SH} />
        {/* хохолок */}
        <g transform={`translate(232 -560) scale(1 ${tuftUp})`}>
          <path d="M -30 6 L -24 -30 L -8 -6 L 2 -42 L 12 -6 L 28 -32 L 30 8 Z" fill={FUR_SH} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
        {/* ухо */}
        <g transform={`rotate(${earRot} 168 -400)`}>
          <ellipse cx={176} cy={-418} rx={30} ry={38} fill={FUR_SH} stroke={INK} strokeWidth={SW} />
          <ellipse cx={180} cy={-416} rx={14} ry={20} fill="#4f210f" />
        </g>
        {/* глаз и бровь */}
        <Eye id={`${id}eye`} cx={282} cy={-452} r={eyeR} lid={lid} px={sp > 0.1 ? -4 : 6} py={sp > 0.1 ? 0 : 3} pr={sp > 0.1 ? 5 : 7} lidFill={FUR} sw={6} />
        {/* грусть: бровь «домиком» — концы вниз, середина вверх */}
        <path d={`M 250 ${-482 - 26 * sp + 16 * sad} Q 282 ${-498 - 34 * sp - 26 * sad} 312 ${-480 - 22 * sp + 14 * sad}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
        {/* рот */}
        <ellipse cx={286} cy={-306} rx={sp > 0.1 ? 14 : 12} ry={mouthRy} fill="#4a0d14" stroke={INK} strokeWidth={4} />
        {/* хобот */}
        <path d={trunk} fill="none" stroke={INK} strokeWidth={54} strokeLinecap="round" />
        <path d={trunk} fill="none" stroke={FUR} strokeWidth={40} strokeLinecap="round" />
        <path d={trunk} fill="none" stroke={FUR_SH} strokeWidth={30} strokeDasharray="3 24" opacity={0.8} />
        {/* пучок травы в хоботе */}
        {grass && (
          <g transform={`translate(${tip[0]} ${tip[1]})`}>
            <path d="M -16 6 L -26 -30 L -8 -6 L -2 -40 L 6 -6 L 22 -34 L 16 6 Z" fill="#7cb35a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>
        )}
        {/* ближний бивень */}
        <path d={`M 300 -316 C ${300 + 70 * tuskK} -248 ${300 + 170 * tuskK} -268 ${300 + 200 * tuskK} -360`} fill="none" stroke={INK} strokeWidth={34 * Math.max(0.7, tuskK)} strokeLinecap="round" />
        <path d={`M 300 -316 C ${300 + 70 * tuskK} -248 ${300 + 170 * tuskK} -268 ${300 + 200 * tuskK} -360`} fill="none" stroke={IVORY} strokeWidth={20 * Math.max(0.7, tuskK)} strokeLinecap="round" />
        <path d={`M ${300 + 30 * tuskK} -286 C ${300 + 90 * tuskK} -262 ${300 + 150 * tuskK} -280 ${300 + 180 * tuskK} -330`} fill="none" stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      </g>
    </g>
  );
};

/* ---------- фон: остров Врангеля, лето ---------- */

export const Floe: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -60 0 L -40 -16 L 10 -20 L 56 -10 L 64 4 L 20 10 L -40 8 Z" fill="#f5fbff" stroke={INK} strokeWidth={4} />
    <path d="M -40 8 L 20 10 L 64 4 L 60 12 L -36 14 Z" fill="#a9d4e6" stroke={INK} strokeWidth={3} />
  </g>
);

export const WrangelBackground: React.FC<{f: number}> = ({f}) => {
  const t = f / BURY_LEN;
  return (
    <g>
      <defs>
        <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f97ad" />
          <stop offset="0.5" stopColor="#a7d6cf" />
          <stop offset="1" stopColor="#f6dca4" />
        </linearGradient>
        <radialGradient id="bSun">
          <stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff0b8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-100} y={-100} width={2200} height={1300} fill="url(#bSky)" />
      <g transform={`translate(${-6 * t} 0)`}>
        <circle cx={420} cy={500} r={240} fill="url(#bSun)" />
        <circle cx={420} cy={500} r={70} fill="#fff4cc" />
        {[[260, 200, 320], [1100, 140, 400], [1600, 260, 260]].map(([x, y, w], i) => (
          <path key={i} transform={`translate(${x + f * 0.15 * (i + 1)} ${y})`}
            d={`M 0 0 C 30 -26 ${w * 0.3} -34 ${w * 0.45} -14 C ${w * 0.6} -40 ${w * 0.9} -30 ${w} 0 Z`}
            fill="#eef7f1" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        ))}
        {/* чайки */}
        {[0, 1, 2].map((i) => {
          const x = 700 + i * 90 + f * 1.6, y = 260 + i * 30 + Math.sin(f / 8 + i) * 8;
          const w = Math.sin(f / 4 + i) * 8;
          return <path key={i} d={`M ${x - 18} ${y + w} Q ${x - 8} ${y - 6} ${x} ${y} Q ${x + 8} ${y - 6} ${x + 18} ${y + w}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
        })}
      </g>
      {/* море и льдины */}
      <g transform={`translate(${-14 * t} 0)`}>
        <rect x={-100} y={600} width={2300} height={110} fill="#2f7f8c" stroke={INK} strokeWidth={5} />
        <path d="M -100 640 L 2200 640" stroke="#3f95a0" strokeWidth={30} />
        {Array.from({length: 16}, (_, i) => {
          const x = (i * 141 + f * 0.8) % 2100 - 100;
          return <path key={i} d={`M ${x} ${622 + (i % 4) * 18} l 34 0`} stroke="#9fd8d6" strokeWidth={3} strokeLinecap="round" />;
        })}
        {[[180, 640, 1.2], [520, 618, 0.8], [900, 660, 1.4], [1300, 626, 0.9], [1650, 650, 1.3], [1880, 616, 0.7]].map(([x, y, s], i) => (
          <Floe key={i} x={x + f * (0.25 + i * 0.04)} y={y + Math.sin(f / 15 + i) * 3} s={s} />
        ))}
        {/* дальние холмы острова */}
        <path d="M 1150 610 C 1260 540 1380 520 1500 545 C 1620 520 1760 505 1900 540 L 2100 560 L 2100 612 Z" fill="#8aa59a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 1440 552 C 1470 540 1500 538 1530 548 L 1505 556 Z M 1730 516 C 1760 510 1790 512 1810 524 L 1780 528 Z" fill="#f5fbff" />
      </g>
      {/* тундра */}
      <g transform={`translate(${-30 * t} 0)`}>
        <path d="M -100 1200 L -100 720 C 200 690 500 735 800 712 C 1100 690 1400 730 1700 705 C 1850 694 2000 708 2100 702 L 2100 1200 Z"
          fill="#86a95c" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -100 1200 L -100 860 C 300 830 700 880 1100 850 C 1450 826 1800 870 2100 850 L 2100 1200 Z" fill="#9bbd66" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -100 1200 L -100 1000 C 400 980 900 1020 1400 995 C 1700 982 1950 1000 2100 996 L 2100 1200 Z" fill="#a9c972" />
        {Array.from({length: 46}, (_, i) => {
          const x = random(`fx${i}`) * 2100 - 80;
          const y = 730 + random(`fy${i}`) * 330;
          const r = 4 + (y - 730) / 60;
          const yellow = random(`fc${i}`) > 0.5;
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 12 + i) * 6})`}>
              <path d={`M 0 0 L 0 ${r * 2.4}`} stroke="#4d7a36" strokeWidth={3} />
              <circle cx={0} cy={0} r={r} fill={yellow ? '#ffd84a' : '#fffaf0'} stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
        {Array.from({length: 30}, (_, i) => {
          const x = random(`gx${i}`) * 2100 - 80, y = 760 + random(`gy${i}`) * 320;
          return <path key={i} d={`M ${x} ${y} l -6 -18 M ${x + 6} ${y} l 0 -22 M ${x + 12} ${y} l 6 -17`} stroke="#5e8a3f" strokeWidth={4} strokeLinecap="round" />;
        })}
        <path d="M 1680 960 C 1690 920 1760 900 1800 920 C 1840 930 1850 960 1830 975 L 1690 978 Z" fill="#9aa3a6" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 1760 912 C 1800 916 1830 935 1834 960 L 1812 970 C 1810 948 1790 930 1760 912 Z" fill="#767f83" />
      </g>
    </g>
  );
};

const Sign: React.FC<{f: number; fps: number; lines: string[]; ground: number}> = ({f, fps, lines, ground}) => {
  const s = spring({frame: f - 6, fps, config: {damping: 8, stiffness: 140, mass: 0.9}});
  const rot = 6 + Math.sin(Math.max(0, f - 6) / 3) * 3 * Math.exp(-Math.max(0, f - 6) / 12);
  return (
    <g transform={`translate(${200 + ground} ${(1 - s) * -800 + 60}) scale(0.85)`}>
      <Sequence from={11} durationInFrames={40} layout="none"><Audio src={staticFile('sfx/toon/thud.wav')} volume={0.32} /></Sequence>
      <path d="M -16 1100 L -12 790 L 14 790 L 18 1100 Z" fill="#8a5426" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={`translate(0 790) rotate(${rot})`}>
        <path d="M -200 -96 L 196 -104 L 204 76 L -194 84 Z" fill="#b97a3e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -176 -12 C -60 -18 60 -8 176 -16" fill="none" stroke="#8d5428" strokeWidth={4} strokeLinecap="round" />
        <circle cx={-176} cy={-80} r={6} fill={INK} />
        <circle cx={178} cy={-86} r={6} fill={INK} />
        <text x={2} y={-28} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={Math.min(72, 760 / lines[0].length)} fill="#2a1408">{lines[0]}</text>
        <text x={2} y={50} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#2a1408">{lines[1]}</text>
      </g>
    </g>
  );
};

const TXB = {
  en: {sign: ['Wrangel Island', '2000 BC'], shout: '500 MORE YEARS!'},
  ru: {sign: ['о. Врангеля', '2000 до н. э.'], shout: 'ЕЩЁ 500 ЛЕТ!'},
};

export const BuryTest: React.FC<{surpAt?: number; textAt?: number; lang?: 'en' | 'ru'; signLines?: string[] | null; shoutText?: string; calf?: boolean}> = ({surpAt = 52, textAt = 82, lang = 'ru', signLines, shoutText, calf = true}) => {
  const TB = TXB[lang];
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const SURP = surpAt;
  const sp = spring({frame: f - SURP, fps, config: {damping: 7, stiffness: 180, mass: 0.8}});
  const spCalf = spring({frame: f - SURP - 5, fps, config: {damping: 7, stiffness: 200, mass: 0.6}});
  const hop = (k: number, d: number) => (f >= SURP + d ? Math.max(0, Math.sin(((f - SURP - d) / 12) * Math.PI)) * k * (f - SURP - d < 12 ? 1 : 0) : 0);

  // хобот: тянет траву ко рту 0–20, жуёт, у детёныша — пасётся
  const trunkK = cl(f, 4, 22, 0, 1, Easing.inOut(Easing.cubic));
  const calfTrunk = 0.5 + Math.sin(f / 10) * 0.5;
  // трава падает после испуга
  const after = f - SURP;

  // камера
  const punch = spring({frame: f - SURP, fps, config: {damping: 14, stiffness: 160}});
  const z = 1 + 0.025 * (f / BURY_LEN) + 0.08 * punch;
  const cx = 960 + 45 * Math.sin(f / 180) + (1490 - 960) * punch, cy = 540 + (400 - 540) * punch;
  const amp = f >= SURP ? 14 * Math.exp(-(f - SURP) / 6) : 0;
  const sx = (random(`sx${f}`) - 0.5) * amp, sy = (random(`sy${f}`) - 0.5) * amp;
  const seed = Math.floor(f / 6);

  // надпись
  const ts = spring({frame: f - textAt, fps, config: {damping: 11, stiffness: 200}});
  const MX = 1200 - 30 * (f / BURY_LEN), MY = 960;
  const S = 1.22;
  const tipX = MX + 392 * S, tipY = MY - 624 * S;

  return (
    <AbsoluteFill style={{background: '#1f3b44'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <BoilFilter seed={seed} />
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 7} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#0d2229" stopOpacity="0.45" />
          </radialGradient>
        </defs>
        <g transform={`translate(${sx} ${sy}) translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>
          <g filter="url(#boil)">
            <WrangelBackground f={f} />
            {signLines !== null && <Sign f={f} fps={fps} lines={signLines ?? TB.sign} ground={-30 * (f / BURY_LEN)} />}
            {SURP < 99999 && <Sequence from={SURP} durationInFrames={40} layout="none"><Audio src={staticFile('sfx/toon/toot.wav')} volume={0.26} /></Sequence>}
            {textAt < 99999 && <Sequence from={textAt} durationInFrames={30} layout="none"><Audio src={staticFile('sfx/toon/pop_c.wav')} volume={0.24} /></Sequence>}
            {/* детёныш */}
            {calf && <g transform={`translate(${600 - 30 * (f / BURY_LEN)} ${1000 - hop(60, 5)}) scale(0.55)`}>
              <Mammoth id="calf" f={f + 20} sp={spCalf} trunkK={calfTrunk * 0.4} calf grass={false} />
            </g>}
            {/* Бурый */}
            <g transform={`translate(${MX} ${MY - hop(50, 0)}) scale(${S})`}>
              <Mammoth id="bury" f={f} sp={sp} trunkK={trunkK} grass={f < SURP} />
            </g>
            {/* трава падает */}
            {f >= SURP && after < 30 && (
              <g transform={`translate(${tipX + after * 4} ${MY - 300 * S + after * after * 0.9}) rotate(${after * 12})`}>
                <path d="M -16 6 L -26 -30 L -8 -6 L -2 -40 L 6 -6 L 22 -34 L 16 6 Z" fill="#7cb35a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              </g>
            )}
            {/* комиксные линии вокруг головы */}
            {f >= SURP && after < 18 && (
              <g stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={cl(after, 10, 18, 1, 0)}>
                {[-150, -120, -90, -60, -30, 0].map((a, i) => {
                  const r1 = 200 + (after % 4) * 4, r2 = r1 + 60, rad = (a * Math.PI) / 180;
                  const hx = MX + 260 * S, hy = MY - 460 * S;
                  return <line key={i} x1={hx + Math.cos(rad) * r1} y1={hy + Math.sin(rad) * r1} x2={hx + Math.cos(rad) * r2} y2={hy + Math.sin(rad) * r2} />;
                })}
              </g>
            )}
          </g>
          {Array.from({length: 24}, (_, i) => {
            const x = (random(`px${i}`) * 2100 + f * (0.4 + random(`pv${i}`) * 0.6)) % 2100 - 90;
            const y = random(`py${i}`) * 800 + 150 + Math.sin(f / 18 + i) * 12;
            return <circle key={i} cx={x} cy={y} r={2 + random(`pr${i}`) * 2.5} fill="#ffffff" opacity={0.4} />;
          })}
        </g>
        <rect width={1920} height={1080} fill="url(#vig)" />
        {f >= textAt && (
          <g filter="url(#boil)" transform={`translate(560 230) rotate(-5) scale(${1.7 - 0.7 * ts})`} opacity={Math.min(1, ts * 2)}>
            <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={150}
              fill="#ffe36b" stroke={INK} strokeWidth={16} strokeLinejoin="round" paintOrder="stroke">{shoutText ?? TB.shout}</text>
          </g>
        )}
        <rect width={1920} height={1080} filter="url(#grain)" opacity={0.13} style={{mixBlendMode: 'overlay'}} />
      </svg>
    </AbsoluteFill>
  );
};
