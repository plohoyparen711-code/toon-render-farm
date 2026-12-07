// Пробник «Последние мамонты жили, когда строили пирамиды» целиком в мультяшном SVG (22.11).
// Сцены: 1 ледниковый период (охотники + стадо) → 2 Хепу (HepuTest) → 3 мульт-карта Египет→Врангель → 4 Бурый (BuryTest) → 5 закат, «ПОЧЕМУ?».
// 22.11: канал на английском (русский — вторая дорожка). Длительности сцен — по озвучке (см. «сборка»).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Eye, HepuTest, Lang} from './HepuTest';
import {BuryTest, Mammoth, Floe} from './BuryTest';
import MAP from './mapdata.json';
import {Cue} from './kit';
import {BoilFilter, BoilCtx} from './boil';
import {CamCtx, camExtra, composeQa, FrameCamCtx, TextBoxCtx} from './camMove';
import {Light, LightCtx} from './en02/light';

const TXT = {
  en: {ice: 'ICE AGE', ocean: 'ARCTIC OCEAN', egypt: 'Egypt', wrangel: 'Wrangel Island', why: 'WHY?'},
  ru: {ice: 'ЛЕДНИКОВЫЙ ПЕРИОД', ocean: 'СЕВЕРНЫЙ ЛЕДОВИТЫЙ ОКЕАН', egypt: 'Египет', wrangel: 'о. Врангеля', why: 'ПОЧЕМУ?'},
};

/* ---------- общая «рамка»: дрожащий контур, зерно, виньетка, камера ---------- */

// надписи, отложенные Safe (в сценах со светом): рисуются после слоя света
const Deferred: React.FC<{items: React.ReactNode[]}> = ({items}) => <>{items}</>;
export const ToonFrame: React.FC<{f: number; bg: string; vig: string; cam?: {z: number; cx: number; cy: number; sx?: number; sy?: number}; over?: React.ReactNode; children: React.ReactNode}> = ({f, bg, vig, cam, over, children}) => {
  // без своей камеры кадр всё равно чуть «дышит»: медленный наезд и дрейф, чтобы инфографика не стояла мёртво
  // камера по умолчанию неподвижна (отзыв 25.11: медленный дрейф = «всё плывёт»)
  const c = cam ?? {z: 1.025, cx: 960, cy: 540};
  const boil = React.useContext(BoilCtx);
  const ex = camExtra(React.useContext(CamCtx), f);
  const sl = React.useContext(LightCtx);
  const boxes: React.ReactNode[] = [];
  const flt = boil ? 'url(#boil)' : undefined;
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <BoilFilter seed={Math.floor(f / 6)} />
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={boil ? f % 7 : 3} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75">
            <stop offset="0.6" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor={vig} stopOpacity="0.5" />
          </radialGradient>
        </defs>
        <g transform={`translate(${ex.Ox} ${ex.Oy}) translate(${ex.Fx} ${ex.Fy}) rotate(${ex.rot}) scale(${ex.Z}) translate(${-ex.Fx} ${-ex.Fy})`}>
          <g transform={`translate(${c.sx ?? 0} ${c.sy ?? 0}) translate(${c.cx} ${c.cy}) scale(${c.z}) translate(${-c.cx} ${-c.cy})`} data-qa-cam={composeQa(ex, c)}>
            <g filter={flt}><FrameCamCtx.Provider value={{ex, c}}><TextBoxCtx.Provider value={sl ? boxes : null}>{children}</TextBoxCtx.Provider></FrameCamCtx.Provider></g>
            {sl && <Light f={f} id="scl" dark={sl.dark} tint={sl.tint} pools={sl.pools} />}
            {sl && <FrameCamCtx.Provider value={{ex, c}}><TextBoxCtx.Provider value={null}><Deferred items={boxes} /></TextBoxCtx.Provider></FrameCamCtx.Provider>}
          </g>
        </g>
        <rect width={1920} height={1080} fill="url(#vig)" />
        {over && <g filter={flt}>{over}</g>}
        <rect width={1920} height={1080} filter="url(#grain)" opacity={0.13} style={{mixBlendMode: 'overlay'}} />
      </svg>
    </AbsoluteFill>
  );
};

