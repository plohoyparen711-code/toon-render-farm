// Эп. 6 (orso delle caverne, IT, 12-11): схемы в стиле эп. 5 (белый + красный на размытом стоп-кадре главы, Inter).
import React from 'react';
import {Easing} from 'remotion';
import {SP} from './ep3_kit';
import {Quad, quadStand, QuadPose} from './quad';
import {CAVE_BEAR, CaveBearSkull} from './cave_bear';
import {CAVE_LION} from './cavelion';
import {IBg, Head, Lab, Num, Draw, Chip, ManSil, W, RED, MUTE, LINE, k, fmt} from './ep5_infog';

const WHITE = {filter: 'brightness(0) invert(1)'};
const bearPose = (head = 0): QuadPose => ({dy: 0, head, jaw: 0, tail: 0, blink: false, legs: quadStand(CAVE_BEAR)});
const HUMP = 630;
const STAND_BEAR = 'M-0.14 0 L0.06 0 C0.09 -0.02 0.08 -0.05 0.04 -0.06 C0.07 -0.15 0.1 -0.25 0.11 -0.33 C0.13 -0.45 0.13 -0.55 0.11 -0.62 C0.17 -0.64 0.24 -0.66 0.27 -0.7 C0.29 -0.72 0.28 -0.75 0.25 -0.75 C0.2 -0.74 0.15 -0.73 0.11 -0.74 C0.12 -0.8 0.14 -0.83 0.19 -0.85 C0.22 -0.86 0.24 -0.88 0.22 -0.9 C0.18 -0.93 0.13 -0.96 0.09 -0.96 C0.08 -0.995 0.05 -1 0.035 -0.97 C0 -0.95 -0.06 -0.9 -0.09 -0.82 C-0.15 -0.65 -0.18 -0.45 -0.17 -0.3 C-0.17 -0.18 -0.2 -0.1 -0.22 -0.05 C-0.2 -0.02 -0.17 0 -0.14 0 Z';   // высота горба в единицах рига
export const BearSil: React.FC<{x: number; gy: number; h: number; pxm: number; o?: number; id: string; flip?: boolean; real?: boolean}> = ({x, gy, h, pxm, o = 1, id, flip, real}) => {
  const sc = (h * pxm) / HUMP;
  return <g opacity={o} transform={`translate(${x} ${gy}) scale(${(flip ? -1 : 1) * sc} ${sc}) translate(-70 0)`} style={real ? undefined : WHITE}><Quad sp={CAVE_BEAR} p={bearPose()} id={id} /></g>;
};
const Grid: React.FC<{t: number; gy: number; pxm: number; top: number; step?: number}> = ({t, gy, pxm, top, step = 0.5}) => (
  <g opacity={k(t, 0.2, 0.7)}>
    {Array.from({length: Math.round(top / step) + 1}, (_, i) => i * step).map((m) => <g key={m}>
      <line x1={150} y1={gy - m * pxm} x2={1780} y2={gy - m * pxm} stroke={LINE} strokeWidth={m === 0 ? 3 : 1.5} strokeDasharray={m === 0 ? undefined : '6 10'} />
      <Lab x={140} y={gy - m * pxm + 9} s={22} a="end">{m.toFixed(1).replace('.', ',')} m</Lab>
    </g>)}
  </g>
);

