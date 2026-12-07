// Ролик 3 — общие помощники кадра: рамка со светом, натура, люди/Хепу, интерьер гробницы, сплит-экран,
// папирус для графики, иероглифы, реквизит (короны, маска, хлеб, пиво, айфон, города для сравнений).
import React from 'react';
import {random} from 'remotion';
import {INK, SW, HAND_FONT, cl} from '../HepuTest';
import {ToonFrame} from '../MammothProbe';
import {Person, Look, Act, HEPU_EGYPT} from '../en02/people';
import {LightCtx, SceneLight, Pool, Glow} from '../en02/light';
import {Cue, ease01, pop} from '../kit';
import {Safe} from '../camMove';
import {PAL, TimeOfDay, SkyT, FarNile, Ground} from './egypt';
import {mix} from '../en01/shots1';
import {Roundie, fromLook, fromAct, RAct} from './round';
import {G, Cloud, Birds, Rock, Reeds, Pottery, Basket, Brazier, LotusColumn, ReliefFigure} from './props3';

/* ---------- рамка кадра со светом ---------- */
export const lightOf = (t: TimeOfDay, pools: Pool[] = []): SceneLight => {
  const P = PAL[t];
  const sun = P.sun && t !== 'noon' ? [{x: P.sun[0], y: P.sun[1], r: 1300, c: P.pool, k: 0.35}] : [];
  return {dark: P.dark, tint: P.tint, pools: [...sun, ...pools]};
};
export const TORCH = '#ffa040';
export const torchLight = (pools: Pool[], dark = 0.55): SceneLight => ({dark, tint: '#05030a', pools: pools.map((p) => ({c: TORCH, k: 0.7, flick: 0.06, ...p}))});

export const EgFrame: React.FC<{f: number; light?: SceneLight | null; bg?: string; vig?: string; children: React.ReactNode}> = ({f, light = null, bg = '#c9a870', vig = '#3a2410', children}) => (
  <LightCtx.Provider value={light}>
    <ToonFrame f={f} bg={bg} vig={vig} cam={{z: 1, cx: 960, cy: 540}}>{children}</ToonFrame>
  </LightCtx.Provider>
);

// натура: небо + дальний Нил + песок
// 28.11: натура насыщеннее — облака, птицы, барханы, камни и кустики на песке, мелкий реквизит по краям кадра (по зерну id)
export const Outdoor: React.FC<{f: number; t: TimeOfDay; id: string; horizon?: number; pyr?: boolean; river?: boolean; stars?: boolean; moon?: [number, number]; bare?: boolean}> = ({f, t, id, horizon = 600, pyr = true, river = true, stars, moon, bare}) => {
  const night = t === 'night' || t === 'dusk';
  const r = (k: string) => random(`${id}${k}`);
  const P = PAL[t];
  return (
    <g>
      <SkyT f={f} t={t} id={id} stars={stars} moon={moon} />
      <FarNile f={f} t={t} y={horizon} pyramids={pyr} river={river} />
      <Ground t={t} y={horizon + 68} id={id} />
      {!bare && <g>
        {/* реквизит по краю кадра */}
        {r('fl') > 0.4 && <G x={60 + r('flx') * 120} y={1090} s={0.8}>{r('flk') > 0.5 ? <Pottery n={2} seed={`${id}fp`} /> : <Rock w={180} c={mix(P.sand, '#8a6a48', 0.3)} />}</G>}
        {r('fr') > 0.4 && <G x={1780 + r('frx') * 120} y={1100} s={0.9}>{r('frk') > 0.5 ? <Reeds f={f} n={8} c={night ? '#3a4a3a' : '#6e8a44'} /> : <Basket fill={r('frb') > 0.5 ? 'bread' : 'fruit'} />}</G>}
      </g>}
    </g>
  );
};

/* ---------- люди ---------- */
// человек: (x, y) — точка между ступнями
export const P: React.FC<{f: number; id: string; x: number; y: number; s: number; look: Look; act?: Act; t?: number; acts?: [number, Act, number?][]; facing?: 1 | -1; hold?: React.ReactNode; holdName?: string; mood?: 'happy' | 'neutral' | 'sad'; eyes?: number; crown?: Look['crown']}> = ({f, id, x, y, s, look, act, t, acts, facing, hold, holdName, mood, eyes, crown}) => (
  // 27.11: люди ролика 3 — новые «бобы» (round.tsx); прежние описания Look/Act переводятся автоматически
  <g transform={`translate(${x} ${y}) scale(${s * (look.age === 'kid' ? 0.72 : 1)})`} data-qa-held={hold ? holdName ?? 'item' : undefined}><Roundie id={id} f={f} look={fromLook(look, crown)} act={fromAct(act ?? 'idle')} acts={acts?.map(([k, a]) => [k, fromAct(a)] as [number, RAct])} facing={facing} hold={hold} /></g>
);
// Хепу (новое тело, оригинальная голова); shock — кадр, с которого челюсть отвисает
export const Hp: React.FC<{f: number; x: number; y: number; s: number; act?: Act; acts?: [number, Act, number?][]; shock?: number; facing?: 1 | -1; id?: string; hold?: React.ReactNode; holdName?: string; mood?: 'happy' | 'neutral' | 'sad'}> = ({f, x, y, s, act = 'idle', acts, shock, facing, id = 'hepu', hold, holdName, mood}) => {
  const a: [number, Act, number?][] | undefined = acts ?? (shock !== undefined ? [[-999, act], [shock, 'shock']] : undefined);
  return <P f={f} id={id} x={x} y={y} s={s} look={HEPU_EGYPT} act={act} acts={a} facing={facing} hold={hold} holdName={holdName} mood={mood} />;
};

