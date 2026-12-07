// Атмосферные эффекты для мультяшных роликов (26.11, с ролика 4): туман, дымка, снег, дождь, огонь и искры,
// пылинки в луче, солнечные лучи, дым, светлячки, листья, рассвет, мягкий «грейд», зерно бумаги, размытие дали.
// Всё детерминировано по кадру f и зерну id (random из remotion), без ключевых кадров — просто кладём слоем в сцену.
// Правило: эффект живёт сам, камера и фон стоят (см. память «no slow drift»); движение только у частиц/тумана.
import React from 'react';
import {random} from 'remotion';

const r = (s: string) => random(s);
const wrap = (v: number, a: number, b: number) => a + ((((v - a) % (b - a)) + (b - a)) % (b - a));

/* ---------- туман: мягкие полосы, медленно плывут в разные стороны ---------- */
export const Fog: React.FC<{f: number; id: string; y0?: number; y1?: number; c?: string; k?: number; n?: number; speed?: number}> = ({f, id, y0 = 500, y1 = 1000, c = '#ffffff', k = 0.35, n = 7, speed = 0.25}) => (
  <g>
    <defs><filter id={`${id}fb`} x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation={38} /></filter></defs>
    <g filter={`url(#${id}fb)`}>
      {Array.from({length: n}, (_, i) => {
        const y = y0 + (i / Math.max(1, n - 1)) * (y1 - y0), w = 700 + r(`${id}w${i}`) * 700, dir = i % 2 ? 1 : -1;
        const x = wrap(r(`${id}x${i}`) * 2600 + dir * f * speed * (0.6 + r(`${id}v${i}`)), -900, 2700);
        return <ellipse key={i} cx={x} cy={y} rx={w / 2} ry={40 + r(`${id}h${i}`) * 60} fill={c} opacity={k * (0.5 + 0.5 * r(`${id}o${i}`))} />;
      })}
    </g>
  </g>
);

/* ---------- дымка у земли/воды: ровный мягкий градиент + лёгкие волны ---------- */
export const GroundMist: React.FC<{f: number; id: string; y: number; h?: number; c?: string; k?: number}> = ({f, id, y, h = 220, c = '#ffffff', k = 0.45}) => (
  <g>
    <defs><linearGradient id={`${id}gm`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.5" stopColor={c} stopOpacity={k} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient></defs>
    <rect x={-200} y={y - h / 2 + Math.sin(f / 70) * 6} width={2400} height={h} fill={`url(#${id}gm)`} />
  </g>
);

/* ---------- воздушная перспектива: дальние планы бледнеют в цвет неба ---------- */
export const Haze: React.FC<{id: string; y0: number; y1: number; c: string; k?: number}> = ({id, y0, y1, c, k = 0.5}) => (
  <g>
    <defs><linearGradient id={`${id}hz`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.65" stopColor={c} stopOpacity={k} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient></defs>
    <rect x={-200} y={y0} width={2400} height={y1 - y0} fill={`url(#${id}hz)`} />
  </g>
);

/* ---------- размытие дали (глубина резкости): оборачиваем дальний план ---------- */
export const Far: React.FC<{id: string; blur?: number; children: React.ReactNode}> = ({id, blur = 2.2, children}) => (
  <g><defs><filter id={`${id}df`} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={blur} /></filter></defs><g filter={`url(#${id}df)`}>{children}</g></g>
);

/* ---------- снег: три слоя глубины, покачивание ---------- */
export const Snow: React.FC<{f: number; id: string; n?: number; speed?: number; wind?: number; c?: string}> = ({f, id, n = 140, speed = 1.6, wind = 0.4, c = '#ffffff'}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const z = r(`${id}z${i}`), s = 0.4 + z * 1.2;
      const y = wrap(r(`${id}y${i}`) * 1200 + f * speed * s * 2, -40, 1120);
      const x = wrap(r(`${id}x${i}`) * 2100 + f * wind * s + Math.sin(f / 30 + i) * 14 * s, -60, 1980);
      return <circle key={i} cx={x} cy={y} r={2 + s * 3.4} fill={c} opacity={0.45 + z * 0.5} />;
    })}
  </g>
);

