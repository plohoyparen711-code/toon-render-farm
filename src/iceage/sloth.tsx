// Гигантский наземный ленивец (Paramylodon harlani), кодом. v3 (12-04): v1/v2 на общем риге четвероногого
// выглядели плохо (sloth_v2.tsx), поэтому ленивец нарисован отдельной иллюстрацией из деталей, обведённых по эталону
// P10 в пикселях исходника (tools/px_grid.py). Детали: хвост, дальняя задняя лапа, дальняя рука, тело, ближняя задняя
// лапа, ближняя рука, голова. Анимация «от позы к позе»: повороты деталей вокруг суставов, моргание, челюсть.
// Координаты — пиксели P10 (1992×1445); снаружи переводятся в общие единицы: земля y = 0, рост ≈ 640.
import React from 'react';
import {fur, Pt, OUTLINE} from './quad';

const C = {base: '#9b7652', shade: '#83634a', dark: '#6b5040', darkS: '#5a4335', light: '#c9a072',
  face: '#977453', snout: '#8f8277', nose: '#5a524c', mask: '#6e5442', claw: '#8e8780', clawHi: '#c4bdb3', pad: '#4f4540'};
const SW = 10;  // контур в пикселях эталона (≈ 4.5 единицы, как у других зверей)

// деталь: гладкий контур + пряди одной заливкой, общий контур без швов; всё внутреннее обрезано по контуру
let uid = 0;
const U: React.FC<{d: string; fill: string; extra?: string[]; outMask?: string; children?: React.ReactNode}> = ({d, fill, extra = [], outMask, children}) => {
  const id = React.useMemo(() => `sl${uid++}`, []);
  const all = [d, ...extra];
  return (
    <g>
      <g mask={outMask ? `url(#${outMask})` : undefined}>{all.map((p, i) => <path key={'o' + i} d={p} fill={OUTLINE} stroke={OUTLINE} strokeWidth={SW * 2} strokeLinejoin="round" />)}</g>
      {all.map((p, i) => <path key={'f' + i} d={p} fill={fill} />)}
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
// редкие пряди-«языки» наружу по контуру (обход по часовой): на каждом every-м ребре, разной длины, с наклоном назад
const tufts = (pts: Pt[], only: number[], len = 30, seed = 3) => {
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out: string[] = [];
  for (let i = 0; i < pts.length; i++) {
    if (!only.includes(i)) continue;
    const a = pts[i], b = pts[(i + 1) % pts.length], v = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(v[0], v[1]) || 1;
    const t: Pt = [v[0] / L, v[1] / L], n: Pt = [t[1], -t[0]];
    const u = 0.3 + r() * 0.4, m: Pt = [a[0] + v[0] * u, a[1] + v[1] * u], l = len * (0.6 + r() * 0.8), w = 12 + r() * 8;
    const tip: Pt = [m[0] + n[0] * l * 0.7 - t[0] * Math.abs(l) * 0.9, m[1] + n[1] * l * 0.7 - t[1] * Math.abs(l) * 0.9];
    const p1: Pt = [m[0] - t[0] * w - n[0] * 6, m[1] - t[1] * w - n[1] * 6], p2: Pt = [m[0] + t[0] * w - n[0] * 6, m[1] + t[1] * w - n[1] * 6];
    const c: Pt = [m[0] + n[0] * l * 0.5, m[1] + n[1] * l * 0.5];
    out.push(`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q${(c[0] - t[0] * w * 0.6).toFixed(1)} ${(c[1] - t[1] * w * 0.6).toFixed(1)} ${tip[0].toFixed(1)} ${tip[1].toFixed(1)} Q${(c[0] + t[0] * w * 0.3).toFixed(1)} ${(c[1] + t[1] * w * 0.3).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)} Z`);
  }
  return out;
};
// гладкий замкнутый контур через точки (Catmull-Rom → кубические Безье)
const smooth = (pts: Pt[]) => {
  const n = pts.length, P = (i: number) => pts[(i + n) % n];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + 'Z';
};
// мех: редкие длинные пряди-«языки» по контуру (обход по часовой)
const shaggy = (pts: Pt[], step = 58, amp = 22, seed = 5) => fur(pts, step, amp, true, seed);

// серповидный коготь от основания (x, y); k — масштаб, a — поворот
const Claw: React.FC<{x: number; y: number; k: number; a: number}> = ({x, y, k, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
    <path d="M-10 -12 C30 -26 78 -14 100 22 C108 36 110 52 106 66 C98 44 84 26 62 16 C38 6 14 8 -6 14 Z" fill={C.claw} stroke={OUTLINE} strokeWidth={(SW * 0.8) / k} strokeLinejoin="round" />
    <path d="M4 -10 C40 -18 76 -6 96 24" stroke={C.clawHi} strokeWidth={6 / k} fill="none" strokeLinecap="round" />
  </g>
);

const TAIL: Pt[] = [[575, 900], [552, 990], [510, 1062], [446, 1132], [366, 1198], [270, 1252], [164, 1304], [70, 1358], [12, 1396], [90, 1404], [230, 1400], [380, 1393], [520, 1374], [630, 1330], [720, 1270], [720, 1060]];
const Tail: React.FC = () => (
  <U d={smooth(TAIL)} extra={tufts(TAIL, [2, 4, 6], -22, 9)} fill={C.base}>
    <path d="M120 1385 C260 1376 420 1366 560 1330 L640 1310 L640 1392 L100 1400 Z" fill={C.shade} />
    <path d="M520 1020 C450 1110 350 1200 220 1270 C160 1300 100 1335 50 1370" stroke={C.light} strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.75} />
  </U>
);

const FAR_LEG: Pt[] = [[960, 950], [1100, 905], [1255, 925], [1305, 985], [1312, 1065], [1282, 1145], [1252, 1228], [1262, 1282], [1335, 1296], [1372, 1322], [1358, 1348], [1100, 1350], [1056, 1300], [1008, 1200], [962, 1080]];
const FarLeg: React.FC = () => (
  <g>
    <U d={smooth(FAR_LEG)} fill={C.dark}>
      <path d="M1290 1000 C1300 1080 1270 1160 1250 1230" stroke={C.darkS} strokeWidth={30} fill="none" strokeLinecap="round" />
    </U>
    <Claw x={1300} y={1302} k={0.95} a={34} /><Claw x={1336} y={1308} k={1.0} a={38} /><Claw x={1368} y={1318} k={0.9} a={44} />
  </g>
);

const FAR_ARM: Pt[] = [[1478, 432], [1562, 382], [1640, 330], [1718, 252], [1772, 192], [1822, 160], [1862, 150], [1910, 180], [1926, 240], [1902, 290], [1860, 312], [1810, 302], [1762, 332], [1700, 402], [1640, 462], [1560, 502]];
const FarArm: React.FC<{a: number}> = ({a}) => (
  <g transform={`rotate(${a} 1500 450)`}>
    <U d={smooth(FAR_ARM)} extra={tufts(FAR_ARM, [12, 13, 14], 24, 4)} fill={C.dark}>
      <path d="M1600 470 C1660 420 1720 360 1780 290" stroke={C.darkS} strokeWidth={26} fill="none" strokeLinecap="round" />
      <ellipse cx={1852} cy={246} rx={44} ry={38} fill={C.pad} transform="rotate(-30 1852 246)" />
    </U>
    <Claw x={1872} y={170} k={1.25} a={-8} /><Claw x={1906} y={206} k={1.2} a={4} /><Claw x={1916} y={248} k={1.05} a={18} />
  </g>
);

const BODY: Pt[] = [[1330, 120], [1270, 160], [1200, 215], [1100, 265], [1040, 300], [1000, 355], [950, 400], [850, 470], [750, 560], [700, 600], [632, 660],
  [590, 732], [562, 820], [546, 905], [560, 1010], [610, 1140], [640, 1250], [800, 1250], [1000, 1150], [1150, 1010], [1250, 900], [1290, 780], [1310, 690],
  [1360, 590], [1420, 490], [1462, 400], [1520, 320], [1582, 258], [1630, 180], [1640, 140], [1560, 100], [1440, 100]];
const RIM = (() => {
  const out = BODY.slice(0, 15), cx = 1050, cy = 760;
  const inner = out.map(([x, y]): Pt => { const dx = cx - x, dy = cy - y, L = Math.hypot(dx, dy); return [x + dx / L * 58, y + dy / L * 58]; }).reverse();
  return 'M' + out.map((p) => p.join(' ')).join(' L') + ' ' + fur(inner, 40, 26, false, 31).replace('M', 'L') + ' Z';
})();
const Body: React.FC = () => (
  <U d={smooth(BODY)} extra={tufts(BODY, [3, 7, 10, 13, 22, 24, 26], -28, 13)} fill={C.base}>
    <g>
      <path d="M1460 380 C1380 520 1300 640 1260 780 C1220 900 1140 1000 1020 1080 L1400 1300 L1700 400 Z" fill={C.shade} />
      <path d="M1100 520 C1060 640 1050 760 1080 880 C1100 960 1150 1000 1200 1000 L1300 700 Z" fill={C.shade} opacity={0.6} />
      <path d={RIM} fill={C.light} opacity={0.9} />
      <path d="M1180 290 C1100 360 1080 420 1090 470 M1000 420 C930 480 900 560 910 620 M860 560 C800 620 770 700 780 770 M1270 420 C1240 470 1230 520 1240 560" stroke={C.light} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M1120 610 l-18 40 l22 -12 l-14 46 M1010 760 l-16 38 l20 -10 l-12 44 M1180 820 l-16 36 l20 -10 l-10 40 M930 640 l-14 34 l18 -10 l-10 38" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.45} />
      <path d="M800 740 C850 735 890 760 905 790" stroke={OUTLINE} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
    </g>
  </U>
);

const NEAR_LEG: Pt[] = [[640, 1000], [860, 818], [950, 880], [1012, 962], [1032, 1052], [992, 1122], [962, 1200], [966, 1288], [992, 1330], [1050, 1360], [1062, 1418], [1012, 1442], [800, 1442], [702, 1426], [690, 1380], [706, 1300], [700, 1200], [652, 1100]];
const NearLeg: React.FC = () => (
  <g>
    <U d={smooth(NEAR_LEG)} extra={tufts(NEAR_LEG, [3, 5, 15, 16], 24, 7)} outMask="slBodyM" fill={C.base}>
      <path d="M860 818 C910 840 950 880 990 930 C1015 965 1032 1010 1032 1052" stroke={OUTLINE} strokeWidth={SW} fill="none" strokeLinecap="round" />
      <path d="M700 1300 C760 1330 880 1340 990 1330 L1060 1420 L1000 1446 L700 1430 Z" fill={C.shade} />
      <path d="M880 850 C950 910 990 980 1000 1050" stroke={C.light} strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.85} />
      <path d="M940 1210 C945 1250 950 1280 960 1300" stroke={C.light} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M760 1060 C800 1100 820 1160 810 1220" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
    </U>
    <Claw x={996} y={1352} k={0.85} a={40} /><Claw x={1030} y={1366} k={0.9} a={44} /><Claw x={1058} y={1386} k={0.8} a={50} />
  </g>
);

const NEAR_ARM: Pt[] = [[1290, 432], [1380, 400], [1460, 395], [1560, 405], [1650, 400], [1740, 370], [1800, 350], [1850, 345], [1900, 372], [1926, 420], [1910, 470], [1870, 486],
  [1830, 470], [1760, 466], [1680, 476], [1600, 492], [1540, 516], [1460, 560], [1380, 580], [1310, 562], [1262, 522], [1252, 470]];
const NearArm: React.FC<{a: number}> = ({a}) => (
  <g transform={`rotate(${a} 1340 480)`}>
    <U d={smooth(NEAR_ARM)} extra={tufts(NEAR_ARM, [13, 15, 17], 30, 11)} fill={C.base}>
      <path d="M1380 410 C1500 400 1640 404 1760 372" stroke={C.light} strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.85} />
      <path d="M1460 560 C1540 520 1620 492 1700 480 L1840 476 L1840 520 L1440 600 Z" fill={C.shade} />
      <path d="M1840 380 C1860 400 1872 430 1868 460" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
    </U>
    <Claw x={1896} y={378} k={1.3} a={10} /><Claw x={1918} y={418} k={1.25} a={22} /><Claw x={1908} y={458} k={1.1} a={36} />
  </g>
);

