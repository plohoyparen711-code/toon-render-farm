// Новые фоны кодом (12-04, отзыв на v3: «больше разнообразия фонов, проработки сцен»).
// Стиль как у водопоя: тонкий тёмно-коричневый контур, ровная заливка + один тон тени, без градиентов.
import React from 'react';
import {smooth, Pt} from './views';
import {O, C, rnd, Cloud, Tree, Bush, Tuft, Reed} from './bg_waterhole';

const ridge = (y: number, amp: number, seed: number, n: number, jag = false): string => {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) pts.push([-60 + (2040 * i) / n, y - (jag ? (i % 2 ? 1 : 0.35) : 1) * (0.3 + rnd(seed + i) * 0.7) * amp]);
  const top = jag ? 'M' + pts.map((p) => p.join(' ')).join(' L') : smooth([[-60, y + 40], ...pts, [1980, y + 40]], false);
  return jag ? `${top} L1980 ${y + 600} L-60 ${y + 600} Z` : `${top} L1980 ${y + 600} L-60 ${y + 600} Z`;
};
const Bands: React.FC<{cols: string[]; ys: number[]}> = ({cols, ys}) => <g>{cols.map((c, i) => <rect key={i} x={0} y={ys[i]} width={1920} height={1080} fill={c} />)}</g>;
// маленький силуэт пасущегося зверя (бизон/лошадь) для дальних стад
const Grazer: React.FC<{x: number; y: number; s: number; k: number; c?: string}> = ({x, y, s, k, c = '#5a3e30'}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (k % 2 ? -1 : 1)} ${s})`}>
    {k % 3 === 0
      ? <path d="M-30 0 L-28 -18 C-36 -22 -38 -34 -26 -38 C-10 -46 14 -40 22 -30 C30 -30 36 -22 34 -12 L30 -10 L28 0 L22 0 L20 -12 L-16 -12 L-18 0 Z" fill={c} />
      : <path d="M-26 0 L-24 -16 C-24 -24 -8 -26 12 -24 L22 -36 L30 -34 L26 -20 L22 -14 L20 0 L15 0 L14 -12 L-14 -12 L-16 0 Z" fill={c} />}
  </g>
);
const Juniper: React.FC<{x: number; y: number; s: number; c?: string; cs?: string}> = ({x, y, s, c = '#4f5a3a', cs = '#3e4830'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-8 0 L-6 -40 L6 -40 L8 0 Z" fill={C.trunk} stroke={O} strokeWidth={3} />
    <path d={smooth([[-70, -30], [-80, -90], [-56, -150], [-30, -210], [0, -260], [28, -214], [56, -160], [78, -96], [66, -30], [0, -16]])} fill={c} stroke={O} strokeWidth={4} />
    <path d={smooth([[10, -240], [30, -200], [56, -150], [74, -96], [62, -34], [10, -22], [40, -80], [36, -160]])} fill={cs} />
  </g>
);
const Rock: React.FC<{x: number; y: number; w: number; h: number; c?: string; cs?: string}> = ({x, y, w, h, c = '#b0a090', cs = '#8f806f'}) => (
  <g>
    <path d={smooth([[x - w / 2, y], [x - w * 0.42, y - h * 0.6], [x - w * 0.1, y - h], [x + w * 0.3, y - h * 0.85], [x + w / 2, y - h * 0.2], [x + w / 2, y]])} fill={c} stroke={O} strokeWidth={3.5} />
    <path d={`M${x + w * 0.05} ${y - h * 0.9} C${x + w * 0.35} ${y - h * 0.7} ${x + w * 0.45} ${y - h * 0.3} ${x + w / 2} ${y} L${x} ${y} Z`} fill={cs} />
  </g>
);

/* ===== Долина Лос-Анджелеса 20 000 лет назад: вид с холма на закате, дальше горы, справа море ===== */
export const LABasinBG: React.FC = () => (
  <g>
    <Bands cols={['#e49a78', '#eeae84', '#f4c491', '#f8d7a0']} ys={[0, 120, 220, 300]} />
    <Cloud x={300} y={90} w={300} /><Cloud x={1200} y={60} w={360} /><Cloud x={1700} y={150} w={200} />
    <circle cx={1500} cy={300} r={70} fill={C.sun} stroke={O} strokeWidth={3} />
    {/* горы Сан-Габриэль со снежными шапками */}
    <path d={ridge(330, 150, 11, 14, true)} fill="#9b86a4" stroke={O} strokeWidth={3} />
    {[[1, 250], [3, 280], [5, 230], [9, 260], [11, 240]].map(([i, y], k) => { const x = -60 + (2040 * i) / 14; return <path key={k} d={`M${x - 34} ${y + 34} L${x} ${y - 4} L${x + 34} ${y + 34} L${x + 14} ${y + 26} L${x} ${y + 38} L${x - 14} ${y + 26} Z`} fill="#f3e8e0" stroke={O} strokeWidth={2} />; })}
    <path d={ridge(390, 60, 21, 10)} fill="#8a7092" stroke={O} strokeWidth={3} />
    {/* море справа у горизонта */}
    <path d="M1460 404 C1620 398 1800 400 1980 396 L1980 430 L1440 432 Z" fill="#7d9cb0" stroke={O} strokeWidth={2.5} />
    <path d="M1520 414 L1600 414 M1700 410 L1820 410" stroke="#b7c9d4" strokeWidth={3} strokeLinecap="round" />
    {/* равнина бассейна */}
    <path d="M-40 420 C500 410 1300 430 1980 424 L1980 1100 L-40 1100 Z" fill={C.plain} stroke={O} strokeWidth={3} />
    {[[450, 22], [500, 30], [570, 36]].map(([y, h], i) => <path key={i} d={`M-40 ${y} C500 ${y - 10} 1400 ${y + 10} 1980 ${y - 4} L1980 ${y + h} C1400 ${y + h + 10} 500 ${y + h - 6} -40 ${y + h} Z`} fill={C.plainHi} opacity={0.5} />)}
    {/* извилистая река к морю */}
    <path d="M200 640 C400 600 520 560 700 540 C900 520 1000 500 1200 470 C1320 452 1400 440 1470 420" stroke={O} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M200 640 C400 600 520 560 700 540 C900 520 1000 500 1200 470 C1320 452 1400 440 1470 420" stroke="#7d9cb0" strokeWidth={15} fill="none" strokeLinecap="round" />
    {/* рощи вдоль реки */}
    {Array.from({length: 14}, (_, i) => <Tree key={i} x={260 + i * 88 + rnd(i) * 30} y={600 - i * 12 + rnd(i + 3) * 18} s={0.16 + rnd(i + 7) * 0.06} seed={i * 3} />)}
    {/* блестящие асфальтовые лужи (будущая Ла-Брея) */}
    {[[820, 610, 60], [900, 628, 40], [760, 640, 30]].map(([x, y, w], i) => <g key={i}><ellipse cx={x} cy={y} rx={w} ry={w * 0.22} fill={C.tar} stroke={O} strokeWidth={2.5} /><path d={`M${x - w * 0.5} ${y - 2} L${x - w * 0.1} ${y - 2}`} stroke={C.tarHi} strokeWidth={3} strokeLinecap="round" /></g>)}
    {/* дальние стада */}
    {Array.from({length: 18}, (_, i) => <Grazer key={i} x={1060 + (i % 9) * 36 + rnd(i) * 20} y={560 + Math.floor(i / 9) * 22 + rnd(i + 4) * 8} s={0.38} k={i} />)}
    {Array.from({length: 10}, (_, i) => <Grazer key={'b' + i} x={360 + i * 30 + rnd(i + 30) * 16} y={700 + rnd(i + 31) * 14} s={0.5} k={i + 1} c="#6a4a34" />)}
    {Array.from({length: 120}, (_, i) => { const x = rnd(i * 3 + 70) * 1920, y = 450 + rnd(i * 3 + 71) * 330; return <Tuft key={i} x={x} y={y} h={6 + (y - 450) * 0.06} seed={i * 5} n={3} c={rnd(i) > 0.5 ? C.plainS : C.grass} />; })}
    {/* передний план: вершина холма, на которой «стоим» */}
    <path d={smooth([[-60, 860], [300, 820], [700, 830], [1100, 870], [1500, 850], [1980, 820], [1980, 1100], [-60, 1100]])} fill="#c99a52" stroke={O} strokeWidth={4} />
    <path d={smooth([[-60, 930], [400, 900], [900, 940], [1400, 920], [1980, 900], [1980, 1100], [-60, 1100]])} fill="#b8853c" />
    <Tree x={1700} y={900} s={1.15} seed={61} />
    <Rock x={420} y={900} w={160} h={70} /><Rock x={560} y={910} w={90} h={40} />
    {Array.from({length: 26}, (_, i) => <Tuft key={'f' + i} x={rnd(i + 500) * 1920} y={880 + rnd(i + 501) * 200} h={40 + rnd(i + 502) * 70} seed={i + 600} n={5} c={i % 3 ? C.grass : C.plainHi} />)}
    <Reed x={80} y={1100} h={240} lean={30} /><Reed x={140} y={1100} h={200} lean={-10} /><Reed x={1260} y={1100} h={180} lean={24} />
  </g>
);

/* ===== Дубово-можжевеловый лес на рассвете (засада): земля под зверем y ≈ 1000 ===== */
export const WoodlandBG: React.FC = () => (
  <g>
    <Bands cols={['#b9c9cf', '#cfd6cf', '#e2dcc8', '#efdcb8']} ys={[0, 200, 330, 430]} />
    {/* дальние ряды деревьев в дымке */}
    {[[520, '#a9b3ac', 0.42, 0], [600, '#94a098', 0.55, 40], [690, '#7f8b80', 0.7, 80]].map(([y, col, s, sd], k) => (
      <g key={k}>
        <rect x={0} y={Number(y) - 10} width={1920} height={600} fill={String(col)} />
        {Array.from({length: 16}, (_, i) => { const x = -40 + i * 130 + rnd(i + Number(sd)) * 60; return i % 3 === 0
          ? <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d={smooth([[-70, 0], [-60, -120], [0, -280], [60, -120], [70, 0]])} fill={String(col)} stroke={O} strokeWidth={3 / Number(s)} opacity={0.95} /></g>
          : <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[[-80, -140, 90], [0, -200, 110], [90, -140, 90], [0, -110, 100]].map(([bx, by, r], j) => <circle key={j} cx={bx} cy={by} r={r} fill={String(col)} stroke={O} strokeWidth={3 / Number(s)} />)}<rect x={-12} y={-90} width={24} height={90} fill={String(col)} /></g>; })}
      </g>
    ))}
    {/* лучи рассвета */}
    {[[600, 120], [900, 90], [1240, 140]].map(([x, w], i) => <path key={i} d={`M${x} 0 L${x + w} 0 L${x + w + 260} 1000 L${x + 160} 1000 Z`} fill="#fff3d6" opacity={0.18} />)}
    {/* земля: склон с опавшими листьями */}
    <path d={smooth([[-60, 820], [400, 800], [900, 830], [1400, 810], [1980, 830], [1980, 1100], [-60, 1100]])} fill="#a7854f" stroke={O} strokeWidth={3.5} />
    <path d={smooth([[-60, 900], [500, 880], [1000, 910], [1500, 890], [1980, 905], [1980, 1100], [-60, 1100]])} fill="#94733f" />
    {Array.from({length: 90}, (_, i) => <ellipse key={i} cx={rnd(i + 40) * 1920} cy={830 + rnd(i + 41) * 260} rx={7 + rnd(i) * 6} ry={3 + rnd(i + 2) * 2} fill={['#c98d3a', '#b0703a', '#8a5a2e'][i % 3]} transform={`rotate(${rnd(i + 9) * 180} ${rnd(i + 40) * 1920} ${830 + rnd(i + 41) * 260})`} />)}
    {/* средний план: дубы и можжевельники */}
    <Juniper x={260} y={830} s={1.3} /><Juniper x={1580} y={826} s={1.1} c="#56603e" />
    <Tree x={820} y={815} s={0.9} seed={7} /><Tree x={1300} y={820} s={0.7} seed={17} />
    <Rock x={1100} y={850} w={200} h={90} /><Rock x={520} y={860} w={120} h={50} />
    {/* передний план: поваленное бревно и кусты по краям (засада) */}
    <path d="M-40 1040 L700 990 C730 988 740 1030 710 1036 L-40 1090 Z" fill="#6b4a32" stroke={O} strokeWidth={4} />
    <path d="M-40 1070 L700 1018 L710 1036 L-40 1090 Z" fill="#553a26" />
    <ellipse cx={712} cy={1012} rx={14} ry={24} fill="#a88a62" stroke={O} strokeWidth={3} />
    <Bush x={1800} y={1100} w={420} h={220} seed={91} /><Bush x={60} y={980} w={240} h={120} seed={93} />
    {Array.from({length: 22}, (_, i) => <Tuft key={i} x={rnd(i + 800) * 1920} y={1000 + rnd(i + 801) * 100} h={50 + rnd(i) * 60} seed={i + 820} n={5} c={i % 2 ? '#8a7440' : '#6e7a3e'} />)}
  </g>
);

/* ===== Предгорья Анд со снегом, река, степь (Южная Америка): земля под зверем y ≈ 1000 ===== */
export const AndesBG: React.FC = () => (
  <g>
    <Bands cols={['#8ec3dc', '#a6d0e2', '#bddbe6', '#d0e6ec']} ys={[0, 160, 260, 340]} />
    <Cloud x={420} y={110} w={300} /><Cloud x={1500} y={80} w={380} />
    {/* дальние пики */}
    <path d={ridge(440, 300, 5, 12, true)} fill="#8c8aa8" stroke={O} strokeWidth={3} />
    {Array.from({length: 7}, (_, j) => { const i = j * 2 + 1, x = -60 + (2040 * i) / 12, y = 440 - (0.3 + rnd(5 + i) * 0.7) * 300; return <path key={j} d={`M${x - 70} ${y + 80} L${x} ${y} L${x + 70} ${y + 80} L${x + 36} ${y + 66} L${x + 10} ${y + 92} L${x - 20} ${y + 64} Z`} fill="#f4f1ec" stroke={O} strokeWidth={2.5} />; })}
    <path d={ridge(500, 120, 15, 9)} fill="#7f7a8e" stroke={O} strokeWidth={3} />
    <path d={ridge(560, 70, 25, 8)} fill="#8f8a6a" stroke={O} strokeWidth={3} />
    {/* степь */}
    <path d="M-40 600 C600 590 1300 606 1980 596 L1980 1100 L-40 1100 Z" fill="#d9b06a" stroke={O} strokeWidth={3} />
    {/* река с галечником */}
    <path d="M1980 640 C1600 660 1300 700 1100 740 C900 780 700 800 -40 840 L-40 900 C700 860 900 840 1120 800 C1320 760 1600 700 1980 680 Z" fill="#7aa8c0" stroke={O} strokeWidth={3} />
    <path d="M1700 668 L1820 662 M1200 750 L1380 726 M500 834 L700 818" stroke="#c4dbe6" strokeWidth={4} strokeLinecap="round" />
    {Array.from({length: 50}, (_, i) => { const t = rnd(i + 300), x = 1980 - t * 2020, y = 650 + t * 200 + (rnd(i + 301) > 0.5 ? -24 : 58); return <ellipse key={i} cx={x} cy={y} rx={6 + rnd(i) * 8} ry={4 + rnd(i + 1) * 4} fill="#c2b49c" stroke={O} strokeWidth={1.6} />; })}
    {/* дальние стада гуанако/лошадей */}
    {Array.from({length: 12}, (_, i) => <Grazer key={i} x={300 + i * 40 + rnd(i) * 20} y={640 + rnd(i + 5) * 16} s={0.45} k={i + 1} c="#6a4a34" />)}
    {Array.from({length: 110}, (_, i) => { const x = rnd(i * 3 + 900) * 1920, y = 610 + rnd(i * 3 + 901) * 470; return <Tuft key={'t' + i} x={x} y={y} h={8 + (y - 610) * 0.12} seed={i * 5} n={3} c={rnd(i + 3) > 0.5 ? '#c29a56' : '#a8884a'} />; })}
    {/* передний план: пампасная трава с метёлками */}
    {Array.from({length: 6}, (_, i) => <Reed key={'l' + i} x={30 + i * 40} y={1100} h={260 + rnd(i) * 160} lean={10 + rnd(i + 3) * 40} />)}
    {Array.from({length: 6}, (_, i) => <Reed key={'r' + i} x={1700 + i * 40} y={1100} h={240 + rnd(i + 20) * 160} lean={-10 - rnd(i + 30) * 40} />)}
    <Rock x={1500} y={1010} w={180} h={70} c="#a89a86" cs="#8a7c6a" />
  </g>
);

/* ===== Раскоп Ла-Бреа сегодня: деревянный ящик «Project 23», асфальт с костями, сетка из шнуров ===== */
export const DigSiteBG: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#cfe0e6" />
    {/* навес */}
    <path d="M-40 0 L1980 0 L1980 140 C1500 190 420 190 -40 140 Z" fill="#e8ecef" stroke={O} strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 400 - 40} 0 L${i * 400 + 40} 170`} stroke="#c6ccd2" strokeWidth={6} />)}
    <rect x={200} y={140} width={18} height={300} fill="#9aa4ac" stroke={O} strokeWidth={3} /><rect x={1700} y={140} width={18} height={300} fill="#9aa4ac" stroke={O} strokeWidth={3} />
    {/* задняя стенка ящика: доски */}
    <rect x={-40} y={300} width={2000} height={300} fill="#b88a5a" stroke={O} strokeWidth={4} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M-40 ${300 + i * 50} L1980 ${300 + i * 50}`} stroke="#8f6640" strokeWidth={4} />)}
    {[300, 900, 1500].map((x) => <rect key={x} x={x} y={290} width={40} height={320} fill="#9a7048" stroke={O} strokeWidth={3} />)}
    <rect x={760} y={340} width={400} height={110} fill="#f4efe2" stroke={O} strokeWidth={4} />
    <text x={960} y={392} textAnchor="middle" fontFamily="IAE Rubik" fontWeight={900} fontSize={40} fill="#3a2a20">PROJECT 23</text>
    <text x={960} y={432} textAnchor="middle" fontFamily="IAE Rubik" fontWeight={900} fontSize={24} fill="#7a5a40">BOX 1</text>
    {/* асфальтовая матрица с костями */}
    <path d="M-40 590 C500 580 1400 596 1980 586 L1980 1100 L-40 1100 Z" fill="#2e2725" stroke={O} strokeWidth={4} />
    {Array.from({length: 40}, (_, i) => <ellipse key={i} cx={rnd(i + 70) * 1920} cy={620 + rnd(i + 71) * 440} rx={20 + rnd(i) * 30} ry={6 + rnd(i + 1) * 6} fill="#3e3532" />)}
    {[[300, 720, 200, 18], [620, 860, 260, -24], [1040, 700, 180, 10], [1380, 900, 240, 30], [1600, 720, 160, -12], [860, 1000, 220, 4], [180, 960, 150, 60]].map(([x, y, l, a], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
        <path d={`M${-l / 2} -9 L${l / 2} -9 L${l / 2} 9 L${-l / 2} 9 Z`} fill="#8a6a48" stroke={O} strokeWidth={3} />
        {[-1, 1].map((s) => <g key={s}><circle cx={s * l / 2} cy={-9} r={13} fill="#8a6a48" stroke={O} strokeWidth={3} /><circle cx={s * l / 2} cy={9} r={13} fill="#8a6a48" stroke={O} strokeWidth={3} /></g>)}
        <path d={`M${-l / 2} -6 L${l / 2} -6 L${l / 2} 6 L${-l / 2} 6 Z`} fill="#8a6a48" />
        <path d={`M${-l / 2 + 10} -4 L${l / 2 - 20} -4`} stroke="#b0906a" strokeWidth={3} strokeLinecap="round" />
      </g>
    ))}
    {/* череп с саблей, наполовину в асфальте */}
    <g transform="translate(1160 820) rotate(-8)">
      <path d={smooth([[-110, 10], [-80, -60], [0, -80], [90, -50], [130, -6], [110, 20], [40, 30], [-60, 32]])} fill="#8a6a48" stroke={O} strokeWidth={4} />
      <ellipse cx={0} cy={-30} rx={22} ry={16} fill="#2a201c" /><path d="M60 20 C70 70 60 120 40 150 C52 110 52 70 44 24 Z" fill="#a08060" stroke={O} strokeWidth={3} />
    </g>
    {/* сетка из шнуров */}
    {[400, 800, 1200, 1600].map((x) => <path key={x} d={`M${x} 590 L${x + (x - 960) * 0.25} 1100`} stroke="#f4efe2" strokeWidth={4} opacity={0.85} />)}
    {[700, 880].map((y) => <path key={y} d={`M-40 ${y} L1980 ${y - 6}`} stroke="#f4efe2" strokeWidth={4} opacity={0.85} />)}
    {/* инструменты: ведро, кисть, совок, банка */}
    <g transform="translate(1720 1000)"><path d="M-70 -120 L70 -120 L56 40 L-56 40 Z" fill="#e05a3a" stroke={O} strokeWidth={4} /><path d="M-70 -120 C-70 -170 70 -170 70 -120" stroke={O} strokeWidth={5} fill="none" /><ellipse cx={0} cy={-120} rx={70} ry={14} fill="#b8452e" stroke={O} strokeWidth={3} /></g>
    <g transform="translate(420 1010) rotate(-30)"><rect x={-90} y={-10} width={120} height={20} rx={6} fill="#c99a52" stroke={O} strokeWidth={3} /><path d="M30 -18 L90 -24 L90 24 L30 18 Z" fill="#9aa4ac" stroke={O} strokeWidth={3} /></g>
    <g transform="translate(940 1050) rotate(12)"><rect x={-70} y={-8} width={110} height={16} rx={6} fill="#6b4a32" stroke={O} strokeWidth={3} /><path d="M40 -14 L80 -18 L80 18 L40 14 Z" fill="#e8d6a0" stroke={O} strokeWidth={3} /></g>
    <g transform="translate(120 760)"><rect x={-40} y={-90} width={80} height={90} rx={8} fill="#c44a2a" stroke={O} strokeWidth={3} /><rect x={-40} y={-70} width={80} height={30} fill="#f4efe2" /></g>
  </g>
);

/* ===== Лаборатория: стеллажи с ящиками костей, мониторы с моделью черепа ===== */
export const LabBG: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#2c3436" />
    {/* стеллажи с выдвижными ящиками */}
    {[0, 1, 2, 3, 4].map((c) => <g key={c}>{Array.from({length: 7}, (_, r) => <g key={r}><rect x={60 + c * 370} y={80 + r * 90} width={340} height={78} fill="#5a6466" stroke={O} strokeWidth={3} /><rect x={210 + c * 370} y={112 + r * 90} width={40} height={10} rx={4} fill="#9aa4a6" /><rect x={76 + c * 370} y={96 + r * 90} width={70} height={22} fill="#e8e2d0" /></g>)}</g>)}
    {/* стол */}
    <rect x={-40} y={720} width={2000} height={40} fill="#7a6a58" stroke={O} strokeWidth={4} />
    <rect x={-40} y={760} width={2000} height={340} fill="#3e4446" />
    {/* мониторы с каркасом черепа */}
    {[[360, 0.9], [960, 1.15], [1560, 0.9]].map(([x, s], i) => (
      <g key={i} transform={`translate(${x} 700) scale(${s})`}>
        <rect x={-10} y={-20} width={20} height={20} fill="#2a2e30" /><rect x={-80} y={-6} width={160} height={14} rx={4} fill="#2a2e30" stroke={O} strokeWidth={3} />
        <rect x={-240} y={-330} width={480} height={300} rx={12} fill="#14262e" stroke="#1a1a1a" strokeWidth={10} />
        <g stroke="#7ff0ff" strokeWidth={2.5} fill="none" opacity={0.9}>
          {/* профиль черепа смилодона: свод, глазница, скула, нижняя челюсть, сабля вниз */}
          <path d="M-170 -170 C-150 -240 -40 -270 40 -250 C100 -236 150 -210 170 -180 L176 -150 L130 -140 L60 -150 L-20 -150 L-120 -140 Z" />
          <circle cx={70} cy={-200} r={22} />
          <path d="M-100 -150 C-60 -130 20 -128 90 -140" opacity={0.7} />
          <path d="M-150 -138 C-100 -110 -20 -104 60 -112 L90 -122" />
          <path d="M150 -148 C164 -110 160 -70 140 -40 C150 -80 146 -112 134 -144" strokeWidth={3.5} />
          {[-140, -100, -60, -20, 20].map((x) => <path key={x} d={`M${x} -150 C${x + 10} -200 ${x + 16} -230 ${x + 20} -250`} opacity={0.45} />)}
        </g>
        <rect x={-220} y={-70} width={140} height={22} fill="#7ff0ff" opacity={0.35} />
      </g>
    ))}
    {/* микроскоп и лампа */}
    <g transform="translate(1250 720)"><rect x={-50} y={-14} width={100} height={14} fill="#d8dcdc" stroke={O} strokeWidth={3} /><path d="M20 -14 L20 -120 L-10 -160" stroke="#d8dcdc" strokeWidth={16} fill="none" /><path d="M20 -14 L20 -120 L-10 -160" stroke={O} strokeWidth={3} fill="none" /><rect x={-34} y={-190} width={40} height={60} rx={6} fill="#d8dcdc" stroke={O} strokeWidth={3} transform="rotate(-30 -14 -160)" /></g>
    <g transform="translate(660 720)"><path d="M0 0 L0 -180 L80 -240" stroke="#c9a050" strokeWidth={10} fill="none" /><path d="M60 -250 L130 -210 L100 -190 Z" fill="#c9a050" stroke={O} strokeWidth={3} /><path d="M100 -200 L60 720 L260 720 Z" fill="#fff3c8" opacity={0.08} /></g>
    <rect x={0} y={0} width={1920} height={1080} fill="#0c1418" opacity={0.15} />
  </g>
);

/* живность: парящие тератроны (силуэты), медленно кружат — только в сценах, не на досках */
export const Soarers: React.FC<{f: number; n?: number; x?: number; y?: number; r?: number; s?: number; c?: string}> = ({f, n = 3, x = 1300, y = 180, r = 120, s = 1, c = '#3a2420'}) => (
  <g>{Array.from({length: n}, (_, i) => { const a = f / 140 + (i * Math.PI * 2) / n, px = x + Math.cos(a) * r * (1 + i * 0.3), py = y + Math.sin(a) * r * 0.3 + i * 30, fl = Math.sin(f / 9 + i) * 0.15; return <path key={i} transform={`translate(${px} ${py}) scale(${s * (0.8 + i * 0.15)})`} d={`M-60 ${-6 + fl * 30} C-30 -16 -10 -4 0 2 C10 -4 30 -16 60 ${-6 + fl * 30} C34 -4 14 6 0 10 C-14 6 -34 -4 -60 ${-6 + fl * 30} Z`} fill={c} />; })}</g>
);

/* ===== Скальный навес-логово (глава 6: группа, раненый кот): земля под зверем y ≈ 1000 ===== */
export const CaveDenBG: React.FC = () => (
  <g>
    {/* вид из-под навеса на солнечную степь */}
    <Bands cols={['#e6b888', '#eed09e', '#f4e0b4']} ys={[0, 240, 420]} />
    <path d="M-40 520 C500 500 1300 510 1980 490 L1980 1100 L-40 1100 Z" fill="#cfa463" stroke={O} strokeWidth={3} />
    {Array.from({length: 12}, (_, i) => <Tuft key={i} x={300 + i * 110} y={560 + rnd(i) * 80} h={16 + rnd(i + 2) * 14} seed={i + 20} n={3} c="#a88044" />)}
    {/* теневой пол пещеры */}
    <path d={smooth([[-60, 700], [420, 680], [960, 710], [1500, 690], [1980, 720], [1980, 1100], [-60, 1100]])} fill="#7a6454" stroke={O} strokeWidth={4} />
    <path d={smooth([[-60, 820], [480, 800], [1020, 830], [1560, 810], [1980, 840], [1980, 1100], [-60, 1100]])} fill="#635042" />
    {/* кости и камни у входа */}
    <Rock x={280} y={840} w={220} h={100} c="#8d7c6e" cs="#6e5e52" />
    <Rock x={1640} y={860} w={260} h={120} c="#8d7c6e" cs="#6e5e52" />
    {[[520, 960, 110, 12], [1260, 980, 90, -18]].map(([x, y, l, a], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
        <rect x={-l / 2} y={-7} width={l} height={14} rx={5} fill="#d8cbb4" stroke={O} strokeWidth={3} />
        <circle cx={-l / 2} cy={-6} r={9} fill="#d8cbb4" stroke={O} strokeWidth={2.5} />
        <circle cx={-l / 2} cy={6} r={9} fill="#d8cbb4" stroke={O} strokeWidth={2.5} />
        <circle cx={l / 2} cy={0} r={10} fill="#d8cbb4" stroke={O} strokeWidth={2.5} />
      </g>
    ))}
    {/* свод скалы сверху и по бокам (рамка логова) */}
    <path d={smooth([[-60, -40], [1980, -40], [1980, 420], [1740, 290], [1420, 190], [1020, 140], [640, 170], [340, 260], [120, 460], [-60, 620]])} fill="#5a493e" stroke={O} strokeWidth={5} />
    <path d={smooth([[-60, -40], [1980, -40], [1980, 260], [1640, 150], [1180, 90], [680, 110], [260, 200], [-60, 380]])} fill="#46382f" />
    <path d="M1800 320 L1980 280 L1980 1100 L1760 1100 C1780 800 1830 560 1800 320 Z" fill="#46382f" stroke={O} strokeWidth={4} />
    <path d="M-40 460 L150 480 C120 720 140 900 180 1100 L-40 1100 Z" fill="#46382f" stroke={O} strokeWidth={4} />
  </g>
);

/* ===== Выжженная степь с дымом (глава 8: пожары 13 000 лет назад): земля y ≈ 1000 ===== */
export const BurnedBG: React.FC = () => (
  <g>
    <Bands cols={['#4c3d3b', '#664c42', '#865b45', '#a86b48']} ys={[0, 200, 360, 480]} />
    {/* дальнее зарево */}
    <path d={ridge(560, 90, 31, 10)} fill="#3b2f2d" stroke={O} strokeWidth={3} />
    <path d="M-40 600 C500 580 1400 610 1980 590 L1980 1100 L-40 1100 Z" fill="#423734" stroke={O} strokeWidth={3} />
    {/* пепел на земле */}
    <path d={smooth([[-60, 760], [400, 740], [980, 770], [1500, 750], [1980, 780], [1980, 1100], [-60, 1100]])} fill="#2e2624" stroke={O} strokeWidth={3.5} />
    {/* обгоревшие стволы без листвы */}
    {[[240, 760, 1.1, -6], [520, 730, 0.75, 4], [1420, 750, 0.95, 7], [1680, 780, 1.25, -4]].map(([x, y, s, a], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>
        <path d="M-18 0 L-12 -320 L8 -320 L18 0 Z" fill="#231c1a" stroke={O} strokeWidth={3} />
        <path d="M-8 -210 L-95 -290 L-85 -302 L-2 -232 Z" fill="#231c1a" stroke={O} strokeWidth={2.5} />
        <path d="M6 -160 L85 -245 L96 -234 L12 -140 Z" fill="#231c1a" stroke={O} strokeWidth={2.5} />
      </g>
    ))}
    {/* тлеющие угольки на земле */}
    {Array.from({length: 28}, (_, i) => <circle key={i} cx={120 + rnd(i + 50) * 1680} cy={790 + rnd(i + 51) * 260} r={3 + rnd(i + 52) * 4} fill={i % 3 ? '#ff7b3a' : '#ffb84d'} opacity={0.85} />)}
    <Rock x={820} y={880} w={170} h={65} c="#4b403c" cs="#332b28" />
  </g>
);

/* ===== Озеро и разрез донных отложений (глава 8: пыльца и уголь в иле) ===== */
export const LakeCoreBG: React.FC = () => (
  <g>
    <Bands cols={['#8eb4c4', '#a8c6d2', '#c2d8df']} ys={[0, 180, 320]} />
    <Cloud x={380} y={100} w={280} /><Cloud x={1480} y={90} w={320} />
    <path d={ridge(390, 90, 41, 10)} fill="#7f8e76" stroke={O} strokeWidth={3} />
    {/* берега и озеро */}
    <path d="M-40 420 L1980 420 L1980 620 L-40 620 Z" fill="#6f94a8" stroke={O} strokeWidth={3} />
    <path d="M120 480 L480 480 M1100 520 L1520 520 M700 450 L920 450" stroke="#b6d2de" strokeWidth={4} strokeLinecap="round" />
    <Tree x={160} y={430} s={0.55} seed={11} /><Tree x={1760} y={440} s={0.6} seed={22} />
    {/* разрез ила под озером (слои времени) */}
    <rect x={-40} y={600} width={2000} height={150} fill="#7d6e58" stroke={O} strokeWidth={4} />
    <rect x={-40} y={750} width={2000} height={120} fill="#2b2422" stroke={O} strokeWidth={4} />
    <rect x={-40} y={870} width={2000} height={240} fill="#54483a" stroke={O} strokeWidth={4} />
    {/* крупицы угля в среднем слое (13 000 лет назад) */}
    {Array.from({length: 65}, (_, i) => <rect key={i} x={rnd(i + 10) * 1900} y={765 + rnd(i + 11) * 90} width={10 + rnd(i) * 14} height={6} rx={2} fill="#141010" />)}
  </g>
);