/* ---------- дождь: косые штрихи + круги на земле + лёгкое потемнение ---------- */
export const Rain: React.FC<{f: number; id: string; n?: number; ang?: number; groundY?: number; c?: string; dark?: number}> = ({f, id, n = 120, ang = 12, groundY = 1000, c = '#cfe0f0', dark = 0.18}) => {
  const dx = Math.tan((ang * Math.PI) / 180);
  return (
    <g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#1a2433" opacity={dark} />
      {Array.from({length: n}, (_, i) => {
        const z = r(`${id}z${i}`), sp = 26 + z * 22, len = 40 + z * 50;
        const y = wrap(r(`${id}y${i}`) * 1300 + f * sp, -100, 1200);
        const x = wrap(r(`${id}x${i}`) * 2200 + y * dx, -100, 2020);
        return <path key={i} d={`M ${x} ${y} l ${-len * dx} ${-len}`} stroke={c} strokeWidth={1.5 + z * 2} strokeLinecap="round" opacity={0.3 + z * 0.4} />;
      })}
      {Array.from({length: 18}, (_, i) => {
        const per = 18 + Math.floor(r(`${id}sp${i}`) * 14), k = ((f + i * 7) % per) / per;
        const x = r(`${id}sx${i}`) * 1920, y = groundY + r(`${id}sy${i}`) * 70;
        return <ellipse key={`s${i}`} cx={x} cy={y} rx={4 + k * 26} ry={1.5 + k * 7} fill="none" stroke={c} strokeWidth={2} opacity={0.6 * (1 - k)} />;
      })}
    </g>
  );
};

/* ---------- огонь: языки пламени с мерцанием + тёплое пятно ---------- */
export const Fire: React.FC<{f: number; id: string; x: number; y: number; s?: number; glow?: boolean}> = ({f, id, x, y, s = 1, glow = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow && <><defs><radialGradient id={`${id}fg`}><stop offset="0" stopColor="#ffcf6a" stopOpacity={0.55 + 0.1 * Math.sin(f / 3)} /><stop offset="1" stopColor="#ff8a2a" stopOpacity={0} /></radialGradient></defs><circle cx={0} cy={-60} r={330 + Math.sin(f / 4) * 14} fill={`url(#${id}fg)`} style={{mixBlendMode: 'screen'}} /></>}
    {[['#e8541e', 1, 0], ['#ff9a2a', 0.75, 1.3], ['#ffe27a', 0.45, 2.4]].map(([c, k, ph], j) => (
      <path key={j} d={`M ${-60 * (k as number)} 0 C ${-70 * (k as number)} ${-60 * (k as number)} ${-20 * (k as number) + Math.sin(f / 4 + (ph as number)) * 10} ${-110 * (k as number)} ${Math.sin(f / 5 + (ph as number)) * 14} ${-170 * (k as number) - Math.abs(Math.sin(f / 3 + (ph as number))) * 20} C ${24 * (k as number) + Math.sin(f / 4.5) * 8} ${-110 * (k as number)} ${70 * (k as number)} ${-60 * (k as number)} ${60 * (k as number)} 0 Z`} fill={c as string} />
    ))}
  </g>
);

/* ---------- искры/угольки: поднимаются и гаснут ---------- */
export const Embers: React.FC<{f: number; id: string; x: number; y: number; w?: number; h?: number; n?: number; c?: string}> = ({f, id, x, y, w = 160, h = 420, n = 26, c = '#ffb24a'}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: n}, (_, i) => {
      const per = 50 + Math.floor(r(`${id}p${i}`) * 60), k = ((f + r(`${id}o${i}`) * per) % per) / per;
      const px = x + (r(`${id}x${i}`) - 0.5) * w + Math.sin(k * 7 + i) * 26;
      return <circle key={i} cx={px} cy={y - k * h} r={2 + r(`${id}r${i}`) * 3} fill={c} opacity={(1 - k) * 0.9} />;
    })}
  </g>
);

/* ---------- пылинки в луче света ---------- */
export const DustMotes: React.FC<{f: number; id: string; x0: number; y0: number; x1: number; y1: number; n?: number; c?: string}> = ({f, id, x0, y0, x1, y1, n = 40, c = '#fff4d6'}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: n}, (_, i) => {
      const x = x0 + r(`${id}x${i}`) * (x1 - x0) + Math.sin(f / 40 + i * 1.7) * 18;
      const y = y0 + wrap(r(`${id}y${i}`) * (y1 - y0) + Math.cos(f / 55 + i) * 16 - f * 0.08, 0, y1 - y0);
      return <circle key={i} cx={x} cy={y} r={1.5 + r(`${id}r${i}`) * 2.5} fill={c} opacity={0.35 + 0.35 * Math.sin(f / 20 + i)} />;
    })}
  </g>
);