/* ---------- иероглифы (условные, нарисованные нами) ---------- */
const GLYPHS = [
  'M -14 10 L -14 -6 C -14 -16 6 -16 6 -6 L 14 -14 M -14 10 L 10 10',                 // птица-упрощение
  'M -16 0 C -8 -10 8 -10 16 0 C 8 10 -8 10 -16 0 Z M 0 0 m -3 0 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0', // глаз
  'M -16 4 l 6 -8 l 6 8 l 6 -8 l 6 8 l 6 -8',                                          // вода
  'M 0 -16 C -10 -16 -10 -4 0 -2 C 10 -4 10 -16 0 -16 Z M 0 -2 L 0 16 M -10 4 L 10 4',  // анх
  'M -2 16 L -2 -16 C 6 -12 6 -4 -2 -2',                                              // тростник
  'M -14 14 L 0 -14 L 14 14 Z',                                                       // пирамидка
  'M -12 -12 L 12 -12 L 12 12 L -12 12 Z M -12 0 L 12 0',                              // дом
  'M -16 0 L 16 0 M 10 -6 L 16 0 L 10 6',                                             // стрела/рука
];
export const Hiero: React.FC<{x: number; y: number; n: number; seed: string; s?: number; c?: string; vertical?: boolean; k?: number; w?: number}> = ({x, y, n, seed, s = 1, c = '#5a3a1a', vertical, k = 1, w = 4}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">
    {Array.from({length: Math.floor(n * k)}, (_, i) => <path key={i} transform={vertical ? `translate(0 ${i * 40})` : `translate(${i * 40} 0)`} d={GLYPHS[Math.floor(random(`${seed}${i}`) * GLYPHS.length)]} />)}
  </g>
);

/* ---------- интерьер: каменный зал / гробница ---------- */
// 28.11: зал насыщеннее — кладка, фриз, рельефы-процессии, колонны с лотосом, жаровни, кувшины, плиточный пол
export const Hall: React.FC<{f: number; id: string; wall?: string; floor?: string; paint?: boolean; cols?: boolean; floorY?: number; bare?: boolean}> = ({f, id, wall = '#c8a070', floor = '#8a6440', paint = true, cols = true, floorY = 860, bare}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={floorY + 200} fill={wall} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M -200 ${-20 + i * 110} L 2200 ${-20 + i * 110}`} stroke={mix(wall, '#000000', 0.12)} strokeWidth={4} />)}
    {Array.from({length: 9}, (_, r) => Array.from({length: 9}, (_, c) => <path key={`v${r}${c}`} d={`M ${-120 + c * 260 + (r % 2) * 130} ${-20 + r * 110} l 0 110`} stroke={mix(wall, '#000000', 0.1)} strokeWidth={3} />))}
    {paint && <>
      <path d="M -200 60 L 2200 60 L 2200 110 L -200 110 Z" fill="#2a5a7a" />
      {Array.from({length: 34}, (_, i) => <g key={`lf${i}`} transform={`translate(${-180 + i * 70} 106)`}><path d="M 0 0 C -14 -24 -8 -44 0 -50 C 8 -44 14 -24 0 0 Z" fill="#e8d8a8" stroke={INK} strokeWidth={2} /><circle cx={0} cy={-6} r={5} fill="#d8472b" /></g>)}
      <Hiero x={120} y={170} n={44} seed={`${id}h0`} s={1.1} c="#3a5a8a" />
      {!bare && Array.from({length: 9}, (_, i) => <G key={`rf${i}`} x={330 + i * 150} y={floorY - 110} s={0.95}><ReliefFigure pose={(i % 3) as 0 | 1 | 2} skin={['#b8643a', '#c8844a', '#a85a34'][i % 3]} c={['#f4ead2', '#e8c060', '#9ac0d8'][i % 3]} /></G>)}
      {bare && [1, 2].map((r) => <Hiero key={r} x={120} y={170 + r * 150} n={44} seed={`${id}h${r}`} s={1.1} c={['#3a5a8a', '#8a3a2a', '#2a6a4a'][r]} />)}
      <path d={`M -200 ${floorY - 90} L 2200 ${floorY - 90}`} stroke="#3a5a8a" strokeWidth={14} />
    </>}
    {cols && [180, 1740].map((x) => <G key={x} x={x} y={floorY + 4} s={1.4}><LotusColumn h={(floorY + 40) / 1.4} /></G>)}
    <path d={`M -200 ${floorY} L 2200 ${floorY} L 2200 1300 L -200 1300 Z`} fill={floor} stroke={INK} strokeWidth={SW} />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-100 + i * 200} ${floorY} L ${-300 + i * 260} 1300`} stroke={mix(floor, '#000000', 0.15)} strokeWidth={4} />)}
    {[floorY + 60, floorY + 150, floorY + 270].map((y) => <path key={y} d={`M -200 ${y} L 2200 ${y}`} stroke={mix(floor, '#000000', 0.15)} strokeWidth={4} />)}
    {!bare && cols && <>
      <G x={330} y={floorY + 40} s={0.75}><Brazier f={f} /></G>
      <G x={1590} y={floorY + 40} s={0.75}><Brazier f={f + 7} /></G>
      <G x={90} y={floorY + 190} s={0.9}><Pottery n={2} seed={`${id}hp`} /></G>
    </>}
  </g>
);