export const Shout: React.FC<{f: number; fps: number; at: number; x: number; y: number; lines: string[]; size?: number; color?: string; rot?: number}> = ({f, fps, at, x, y, lines, size = 140, color = '#ffe36b', rot = -5}) => {
  const cue = <Cue f={f} at={at} name="pop_b" vol={0.24} />;
  if (f < at) return cue;
  const s = spring({frame: f - at, fps, config: {damping: 11, stiffness: 200}});
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.7 - 0.7 * s})`} opacity={Math.min(1, s * 2)}>
      {cue}
      {lines.map((w, i) => (
        <text key={i} x={0} y={i * size * 0.9} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size}
          fill={color} stroke={INK} strokeWidth={size / 9} strokeLinejoin="round" paintOrder="stroke">{w}</text>
      ))}
    </g>
  );
};

/* ---------- охотник: собирается из деталей (волосы, борода, мех, кожа) ---------- */

export type CaveLook = {skin: string; skinSh: string; fur: string; furSh: string; hair: string; beard: 'long' | 'short' | 'none'; spikes: number};

const limb = (pts: number[][], w: number, color: string) => {
  const d = 'M ' + pts.map((p) => `${p[0]} ${p[1]}`).join(' L ');
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke={INK} strokeWidth={w + SW * 2} />
      <path d={d} stroke={color} strokeWidth={w} />
    </g>
  );
};
const armPts = (s: number[], a1: number, a2: number, l1 = 118, l2 = 108) => {
  const r1 = (a1 * Math.PI) / 180, r2 = (a2 * Math.PI) / 180;
  const e = [s[0] + Math.sin(r1) * l1, s[1] + Math.cos(r1) * l1];
  const h = [e[0] + Math.sin(r2) * l2, e[1] + Math.cos(r2) * l2];
  return [s, e, h];
};
const Mitt: React.FC<{p: number[]; color: string}> = ({p, color}) => (
  <g stroke={INK} strokeWidth={SW}>
    <circle cx={p[0]} cy={p[1]} r={27} fill={color} />
    <ellipse cx={p[0] - 18} cy={p[1] - 16} rx={10} ry={15} fill={color} transform={`rotate(-30 ${p[0] - 18} ${p[1] - 16})`} />
  </g>
);

export const Caveman: React.FC<{id: string; f: number; look: CaveLook; point: number; mouth: number; look2?: number; spear?: boolean; hold?: React.ReactNode}> = ({id, f, look, point, mouth, look2 = 1, spear = true, hold}) => {
  const breath = Math.sin(f / 15 + id.length) * 2;
  // рука с копьём (дальняя) и рука, которая показывает
  const spearArm = armPts([-84, -356], -12, 58);
  const pa1 = 14 + (112 - 14) * point, pa2 = 8 + (128 - 8) * point;
  const pointArm = armPts([86, -356], pa1, pa2);
  const sh = spearArm[2];
  let hem = '';
  for (let i = 0; i <= 10; i++) hem += ` L ${(-100 + i * 20).toFixed(0)} ${i % 2 ? -146 + random(`${id}h${i}`) * 10 : -176}`;
  const tunic = `M -98 -382 C -126 -320 -122 -250 -104 -176${hem} C 120 -250 126 -320 98 -382 C 60 -404 -60 -404 -98 -382 Z`;
  const beardD = look.beard === 'long'
    ? 'M -66 -470 C -70 -400 -40 -350 4 -342 C 48 -350 74 -400 70 -470 C 50 -440 30 -432 4 -432 C -24 -432 -46 -440 -66 -470 Z'
    : look.beard === 'short'
      ? 'M -64 -466 C -66 -420 -36 -392 4 -390 C 44 -392 72 -420 68 -466 C 50 -444 30 -436 4 -436 C -24 -436 -46 -444 -64 -466 Z'
      : '';
  let hair = 'M -78 -486 C -96 -560 -40 -588 4 -586';
  for (let i = 0; i < look.spikes; i++) {
    const a = Math.PI * (1 - (i + 0.5) / look.spikes);
    const r = 112 + random(`${id}s${i}`) * 26;
    hair += ` L ${(Math.cos(a) * r).toFixed(0)} ${(-500 - Math.sin(a) * r * 0.9).toFixed(0)} L ${(Math.cos(a - 0.12) * 80).toFixed(0)} ${(-500 - Math.sin(a - 0.12) * 78).toFixed(0)}`;
  }
  hair += ' C 96 -520 84 -486 78 -486 C 40 -520 -40 -520 -78 -486 Z';
  return (
    <g transform={`translate(0 ${breath})`}>
      <ellipse cx={0} cy={0} rx={110} ry={16} fill="#000" opacity={0.15} />
      {/* копьё за телом */}
      {spear && <>
        <path d={`M ${sh[0] + 6} ${sh[1] + 90} L ${sh[0] - 12} -660`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <path d={`M ${sh[0] + 6} ${sh[1] + 90} L ${sh[0] - 12} -660`} stroke="#8a5a2c" strokeWidth={8} strokeLinecap="round" />
        <path d={`M ${sh[0] - 12} -700 L ${sh[0] - 30} -650 L ${sh[0] - 12} -640 L ${sh[0] + 6} -652 Z`} fill="#8e9aa3" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </>}
      {/* ноги */}
      {limb([[-30, -190], [-36, -96], [-42, -16]], 44, look.skin)}
      {limb([[30, -190], [36, -96], [46, -16]], 44, look.skinSh)}
      {[-44, 48].map((x, i) => (
        <g key={i} stroke={INK} strokeWidth={SW} strokeLinejoin="round">
          <path d={`M ${x - 40} -4 C ${x - 44} -40 ${x - 20} -60 ${x + 4} -58 C ${x + 34} -56 ${x + 50} -30 ${x + 46} -4 Z`} fill={i ? look.furSh : look.fur} />
        </g>
      ))}
      {/* дальняя рука держит копьё */}
      {limb(spearArm, 40, look.skinSh)}
      <Mitt p={sh} color={look.skinSh} />
      {/* туника из меха */}
      <defs><clipPath id={`${id}tc`}><path d={tunic} /></clipPath></defs>
      <path d={tunic} fill={look.fur} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g clipPath={`url(#${id}tc)`}>
        <path d="M 40 -420 C 90 -360 100 -240 90 -120 L 160 -120 L 160 -420 Z" fill={look.furSh} />
        {Array.from({length: 9}, (_, i) => (
          <ellipse key={i} cx={-80 + random(`${id}x${i}`) * 150} cy={-360 + random(`${id}y${i}`) * 170} rx={12} ry={8} fill={look.furSh} />
        ))}
      </g>
      <path d={tunic} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* шея и голова */}
      <path d="M -26 -380 L -24 -420 L 26 -420 L 28 -380 Z" fill={look.skinSh} stroke={INK} strokeWidth={SW} />
      <ellipse cx={-72} cy={-470} rx={16} ry={22} fill={look.skin} stroke={INK} strokeWidth={SW} />
      <ellipse cx={0} cy={-472} rx={74} ry={86} fill={look.skin} stroke={INK} strokeWidth={SW} />
      <path d="M 30 -548 C 66 -520 76 -460 60 -410 C 74 -450 70 -510 30 -548 Z" fill={look.skinSh} />
      {/* надбровье */}
      <path d="M -66 -496 C -40 -530 40 -534 70 -500 C 60 -488 40 -496 0 -494 C -36 -494 -54 -486 -66 -496 Z" fill={look.skinSh} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M -58 ${-508 - 8 * point} Q 0 ${-528 - 12 * point} 62 ${-510 - 8 * point}`} fill="none" stroke={look.hair} strokeWidth={14} strokeLinecap="round" />
      <Eye id={`${id}eL`} cx={-24} cy={-476} r={15 + 4 * point} lid={0.2 * (1 - point)} px={6 * look2} py={1} pr={5} lidFill={look.skin} sw={5} />
      <Eye id={`${id}eR`} cx={24} cy={-478} r={15 + 4 * point} lid={0.2 * (1 - point)} px={6 * look2} py={1} pr={5} lidFill={look.skin} sw={5} />
      {beardD && <path d={beardD} fill={look.hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
      {/* рот */}
      <ellipse cx={10} cy={-420} rx={14 + 6 * mouth} ry={4 + 18 * mouth} fill="#4a0d14" stroke={INK} strokeWidth={5} />
      {/* нос-картошка */}
      <ellipse cx={14} cy={-450} rx={26} ry={22} fill={look.skin} stroke={INK} strokeWidth={SW} />
      <ellipse cx={22} cy={-444} rx={10} ry={8} fill={look.skinSh} />
      {/* волосы */}
      <path d={hair} fill={look.hair} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* рука, которая показывает */}
      {limb(pointArm, 42, look.skin)}
      <Mitt p={pointArm[2]} color={look.skin} />
      {hold && <g transform={`translate(${pointArm[2][0]} ${pointArm[2][1]})`}>{hold}</g>}
    </g>
  );
};

export const LOOKS: CaveLook[] = [
  {skin: '#d79a6a', skinSh: '#b07248', fur: '#9a7647', furSh: '#76552f', hair: '#3b2417', beard: 'long', spikes: 7},
  {skin: '#c98858', skinSh: '#9f6238', fur: '#6e4c2e', furSh: '#4f341d', hair: '#8a3a1a', beard: 'short', spikes: 9},
  {skin: '#b8754a', skinSh: '#8f5532', fur: '#b08a55', furSh: '#86663a', hair: '#1f1a18', beard: 'none', spikes: 6},
];

/* ---------- сцена 1: ледниковый период ---------- */

export const ICE_LEN = 264;
const IceScene: React.FC<{lang?: Lang; shoutAt?: number; shoutText?: string | null; pointAt?: number; len?: number}> = ({lang = 'en', shoutAt = 153, shoutText, pointAt = 50, len = ICE_LEN}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const t = f / len;
  const point = spring({frame: f - pointAt, fps, config: {damping: 10, stiffness: 120}});
  const mouth = f > pointAt + 4 && f < pointAt + 75 ? 0.4 + Math.abs(Math.sin(f / 4)) * 0.6 : 0.05;
  return (
    <ToonFrame f={f} bg="#9cc3dc" vig="#1b3550" cam={{z: 1.08 - 0.06 * t, cx: 900, cy: 600}}
      over={shoutText === null ? undefined : <Shout f={f} fps={fps} at={shoutAt} x={1250} y={190} lines={[shoutText ?? TXT[lang].ice]} size={110} color="#eaf6ff" rot={-3} />}>
      <defs>
        <linearGradient id="iSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fb0d0" />
          <stop offset="0.55" stopColor="#d9eaf0" />
          <stop offset="1" stopColor="#fbe7c4" />
        </linearGradient>
        <radialGradient id="iSun"><stop offset="0" stopColor="#fff7dc" stopOpacity="0.95" /><stop offset="1" stopColor="#fff7dc" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-100} y={-100} width={2200} height={1300} fill="url(#iSky)" />
      <circle cx={1480} cy={470} r={220} fill="url(#iSun)" />
      <circle cx={1480} cy={470} r={74} fill="#fff6d6" />
      {/* горы */}
      <g transform={`translate(${-10 * t} 0)`} strokeLinejoin="round">
        <path d="M -100 660 L 80 470 L 190 560 L 330 400 L 470 540 L 600 430 L 760 590 L 900 480 L 1060 600 L 1240 450 L 1380 570 L 1560 420 L 1720 560 L 1860 470 L 2100 620 L 2100 680 L -100 680 Z"
          fill="#7f9fc0" stroke={INK} strokeWidth={6} />
        <path d="M 80 470 L 125 518 L 100 512 L 70 530 L 50 502 Z M 330 400 L 385 462 L 350 452 L 320 476 L 290 444 Z M 600 430 L 650 474 L 620 470 L 596 488 L 572 458 Z M 1240 450 L 1296 500 L 1262 494 L 1236 514 L 1208 484 Z M 1560 420 L 1620 474 L 1586 468 L 1556 490 L 1528 456 Z M 1860 470 L 1910 506 L 1880 504 L 1858 520 L 1834 494 Z"
          fill="#f4fbff" stroke={INK} strokeWidth={4} />
        <path d="M 330 400 L 470 540 L 420 560 Z M 900 480 L 1060 600 L 1000 610 Z M 1560 420 L 1720 560 L 1660 575 Z" fill="#6585a8" />
      </g>
      {/* снежная равнина, река, трава */}
      <g transform={`translate(${-22 * t} 0)`}>
        <path d="M -100 1200 L -100 650 C 300 630 700 670 1100 645 C 1500 625 1800 660 2100 648 L 2100 1200 Z" fill="#eef5fb" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 900 652 C 980 700 900 760 1040 820 C 1200 880 1150 980 1400 1200 L 1560 1200 C 1300 990 1340 890 1150 820 C 1010 770 1060 700 950 652 Z" fill="#bfe3f0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 1100 840 l 40 14 M 1240 980 l 30 22 M 1020 760 l 24 8" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
        <path d="M -100 760 C 300 740 600 790 900 770 L 900 800 C 600 820 300 780 -100 800 Z" fill="#c5d9ea" />
        {Array.from({length: 22}, (_, i) => {
          const x = random(`ig${i}`) * 2000, y = 680 + random(`igy${i}`) * 220;
          return <path key={i} d={`M ${x} ${y} l -8 -24 M ${x + 7} ${y} l 0 -30 M ${x + 14} ${y} l 8 -22`} stroke="#c9a14a" strokeWidth={5} strokeLinecap="round" />;
        })}
      </g>
      {/* стадо идёт вправо */}
      {[[900, 735, 0.24, 0], [1120, 722, 0.21, 9], [1020, 760, 0.15, 3], [1300, 715, 0.19, 5]].map(([x, y, s, ph], i) => (
        <g key={i} transform={`translate(${x + f * 1.1} ${y}) scale(${s})`}>
          <Mammoth id={`herd${i}`} f={f + ph * 5} sp={0} trunkK={0.25} grass={false} walk calf={i === 2} />
        </g>
      ))}
      {/* сугроб-холм с охотниками */}
      <g transform={`translate(${-40 * t} 0)`}>
        <path d="M -100 1200 L -100 880 C 100 840 380 850 640 900 C 760 924 820 980 860 1200 Z" fill="#f6fbff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M 420 880 C 560 890 700 930 780 1000 C 800 1060 820 1120 830 1200 L 700 1200 C 700 1080 620 960 420 880 Z" fill="#c5d9ea" />
        <g transform="translate(150 960) scale(0.6)"><Caveman id="h0" f={f} look={LOOKS[0]} point={0} mouth={0.05} /></g>
        <g transform="translate(310 975) scale(0.54)"><Caveman id="h2" f={f + 30} look={LOOKS[2]} point={0} mouth={0.05} /></g>
        <g transform="translate(480 1000) scale(0.66)"><Caveman id="h1" f={f + 11} look={LOOKS[1]} point={point} mouth={mouth} /></g>
      </g>
      {/* снег */}
      {Array.from({length: 70}, (_, i) => {
        const sp = 1.2 + random(`sv${i}`) * 1.6;
        const x = (random(`sx${i}`) * 2200 + f * sp * 0.6) % 2200 - 140;
        const y = (random(`sy${i}`) * 1200 + f * sp * 2.2) % 1200 - 60;
        return <circle key={i} cx={x} cy={y} r={2.5 + random(`sr${i}`) * 4} fill="#ffffff" stroke={INK} strokeWidth={1.5} opacity={0.9} />;
      })}
    </ToonFrame>
  );
};

/* ---------- сцена 3: мульт-карта ---------- */

// плоская карта: px = развёрнутая долгота * KX * S, py = -широта * S
export const S = 24;
export const mp = (lon: number, lat: number) => ({x: (lon < -100 ? lon + 360 : lon) * MAP.kx * S, y: -lat * S});

export const MountIcon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -34 10 L -8 -30 L 8 -8 L 20 -22 L 40 10 Z" fill="#b9874b" stroke={INK} strokeWidth={4} />
    <path d="M -8 -30 L 0 -18 L -6 -14 L -14 -20 Z" fill="#fff" />
  </g>
);

export const MAP_LEN = 172;
const MapScene: React.FC<{lang?: Lang}> = ({lang = 'en'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const g = mp(31.13, 29.98), w = mp(-179.5, 71.2);
  const k = cl(f, 10, 88, 0, 1, Easing.inOut(Easing.cubic));
  const z = 1.3 + (1.4 - 1.3) * k - 0.72 * Math.sin(Math.PI * k);
  const cx = g.x + (w.x - g.x) * k, cy = g.y + (w.y - g.y) * k - 120 * Math.sin(Math.PI * k);
  const mid = {x: (g.x + w.x) / 2 - 250, y: Math.min(g.y, w.y) - 380};
  const arc = `M ${g.x} ${g.y} Q ${mid.x} ${mid.y} ${w.x} ${w.y}`;
  const arcLen = 2600;
  const pop = (at: number) => spring({frame: f - at, fps, config: {damping: 9, stiffness: 170}});
  const x0 = mp(-30, 0).x, x1 = mp(-125, 0).x, y0 = -88 * S, y1 = 5 * S;
  const mounts = [[86, 28], [80, 33], [59, 62], [60, 55], [88, 50], [98, 52], [44, 42.5], [10, 46], [72, 38], [140, 64], [160, 66], [110, 58], [125, 67], [170, 66]].map(([lo, la]) => mp(lo, la));
  const wp = pop(90);
  return (
    <ToonFrame f={f} bg="#2c6f7a" vig="#0e2a30"
      over={<Shout f={f} fps={fps} at={119} x={960} y={150} lines={[TXT[lang].ocean]} size={86} color="#eaf6ff" rot={-2} />}>
      <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
        <rect x={x0 - 2000} y={y0 - 2000} width={x1 - x0 + 4000} height={y1 - y0 + 4000} fill="#3f9aa6" />
        <rect x={x0 - 2000} y={y0 - 2000} width={x1 - x0 + 4000} height={-82 * S - y0 + 2000} fill="#7fc0c8" opacity={0.5} />
        {Array.from({length: 120}, (_, i) => {
          const x = x0 + random(`wx${i}`) * (x1 - x0), y = y0 + random(`wy${i}`) * (y1 - y0);
          return <path key={i} d={`M ${x} ${y} q 14 -10 28 0 q 14 10 28 0`} fill="none" stroke="#7cc6c4" strokeWidth={4} strokeLinecap="round" />;
        })}
        <g stroke="#7fbfc2" strokeWidth={2.5} opacity={0.6}>
          {Array.from({length: 14}, (_, i) => { const x = mp(-20 + i * 20, 0).x; return <line key={`m${i}`} x1={x} y1={y0} x2={x} y2={y1} />; })}
          {Array.from({length: 6}, (_, i) => { const y = -(i * 15) * S; return <line key={`p${i}`} x1={x0} y1={y} x2={x1} y2={y} />; })}
        </g>
        {/* суша: тень, контур под заливкой (внутренние границы стран не видны), заливка */}
        <g transform={`scale(${S})`}>
          <path d={MAP.land} fill="#9c6b3a" transform="translate(0 0.28)" />
          <path d={MAP.land} fill="none" stroke={INK} strokeWidth={16} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          <path d={MAP.land} fill="#e8c07a" />
        </g>
        {mounts.map((m, i) => <MountIcon key={i} x={m.x} y={m.y} s={1.3} />)}
        {/* путь Египет → остров Врангеля */}
        <path d={arc} fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" strokeDasharray={`${arcLen}`} strokeDashoffset={arcLen * (1 - k)} />
        <path d={arc} fill="none" stroke="#ffe36b" strokeWidth={9} strokeLinecap="round" strokeDasharray={`${arcLen}`} strokeDashoffset={arcLen * (1 - k)} />
        {/* пирамида */}
        <g transform={`translate(${g.x} ${g.y}) scale(${1.3 * pop(4)})`}>
          <path d="M -34 6 L 0 -40 L 34 6 Z" fill="#f0c07a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 0 -40 L 34 6 L 10 6 Z" fill="#c4824a" />
          <text x={0} y={50} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#fff4dc" stroke={INK} strokeWidth={7} paintOrder="stroke">{TXT[lang].egypt}</text>
        </g>
        {/* остров Врангеля */}
        <g transform={`translate(${w.x} ${w.y})`}>
          {f > 90 && <circle cx={0} cy={0} r={40 + ((f - 90) % 24) * 3} fill="none" stroke="#ffe36b" strokeWidth={6} opacity={1 - ((f - 90) % 24) / 24} />}
          <g transform={`scale(${wp})`}>
            <g transform="translate(-10 0) scale(0.13)"><Mammoth id="mapM" f={f} sp={0} trunkK={0.3} grass={false} /></g>
            <text x={0} y={-84} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={46} fill="#fff4dc" stroke={INK} strokeWidth={7} paintOrder="stroke">{TXT[lang].wrangel}</text>
          </g>
        </g>
      </g>
    </ToonFrame>
  );
};


/* ---------- сцена 5: закат, последний мамонт ---------- */

export const SUNSET_LEN = 200;
const SunsetScene: React.FC<{lang?: Lang; shoutAt?: number; shoutText?: string | null; goneAt?: number; extra?: (f: number) => React.ReactNode; len?: number}> = ({lang = 'en', shoutAt = 10, shoutText, goneAt, extra, len = SUNSET_LEN}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const t = f / len;
  const gone = goneAt === undefined ? 1 : cl(f, goneAt, goneAt + 20, 1, 0);
  const sad = cl(f, 0, 50, 0.3, 1, Easing.inOut(Easing.quad));
  return (
    <ToonFrame f={f} bg="#3a2a5c" vig="#1a0d24" cam={{z: 1 + 0.07 * t, cx: 1150, cy: 560}}
      over={shoutText === null ? undefined : <Shout f={f} fps={fps} at={shoutAt} x={560} y={230} lines={[shoutText ?? TXT[lang].why]} size={170} color="#ffd9a0" rot={-4} />}>
      <defs>
        <linearGradient id="sSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35295a" />
          <stop offset="0.5" stopColor="#c95f7a" />
          <stop offset="1" stopColor="#ffb46b" />
        </linearGradient>
        <filter id="dusk"><feColorMatrix type="matrix" values="0.66 0 0 0 0  0 0.52 0 0 0  0 0 0.68 0 0  0 0 0 1 0" /></filter>
      </defs>
      <rect x={-100} y={-100} width={2200} height={1300} fill="url(#sSky)" />
      <circle cx={700} cy={640} r={170} fill="#ffd88a" opacity={0.35} />
      <circle cx={700} cy={640} r={110} fill="#ffcf7a" stroke={INK} strokeWidth={5} />
      {[[200, 230, 360], [1250, 170, 420], [1500, 330, 300]].map(([x, y, w], i) => (
        <path key={i} transform={`translate(${x + f * 0.2 * (i + 1)} ${y})`} d={`M 0 0 C 30 -26 ${w * 0.3} -34 ${w * 0.45} -14 C ${w * 0.6} -40 ${w * 0.9} -30 ${w} 0 Z`}
          fill="#e98a8f" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      ))}
      {/* море с дорожкой солнца */}
      <rect x={-100} y={640} width={2300} height={140} fill="#5a3f72" stroke={INK} strokeWidth={5} />
      {Array.from({length: 9}, (_, i) => (
        <path key={i} d={`M ${640 + Math.sin(f / 6 + i) * 10 - i * 4} ${656 + i * 13} l ${120 - i * 6 + i * 8} 0`} stroke="#ffc47a" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      ))}
      {[[260, 690, 1.1], [1100, 672, 0.8], [1500, 700, 1.3]].map(([x, y, s], i) => (
        <g key={i} filter="url(#dusk)"><Floe x={x + f * 0.2} y={y + Math.sin(f / 15 + i) * 3} s={s} /></g>
      ))}
      {/* берег */}
      <path d="M -100 1200 L -100 770 C 300 750 700 790 1100 768 C 1500 748 1800 780 2100 770 L 2100 1200 Z" fill="#4a3550" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M -100 1200 L -100 930 C 500 910 1000 950 1500 925 C 1800 912 2000 928 2100 926 L 2100 1200 Z" fill="#3a2842" />
      {Array.from({length: 26}, (_, i) => {
        const x = random(`sg${i}`) * 2100 - 80, y = 790 + random(`sgy${i}`) * 300;
        return <path key={i} d={`M ${x} ${y} l -6 -20 M ${x + 6} ${y} l ${Math.sin(f / 10 + i) * 3} -26 M ${x + 12} ${y} l 7 -18`} stroke="#2a1c30" strokeWidth={4} strokeLinecap="round" />;
      })}
      {/* Бурый, контровой свет */}
      <g transform={`translate(1250 ${900}) scale(1.05)`}>
        {gone > 0 && <g filter="url(#dusk)" opacity={gone}><Mammoth id="last" f={f} sp={0} trunkK={0} grass={false} sad={sad} /></g>}
      </g>
      {extra && extra(f)}
      <g>
      </g>
    </ToonFrame>
  );
};

/* ---------- сборка ---------- */
// Тайминг по озвучке public/voice/mammoth_en/p1..p5 (слова — p*.words.json, tools/asr_parts.py … en):
// p1 7,9 с («Ice» 4,6 с) · p2 5,0 с («alive» 4,38 с) · p3 4,75 с («island» 2,82, «Arctic» 3,78) · p4 7,3 с («last» 2,68, «500» 4,66) · p5 5,0 с.
// Каждая сцена: голос стартует через LEAD кадров, реакции стоят на нужных словах.

export const HEPU_SEG = 196, BURY_SEG = 240;
export const PROBE_TOON_LEN = ICE_LEN + HEPU_SEG + MAP_LEN + BURY_SEG + SUNSET_LEN;

const Sfx: React.FC<{at: number; name: string; vol: number}> = ({at, name, vol}) => (
  <Sequence from={at} durationInFrames={90} layout="none"><Audio src={staticFile(`sfx/toon/${name}.wav`)} volume={vol} /></Sequence>
);

export const MammothProbe: React.FC<{lang?: Lang}> = ({lang = 'en'}) => {
  useLocalFonts();
  const f = useCurrentFrame();
  const vdir = `voice/mammoth_${lang}`;
  let at = 0;
  const seq = (len: number, lead: number, part: number, el: React.ReactNode, name: string, sfx: [number, string, number][] = []) => {
    const s = (
      <Sequence key={name} name={name} from={at} durationInFrames={len}>
        {el}
        <Sequence from={lead} layout="none"><Audio src={staticFile(`${vdir}/p${part}.mp3`)} /></Sequence>
        {sfx.map(([t, n, v], i) => <Sfx key={i} at={t} name={n} vol={v} />)}
      </Sequence>
    );
    at += len;
    return s;
  };
  const fadeOut = interpolate(f, [PROBE_TOON_LEN - 24, PROBE_TOON_LEN], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seq(ICE_LEN, 15, 1, <IceScene lang={lang} />, '1 лёд', [[50, 'snowstep', 0.12], [153, 'pop', 0.16]])}
      {seq(HEPU_SEG, 6, 2, <HepuTest shockAt={137} lang={lang} len={HEPU_SEG} />, '2 Египет',
        [[14, 'thud', 0.22], [137, 'boing', 0.22], [141, 'plop', 0.14], [146, 'plop', 0.12], [169, 'pop', 0.18]])}
      {seq(MAP_LEN, 6, 3, <MapScene lang={lang} />, '3 карта', [[4, 'ping', 0.14], [12, 'scribble', 0.12], [90, 'ping', 0.16], [119, 'pop', 0.14]])}
      {seq(BURY_SEG, 6, 4, <BuryTest surpAt={86} textAt={146} lang={lang} />, '4 Врангель',
        [[8, 'rustle', 0.14], [16, 'thud', 0.2], [86, 'toot', 0.22], [146, 'pop', 0.16]])}
      {seq(SUNSET_LEN, 6, 5, <SunsetScene lang={lang} />, '5 закат')}
      <AbsoluteFill style={{background: '#000', opacity: fadeOut}} />
    </AbsoluteFill>
  );
};

export {IceScene, MapScene, SunsetScene};