/* ===== размеры медведей ===== */
export const BearSizes: React.FC<SP & {mode: 'compare' | 'kg' | 'stand' | 'sex' | 'double'; title?: string}> = ({t, mode, title}) => {
  const GY = 790;
  if (mode === 'stand') {
    const pxm = 190, x = 1060, h = 3 * k(t, 0.6, 1.8, Easing.out(Easing.cubic)), rr = k(t, 0.3, 1.6, Easing.inOut(Easing.cubic));
    return <g><IBg /><Head t={t} text={title ?? 'IN PIEDI SULLE ZAMPE POSTERIORI'} /><Grid t={t} gy={GY} pxm={pxm} top={3} />
      {/* медведь стоит на задних лапах: силуэт нарисован в долях высоты (0 — земля, −1 — макушка), высота 3 м */}
      <g opacity={0.6 * k(t, 0.2, 0.9)} transform={`translate(560 ${GY}) scale(${3 * pxm})`}><path fill={W} d={STAND_BEAR} /></g>
      <rect x={x - 22} y={GY - h * pxm} width={44} height={h * pxm} fill={RED} opacity={0.9} />
      <Num x={x + 60} y={GY - h * pxm + 70} s={110} o={k(t, 1.4, 1.8)}>3<tspan fontSize={50} fill={RED}> m</tspan></Num>
      <ManSil x={1380} gy={GY} pxm={pxm} o={0.45 * k(t, 0.3, 0.8)} id="bs-m" />
      <Lab x={1380} y={GY + 60} s={24} a="middle" o={k(t, 0.3, 0.8)}>1,8 M</Lab>
    </g>;
  }
  const pxm = 290;   // 12-11: было 330 — «400–500 kg» и «×2» налезали на заголовок
  const A = mode === 'sex' ? {h: 1.3, lab: 'MASCHIO'} : {h: 1.3, lab: 'ORSO DELLE CAVERNE'};
  const B = mode === 'sex' ? {h: 0.95, lab: 'FEMMINA'} : {h: 0.95, lab: 'ORSO MARSICANO · OGGI'};
  const oa = k(t, 0.2, 0.8), ob = k(t, 0.6, 1.2);
  const kgA = mode === 'kg' ? '400–500' : mode === 'double' ? '×2' : null, kgB = mode === 'kg' ? '150–200' : null;
  return <g><IBg /><Head t={t} text={title ?? (mode === 'sex' ? 'MASCHI E FEMMINE' : mode === 'kg' ? 'QUANTO PESAVA' : 'PIÙ GRANDE DI QUALSIASI ORSO ITALIANO')} />
    <Grid t={t} gy={GY} pxm={pxm} top={1.5} />
    <BearSil x={640} gy={GY} h={A.h} pxm={pxm} o={oa} id="bs-1" />
    <BearSil x={1380} gy={GY} h={B.h} pxm={pxm} o={0.55 * ob} id="bs-2" />
    <Lab x={640} y={GY + 60} s={24} c={W} a="middle" o={oa}>{A.lab}</Lab>
    <Lab x={1380} y={GY + 60} s={24} a="middle" o={ob}>{B.lab}</Lab>
    {kgA && <Num x={640} y={GY - A.h * pxm - 70} s={mode === 'double' ? 170 : 120} a="middle" o={k(t, 1.0, 1.4)}>{kgA}{mode === 'kg' && <tspan fontSize={50} fill={RED}> kg</tspan>}</Num>}
    {kgB && <Num x={1380} y={GY - B.h * pxm - 70} s={96} a="middle" c="rgba(255,255,255,0.8)" o={k(t, 1.6, 2.0)}>{kgB}<tspan fontSize={42} fill={MUTE}> kg</tspan></Num>}
    {mode === 'sex' && <Chip x={1180} y={980} text="A VOLTE LA METÀ" o={k(t, 1.6, 1.9)} />}
  </g>;
};

/* ===== череп крупно: размер, купол лба, зубы, «дракон» ===== */
export const SkullFocus: React.FC<SP & {mode: 'size' | 'dome' | 'teeth' | 'dragon' | 'name'; title?: string}> = ({t, mode, title}) => {
  const S = 2.7, X = 960, Y = 780, P = (u: number, v: number) => [X + u * S, Y + v * S];
  const o = k(t, 0.1, 0.6);
  const [gx, gy] = P(114, -50), [dx, dy] = P(-10, -200), [ex, ey] = P(70, -124);
  return <g><IBg dim={0.24} /><Head t={t} text={title ?? ({size: 'GRANDE COME QUELLO DI UN CAVALLO', dome: 'LA FRONTE A GRADINO', teeth: 'MANCANO DEI DENTI', dragon: 'UN DRAGO?', name: 'URSUS SPELAEUS'}[mode])} />
    <g opacity={o} transform={`translate(${X} ${Y}) scale(${S})`}><CaveBearSkull /></g>
    {mode === 'size' && <g opacity={k(t, 0.8, 1.2)}>
      <line x1={P(-182, 0)[0]} y1={Y + 50} x2={P(186, 0)[0]} y2={Y + 50} stroke={W} strokeWidth={3} />
      <line x1={P(-182, 0)[0]} y1={Y + 35} x2={P(-182, 0)[0]} y2={Y + 65} stroke={W} strokeWidth={3} /><line x1={P(186, 0)[0]} y1={Y + 35} x2={P(186, 0)[0]} y2={Y + 65} stroke={W} strokeWidth={3} />
      <Num x={X} y={Y + 150} s={80} a="middle">≈ 45<tspan fontSize={40} fill={RED}> cm</tspan></Num></g>}
    {mode === 'dome' && <g><Draw d={`M ${P(-128, -176)[0]} ${P(-128, -176)[1]} Q ${P(-30, -238)[0]} ${P(-30, -238)[1]} ${P(54, -184)[0]} ${P(54, -184)[1]} Q ${P(64, -158)[0]} ${P(64, -158)[1]} ${P(84, -140)[0]} ${P(84, -140)[1]}`} p={k(t, 0.7, 1.6)} c={RED} w={7} />
      <Chip x={dx + 60} y={dy - 70} text="FRONTE ALTA E BOMBATA" o={k(t, 1.4, 1.7)} /></g>}
    {mode === 'teeth' && <g opacity={k(t, 0.7, 1.0)}><ellipse cx={gx} cy={gy} rx={70} ry={45} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="12 8" />
      <Chip x={gx - 120} y={gy + 130} text="QUI MANCANO I PREMOLARI" o={1} /></g>}
    {mode === 'dragon' && <g opacity={k(t, 0.8, 1.4)} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="14 10">
      <path d={`M ${P(-120, -170)[0]} ${P(-120, -170)[1]} L ${P(-190, -255)[0]} ${P(-190, -255)[1]} L ${P(-60, -190)[0]} ${P(-60, -190)[1]} M ${P(-40, -186)[0]} ${P(-40, -186)[1]} L ${P(-50, -262)[0]} ${P(-50, -262)[1]} L ${P(20, -180)[0]} ${P(20, -180)[1]}`} />
      <circle cx={ex} cy={ey} r={46} /></g>}
  </g>;
};

