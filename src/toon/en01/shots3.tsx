// Ролик 1 — новые сцены после отзыва 23.11: переходы-листы, спокойная заставка и финал, красивый ледниковый период,
// команда рабочих на рампе, ночной Врангель с сиянием, сезоны на острове, музей с портретами.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Hepu, EgyptBackground} from '../HepuTest';
import {Mammoth, WrangelBackground} from '../BuryTest';
import {ToonFrame, Caveman, LOOKS} from '../MammothProbe';
import {HandText, IconPop, Counter, Cue, pop, ease01, Label} from '../kit';
import {Ev, mix} from './shots1';

/* ---------- переход: бумажный лист с логотипом проходит через кадр ---------- */
// длительность 2*dur кадров; середина — момент склейки
export const Wipe: React.FC<{dur?: number}> = ({dur = 10}) => {
  const f = useCurrentFrame();
  const k = f / (2 * dur);
  const e = k * k * (3 - 2 * k);
  const x = 2000 - e * 4400;
  let edgeL = '', edgeR = '';
  for (let i = 0; i <= 12; i++) {
    edgeL += ` L ${(random(`wl${i}`) * 40).toFixed(0)} ${(i * 1200) / 12 - 60}`;
    edgeR += ` L ${2400 - random(`wr${i}`) * 40} ${1140 - (i * 1200) / 12}`;
  }
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Cue f={f} at={0} name="card" vol={0.28} />
      <Cue f={f} at={dur - 2} name="plink" vol={0.18} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" data-qa-ignore="1">
        <g transform={`translate(${x} 0) rotate(-3 1200 540)`}>
          <path d={`M 0 -60${edgeL} L 2400 1140${edgeR} Z`} fill="#000" opacity={0.25} transform="translate(-18 0)" />
          <path d={`M 0 -60${edgeL} L 2400 1140${edgeR} Z`} fill="#f3e2bf" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${150 + (i * 397) % 2100} ${(i * 263) % 1100} q 30 -8 60 0`} stroke="#dcc59a" strokeWidth={5} fill="none" strokeLinecap="round" />)}
          <text x={1200} y={560} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={110} fill="#2a1408" opacity={0.85}>JAWDROP HISTORY</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- спокойная фирменная палитра для вставок ---------- */
const BRAND_BG = '#24414a', BRAND_RAY = '#2b4c56', CREAM = '#f6e7c8', GOLD = '#f2c45a';

const BrandRays: React.FC<{f: number; cx: number; cy: number}> = ({f, cx, cy}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill={BRAND_BG} />
    {Array.from({length: 16}, (_, i) => {
      const a = (i / 16) * Math.PI * 2 + f / 160;
      return <path key={i} d={`M ${cx} ${cy} L ${cx + Math.cos(a) * 1800} ${cy + Math.sin(a) * 1800} L ${cx + Math.cos(a + 0.16) * 1800} ${cy + Math.sin(a + 0.16) * 1800} Z`} fill={BRAND_RAY} />;
    })}
    <circle cx={cx} cy={cy} r={360} fill="#30565f" opacity={0.6} />
  </g>
);

// чёткий текст поверх (без «дрожания»), с тенью — читается на любом экране
const CrispText: React.FC<{x: number; y: number; text: string; size: number; color: string; rot?: number; p?: number}> = ({x, y, text, size, color, rot = 0, p = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * p})`} opacity={Math.min(1, p * 1.5)}>
    <text x={6} y={10} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill="#0e1c20" opacity={0.6}>{text}</text>
    <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 10} strokeLinejoin="round" paintOrder="stroke">{text}</text>
  </g>
);

