// Ролик 1 «Mammoths Were Still Alive When the Pyramids Were Built» — сцены частей 1–3 + общие фоны и мульт-карта.
// Каждая сцена получает время событий в кадрах от своего начала (ev.*), см. En01.tsx.
import React from 'react';
import {interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Hepu} from '../HepuTest';
import {Mammoth} from '../BuryTest';
import {ToonFrame, Caveman, LOOKS, mp, S, MountIcon} from '../MammothProbe';
import {Animal} from '../animals';
import {Label, Arrow, HandText, IconPop, PaperBg, HandChart, JawBadge, ChapterBanner, pop, ease01, Draw, Icon, Cue} from '../kit';
import MAP from '../mapdata.json';

export type Ev = Record<string, number>;

export const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a), B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join('');
};

/* ---------- степь ледникового периода (снег / потепление → лес и болота) ---------- */

const Pine: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -8 0 L -6 -40 L 6 -40 L 8 0 Z" fill="#5a3a22" stroke={INK} strokeWidth={5} />
    <path d="M 0 -170 L 50 -90 L 26 -92 L 64 -36 L -64 -36 L -26 -92 L -50 -90 Z" fill="#2f6b4f" stroke={INK} strokeWidth={6} />
  </g>
);

export type SteppeKind = 'peaks' | 'hills' | 'glacier' | 'valley' | 'dusk';