/* ===== челюсти: бурый и пещерный ===== */
type Tooth = {w: number; h: number; kind: 'inc' | 'can' | 'pre' | 'mol' | 'gap'};
const BROWN: Tooth[] = [{w: 22, h: 40, kind: 'inc'}, {w: 22, h: 40, kind: 'inc'}, {w: 46, h: 110, kind: 'can'}, {w: 26, h: 38, kind: 'pre'}, {w: 26, h: 34, kind: 'pre'}, {w: 28, h: 40, kind: 'pre'}, {w: 40, h: 52, kind: 'pre'}, {w: 70, h: 56, kind: 'mol'}, {w: 90, h: 58, kind: 'mol'}];
const CAVE: Tooth[] = [{w: 22, h: 40, kind: 'inc'}, {w: 22, h: 40, kind: 'inc'}, {w: 50, h: 120, kind: 'can'}, {w: 110, h: 0, kind: 'gap'}, {w: 44, h: 50, kind: 'pre'}, {w: 92, h: 60, kind: 'mol'}, {w: 120, h: 62, kind: 'mol'}];
const Jaw: React.FC<{x: number; y: number; teeth: Tooth[]; o: number; gapO?: number; wear?: number; flatO?: number}> = ({x, y, teeth, o, gapO = 0, wear = 0, flatO = 0}) => {
  let cx = x;
  return <g opacity={o}>
    <rect x={x - 20} y={y} width={teeth.reduce((a, b) => a + b.w + 10, 0) + 30} height={46} rx={20} fill="rgba(255,255,255,0.14)" stroke={LINE} strokeWidth={2} />
    {teeth.map((tt, i) => {
      const x0 = cx; cx += tt.w + 10;
      if (tt.kind === 'gap') return <g key={i} opacity={gapO}><rect x={x0} y={y - 70} width={tt.w} height={70} fill="none" stroke={RED} strokeWidth={4} strokeDasharray="10 8" rx={6} /></g>;
      const h = tt.kind === 'mol' ? tt.h * (1 - 0.75 * wear) : tt.h;
      const d = tt.kind === 'can' ? `M${x0} ${y} C${x0} ${y - h * 0.6} ${x0 + tt.w * 0.4} ${y - h} ${x0 + tt.w * 0.55} ${y - h} C${x0 + tt.w * 0.8} ${y - h * 0.7} ${x0 + tt.w} ${y - h * 0.4} ${x0 + tt.w} ${y} Z`
        : tt.kind === 'pre' ? `M${x0} ${y} L${x0 + tt.w * 0.5} ${y - h} L${x0 + tt.w} ${y} Z`
        : tt.kind === 'mol' ? `M${x0} ${y} L${x0} ${y - h * 0.8} Q${x0 + tt.w * 0.25} ${y - h} ${x0 + tt.w * 0.5} ${y - h * 0.86} Q${x0 + tt.w * 0.75} ${y - h} ${x0 + tt.w} ${y - h * 0.8} L${x0 + tt.w} ${y} Z`
        : `M${x0} ${y} L${x0} ${y - h} L${x0 + tt.w} ${y - h} L${x0 + tt.w} ${y} Z`;
      return <path key={i} d={d} fill={tt.kind === 'mol' && flatO > 0 ? `rgba(227,32,27,${0.25 + 0.6 * flatO})` : W} stroke={tt.kind === 'mol' && flatO > 0 ? RED : 'none'} strokeWidth={3} />;
    })}
  </g>;
};
export const JawCompare: React.FC<SP & {stage: 0 | 1 | 2 | 3 | 4}> = ({t, stage}) => (
  <g><IBg dim={0.24} /><Head t={t} text={stage === 4 ? 'CONSUMATI COME PIETRE DA MACINA' : 'DENTI A CONFRONTO'} />
    <Lab x={150} y={450} s={26} o={k(t, 0.1, 0.5)}>ORSO BRUNO</Lab>
    <g transform="translate(600 470) scale(2.2) translate(-600 -470)"><Jaw x={600} y={470} teeth={BROWN} o={k(t, 0.1, 0.6) * (stage >= 1 ? 0.55 : 1)} /></g>
    {stage >= 1 && <g><Lab x={150} y={840} s={26} c={W} o={k(t, 0.2, 0.6)}>ORSO DELLE CAVERNE</Lab>
      <g transform="translate(600 860) scale(2.2) translate(-600 -860)"><Jaw x={600} y={860} teeth={CAVE} o={k(t, 0.2, 0.7)} gapO={stage >= 2 ? k(t, 0.6, 1.0) : 0} flatO={stage >= 3 ? k(t, 0.5, 1.0) : 0} wear={stage === 4 ? k(t, 0.6, 2.2) : 0} /></g></g>}
    {stage === 2 && <Chip x={600} y={1040} text="NIENTE PREMOLARI" o={k(t, 1.0, 1.3)} />}
    {stage === 3 && <Chip x={600} y={1040} text="MOLARI LARGHI E PIATTI" o={k(t, 1.0, 1.3)} />}
    {stage === 4 && <Chip x={600} y={1040} text="FINO ALLA RADICE" o={k(t, 2.0, 2.3)} />}
  </g>
);

