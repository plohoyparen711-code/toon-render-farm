// Водопой, нарисованный кодом (12-04) — замена F1b. Тот же план: пруд по центру (вода ~ y 600), дальний берег ~ y 480,
// горизонт ~ y 320, закатное солнце за холмами. Плоский стиль: тонкий тёмно-коричневый контур, заливка + один тон тени.
import React from 'react';
import {smooth, Pt} from './views';

export const O = '#4a2a18';
export const C = {
  sky0: '#e49a78', sky1: '#eeae84', sky2: '#f4c491', sky3: '#f8d7a0', cloud: '#c98a86', cloudHi: '#f2c3a0',
  sun: '#f7c79a', sunRim: '#f9dcb4',
  hillFar: '#a98aa0', hillFarS: '#977993', hill: '#8a6c8c', hillS: '#76597a', hillNear: '#7d6d72',
  plain: '#e3b566', plainS: '#cf9d4f', plainHi: '#ecc47c', grass: '#b8853c', grassHi: '#f0cd86',
  tree: '#6f6a3c', treeS: '#57532e', trunk: '#5a3e2a', bush: '#8b7a45', bushS: '#6e6034',
  tar: '#3b3331', tarS: '#2b2523', tarHi: '#5a504b', water: '#3e4753', waterS: '#343c47', waterHi: '#8c9cab', waterHi2: '#b7c4cf',
};
// детерминированный шум
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export const Cloud: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g>
    <path d={smooth([[x - w / 2, y + 10], [x - w * 0.36, y - 8], [x - w * 0.12, y - 22], [x + w * 0.1, y - 14], [x + w * 0.3, y - 26], [x + w / 2, y + 2], [x + w * 0.4, y + 14], [x - w * 0.4, y + 16]])} fill={C.cloud} stroke={O} strokeWidth={3} />
    <path d={`M${x - w * 0.3} ${y - 6} q${w * 0.2} -16 ${w * 0.4} -6`} stroke={C.cloudHi} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);