export const LogoSting2: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const p = pop(f, 4, fps, 12), p2 = pop(f, 14, fps, 12), p3 = pop(f, 30, fps, 14);
  return (
    <AbsoluteFill>
      <ToonFrame f={f} bg={BRAND_BG} vig="#0b1518" cam={{z: 1 + 0.03 * (f / len), cx: 960, cy: 540}}>
        <BrandRays f={f} cx={1380} cy={600} />
        <g transform="translate(1380 1220) scale(0.95)"><Hepu f={f + 60} fps={fps} shockAt={66} /></g>
      </ToonFrame>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <Cue f={f} at={4} name="pop_a" vol={0.24} />
          <Cue f={f} at={14} name="pop_c" vol={0.24} />
          <Cue f={f} at={30} name="plink" vol={0.2} />
          <CrispText x={600} y={420} text="JAWDROP" size={170} color={CREAM} rot={-5} p={p} />
          <CrispText x={630} y={590} text="HISTORY" size={150} color={GOLD} rot={-5} p={p2} />
          <CrispText x={620} y={740} text="history that makes your jaw drop" size={54} color={CREAM} rot={-3} p={p3} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const EndCard2: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  return (
    <AbsoluteFill>
      <ToonFrame f={f} bg={BRAND_BG} vig="#0b1518" cam={{z: 1 + 0.03 * (f / len), cx: 960, cy: 540}}>
        <BrandRays f={f} cx={1420} cy={600} />
        <g transform="translate(1420 1220) scale(0.95)"><Hepu f={f + 50} fps={fps} shockAt={52} closeAt={ev.closed + 50} /></g>
      </ToonFrame>
      <AbsoluteFill>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <CrispText x={560} y={330} text="JAWDROP" size={150} color={CREAM} rot={-5} />
          <CrispText x={590} y={480} text="HISTORY" size={130} color={GOLD} rot={-5} />
          <Cue f={f} at={ev.closed + 30} name="pop_b" vol={0.22} />
          <CrispText x={580} y={700} text="Thanks for watching!" size={78} color={CREAM} rot={-3} p={pop(f, ev.closed + 30)} />
          <Cue f={f} at={ev.closed + 60} name="plink" vol={0.18} />
          <CrispText x={580} y={820} text="Subscribe for more jaw-droppers" size={58} color={GOLD} rot={-3} p={pop(f, ev.closed + 60)} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- красивый ледниковый период (начало главы 1) ---------- */

export const IceIntro: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const t = f / len;
  return (
    <ToonFrame f={f} bg="#b9c9e6" vig="#2a3550" cam={{z: 1.12 - 0.1 * ease01(f, 0, len), cx: 960, cy: 560}}
      over={<>
        <HandText f={f} at={ev.ice} x={960} y={170} text="THE ICE AGE" size={130} color="#f4fbff" />
        <HandText f={f} at={ev.ago} x={960} y={290} text="~20,000 years ago" size={64} color="#ffe9b8" />
      </>}>
      <defs>
        <linearGradient id="iiSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fa6d6" /><stop offset="0.55" stopColor="#e8d6e6" /><stop offset="1" stopColor="#ffe2bd" />
        </linearGradient>
        <radialGradient id="iiSun"><stop offset="0" stopColor="#fff3d6" stopOpacity="0.95" /><stop offset="1" stopColor="#ffd9a8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#iiSky)" />
      <circle cx={1450} cy={520} r={330} fill="url(#iiSun)" />
      <circle cx={1450} cy={520} r={80} fill="#fff4dc" stroke={INK} strokeWidth={4} />
      {Array.from({length: 7}, (_, i) => {
        const a = -2.6 + i * 0.22;
        return <path key={i} d={`M 1450 520 L ${1450 + Math.cos(a) * 1400} ${520 + Math.sin(a) * 1400} L ${1450 + Math.cos(a + 0.05) * 1400} ${520 + Math.sin(a + 0.05) * 1400} Z`} fill="#fff6e0" opacity={0.18 + 0.06 * Math.sin(f / 20 + i)} />;
      })}
      {/* ледяная стена на горизонте */}
      <g transform={`translate(${-10 * t} 0)`}>
        <path d="M -200 600 L -200 400 C 100 380 300 410 600 390 C 900 372 1200 405 1500 385 C 1800 370 2000 395 2200 388 L 2200 600 Z" fill="#eef7fc" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -200 480 C 300 470 800 495 1300 475 C 1700 462 2000 478 2200 472 L 2200 600 L -200 600 Z" fill="#c4dfee" />
        {Array.from({length: 24}, (_, i) => <path key={i} d={`M ${-150 + i * 100} ${405 + (i % 3) * 6} l ${(i % 2 ? 6 : -5)} ${110 + (i % 4) * 25}`} stroke="#86b6cf" strokeWidth={5} strokeLinecap="round" />)}
      </g>
      {/* холмы и стадо на гребне */}
      <g transform={`translate(${-24 * t} 0)`}>
        <path d="M -200 700 C 200 600 500 610 800 650 C 1100 600 1500 590 2200 660 L 2200 780 L -200 780 Z" fill="#f4f8fb" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 600 660 C 900 610 1300 600 1700 640 L 1700 700 L 600 700 Z" fill="#dbe8f2" />
        {[[760, 652, 0.17, 0], [930, 636, 0.15, 7], [1060, 630, 0.11, 3], [1190, 628, 0.16, 11]].map(([x, y, s, ph], i) => (
          <g key={i} transform={`translate(${x + f * 0.5} ${y}) scale(${s})`}><Mammoth id={`ii${i}`} f={f + ph * 4} sp={0} trunkK={0.2} grass={false} walk calf={i === 2} /></g>
        ))}
      </g>
      {/* передний план: сугроб, сухая трава, охотники */}
      <g transform={`translate(${-48 * t} 0)`}>
        <path d="M -200 1300 L -200 840 C 200 790 600 820 1000 860 C 1400 900 1800 850 2200 870 L 2200 1300 Z" fill="#fbfdff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -200 1300 L -200 960 C 400 930 900 990 1500 960 C 1800 945 2000 955 2200 950 L 2200 1300 Z" fill="#e2eef7" />
        {Array.from({length: 26}, (_, i) => {
          const x = random(`iig${i}`) * 2300 - 150, y = 860 + random(`iigy${i}`) * 300;
          return <path key={i} transform={`translate(${x} ${y})`} d="M 0 0 l -8 -28 M 7 0 l 0 -34 M 14 0 l 8 -26" stroke="#c9a14a" strokeWidth={5} strokeLinecap="round" />;
        })}
        <g transform="translate(260 1030) scale(0.58)"><Caveman id="ii1" f={f} look={LOOKS[0]} point={pop(f, ev.point)} mouth={0.1} /></g>
        <g transform="translate(430 1050) scale(0.52)"><Caveman id="ii2" f={f + 11} look={LOOKS[1]} point={0} mouth={0.05} /></g>
      </g>
      {Array.from({length: 40}, (_, i) => {
        const sp = 0.8 + random(`iis${i}`) * 1.2;
        const x = (random(`iix${i}`) * 2200 + f * sp * 0.5) % 2200 - 140;
        const y = (random(`iiy${i}`) * 1200 + f * sp * 1.6) % 1200 - 60;
        return <circle key={`s${i}`} cx={x} cy={y} r={2 + random(`iir${i}`) * 3.5} fill="#ffffff" opacity={0.9} />;
      })}
    </ToonFrame>
  );
};

/* ---------- команда рабочих тащит блок по рампе ---------- */

const Hauler: React.FC<{f: number; ph: number; skin: string; hair: string}> = ({f, ph, skin, hair}) => {
  const a = Math.sin(f / 5 + ph);
  const leg = (sw: number, c: string) => {
    const kx = 10 + sw * 26, fx = -6 + sw * 46;
    return (<g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M 0 -120 L ${kx} -62 L ${fx} 0`} stroke={INK} strokeWidth={30} /><path d={`M 0 -120 L ${kx} -62 L ${fx} 0`} stroke={c} strokeWidth={18} />
    </g>);
  };
  return (
    <g>
      <ellipse cx={10} cy={4} rx={60} ry={10} fill="#000" opacity={0.15} />
      {leg(-a, mix(skin, '#000000', 0.25))}
      {leg(a, skin)}
      <g transform="rotate(28 0 -120)">
        <path d="M -30 -110 C -36 -170 -24 -230 0 -240 C 30 -236 40 -180 34 -110 Z" fill={skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -34 -128 L 38 -128 L 40 -96 L -36 -96 Z" fill="#f3efe2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <g transform="translate(6 -280)">
          <circle cx={0} cy={0} r={40} fill={skin} stroke={INK} strokeWidth={SW} />
          <path d="M 30 -6 C 60 0 62 24 36 22 Z" fill={skin} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -40 -4 C -42 -40 30 -50 38 -18 C 10 -26 -20 -22 -40 -4 Z" fill={hair} stroke={INK} strokeWidth={5} />
          <circle cx={18} cy={-6} r={6} fill={INK} />
          <path d="M 14 20 q 10 -4 18 2" stroke={INK} strokeWidth={4} fill="none" />
        </g>
        <path d="M 10 -220 L 80 -190" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M 10 -220 L 80 -190" stroke={skin} strokeWidth={14} strokeLinecap="round" />
      </g>
    </g>
  );
};

export const HaulShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const ang = -14 * Math.PI / 180;
  const along = f * 1.2;
  const P = (d: number) => [d * Math.cos(ang), d * Math.sin(ang)];
  const team = [0, 1, 2, 3].map((i) => 330 + i * 190);
  const skins = ['#c97a45', '#b86c3c', '#d18a52', '#a9643a'];
  const bubble = pop(f, ev.idea);
  return (
    <ToonFrame f={f} bg="#f2b36b" vig="#5a2a12" cam={{z: 1.04, cx: 960, cy: 560}}>
      <defs><linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9643a" /><stop offset="1" stopColor="#ffd28a" /></linearGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#hsSky)" />
      <circle cx={300} cy={300} r={110} fill="#ffeaa6" stroke={INK} strokeWidth={5} />
      {/* огромная грань пирамиды на фоне */}
      <path d="M 700 1100 L 1500 -200 L 2400 1100 Z" fill="#f0c07a" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${760 + i * 45} ${1000 - i * 70} L ${2300 - i * 30} ${1000 - i * 70}`} stroke="#c9945a" strokeWidth={4} />)}
      {/* рамп */}
      <g transform={`translate(160 ${1010}) rotate(-14)`}>
        <rect x={-400} y={0} width={3000} height={400} fill="#9c5a33" stroke={INK} strokeWidth={SW} />
        {Array.from({length: 40}, (_, i) => <path key={i} d={`M ${-400 + ((i * 90 - along) % 3000 + 3000) % 3000} 0 l 0 60 M ${-355 + ((i * 90 - along) % 3000 + 3000) % 3000} 60 l 0 60`} stroke="#6e3a1e" strokeWidth={4} />)}
        <path d="M -400 60 L 2600 60 M -400 120 L 2600 120" stroke="#6e3a1e" strokeWidth={4} />
        {/* блок на санях */}
        <g transform="translate(60 0)">
          <path d="M -20 -10 L 330 -10 L 350 6 L -30 6 Z" fill="#8a5426" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <rect x={0} y={-230} width={300} height={220} fill="#efd49e" stroke={INK} strokeWidth={SW} />
          <path d="M 0 -230 L 40 -270 L 340 -270 L 300 -230 Z" fill="#fbe9c2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M 300 -230 L 340 -270 L 340 -50 L 300 -10 Z" fill="#c9a26c" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        </g>
        {/* верёвки и тянущие */}
        {team.map((x, i) => <path key={`r${i}`} d={`M 400 -120 L ${x + 70} -200`} stroke="#d6ac62" strokeWidth={8} />)}
        {team.map((x, i) => <g key={i} transform={`translate(${x} 0)`}><Hauler f={f} ph={i * 1.3} skin={skins[i]} hair="#24140f" /></g>)}
        {/* водонос льёт воду под полозья */}
        <g transform="translate(470 0)">
          <path d={`M -40 -60 q 30 ${30 + Math.sin(f / 3) * 4} 60 54`} stroke="#8fd1e6" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
        {Array.from({length: 6}, (_, i) => { const k = ((f + i * 9) % 40) / 40; return <circle key={`d${i}`} cx={team[i % 4] + 10 - k * 40} cy={-10 - k * 30} r={10 + k * 20} fill="#e8c38a" opacity={(1 - k) * 0.7} />; })}
      </g>
      {/* мысль первого рабочего */}
      {bubble > 0 && (
        <g transform={`translate(1240 260) scale(${bubble})`}>
          <circle cx={-120} cy={170} r={16} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <circle cx={-80} cy={120} r={24} fill="#fffaf0" stroke={INK} strokeWidth={5} />
          <path d="M -220 -110 C -260 -180 -120 -230 -40 -190 C 40 -250 220 -220 230 -130 C 300 -100 290 20 210 40 C 200 110 40 110 0 70 C -60 120 -230 100 -230 20 C -300 0 -290 -100 -220 -110 Z" fill="#fffaf0" stroke={INK} strokeWidth={7} />
          <g transform="translate(-60 -50) scale(0.22)"><Mammoth id="hsM" f={f} sp={0} trunkK={0.2} grass={false} /></g>
          <text x={120} y={-20} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={130} fill="#b8452f">?</text>
          <text x={0} y={60} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#2a1408">never heard of them</text>
        </g>
      )}
      <Cue f={f} at={ev.idea} name="pop_c" vol={0.24} />
      <HandText f={f} at={ev.did} x={520} y={180} text="BUT THEY EXISTED!" size={84} color="#ffe36b" rot={-3} />
    </ToonFrame>
  );
};