/* ---------- сплит-экран: две картинки бок о бок ---------- */
export const Split: React.FC<{id: string; left: React.ReactNode; right: React.ReactNode; k?: number; vertical?: boolean}> = ({id, left, right, k = 1, vertical}) => {
  const mid = vertical ? 540 : 960;
  return (
    <g>
      <defs>
        <clipPath id={`${id}L`}>{vertical ? <rect x={-200} y={-200} width={2400} height={mid + 200} /> : <rect x={-200} y={-200} width={mid + 200} height={1500} />}</clipPath>
        <clipPath id={`${id}R`}>{vertical ? <rect x={-200} y={mid} width={2400} height={1000} /> : <rect x={mid} y={-200} width={1400} height={1500} />}</clipPath>
      </defs>
      <g clipPath={`url(#${id}L)`}>{left}</g>
      {/* правая половина видна всегда (пустая половина кадра смотрелась как ошибка); k оставлен для совместимости */}
      {k >= 0 && <g clipPath={`url(#${id}R)`}>{right}</g>}
      {k >= 0 && (vertical ? <path d={`M -200 ${mid} L 2200 ${mid}`} stroke={INK} strokeWidth={12} /> : <path d={`M ${mid} -200 L ${mid} 1300`} stroke={INK} strokeWidth={12} />)}
    </g>
  );
};

/* ---------- папирус для графики ---------- */
export const PapyrusBg: React.FC<{id: string; dark?: boolean}> = ({id, dark}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill={dark ? '#5a3a22' : '#e9d6a4'} />
    {Array.from({length: 34}, (_, i) => <path key={i} d={`M -200 ${-100 + i * 40 + random(`${id}p${i}`) * 10} L 2200 ${-100 + i * 40 + random(`${id}q${i}`) * 10}`} stroke={dark ? '#4a2e18' : '#dcc690'} strokeWidth={6} />)}
    {Array.from({length: 22}, (_, i) => <path key={`v${i}`} d={`M ${-100 + i * 110} -200 L ${-100 + i * 110 + random(`${id}v${i}`) * 20} 1300`} stroke={dark ? '#4a2e18' : '#d6bf88'} strokeWidth={3} opacity={0.6} />)}
  </g>
);

// надпись тушью (пишется), с «тушью» по умолчанию
export const Write: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; color?: string; rot?: number; halo?: string; anchor?: 'start' | 'middle'; until?: number; sound?: boolean}> = ({f, at, x, y, text, size = 72, color = '#2a1408', rot = -2, halo, anchor = 'middle', until, sound = false}) => {
  const w = text.length * size * 0.52 + 20;
  const d = Math.max(10, text.length * 1.1);
  const k = ease01(f, at, at + d);
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  const x0 = anchor === 'middle' ? x - w / 2 : x;
  const id = `wr${Math.round(x)}${Math.round(y)}${text.length}`;
  return (
    <Safe x0={x0 - 10} x1={x0 + w + 10} y0={y - size * 0.7} y1={y + size * 0.7}><g opacity={out}>
      {k > 0 && <>
        <defs><clipPath id={id}><rect x={x0 - 20} y={y - size * 1.2} width={(w + 40) * k} height={size * 2} /></clipPath></defs>
        <g clipPath={`url(#${id})`} transform={`rotate(${rot} ${x} ${y})`}>
          <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill={color} stroke={halo ?? 'none'} strokeWidth={halo ? size / 6 : 0} paintOrder="stroke" strokeLinejoin="round">{text}</text>
        </g>
      </>}
    </g></Safe>
  );
};