// варианты степи ледникового периода, чтобы локации не повторялись
export const SteppeBg: React.FC<{f: number; warm?: number; snow?: boolean; len?: number; kind?: SteppeKind}> = ({f, warm = 0, snow = true, len = 300, kind = 'peaks'}) => {
  const t = f / len;
  const dusk = kind === 'dusk';
  const sky1 = dusk ? '#5b4a7a' : mix('#7fb0d0', '#79b6d8', warm), sky2 = dusk ? '#f2b27a' : mix('#e3eef0', '#cfe8e6', warm);
  const ground = dusk ? '#d9c2a8' : mix('#e9dcc0', '#7d9a52', warm), ground2 = dusk ? '#e8d3b6' : mix('#f4ecd8', '#8fae5c', warm);
  const far = dusk ? '#8a7a9e' : mix('#8fa9c4', '#6f8e8a', warm);
  const sunX = dusk ? 1300 : 1500, sunY = dusk ? 560 : 300;
  return (
    <g>
      <defs>
        <linearGradient id={`stSky${kind}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky1} /><stop offset="1" stopColor={sky2} /></linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill={`url(#stSky${kind})`} />
      {dusk && <circle cx={sunX} cy={sunY} r={220} fill="#ffcf8a" opacity={0.35} />}
      <circle cx={sunX} cy={sunY} r={dusk ? 110 : 70} fill={dusk ? '#ffc070' : mix('#fff6d6', '#fff1b0', warm)} stroke={INK} strokeWidth={4} />
      <g transform={`translate(${-12 * t} 0)`} strokeLinejoin="round">
        {(kind === 'peaks' || kind === 'dusk') && (
          <>
            <path d="M -200 640 L -20 470 L 120 560 L 300 420 L 450 550 L 620 450 L 790 600 L 960 480 L 1120 600 L 1300 460 L 1460 580 L 1640 440 L 1800 560 L 2100 480 L 2200 640 Z" fill={far} stroke={INK} strokeWidth={6} />
            {warm < 0.7 && !dusk && <path d="M 300 420 L 352 470 L 320 466 L 296 484 L 268 452 Z M 960 480 L 1008 524 L 978 520 L 958 534 L 932 506 Z M 1640 440 L 1696 490 L 1664 486 L 1640 502 L 1612 470 Z" fill="#f4fbff" stroke={INK} strokeWidth={4} opacity={1 - warm} />}
          </>
        )}
        {kind === 'hills' && (
          <>
            <path d="M -200 640 C 100 520 350 520 600 600 C 850 520 1150 500 1400 590 C 1650 520 1950 530 2200 600 L 2200 660 L -200 660 Z" fill={far} stroke={INK} strokeWidth={6} />
            <path d="M -200 660 C 200 590 500 600 800 640 C 1100 590 1500 600 2200 630 L 2200 680 L -200 680 Z" fill={mix('#c9d6e2', '#8fae7a', warm)} stroke={INK} strokeWidth={5} />
          </>
        )}
        {kind === 'glacier' && (
          <>
            <path d="M -200 650 L -200 430 C 200 410 600 440 1000 420 C 1400 400 1800 430 2200 415 L 2200 650 Z" fill="#e9f6fb" stroke={INK} strokeWidth={7} />
            <path d="M -200 520 C 300 505 800 530 1300 510 C 1700 495 2000 515 2200 505 L 2200 650 L -200 650 Z" fill="#bfe0ee" />
            {Array.from({length: 22}, (_, i) => <path key={i} d={`M ${-150 + i * 110} ${440 + (i % 3) * 8} l ${(i % 2 ? 8 : -6)} ${120 + (i % 4) * 30}`} stroke="#7fb3cc" strokeWidth={5} strokeLinecap="round" />)}
            {Array.from({length: 6}, (_, i) => <circle key={`g${i}`} cx={200 + i * 330} cy={460 + (i % 2) * 30} r={4 + Math.abs(Math.sin(f / 10 + i)) * 5} fill="#fff" />)}
          </>
        )}
        {kind === 'valley' && (
          <>
            <path d="M -200 650 L -200 380 L 60 360 L 180 460 L 260 650 Z" fill="#9a8a7a" stroke={INK} strokeWidth={6} />
            <path d="M 2200 650 L 2200 360 L 1880 380 L 1760 470 L 1700 650 Z" fill="#8a7a6a" stroke={INK} strokeWidth={6} />
            <path d="M 260 640 C 600 560 1300 560 1700 640 Z" fill={far} stroke={INK} strokeWidth={5} />
          </>
        )}
      </g>
      <g transform={`translate(${-30 * t} 0)`}>
        <path d="M -200 1300 L -200 640 C 300 610 800 660 1300 630 C 1700 610 2000 640 2200 632 L 2200 1300 Z" fill={ground} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -200 1300 L -200 860 C 400 830 900 880 1500 850 C 1800 838 2000 850 2200 846 L 2200 1300 Z" fill={ground2} />
        {kind === 'valley' && <path d="M 900 640 C 1000 700 820 780 980 860 C 1140 940 1000 1060 1200 1300 L 1420 1300 C 1220 1060 1340 940 1160 860 C 1000 790 1160 700 1010 640 Z" fill="#8fc8d6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
        {kind === 'hills' && Array.from({length: 5}, (_, i) => <path key={`r${i}`} transform={`translate(${150 + i * 430} ${740 + (i % 2) * 140})`} d="M -60 0 C -60 -50 60 -60 70 0 Z" fill="#a8a29a" stroke={INK} strokeWidth={5} />)}
        {Array.from({length: 40}, (_, i) => {
          const x = random(`stx${i}`) * 2300 - 150, y = 660 + random(`sty${i}`) * 400;
          const sc = 0.6 + (y - 660) / 400;
          return <path key={i} transform={`translate(${x} ${y}) scale(${sc})`} d="M 0 0 l -8 -26 M 7 0 l 0 -32 M 14 0 l 8 -24" stroke={mix('#c9a14a', '#4d7a36', warm)} strokeWidth={5} strokeLinecap="round" />;
        })}
        {warm > 0.3 && Array.from({length: 7}, (_, i) => {
          const k = cl(warm, 0.3 + i * 0.05, 0.55 + i * 0.05, 0, 1);
          return <ellipse key={`b${i}`} cx={120 + i * 290} cy={760 + (i % 3) * 70} rx={90 * k} ry={22 * k} fill="#5f9aa6" stroke={INK} strokeWidth={4} opacity={0.9} />;
        })}
        {warm > 0.2 && Array.from({length: 18}, (_, i) => {
          const k = cl(warm, 0.2 + (i % 6) * 0.08, 0.5 + (i % 6) * 0.08, 0, 1);
          const x = 60 + i * 115 + (i % 2) * 30, y = 650 + (i % 3) * 22;
          return k > 0 ? <Pine key={`p${i}`} x={x} y={y} s={(0.5 + (i % 4) * 0.12) * k} /> : null;
        })}
      </g>
      {dusk && <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2a5c" opacity={0.12} />}
      {snow && warm < 0.5 && Array.from({length: 50}, (_, i) => {
        const sp = 1.2 + random(`ssv${i}`) * 1.6;
        const x = (random(`ssx${i}`) * 2200 + f * sp * 0.6) % 2200 - 140;
        const y = (random(`ssy${i}`) * 1200 + f * sp * 2.2) % 1200 - 60;
        return <circle key={`s${i}`} cx={x} cy={y} r={2.5 + random(`ssr${i}`) * 4} fill="#ffffff" stroke={INK} strokeWidth={1.5} opacity={1 - warm * 2} />;
      })}
    </g>
  );
};

/* ---------- мульт-карта с камерой ---------- */

export type CamKey = {at: number; lon: number; lat: number; z: number};

const poly = (pts: [number, number][]) => 'M ' + pts.map(([lo, la]) => `${((lo < -100 ? lo + 360 : lo) * MAP.kx).toFixed(2)} ${(-la).toFixed(2)}`).join(' L ') + ' Z';

export const ICE_SHEETS: [number, number][][] = [
  [[-10, 54], [-4, 58], [6, 57], [14, 54], [24, 53], [34, 55], [44, 60], [56, 64], [66, 68], [72, 74], [60, 80], [30, 81], [8, 79], [-6, 72], [-12, 62]],
  [[214, 58], [222, 54], [232, 50], [240, 50], [240, 70], [228, 68], [216, 64]],
];
export const STEPPE: [number, number][] = [[-10, 40], [20, 43], [40, 40], [60, 39], [90, 42], [120, 45], [150, 52], [180, 58], [200, 59], [235, 58], [235, 72], [200, 73], [170, 75], [130, 77], [100, 77], [80, 75], [66, 70], [50, 64], [30, 55], [10, 52], [-10, 50]];

export const MapShot: React.FC<{keys: CamKey[]; draw?: (f: number) => React.ReactNode; ui?: (f: number) => React.ReactNode; ice?: (f: number) => number; steppe?: (f: number) => number; tint?: string}> = ({keys, draw, ui, ice, steppe}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const at = keys.map((k) => k.at);
  const val = (sel: (k: CamKey) => number) => (keys.length === 1 ? sel(keys[0]) : interpolate(f, at, keys.map(sel), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => t * t * (3 - 2 * t)}));
  // долготу «разворачиваем» за 180°, иначе камера летит через всю карту в обратную сторону
  const c = mp(val((k) => (k.lon < -100 ? k.lon + 360 : k.lon)), val((k) => k.lat));
  const z = val((k) => k.z);
  const iceK = ice ? ice(f) : 0, stK = steppe ? steppe(f) : 0;
  const x0 = mp(-40, 0).x, x1 = mp(-125, 0).x, y0 = -88 * S, y1 = 10 * S;
  const mts = [[86, 28], [80, 33], [59, 62], [60, 55], [88, 50], [98, 52], [44, 42.5], [10, 46], [72, 38], [140, 64], [160, 66], [110, 58], [125, 67], [170, 66]].map(([lo, la]) => mp(lo, la));
  return (
    <ToonFrame f={f} bg="#2c6f7a" vig="#0e2a30" over={ui ? ui(f) : undefined}>
      <g transform={`translate(960 540) scale(${z}) translate(${-c.x} ${-c.y})`}>
        <rect x={x0 - 3000} y={y0 - 3000} width={x1 - x0 + 6000} height={y1 - y0 + 6000} fill="#3f9aa6" />
        {Array.from({length: 140}, (_, i) => {
          const x = x0 + random(`mwx${i}`) * (x1 - x0), y = y0 + random(`mwy${i}`) * (y1 - y0);
          return <path key={i} d={`M ${x} ${y} q 14 -10 28 0 q 14 10 28 0`} fill="none" stroke="#7cc6c4" strokeWidth={4} strokeLinecap="round" />;
        })}
        <g stroke="#7fbfc2" strokeWidth={2.5} opacity={0.5}>
          {Array.from({length: 15}, (_, i) => { const x = mp(-40 + i * 20, 0).x; return <line key={`m${i}`} x1={x} y1={y0} x2={x} y2={y1} />; })}
          {Array.from({length: 7}, (_, i) => { const y = -(i * 15) * S; return <line key={`p${i}`} x1={x0} y1={y} x2={x1} y2={y} />; })}
        </g>
        <g transform={`scale(${S})`}>
          <defs><clipPath id="landClip"><path d={MAP.land} /></clipPath></defs>
          <path d={MAP.land} fill="#9c6b3a" transform="translate(0 0.28)" />
          <path d={MAP.land} fill="none" stroke={INK} strokeWidth={16} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          <path d={MAP.land} fill="#e8c07a" />
          {stK > 0 && (
            <g clipPath="url(#landClip)" opacity={stK}>
              <path d={poly(STEPPE)} fill="#f2d35a" />
              {Array.from({length: 60}, (_, i) => {
                const lo = -10 + (i % 15) * 16.5 + (Math.floor(i / 15) % 2) * 8, la = 46 + Math.floor(i / 15) * 6;
                const p = mp(lo, la);
                return <path key={i} d={`M ${p.x / S} ${p.y / S} l -0.25 -0.8 M ${p.x / S + 0.2} ${p.y / S} l 0 -1 M ${p.x / S + 0.4} ${p.y / S} l 0.25 -0.75`} stroke="#b98c2a" strokeWidth={4} vectorEffect="non-scaling-stroke" strokeLinecap="round" />;
              })}
            </g>
          )}
          {iceK > 0 && ICE_SHEETS.map((sh, i) => (
            <g key={i} opacity={Math.min(1, iceK * 1.5)}>
              <path d={poly(sh)} fill="#f4fbff" stroke={INK} strokeWidth={10} vectorEffect="non-scaling-stroke" strokeLinejoin="round"
                transform={`translate(${mp(sh[0][0], sh[0][1]).x / S * (1 - iceK)} ${mp(sh[0][0], sh[0][1]).y / S * (1 - iceK) - 3 * (1 - iceK)}) scale(${iceK})`} />
            </g>
          ))}
        </g>
        {mts.map((m, i) => <MountIcon key={i} x={m.x} y={m.y} s={1.3} />)}
        {draw && draw(f)}
      </g>
    </ToonFrame>
  );
};

export const MapLabel: React.FC<{f: number; at: number; lon: number; lat: number; text: string; size?: number; dy?: number; until?: number}> = ({f, at, lon, lat, text, size = 52, dy = 0, until}) => {
  const p = mp(lon, lat);
  return <HandText f={f} at={at} x={p.x} y={p.y + dy} text={text} size={size} until={until} />;
};

export const MiniMammoth: React.FC<{f: number; x: number; y: number; s?: number; at?: number; out?: number; id: string; sad?: number}> = ({f, x, y, s = 0.12, at = 0, out, id, sad = 0}) => {
  const p = pop(f, at, 30, 9);
  const o = out === undefined ? 1 : cl(f, out, out + 10, 1, 0);
  const cue = at > 0 ? <Cue f={f} at={at} name="pop_a" vol={0.16} /> : null;
  if (p <= 0 || o <= 0) return cue;
  return <g transform={`translate(${x} ${y}) scale(${s * p * (0.6 + 0.4 * o)})`} opacity={o}>{cue}<Mammoth id={id} f={f + id.length * 7} sp={0} trunkK={0.3} grass={false} sad={sad} /></g>;
};

/* ---------- заставка канала ---------- */

export const LogoSting: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const p = pop(f, 2, fps, 9);
  return (
    <ToonFrame f={f} bg="#2a0f12" vig="#1a0606" cam={{z: 1 + 0.03 * (f / len), cx: 960, cy: 540}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#c9502c" />
      {Array.from({length: 18}, (_, i) => {
        const a = (i / 18) * Math.PI * 2 + f / 90;
        return <path key={i} d={`M 1360 620 L ${1360 + Math.cos(a) * 1600} ${620 + Math.sin(a) * 1600} L ${1360 + Math.cos(a + 0.12) * 1600} ${620 + Math.sin(a + 0.12) * 1600} Z`} fill="#e0683a" />;
      })}
      <g transform="translate(1360 1200) scale(0.95)"><Hepu f={f + 60} fps={fps} shockAt={62} /></g>
      <g transform={`translate(600 480) rotate(-6) scale(${0.5 + 0.5 * p})`} opacity={Math.min(1, p * 2)}>
        <text x={0} y={-60} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={190} fill="#ffe36b" stroke={INK} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke">JAWDROP</text>
        <text x={20} y={120} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={170} fill="#fff4dc" stroke={INK} strokeWidth={20} strokeLinejoin="round" paintOrder="stroke">HISTORY</text>
      </g>
    </ToonFrame>
  );
};

/* ---------- часть 2: мир мамонтов ---------- */

// сравнение размеров: слон, человек, мамонт + линейка «3 m»
export const SizeShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const g = 900;
  const mS = 0.82, eS = 0.82 * 480 / 402, hS = (0.82 * 480) * 1.7 / 3 / 590;
  const shoulder = g - 480 * mS;
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a" cam={{z: 1.04 - 0.04 * ease01(f, 0, 200), cx: 960, cy: 600}}>
      <PaperBg />
      <path d={`M -100 ${g} L 2100 ${g + 6}`} stroke={INK} strokeWidth={7} />
      <Cue f={f} at={ev.ele} name="pop_a" vol={0.24} /><Cue f={f} at={ev.ele + 8} name="pop_c" vol={0.22} />
      <g transform={`translate(${380} ${g}) scale(${eS * pop(f, ev.ele)})`}><Animal kind="elephant" id="szE" f={f} /></g>
      <g transform={`translate(${880} ${g}) scale(${hS * 1.0 * pop(f, ev.ele + 8)})`}><Caveman id="szH" f={f} look={LOOKS[1]} point={0} mouth={0.05} /></g>
      <g transform={`translate(${1360} ${g}) scale(${mS * pop(f, 0)})`}><Mammoth id="szM" f={f} sp={0} trunkK={0.2} grass={false} /></g>
      <Label f={f} at={ev.ele + 4} x={430} y={g + 80} text="AFRICAN ELEPHANT" size={40} rot={-1} />
      <Label f={f} at={ev.ele + 12} x={880} y={g + 80} text="HUMAN" size={40} rot={2} />
      <Label f={f} at={4} x={1400} y={g + 80} text="WOOLLY MAMMOTH" size={40} rot={-2} />
      <Draw f={f} at={ev.ruler} dur={16} d={`M 1780 ${g} L 1780 ${shoulder}`} width={8} color={INK} />
      {[0, 1, 2, 3].map((i) => <Draw key={i} f={f} at={ev.ruler + i * 4} dur={6} d={`M 1760 ${g - (g - shoulder) * i / 3} L 1800 ${g - (g - shoulder) * i / 3}`} width={7} />)}
      <Draw f={f} at={ev.ruler + 10} dur={14} d={`M 1560 ${shoulder} L 1770 ${shoulder}`} width={5} color="#b8452f" />
      <HandText f={f} at={ev.ruler + 14} x={1840} y={shoulder + (g - shoulder) / 2} text="3 m" size={72} anchor="start" color="#ffe36b" />
      <HandText f={f} at={ev.freezer} x={960} y={170} text="BUILT FOR THE FREEZER" size={96} rot={-3} color="#bfe6ff" />
    </ToonFrame>
  );
};

// крупный план мамонта со сносками
export const AnatomyShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const X = 900, Y = 1010, s = 1.2;
  const P = (x: number, y: number) => [X + x * s, Y + y * s];
  const puff = (k: number) => Array.from({length: 10}, (_, i) => {
    const a = random(`pf${i}`) * Math.PI, r = 30 + k * 90 * random(`pr${i}`);
    const [px, py] = P(470, -330);
    return <circle key={i} cx={px + Math.cos(a) * r} cy={py + 60 - Math.sin(a) * r * 0.7} r={10 * (1 - k) + 3} fill="#fff" stroke={INK} strokeWidth={2} opacity={1 - k} />;
  });
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.05, cx: 960, cy: 560}}>
      <SteppeBg f={f} len={len} kind="glacier" />
      <g transform={`translate(${X} ${Y}) scale(${s})`}><Mammoth id="anat" f={f} sp={0} trunkK={0.15} grass={false} /></g>
      {f > ev.tusks && puff(((f - ev.tusks) % 24) / 24)}
      <Arrow f={f} at={ev.hair} x1={430} y1={260} x2={P(-60, -420)[0]} y2={P(-60, -420)[1]} />
      <Label f={f} at={ev.hair} x={380} y={220} text="LONG SHAGGY HAIR" size={42} />
      <Arrow f={f} at={ev.fat} x1={300} y1={560} x2={P(-120, -260)[0]} y2={P(-120, -260)[1]} bend={-0.2} />
      <Label f={f} at={ev.fat} x={240} y={520} text="THICK FAT" size={42} rot={2} />
      <Arrow f={f} at={ev.ears} x1={1180} y1={170} x2={P(176, -430)[0]} y2={P(176, -430)[1]} bend={0.2} />
      <Label f={f} at={ev.ears} x={1240} y={130} text="SMALL EARS" size={42} />
      <Arrow f={f} at={ev.tail} x1={200} y1={820} x2={P(-280, -250)[0]} y2={P(-280, -250)[1]} bend={0.3} />
      <Label f={f} at={ev.tail} x={190} y={860} text="SHORT TAIL" size={42} rot={-3} />
      <Arrow f={f} at={ev.tusks} x1={1700} y1={420} x2={P(470, -340)[0] + 30} y2={P(470, -340)[1]} bend={-0.2} />
      <Label f={f} at={ev.tusks} x={1680} y={370} text="TUSKS = SNOW SHOVELS" size={42} rot={3} />
    </ToonFrame>
  );
};

