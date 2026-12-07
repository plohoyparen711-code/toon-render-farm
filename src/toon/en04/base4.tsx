// Ролик 4 — общая основа кадра в мягком стиле: рамка с неподвижным ракурсом, небо, земля, горы, люди, надписи.
import React from 'react';
import {random} from 'remotion';
import {INK, SW, cl} from '../HepuTest';
import {mix} from '../en01/shots1';
import {ToonFrame} from '../MammothProbe';
import {Roundie, RL, RLook, RAct} from '../en03/round';
import {ease01} from '../kit';
import {Safe} from '../camMove';
import {Write, Gold} from '../en03/stage';
export {Write, Gold}; // 27.11: шрифт надписей как в ролике 3
import {SoftDefs, blob, softRect, softLine, ink, Vol} from '../soft';
import {Grade, GradeName, SoftShadow, Bloom} from '../fx';
import {Cloud} from '../en03/props3';

// 26.11 (отзыв «слишком по-детски»): вместо рукописного Caveat — строгая антиква Playfair, без наклона и «пишущейся» анимации.
export const SERIF = "'Playfair Display', 'Old Standard TT', serif";
const HAND_FONT = "'Old Standard TT', 'Playfair Display', serif";
const calm = (c: string) => mix(c, '#7a7068', 0.25); // приглушаем кричащие цвета надписей
export const WriteSerif: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; color?: string; rot?: number; halo?: string; anchor?: 'start' | 'middle'; until?: number; sound?: boolean}> = ({f, at, x, y, text, size = 72, color = '#2a1408', halo, anchor = 'middle', until}) => {
  const k = ease01(f, at, at + 10);
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  const s = size * 0.82, w = text.length * s * 0.55 + 20, x0 = anchor === 'middle' ? x - w / 2 : x;
  const dark = halo ? mix(halo, '#000000', 0) : undefined;
  return (
    <Safe x0={x0 - 10} x1={x0 + w + 10} y0={y - s * 0.7} y1={y + s * 0.7}>
      {k > 0 && <g opacity={k * out} transform={`translate(0 ${(1 - k) * 12})`}>
        <text x={x} y={y + 4} textAnchor={anchor} dominantBaseline="middle" fontFamily={SERIF} fontWeight={700} fontSize={s} letterSpacing={s * 0.02} fill="#000" opacity={0.35} filter="blur(3px)">{text}</text>
        <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle" fontFamily={SERIF} fontWeight={700} fontSize={s} letterSpacing={s * 0.02} fill={calm(color)} stroke={dark ?? 'none'} strokeWidth={dark ? s / 11 : 0} paintOrder="stroke" strokeLinejoin="round">{text}</text>
      </g>}
    </Safe>
  );
};
export const GoldSerif: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; rot?: number; until?: number; sound?: boolean}> = ({f, at, x, y, text, size = 90, until}) => {
  const k = ease01(f, at, at + 12);
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  const s = size * 0.85, w = text.length * s * 0.6 + 20;
  return (
    <Safe x0={x - w / 2} x1={x + w / 2} y0={y - s * 0.75} y1={y + s * 0.6}>
      {k > 0 && <g opacity={k * out} transform={`translate(0 ${(1 - k) * 14})`}>
        <text x={x} y={y + 6} textAnchor="middle" dominantBaseline="middle" fontFamily={SERIF} fontWeight={900} fontSize={s} letterSpacing={s * 0.03} fill="#000" opacity={0.45} filter="blur(5px)">{text}</text>
        <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontFamily={SERIF} fontWeight={900} fontSize={s} letterSpacing={s * 0.03} fill="#f1dcae" stroke="#1e140e" strokeWidth={s / 16} paintOrder="stroke" strokeLinejoin="round">{text}</text>
      </g>}
    </Safe>
  );
};
export type Cam = {z: number; cx: number; cy: number};
export const WIDE: Cam = {z: 1, cx: 960, cy: 540};

