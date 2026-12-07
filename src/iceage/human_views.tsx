// Путник с разных ракурсов (12-04): анфас, 3/4 спереди, со спины, 3/4 со спины. Палитра и пропорции — как в боковом
// виде (human.tsx, рост 1700 единиц): бордовая шапка, охристая куртка, серо-зелёный рюкзак, оливковые штаны, ботинки.
import React from 'react';
import {U, Line, smooth, mirror, Pt, OUT, View} from './views';

const H = {
  jacket: '#d6913f', jacketS: '#b8742e', jacketHi: '#e2a556', jacketFar: '#a9662a',
  pants: '#5f5b3f', pantsS: '#4f4b33', pantsFar: '#48452f', boot: '#6b4a38', bootS: '#57392a', bootFar: '#4f3527', sole: '#3b2a20',
  skin: '#eeb18f', skinS: '#d38f6e', beanie: '#8e3d24', beanieB: '#7a3320', hair: '#4a3326', pack: '#5c6352', packS: '#474d40', packHi: '#6c735f', strap: '#4c5243',
};
export type HumanViewPose = {blink?: boolean; head?: number};

// нога-столб в штанине + ботинок; heel — вид сзади (пятка)
const Leg: React.FC<{id: string; x: number; w?: number; fill: string; boot: string; heel?: boolean; toe?: number}> = ({id, x, w = 116, fill, boot, heel, toe = 0}) => (
  <g>
    <U id={`${id}l`} d={smooth([[x - w / 2, -900], [x - w / 2 - 2, -640], [x - w * 0.44, -480], [x - w * 0.36, -130], [x + w * 0.36, -130], [x + w * 0.44, -480], [x + w / 2 + 2, -640], [x + w / 2, -900]])} fill={fill}>
      <path d={`M${x + w * 0.12} -900 L${x + w * 0.16} -96 L${x + w} -96 L${x + w} -900 Z`} fill={H.pantsS} opacity={0.6} />
      <Line d={`M${x - w * 0.3} -520 q${w * 0.3} 14 ${w * 0.6} 0`} w={3} o={0.5} />
    </U>
    <U id={`${id}b`} d={smooth([[x - w * 0.48, -150], [x - w * 0.66, -50], [x - w * 0.62, 0], [x + w * 0.62 + toe, 0], [x + w * 0.66 + toe, -50 + toe * 0.2], [x + w * 0.48, -150]])} fill={boot}>
      <rect x={x - w} y={-16} width={w * 2} height={20} fill={H.sole} />
      {!heel && <Line d={`M${x - w * 0.2} -100 L${x + w * 0.2} -100 M${x - w * 0.24} -76 L${x + w * 0.24} -76`} w={3} c={H.sole} />}
      {heel && <path d={`M${x - w * 0.36} -16 L${x - w * 0.3} -60 L${x + w * 0.3} -60 L${x + w * 0.36} -16 Z`} fill={H.bootS} />}
    </U>
  </g>
);
// рукав + кисть
const Arm: React.FC<{id: string; s: 1 | -1; x?: number; w?: number; fill: string}> = ({id, s, x = 222, w = 74, fill}) => (
  <g>
    <U id={`${id}h`} d={smooth([[s * (x + 4) - 28, -880], [s * (x + 8) - 32, -826], [s * (x + 6), -786], [s * (x + 8) + 32, -826], [s * (x + 4) + 28, -880]])} fill={H.skin} />
    <U id={`${id}a`} d={smooth([[s * (x - 24), -1396], [s * (x + w * 0.5 + 6), -1350], [s * (x + w * 0.5 + 12), -1120], [s * (x + w * 0.5), -868], [s * (x - w * 0.5), -868], [s * (x - w * 0.5 + 6), -1120], [s * (x - w * 0.6), -1330]])} fill={fill}>
      <rect x={Math.min(s * (x - w), s * (x + w))} y={-908} width={w * 2} height={40} fill={H.jacketS} />
      <Line d={`M${s * (x - 10)} -1180 q${s * 14} 10 ${s * 30} 0`} w={3} o={0.5} />
    </U>
  </g>
);
const HoldArm: React.FC<{id: string; s: 1 | -1; x?: number; grip: Pt; fill: string}> = ({id, s, x = 200, grip, fill}) => {
  const sh: Pt = [s * (x - 10), -1370], el: Pt = [s * (x + 6), -1130];
  const seg = (a: Pt, b: Pt, w0: number, w1: number) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    return smooth([[a[0] + nx * w0 / 2, a[1] + ny * w0 / 2], [b[0] + nx * w1 / 2, b[1] + ny * w1 / 2], [b[0] - nx * w1 / 2, b[1] - ny * w1 / 2], [a[0] - nx * w0 / 2, a[1] - ny * w0 / 2]]);
  };
  return (
    <g>
      <U id={`${id}u`} d={[seg(sh, el, 92, 76), seg(el, grip, 76, 66)]} fill={fill}>
        <Line d={`M${el[0] - s * 20} ${el[1] - 10} q${s * 20} 16 ${s * 40} 0`} w={3} o={0.5} />
      </U>
      <U id={`${id}h`} d={smooth([[grip[0] - 30, grip[1] - 24], [grip[0] + 30, grip[1] - 26], [grip[0] + 34, grip[1] + 20], [grip[0] - 26, grip[1] + 26]])} fill={H.skin} />
    </g>
  );
};
const Beanie: React.FC<{id: string; dx?: number; w?: number}> = ({id, dx = 0, w = 96}) => (
  <g>
    <U id={`${id}bd`} d={smooth([[dx - w * 0.96, -1612], [dx - w, -1664], [dx - w * 0.72, -1712], [dx, -1732], [dx + w * 0.72, -1712], [dx + w, -1664], [dx + w * 0.96, -1612]])} fill={H.beanie}>
      <path d={`M${dx - w} -1690 C${dx - w * 0.4} -1730 ${dx + w * 0.4} -1730 ${dx + w} -1690`} stroke="#a65032" strokeWidth={10} fill="none" opacity={0.7} />
    </U>
    <U id={`${id}bb`} d={smooth([[dx - w * 1.02, -1644], [dx + w * 1.02, -1644], [dx + w * 1.04, -1604], [dx - w * 1.04, -1604]])} fill={H.beanieB}>
      {Array.from({length: 9}, (_, i) => <Line key={i} d={`M${dx - w + (i + 0.5) * (w * 2 / 9)} -1640 l0 34`} w={3} c="#5e2616" o={0.7} />)}
    </U>
  </g>
);
const Face: React.FC<{id: string; dx?: number; w?: number; turn?: number; blink?: boolean}> = ({id, dx = 0, w = 84, turn = 0, blink}) => {
  // turn 0 — анфас, 1 — 3/4 вправо: черты сдвигаются к правому краю, дальний глаз уже
  const ex1 = dx - 32 + turn * 30, ex2 = dx + 32 + turn * 22, nx = dx + turn * 40;
  return (
    <g>
      <ellipse cx={dx - w - 4 + turn * 14} cy={-1575} rx={14} ry={26} fill={H.skin} stroke={OUT} strokeWidth={4} />
      {turn < 0.5 && <ellipse cx={dx + w + 4} cy={-1575} rx={14} ry={26} fill={H.skin} stroke={OUT} strokeWidth={4} />}
      <U id={`${id}f`} d={smooth([[dx - w, -1600], [dx - w + 4, -1530], [dx - w * 0.6 + turn * 10, -1478], [dx + turn * 12, -1462], [dx + w * 0.6 + turn * 6, -1478], [dx + w + turn * 6, -1530], [dx + w + turn * 8, -1600], [dx + w * 0.7, -1650], [dx - w * 0.7, -1650]])} fill={H.skin}>
        <path d={`M${dx - w} -1640 C${dx - w * 0.7} -1560 ${dx - w * 0.6} -1500 ${dx - w * 0.4} -1460 L${dx - w - 20} -1460 Z`} fill={H.skinS} opacity={0.6} />
      </U>
      {/* волосы из-под шапки */}
      <path d={`M${dx - w + 2} -1620 q6 22 2 40 M${dx + w - 2} -1620 q-6 22 -2 40`} stroke={H.hair} strokeWidth={14} strokeLinecap="round" />
      {blink ? (
        <Line d={`M${ex1 - 9} -1572 q9 4 18 0 M${ex2 - 8 * (1 - turn * 0.3)} -1572 q8 4 ${16 * (1 - turn * 0.3)} 0`} w={4} />
      ) : (
        <g>
          <ellipse cx={ex1} cy={-1572} rx={7} ry={11} fill="#20140e" />
          <ellipse cx={ex2} cy={-1572} rx={7 * (1 - turn * 0.3)} ry={11} fill="#20140e" />
          <circle cx={ex1 + 2} cy={-1576} r={2.2} fill="#fff" /><circle cx={ex2 + 2} cy={-1576} r={2.2} fill="#fff" />
        </g>
      )}
      <Line d={`M${ex1 - 14} -1596 q14 -8 26 -2 M${ex2 - 12} -1598 q12 -6 24 2`} w={5} c={H.hair} />
      <Line d={`M${nx} -1570 L${nx + 6 + turn * 18} -1530 L${nx - 6 + turn * 6} -1526`} w={3.5} c={H.skinS} />
      <Line d={`M${dx - 18 + turn * 24} -1500 q${18} 6 ${36 - turn * 6} 0`} w={3.5} c="#9a5a44" />
    </g>
  );
};

