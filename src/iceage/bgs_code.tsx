// Фоны сцен с героями, нарисованные кодом (12-04) — замена картинок F2, F3+G1, F5, F6, F7, F8.
// Планы повторяют прежние картинки (горизонт, земля, место героя), чтобы раскладка сцен не менялась.
// Стиль как у водопоя: тонкий тёмно-коричневый контур, ровная заливка + один тон тени, без градиентов.
import React from 'react';
import {smooth, Pt} from './views';
import {O, C, rnd, Cloud, Tree, Bush, Tuft, Reed} from './bg_waterhole';

const hills = (y: number, amp: number, seed: number, n = 9): string => {
  const pts: Pt[] = [[-60, y + 60]];
  for (let i = 0; i <= n; i++) pts.push([-60 + (2040 * i) / n, y - rnd(seed + i) * amp]);
  pts.push([1980, y + 60]);
  return smooth(pts, false) + ` L1980 ${y + 400} L-60 ${y + 400} Z`;
};
const Stars: React.FC<{n: number; y1: number; seed: number}> = ({n, y1, seed}) => (
  <g>{Array.from({length: n}, (_, i) => { const x = rnd(seed + i) * 1920, y = rnd(seed + 99 + i) * y1, r = 1.5 + rnd(seed + 7 * i) * 2.5; return <circle key={i} cx={x} cy={y} r={r} fill="#f4e7c0" opacity={0.5 + rnd(seed + 3 * i) * 0.5} />; })}</g>
);
const Bone: React.FC<{x: number; y: number; l: number; a: number; c?: string}> = ({x, y, l, a, c = '#efe2c4'}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M${-l / 2 + 8} -6 L${l / 2 - 8} -6 L${l / 2 - 8} 6 L${-l / 2 + 8} 6 Z`} fill={c} stroke={O} strokeWidth={3} />
    {[-1, 1].map((s) => <g key={s}><circle cx={s * (l / 2 - 6)} cy={-7} r={9} fill={c} stroke={O} strokeWidth={3} /><circle cx={s * (l / 2 - 6)} cy={7} r={9} fill={c} stroke={O} strokeWidth={3} /></g>)}
    <path d={`M${-l / 2 + 4} -4 L${l / 2 - 4} -4 L${l / 2 - 4} 4 L${-l / 2 + 4} 4 Z`} fill={c} />
  </g>
);
const SkullB: React.FC<{x: number; y: number; s: number; a?: number}> = ({x, y, s, a = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    <path d={smooth([[-60, -10], [-40, -44], [10, -50], [56, -30], [80, -4], [70, 16], [30, 22], [-30, 24], [-58, 14]])} fill="#efe2c4" stroke={O} strokeWidth={4} />
    <ellipse cx={0} cy={-18} rx={13} ry={10} fill="#3b2a20" /><path d="M60 0 L64 14 M48 4 L50 18" stroke={O} strokeWidth={3} />
    <path d="M20 18 C24 50 16 80 0 100 C10 70 12 46 8 20 Z" fill="#efe2c4" stroke={O} strokeWidth={3} />
  </g>
);

/* ===== F2: пруд вблизи, низкая точка съёмки, закат отражается в асфальте ===== */
export const PoolCloseBG: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#f0b864" />
    <rect x={0} y={60} width={1920} height={200} fill="#f5c878" />
    <rect x={0} y={120} width={1920} height={200} fill="#f8d68e" />
    <Cloud x={420} y={50} w={300} /><Cloud x={1500} y={70} w={360} />
    <path d={hills(196, 30, 5)} fill="#a98a6a" stroke={O} strokeWidth={3} />
    {Array.from({length: 9}, (_, i) => <Bush key={i} x={80 + i * 230 + rnd(i) * 60} y={232} w={120 + rnd(i + 9) * 80} h={30 + rnd(i + 3) * 20} seed={i * 5} />)}
    <path d="M-40 236 C500 226 1400 240 1980 230 L1980 1100 L-40 1100 Z" fill="#d9a85c" stroke={O} strokeWidth={3} />
    {Array.from({length: 40}, (_, i) => <Tuft key={i} x={rnd(i + 50) * 1920} y={240 + rnd(i + 80) * 20} h={22} seed={i} n={3} c={C.plainS} />)}
    {/* асфальт */}
    <path d={smooth([[-60, 300], [300, 262], [800, 270], [1300, 258], [1700, 274], [1980, 300], [1980, 1100], [-60, 1100]])} fill="#2e2725" stroke={O} strokeWidth={4} />
    <path d={smooth([[-60, 300], [300, 262], [800, 270], [1300, 258], [1700, 274], [1980, 300], [1980, 340], [-60, 340]])} fill="#4a3f3a" />
    {/* отражение неба: вытянутые блики */}
    {[[960, 380, 340, 22], [880, 440, 420, 18], [1060, 520, 300, 24], [760, 610, 380, 20], [1180, 700, 260, 18], [520, 470, 160, 12], [1460, 560, 180, 14], [940, 820, 460, 26], [360, 760, 200, 16], [1580, 880, 220, 18]].map(([x, y, w, h], i) => (
      <path key={i} d={`M${x - w / 2} ${y} C${x - w / 4} ${y - h} ${x + w / 4} ${y - h} ${x + w / 2} ${y} C${x + w / 4} ${y + h * 0.6} ${x - w / 4} ${y + h * 0.6} ${x - w / 2} ${y} Z`} fill={i % 3 === 0 ? '#f4c27a' : '#c98d52'} opacity={0.9} />
    ))}
    {/* пузыри и вязкие кольца */}
    {[[300, 900], [620, 980], [1300, 960], [1700, 760], [200, 560], [1500, 420]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={34} ry={12} fill="none" stroke="#5a4e48" strokeWidth={4} /><circle cx={x + 10} cy={y - 6} r={8} fill="#3a322e" stroke={O} strokeWidth={3} /></g>)}
    {/* ветки и кость, торчащие из асфальта */}
    <path d="M1640 1000 L1760 880 M1700 940 L1720 900" stroke={O} strokeWidth={16} strokeLinecap="round" /><path d="M1640 1000 L1760 880 M1700 940 L1720 900" stroke="#6b4a32" strokeWidth={9} strokeLinecap="round" />
    <Bone x={420} y={1030} l={140} a={-14} />
    {/* передний план: камыш по краям */}
    {Array.from({length: 7}, (_, i) => <Reed key={'l' + i} x={20 + i * 34} y={1100} h={300 + rnd(i) * 220} lean={20 + rnd(i + 4) * 50} />)}
    {Array.from({length: 7}, (_, i) => <Reed key={'r' + i} x={1700 + i * 34} y={1100} h={280 + rnd(i + 20) * 220} lean={-20 - rnd(i + 30) * 50} />)}
    <Tuft x={120} y={1100} h={260} seed={11} n={8} /><Tuft x={1800} y={1100} h={240} seed={21} n={8} />
  </g>
);

/* ===== F3: высокая трава ночью (обратный ракурс), G1 — трава на переднем плане ===== */
export const TallGrassBG: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#2d2547" />
    <rect x={0} y={200} width={1920} height={400} fill="#382d55" />
    <rect x={0} y={320} width={1920} height={400} fill="#433463" />
    <Stars n={70} y1={360} seed={3} />
    <circle cx={1540} cy={150} r={46} fill="#f2e2b4" stroke={O} strokeWidth={3} /><circle cx={1524} cy={140} r={9} fill="#dcc896" />
    {/* дальняя стена травы */}
    {[[400, '#3a3130', 60], [470, '#463a32', 80], [560, '#54452f', 100]].map(([y, col, h], k) => (
      <g key={k}>
        <path d={`M-40 ${Number(y) + 20} L1980 ${Number(y) + 20} L1980 1100 L-40 1100 Z`} fill={String(col)} />
        {Array.from({length: 90}, (_, i) => { const x = -20 + i * 22 + rnd(i + k * 100) * 10, hh = Number(h) * (0.6 + rnd(i * 3 + k) * 0.8), a = (rnd(i + 7 + k) - 0.5) * 30; return <path key={i} d={`M${x - 6} ${Number(y) + 24} Q${x + a * 0.3} ${Number(y) - hh * 0.5} ${x + a} ${Number(y) - hh} Q${x + a * 0.3 + 4} ${Number(y) - hh * 0.4} ${x + 6} ${Number(y) + 24} Z`} fill={String(col)} stroke={O} strokeWidth={1.6} />; })}
      </g>
    ))}
  </g>
);
export const GrassStrip: React.FC<{y?: number}> = ({y = 520}) => (
  <g>
    {Array.from({length: 170}, (_, i) => {
      // пучки: травинки собраны в кусты разной высоты, сильно разный наклон; высокие рисуются раньше (дальше)
      const clump = Math.floor(i / 5), cx = rnd(clump * 13 + 300) * 2000 - 40, hc = 0.45 + rnd(clump * 7 + 2) * 0.75;
      const x = cx + (rnd(i + 900) - 0.5) * 60, h = (200 + rnd(i * 2 + 1) * 260) * hc * 1.3, a = (i % 5 - 2) * 34 + (rnd(i + 11) - 0.5) * 60, w = 7 + rnd(i + 5) * 8;
      return {x, h, a, w, i};
    }).sort((p, q) => q.h - p.h).map(({x, h, a, w, i}) => {
      const col = ['#8a7440', '#a08a4c', '#6e5c34', '#b39a56', '#7c6a3c'][i % 5];
      const top = y + 300 - h;
      return <path key={i} d={`M${x - w} 1100 Q${x + a * 0.2} ${top + h * 0.45} ${x + a} ${top} Q${x + a * 0.25 + w * 0.5} ${top + h * 0.4} ${x + w} 1100 Z`} fill={col} stroke={O} strokeWidth={2} strokeLinejoin="round" />;
    })}
    {Array.from({length: 16}, (_, i) => { const x = 60 + i * 120 + rnd(i + 70) * 40, top = y + 20 + rnd(i + 90) * 120, l = (rnd(i) - 0.5) * 60; return <g key={'s' + i}><path d={`M${x} 1100 Q${x + l * 0.3} ${top + 200} ${x + l} ${top}`} stroke={O} strokeWidth={6} fill="none" /><path d={`M${x} 1100 Q${x + l * 0.3} ${top + 200} ${x + l} ${top}`} stroke="#a08a4c" strokeWidth={3} fill="none" /><ellipse cx={x + l} cy={top - 30} rx={10} ry={36} fill="#c4a85e" stroke={O} strokeWidth={2.5} transform={`rotate(${l * 0.4} ${x + l} ${top - 30})`} /></g>; })}
  </g>
);

/* ===== F5: пампасы днём, горизонт ~ y 400, звери пасутся на y 700–800 ===== */
export const PampasBG: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#8ec3dc" />
    <rect x={0} y={190} width={1920} height={300} fill="#a6d0e2" />
    <rect x={0} y={300} width={1920} height={300} fill="#bddbe6" />
    <Cloud x={300} y={110} w={340} /><Cloud x={1250} y={80} w={420} /><Cloud x={1750} y={170} w={220} />
    <path d={hills(386, 90, 41, 6)} fill="#8f8aa6" stroke={O} strokeWidth={3} />
    <path d={hills(398, 44, 51, 9)} fill="#a8a2b2" stroke={O} strokeWidth={3} />
    <path d="M-40 404 C600 396 1300 410 1980 400 L1980 1100 L-40 1100 Z" fill="#e2b466" stroke={O} strokeWidth={3} />
    {[[460, 26, '#ecc47c'], [560, 40, '#d7a456'], [690, 50, '#ecc47c'], [860, 60, '#d7a456']].map(([y, h, col], i) => <path key={i} d={`M-40 ${y} C500 ${Number(y) - 14} 1300 ${Number(y) + 14} 1980 ${Number(y) - 6} L1980 ${Number(y) + Number(h)} C1300 ${Number(y) + Number(h) + 12} 500 ${Number(y) + Number(h) - 8} -40 ${Number(y) + Number(h)} Z`} fill={String(col)} opacity={0.6} />)}
    {Array.from({length: 12}, (_, i) => <Bush key={i} x={rnd(i + 5) * 1920} y={430 + rnd(i + 15) * 90} w={60 + rnd(i) * 70} h={16 + rnd(i + 2) * 16} seed={i * 3 + 1} />)}
    {Array.from({length: 120}, (_, i) => { const x = rnd(i * 3 + 400) * 1920, y = 420 + rnd(i * 3 + 401) * 640; return <Tuft key={'t' + i} x={x} y={y} h={8 + (y - 420) * 0.09} seed={i * 5} n={3} c={rnd(i + 3) > 0.5 ? C.plainS : C.grass} />; })}
    <Bush x={1760} y={1000} w={300} h={110} seed={77} /><Bush x={120} y={1060} w={340} h={120} seed={88} />
    {[[1500, 960], [380, 900]].map(([x, y], i) => <path key={i} d={smooth([[x - 50, y], [x - 30, y - 30], [x + 20, y - 34], [x + 56, y - 6], [x + 50, y]])} fill="#b8a48a" stroke={O} strokeWidth={3.5} />)}
  </g>
);

/* ===== F6: закат охоты, земля-силуэт от y ≈ 886 ===== */
export const HuntBG: React.FC = () => (
  <g>
    {[['#c24a38', 0], ['#d85a3a', 150], ['#e8703c', 300], ['#f08a40', 450], ['#f4a548', 580], ['#f6bf58', 700], ['#f8d26c', 800]].map(([col, y], i) => <rect key={i} x={0} y={Number(y)} width={1920} height={1080} fill={String(col)} />)}
    {[[300, 240, 420], [1500, 360, 520], [700, 520, 360], [1600, 640, 300]].map(([x, y, w], i) => <path key={i} d={`M${x - w / 2} ${y} C${x - w / 3} ${y - 18} ${x + w / 3} ${y - 22} ${x + w / 2} ${y} C${x + w / 3} ${y + 10} ${x - w / 3} ${y + 12} ${x - w / 2} ${y} Z`} fill="#b8452e" opacity={0.75} />)}
    <circle cx={960} cy={880} r={160} fill="#fbbf3c" stroke={O} strokeWidth={3} />
    <path d="M-40 888 C400 880 1500 892 1980 884 L1980 1100 L-40 1100 Z" fill="#2a1a14" stroke={O} strokeWidth={3} />
    {Array.from({length: 26}, (_, i) => <Tuft key={i} x={rnd(i + 600) * 1920} y={892} h={30 + rnd(i) * 30} seed={i} n={4} c="#2a1a14" />)}
  </g>
);

/* ===== F7: музейный зал в темноте, луч прожектора, низкий подиум (зверь стоит на y 900) ===== */
export const MuseumBG: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#26221f" />
    {/* арки */}
    {[-1, 0, 1, 2, 3].map((i) => { const x = 160 + i * 420; return <g key={i}><path d={`M${x} 760 L${x} 300 C${x} 120 ${x + 340} 120 ${x + 340} 300 L${x + 340} 760 Z`} fill="#1b1816" stroke={O} strokeWidth={4} /><rect x={x - 40} y={240} width={40} height={540} fill="#302a26" stroke={O} strokeWidth={3} /></g>; })}
    {/* скелет-силуэт и витрины */}
    <path d="M420 640 C460 520 600 480 700 520 C760 440 820 430 840 470 M520 600 L500 760 M640 560 L650 760 M480 600 L470 760 M700 540 L720 760" stroke="#3a3430" strokeWidth={14} fill="none" strokeLinecap="round" />
    {[[180, 560], [1580, 560], [1340, 600]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={160} height={200} fill="#3b4648" stroke={O} strokeWidth={4} /><path d={`M${x + 20} ${y + 20} L${x + 60} ${y + 20} L${x + 20} ${y + 80} Z`} fill="#56656a" /><rect x={x - 10} y={y + 200} width={180} height={50} fill="#3a302a" stroke={O} strokeWidth={4} /></g>)}
    {/* пол */}
    <path d="M-40 780 L1980 780 L1980 1100 L-40 1100 Z" fill="#3a332e" stroke={O} strokeWidth={3} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${960 + (i - 4) * 160} 780 L${960 + (i - 4) * 520} 1100`} stroke="#2c2622" strokeWidth={3} />)}
    {[840, 930, 1040].map((y) => <path key={y} d={`M-40 ${y} L1980 ${y}`} stroke="#2c2622" strokeWidth={3} />)}
    {/* луч прожектора */}
    <path d="M880 0 L1040 0 L1320 900 L600 900 Z" fill="#f2d79a" opacity={0.16} />
    <ellipse cx={960} cy={920} rx={420} ry={60} fill="#f2d79a" opacity={0.35} />
    <path d={smooth([[600, 905], [960, 890], [1320, 905], [1300, 950], [960, 966], [620, 950]])} fill="#4a3e34" stroke={O} strokeWidth={4} />
    <path d="M620 920 C800 934 1120 934 1300 920" stroke="#6a5a4a" strokeWidth={4} fill="none" />
  </g>
);