const HEAD: Pt[] = [[1330, 118], [1380, 85], [1450, 55], [1530, 30], [1600, 15], [1660, 12], [1702, 16], [1726, 30], [1740, 55], [1736, 80], [1716, 96], [1690, 106],
  [1662, 124], [1642, 150], [1600, 172], [1520, 176], [1440, 168], [1370, 150]];
const Head: React.FC<{a: number; jaw: number; blink: boolean}> = ({a, jaw, blink}) => (
  <g transform={`rotate(${a} 1420 150)`}>
    {jaw > 0.05 && <path d={`M1600 140 L1700 104 L${1690 - jaw * 20} ${110 + jaw * 60} Z`} fill="#5b2a20" stroke={OUTLINE} strokeWidth={SW * 0.8} strokeLinejoin="round" />}
    <g transform={`rotate(${jaw * 22} 1600 140)`}>
      <U d={smooth([[1590, 140], [1696, 104], [1690, 130], [1660, 152], [1620, 160]])} fill={C.face} />
    </g>
    <U d={smooth(HEAD)} fill={C.face}>
      <path d={smooth([[1648, 14], [1704, 16], [1730, 32], [1742, 58], [1734, 82], [1712, 98], [1680, 100], [1656, 84], [1644, 50]])} fill={C.snout} />
      <path d={smooth([[1548, 66], [1580, 50], [1612, 62], [1620, 90], [1596, 106], [1562, 98]])} fill={C.mask} opacity={0.75} />
      <path d="M1360 110 C1440 70 1540 38 1640 24" stroke={C.light} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M1520 170 C1540 190 1560 200 1580 205" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
    </U>
    <ellipse cx={1702} cy={42} rx={22} ry={16} fill={C.nose} transform="rotate(30 1702 42)" />
    <path d="M1716 96 C1700 94 1680 96 1664 104" stroke={OUTLINE} strokeWidth={6} fill="none" strokeLinecap="round" />
    {blink ? <path d="M1568 74 q14 6 28 0" stroke={OUTLINE} strokeWidth={7} fill="none" strokeLinecap="round" />
      : <g><circle cx={1582} cy={72} r={11} fill="#2a1a10" /><circle cx={1585} cy={68} r={3.5} fill="#f3e7d4" /></g>}
    <path d="M1560 52 q22 -12 46 0" stroke={OUTLINE} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
    <U d={smooth([[1414, 128], [1428, 108], [1456, 108], [1472, 126], [1466, 146], [1440, 150]])} fill={C.face}>
      <path d="M1428 132 C1432 118 1452 116 1460 130" stroke={OUTLINE} strokeWidth={5} fill="none" strokeLinecap="round" />
    </U>
  </g>
);

export type SlothPose = {head: number; jaw: number; blink: boolean; armN: number; armF: number; lean: number};
export const SLOTH_REST: SlothPose = {head: 0, jaw: 0, blink: false, armN: 0, armF: 0, lean: 0};

// в общих единицах: земля y = 0, x = 0 — середина туловища; рост ≈ 640
export const SlothArt: React.FC<{p: SlothPose}> = ({p}) => {
  const L = `rotate(${p.lean} 820 1380)`;
  return (
    <g transform="scale(0.4485) translate(-1327 -1435)">
      <defs><mask id="slBodyM" maskUnits="userSpaceOnUse" x={-100} y={-100} width={2300} height={1700}><rect x={-100} y={-100} width={2300} height={1700} fill="#fff" /><path d={smooth(BODY)} fill="#000" /></mask></defs>
      <Tail />
      <g transform={L}><FarArm a={p.armF} /></g>
      <FarLeg />
      <g transform={L}><Body /></g>
      <NearLeg />
      <g transform={L}>
        <NearArm a={p.armN} />
        <Head a={p.head} jaw={p.jaw} blink={p.blink} />
      </g>
    </g>
  );
};