/* ---------- ночь на Врангеле: полярное сияние, стадо спит ---------- */

export const WrangelNight: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const t = f / len;
  const band = (y: number, amp: number, c: string, ph: number, o: number) => {
    let d = `M -200 ${y}`;
    for (let x = -200; x <= 2200; x += 100) d += ` L ${x} ${y + Math.sin(x / 260 + f / 40 + ph) * amp}`;
    for (let x = 2200; x >= -200; x -= 100) d += ` L ${x} ${y + 120 + Math.sin(x / 300 + f / 50 + ph) * amp * 0.6}`;
    return <path d={d + ' Z'} fill={c} opacity={o * (0.7 + 0.3 * Math.sin(f / 30 + ph))} />;
  };
  return (
    <ToonFrame f={f} bg="#13233f" vig="#060c18" cam={{z: 1.02 + 0.05 * t, cx: 1000, cy: 600}}
      over={<HandText f={f} at={ev.quiet} x={1500} y={190} text="quietly..." size={80} color="#c8f0e0" rot={-3} />}>
      <defs><linearGradient id="wnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1d38" /><stop offset="1" stopColor="#2b4a6e" /></linearGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#wnSky)" />
      {Array.from({length: 70}, (_, i) => <circle key={i} cx={random(`wsx${i}`) * 2000} cy={random(`wsy${i}`) * 520} r={1.5 + random(`wsr${i}`) * 2.5} fill="#fff8e0" opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 15 + i))} />)}
      {band(130, 50, '#7fe0b0', 0, 0.35)}
      {band(210, 40, '#5fc6c8', 1.7, 0.28)}
      {band(90, 30, '#b48fe0', 3.1, 0.18)}
      <circle cx={1700} cy={180} r={50} fill="#fff6dc" stroke={INK} strokeWidth={4} />
      <path d="M -200 1300 L -200 700 C 300 670 800 710 1300 690 C 1700 675 2000 700 2200 692 L 2200 1300 Z" fill="#dfe9f4" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -200 1300 L -200 900 C 400 870 900 920 1500 890 C 1800 878 2000 888 2200 884 L 2200 1300 Z" fill="#c7d6e8" />
      <rect x={-200} y={640} width={2400} height={62} fill="#2a4a6a" stroke={INK} strokeWidth={5} />
      {[[700, 980, 0.62, 0], [1200, 960, 0.7, 9], [960, 1020, 0.38, 4]].map(([x, y, s, ph], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <Mammoth id={`wn${i}`} f={f + ph * 5} sp={0} trunkK={0} grass={false} calf={i === 2} sad={0.6} />
        </g>
      ))}
      {[0, 1, 2].map((i) => { const k = ((f + i * 20) % 60) / 60; return <text key={i} x={980 + k * 60} y={880 - k * 90} fontFamily={HAND_FONT} fontWeight={700} fontSize={40 + k * 20} fill="#fff4dc" opacity={1 - k}>z</text>; })}
      <rect x={-200} y={-200} width={2400} height={1500} fill="#0d1a33" opacity={0.18} />
    </ToonFrame>
  );
};