// дерево: ствол с ветвями + кроны-облака с тенью снизу
export const Tree: React.FC<{x: number; y: number; s: number; seed: number}> = ({x, y, s, seed}) => {
  const blobs: [number, number, number][] = [[-70, -150, 62], [0, -190, 74], [72, -150, 60], [-120, -110, 44], [120, -112, 46], [-30, -120, 56], [40, -118, 54]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={10} cy={4} rx={150} ry={16} fill={C.plainS} opacity={0.8} />
      <path d="M-14 0 C-10 -40 -16 -70 -6 -100 C-40 -120 -70 -126 -100 -116 M-6 -100 C10 -130 30 -140 70 -136 M-4 -96 C0 -130 -4 -150 4 -170" stroke={O} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M-14 0 C-10 -40 -16 -70 -6 -100 C-40 -120 -70 -126 -100 -116 M-6 -100 C10 -130 30 -140 70 -136 M-4 -96 C0 -130 -4 -150 4 -170" stroke={C.trunk} strokeWidth={22} fill="none" strokeLinecap="round" />
      {blobs.map(([bx, by, r], i) => <circle key={'o' + i} cx={bx} cy={by} r={r + 4 * (1 + rnd(seed + i) * 0.3)} fill={O} />)}
      {blobs.map(([bx, by, r], i) => <circle key={'f' + i} cx={bx} cy={by} r={r} fill={C.tree} />)}
      {blobs.map(([bx, by, r], i) => <path key={'s' + i} d={`M${bx - r * 0.9} ${by + r * 0.2} A${r} ${r} 0 0 0 ${bx + r * 0.9} ${by + r * 0.2} Q${bx} ${by + r * 0.5} ${bx - r * 0.9} ${by + r * 0.2}Z`} fill={C.treeS} />)}
      {[[-60, -180], [20, -222], [90, -170]].map(([a, b], i) => <path key={'h' + i} d={`M${a - 20} ${b} q20 -14 40 -2`} stroke="#8d8650" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>
  );
};
export const Bush: React.FC<{x: number; y: number; w: number; h: number; seed: number}> = ({x, y, w, h, seed}) => {
  const n = 7, pts: Pt[] = [[x - w / 2, y]];
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (1 - i / n), r = 0.82 + rnd(seed + i) * 0.3;
    pts.push([x + Math.cos(a) * w / 2 * r, y - Math.sin(a) * h * r]);
  }
  pts.push([x + w / 2, y]);
  const d = smooth(pts);
  return (
    <g>
      <path d={d} fill={C.bush} stroke={O} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x - w * 0.45} ${y - h * 0.15} Q${x} ${y - h * 0.5} ${x + w * 0.48} ${y - h * 0.1} L${x + w / 2} ${y} L${x - w / 2} ${y} Z`} fill={C.bushS} />
      {Array.from({length: 4}, (_, i) => <path key={i} d={`M${x - w * 0.3 + i * w * 0.18} ${y - h * (0.55 + rnd(seed + 20 + i) * 0.2)} q${w * 0.05} -10 ${w * 0.1} 0`} stroke={O} strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />)}
    </g>
  );
};
// пучок травинок: изогнутые острые листья
export const Tuft: React.FC<{x: number; y: number; h: number; seed: number; c?: string; n?: number}> = ({x, y, h, seed, c = C.grass, n = 5}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const a = (i - (n - 1) / 2) * 0.32 + (rnd(seed + i) - 0.5) * 0.3, hh = h * (0.7 + rnd(seed + 9 + i) * 0.5);
      const tx = x + Math.sin(a) * hh, ty = y - Math.cos(a) * hh, w = Math.max(5, h * 0.1);
      return <path key={i} d={`M${x - w} ${y} Q${x + Math.sin(a) * hh * 0.4 - w * 0.4} ${y - hh * 0.55} ${tx} ${ty} Q${x + Math.sin(a) * hh * 0.4 + w * 0.6} ${y - hh * 0.5} ${x + w} ${y} Z`} fill={c} stroke={h < 22 ? "none" : h < 60 ? "#8a5f2c" : O} strokeWidth={h < 60 ? 1.8 : 2.6} strokeLinejoin="round" />;
    })}
  </g>
);
// метёлка злака (передний план)
export const Reed: React.FC<{x: number; y: number; h: number; lean: number}> = ({x, y, h, lean}) => (
  <g>
    <path d={`M${x} ${y} Q${x + lean * 0.3} ${y - h * 0.6} ${x + lean} ${y - h}`} stroke={O} strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d={`M${x} ${y} Q${x + lean * 0.3} ${y - h * 0.6} ${x + lean} ${y - h}`} stroke={C.grass} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    <ellipse cx={x + lean * 1.04} cy={y - h - 30} rx={9} ry={34} transform={`rotate(${lean * 0.25} ${x + lean * 1.04} ${y - h - 30})`} fill={C.plainS} stroke={O} strokeWidth={3} />
  </g>
);

export const WaterholeBG: React.FC<{mood?: 'dusk' | 'day'}> = () => {
  // пруд: внешний битумный край, вода, блики
  const tarEdge = smooth([[230, 600], [330, 540], [520, 488], [760, 466], [1000, 470], [1240, 470], [1420, 500], [1600, 548], [1760, 600], [1700, 660], [1500, 720], [1250, 760], [960, 780], [680, 760], [440, 720], [280, 670]]);
  const water = smooth([[360, 600], [480, 548], [700, 514], [960, 506], [1200, 512], [1420, 540], [1580, 590], [1520, 640], [1320, 682], [1060, 700], [800, 692], [560, 668], [400, 636]]);
  return (
    <g>
      {/* небо полосами */}
      <rect x={0} y={0} width={1920} height={1080} fill={C.sky0} />
      <rect x={0} y={110} width={1920} height={400} fill={C.sky1} />
      <rect x={0} y={180} width={1920} height={400} fill={C.sky2} />
      <rect x={0} y={236} width={1920} height={400} fill={C.sky3} />
      <Cloud x={340} y={86} w={260} /><Cloud x={1380} y={72} w={300} /><Cloud x={1700} y={104} w={180} /><Cloud x={760} y={146} w={170} />
      {/* солнце */}
      <circle cx={1000} cy={222} r={96} fill={C.sunRim} opacity={0.6} />
      <circle cx={1000} cy={222} r={78} fill={C.sun} stroke={O} strokeWidth={3} />
      {/* холмы: дальние, средние */}
      <path d={smooth([[-40, 300], [200, 228], [420, 214], [640, 250], [880, 262], [1120, 244], [1340, 232], [1560, 212], [1780, 230], [1980, 260], [1980, 340], [-40, 340]])} fill={C.hillFar} stroke={O} strokeWidth={3} />
      <path d={smooth([[-40, 300], [200, 228], [420, 214], [640, 250], [880, 262], [1120, 244], [1340, 232], [1560, 212], [1780, 230], [1980, 260], [1980, 300], [-40, 310]])} fill="none" />
      <path d="M380 220 C430 260 470 300 560 320 L300 330 Z M1500 218 C1540 260 1600 300 1700 320 L1440 330 Z" fill={C.hillFarS} />
      <path d={smooth([[-40, 300], [160, 254], [340, 262], [520, 290], [700, 304], [900, 298], [1080, 284], [1260, 266], [1460, 280], [1660, 260], [1840, 270], [1980, 290], [1980, 360], [-40, 360]])} fill={C.hill} stroke={O} strokeWidth={3} />
      <path d="M160 256 C220 290 300 316 420 330 L80 340 Z M1660 262 C1700 296 1760 320 1860 334 L1560 342 Z M1260 268 C1300 300 1360 320 1440 330 L1180 336 Z" fill={C.hillS} />
      <path d="M-40 316 C200 300 400 318 700 326 C1000 334 1300 318 1600 314 C1760 312 1880 318 1980 322 L1980 360 L-40 360 Z" fill={C.hillNear} stroke={O} strokeWidth={3} />
      {/* равнина */}
      <path d="M-40 330 C400 324 1500 326 1980 332 L1980 1100 L-40 1100 Z" fill={C.plain} stroke={O} strokeWidth={3} />
      {[[380, 20], [440, 30], [520, 26]].map(([y, h], i) => <path key={i} d={`M-40 ${y} C500 ${y - 10} 1400 ${y + 10} 1980 ${y - 4} L1980 ${y + h} C1400 ${y + h + 10} 500 ${y + h - 6} -40 ${y + h} Z`} fill={C.plainHi} opacity={0.55} />)}
      {/* дальние кусты и деревья */}
      <Bush x={490} y={420} w={90} h={22} seed={3} /><Bush x={760} y={376} w={70} h={16} seed={5} /><Bush x={1190} y={378} w={84} h={18} seed={7} />
      <Bush x={1840} y={452} w={160} h={44} seed={11} /><Bush x={60} y={500} w={160} h={44} seed={13} />
      <Tree x={570} y={348} s={0.32} seed={21} /><Tree x={1440} y={344} s={0.36} seed={31} /><Tree x={1570} y={362} s={0.3} seed={41} />
      <Tree x={330} y={428} s={0.82} seed={51} />
      {/* травинки по равнине */}
      {Array.from({length: 150}, (_, i) => {
        const x = rnd(i * 3) * 1920, y = 380 + rnd(i * 3 + 1) * 120;
        return <Tuft key={i} x={x} y={y} h={10 + (y - 380) * 0.12} seed={i * 7} n={3} c={rnd(i + 50) > 0.5 ? C.plainS : C.grass} />;
      })}
      {/* пруд */}
      <path d={tarEdge} fill={C.tar} stroke={O} strokeWidth={4} />
      <path d={smooth([[260, 640], [440, 700], [700, 740], [960, 752], [1240, 736], [1500, 700], [1730, 620], [1700, 660], [1500, 720], [1250, 760], [960, 780], [680, 760], [440, 720], [280, 670]])} fill={C.tarS} />
      {[[400, 690, 70], [620, 730, 90], [1180, 744, 80], [1560, 668, 60], [880, 486, 60], [1330, 494, 70]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={10} fill={C.tarHi} stroke={O} strokeWidth={2.5} />)}
      <path d={water} fill={C.water} stroke={O} strokeWidth={3.5} />
      <path d={smooth([[400, 610], [560, 650], [800, 676], [1060, 684], [1320, 664], [1520, 630], [1320, 682], [1060, 700], [800, 692], [560, 668], [400, 636]])} fill={C.waterS} />
      <path d="M700 548 C780 530 860 534 900 548 C860 560 780 562 700 548Z M1020 540 C1120 524 1220 528 1260 540 C1200 552 1100 556 1020 540Z M600 640 C660 630 720 632 760 640 C720 648 650 650 600 640Z M1160 628 C1240 616 1320 618 1360 628 C1310 638 1220 640 1160 628Z" fill={C.waterHi} />
      <path d="M760 546 L860 546 M1080 538 L1200 538" stroke={C.waterHi2} strokeWidth={4} strokeLinecap="round" />
      {/* трава по краю пруда (дальний и ближний берег) */}
      {Array.from({length: 26}, (_, i) => <Tuft key={'f' + i} x={300 + i * 56 + rnd(i + 100) * 20} y={520 - Math.sin((i / 25) * Math.PI) * 50} h={26} seed={i + 200} n={4} c={C.plainS} />)}
      {Array.from({length: 30}, (_, i) => <Tuft key={'n' + i} x={280 + i * 50 + rnd(i + 300) * 20} y={736 + Math.sin((i / 29) * Math.PI) * 60} h={40} seed={i + 400} n={5} c={i % 3 === 0 ? C.grass : C.plainHi} />)}
      {/* передний план: кусты, пучки, метёлки */}
      <Bush x={60} y={720} w={240} h={70} seed={61} /><Bush x={1850} y={780} w={220} h={64} seed={71} />
      {Array.from({length: 40}, (_, i) => {
        const x = rnd(i * 5 + 500) * 1920, y = 820 + rnd(i * 5 + 501) * 260;
        return <Tuft key={'g' + i} x={x} y={y} h={30 + (y - 820) * 0.25} seed={i * 11 + 600} n={5} c={rnd(i + 700) > 0.6 ? C.plainS : C.grass} />;
      })}
      <Bush x={150} y={1090} w={420} h={180} seed={81} />
      <Tuft x={1740} y={1090} h={200} seed={900} n={7} /><Tuft x={160} y={1090} h={170} seed={910} n={6} />
      <Reed x={1700} y={1090} h={220} lean={-30} /><Reed x={1770} y={1090} h={260} lean={20} /><Reed x={1830} y={1090} h={200} lean={40} />
      <Reed x={90} y={1090} h={210} lean={20} /><Reed x={40} y={1090} h={170} lean={-16} />
    </g>
  );
};
