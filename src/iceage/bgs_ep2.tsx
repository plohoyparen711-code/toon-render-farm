// Проработанные 2.5D-локации для выпуска №2 (Arctodus simus) — художественный документальный стиль:
// плавные градиенты неба, светотеневые горные хребты со снежными кулуарами, многоярусные пушистые ели,
// слоистые скалы, галечные отмели, отражения в воде и богатый передний план (*FG) для параллакса.
import React from 'react';
import {smooth, Pt} from './views';
import {O, rnd, Tuft} from './bg_waterhole';

/* Атмосферное небо с плавным градиентом и мягким свечением горизонта */
const SkyGrad: React.FC<{id: string; stops: [string, string][]; sun?: {x: number; y: number; r: number; c: string; glow?: string}}> = ({
  id, stops, sun,
}) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        {stops.map(([off, c], i) => <stop key={i} offset={off} stopColor={c} />)}
      </linearGradient>
      {sun && (
        <radialGradient id={`${id}-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={sun.glow ?? sun.c} stopOpacity={0.75} />
          <stop offset="45%" stopColor={sun.glow ?? sun.c} stopOpacity={0.22} />
          <stop offset="100%" stopColor={sun.glow ?? sun.c} stopOpacity={0} />
        </radialGradient>
      )}
    </defs>
    <rect x={-180} y={-40} width={2280} height={820} fill={`url(#${id})`} />
    {sun && (
      <g>
        <circle cx={sun.x} cy={sun.y} r={sun.r * 4.5} fill={`url(#${id}-sun)`} />
        <circle cx={sun.x} cy={sun.y} r={sun.r} fill={sun.c} opacity={0.92} />
      </g>
    )}
  </g>
);

/* Объёмные многослойные облака с тёплой подсветкой */
const SoftCloud: React.FC<{x: number; y: number; w: number; c?: string; hi?: string; op?: number}> = ({
  x, y, w, c = '#dce3e8', hi = '#fff4e0', op = 0.72,
}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <path
      d={`M${-w * 0.5} 0 C${-w * 0.44} -26 ${-w * 0.22} -34 ${-w * 0.08} -20 C${w * 0.05} -46 ${w * 0.28} -42 ${w * 0.36} -16 C${w * 0.48} -18 ${w * 0.54} -4 ${w * 0.48} 8 L${-w * 0.46} 8 Z`}
      fill={c}
    />
    <path
      d={`M${-w * 0.44} 6 C${-w * 0.15} -2 ${w * 0.22} -2 ${w * 0.46} 6 L${w * 0.42} 10 L${-w * 0.42} 10 Z`}
      fill={hi}
      opacity={0.7}
    />
  </g>
);

/* Реалистичная горная гряда с освещённым/теневым склоном и снежными кулуарами */
const MountainRange: React.FC<{
  peaks: [number, number][];
  baseY: number;
  lit: string;
  shade: string;
  snow?: string;
  outline?: boolean;
}> = ({peaks, baseY, lit, shade, snow, outline = true}) => {
  const pts = [[-200, baseY], ...peaks, [2120, baseY]];
  const body = `M${pts.map((p) => p.join(' ')).join(' L')} L2120 ${baseY + 420} L-200 ${baseY + 420} Z`;
  return (
    <g>
      <path d={body} fill={lit} stroke={outline ? O : 'none'} strokeWidth={2.5} strokeLinejoin="round" />
      {/* теневой склон от каждой вершины */}
      {peaks.map(([px, py], i) => {
        const next = peaks[i + 1] ?? [2120, baseY];
        const midX = px + (next[0] - px) * 0.52;
        const midY = py + (next[1] - py) * 0.58 + 38;
        const r1 = (rnd(i * 13 + 3) - 0.5) * 45;
        return (
          <g key={i}>
            <path
              d={`M${px} ${py} L${px + 28 + r1 * 0.4} ${py + (baseY - py) * 0.45} L${px - 18} ${baseY + 20} L${midX} ${baseY + 20} L${midX} ${midY} Z`}
              fill={shade}
              opacity={0.62}
            />
            {snow && baseY - py > 95 && (
              <path
                d={`M${px} ${py} L${px - 38} ${py + 56} L${px - 12} ${py + 44} L${px + 6} ${py + 72} L${px + 24} ${py + 42} L${px + 48} ${py + 64} Z`}
                fill={snow}
                opacity={0.86}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/* Многоярусная пушистая ель/сосна с ветвями, снегом и тенью (не треугольники!) */
const DetailedPine: React.FC<{
  x: number;
  y: number;
  s: number;
  c?: string;
  cs?: string;
  snow?: boolean;
  shadow?: boolean;
}> = ({x, y, s, c = '#2b4238', cs = '#1c2d26', snow = false, shadow = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {shadow && <ellipse cx={8} cy={4} rx={58} ry={12} fill="#18120c" opacity={0.24} />}
    {/* ствол с фактурой */}
    <path d="M-9 0 L-7 -68 L7 -68 L10 0 Z" fill="#4b3628" stroke={O} strokeWidth={2.6} />
    <path d="M1 -68 L7 -68 L10 0 L2 0 Z" fill="#36251b" opacity={0.7} />
    {/* 6 асимметричных рваных ярусов хвои */}
    {[
      [84, -36, -108],
      [74, -82, -152],
      [62, -126, -192],
      [49, -168, -228],
      [36, -206, -258],
      [22, -240, -286],
    ].map(([w, yb, yt], i) => {
      const d =
        `M0 ${yt} C${w * 0.28} ${yt + (yb - yt) * 0.45} ${w * 0.65} ${yb - 16} ${w} ${yb} ` +
        `Q${w * 0.68} ${yb + 10} ${w * 0.44} ${yb - 4} Q${w * 0.22} ${yb + 12} 0 ${yb + 2} ` +
        `Q${-w * 0.24} ${yb + 11} ${-w * 0.46} ${yb - 3} Q${-w * 0.72} ${yb + 10} ${-w} ${yb} ` +
        `C${-w * 0.62} ${yb - 16} ${-w * 0.26} ${yt + (yb - yt) * 0.45} 0 ${yt} Z`;
      return (
        <g key={i}>
          <path d={d} fill={c} stroke={O} strokeWidth={2.4} strokeLinejoin="round" />
          {/* теневая половина яруса */}
          <path
            d={`M0 ${yt} C${-w * 0.26} ${yt + (yb - yt) * 0.45} ${-w * 0.62} ${yb - 16} ${-w} ${yb} Q${-w * 0.55} ${yb + 8} -6 ${yb + 2} L2 ${yt + 12} Z`}
            fill={cs}
            opacity={0.62}
          />
          {snow && (
            <path
              d={`M0 ${yt} C${w * 0.22} ${yt + 14} ${w * 0.46} ${yt + 26} ${w * 0.66} ${(yb + yt) * 0.55} Q${w * 0.32} ${(yb + yt) * 0.55 + 10} 0 ${(yb + yt) * 0.52 + 4} Q${-w * 0.28} ${(yb + yt) * 0.55 + 10} ${-w * 0.52} ${(yb + yt) * 0.55} C${-w * 0.34} ${yt + 24} ${-w * 0.16} ${yt + 14} 0 ${yt} Z`}
              fill="#e6eef3"
              opacity={0.88}
            />
          )}
        </g>
      );
    })}
  </g>
);

/* Слоистый валун с трещинами, тенью и снежной шапкой */
const Boulder: React.FC<{x: number; y: number; w: number; h: number; c?: string; cs?: string; snow?: boolean}> = ({
  x, y, w, h, c = '#786d60', cs = '#544b42', snow = false,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={4} cy={4} rx={w * 0.54} ry={h * 0.16} fill="#18120c" opacity={0.28} />
    <path
      d={`M${-w * 0.5} 0 C${-w * 0.48} ${-h * 0.45} ${-w * 0.34} ${-h * 0.84} ${-w * 0.12} ${-h * 0.96} L${w * 0.16} ${-h} C${w * 0.36} ${-h * 0.85} ${w * 0.48} ${-h * 0.46} ${w * 0.5} 0 Z`}
      fill={c}
      stroke={O}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <path
      d={`M${w * 0.08} ${-h * 0.98} L${w * 0.2} ${-h * 0.52} L${w * 0.04} 0 L${w * 0.5} 0 C${w * 0.48} ${-h * 0.46} ${w * 0.36} ${-h * 0.85} ${w * 0.16} ${-h} Z`}
      fill={cs}
      opacity={0.68}
    />
    <path d={`M${-w * 0.25} ${-h * 0.45} L${w * 0.08} ${-h * 0.36}`} stroke={O} strokeWidth={2} opacity={0.45} />
    {snow && (
      <path
        d={`M${-w * 0.32} ${-h * 0.72} C${-w * 0.18} ${-h * 0.95} ${w * 0.12} ${-h * 1.02} ${w * 0.34} ${-h * 0.78} Q${w * 0.14} ${-h * 0.62} ${-w * 0.04} ${-h * 0.68} Q${-w * 0.22} ${-h * 0.58} ${-w * 0.32} ${-h * 0.72} Z`}
        fill="#e7eef2"
        stroke={O}
        strokeWidth={1.8}
      />
    )}
  </g>
);

/* Сухой степной куст с веточками */
const Shrub: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#5a452c'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeLinecap="round" fill="none">
    <path d="M0 0 Q-14 -34 -38 -52 M-16 -24 L-44 -28 M0 0 Q4 -42 12 -64 M4 -32 L26 -46 M0 0 Q22 -28 46 -40 M18 -18 L38 -16" strokeWidth={3.5} />
    <path d="M-4 0 Q-26 -18 -46 -12 M6 0 Q30 -16 48 -8" strokeWidth={2.5} opacity={0.8} />
  </g>
);

/* ===== 0. Главная локация: Ледниковая степь Берингии / Аляска (dusk | day) ===== */
export const BeringiaBG: React.FC<{mood?: 'dusk' | 'day'}> = ({mood = 'dusk'}) => {
  const dusk = mood === 'dusk';
  const snowC = dusk ? '#e6ded4' : '#eaf1f5';
  return (
    <g>
      <SkyGrad
        id={`ber-sky-${mood}`}
        stops={
          dusk
            ? [['0%', '#4d5d78'], ['34%', '#8b7b86'], ['65%', '#d49a74'], ['100%', '#f4cfa0']]
            : [['0%', '#6e96b5'], ['40%', '#9ebbd0'], ['75%', '#cfe0e8'], ['100%', '#eae8dc']]
        }
        sun={dusk ? {x: 1460, y: 310, r: 44, c: '#fff0c8', glow: '#f8b972'} : {x: 1520, y: 185, r: 34, c: '#fffce8', glow: '#ffffff'}}
      />
      <SoftCloud x={340} y={130} w={420} c={dusk ? '#b89ea0' : '#dce8ef'} hi={dusk ? '#f8cba0' : '#ffffff'} op={0.68} />
      <SoftCloud x={1180} y={95} w={520} c={dusk ? '#c8a496' : '#e4eef4'} hi={dusk ? '#ffe0b0' : '#ffffff'} op={0.62} />
      <SoftCloud x={1760} y={170} w={360} c={dusk ? '#b09296' : '#d6e4ec'} hi={dusk ? '#f5c290' : '#ffffff'} op={0.58} />

      {/* 3 гряды реалистичных гор со светотенью и воздушной дымкой */}
      <MountainRange
        peaks={[[80, 390], [320, 275], [560, 360], [880, 215], [1180, 315], [1480, 240], [1820, 305]]}
        baseY={540}
        lit={dusk ? '#7c8299' : '#859bb0'}
        shade={dusk ? '#555d75' : '#617990'}
        snow={snowC}
        outline={false}
      />
      <rect x={-180} y={440} width={2280} height={140} fill={dusk ? '#e6c2a0' : '#dde8ee'} opacity={0.28} />
      <MountainRange
        peaks={[[-20, 445], [260, 395], [580, 465], [960, 375], [1340, 445], [1680, 370], [1980, 435]]}
        baseY={600}
        lit={dusk ? '#887b7d' : '#7b8c98'}
        shade={dusk ? '#62565c' : '#586a76'}
        snow={snowC}
      />

      {/* далёкая долина, ледниковая река с галечными косами и отражениями */}
      <path d={smooth([[-180, 585], [440, 565], [980, 605], [1540, 575], [2100, 595], [2100, 1140], [-180, 1140]])} fill={dusk ? '#b3956c' : '#b2a376'} stroke={O} strokeWidth={3} />
      <path d="M-180 658 C280 622 680 698 1120 656 C1480 620 1780 682 2100 650 L2100 726 C1740 760 1420 692 1060 726 C620 766 260 695 -180 732 Z" fill={dusk ? '#6f92a6' : '#6c98b0'} stroke={O} strokeWidth={2.8} />
      {/* галечные отмели и блики на воде */}
      <ellipse cx={640} cy={692} rx={125} ry={16} fill="#9c8c76" stroke={O} strokeWidth={2} />
      <ellipse cx={1420} cy={676} rx={140} ry={15} fill="#9c8c76" stroke={O} strokeWidth={2} />
      <path d="M220 676 L370 676 M840 704 L1020 704 M1620 694 L1810 694" stroke={dusk ? '#f4d9b5' : '#d2e8f2'} strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />

      {/* дальний хвойный лес на противоположном берегу */}
      {[40, 130, 235, 345, 1380, 1485, 1595, 1710, 1830, 1930].map((x, i) => (
        <DetailedPine key={i} x={x} y={648 + (i % 3) * 10} s={0.34 + (i % 3) * 0.08} c={dusk ? '#30433a' : '#2d453b'} cs="#1c2a24" snow shadow={false} />
      ))}

      {/* игровая степь (средний и ближний план земли y = 740..1120) */}
      <defs>
        <linearGradient id={`ber-gnd-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={dusk ? '#ae8d60' : '#aba072'} />
          <stop offset="55%" stopColor={dusk ? '#95764c' : '#92875b'} />
          <stop offset="100%" stopColor={dusk ? '#775c3a' : '#766c48'} />
        </linearGradient>
      </defs>
      <path d={smooth([[-180, 745], [460, 722], [980, 756], [1520, 732], [2100, 752], [2100, 1150], [-180, 1150]])} fill={`url(#ber-gnd-${mood})`} stroke={O} strokeWidth={3.5} />
      {/* снежные языки и проталины с мягкими тенями */}
      <path d="M60 806 C320 784 620 802 820 842 C610 874 280 864 60 806 Z" fill={snowC} opacity={0.82} />
      <path d="M1110 788 C1390 766 1710 784 1940 828 C1680 860 1340 844 1110 788 Z" fill={snowC} opacity={0.8} />
      <path d="M460 936 C780 916 1160 924 1480 960 C1180 988 760 982 460 936 Z" fill={snowC} opacity={0.45} />

      <Boulder x={265} y={782} w={118} h={52} snow />
      <Boulder x={1685} y={796} w={142} h={60} snow />
      <Shrub x={340} y={794} s={0.85} />
      <Shrub x={1560} y={806} s={0.95} />
      {Array.from({length: 28}, (_, i) => (
        <Tuft key={i} x={-60 + rnd(i + 20) * 2040} y={765 + rnd(i + 21) * 185} h={13 + rnd(i) * 20} seed={i + 15} n={4} c="#634f2c" />
      ))}
    </g>
  );
};

export const BeringiaFG: React.FC<{mood?: 'dusk' | 'day'}> = ({mood = 'dusk'}) => {
  const snowC = mood === 'dusk' ? '#d4c9bc' : '#d8e4ea';
  return (
    <g>
      <path d="M-200 996 C90 964 380 1010 640 1068 L640 1180 L-200 1180 Z" fill={snowC} stroke={O} strokeWidth={3.5} />
      <path d="M1320 1068 C1580 1004 1850 968 2120 998 L2120 1180 L1320 1180 Z" fill={snowC} stroke={O} strokeWidth={3.5} />
      <Boulder x={85} y={1082} w={185} h={84} c="#5e5348" cs="#413830" snow />
      <Boulder x={1845} y={1085} w={200} h={88} c="#5e5348" cs="#413830" snow />
      <Shrub x={260} y={1045} s={1.25} c="#453420" />
      <Shrub x={1650} y={1050} s={1.3} c="#453420" />
      {[35, 165, 325, 470, 1470, 1610, 1765, 1900].map((x, i) => (
        <Tuft key={i} x={x} y={1058 + (i % 2) * 16} h={32 + (i % 3) * 12} seed={i + 200} n={5} c="#4d3b22" />
      ))}
    </g>
  );
};

/* ===== 1. Ночная тундра с северным сиянием ===== */
export const NightTundraBG: React.FC = () => (
  <g>
    <SkyGrad
      id="nt-sky"
      stops={[['0%', '#090f1d'], ['38%', '#132038'], ['72%', '#1f3452'], ['100%', '#2d4868']]}
      sun={{x: 1580, y: 145, r: 44, c: '#f6f2dc', glow: '#9ad6e6'}}
    />
    {Array.from({length: 75}, (_, i) => (
      <circle key={i} cx={rnd(i * 3 + 1) * 1920} cy={18 + rnd(i * 3 + 2) * 390} r={1.3 + rnd(i) * 2.1} fill="#fff8e0" opacity={0.35 + rnd(i + 9) * 0.6} />
    ))}
    {/* многослойное северное сияние с мягким градиентом */}
    <defs>
      <linearGradient id="aur-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7cf5c4" stopOpacity={0} />
        <stop offset="45%" stopColor="#5ee2b4" stopOpacity={0.36} />
        <stop offset="100%" stopColor="#2ca688" stopOpacity={0.05} />
      </linearGradient>
    </defs>
    <path d="M-160 260 C320 110 780 300 1260 155 C1580 70 1840 185 2100 130 L2100 320 C1660 360 1240 280 760 385 C340 285 -160 360 -160 260 Z" fill="url(#aur-g)" />
    <path d="M120 180 C560 75 1040 240 1540 115 C1760 75 1900 115 2100 100 L2100 220 C1580 265 1060 320 580 215 C360 180 220 220 120 180 Z" fill="url(#aur-g)" opacity={0.8} />

    <MountainRange
      peaks={[[60, 445], [380, 325], [740, 420], [1120, 285], [1480, 385], [1840, 310]]}
      baseY={575}
      lit="#3a4e6b"
      shade="#24334a"
      snow="#9eb6cc"
      outline={false}
    />
    <MountainRange
      peaks={[[-40, 520], [340, 465], [760, 525], [1220, 455], [1640, 505], [2020, 470]]}
      baseY={670}
      lit="#465c78"
      shade="#304258"
    />
    {/* хвойный лес на среднем плане */}
    {Array.from({length: 13}, (_, i) => (
      <DetailedPine key={i} x={30 + i * 160 + rnd(i + 5) * 35} y={718 + rnd(i + 8) * 30} s={0.48 + rnd(i + 2) * 0.28} c="#1f343a" cs="#142328" snow shadow={false} />
    ))}
    <defs>
      <linearGradient id="nt-snow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a8bdd0" />
        <stop offset="55%" stopColor="#8ba2b8" />
        <stop offset="100%" stopColor="#6c8399" />
      </linearGradient>
    </defs>
    <path d={smooth([[-180, 725], [420, 698], [960, 735], [1500, 708], [2100, 728], [2100, 1150], [-180, 1150]])} fill="url(#nt-snow)" stroke={O} strokeWidth={3.5} />
    <path d={smooth([[-180, 865], [480, 838], [1020, 878], [1560, 848], [2100, 868], [2100, 1150], [-180, 1150]])} fill="#768da4" opacity={0.55} />
    <Boulder x={320} y={795} w={110} h={48} c="#54667a" cs="#394758" snow />
    <Boulder x={1610} y={805} w={128} h={54} c="#54667a" cs="#394758" snow />
  </g>
);

export const NightTundraFG: React.FC = () => (
  <g>
    <DetailedPine x={60} y={1088} s={1.45} c="#142228" cs="#0c151a" snow shadow={false} />
    <DetailedPine x={1865} y={1095} s={1.38} c="#142228" cs="#0c151a" snow shadow={false} />
    <path d="M-200 1015 C160 982 480 1028 740 1088 L740 1180 L-200 1180 Z" fill="#687f96" stroke={O} strokeWidth={3.5} />
    <path d="M1240 1088 C1540 1018 1840 988 2120 1018 L2120 1180 L1240 1180 Z" fill="#687f96" stroke={O} strokeWidth={3.5} />
  </g>
);

/* ===== 2. Каньон Юкона на рассвете ===== */
export const YukonCanyonBG: React.FC = () => (
  <g>
    <SkyGrad
      id="yuk-sky"
      stops={[['0%', '#82a2ba'], ['38%', '#bcccd4'], ['70%', '#e7d4ba'], ['100%', '#f6cc96']]}
      sun={{x: 960, y: 365, r: 42, c: '#fff5d8', glow: '#f8cc88'}}
    />
    <SoftCloud x={340} y={115} w={360} c="#e4e6e4" hi="#fff3db" />
    <SoftCloud x={1520} y={95} w={420} c="#e0e2e2" hi="#fff0d4" />
    <MountainRange
      peaks={[[120, 395], [460, 290], [820, 385], [1160, 275], [1540, 355], [1860, 295]]}
      baseY={515}
      lit="#7d8ea0"
      shade="#5c6c7e"
      snow="#eaf0f2"
      outline={false}
    />
    {/* слоистые скалистые утёсы каньона слева и справа */}
    <path d="M-180 390 L420 455 L520 560 L660 725 L-180 785 Z" fill="#8b7660" stroke={O} strokeWidth={3.5} />
    <path d="M-180 480 L380 520 L560 735 L-180 785 Z" fill="#6f5d4b" opacity={0.62} />
    <path d="M120 440 L165 660 M280 465 L320 690" stroke={O} strokeWidth={2.5} opacity={0.45} />

    <path d="M2100 385 L1480 460 L1380 565 L1240 725 L2100 785 Z" fill="#7d6956" stroke={O} strokeWidth={3.5} />
    <path d="M2100 485 L1520 525 L1340 735 L2100 785 Z" fill="#605041" opacity={0.65} />
    <path d="M1640 455 L1595 680 M1800 430 L1760 660" stroke={O} strokeWidth={2.5} opacity={0.45} />

    {/* река Юкон с перекатами и бликами */}
    <defs>
      <linearGradient id="yuk-riv" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#89b4c6" />
        <stop offset="100%" stopColor="#58849a" />
      </linearGradient>
    </defs>
    <path d="M580 515 C740 538 1160 538 1320 515 L1560 825 L340 825 Z" fill="url(#yuk-riv)" stroke={O} strokeWidth={3} />
    <ellipse cx={840} cy={650} rx={115} ry={18} fill="#a4927a" stroke={O} strokeWidth={2} />
    <ellipse cx={1160} cy={718} rx={130} ry={18} fill="#96846d" stroke={O} strokeWidth={2} />
    <path d="M680 595 L880 595 M1030 665 L1250 665 M580 725 L820 725" stroke="#d8ecf2" strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />

    {/* ближний берег */}
    <defs>
      <linearGradient id="yuk-gnd" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#b09468" />
        <stop offset="100%" stopColor="#826844" />
      </linearGradient>
    </defs>
    <path d={smooth([[-180, 768], [460, 742], [960, 778], [1480, 752], [2100, 772], [2100, 1150], [-180, 1150]])} fill="url(#yuk-gnd)" stroke={O} strokeWidth={3.5} />
    <DetailedPine x={185} y={815} s={0.85} snow />
    <DetailedPine x={1735} y={820} s={0.92} snow />
    <Boulder x={410} y={815} w={95} h={40} />
    <Boulder x={1490} y={810} w={110} h={46} />
    {Array.from({length: 24}, (_, i) => <Tuft key={i} x={rnd(i + 40) * 1920} y={788 + rnd(i + 41) * 170} h={15 + rnd(i) * 22} seed={i + 90} n={4} c="#6d5b32" />)}
  </g>
);

export const YukonCanyonFG: React.FC = () => (
  <g>
    <Boulder x={100} y={1088} w={225} h={98} c="#665545" cs="#483b30" />
    <Boulder x={1825} y={1088} w={235} h={94} c="#665545" cs="#483b30" />
    <Shrub x={285} y={1060} s={1.15} c="#4e3e24" />
    <Shrub x={1620} y={1065} s={1.2} c="#4e3e24" />
    {[55, 215, 385, 1555, 1705, 1855].map((x, i) => (
      <Tuft key={i} x={x} y={1062 + (i % 2) * 16} h={34 + (i % 3) * 10} seed={i + 300} n={5} c="#534224" />
    ))}
  </g>
);

/* ===== 3. Пещера Riverbluff / Natural Trap Cave ===== */
export const BearCaveBG: React.FC<{claws?: boolean}> = ({claws = true}) => (
  <g>
    <defs>
      <linearGradient id="cave-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3c342e" />
        <stop offset="50%" stopColor="#584c42" />
        <stop offset="100%" stopColor="#3e352e" />
      </linearGradient>
      <linearGradient id="cave-beam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f5e2ba" stopOpacity={0.28} />
        <stop offset="100%" stopColor="#f5e2ba" stopOpacity={0.02} />
      </linearGradient>
    </defs>
    <rect x={-180} y={-40} width={2280} height={1180} fill="url(#cave-wall)" />
    {/* слои известняка с трещинами */}
    {[240, 390, 540, 690].map((y, i) => (
      <path key={i} d={`M-180 ${y} C420 ${y - 24 + i * 6} 1280 ${y + 26 - i * 5} 2100 ${y - 10}`} stroke="#2e2620" strokeWidth={4} fill="none" opacity={0.65} />
    ))}
    {/* луч света из верхнего провала */}
    <polygon points="780,-20 1160,-20 1480,960 520,960" fill="url(#cave-beam)" />
    {claws && (
      <g transform="translate(1285 215)" stroke="#201813" strokeWidth={9} strokeLinecap="round" opacity={0.9}>
        {[0, 32, 64, 96].map((dx, i) => (
          <path key={i} d={`M${dx} ${i * 12} Q${dx - 18} ${140 + i * 10} ${dx - 34} ${280 + i * 8}`} fill="none" />
        ))}
        {[0, 32, 64, 96].map((dx, i) => (
          <path key={'h' + i} d={`M${dx + 5} ${i * 12 + 4} Q${dx - 13} ${140 + i * 10} ${dx - 29} ${280 + i * 8}`} stroke="#9a8976" strokeWidth={2.5} fill="none" opacity={0.55} />
        ))}
      </g>
    )}
    <path d={smooth([[-180, 810], [460, 795], [960, 822], [1500, 800], [2100, 815], [2100, 1150], [-180, 1150]])} fill="#665a4e" stroke={O} strokeWidth={3.5} />
    <path d={smooth([[-180, 925], [520, 910], [1020, 940], [1540, 915], [2100, 930], [2100, 1150], [-180, 1150]])} fill="#4d433a" />
    <Boulder x={360} y={842} w={155} h={64} c="#584e44" cs="#3e352e" />
    <Boulder x={1560} y={852} w={175} h={70} c="#584e44" cs="#3e352e" />
  </g>
);

export const BearCaveFG: React.FC = () => (
  <g>
    <path d="M-200 -40 L2120 -40 L2120 1180 L1760 1180 C1820 820 1860 440 1740 160 C1420 55 500 55 180 160 C60 440 100 820 160 1180 L-200 1180 Z" fill="#1e1814" stroke={O} strokeWidth={5} />
    <Boulder x={180} y={1098} w={265} h={108} c="#302822" cs="#1c1612" />
    <Boulder x={1760} y={1098} w={255} h={100} c="#302822" cs="#1c1612" />
  </g>
);

/* ===== 4. Осенняя ягодная тайга ===== */
export const BerryTaigaBG: React.FC = () => (
  <g>
    <SkyGrad id="tai-sky" stops={[['0%', '#7ea6b8'], ['45%', '#b8ced4'], ['80%', '#dce0d0'], ['100%', '#efe5c6']]} />
    <SoftCloud x={520} y={105} w={360} /><SoftCloud x={1480} y={125} w={300} />
    <MountainRange peaks={[[100, 480], [540, 410], [1020, 470], [1540, 400], [1920, 455]]} baseY={620} lit="#7c8c78" shade="#5e6e5c" outline={false} />
    {Array.from({length: 11}, (_, i) => (
      <DetailedPine
        key={i}
        x={60 + i * 182}
        y={735 + rnd(i + 12) * 30}
        s={0.62 + rnd(i) * 0.34}
        c={i % 3 === 0 ? '#b67432' : '#35503c'}
        cs={i % 3 === 0 ? '#8c5522' : '#243829'}
        shadow={false}
      />
    ))}
    <defs>
      <linearGradient id="tai-gnd" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94904e" />
        <stop offset="100%" stopColor="#6c6a34" />
      </linearGradient>
    </defs>
    <path d={smooth([[-180, 740], [440, 720], [960, 750], [1480, 730], [2100, 750], [2100, 1150], [-180, 1150]])} fill="url(#tai-gnd)" stroke={O} strokeWidth={3.5} />
    <Boulder x={380} y={815} w={110} h={46} c="#767066" cs="#56524a" />
    <Boulder x={1540} y={820} w={120} h={50} c="#767066" cs="#56524a" />
  </g>
);

export const BerryTaigaFG: React.FC = () => (
  <g>
    {[[160, 1068, 1.25], [1740, 1072, 1.3]].map(([bx, by, bs], k) => (
      <g key={k} transform={`translate(${bx} ${by}) scale(${bs})`}>
        <ellipse cx={0} cy={-45} rx={150} ry={85} fill="#445a34" stroke={O} strokeWidth={3.5} />
        <ellipse cx={-60} cy={-65} rx={85} ry={58} fill="#536d3f" stroke={O} strokeWidth={3} />
        <ellipse cx={65} cy={-55} rx={90} ry={60} fill="#384c2a" stroke={O} strokeWidth={3} />
        {Array.from({length: 14}, (_, j) => (
          <circle key={j} cx={-105 + rnd(j + k * 20) * 210} cy={-95 + rnd(j + k * 20 + 7) * 85} r={6.5} fill="#d63b3b" stroke={O} strokeWidth={1.8} />
        ))}
      </g>
    ))}
  </g>
);

/* ===== 5. Облачный лес Анд ===== */
export const CloudForestBG: React.FC = () => (
  <g>
    <SkyGrad id="cf-sky" stops={[['0%', '#86aab6'], ['48%', '#b8cfd6'], ['100%', '#e8f0ef']]} />
    <MountainRange peaks={[[120, 380], [520, 240], [980, 360], [1460, 220], [1860, 330]]} baseY={560} lit="#5d7c78" shade="#435e5a" outline={false} />
    <rect x={-180} y={495} width={2280} height={95} fill="#eef6f5" opacity={0.45} />
    <MountainRange peaks={[[-20, 560], [420, 480], [920, 545], [1420, 470], [1940, 535]]} baseY={720} lit="#42624c" shade="#2f4a38" />
    <rect x={-180} y={640} width={2280} height={75} fill="#eef6f5" opacity={0.32} />
    <path d={smooth([[-180, 760], [460, 740], [960, 770], [1480, 750], [2100, 770], [2100, 1150], [-180, 1150]])} fill="#577848" stroke={O} strokeWidth={3.5} />
    <path d={smooth([[-180, 880], [500, 860], [1000, 895], [1500, 875], [2100, 890], [2100, 1150], [-180, 1150]])} fill="#446238" />
  </g>
);

export const CloudForestFG: React.FC = () => (
  <g>
    {[[70, 1098, 1.15], [1850, 1098, -1.15]].map(([fx, fy, fl], k) => (
      <g key={k} transform={`translate(${fx} ${fy}) scale(${fl} 1.15)`}>
        {[-35, -10, 18].map((a, j) => (
          <path key={j} d="M0 0 C40 -120 120 -190 240 -220 C160 -150 90 -80 28 0 Z" fill={j === 1 ? '#3a5c32' : '#2b4725'} stroke={O} strokeWidth={3.2} transform={`rotate(${a})`} />
        ))}
      </g>
    ))}
  </g>
);