// мамонт ест весь день
export const EatingShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const pile = ease01(f, ev.mountains, ev.mountains + 40);
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.02 + 0.05 * (f / len), cx: 1100, cy: 600}}>
      <SteppeBg f={f} len={len} snow={false} warm={0.05} kind="valley" />
      <g transform="translate(1180 1000) scale(1.05)"><Mammoth id="eat" f={f} sp={0} trunkK={cl(f, 0, 16, 0, 1)} grass /></g>
      <Cue f={f} at={ev.mountains} name="rustle" vol={0.24} />
      {pile > 0 && (
        <g transform={`translate(1620 1010) scale(${0.3 + 0.9 * pile})`}>
          <path d="M -150 0 C -140 -120 -60 -190 0 -200 C 60 -190 140 -120 150 0 Z" fill="#8fbf4a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
          {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-120 + i * 22} ${-20 - (i % 4) * 30} l -6 -30 M ${-114 + i * 22} ${-24 - (i % 4) * 30} l 8 -26`} stroke="#4d7a36" strokeWidth={5} strokeLinecap="round" />)}
        </g>
      )}
      <IconPop f={f} at={ev.grass} x={300} y={260} name="iceGrass" label="GRASS" s={1.1} />
      <IconPop f={f} at={ev.herbs} x={560} y={260} name="wheat" label="HERBS" s={1.1} />
      <IconPop f={f} at={ev.shrubs} x={820} y={260} name="bush" label="SHRUBS" s={1.0} />
      <HandText f={f} at={ev.every} x={560} y={500} text="EVERY. SINGLE. DAY." size={86} rot={-3} color="#ffe36b" />
    </ToonFrame>
  );
};

// парад зверей ледникового периода
export const ParadeShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const list: {k: 'rhino' | 'deer' | 'lion' | 'horse'; at: number; label: string; s: number}[] = [
    {k: 'rhino', at: ev.rhino, label: 'WOOLLY RHINO', s: 0.62},
    {k: 'deer', at: ev.deer, label: 'GIANT DEER', s: 0.6},
    {k: 'lion', at: ev.lion, label: 'CAVE LION', s: 0.62},
    {k: 'horse', at: ev.horse, label: 'WILD HORSE', s: 0.6},
  ];
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550">
      <SteppeBg f={f} len={len} kind="hills" />
      <Cue f={f} at={1} name="snowstep" vol={0.22} />
      {list.map((a, i) => {
        const p = pop(f, a.at, 30, 12);
        const x = 400 + i * 390 + (f - a.at) * 0.6;
        return p > 0 ? (
          <g key={a.k}>
            <Cue f={f} at={a.at} name="snowstep" vol={0.22} />
            <g transform={`translate(${x - (1 - p) * 300} ${960}) scale(${a.s})`}><Animal kind={a.k} id={`pa${i}`} f={f + i * 9} walk /></g>
            <Label f={f} at={a.at + 4} x={x + 40} y={1030} text={a.label} size={38} rot={i % 2 ? 2 : -2} />
          </g>
        ) : null;
      })}
      {f > ev.humans - 16 && [0, 1].map((i) => (
        <g key={i} transform={`translate(${-160 + Math.min(1, (f - ev.humans + 16) / 22) * (330 + i * 170)} ${1010 + i * 20}) scale(${0.5 - i * 0.04})`}><Caveman id={`parH${i}`} f={f + i * 9} look={LOOKS[i * 2]} point={i === 0 ? pop(f, ev.humans + 8) : 0} mouth={0.3} /></g>
      ))}
      <HandText f={f} at={ev.humans + 4} x={420} y={420} text="...AND HUMANS" size={80} rot={-4} color="#ffe36b" />
    </ToonFrame>
  );
};

// хижина из костей мамонта
export const BoneHut: React.FC<{f: number}> = () => (
  <g strokeLinejoin="round">
    <path d="M -260 0 C -260 -220 260 -220 260 0 Z" fill="#9a7647" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-220 + i * 70} -10 C ${-210 + i * 70} -120 ${-160 + i * 70} -170 ${-120 + i * 66} -190`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />)}
    {Array.from({length: 7}, (_, i) => <path key={`w${i}`} d={`M ${-220 + i * 70} -10 C ${-210 + i * 70} -120 ${-160 + i * 70} -170 ${-120 + i * 66} -190`} fill="none" stroke="#f4e6c4" strokeWidth={12} strokeLinecap="round" />)}
    {Array.from({length: 9}, (_, i) => <ellipse key={`j${i}`} cx={-240 + i * 60} cy={-16} rx={30} ry={20} fill="#efe2c2" stroke={INK} strokeWidth={5} />)}
    <path d="M -50 0 C -50 -90 50 -90 50 0 Z" fill="#2a1408" stroke={INK} strokeWidth={6} />
  </g>
);