// кадр: фон по ракурсу cam (неподвижный), надписи поверх (over) — не масштабируются
export const F4: React.FC<{f: number; cam?: Cam; bg?: string; grade?: GradeName; over?: React.ReactNode; children: React.ReactNode}> = ({f, cam = WIDE, bg = '#000', grade = 'warm', over, children}) => (
  <ToonFrame f={f} bg={bg} vig="#1a0e14" cam={cam} over={<g>{over}</g>}>
    <SoftDefs />
    {/* 26.11 «взрослее»: кино-грейд — меньше насыщенности, больше контраста, без конфетных пастелей */}
    <defs><filter id="f4mature" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values="0.92" />
    </filter></defs>
    <g filter="url(#f4mature)">{children}</g>
    <g transform={`translate(${cam.cx} ${cam.cy}) scale(${1 / cam.z}) translate(${-cam.cx} ${-cam.cy})`}><Grade id={`gr${grade}`} g={grade} f={f} vig={0.32} grain={false} /></g>
  </ToonFrame>
);

/* ---------- небо и земля ---------- */
export type Sky4 = 'dawn' | 'day' | 'gold' | 'sunset' | 'dusk' | 'night' | 'storm' | 'winter';
const SKY: Record<Sky4, [string, string, string]> = {
  // 26.11 «взрослее»: небо глубже и спокойнее, без розово-конфетных тонов
  // 27.11: снова палитра как в ролике 2 (ясные мягкие небеса)
  dawn: ['#8f7fc0', '#f2a7a0', '#fde2c0'], day: ['#7fa8d6', '#bcd8ec', '#eef6fb'], gold: ['#86b6d8', '#f2d6a0', '#fbecd0'],
  sunset: ['#4a3f6e', '#c87a8a', '#f0b58a'], dusk: ['#2e2f5e', '#6f5f8e', '#d89a8a'], night: ['#121638', '#26285a', '#4a4272'],
  storm: ['#3a4454', '#5a6a7a', '#8a98a6'], winter: ['#6f9fc8', '#b4d4e8', '#e4f2f8'],
};
export const SkyS: React.FC<{f: number; t: Sky4; id: string; sun?: [number, number]; moon?: [number, number]; clouds?: number; stars?: boolean}> = ({f, t, id, sun, moon, clouds = 3, stars}) => {
  const [a, b, c] = SKY[t];
  const nightish = t === 'night' || t === 'dusk';
  return (
    <g>
      <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.65" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill={`url(#${id}sk)`} />
      {(stars ?? nightish) && Array.from({length: 70}, (_, i) => <circle key={i} cx={random(`${id}sx${i}`) * 1920} cy={random(`${id}sy${i}`) * 520} r={1.2 + random(`${id}sr${i}`) * 2} fill="#fff6d6" opacity={0.35 + 0.35 * Math.sin(f / 9 + i)} />)}
      {sun && <><circle cx={sun[0]} cy={sun[1]} r={64} fill="#fff4d0" /><Bloom id={`${id}sun`} x={sun[0]} y={sun[1]} r={520} c={t === 'sunset' || t === 'dawn' ? '#ffc890' : '#fff4c8'} k={0.55} /></>}
      {moon && <><circle cx={moon[0]} cy={moon[1]} r={52} fill="#f6eed6" /><circle cx={moon[0] - 16} cy={moon[1] - 12} r={10} fill="#e6dcc0" /><Bloom id={`${id}mn`} x={moon[0]} y={moon[1]} r={280} c="#e8e0ff" k={0.4} /></>}
      {Array.from({length: clouds}, (_, i) => <g key={`c${i}`} transform={`translate(${150 + i * (1700 / Math.max(1, clouds)) + random(`${id}cx${i}`) * 200} ${90 + random(`${id}cy${i}`) * 170}) scale(${0.5 + random(`${id}cs${i}`) * 0.5})`}><Cloud w={360} c={nightish ? '#4a4878' : t === 'sunset' || t === 'dawn' ? '#f6c8b0' : t === 'storm' ? '#5a6878' : '#ffffff'} o={nightish ? 0.55 : 0.9} /></g>)}
    </g>
  );
};
// дальние холмы/горы — мягкий силуэт
export const Hills: React.FC<{id: string; y: number; c: string; amp?: number; n?: number; peaks?: boolean}> = ({id, y, c, amp = 70, n = 9, peaks}) => {
  const pts: [number, number][] = [[-200, y + 200]];
  for (let i = 0; i <= n; i++) pts.push([-200 + (i / n) * 2400, y - (peaks ? (i % 2 ? amp * 2.2 : amp * 0.3) : amp * (0.3 + random(`${id}h${i}`)))]);
  pts.push([2200, y + 200]);
  return <path d={blob(pts, `${id}hl`, 6)} fill={c} stroke={INK} strokeWidth={SW + 2} strokeLinejoin="round" />;
};
export const GroundS: React.FC<{id: string; y: number; c: string; tufts?: string}> = ({id, y, c, tufts}) => (
  <g>
    <path d={blob([[-200, y], [400, y - 10], [960, y + 6], [1500, y - 8], [2200, y], [2200, 1300], [-200, 1300]], `${id}gr`, 5)} fill={c} stroke={INK} strokeWidth={SW + 2} strokeLinejoin="round" />
    <rect x={-200} y={y} width={2400} height={1300 - y} fill={mix(c, '#2a1a2a', 0.1)} opacity={0.5} />
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M ${random(`${id}gx${i}`) * 2000 - 40} ${y + 30 + random(`${id}gy${i}`) * (1080 - y)} q 26 -8 52 0`} stroke={mix(c, '#2a1a2a', 0.18)} strokeWidth={4} fill="none" strokeLinecap="round" />)}
    {tufts && Array.from({length: 10}, (_, i) => { const x = random(`${id}tx${i}`) * 1920, yy = y + 20 + random(`${id}ty${i}`) * (1080 - y - 40); return <g key={`t${i}`}>{[-12, 0, 12].map((d) => <path key={d} d={`M ${x + d} ${yy} q ${d * 0.6} -26 ${d * 1.2} -40`} stroke={tufts} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>; })}
  </g>
);

/* ---------- люди ---------- */
export const LK4: Record<string, RLook> = {
  student: {skin: '#f0d0b0', hair: '#5a3a20', cloth: '#2e2a3e', trim: '#8a2a2a', hairStyle: 'short', dress: 'robe', build: 'tall'},
  student2: {skin: '#e8c0a0', hair: '#a8683a', cloth: '#3e2e2e', trim: '#2a4a8a', hairStyle: 'curly', dress: 'robe', build: 'stout'},
  student3: {skin: '#f2d4b8', hair: '#d8b070', cloth: '#2a3a2e', trim: '#d8a030', hairStyle: 'short', dress: 'robe', build: 'slim'},
  master: {skin: '#f0d0b0', hair: '#e8e4dc', cloth: '#4a3a5a', trim: '#d8a030', hairStyle: 'short', dress: 'robe', beard: 'full', build: 'stout', nose: 'big', hat: 'mortar', hatC: '#3a2a3a'},
  monk: {skin: '#ecc8a6', hair: '#6a4a2a', cloth: '#6a5040', trim: '#c8a060', hairStyle: 'bald', dress: 'robe', hat: 'hood', hatC: '#5a4434', build: 'stout'},
  townsman: {skin: '#e8bc96', hair: '#4a2e1a', cloth: '#7a5a3a', trim: '#c84a2a', hairStyle: 'short', dress: 'robe', beard: 'stubble', build: 'stout'},
  townswoman: {skin: '#f0cca8', hair: '#8a4a2a', cloth: '#5a6a8a', trim: '#e8d8b0', hairStyle: 'bob', dress: 'gown', lashes: true},
  king: {skin: '#f0d0b0', hair: '#8a5a2a', cloth: '#8a2a3a', trim: '#e8c040', hairStyle: 'short', dress: 'robe', beard: 'full', crown: 'diadem', build: 'stout'},
  guard: {skin: '#e8c0a0', hair: '#3a2a1a', cloth: '#5a6a7a', trim: '#c8c8d0', hairStyle: 'short', dress: 'robe', beard: 'mustache', hat: 'hood', hatC: '#8a8a96'},
  aztec: {skin: '#b87a4a', hair: '#141010', cloth: '#f2ead8', trim: '#2a8a8a', hairStyle: 'bob', dress: 'kilt', hat: 'feather', hatC: '#2a8a8a'},
  aztec2: {skin: '#a86a3e', hair: '#141010', cloth: '#f0e6d0', trim: '#c8402a', hairStyle: 'bob', dress: 'kilt', build: 'stout'},
  aztecW: {skin: '#c08452', hair: '#141010', cloth: '#f4ecdc', trim: '#c8402a', hairStyle: 'bob', dress: 'gown', lashes: true},
  aztecW2: {skin: '#b47648', hair: '#141010', cloth: '#e8d8f0', trim: '#2a8a5a', hairStyle: 'bob', dress: 'gown', lashes: true, build: 'stout'},
  tlatoani: {skin: '#b87a4a', hair: '#141010', cloth: '#2a8a8a', trim: '#e8c040', hairStyle: 'bob', dress: 'robe', hat: 'feather', hatC: '#e8c040', build: 'tall'},
  spaniard: {skin: '#f0d0b0', hair: '#3a2a1a', cloth: '#8a8a96', trim: '#c8402a', hairStyle: 'short', dress: 'suit', tie: false, beard: 'full', hat: 'bowler', hatC: '#9a9aa6'},
  colonist: {skin: '#f0d4b4', hair: '#5a3a20', cloth: '#2a2a2e', trim: '#f4f0e6', hairStyle: 'short', dress: 'suit', tie: false, hat: 'tophat', hatC: '#2a2a2e'},
  newton: {skin: '#f2d6bc', hair: '#e8e0d0', cloth: '#5a3a3a', trim: '#f4f0e6', hairStyle: 'curly', dress: 'suit', tie: false, nose: 'hook'},
  chemist: {skin: '#f0d0b0', hair: '#7a5a3a', cloth: '#3a4a3a', trim: '#f4f0e6', hairStyle: 'short', dress: 'suit', beard: 'mustache', tie: false},
  apothecary: {skin: '#f0d4b4', hair: '#5a4a3a', cloth: '#6a5a4a', trim: '#f4f0e6', hairStyle: 'short', dress: 'suit', tie: false, build: 'stout', nose: 'big'},
  clockmaker: {skin: '#f0d4b4', hair: '#c88a4a', cloth: '#3a3a4a', trim: '#8a2a1a', hairStyle: 'curly', dress: 'suit', beard: 'full', build: 'slim'},
  bell: {skin: '#f0d4b4', hair: '#3a2a1a', cloth: '#2a2a32', trim: '#8a2a1a', hairStyle: 'short', dress: 'suit', beard: 'full'},
  darwin: {skin: '#f2d6bc', hair: '#6a4a2a', cloth: '#3a3a4a', trim: '#f4f0e6', hairStyle: 'short', dress: 'suit', tie: false},
  lincoln: {skin: '#e8c8a8', hair: '#1e1a1a', cloth: '#1e1c24', trim: '#f4f0e6', hairStyle: 'short', dress: 'suit', beard: 'full', hat: 'tophat', hatC: '#1e1c24', build: 'tall'},
  samurai: {skin: '#e8c8a0', hair: '#141010', cloth: '#3a4a6a', trim: '#c8a040', hairStyle: 'short', dress: 'robe', brows: 'heavy', hat: 'topknot'},
  samurai2: {skin: '#e0c098', hair: '#141010', cloth: '#6a2a2a', trim: '#e8d8a0', hairStyle: 'short', dress: 'robe', brows: 'heavy', hat: 'topknot', build: 'stout'},
  cowboy: {skin: '#e8b890', hair: '#6a4a2a', cloth: '#8a5a3a', trim: '#c8402a', hairStyle: 'short', dress: 'suit', tie: false, beard: 'stubble', hat: 'cowboy', build: 'slim'},
  cowboy2: {skin: '#e0b088', hair: '#3a2a1a', cloth: '#4a5a6a', trim: '#d8a030', hairStyle: 'short', dress: 'suit', tie: false, beard: 'mustache', hat: 'cowboy', hatC: '#3a2a1a'},
  craftsman: {skin: '#e8c8a0', hair: '#141010', cloth: '#5a6a4a', trim: '#e8d8a0', hairStyle: 'short', dress: 'robe', build: 'elder', beard: 'stubble'},
  fan: {skin: '#f0d0b0', hair: '#6a3a1a', cloth: '#d8702a', trim: '#2a4a8a', hairStyle: 'curly', dress: 'suit', tie: false},
  fan2: {skin: '#d8a880', hair: '#2a1a1a', cloth: '#3a8a8a', trim: '#e8d040', hairStyle: 'bob', dress: 'gown', lashes: true},
  modern: {skin: '#f2d6b6', hair: '#2a2420', cloth: '#2e3038', trim: '#8a2a1a', hairStyle: 'short', dress: 'suit', nose: 'big'},
  archaeo: {skin: '#e8c0a0', hair: '#8a5a2a', cloth: '#b8a070', trim: '#6a4a2a', hairStyle: 'short', dress: 'suit', tie: false, hat: 'cowboy', hatC: '#c8b080'},
  hepu: {...RL.hepu},
};
// человек: (x, y) — точка между ступнями; s — масштаб (рост ≈ 900·s)
// lit — цветной свет от источника сбоку (лампа, костёр, закат): тёплая кромка на ближней к свету стороне
export type Lit = {side: 'l' | 'r'; c?: string; k?: number};
export const Pp: React.FC<{f: number; id: string; x: number; y: number; s: number; look: RLook; act?: RAct; acts?: [number, RAct][]; facing?: 1 | -1; hold?: React.ReactNode; holdName?: string; back?: boolean; lit?: Lit}> = ({f, id, x, y, s, look, act = 'idle', acts, facing = 1, hold, holdName, back, lit}) => {
  const fig = <Roundie f={f} id={id} look={look} act={act} acts={acts} facing={facing} hold={hold} back={back} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} data-qa-held={hold ? holdName ?? 'item' : undefined}>
      {fig}
      {lit && <g>
        <defs>
          <filter id={`${id}lt`} x="-30%" y="-10%" width="160%" height="120%"><feFlood floodColor={lit.c ?? '#ffb060'} result="c" /><feComposite in="c" in2="SourceAlpha" operator="in" /></filter>
          <linearGradient id={`${id}lg`} x1={lit.side === 'l' ? 0 : 1} y1="0" x2={lit.side === 'l' ? 1 : 0} y2="0"><stop offset="0" stopColor="#fff" /><stop offset="0.45" stopColor="#fff" stopOpacity={0.35} /><stop offset="0.6" stopColor="#000" /></linearGradient>
          <mask id={`${id}lm`} maskUnits="userSpaceOnUse" x={-260} y={-1000} width={520} height={1100}><rect x={-260} y={-1000} width={520} height={1100} fill={`url(#${id}lg)`} /></mask>
        </defs>
        <g mask={`url(#${id}lm)`} style={{mixBlendMode: 'screen'}} opacity={lit.k ?? 0.45}><g filter={`url(#${id}lt)`}>{fig}</g></g>
      </g>}
    </g>
  );
};
// Хепу в одежде эпохи
export const Hepu4: React.FC<{f: number; x: number; y: number; s: number; act?: RAct; acts?: [number, RAct][]; facing?: 1 | -1; outfit?: Partial<RLook>; hold?: React.ReactNode; id?: string; lit?: Lit; back?: boolean}> = ({f, x, y, s, act, acts, facing, outfit = {}, hold, id = 'hepu', lit, back}) => (
  <Pp f={f} id={id} x={x} y={y} s={s} look={{...RL.hepu, sash: false, ...outfit}} act={act} acts={acts} facing={facing} hold={hold} holdName="item" lit={lit} back={back} />
);