/* ---------- мягкие объёмные лучи (из окна, сквозь облака) ---------- */
export const SunBeams: React.FC<{f: number; id: string; x: number; y: number; ang: number; spread?: number; len?: number; n?: number; c?: string; k?: number; w?: number}> = ({f, id, x, y, ang, spread = 30, len = 1500, n = 5, c = '#fff1c4', k = 0.22, w = 120}) => (
  <g style={{mixBlendMode: 'screen'}}>
    <defs>
      <linearGradient id={`${id}sb`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={c} stopOpacity={k} /><stop offset="1" stopColor={c} stopOpacity={0} /></linearGradient>
      <filter id={`${id}sbf`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={14} /></filter>
    </defs>
    <g filter={`url(#${id}sbf)`}>
      {Array.from({length: n}, (_, i) => {
        const a = ang - spread / 2 + (i / Math.max(1, n - 1)) * spread, ww = w * (0.6 + r(`${id}w${i}`) * 0.8);
        const o = 0.6 + 0.4 * Math.sin(f / 45 + i * 1.9);
        return <path key={i} transform={`translate(${x} ${y}) rotate(${a})`} d={`M 0 ${-ww * 0.15} L ${len} ${-ww} L ${len} ${ww} L 0 ${ww * 0.15} Z`} fill={`url(#${id}sb)`} opacity={o} />;
      })}
    </g>
  </g>
);

/* ---------- дым из трубы / от свечи: клубы поднимаются, растут, тают ---------- */
export const Smoke: React.FC<{f: number; id: string; x: number; y: number; s?: number; c?: string; k?: number; n?: number; drift?: number}> = ({f, id, x, y, s = 1, c = '#e8e2d8', k = 0.45, n = 7, drift = 40}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><filter id={`${id}sm`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={8} /></filter></defs>
    <g filter={`url(#${id}sm)`}>
      {Array.from({length: n}, (_, i) => { const q = ((f + i * (90 / n)) % 90) / 90; return <circle key={i} cx={Math.sin(q * 5 + i) * 14 + q * drift} cy={-q * 260} r={14 + q * 46} fill={c} opacity={k * (1 - q) * Math.min(1, q * 6)} />; })}
    </g>
  </g>
);

/* ---------- светлячки (ночь у воды/в саду) ---------- */
export const Fireflies: React.FC<{f: number; id: string; x0?: number; y0?: number; x1?: number; y1?: number; n?: number}> = ({f, id, x0 = 0, y0 = 500, x1 = 1920, y1 = 1040, n = 22}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: n}, (_, i) => {
      const x = x0 + r(`${id}x${i}`) * (x1 - x0) + Math.sin(f / 50 + i * 2.3) * 40, y = y0 + r(`${id}y${i}`) * (y1 - y0) + Math.cos(f / 37 + i) * 24;
      const b = Math.max(0, Math.sin(f / 18 + i * 3.1));
      return <g key={i} opacity={b}><circle cx={x} cy={y} r={14} fill="#f6ff9a" opacity={0.25} /><circle cx={x} cy={y} r={3.5} fill="#fbffd0" /></g>;
    })}
  </g>
);

/* ---------- падающие листья / лепестки ---------- */
export const Leaves: React.FC<{f: number; id: string; n?: number; colors?: string[]}> = ({f, id, n = 16, colors = ['#d8892a', '#c8642a', '#e8b040']}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const s = 0.6 + r(`${id}s${i}`) * 0.8;
      const y = wrap(r(`${id}y${i}`) * 1200 + f * 1.4 * s, -40, 1120), x = wrap(r(`${id}x${i}`) * 2100 + f * 0.9 + Math.sin(f / 22 + i) * 40, -60, 1980);
      return <path key={i} transform={`translate(${x} ${y}) rotate(${f * 3 * (i % 2 ? 1 : -1) + i * 40}) scale(${s} ${s * Math.abs(Math.cos(f / 12 + i))})`} d="M 0 -12 C 9 -6 9 6 0 12 C -9 6 -9 -6 0 -12 Z" fill={colors[i % colors.length]} />;
    })}
  </g>
);

/* ---------- блики на воде ---------- */
export const WaterSparkle: React.FC<{f: number; id: string; x0?: number; x1?: number; y0: number; y1: number; n?: number; c?: string}> = ({f, id, x0 = 0, x1 = 1920, y0, y1, n = 30, c = '#ffffff'}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: n}, (_, i) => { const b = Math.max(0, Math.sin(f / 9 + i * 2.7)); const x = x0 + r(`${id}x${i}`) * (x1 - x0), y = y0 + r(`${id}y${i}`) * (y1 - y0); return <path key={i} d={`M ${x - 10 * b} ${y} L ${x + 10 * b} ${y} M ${x} ${y - 5 * b} L ${x} ${y + 5 * b}`} stroke={c} strokeWidth={2.5} strokeLinecap="round" opacity={b * 0.85} />; })}
  </g>
);