/* ===== tre promesse dell'episodio ===== */
export const Promise3: React.FC<SP> = ({t}) => {
  const items = [['QUANTO ERA', 'GRANDE'], ['PERCHÉ MANGIAVA', 'PIANTE'], ['LE OSSA', 'DI DRAGO']];
  return <g><IBg dim={0.24} />
    {items.map((it, i) => {
      const x = 300 + i * 560, at = 0.2 + i * 1.6, o = k(t, at, at + 0.5);
      return <g key={i} opacity={o} transform={`translate(${x} ${560 - 30 * (1 - o)})`}>
        <rect x={-40} y={-200} width={480} height={330} rx={10} fill="rgba(0,0,0,0.35)" stroke={i === 2 ? RED : LINE} strokeWidth={3} />
        <Num x={0} y={-60} s={110} c={RED}>{String(i + 1).padStart(2, '0')}</Num>
        {it.map((l, j) => <Lab key={j} x={0} y={30 + j * 50} s={31} c={W}>{l}</Lab>)}
      </g>;
    })}
  </g>;
};

/* ===== тело хищника, еда травоядного ===== */
export const BodyDiet: React.FC<SP & {panda?: boolean}> = ({t, panda}) => (
  <g><IBg /><Head t={t} text={panda ? 'COME IL PANDA DI OGGI' : 'UN GIGANTE CHE VIVEVA COME UN ERBIVORO'} />
    <BearSil x={700} gy={800} h={1.3} pxm={330} o={k(t, 0.1, 0.6)} id="bd" />
    <Lab x={700} y={880} s={28} c={W} a="middle" o={k(t, 0.6, 1.0)}>CORPO DA CARNIVORO</Lab>
    <g opacity={k(t, 1.2, 1.7)} transform="translate(1440 560)">
      {[[-60, 0, -30], [40, -40, 20], [0, 60, 60]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 -90 C60 -60 60 40 0 90 C-60 40 -60 -60 0 -90 Z M0 -90 L0 90" fill="none" stroke={RED} strokeWidth={6} />)}
      <Lab x={0} y={320} s={28} c={W} a="middle">DIETA DA ERBIVORO</Lab>
    </g>
  </g>
);

/* ===== календарь спячки ===== */
const MESI = ['GEN', 'FEB', 'MAR', 'APR', 'MAG', 'GIU', 'LUG', 'AGO', 'SET', 'OTT', 'NOV', 'DIC'];
export const HibCalendar: React.FC<SP & {cub?: boolean; title?: string}> = ({t, cub, title}) => {
  const C = [760, 600], R = 300, a = (m: number) => ((m / 12) * 360 - 90) * Math.PI / 180;
  const sweep = k(t, 0.4, 2.0, Easing.inOut(Easing.cubic));   // ноябрь → март
  const m0 = 10, m1 = 10 + 5 * sweep, arc = (r: number, x0: number, x1: number) => `M${C[0] + r * Math.cos(a(x0))} ${C[1] + r * Math.sin(a(x0))} A${r} ${r} 0 ${x1 - x0 > 6 ? 1 : 0} 1 ${C[0] + r * Math.cos(a(x1))} ${C[1] + r * Math.sin(a(x1))}`;
  const fat = cub ? 0.4 - 0.25 * sweep : 1 - 0.6 * sweep;
  return <g><IBg /><Head t={t} text={title ?? 'IL LETARGO'} />
    <circle cx={C[0]} cy={C[1]} r={R} fill="none" stroke={LINE} strokeWidth={26} />
    {sweep > 0.01 && <path d={arc(R, m0, m1)} fill="none" stroke={RED} strokeWidth={26} />}
    {MESI.map((m, i) => <Lab key={m} x={C[0] + (R + 70) * Math.cos(a(i + 0.5))} y={C[1] + (R + 70) * Math.sin(a(i + 0.5)) + 9} s={22} a="middle" c={i >= 10 || i <= 2 ? W : MUTE}>{m}</Lab>)}
    <Lab x={C[0]} y={C[1] - 20} s={26} c={W} a="middle">SENZA MANGIARE</Lab><Lab x={C[0]} y={C[1] + 26} s={26} c={W} a="middle">NÉ BERE</Lab>
    <g transform="translate(1320 380)">
      <Lab x={0} y={0} s={24}>GRASSO</Lab>
      <rect x={0} y={24} width={360} height={46} fill="rgba(255,255,255,0.1)" /><rect x={0} y={24} width={360 * fat} height={46} fill="rgba(255,255,255,0.8)" />
      {cub && <g opacity={k(t, 1.6, 2.0)}><Lab x={0} y={180} s={24} c={W}>GENNAIO–FEBBRAIO</Lab><Num x={0} y={280} s={90} c={RED}>+ cuccioli</Num>
        <Lab x={0} y={340} s={27} c={W}>PICCOLI COME UN GATTO</Lab><Lab x={0} y={380} s={27} c={W}>E CIECHI</Lab></g>}
    </g>
  </g>;
};

/* ===== слои костей в полу пещеры ===== */
export const BoneLayers: React.FC<SP & {title?: string; from?: number}> = ({t, title, from = 0}) => {
  const N = 7, top = 420, H = 70, shown = Math.min(N, from + Math.floor(1 + t * 1.6));   // from: продолжение предыдущего кадра, без счёта с нуля
  return <g><IBg /><Head t={t} text={title ?? 'STRATO SOPRA STRATO'} />
    {Array.from({length: shown}, (_, i) => {
      const y = top + (N - 1 - i) * H, o = i < from ? 1 : k(t, (i - from) / 1.6, (i - from) / 1.6 + 0.4);
      return <g key={i} opacity={o}>
        <rect x={300} y={y} width={1320} height={H - 6} fill={`rgba(255,255,255,${0.05 + 0.025 * i})`} />
        {Array.from({length: 6}, (_, j) => {
          const x = 380 + j * 210 + ((i * 53) % 90), r = ((i * 7 + j * 13) % 40) - 20;
          return <g key={j} transform={`translate(${x} ${y + H / 2}) rotate(${r})`}><rect x={-50} y={-7} width={100} height={14} rx={7} fill={i === shown - 1 ? W : 'rgba(255,255,255,0.55)'} />
            <circle cx={-50} cy={-6} r={10} fill={i === shown - 1 ? W : 'rgba(255,255,255,0.55)'} /><circle cx={-50} cy={6} r={10} fill={i === shown - 1 ? W : 'rgba(255,255,255,0.55)'} />
            <circle cx={50} cy={-6} r={10} fill={i === shown - 1 ? W : 'rgba(255,255,255,0.55)'} /><circle cx={50} cy={6} r={10} fill={i === shown - 1 ? W : 'rgba(255,255,255,0.55)'} /></g>;
        })}
      </g>;
    })}
    <line x1={280} y1={top - 8} x2={1640} y2={top - 8} stroke={W} strokeWidth={3} opacity={0.7} />
    <Lab x={1660} y={top + 8} s={22}>OGGI</Lab>
    <Num x={1660} y={top + N * H - 10} s={64} c={RED}>{fmt(shown * 1000)}<tspan fontSize={26} fill={MUTE}> anni</tspan></Num>
  </g>;
};

/* ===== аптека: порошок «из драконьей кости» ===== */
export const Pharmacy: React.FC<SP> = ({t}) => {
  const jars = [['OSSO', 'DI DRAGO'], ['UNICORNO'], ['CONTRO', 'LA FEBBRE']];
  return <g><IBg /><Head t={t} text="IN FARMACIA" />
    {jars.map((j, i) => {
      const x = 480 + i * 480, o = k(t, 0.2 + i * 0.5, 0.7 + i * 0.5);
      return <g key={i} opacity={o} transform={`translate(${x} 700)`}>
        <rect x={-120} y={-300} width={240} height={300} rx={30} fill="none" stroke={i === 0 ? RED : W} strokeWidth={5} />
        <rect x={-90} y={-340} width={180} height={44} rx={8} fill={i === 0 ? RED : W} opacity={0.9} />
        <rect x={-120} y={-120} width={240} height={120} rx={20} fill="rgba(255,255,255,0.18)" />
        {j.map((l, q) => <Lab key={q} x={0} y={-200 + q * 36} s={24} c={W} a="middle">{l}</Lab>)}
      </g>;
    })}
  </g>;
};

/* ===== «сундук» Драхенлоха ===== */
export const StoneChest: React.FC<SP & {mode: 'altar' | 'doubt'}> = ({t, mode}) => {
  const fall = mode === 'doubt' ? k(t, 1.2, 2.6, Easing.in(Easing.quad)) : 0;
  const stones = [[-300, -200, 200, 90], [-80, -210, 180, 100], [120, -205, 190, 95], [-320, -100, 90, 100], [240, -100, 90, 100], [-320, 0, 660, 90]];
  return <g><IBg /><Head t={t} text={mode === 'altar' ? 'DRACHENLOCH · UN ALTARE?' : 'UNA CONCLUSIONE DIVERSA'} />
    <g transform="translate(960 700) scale(1.7)">
      {[[-150, -40], [60, -40]].map(([x, y], i) => <g key={i} opacity={k(t, 0.3, 0.8)} transform={`translate(${x} ${y + fall * (95 + i * 20)}) rotate(${fall * (i ? 30 : -25)}) scale(0.55)`}><CaveBearSkull /></g>)}
      {stones.map(([x, y, w, h], i) => {
        const dy = fall * (i < 3 ? 150 + i * 25 : i === 5 ? 0 : 70), rot = fall * (i % 2 ? 25 : -30) * (i < 3 ? 1 : 0.4);
        return <rect key={i} x={x} y={y + dy} width={w} height={h} rx={26} fill="rgba(255,255,255,0.12)" stroke={W} strokeWidth={4} opacity={k(t, 0.1 + i * 0.08, 0.5 + i * 0.08)}
          transform={`rotate(${rot} ${x + w / 2} ${y + dy + h / 2})`} />;
      })}
    </g>
    {mode === 'altar' && <Chip x={760} y={1010} text="IL PRIMO CULTO DELLA STORIA?" o={k(t, 1.2, 1.5)} />}
    {mode === 'doubt' && <Chip x={800} y={1010} text="MAI ESISTITO?" o={k(t, 2.4, 2.7)} />}
  </g>;
};

/* ===== следы орудий на кости ===== */
export const CutMarks: React.FC<SP> = ({t}) => (
  <g><IBg /><Head t={t} text="SEGNI DI STRUMENTI DI PIETRA" />
    <g transform="translate(960 600)" opacity={k(t, 0.1, 0.5)}>
      <path d="M-560 -40 C-620 -110 -520 -150 -470 -90 C-300 -70 300 -70 470 -90 C520 -150 620 -110 560 -40 C620 30 520 90 470 30 C300 50 -300 50 -470 30 C-520 90 -620 30 -560 -40 Z" fill="rgba(255,255,255,0.85)" />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={-120 + i * 34} y1={-60} x2={-150 + i * 34} y2={30} stroke={RED} strokeWidth={5} opacity={k(t, 0.8 + i * 0.15, 1.0 + i * 0.15)} />)}
    </g>
    <Lab x={960} y={820} s={26} c={W} a="middle" o={k(t, 1.8, 2.2)}>CACCIATI · O ALMENO MACELLATI</Lab>
  </g>
);