/* ---------- бумажная «доска» для схем и шкал ---------- */
// 26.11 (проход «красоты»): пергамент с рамкой-орнаментом, завитками в углах, пятнами туши, пером и чернильницей
const Flourish: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} fill="none" stroke="#8a6a3a" strokeWidth={5} strokeLinecap="round">
    <path d="M 0 0 C 60 0 90 30 90 70 C 90 100 60 110 46 92 C 34 76 50 58 64 68" />
    <path d="M 0 0 C 0 60 30 90 70 90 C 100 90 110 60 92 46 C 76 34 58 50 68 64" />
    <circle cx={0} cy={0} r={9} fill="#8a6a3a" />
  </g>
);
export const Parchment: React.FC<{id: string; c?: string; quill?: boolean; plain?: boolean}> = ({id, c = '#efe0bc', quill = true, plain}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill={mix(c, '#3a2410', 0.55)} />
    <path d={blob([[40, 30], [960, 20], [1880, 34], [1892, 540], [1884, 1050], [960, 1060], [36, 1048], [28, 540]], `${id}sh`, 8)} fill={c} />
    <defs><radialGradient id={`${id}pv`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#6a4a24" stopOpacity={0.38} /></radialGradient></defs>
    {Array.from({length: 30}, (_, i) => <ellipse key={i} cx={random(`${id}px${i}`) * 1920} cy={random(`${id}py${i}`) * 1080} rx={40 + random(`${id}pr${i}`) * 120} ry={20 + random(`${id}pq${i}`) * 60} fill={mix(c, '#8a6a3a', 0.15)} opacity={0.25} />)}
    {!plain && <g>
      <path d={blob([[90, 80], [960, 74], [1830, 82], [1838, 540], [1832, 1000], [960, 1006], [86, 998], [80, 540]], `${id}b1`, 3)} fill="none" stroke="#8a6a3a" strokeWidth={6} />
      <path d={blob([[110, 100], [960, 95], [1810, 102], [1818, 540], [1812, 980], [960, 985], [106, 978], [100, 540]], `${id}b2`, 3)} fill="none" stroke="#8a6a3a" strokeWidth={2} />
      <Flourish x={110} y={100} r={0} /><Flourish x={1810} y={100} r={90} /><Flourish x={1810} y={980} r={180} /><Flourish x={110} y={980} r={270} />
      {Array.from({length: 4}, (_, i) => <circle key={`ink${i}`} cx={200 + random(`${id}ix${i}`) * 1500} cy={150 + random(`${id}iy${i}`) * 800} r={4 + random(`${id}ir${i}`) * 9} fill="#3a2410" opacity={0.35} />)}
      {quill && <g transform="translate(1660 930)"><path d={softRect(-40, -50, 80, 60, `${id}iw`, 2, 14)} fill="#2a2430" /><ellipse cx={0} cy={-50} rx={30} ry={8} fill="#141018" /><path d="M -6 -50 C 30 -150 90 -230 170 -300 C 120 -220 60 -150 -6 -50 Z" fill="#f4f0e8" stroke="#8a7a6a" strokeWidth={3} /><path d="M -6 -50 L 160 -292" stroke="#8a7a6a" strokeWidth={2} /></g>}
    </g>}
    <rect x={-200} y={-200} width={2400} height={1500} fill={`url(#${id}pv)`} />
  </g>
);
export const Hand: React.FC<{x: number; y: number; text: string; size?: number; color?: string; rot?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, text, size = 46, color = '#3a2410', rot = 0, anchor = 'middle'}) => (
  <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill={color} transform={`rotate(${rot} ${x} ${y})`}>{text}</text>
);

