// Кинематографичные компоненты, эффекты и кастомная инфографика для выпуска №2 (Arctodus simus).
import React from 'react';
import {Easing, interpolate, random} from 'remotion';
import {P, k01, pop, BG, Grade, Fog, Tag, INK, SW, FONT} from './scenes';
import {Soarers} from './bgs_new';

/* Тень на земле под персонажем (чтобы лапы стояли на поверхности) */
export const Shadow: React.FC<{x: number; y: number; rx?: number; ry?: number; op?: number}> = ({
  x, y, rx = 180, ry = 20, op = 0.34,
}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#140c08" opacity={op} />;

/* Лёгкий снег / снежная пыль на ветру (для Берингии B1 и ледника B2) */
export const Snow: React.FC<{f: number; n?: number; op?: number}> = ({f, n = 36, op = 0.55}) => (
  <g opacity={op}>
    {Array.from({length: n}, (_, i) => {
      const spd = 1.4 + random(`sn_s${i}`) * 2.2;
      const x = ((random(`sn_x${i}`) * 2200 - f * spd * 2.4) % 2100 + 2100) % 2100 - 90;
      const y = ((random(`sn_y${i}`) * 1200 + f * spd * 1.3) % 1160 + 1160) % 1160 - 40;
      const r = 2.2 + random(`sn_r${i}`) * 3.2;
      return <circle key={i} cx={x} cy={y} r={r} fill="#fff9ef" opacity={0.45 + random(`sn_o${i}`) * 0.45} />;
    })}
  </g>
);

/* Плавающие золотые пылинки в луче света (пещера B3, прерия B4) */
export const DustMotes: React.FC<{f: number; n?: number}> = ({f, n = 28}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const x0 = 260 + random(`dm_x${i}`) * 1400;
      const y0 = 120 + random(`dm_y${i}`) * 840;
      const dx = Math.sin(f / 32 + i * 1.7) * 28;
      const dy = Math.cos(f / 40 + i * 2.1) * 22;
      const r = 2.5 + random(`dm_r${i}`) * 3.5;
      return <circle key={i} cx={x0 + dx} cy={y0 + dy} r={r} fill="#ffe6a8" opacity={0.28 + 0.3 * Math.sin(f / 18 + i)} />;
    })}
  </g>
);

/* Живая кинематографичная сцена с плавным зумом/панорамой и атмосферой */
export const CineStage: React.FC<
  P & {
    bg: string;
    grade?: 'golden' | 'warm' | 'night' | 'fresh' | 'dusty';
    zoom?: [number, number];
    panX?: [number, number];
    panY?: [number, number];
    cx?: number;
    cy?: number;
    shake?: number;
    snow?: boolean;
    dust?: boolean;
    birds?: boolean;
    mist?: number;
    dim?: number;
    children?: React.ReactNode;
  }
> = ({
  t, f, d, bg, grade = 'golden', zoom = [1.0, 1.05], panX = [0, 0], panY = [0, 0],
  cx = 960, cy = 540, shake = 0, snow = false, dust = false, birds = false, mist = 0, dim = 0, children,
}) => {
  const prog = k01(t, 0, Math.max(d, 0.5), Easing.inOut(Easing.sin));
  const s = Math.max(1.0, zoom[0] + (zoom[1] - zoom[0]) * prog);
  const px = panX[0] + (panX[1] - panX[0]) * prog;
  const py = panY[0] + (panY[1] - panY[0]) * prog;
  const shkX = shake > 0 ? Math.sin(f * 2.7) * shake * 10 : 0;
  const shkY = shake > 0 ? Math.cos(f * 3.3) * shake * 7 : 0;
  const hw = 960 / s;
  const hh = 540 / s;
  const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const fcx = cl(cx + px, hw, 1920 - hw);
  const fcy = cl(cy + py, hh, 1080 - hh);

  return (
    <g>
      <g transform={`translate(${960 + shkX} ${540 + shkY}) scale(${s}) translate(${-fcx} ${-fcy})`}>
        <BG id={bg} dim={dim} />
        {birds && <Soarers f={f} x={1360} y={160} r={140} s={0.55} c="#4a3830" />}
        {children}
      </g>
      {mist > 0 && <Fog f={f} id={`cm_${bg}`} y0={520} y1={1020} k={mist} />}
      {snow && <Snow f={f} />}
      {dust && <DustMotes f={f} />}
      <Grade id={`cg_${bg}`} g={grade} vig={0.42} f={f} />
    </g>
  );
};