export const HutShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1 + 0.06 * (f / len), cx: 900, cy: 640}}>
      <SteppeBg f={f} len={len} kind="dusk" />
      <g transform="translate(1120 900)"><BoneHut f={f} /></g>
      <g transform="translate(560 1000) scale(0.62)"><Caveman id="hu1" f={f} look={LOOKS[0]} point={pop(f, ev.meat)} mouth={0.2} /></g>
      <g transform="translate(1560 1010) scale(0.58)"><Caveman id="hu2" f={f + 13} look={LOOKS[2]} point={0} mouth={0.05} /></g>
      <IconPop f={f} at={ev.meat} x={300} y={300} name="fire" label="MEAT" />
      <IconPop f={f} at={ev.skins} x={620} y={300} name="scroll" label="SKINS" />
      <HandText f={f} at={ev.huts} x={1200} y={420} text="HUTS MADE OF BONES!" size={84} rot={-3} color="#ffe36b" />
      <Arrow f={f} at={ev.huts + 6} x1={1300} y1={480} x2={1200} y2={700} />
    </ToonFrame>
  );
};

// широкий пейзаж + термометр «погода изменилась»
export const ChangeShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const th = ease01(f, ev.then, ev.then + 50);
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.1 - 0.08 * (f / len), cx: 960, cy: 560}}>
      <SteppeBg f={f} len={len} warm={th * 0.25} />
      {[[700, 760, 0.3], [900, 740, 0.26], [1100, 770, 0.2]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + f * 0.7} ${y}) scale(${s})`}><Mammoth id={`chg${i}`} f={f + i * 11} sp={0} trunkK={0.2} grass={false} walk calf={i === 2} /></g>
      ))}
      {f > ev.then && <g transform={`translate(1650 520) scale(${1.6 * pop(f, ev.then)})`}><Icon name="thermo" f={th} /></g>}
      <HandText f={f} at={ev.then + 10} x={1650} y={780} text="UH-OH" size={70} color="#ffe36b" />
    </ToonFrame>
  );
};

/* ---------- часть 3: потепление ---------- */

export const TempShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg />
      <HandText f={f} at={2} x={960} y={130} text="GLOBAL TEMPERATURE (simplified)" size={64} color="#fff4dc" />
      <HandChart f={f} at={10} dur={ev.warm - 10 + 30} x={300} y={260} w={1300} h={560}
        pts={[[0, 0.12], [0.25, 0.08], [0.45, 0.2], [0.55, 0.35], [0.62, 0.3], [0.7, 0.82], [0.85, 0.88], [1, 0.9]]}
        xLabels={[[0, '20,000 yrs ago'], [0.7, '11,700'], [1, 'now']]} />
      <Draw f={f} at={ev.end} dur={14} d="M 1210 260 L 1210 820" color="#b8452f" width={6} />
      <Label f={f} at={ev.end} x={1210} y={230} text="ICE AGE ENDS" size={44} rot={-2} fill="#ffe36b" />
      <IconPop f={f} at={ev.warm} x={1700} y={520} name="thermo" s={1.4} />
      <HandText f={f} at={4} x={480} y={880} text="COLD" size={60} color="#bfe6ff" />
      <HandText f={f} at={ev.warm} x={1500} y={330} text="WARM" size={60} color="#ffb46b" />
    </ToonFrame>
  );
};

// море поднимается: шкала уровня воды поверх карты, ледники тают
export const SeaGauge: React.FC<{f: number; at: number}> = ({f, at}) => {
  const k = ease01(f, at, at + 60);
  const p = pop(f, at - 6);
  if (p <= 0) return null;
  return (
    <g transform={`translate(1700 560) scale(${p})`}>
      <path d="M -70 -260 L 70 -260 L 70 260 L -70 260 Z" fill="#f4fbff" stroke={INK} strokeWidth={7} />
      <path d={`M -64 254 L 64 254 L 64 ${254 - 470 * k} C 30 ${244 - 470 * k} -30 ${264 - 470 * k} -64 ${254 - 470 * k} Z`} fill="#3f9aa6" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -70 ${254 - i * 117} l 30 0`} stroke={INK} strokeWidth={5} />)}
      <text x={0} y={-300} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={56} fill="#fff4dc" stroke={INK} strokeWidth={8} paintOrder="stroke">SEA LEVEL</text>
      <text x={0} y={330} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={60} fill="#ffe36b" stroke={INK} strokeWidth={8} paintOrder="stroke">{`+${Math.round(120 * k)} m`}</text>
    </g>
  );
};