/* ===== соперник: пещерный лев ===== */
export const LionInDen: React.FC<SP & {chip?: boolean}> = ({t, chip = true}) => (
  <g><IBg /><Head t={t} text="IL LEONE DELLE CAVERNE" />
    <g opacity={0.9 * k(t, 0.2, 0.7)} transform="translate(560 800) scale(0.62)" style={WHITE}><Quad sp={CAVE_LION} p={{dy: 0, head: 0, jaw: 0, tail: 0, blink: false, legs: quadStand(CAVE_LION)}} id="ld-l" /></g>
    <BearSil x={1380} gy={800} h={1.3} pxm={330} flip o={0.55 * k(t, 0.6, 1.1)} id="ld-b" />
    <Lab x={560} y={880} s={24} c={W} a="middle" o={k(t, 0.3, 0.7)}>LEONE</Lab>
    <Lab x={1380} y={880} s={24} a="middle" o={k(t, 0.7, 1.1)}>ORSO DELLE CAVERNE</Lab>
    {chip && <Chip x={720} y={980} text="SCHELETRI NELLE TANE DEGLI ORSI" o={k(t, 1.6, 1.9)} />}
  </g>
);

/* ===== карта следов Бàсуры сверху (главная схема гл. 9) ===== */
const cen = (x: number) => 560 - 110 * Math.sin(((x - 160) / 1500) * Math.PI * 1.6);
const PASS = (() => { const xs = Array.from({length: 41}, (_, i) => 120 + i * 40);
  return 'M' + xs.map((x) => `${x} ${cen(x) - 105}`).join(' L') + ' L' + xs.slice().reverse().map((x) => `${x} ${cen(x) + 105}`).join(' L') + ' Z'; })();