/* ---------- сезоны на острове под счётчик лет ---------- */

export const SeasonsShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const running = ease01(f, ev.centuries, ev.still);
  const winter = Math.max(0, Math.sin(running * Math.PI * 6 - Math.PI / 2)) * (f > ev.centuries && f < ev.still ? 1 : 0);
  return (
    <ToonFrame f={f} bg="#4f97ad" vig="#0d2229" cam={{z: 1 + 0.04 * (f / len), cx: 1100, cy: 600}}>
      <WrangelBackground f={f} />
      <rect x={-200} y={690} width={2400} height={700} fill="#f4f9fc" opacity={winter * 0.85} />
      <rect x={-200} y={-200} width={2400} height={900} fill="#9fb6c8" opacity={winter * 0.45} />
      {[[1060, 920, 0.48, 0], [1350, 905, 0.42, 9], [1210, 960, 0.28, 4]].map(([x, y, s, ph], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><Mammoth id={`ss${i}`} f={f + ph * 5} sp={0} trunkK={0.6 + 0.4 * Math.sin(f / 20 + i)} grass={false} calf={i === 2} /></g>
      ))}
      {winter > 0.2 && Array.from({length: 50}, (_, i) => {
        const sp = 1 + random(`sws${i}`) * 1.4;
        const x = (random(`swx${i}`) * 2200 + f * sp * 0.6) % 2200 - 140, y = (random(`swy${i}`) * 1200 + f * sp * 2.4) % 1200 - 60;
        return <circle key={i} cx={x} cy={y} r={3 + random(`swr${i}`) * 3} fill="#fff" opacity={winter} />;
      })}
      <g transform="translate(560 260)">
        <path d="M -330 -110 L 330 -120 L 340 110 L -320 120 Z" fill="#f3e2bf" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <Counter f={f} a={ev.centuries} b={ev.still} from={2560} to={2000} x={0} y={50} size={150} fmt={(v) => `${Math.round(v / 10) * 10} BC`} />
      </g>
      <IconPop f={f} at={ev.finished} x={260} y={470} name="pyramid" s={0.9} label="FINISHED" until={ev.centuries} />
      <IconPop f={f} at={ev.buried} x={560} y={470} name="sarcophagus" s={0.8} label="BURIED" until={ev.centuries} />
      <IconPop f={f} at={ev.centuries} x={860} y={470} name="hourglass" s={0.9} label="CENTURIES" />
      <HandText f={f} at={ev.still} x={1300} y={420} text="...STILL HERE!" size={100} color="#ffe36b" rot={-4} />
    </ToonFrame>
  );
};