/* ---------- анфас ---------- */
const Front: React.FC<{p: HumanViewPose; id: string}> = ({p, id}) => (
  <g>
    <Leg id={`${id}L`} x={-66} fill={H.pants} boot={H.boot} /><Leg id={`${id}R`} x={66} fill={H.pants} boot={H.boot} />
    <Arm id={`${id}aR`} s={1} x={212} fill={H.jacket} />
    <U id={`${id}j`} d={smooth([[-200, -1396], [-150, -1420], [-60, -1430], [60, -1430], [150, -1420], [200, -1396], [214, -1200], [198, -960], [182, -880], [-182, -880], [-198, -960], [-214, -1200]])} fill={H.jacket}>
      <path d="M90 -1430 C120 -1200 120 -1000 110 -870 L230 -870 L230 -1430 Z" fill={H.jacketS} opacity={0.7} />
      <rect x={-220} y={-940} width={440} height={60} fill={H.jacketS} />
      <Line d="M0 -1420 L0 -880" w={4} />
      <Line d="M-150 -1100 l80 0 M70 -1100 l80 0" w={3.5} o={0.7} />
      {/* лямки рюкзака */}
      {[-1, 1].map((s) => <path key={s} d={`M${s * 74} -1430 L${s * 108} -1430 L${s * 134} -1080 L${s * 100} -1080 Z`} fill={H.strap} stroke={OUT} strokeWidth={3} />)}
    </U>
    <HoldArm id={`${id}aL`} s={-1} x={206} grip={[-112, -1236]} fill={H.jacket} />
    <rect x={-38} y={-1500} width={76} height={90} fill={H.skin} stroke={OUT} strokeWidth={4} />
    <U id={`${id}co`} d={smooth([[-86, -1440], [-50, -1484], [0, -1470], [50, -1484], [86, -1440], [40, -1414], [-40, -1414]])} fill={H.jacketS} />
    <g transform={`rotate(${p.head ?? 0} 0 -1480) translate(0 -1480) scale(1.14) translate(0 1480)`}><Face id={id} blink={p.blink} /><Beanie id={id} /></g>
  </g>
);
/* ---------- 3/4 спереди (смотрит вправо-на-нас) ---------- */
const Q3F: React.FC<{p: HumanViewPose; id: string}> = ({p, id}) => (
  <g>
    <U id={`${id}pk`} d={smooth([[-120, -1400], [-236, -1370], [-262, -1080], [-226, -990], [-150, -1000]])} fill={H.pack}><path d="M-200 -1400 L-200 -980 L-300 -980 L-300 -1400 Z" fill={H.packS} /></U>
    <Leg id={`${id}R`} x={56} w={88} fill={H.pantsFar} boot={H.bootFar} toe={46} /><Leg id={`${id}L`} x={-44} fill={H.pants} boot={H.boot} toe={56} />
    <Arm id={`${id}aR`} s={1} x={178} w={58} fill={H.jacketFar} />
    <U id={`${id}j`} d={smooth([[-176, -1396], [-120, -1426], [40, -1432], [140, -1414], [176, -1384], [186, -1200], [170, -960], [156, -880], [-162, -880], [-180, -960], [-192, -1200]])} fill={H.jacket}>
      <path d="M100 -1430 C130 -1200 130 -1000 120 -870 L230 -870 L230 -1430 Z" fill={H.jacketS} opacity={0.7} />
      <rect x={-220} y={-940} width={440} height={60} fill={H.jacketS} />
      <Line d="M34 -1426 L40 -880" w={4} />
      <Line d="M-130 -1100 l80 0 M70 -1100 l60 0" w={3.5} o={0.7} />
      <path d="M-70 -1426 L-38 -1426 L-20 -1080 L-52 -1080 Z" fill={H.strap} stroke={OUT} strokeWidth={3} />
      <path d="M108 -1420 L130 -1416 L144 -1090 L122 -1090 Z" fill={H.strap} stroke={OUT} strokeWidth={3} />
    </U>
    <HoldArm id={`${id}aL`} s={-1} x={186} grip={[-40, -1236]} fill={H.jacket} />
    <rect x={-26} y={-1500} width={70} height={90} fill={H.skin} stroke={OUT} strokeWidth={4} />
    <U id={`${id}co`} d={smooth([[-70, -1440], [-36, -1484], [14, -1474], [64, -1482], [92, -1440], [50, -1414], [-30, -1414]])} fill={H.jacketS} />
    <g transform={`rotate(${p.head ?? 0} 10 -1480) translate(10 -1480) scale(1.14) translate(-10 1480)`}><Face id={id} dx={8} w={78} turn={1} blink={p.blink} /><Beanie id={id} dx={8} w={92} /></g>
  </g>
);
/* ---------- со спины ---------- */
const Back: React.FC<{p: HumanViewPose; id: string}> = ({p, id}) => (
  <g>
    <Leg id={`${id}L`} x={-66} fill={H.pants} boot={H.boot} heel /><Leg id={`${id}R`} x={66} fill={H.pants} boot={H.boot} heel />
    <Arm id={`${id}aL`} s={-1} fill={H.jacket} /><Arm id={`${id}aR`} s={1} fill={H.jacket} />
    <U id={`${id}j`} d={smooth([[-200, -1396], [-150, -1420], [-60, -1430], [60, -1430], [150, -1420], [200, -1396], [214, -1200], [198, -960], [182, -880], [-182, -880], [-198, -960], [-214, -1200]])} fill={H.jacket}>
      <path d="M-90 -1430 C-120 -1200 -120 -1000 -110 -870 L-230 -870 L-230 -1430 Z" fill={H.jacketS} opacity={0.7} />
      <rect x={-220} y={-940} width={440} height={60} fill={H.jacketS} />
    </U>
    <rect x={-38} y={-1500} width={76} height={90} fill={H.skinS} stroke={OUT} strokeWidth={4} />
    <g transform={`rotate(${p.head ?? 0} 0 -1480) translate(0 -1480) scale(1.14) translate(0 1480)`}>
      {[-1, 1].map((s) => <ellipse key={s} cx={s * 88} cy={-1575} rx={14} ry={26} fill={H.skin} stroke={OUT} strokeWidth={4} />)}
      <U id={`${id}hb`} d={smooth([[-84, -1600], [-80, -1530], [-50, -1486], [0, -1476], [50, -1486], [80, -1530], [84, -1600], [60, -1650], [-60, -1650]])} fill={H.hair}>
        <path d="M-84 -1500 C-40 -1490 40 -1490 84 -1500 L84 -1460 L-84 -1460 Z" fill={H.skinS} />
      </U>
      <Beanie id={id} />
    </g>
    {/* рюкзак */}
    <U id={`${id}pk`} d={smooth([[-150, -1396], [-166, -1300], [-164, -1030], [-140, -990], [140, -990], [164, -1030], [166, -1300], [150, -1396], [0, -1420]])} fill={H.pack}>
      <path d="M90 -1420 C120 -1300 120 -1100 100 -980 L200 -980 L200 -1420 Z" fill={H.packS} />
      <path d="M-150 -1396 C-80 -1340 80 -1340 150 -1396 L150 -1430 L-150 -1430 Z" fill={H.packHi} />
    </U>
    <U id={`${id}pf`} d={smooth([[-150, -1396], [-120, -1330], [0, -1312], [120, -1330], [150, -1396], [0, -1420]])} fill={H.packHi} />
    <U id={`${id}pp`} d={smooth([[-110, -1180], [110, -1180], [118, -1030], [96, -1010], [-96, -1010], [-118, -1030]])} fill={H.packS}>
      <Line d="M-100 -1150 L100 -1150" w={3} c="#3a4034" />
    </U>
    <Line d="M-130 -1250 L-20 -1250 M20 -1250 L130 -1250" w={4} c="#3a4034" o={0.8} />
  </g>
);
/* ---------- 3/4 со спины (уходит вправо-от-нас) ---------- */
const Q3B: React.FC<{p: HumanViewPose; id: string}> = ({p, id}) => (
  <g>
    <Leg id={`${id}R`} x={48} w={88} fill={H.pantsFar} boot={H.bootFar} heel /><Leg id={`${id}L`} x={-52} fill={H.pants} boot={H.boot} heel />
    <Arm id={`${id}aR`} s={1} x={180} w={58} fill={H.jacketFar} />
    <U id={`${id}j`} d={smooth([[-180, -1396], [-130, -1424], [40, -1432], [140, -1414], [176, -1384], [186, -1200], [170, -960], [156, -880], [-162, -880], [-180, -960], [-194, -1200]])} fill={H.jacket}>
      <path d="M-80 -1430 C-110 -1200 -110 -1000 -100 -870 L-230 -870 L-230 -1430 Z" fill={H.jacketS} opacity={0.7} />
      <rect x={-220} y={-940} width={440} height={60} fill={H.jacketS} />
    </U>
    <rect x={-20} y={-1500} width={70} height={90} fill={H.skinS} stroke={OUT} strokeWidth={4} />
    <g transform={`rotate(${p.head ?? 0} 10 -1480) translate(10 -1480) scale(1.14) translate(-10 1480)`}>
      <U id={`${id}hb`} d={smooth([[-70, -1600], [-68, -1530], [-40, -1486], [10, -1474], [60, -1484], [86, -1530], [92, -1600], [66, -1650], [-50, -1650]])} fill={H.hair}>
        <path d="M60 -1620 C90 -1580 96 -1520 70 -1470 L120 -1470 L120 -1620 Z" fill={H.skin} />
        <path d="M-70 -1500 C-30 -1490 30 -1490 70 -1500 L70 -1460 L-70 -1460 Z" fill={H.skinS} />
      </U>
      <ellipse cx={74} cy={-1576} rx={12} ry={24} fill={H.skin} stroke={OUT} strokeWidth={4} />
      <Beanie id={id} dx={10} w={92} />
    </g>
    <U id={`${id}pk`} d={smooth([[-160, -1396], [-176, -1300], [-174, -1030], [-150, -990], [96, -990], [118, -1030], [122, -1300], [106, -1396], [-30, -1420]])} fill={H.pack}>
      <path d="M60 -1420 C90 -1300 90 -1100 70 -980 L160 -980 L160 -1420 Z" fill={H.packS} />
    </U>
    <U id={`${id}ps`} d={smooth([[106, -1390], [140, -1360], [146, -1050], [118, -1000]])} fill={H.packS} />
    <U id={`${id}pf`} d={smooth([[-160, -1396], [-130, -1330], [-30, -1312], [90, -1330], [106, -1396], [-30, -1420]])} fill={H.packHi} />
    <U id={`${id}pp`} d={smooth([[-130, -1180], [80, -1180], [88, -1030], [66, -1010], [-110, -1010], [-136, -1030]])} fill={H.packS} />
    <Arm id={`${id}aL`} s={-1} x={204} fill={H.jacket} />
  </g>
);

export const HumanView: React.FC<{view: View; p?: HumanViewPose; id: string}> = ({view, p = {}, id}) =>
  view === 'front' ? <Front p={p} id={id} /> : view === 'q3f' ? <Q3F p={p} id={id} /> : view === 'back' ? <Back p={p} id={id} /> : <Q3B p={p} id={id} />;