const trailPts = (y0: number, phase: number, n = 46) => Array.from({length: n}, (_, i) => {
  const x = 170 + (i / (n - 1)) * 1500;
  return [x, cen(x) + y0 * 1.6 + ((i + phase) % 2 ? 8 : -8)] as [number, number];
});
export const FootMap: React.FC<SP & {stage: number}> = ({t, stage}) => {
  // stage: 1 вход · 2 + ползком · 3 + факелы · 4 + шарики · 5 + ладонь ребёнка · 6 все (дети красным)
  const tr = [{y: -26, s: 1.0}, {y: -6, s: 1.0}, {y: 12, s: 0.85}, {y: 26, s: 0.65, kid: true}, {y: 38, s: 0.55, kid: true}];
  const prog = k(t, 0.1, Math.max(1, Math.min(4, 2.5)), Easing.inOut(Easing.quad));
  return <g><IBg dim={0.18} /><Head t={t} text="GROTTA DELLA BÀSURA · DALL'ALTO" />
    <path d={PASS} fill="rgba(0,0,0,0.45)" stroke={W} strokeWidth={4} opacity={k(t, 0, 0.4)} />
    {tr.map((r, i) => trailPts(r.y, i).map(([x, y], j) => {
      const u = j / 45; if (u > (stage === 1 ? prog : 1)) return null;
      if (stage >= 2 && x > 430 && x < 640) return null;      // зона ползком — ладони и колени
      return <ellipse key={`${i}-${j}`} cx={x} cy={y} rx={9 * r.s} ry={4.5 * r.s} fill={r.kid && stage >= 6 ? RED : W} opacity={0.85} />;
    }))}
    {stage >= 2 && <g opacity={k(t, 0.3, 0.8)}>
      <rect x={430} y={cen(535) - 95} width={210} height={190} fill="none" stroke={RED} strokeWidth={3} strokeDasharray="10 8" />
      {Array.from({length: 14}, (_, j) => <circle key={j} cx={445 + (j % 7) * 28} cy={cen(445 + (j % 7) * 28) - 25 + Math.floor(j / 7) * 50 + (j % 2) * 10} r={7} fill={RED} />)}
      <Lab x={535} y={cen(535) - 115} s={24} c={W} a="middle">CARPONI</Lab></g>}
    {stage >= 3 && <g opacity={k(t, 0.3, 0.8)}>{[700, 880, 1010, 1180].map((x) => [x, cen(x) - 112]).map(([x, y], i) => <path key={i} d={`M${x} ${y} l40 -14 M${x + 6} ${y + 10} l36 -12`} stroke="#000" strokeWidth={8} strokeLinecap="round" />)}
      <Lab x={900} y={cen(900) - 150} s={24} c={W} a="middle">TORCE SULLE PARETI</Lab></g>}
    {stage >= 4 && <g opacity={k(t, 0.3, 0.8)} transform={`translate(0 ${cen(1460) - 500})`}><circle cx={1460} cy={440} r={34} fill="none" stroke={W} strokeWidth={4} />
      {[[1420, 410], [1500, 420], [1440, 480], [1490, 470], [1470, 400]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill={RED} />)}
      <Lab x={1460} y={340} s={24} c={W} a="middle">PALLINE DI ARGILLA</Lab></g>}
    {stage >= 5 && <g opacity={k(t, 0.3, 0.8)} transform={`translate(1280 ${cen(1280) + 70})`}>
      <path d="M0 0 C-10 -30 -6 -60 4 -62 C10 -62 12 -40 12 -24 C14 -50 18 -78 28 -78 C38 -76 34 -44 32 -22 C38 -46 46 -64 54 -60 C62 -56 54 -30 48 -12 C56 -30 66 -38 72 -32 C78 -26 64 -4 52 14 C40 34 10 30 0 0 Z" fill={RED} />
      <Lab x={40} y={110} s={22} c={W} a="middle">MANO DI BAMBINO</Lab></g>}
    {stage >= 6 && <Chip x={150} y={960} text="UNA FAMIGLIA · NON CACCIATORI" o={k(t, 0.5, 0.8)} />}
  </g>;
};