/* ---------- музей: два портрета ---------- */

export const MuseumShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const third = pop(f, ev.us);
  const frame = (x: number, y: number, w: number, h: number, id: string, content: React.ReactNode, plaque: string) => (
    <g>
      <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>{content}</g>
      <rect x={x - 26} y={y - 26} width={w + 52} height={h + 52} fill="none" stroke="#b8862f" strokeWidth={40} />
      <rect x={x - 46} y={y - 46} width={w + 92} height={h + 92} fill="none" stroke={INK} strokeWidth={6} />
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill="none" stroke={INK} strokeWidth={6} />
      <rect x={x + w / 2 - 190} y={y + h + 60} width={380} height={64} fill="#e8d5a8" stroke={INK} strokeWidth={5} />
      <text x={x + w / 2} y={y + h + 104} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={36} fill="#2a1408">{plaque}</text>
    </g>
  );
  return (
    <ToonFrame f={f} bg="#7a4f3a" vig="#1a0d08" cam={{z: 1.02 + 0.04 * (f / len), cx: 960, cy: 520}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#8c5a3f" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-100 + i * 190} -200 L ${-100 + i * 190} 860`} stroke="#7d4f37" strokeWidth={8} />)}
      <rect x={-200} y={860} width={2400} height={500} fill="#5e3b28" stroke={INK} strokeWidth={SW} />
      {[400, 960, 1520].map((x, i) => <ellipse key={i} cx={x} cy={120} rx={120} ry={30} fill="#ffe9b0" opacity={0.25} />)}
      {frame(170, 200, 520, 440, 'muL', <g transform="translate(-120 -60) scale(0.62)"><EgyptBackground f={f} /><g transform="translate(887 1490)"><Hepu f={f} fps={fps} shockAt={99999} /></g></g>, 'PYRAMID BUILDER ~2560 BC')}
      {frame(1230, 200, 520, 440, 'muR', <g transform="translate(1000 40) scale(0.55)"><WrangelBackground f={f} /><g transform="translate(700 960)"><Mammoth id="muM" f={f} sp={0} trunkK={1} grass={false} /></g></g>, 'LAST MAMMOTH ~2000 BC')}
      {third > 0 && (
        <g transform={`translate(960 420) scale(${third})`}>
          <rect x={-170} y={-150} width={340} height={300} fill="#3a2418" stroke="#b8862f" strokeWidth={30} />
          <text x={0} y={40} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={200} fill="#ffe36b" stroke={INK} strokeWidth={14} paintOrder="stroke">?</text>
          <rect x={-120} y={200} width={240} height={60} fill="#e8d5a8" stroke={INK} strokeWidth={5} />
          <text x={0} y={242} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#2a1408">US?</text>
        </g>
      )}
      <Cue f={f} at={ev.us} name="pop_a" vol={0.24} />
      <HandText f={f} at={ev.outlive} x={960} y={110} text="WHO OUTLIVED WHOM?" size={72} color="#ffe36b" until={ev.us - 6} />
      <Label f={f} at={ev.outlive + 10} x={1490} y={880} text="OUTLIVED THE BUILDERS!" size={42} rot={-2} fill="#ffe36b" />
    </ToonFrame>
  );
};