/* ---------- реквизит в мягком стиле ---------- */
export const Book: React.FC<{c?: string; open?: boolean; s?: number}> = ({c = '#8a2a2a', open, s = 1}) => open
  ? <g transform={`scale(${s})`}><path d={blob([[-90, 0], [-86, -60], [0, -50], [86, -60], [90, 0], [0, 8]], 'bko', 2)} fill="#f4ead2" stroke={ink('#f4ead2')} strokeWidth={6.8} /><path d="M 0 -50 L 0 6" stroke={ink('#f4ead2')} strokeWidth={5.1} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M -74 ${-44 + i * 11} L -14 ${-40 + i * 11} M 14 ${-40 + i * 11} L 74 ${-44 + i * 11}`} stroke="#8a7a5a" strokeWidth={3} />)}</g>
  : <g transform={`scale(${s})`}><path d={softRect(-40, -56, 80, 56, `bk${c}`, 2, 6)} fill={c} stroke={ink(c)} strokeWidth={6.8} /><path d="M -30 -50 L -30 -6" stroke={mix(c, '#ffffff', 0.4)} strokeWidth={4} /></g>;
export const Candle: React.FC<{f: number; id: string; x: number; y: number; s?: number}> = ({f, id, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={softRect(-12, -70, 24, 70, `${id}cd`, 1, 6)} fill="#f8eed4" stroke={ink('#f8eed4')} strokeWidth={6.8} />
    <path d={`M 0 -70 C 12 -88 ${8 + Math.sin(f / 3) * 3} -104 0 -112 C -8 -98 -10 -84 0 -70 Z`} fill="#ffb347" /><path d="M 0 -76 C 5 -84 4 -92 0 -96 C -4 -90 -4 -82 0 -76 Z" fill="#fff1a0" />
    <Bloom id={`${id}cb`} x={0} y={-90} r={200} k={0.55} f={f} flick={0.05} />
  </g>
);
export const Lantern: React.FC<{f: number; id: string; x: number; y: number; s?: number; c?: string}> = ({f, id, x, y, s = 1, c = '#ffd27a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={softRect(-24, -64, 48, 64, `${id}ln`, 2, 10)} fill={c} stroke="#2a1a24" strokeWidth={8.5} />
    <path d="M -30 -64 L 0 -84 L 30 -64 Z" fill="#2a1a24" />
    <Bloom id={`${id}lb`} x={0} y={-32} r={240} c={c} k={0.6} f={f} flick={0.04} />
  </g>
);
export const ShadowAt: React.FC<{id: string; x: number; y: number; w?: number}> = ({id, x, y, w = 90}) => <SoftShadow id={id} x={x} y={y} w={w} k={0.3} />;
export {INK, mix, blob, softRect, softLine, ink, Vol, Bloom};