// степь превращается в лес и болота; лось доволен, мамонт нет
export const ForestShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const warm = ease01(f, ev.disappear - 10, ev.forests + 20);
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.02, cx: 960, cy: 560}}>
      <SteppeBg f={f} len={len} warm={warm} kind="hills" />
      <g transform="translate(560 1000) scale(0.85)"><Mammoth id="fsM" f={f} sp={0} trunkK={0.1} grass={false} sad={cl(f, ev.mammoth - 10, ev.mammoth + 10, 0, 1)} /></g>
      {f > ev.moose - 14 && <g transform={`translate(${1960 - Math.min(1, (f - ev.moose + 14) / 18) * 520} 1000) scale(0.62)`}><Animal kind="moose" id="fsMo" f={f} walk={f < ev.moose + 4} happy={1} /></g>}
      <Label f={f} at={ev.tundra} x={400} y={180} text="WET TUNDRA" size={40} />
      <Label f={f} at={ev.bogs} x={760} y={150} text="BOGS" size={40} rot={3} />
      <Label f={f} at={ev.forests} x={1080} y={190} text="FORESTS" size={40} rot={-2} />
      <HandText f={f} at={ev.moose} x={1460} y={420} text="GREAT!" size={80} color="#c8f08a" rot={-4} until={ev.mammoth + 30} />
      <HandText f={f} at={ev.mammoth} x={520} y={420} text="TERRIBLE." size={80} color="#ffb46b" rot={3} />
    </ToonFrame>
  );
};