/* ===== F8: асфальт в разрезе: поверхность ~ y 300, пруд x 410–1350, нефтяная жила к низу по центру ===== */
export const TarSectionBG: React.FC = () => {
  const pit = smooth([[400, 300], [700, 290], [1000, 288], [1360, 300], [1300, 380], [1180, 480], [1040, 540], [880, 540], [720, 490], [560, 410]]);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={300} fill="#e8a070" />
      <rect x={0} y={0} width={1920} height={90} fill="#5e6488" />
      <rect x={0} y={90} width={1920} height={80} fill="#d98b6a" />
      <path d={hills(260, 50, 61, 8)} fill="#9a7a6a" stroke={O} strokeWidth={3} />
      {/* дальние силуэты: мамонты и деревья */}
      {[[1180, 262, 1], [1300, 266, 0.8], [1560, 264, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-34 0 L-30 -30 C-40 -40 -36 -60 -14 -64 C10 -70 34 -60 38 -40 C46 -36 52 -20 46 -4 L40 -4 L42 -20 L30 -30 L28 0 L20 0 L18 -24 L-14 -24 L-16 0 L-24 0 L-26 -22 Z" fill="#5a4038" /></g>)}
      <Tree x={240} y={290} s={0.26} seed={3} /><Tree x={1720} y={292} s={0.22} seed={9} />
      {/* слои грунта */}
      {[['#e2b97a', 300], ['#cf9f62', 420], ['#bf8e5a', 560], ['#d6b892', 640], ['#a37a56', 760], ['#8a6448', 880], ['#5a4234', 980]].map(([col, y], i) => (
        <path key={i} d={`M-40 ${Number(y) + (i ? Math.sin(i) * 10 : 0)} C500 ${Number(y) - 16} 1300 ${Number(y) + 18} 1980 ${Number(y) - 6} L1980 1100 L-40 1100 Z`} fill={String(col)} stroke={O} strokeWidth={3} />
      ))}
      {/* гравийный слой */}
      {Array.from({length: 120}, (_, i) => <ellipse key={i} cx={rnd(i + 900) * 1920} cy={650 + rnd(i + 950) * 90} rx={6 + rnd(i) * 10} ry={4 + rnd(i + 1) * 6} fill="#b39c80" stroke={O} strokeWidth={1.8} />)}
      {Array.from({length: 30}, (_, i) => <Tuft key={'g' + i} x={rnd(i + 1200) * 1920} y={300} h={22} seed={i} n={3} c="#9a8a4a" />)}
      {/* нефтяная жила: ствол и ветви к пруду */}
      <path d="M960 1100 C940 980 990 880 950 780 C920 700 980 620 960 540 M950 780 C880 760 820 800 760 760 M960 660 C1040 650 1100 690 1160 650 M940 900 C880 920 840 980 780 990" stroke={O} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d="M960 1100 C940 980 990 880 950 780 C920 700 980 620 960 540 M950 780 C880 760 820 800 760 760 M960 660 C1040 650 1100 690 1160 650 M940 900 C880 920 840 980 780 990" stroke="#2a201c" strokeWidth={30} fill="none" strokeLinecap="round" />
      {/* асфальтовый карман с костями */}
      <path d={pit} fill="#2b2523" stroke={O} strokeWidth={4} />
      <path d="M420 300 C700 290 1000 286 1350 300 L1340 316 C1000 304 700 306 430 316 Z" fill="#4a403b" />
      <Bone x={640} y={380} l={110} a={20} /><Bone x={820} y={460} l={130} a={-30} /><Bone x={1100} y={420} l={120} a={12} /><Bone x={980} y={500} l={90} a={60} />
      <SkullB x={760} y={360} s={0.7} a={-10} /><SkullB x={1180} y={360} s={0.6} a={20} />
      <path d="M900 330 C930 360 970 360 1000 340 M1050 350 l20 40 M700 340 l-10 30" stroke="#efe2c4" strokeWidth={8} strokeLinecap="round" fill="none" />
    </g>
  );
};