// золотая надпись «высечено» (для дат и названий на камне)
export const Gold: React.FC<{f: number; at: number; x: number; y: number; text: string; size?: number; rot?: number; until?: number; sound?: boolean}> = ({f, at, x, y, text, size = 90, rot = 0, until, sound = false}) => {
  const k = ease01(f, at, at + 12);
  const out = until !== undefined ? cl(f, until, until + 8, 1, 0) : 1;
  const w = text.length * size * 0.55 + 20;
  return (
    <Safe x0={x - w / 2} x1={x + w / 2} y0={y - size * 0.75} y1={y + size * 0.6}><g>
      {sound && <Cue f={f} at={at} name="stone" vol={0.14} />}
      {k > 0 && <g transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${0.9 + 0.1 * k}) translate(${-x} ${-y})`} opacity={k * out}>
        <text x={x + 3} y={y + 5} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill="#3a2410" opacity={0.5}>{text}</text>
        <text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={size} fill="#ffd45a" stroke="#5a3410" strokeWidth={size / 10} paintOrder="stroke" strokeLinejoin="round">{text}</text>
      </g>}
    </g></Safe>
  );
};

/* ---------- реквизит ---------- */
export const DoubleCrown: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M -40 0 L -40 -50 L -10 -50 L -10 -20 L 40 -20 L 40 0 Z" fill="#c8402a" stroke={INK} strokeWidth={5} /><path d="M -10 -20 C -20 -80 10 -110 20 -120 C 30 -100 30 -60 20 -20 Z" fill="#f4eee0" stroke={INK} strokeWidth={5} /></g>
);
export const Nemes: React.FC<{s?: number; c?: string}> = ({s = 1, c = '#3a6ab0'}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M -70 30 C -80 -40 -50 -80 0 -80 C 50 -80 80 -40 70 30 L 50 90 L 30 20 L -30 20 L -50 90 Z" fill="#e8c040" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-66 + i * 4} ${-20 + i * 26} L ${66 - i * 4} ${-20 + i * 26}`} stroke={c} strokeWidth={8} />)}<path d="M -6 -80 L 0 -96 L 6 -80" fill="#e8c040" stroke={INK} strokeWidth={4} /></g>
);
// золотая маска (условная: немес + лицо)
export const GoldMask: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -150 40 C -160 -120 -100 -200 0 -200 C 100 -200 160 -120 150 40 L 110 200 L -110 200 Z" fill="#e8b830" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${-150 + i * 3} ${-60 + i * 40} L ${-96} ${-60 + i * 40} M ${150 - i * 3} ${-60 + i * 40} L 96 ${-60 + i * 40}`} stroke="#2a4a9a" strokeWidth={14} />)}
    <path d="M -96 -110 C -100 40 -70 130 0 140 C 70 130 100 40 96 -110 C 60 -140 -60 -140 -96 -110 Z" fill="#f0c848" stroke={INK} strokeWidth={6} />
    {[-1, 1].map((sd) => <g key={sd}><path d={`M ${sd * 22} -40 C ${sd * 40} -54 ${sd * 66} -54 ${sd * 78} -40 C ${sd * 60} -28 ${sd * 40} -28 ${sd * 22} -40 Z`} fill="#fff8ea" stroke={INK} strokeWidth={5} /><circle cx={sd * 50} cy={-41} r={9} fill={INK} /><path d={`M ${sd * 78} -40 L ${sd * 100} -30`} stroke={INK} strokeWidth={6} /></g>)}
    <path d="M 0 -30 L -8 30 L 8 30" fill="none" stroke="#b88a20" strokeWidth={6} />
    <path d="M -24 70 Q 0 80 24 70" fill="none" stroke="#a8381e" strokeWidth={8} />
    <path d="M -20 140 L -16 220 L 16 220 L 20 140 Z" fill="#2a4a9a" stroke={INK} strokeWidth={5} />
    <path d="M -10 -200 L 0 -236 L 10 -200" fill="#e8b830" stroke={INK} strokeWidth={5} />
  </g>
);
export const Bread: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -40 0 L 0 -90 L 40 0 Z" fill="#c8843e" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M -20 -30 L 20 -30" stroke="#e8b070" strokeWidth={5} /></g>
);
export const BeerJar: React.FC<{x: number; y: number; s?: number; foam?: boolean}> = ({x, y, s = 1, foam = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M -30 0 C -50 -40 -40 -110 -24 -130 L 24 -130 C 40 -110 50 -40 30 0 Z" fill="#b86a3a" stroke={INK} strokeWidth={5} />{foam && <path d="M -26 -128 C -30 -150 -10 -156 0 -146 C 10 -158 32 -150 26 -128 Z" fill="#fff4d6" stroke={INK} strokeWidth={4} />}<path d="M -36 -70 L 36 -70" stroke="#8a4a24" strokeWidth={5} /></g>
);
export const Bone: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M -50 0 L 50 0" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M -50 0 L 50 0" stroke="#efe2c2" strokeWidth={15} strokeLinecap="round" />{[-50, 50].map((xx) => <g key={xx}><circle cx={xx} cy={-8} r={11} fill="#efe2c2" stroke={INK} strokeWidth={4} /><circle cx={xx} cy={8} r={11} fill="#efe2c2" stroke={INK} strokeWidth={4} /></g>)}</g>
);
export const Chisel: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><rect x={-10} y={-120} width={20} height={110} rx={6} fill="#c8743a" stroke={INK} strokeWidth={5} /><path d="M -10 -10 L 10 -10 L 4 14 L -4 14 Z" fill="#d88a4a" stroke={INK} strokeWidth={4} /></g>
);
export const Mallet: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><rect x={-8} y={-10} width={16} height={130} rx={6} fill="#8a5a2c" stroke={INK} strokeWidth={5} /><path d="M -40 -70 C -40 -100 40 -100 40 -70 L 30 -10 L -30 -10 Z" fill="#a87a44" stroke={INK} strokeWidth={5} /></g>
);
export const RopeCoil: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2, 3].map((i) => <ellipse key={i} rx={90 - i * 16} ry={34 - i * 6} cy={-i * 10} fill="none" stroke="#c4a46c" strokeWidth={14} />)}<ellipse rx={96} ry={38} fill="none" stroke={INK} strokeWidth={5} /></g>
);
export const Scroll: React.FC<{s?: number; open?: number}> = ({s = 1, open = 0}) => (
  <g transform={`scale(${s})`}>
    {open > 0 && <rect x={-10} y={-40} width={160 * open} height={80} fill="#efdcaa" stroke={INK} strokeWidth={4} />}
    {open > 0.4 && <path d={`M 10 -16 L ${130 * open} -16 M 10 4 L ${110 * open} 4 M 10 22 L ${120 * open} 22`} stroke="#6a4a2a" strokeWidth={4} strokeDasharray="8 5" />}
    <rect x={-22} y={-48} width={24} height={96} rx={10} fill="#d8c08a" stroke={INK} strokeWidth={5} />
    {open > 0 && <rect x={160 * open - 12} y={-48} width={24} height={96} rx={10} fill="#d8c08a" stroke={INK} strokeWidth={5} />}
  </g>
);
export const Lamp: React.FC<{f: number; x: number; y: number; s?: number}> = ({f, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -50 0 C -50 -30 40 -30 60 -14 L 80 -20 L 70 0 Z" fill="#b86a3a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d={`M 74 -22 C ${86 + Math.sin(f / 3) * 4} -50 ${78} -66 ${74 + Math.sin(f / 2.3) * 3} -78 C 64 -60 62 -40 74 -22 Z`} fill="#ffb347" stroke={INK} strokeWidth={4} /><path d="M 74 -28 C 78 -40 76 -50 74 -56 C 70 -46 70 -36 74 -28 Z" fill="#fff1a0" /></g>
);
// айфон: тёмный прямоугольник, светится экран
export const IPhone: React.FC<{s?: number; on?: number}> = ({s = 1, on = 1}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <rect x={-80} y={-160} width={160} height={320} rx={30} fill="#1c1c22" stroke={INK} strokeWidth={6} />
    <rect x={-68} y={-146} width={136} height={292} rx={22} fill={mix('#0a0a10', '#7ab8ff', on * 0.8)} />
    {on > 0.5 && <>{Array.from({length: 12}, (_, i) => <rect key={i} x={-56 + (i % 4) * 30} y={-110 + Math.floor(i / 4) * 34} width={20} height={20} rx={6} fill={['#f2c94c', '#6fcf97', '#eb5757', '#56ccf2'][i % 4]} />)}</>}
    <rect x={-24} y={-142} width={48} height={10} rx={5} fill="#0a0a10" />
  </g>
);
// бюст (Цезарь / Сократ): белый мрамор
export const Bust: React.FC<{s?: number; beard?: boolean; wreath?: boolean}> = ({s = 1, beard, wreath}) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -120 0 L -100 -60 C -60 -90 60 -90 100 -60 L 120 0 Z" fill="#ece8e0" stroke={INK} strokeWidth={SW} />
    <path d="M -40 -80 L -36 -120 L 36 -120 L 40 -80" fill="#e4e0d8" stroke={INK} strokeWidth={SW} />
    <path d="M -70 -200 C -80 -300 80 -300 70 -200 C 70 -150 40 -116 0 -116 C -40 -116 -70 -150 -70 -200 Z" fill="#f0ece4" stroke={INK} strokeWidth={SW} />
    {beard && <path d="M -66 -180 C -60 -100 60 -100 66 -180 C 40 -150 -40 -150 -66 -180 Z" fill="#dcd6cc" stroke={INK} strokeWidth={5} />}
    {wreath && Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-64 + i * 21} cy={-262 + Math.abs(i - 3) * 6} rx={14} ry={8} fill="#7a9a4a" stroke={INK} strokeWidth={3} transform={`rotate(${(i - 3) * 15} ${-64 + i * 21} ${-262 + Math.abs(i - 3) * 6})`} />)}
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 34} -214 Q ${sd * 24} -222 ${sd * 14} -214`} fill="none" stroke={INK} strokeWidth={5} />)}
    <path d="M 0 -210 L -8 -176 L 8 -176" fill="none" stroke={INK} strokeWidth={4} />
    {!beard && <path d="M -16 -148 Q 0 -142 16 -148" fill="none" stroke={INK} strokeWidth={4} />}
  </g>
);
// саркофаг (крышка сдвинута — open)
export const Sarcophagus: React.FC<{x: number; y: number; s?: number; open?: number; c?: string}> = ({x, y, s = 1, open = 0, c = '#b8645a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -260 0 L -260 -170 L 260 -170 L 260 0 Z" fill={c} stroke={INK} strokeWidth={SW} />
    <path d="M 260 0 L 320 -40 L 320 -210 L 260 -170 Z" fill={mix(c, '#000000', 0.25)} stroke={INK} strokeWidth={SW} />
    <path d="M -260 -170 L -200 -210 L 320 -210 L 260 -170 Z" fill={open > 0 ? '#1a0e08' : mix(c, '#ffffff', 0.15)} stroke={INK} strokeWidth={SW} />
    {open > 0 && <g transform={`translate(${open * 200} ${-open * 40}) rotate(${open * 8})`}><path d="M -270 -180 L -210 -222 L 330 -222 L 270 -180 Z" fill={mix(c, '#ffffff', 0.15)} stroke={INK} strokeWidth={SW} /><path d="M -270 -180 L 270 -180 L 270 -150 L -270 -150 Z" fill={c} stroke={INK} strokeWidth={SW} /></g>}
  </g>
);
// сокровища: сундуки, вазы, статуэтки, золото со свечением
export const Treasure: React.FC<{f: number; x: number; y: number; s?: number; glow?: number}> = ({f, x, y, s = 1, glow = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {glow > 0 && <Glow id={`tr${x}${y}`} x={0} y={-150} r={700} c="#ffd060" k={0.8 * glow} />}
    <path d="M -420 0 L -420 -150 L -180 -150 L -180 0 Z" fill="#d8a030" stroke={INK} strokeWidth={SW} />
    <path d="M -420 -150 C -420 -210 -180 -210 -180 -150 Z" fill="#e8b840" stroke={INK} strokeWidth={SW} />
    {[-360, -300, -240].map((xx) => <circle key={xx} cx={xx} cy={-80} r={14} fill="#2a4a9a" stroke={INK} strokeWidth={4} />)}
    <g transform="translate(60 0)"><path d="M -60 0 L -50 -260 C -50 -320 50 -320 50 -260 L 60 0 Z" fill="#e8b830" stroke={INK} strokeWidth={SW} /><path d="M -40 -260 C -40 -300 40 -300 40 -260 Z" fill="#2a2a2a" stroke={INK} strokeWidth={5} /><circle cx={-16} cy={-250} r={6} fill="#fff" /><circle cx={16} cy={-250} r={6} fill="#fff" /></g>
    {[[260, 0, 1], [360, 10, 0.8]].map(([xx, yy, ss], i) => <g key={i} transform={`translate(${xx} ${yy}) scale(${ss})`}><path d="M -40 0 C -70 -60 -40 -140 -20 -160 L 20 -160 C 40 -140 70 -60 40 0 Z" fill="#e0c070" stroke={INK} strokeWidth={5} /><path d="M -30 -100 L 30 -100" stroke="#2a4a9a" strokeWidth={8} /></g>)}
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={-300 + random(`tc${i}`) * 700} cy={-6 - random(`tcy${i}`) * 30} r={14} fill="#ffd45a" stroke={INK} strokeWidth={3} />)}
    {Array.from({length: 8}, (_, i) => { const k = (Math.sin(f / 6 + i * 2) + 1) / 2; return <path key={`s${i}`} transform={`translate(${-380 + random(`sx${i}`) * 800} ${-40 - random(`sy${i}`) * 260}) scale(${0.4 + k * 0.6})`} d="M 0 -18 L 4 -4 L 18 0 L 4 4 L 0 18 L -4 4 L -18 0 L -4 -4 Z" fill="#fff8d0" opacity={k} />; })}
  </g>
);
// песочные часы
export const Hourglass: React.FC<{f: number; s?: number}> = ({f, s = 1}) => {
  const k = (f % 300) / 300;
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round">
      <rect x={-110} y={-230} width={220} height={24} rx={8} fill="#8a5a2c" stroke={INK} strokeWidth={5} /><rect x={-110} y={206} width={220} height={24} rx={8} fill="#8a5a2c" stroke={INK} strokeWidth={5} />
      <path d="M -80 -206 C -80 -80 -10 -40 -10 0 C -10 40 -80 80 -80 206 L 80 206 C 80 80 10 40 10 0 C 10 -40 80 -80 80 -206 Z" fill="#e8f4f8" opacity={0.6} stroke={INK} strokeWidth={5} />
      <path d={`M ${-60 + k * 40} ${-150 + k * 120} L ${60 - k * 40} ${-150 + k * 120} L 0 -10 Z`} fill="#e8c070" />
      <path d={`M -70 200 L 70 200 L ${40 - k * 30} ${170 - k * 80} L ${-40 + k * 30} ${170 - k * 80} Z`} fill="#e8c070" />
      <path d="M 0 -10 L 0 200" stroke="#e8c070" strokeWidth={4} />
    </g>
  );
};
// кадр-рамка (картина / рисунок на стене)
export const Frame: React.FC<{x: number; y: number; w: number; h: number; id: string; paper?: string; children: React.ReactNode}> = ({x, y, w, h, id, paper = '#f4e8cc', children}) => (
  <g>
    <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={x + 14} y={y + 18} width={w} height={h} fill="#000" opacity={0.25} />
    <rect x={x} y={y} width={w} height={h} fill={paper} />
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#6a4a24" strokeWidth={22} />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke={INK} strokeWidth={5} />
  </g>
);

/* ---------- города и постройки для сравнений (силуэты с объёмом) ---------- */
export const Cathedral: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#b8a890'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -300 0 L -300 -200 L 300 -200 L 300 0 Z" fill={c} stroke={INK} strokeWidth={SW} />
    <path d="M -300 -200 L 0 -300 L 300 -200 Z" fill={mix(c, '#000000', 0.15)} stroke={INK} strokeWidth={SW} />
    <path d="M -60 -260 L -60 -520 L 60 -520 L 60 -260 Z" fill={c} stroke={INK} strokeWidth={SW} />
    <path d="M -60 -520 L 0 -1000 L 60 -520 Z" fill={mix(c, '#000000', 0.1)} stroke={INK} strokeWidth={SW} />
    {[-220, -120, 120, 220].map((xx) => <path key={xx} d={`M ${xx - 22} -40 L ${xx - 22} -140 C ${xx - 22} -170 ${xx + 22} -170 ${xx + 22} -140 L ${xx + 22} -40 Z`} fill="#3a3040" />)}
    <circle cx={0} cy={-380} r={30} fill="#3a3040" />
  </g>
);
export const Mosque: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#f2ead6'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -200 0 L -200 -160 L 200 -160 L 200 0 Z" fill={c} stroke={INK} strokeWidth={SW} />
    <path d="M -120 -160 C -120 -300 120 -300 120 -160 Z" fill={mix(c, '#000000', 0.06)} stroke={INK} strokeWidth={SW} />
    <path d="M 0 -270 L 0 -320" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-326} r={8} fill="#e8c040" stroke={INK} strokeWidth={3} />
    {[-1, 1].map((sd) => <g key={sd}><path d={`M ${sd * 250 - 24} 0 L ${sd * 250 - 18} -380 L ${sd * 250 + 18} -380 L ${sd * 250 + 24} 0 Z`} fill={c} stroke={INK} strokeWidth={SW} /><path d={`M ${sd * 250 - 20} -380 L ${sd * 250} -440 L ${sd * 250 + 20} -380 Z`} fill={mix(c, '#000000', 0.1)} stroke={INK} strokeWidth={5} /><path d={`M ${sd * 250 - 30} -280 L ${sd * 250 + 30} -280`} stroke={INK} strokeWidth={6} /></g>)}
    {[-120, -40, 40, 120].map((xx) => <path key={xx} d={`M ${xx - 16} -20 L ${xx - 16} -90 C ${xx - 16} -110 ${xx + 16} -110 ${xx + 16} -90 L ${xx + 16} -20 Z`} fill="#4a3a2a" />)}
  </g>
);
export const RomeDome: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -260 0 L -260 -180 L 260 -180 L 260 0 Z" fill="#e8d8b8" stroke={INK} strokeWidth={SW} />
    {[-200, -120, -40, 40, 120, 200].map((xx) => <rect key={xx} x={xx - 14} y={-170} width={28} height={160} fill="#f4ead2" stroke={INK} strokeWidth={4} />)}
    <path d="M -160 -180 C -160 -400 160 -400 160 -180 Z" fill="#9aa8a0" stroke={INK} strokeWidth={SW} />
    <path d="M -20 -340 L -20 -390 L 20 -390 L 20 -340" fill="#e8d8b8" stroke={INK} strokeWidth={5} />
    <path d="M 0 -390 L 0 -430 M -12 -418 L 12 -418" stroke={INK} strokeWidth={6} />
  </g>
);
export const OxfordHall: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -320 0 L -320 -260 L 320 -260 L 320 0 Z" fill="#d8c08a" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 13}, (_, i) => <path key={i} d={`M ${-320 + i * 53} -260 l 0 -30 l 26 0 l 0 30`} fill="#d8c08a" stroke={INK} strokeWidth={4} />)}
    {[-1, 1].map((sd) => <g key={sd}><path d={`M ${sd * 320 - 50} 0 L ${sd * 320 - 50} -420 L ${sd * 320 + 50} -420 L ${sd * 320 + 50} 0 Z`} fill="#d0b47c" stroke={INK} strokeWidth={SW} /><path d={`M ${sd * 320 - 50} -420 L ${sd * 320} -560 L ${sd * 320 + 50} -420 Z`} fill="#b89a64" stroke={INK} strokeWidth={SW} /></g>)}
    {[-200, -100, 0, 100, 200].map((xx) => <path key={xx} d={`M ${xx - 26} -40 L ${xx - 26} -180 C ${xx - 26} -220 ${xx + 26} -220 ${xx + 26} -180 L ${xx + 26} -40 Z`} fill="#4a5a7a" stroke={INK} strokeWidth={4} />)}
  </g>
);
export const AztecTemple: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-300 + i * 50} ${-i * 90} L ${-280 + i * 50} ${-(i + 1) * 90} L ${280 - i * 50} ${-(i + 1) * 90} L ${300 - i * 50} ${-i * 90} Z`} fill={i % 2 ? '#c8a878' : '#d8b888'} stroke={INK} strokeWidth={SW} />)}
    <path d="M -50 0 L -30 -360 L 30 -360 L 50 0 Z" fill="#b89868" stroke={INK} strokeWidth={5} />
    {[-1, 1].map((sd) => <g key={sd}><rect x={sd * 70 - 50} y={-460} width={100} height={100} fill={sd < 0 ? '#c84a3a' : '#3a6ab0'} stroke={INK} strokeWidth={SW} /><path d={`M ${sd * 70 - 56} -460 L ${sd * 70} -510 L ${sd * 70 + 56} -460 Z`} fill="#f4ead2" stroke={INK} strokeWidth={5} /></g>)}
  </g>
);