// весы: климат против охотников, потом «и то, и другое»
export const BalanceShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const PB = <PaperBg tint="#dfe9ee" />;
  const tilt = f < ev.both ? Math.sin(f / 14) * 12 : Math.sin(f / 14) * 12 * Math.exp(-(f - ev.both) / 10);
  const eq = f >= ev.combo;
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      {PB}
      <g opacity={eq ? cl(f, ev.combo, ev.combo + 8, 1, 0) : 1}>
        <path d="M 960 900 L 900 980 L 1020 980 Z" fill="#8a5a2c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M 960 900 L 960 420" stroke={INK} strokeWidth={14} />
        <g transform={`rotate(${tilt} 960 420)`}>
          <path d="M 560 420 L 1360 420" stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <path d="M 560 420 L 1360 420" stroke="#c9a14a" strokeWidth={8} strokeLinecap="round" />
          {[560, 1360].map((x, i) => (
            <g key={i} transform={`translate(${x} 420) rotate(${-tilt})`}>
              <path d="M 0 0 L -90 200 M 0 0 L 90 200" stroke={INK} strokeWidth={5} />
              <path d="M -130 200 C -100 260 100 260 130 200 Z" fill="#c9a14a" stroke={INK} strokeWidth={7} />
              <g transform="translate(0 130) scale(1.1)"><Icon name={i ? 'spear' : 'thermo'} f={0.8} /></g>
              <text x={0} y={320} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#2a1408">{i ? 'HUNTERS' : 'CLIMATE'}</text>
            </g>
          ))}
        </g>
      </g>
      <HandText f={f} at={ev.both} x={960} y={200} text="PROBABLY BOTH" size={100} rot={-3} color="#ffe36b" until={ev.combo - 2} />
      {eq && (
        <g>
          <IconPop f={f} at={ev.combo} x={420} y={560} name="island" s={1.6} label="SHRINKING HOME" />
          <HandText f={f} at={ev.combo + 6} x={760} y={560} text="+" size={150} />
          <IconPop f={f} at={ev.pred} x={1060} y={560} name="spear" s={1.6} label="CLEVER PREDATOR" />
          <HandText f={f} at={ev.deadly - 4} x={1360} y={560} text="=" size={150} />
          <IconPop f={f} at={ev.deadly} x={1620} y={560} name="skull" s={1.8} label="DEADLY" />
        </g>
      )}
    </ToonFrame>
  );
};