/* ===== разрыв во времени: медведи и дети ===== */
export const GapTime: React.FC<SP> = ({t}) => {
  const X0 = 220, X1 = 1700, Y = 600, xOf = (y: number) => X0 + ((40000 - y) / 32000) * (X1 - X0);
  const a = xOf(24000), b = xOf(14000), g = k(t, 1.4, 2.4, Easing.inOut(Easing.cubic));
  return <g><IBg /><Head t={t} text="QUANDO ENTRARONO I BAMBINI" />
    <Draw d={`M ${X0} ${Y} L ${X1} ${Y}`} p={k(t, 0.1, 0.8)} c={LINE} w={3} />
    <g opacity={k(t, 0.5, 0.8)}><circle cx={a} cy={Y} r={14} fill={RED} /><Num x={a} y={Y - 60} s={60} a="middle">24.000</Num><Lab x={a} y={Y - 140} s={22} c={W} a="middle">ULTIMI ORSI DELLE CAVERNE</Lab></g>
    <g opacity={k(t, 0.9, 1.2)}><circle cx={b} cy={Y} r={14} fill={W} /><Num x={b} y={Y - 60} s={60} a="middle">14.000</Num><Lab x={b} y={Y - 140} s={22} c={W} a="middle">I BAMBINI NELLA BÀSURA</Lab></g>
    <rect x={a} y={Y + 40} width={(b - a) * g} height={30} fill={RED} />
    <Num x={(a + b) / 2} y={Y + 170} s={90} a="middle" o={k(t, 2.2, 2.5)}>10.000<tspan fontSize={40} fill={RED}> anni</tspan></Num>
    <Lab x={X1} y={Y + 300} s={22} a="end">ANNI FA</Lab>
  </g>;
};

/* ===== медленный спад численности ===== */
export const PopDecline: React.FC<SP & {title?: string}> = ({t, title}) => {
  const pts = Array.from({length: 60}, (_, i) => { const u = i / 59; return [220 + u * 1460, 360 + 420 * Math.pow(u, 1.6) + 30 * Math.sin(u * 19) * (1 - u)] as [number, number]; });
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
  return <g><IBg /><Head t={t} text={title ?? 'UN DECLINO LENTO'} />
    <line x1={220} y1={800} x2={1700} y2={800} stroke={LINE} strokeWidth={3} />
    <Draw d={d} p={k(t, 0.2, 3.0, Easing.inOut(Easing.quad))} c={RED} w={6} />
    <Lab x={220} y={850} s={22}>MIGLIAIA DI ANNI</Lab><Lab x={1700} y={850} s={22} a="end" c={W}>24.000 ANNI FA</Lab>
  </g>;
};