/* Плоский векторный силуэт компактного авто (для сравнения «≈ 1.000 kg») */
export const CarIcon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={215} ry={16} fill="#140c08" opacity={0.35} />
    {/* кузов */}
    <path
      d="M-210 -24 C-214 -68 -194 -102 -152 -114 L-96 -178 C-78 -196 -46 -204 28 -204 C82 -204 114 -190 136 -166 L176 -112 C206 -104 222 -84 224 -52 L222 -24 Z"
      fill="#c95b42"
      stroke={INK}
      strokeWidth={7}
      strokeLinejoin="round"
    />
    {/* тень по низу кузова */}
    <path d="M-210 -52 L222 -52 L222 -24 L-210 -24 Z" fill="#a64631" />
    {/* стёкла */}
    <path d="M-126 -118 L-84 -174 C-72 -186 -48 -190 -8 -190 L-8 -118 Z" fill="#9bc0ce" stroke={INK} strokeWidth={5} />
    <path d="M12 -190 C68 -190 98 -180 116 -160 L150 -118 L12 -118 Z" fill="#9bc0ce" stroke={INK} strokeWidth={5} />
    {/* фара */}
    <rect x={196} y={-92} width={22} height={24} rx={6} fill="#ffe699" stroke={INK} strokeWidth={4} />
    {/* колёса */}
    {[-128, 128].map((wx) => (
      <g key={wx} transform={`translate(${wx} -24)`}>
        <circle r={42} fill="#2d2624" stroke={INK} strokeWidth={6} />
        <circle r={20} fill="#b8b0a4" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

/* Волны запаха, идущие по ветру к носу медведя */
export const ScentWaves: React.FC<{f: number; x: number; y: number; dir?: 1 | -1}> = ({f, x, y, dir = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
    {[0, 1, 2].map((i) => {
      const ph = ((f * 2.5 + i * 34) % 100) / 100;
      const ox = ph * 260;
      const op = Math.sin(ph * Math.PI) * 0.78;
      return (
        <path
          key={i}
          d={`M${ox} ${-26 + i * 24} Q${ox + 55} ${-48 + i * 24} ${ox + 110} ${-24 + i * 24} T${ox + 220} ${-24 + i * 24}`}
          fill="none"
          stroke="#ffe27a"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={op}
        />
      );
    })}
  </g>
);

/* Вертикальная линейка высоты с анимацией роста */
export const HeightRuler: React.FC<{t: number; x: number; yBot: number; yTop: number; label: string; color?: string}> = ({
  t, x, yBot, yTop, label, color = '#ffe27a',
}) => {
  const k = k01(t, 0.15, 1.1, Easing.out(Easing.cubic));
  const curY = yBot - (yBot - yTop) * k;
  return (
    <g>
      <line x1={x} y1={yBot} x2={x} y2={curY} stroke={color} strokeWidth={7} strokeLinecap="round" />
      <line x1={x - 20} y1={yBot} x2={x + 20} y2={yBot} stroke={color} strokeWidth={7} strokeLinecap="round" />
      <line x1={x - 20} y1={curY} x2={x + 20} y2={curY} stroke={color} strokeWidth={7} strokeLinecap="round" />
      <Tag x={x + 36} y={(yBot + curY) / 2 + 12} text={label} t={t} at={0.45} size={52} c={color} anchor="start" />
    </g>
  );
};

/* Анимированный спидометр (50–60 KM/H) */
export const Speedometer: React.FC<{t: number; x: number; y: number; label?: string}> = ({t, x, y, label = '50–60 KM/H'}) => {
  const k = k01(t, 0.15, 1.3, Easing.out(Easing.cubic));
  const ang = -120 + k * 185;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={160} fill="#182028" stroke={INK} strokeWidth={10} />
      <path d="M-125 60 A140 140 0 1 1 125 60" fill="none" stroke="#3a4c5c" strokeWidth={18} strokeLinecap="round" />
      <path d="M-125 60 A140 140 0 0 1 110 -80" fill="none" stroke="#ff7e47" strokeWidth={18} strokeLinecap="round" opacity={0.85} />
      <g transform={`rotate(${ang})`}>
        <path d="M-8 14 L0 -126 L8 14 Z" fill="#ffe27a" stroke={INK} strokeWidth={3} />
      </g>
      <circle r={18} fill="#ffe27a" stroke={INK} strokeWidth={5} />
      <Tag x={0} y={108} text={label} t={t} at={0.3} size={40} c="#ffe27a" />
    </g>
  );
};

/* Стильная карточка выбора (SCELTA 1 / 2 / 3) */
export const ChoiceCard: React.FC<{t: number; num: string; title: string; color: string; icon: 'x' | 'warn' | 'check'}> = ({
  t, num, title, color, icon,
}) => {
  const s = pop(t, 0.05, 0.35);
  return (
    <g transform={`translate(960 540) scale(${s})`}>
      <rect x={-460} y={-210} width={920} height={420} rx={30} fill="#1a1512" fillOpacity={0.9} stroke={color} strokeWidth={10} />
      <text x={0} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={color} letterSpacing={4}>{num}</text>
      <text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={78} fill="#fff6e0">{title}</text>
      <g transform="translate(0 120)">
        {icon === 'x' && <path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={color} strokeWidth={14} strokeLinecap="round" />}
        {icon === 'warn' && <><path d="M0 -42 L42 32 L-42 32 Z" fill="none" stroke={color} strokeWidth={10} strokeLinejoin="round" /><line x1={0} y1={-14} x2={0} y2={8} stroke={color} strokeWidth={9} strokeLinecap="round" /><circle cx={0} cy={20} r={5} fill={color} /></>}
        {icon === 'check' && <path d="M-36 4 L-8 32 L42 -26" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    </g>
  );
};

/* Карточки сравнения диеты (Север vs Юг) */
export const DietCompare: React.FC<{t: number}> = ({t}) => (
  <g>
    <g transform={`translate(520 560) scale(${pop(t, 0.1)})`}>
      <rect x={-320} y={-210} width={640} height={420} rx={24} fill="#1e2830" fillOpacity={0.9} stroke="#7cc6e8" strokeWidth={8} />
      <text x={0} y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#7cc6e8">NORD · ALASKA</text>
      <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={88} fill="#ffe27a">CARNE</text>
      <text x={0} y={96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#e8dcc4">CARCASSE &amp; OSSA</text>
    </g>
    <g transform={`translate(1400 560) scale(${pop(t, 0.55)})`}>
      <rect x={-320} y={-210} width={640} height={420} rx={24} fill="#242a1e" fillOpacity={0.9} stroke="#9ef0b0" strokeWidth={8} />
      <text x={0} y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#9ef0b0">SUD · PRATERIE</text>
      <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#ffe27a">ONNIVORO</text>
      <text x={0} y={96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#e8dcc4">CARNE, PIANTE &amp; BACCHE</text>
    </g>
  </g>
);