// поля Ближнего Востока: первые земледельцы
export const FarmShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const grow = ease01(f, ev.crops, ev.crops + 60);
  const farmCue = <Cue f={f} at={1} name="rustle" vol={0.22} />;
  const look = {...LOOKS[1], fur: '#c9a26c', furSh: '#a07c48', beard: 'short' as const, hair: '#2a1a12'};
  return (
    <ToonFrame f={f} bg="#f2c27b" vig="#5a3a1a" cam={{z: 1 + 0.05 * (f / len), cx: 960, cy: 600}}>
      <defs><linearGradient id="farmSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ec6e0" /><stop offset="1" stopColor="#fbe3b0" /></linearGradient></defs>
      {farmCue}
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#farmSky)" />
      <circle cx={1500} cy={260} r={80} fill="#fff1b0" stroke={INK} strokeWidth={5} />
      <path d="M -200 680 C 200 600 500 660 800 620 C 1100 580 1500 650 2200 610 L 2200 1300 L -200 1300 Z" fill="#d9b06a" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 7}, (_, r) => (
        <g key={r}>
          <path d={`M -200 ${760 + r * 70} C 400 ${740 + r * 70} 1200 ${770 + r * 70} 2200 ${750 + r * 70}`} fill="none" stroke="#a9773c" strokeWidth={8} />
          {Array.from({length: 16}, (_, i) => {
            const k = cl(grow, (i + r) / 30, (i + r) / 30 + 0.4, 0, 1);
            return k > 0 ? <g key={i} transform={`translate(${-100 + i * 140 + (r % 2) * 60} ${752 + r * 70}) scale(${0.25 * k + r * 0.03 * k})`}><Icon name="wheat" /></g> : null;
          })}
        </g>
      ))}
      <g transform="translate(1500 1030) scale(0.62)"><Caveman id="farm" f={f} look={look} point={pop(f, ev.crops)} mouth={0.1} /></g>
      <Label f={f} at={ev.east} x={480} y={180} text="MIDDLE EAST" size={44} />
      <HandText f={f} at={ev.farming} x={520} y={330} text="FIRST FARMS" size={90} color="#ffe36b" rot={-3} />
      <JawBadge f={f} at={ev.jaw} n={1} x={1350} y={200} until={ev.farming - 6} />
      {f > ev.still && (
        <g transform={`translate(260 640) scale(${0.32 * pop(f, ev.still)})`} opacity={cl(f, ev.still + 30, ev.still + 60, 1, 0.4)}><Mammoth id="farmM" f={f} sp={0} trunkK={0.1} grass={false} sad={1} /></g>
      )}
    </ToonFrame>
  );
};

export {ChapterBanner, MapShot as Map};