/* ===== специалист и универсал ===== */
export const SpecGen: React.FC<SP> = ({t}) => (
  <g><IBg /><Head t={t} text="LO SPECIALISTA E CHI SI ADATTA" />
    <BearSil x={600} gy={760} h={1.3} pxm={300} o={0.5 * k(t, 0.1, 0.5)} id="sg1" />
    <BearSil x={1350} gy={760} h={0.95} pxm={300} o={k(t, 0.6, 1.0)} id="sg2" />
    <Lab x={600} y={830} s={26} a="middle" o={k(t, 0.1, 0.5)}>ORSO DELLE CAVERNE · SOLO PIANTE</Lab>
    <Lab x={1350} y={830} s={26} c={W} a="middle" o={k(t, 0.6, 1.0)}>ORSO BRUNO · DI TUTTO</Lab>
    <g opacity={k(t, 1.2, 1.5)}><line x1={530} y1={380} x2={670} y2={520} stroke={RED} strokeWidth={10} /><line x1={670} y1={380} x2={530} y2={520} stroke={RED} strokeWidth={10} /></g>
    <Chip x={1200} y={960} text="SOPRAVVIVE" o={k(t, 1.6, 1.9)} />
  </g>
);

/* ===== наскальные медведи (Chauvet): каменная стена в свете факела, контуры охрой и углём «прорисовываются» ===== */
const Charcoal: React.FC<{id: string; col: string; r: number; seed: number}> = ({id, col, r, seed}) => (
  <filter id={id} x="-15%" y="-15%" width="130%" height="130%">
    <feMorphology in="SourceAlpha" operator="dilate" radius={r} result="d" />
    <feComposite in="d" in2="SourceAlpha" operator="out" result="edge" />
    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={seed} result="n" />
    <feDisplacementMap in="edge" in2="n" scale={r * 2.2} xChannelSelector="R" yChannelSelector="G" result="e2" />
    <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={1} seed={seed + 5} result="gr" />
    <feComposite in="e2" in2="gr" operator="arithmetic" k1={1.9} k2={0} k3={0} k4={0} result="g" />
    <feFlood floodColor={col} /><feComposite in2="g" operator="in" result="line" />
    <feFlood floodColor={col} floodOpacity={0.08} /><feComposite in2="SourceAlpha" operator="in" result="wash" />
    <feMerge><feMergeNode in="wash" /><feMergeNode in="line" /></feMerge>
  </filter>
);
export const OchreBears: React.FC<SP> = ({t}) => {
  const fl = 0.9 + 0.06 * Math.sin(t * 9.1) + 0.04 * Math.sin(t * 23.7 + 1);
  const B = [{x: 640, y: 800, sc: 0.6, at: 0.3, col: '#2a1a12', id: 'chc-a', seed: 3}, {x: 1360, y: 900, sc: 0.48, at: 1.4, col: '#8e2a17', id: 'chc-b', seed: 9}];
  return <g>
    <defs>
      <filter id="chv-wall" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.007" numOctaves={5} seed={11} result="n" />
        <feDiffuseLighting in="n" surfaceScale={7} lightingColor="#f0d2a8" result="l"><feDistantLight azimuth={215} elevation={42} /></feDiffuseLighting>
        <feComposite in="l" in2="SourceGraphic" operator="arithmetic" k1={1.15} k2={0} k3={0} k4={0} />
      </filter>
      <radialGradient id="chv-torch" cx="0.22" cy="0.55" r="0.85"><stop offset="0" stopColor="#ffb15a" stopOpacity={0} /><stop offset="0.55" stopColor="#1a0d06" stopOpacity={0.35} /><stop offset="1" stopColor="#080402" stopOpacity={0.92} /></radialGradient>
      {B.map((b) => <Charcoal key={b.id} id={b.id} col={b.col} r={15} seed={b.seed} />)}
      <linearGradient id="chv-fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="0.82" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
      {B.map((b) => <mask key={b.id} id={b.id + '-c'} maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={1080}><rect x={b.x - 760 * b.sc} y={0} width={1 + 1900 * b.sc * k(t, b.at, b.at + 1.6, Easing.inOut(Easing.quad))} height={1080} fill="url(#chv-fade)" /></mask>)}
    </defs>
    <rect width={1920} height={1080} fill="#a88460" filter="url(#chv-wall)" />
    {B.map((b) => <g key={b.id} mask={`url(#${b.id}-c)`} opacity={0.88}>
      <g filter={`url(#${b.id})`}><g transform={`translate(${b.x} ${b.y}) scale(${b.sc}) translate(-70 0)`}><Quad sp={CAVE_BEAR} p={bearPose(b.at > 1 ? 12 : 0)} id={b.id + 'q'} /></g></g>
    </g>)}
    <rect width={1920} height={1080} fill="url(#chv-torch)" opacity={fl} />
    <Head t={t} text="CHAUVET · ORSI DIPINTI SULLE PARETI" />
  </g>;
};