/* ---------- рассвет/закат: k 0→1 — небо светлеет, солнце поднимается, тёплое пятно растёт ---------- */
export const SunRise: React.FC<{id: string; k: number; x?: number; yFrom?: number; yTo?: number; horizon?: number}> = ({id, k, x = 1400, yFrom = 760, yTo = 420, horizon = 640}) => {
  const y = yFrom + (yTo - yFrom) * k;
  return (
    <g>
      <defs><radialGradient id={`${id}sr`}><stop offset="0" stopColor="#fff3c0" stopOpacity={0.9 * k} /><stop offset="0.35" stopColor="#ffb870" stopOpacity={0.5 * k} /><stop offset="1" stopColor="#ff8a5a" stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={900} fill={`url(#${id}sr)`} style={{mixBlendMode: 'screen'}} />
      <clipPath id={`${id}clip`}><rect x={-200} y={-200} width={2400} height={horizon + 200} /></clipPath>
      <g clipPath={`url(#${id}clip)`}><circle cx={x} cy={y} r={70} fill="#fff6d8" /></g>
    </g>
  );
};

/* ---------- мягкий световой «блум» на источнике (лампа, окно, костёр) ---------- */
export const Bloom: React.FC<{id: string; x: number; y: number; r?: number; c?: string; k?: number; f?: number; flick?: number}> = ({id, x, y, r: R = 160, c = '#ffd890', k = 0.7, f = 0, flick = 0}) => (
  <g style={{mixBlendMode: 'screen'}}>
    <defs><radialGradient id={`${id}bl`}><stop offset="0" stopColor={c} stopOpacity={k} /><stop offset="0.4" stopColor={c} stopOpacity={k * 0.35} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={R * (1 + flick * Math.sin(f / 3.3))} fill={`url(#${id}bl)`} />
  </g>
);

/* ---------- цветовой «грейд» кадра: настроение эпохи + мягкая виньетка + зерно бумаги ---------- */
export type GradeName = 'warm' | 'golden' | 'cool' | 'night' | 'dream' | 'dusty' | 'fresh';
const GRADES: Record<GradeName, [string, number, string, number]> = {
  // [тон сверху, сила, тон снизу, сила]
  warm: ['#ffcf8a', 0.10, '#7a3a1a', 0.10],
  golden: ['#ffd27a', 0.16, '#8a4a1a', 0.12],
  cool: ['#bfe0ff', 0.10, '#1a2a4a', 0.12],
  night: ['#4a5aa0', 0.14, '#05081a', 0.25],
  dream: ['#e0c8ff', 0.14, '#3a1a5a', 0.14],
  dusty: ['#f0d8a8', 0.16, '#6a4a2a', 0.14],
  fresh: ['#e8fff0', 0.08, '#1a3a2a', 0.08],
};
export const Grade: React.FC<{id: string; g: GradeName; vig?: number; grain?: boolean; f?: number}> = ({id, g, vig = 0.35, grain = true, f = 0}) => {
  const [t, kt, b, kb] = GRADES[g];
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${id}gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t} stopOpacity={kt} /><stop offset="0.55" stopColor={t} stopOpacity={0} /><stop offset="1" stopColor={b} stopOpacity={kb} /></linearGradient>
        <radialGradient id={`${id}vg`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#0a0508" stopOpacity={vig} /></radialGradient>
        {grain && <filter id={`${id}gn`} x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(f / 3) % 7} /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="linear" slope="0.05" /></feComponentTransfer></filter>}
      </defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill={`url(#${id}gr)`} style={{mixBlendMode: 'soft-light'}} />
      <rect x={-200} y={-200} width={2400} height={1500} fill={`url(#${id}gr)`} opacity={0.5} />
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#${id}vg)`} />
      {grain && <rect x={0} y={0} width={1920} height={1080} filter={`url(#${id}gn)`} />}
    </g>
  );
};

/* ---------- молния: редкая вспышка неба ---------- */
export const Lightning: React.FC<{f: number; at: number[]}> = ({f, at}) => {
  const k = Math.max(0, ...at.map((a) => (f >= a && f < a + 8 ? (f - a < 2 ? 1 : 1 - (f - a - 2) / 6) : 0)));
  return k > 0 ? <rect x={-200} y={-200} width={2400} height={1500} fill="#eaf2ff" opacity={0.45 * k} style={{mixBlendMode: 'screen'}} /> : null;
};

/* ---------- контактная тень под ногами/предметом: мягкое пятно вместо жёсткого эллипса ---------- */
export const SoftShadow: React.FC<{id: string; x: number; y: number; w: number; k?: number}> = ({id, x, y, w, k = 0.3}) => (
  <g><defs><radialGradient id={`${id}ss`}><stop offset="0" stopColor="#000" stopOpacity={k} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={w} ry={w * 0.18} fill={`url(#${id}ss)`} /></g>
);