/* ---------- значок «отвисшая челюсть» (рубрика) — египетская табличка-картуш ---------- */
export const JawCartouche: React.FC<{f: number; at: number; text: string; x?: number; y?: number; until?: number}> = ({f, at, text, x = 960, y = 170, until}) => {
  const p = pop(f, at, 30, 9);
  const cue = <Cue f={f} at={at} name="tada" vol={0.24} />;
  if (p <= 0) return cue;
  const out = until !== undefined ? cl(f, until, until + 10, 1, 0) : 1;
  const w = text.length * 34 + 160;
  return (
    <Safe x0={x - w / 2 - 20} x1={x + w / 2 + 20} y0={y - 80} y1={y + 80}><g transform={`translate(${x} ${y}) rotate(-2) scale(${p})`} opacity={out}>
      {cue}
      <rect x={-w / 2} y={-62} width={w} height={124} rx={62} fill="#ffd45a" stroke={INK} strokeWidth={8} />
      <rect x={-w / 2 + 14} y={-48} width={w - 28} height={96} rx={48} fill="none" stroke="#b8862a" strokeWidth={5} />
      <path d={`M ${w / 2 + 4} -50 L ${w / 2 + 4} 50`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <text x={0} y={6} textAnchor="middle" dominantBaseline="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#3a1c08">{text}</text>
    </g></Safe>
  );
};

// рука из-за края кадра держит предмет (27.11: предметы не висят в воздухе). children рисуются в точке кисти, под кулаком
export const EgArm: React.FC<{from: [number, number]; to: [number, number]; skin?: string; w?: number; children?: React.ReactNode}> = ({from, to, skin = '#b8754a', w = 84, children}) => {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const nx = -Math.sin(a), ny = Math.cos(a);
  const w0 = w * 0.62, w1 = w * 0.44;
  const d = `M ${from[0] + nx * w0} ${from[1] + ny * w0} L ${to[0] + nx * w1} ${to[1] + ny * w1} L ${to[0] - nx * w1} ${to[1] - ny * w1} L ${from[0] - nx * w0} ${from[1] - ny * w0} Z`;
  return (
    <g strokeLinejoin="round">
      <g transform={`translate(${to[0]} ${to[1]})`}>{children}</g>
      <path d={d} fill={skin} stroke={INK} strokeWidth={SW} />
      <g transform={`translate(${to[0]} ${to[1]}) rotate(${(a * 180) / Math.PI})`}>
        <path d={`M ${-w * 0.2} ${-w * 0.5} C ${w * 0.35} ${-w * 0.62} ${w * 0.62} ${-w * 0.3} ${w * 0.58} ${w * 0.05} C ${w * 0.55} ${w * 0.45} ${w * 0.15} ${w * 0.58} ${-w * 0.2} ${w * 0.5} Z`} fill={skin} stroke={INK} strokeWidth={SW} />
        <path d={`M ${w * 0.18} ${-w * 0.3} Q ${w * 0.36} ${-w * 0.05} ${w * 0.2} ${w * 0.2}`} fill="none" stroke={mix(skin, '#000000', 0.25)} strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};

// крестик мелом без звука (27.11: «скрип» на надписях и крестиках убран)
export const EgX: React.FC<{f: number; at: number; x: number; y: number; s?: number; color?: string}> = ({f, at, x, y, s = 1, color = '#d9472b'}) => {
  const k1 = ease01(f, at, at + 6), k2 = ease01(f, at + 5, at + 11);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
      {k1 > 0 && <path d="M -60 -60 L 60 60" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k1} stroke={color} strokeWidth={16} />}
      {k2 > 0 && <path d="M 60 -60 L -60 60" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k2} stroke={color} strokeWidth={16} />}
    </g>
  );
};

// мелкие пылинки в луче (живость кадра без движения камеры)
export const Dust: React.FC<{f: number; id: string; n?: number; y0?: number; y1?: number; c?: string}> = ({f, id, n = 20, y0 = 300, y1 = 900, c = '#fff4d8'}) => (
  <g>{Array.from({length: n}, (_, i) => { const x = (random(`${id}dx${i}`) * 1900 + f * (0.4 + random(`${id}dv${i}`) * 0.5)) % 1920, y = y0 + random(`${id}dy${i}`) * (y1 - y0) + Math.sin(f / 20 + i) * 10; return <circle key={i} cx={x} cy={y} r={2 + random(`${id}dr${i}`) * 2} fill={c} opacity={0.55} />; })}</g>
);
