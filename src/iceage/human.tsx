// Человек-путник, кодом (12-04). Пропорции сняты с эталона P15 по сетке (рост 1700 единиц, земля y = 0,
// x = 0 — середина туловища, смотрит вправо). Шапка, куртка со стойкой, рюкзак, ближняя рука держит лямку.
// Ноги — бедро и голень (2-звенная IK, колено вперёд), ботинок с перекатом пятка → носок; руки — плечо и предплечье.
import React from 'react';
import {Union, seg, ik, f2, OUTLINE, Pt} from './quad';

const H = {
  jacket: '#d6913f', jacketS: '#b8742e', jacketHi: '#e2a556', jacketFar: '#a9662a', jacketFarS: '#8f5422',
  waist: '#d8c08e', pants: '#5f5b3f', pantsS: '#4f4b33', pantsFar: '#48452f', boot: '#6b4a38', bootS: '#57392a', bootFar: '#4f3527',
  sole: '#3b2a20', skin: '#eeb18f', skinS: '#d38f6e', skinFar: '#cf9273', beanie: '#8e3d24', beanieB: '#7a3320', hair: '#4a3326',
  pack: '#5c6352', packS: '#474d40', packHi: '#6c735f', strap: '#4c5243',
};

export type FootPos = {a: Pt; ang: number};               // голеностоп и поворот ботинка (+ = носок вниз / пятка вверх)
export type ArmPos = {swing: number; bend: number} | {hold: Pt};
export type HumanPose = {dy: number; lean: number; head: number; blink: boolean; n: FootPos; f: FootPos; armN: ArmPos; armF: ArmPos};

const HIP_N: Pt = [20, -865], HIP_F: Pt = [40, -870];
const SH_N: Pt = [-50, -1325], SH_F: Pt = [55, -1318];
const LEG = {l1: 396, l2: 378}, ARM = {l1: 285, l2: 285};
const ANKLE_H = 100;
const SOLE: Pt[] = [[-80, 100], [186, 100], [120, 100]];

// --- ботинок (голеностоп в начале координат, подошва на y = +100) ---
const BOOT = 'M-66 -95 L58 -100 C62 -50 80 -25 130 -5 C172 10 192 40 186 78 L186 100 L-80 100 C-86 70 -84 20 -66 -95 Z';
const Boot: React.FC<{F: FootPos; far?: boolean}> = ({F, far}) => (
  <g transform={`translate(${f2(F.a)}) rotate(${F.ang.toFixed(2)})`}>
    <Union d={[BOOT]} fill={far ? H.bootFar : H.boot}>
      {!far && <path d="M-60 -60 C-50 0 -50 50 -70 92 L-78 92 C-84 50 -80 0 -66 -90 Z" fill={H.bootS} />}
      <path d="M-80 80 L186 80 L186 100 L-80 100 Z" fill={H.sole} />
      <path d="M-72 -62 L56 -66" stroke={OUTLINE} strokeWidth={3} fill="none" />
      <path d="M30 -48 l26 10 M38 -24 l28 12 M56 -4 l28 12 M18 -40 l22 -10 M30 -16 l24 -12 M50 4 l22 -12" stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" fill="none" opacity={far ? 0.5 : 0.85} />
    </Union>
  </g>
);

// --- нога: бедро + голень одной заливкой, складки брюк ---
const Leg: React.FC<{hip: Pt; F: FootPos; far?: boolean; mask?: string}> = ({hip, F, far, mask}) => {
  const knee = ik(hip, F.a, LEG.l1, LEG.l2, 1);
  const mid: Pt = [(knee[0] + F.a[0]) / 2, (knee[1] + F.a[1]) / 2];
  return (
    <g>
      <Union d={[seg(hip, knee, 170, 140, 4, 8), seg(knee, [F.a[0], F.a[1] - 40], 138, 122, 2, 6)]} fill={far ? H.pantsFar : H.pants} mask={mask}>
        {!far && <path d={`M${f2([knee[0] - 30, knee[1] - 120])} Q${f2([knee[0] - 40, knee[1]])} ${f2([mid[0] - 34, mid[1]])} L${f2([F.a[0] - 40, F.a[1] - 60])}`} stroke={H.pantsS} strokeWidth={22} fill="none" strokeLinecap="round" />}
        <path d={`M${f2([knee[0] + 10, knee[1] - 30])} q-26 10 -40 28`} stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d={`M${f2([mid[0] + 8, mid[1] - 60])} L${f2([F.a[0] + 10, F.a[1] - 70])}`} stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
      </Union>
      <Boot F={F} far={far} />
    </g>
  );
};

// --- рука: плечо, предплечье, манжета, кулак-варежка ---
const armPts = (sh: Pt, A: ArmPos, lean: number): {el: Pt; wr: Pt} => {
  if ('hold' in A) {
    const el = ik(sh, A.hold, ARM.l1, ARM.l2, -1);
    return {el, wr: A.hold};
  }
  const t1 = ((A.swing - lean) * Math.PI) / 180, t2 = ((A.swing - lean + A.bend) * Math.PI) / 180;
  const el: Pt = [sh[0] + Math.sin(t1) * ARM.l1, sh[1] + Math.cos(t1) * ARM.l1];
  return {el, wr: [el[0] + Math.sin(t2) * ARM.l2, el[1] + Math.cos(t2) * ARM.l2]};
};
const Hand: React.FC<{wr: Pt; el: Pt; far?: boolean; fist?: boolean}> = ({wr, el, far, fist}) => {
  const ang = (Math.atan2(wr[1] - el[1], wr[0] - el[0]) * 180) / Math.PI;
  return (
    <g transform={`translate(${f2(wr)}) rotate(${ang.toFixed(1)})`}>
      <Union d={[fist ? 'M-6 -34 C30 -46 74 -40 82 -6 C88 26 62 44 26 40 L-6 32 Z' : 'M-6 -32 C30 -38 80 -30 92 -2 C98 28 66 40 22 34 L-6 30 Z']} fill={far ? H.skinFar : H.skin}>
        <path d={fist ? 'M30 -36 C46 -24 50 -6 40 6' : 'M24 -32 C44 -26 56 -14 54 0'} stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d="M-6 18 L40 30 C30 36 10 36 -6 32 Z" fill={H.skinS} opacity={0.7} />
      </Union>
    </g>
  );
};
const Arm: React.FC<{sh: Pt; A: ArmPos; lean: number; far?: boolean; part: 'upper' | 'lower' | 'all'}> = ({sh, A, lean, far, part}) => {
  const {el, wr} = armPts(sh, A, lean);
  const c = far ? H.jacketFar : H.jacket, cs = far ? H.jacketFarS : H.jacketS;
  const d = [wr[0] - el[0], wr[1] - el[1]], L = Math.hypot(d[0], d[1]) || 1;
  const cuff: Pt = [wr[0] - (d[0] / L) * 26, wr[1] - (d[1] / L) * 26];
  return (
    <g>
      {part !== 'lower' && (
        <Union d={[seg(sh, el, 156, 124, 10, 8)]} fill={c}>
          <path d={seg([sh[0] - 10, sh[1] + 40], el, 60, 50)} fill={cs} opacity={0.55} transform={`translate(-30 0)`} />
        </Union>
      )}
      {part !== 'upper' && (
        <g>
          <Hand wr={wr} el={el} far={far} fist={'hold' in A} />
          <Union d={[seg(el, cuff, 124, 108, 4, 6), seg(cuff, wr, 112, 112)]} fill={c}>
            <path d={`M${f2(cuff)} L${f2(wr)}`} stroke={cs} strokeWidth={16} fill="none" />
            <path d={seg(cuff, [cuff[0] + d[0] / L * 2, cuff[1] + d[1] / L * 2], 112, 112)} fill="none" stroke={OUTLINE} strokeWidth={3} />
          </Union>
        </g>
      )}
    </g>
  );
};

// --- голова ---
const Head: React.FC<{p: HumanPose}> = ({p}) => (
  <g transform={`rotate(${p.head} 40 -1470)`}>
    <Union d={[seg([28, -1510], [52, -1430], 84, 84)]} fill={H.skinS} />
    <Union d={['M-30 -1600 C-32 -1560 -22 -1520 0 -1498 C20 -1478 40 -1466 70 -1452 C100 -1440 130 -1440 146 -1450 C150 -1462 148 -1478 148 -1488 C152 -1495 155 -1500 152 -1508 C160 -1510 170 -1518 168 -1528 C160 -1545 154 -1560 152 -1575 C152 -1595 150 -1610 148 -1620 Z']} fill={H.skin}>
      <path d="M-32 -1572 C-10 -1562 18 -1556 30 -1542 C14 -1526 0 -1512 -10 -1497 C-24 -1515 -32 -1545 -32 -1572 Z" fill={H.hair} />
      <path d="M44 -1498 C60 -1474 92 -1460 124 -1456" stroke={H.skinS} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* ухо */}
      <path d="M18 -1546 C40 -1554 54 -1532 47 -1512 C41 -1500 26 -1502 22 -1512 Z" fill={H.skin} stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M28 -1536 C40 -1538 44 -1524 36 -1516" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* глаз, бровь, рот */}
      {p.blink ? <path d="M116 -1554 q10 5 20 0" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
        : <ellipse cx={126} cy={-1556} rx={6.5} ry={11} fill="#20140e" />}
      <path d="M110 -1582 q16 -7 32 0" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M114 -1488 q14 5 30 -2" stroke={OUTLINE} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </Union>
    {/* шапка с отворотом */}
    <Union d={['M-64 -1526 C-80 -1610 -50 -1694 45 -1696 C115 -1697 162 -1650 158 -1605 L154 -1584 C100 -1584 40 -1570 -10 -1546 C-30 -1536 -50 -1524 -64 -1526 Z']} fill={H.beanie}>
      <path d="M-60 -1572 C0 -1600 80 -1630 152 -1640 L158 -1605 L154 -1584 C100 -1584 40 -1570 -10 -1546 C-30 -1536 -50 -1524 -64 -1526 Z" fill={H.beanieB} />
      <path d="M-60 -1572 C0 -1600 80 -1630 152 -1640" stroke={OUTLINE} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-20 -1660 C10 -1680 50 -1686 80 -1680" stroke="#a65032" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
    </Union>
  </g>
);

// --- куртка ---
const JACKET = 'M-15 -1478 C20 -1468 70 -1450 105 -1440 L160 -1428 C162 -1400 160 -1390 158 -1385 C170 -1300 178 -1240 186 -1150 C196 -1050 210 -950 220 -860 C210 -848 150 -846 60 -852 C-20 -858 -90 -864 -122 -872 C-126 -960 -120 -1040 -112 -1150 C-106 -1250 -96 -1330 -80 -1370 C-66 -1410 -40 -1450 -15 -1478 Z';
const Jacket: React.FC = () => (
  <g>
    <Union d={['M-112 -890 L190 -880 C194 -860 192 -830 188 -812 L-108 -820 C-112 -840 -114 -870 -112 -890 Z']} fill={H.waist} />
    <Union d={[JACKET]} fill={H.jacket}>
      <path d="M-122 -872 C-126 -960 -120 -1040 -112 -1150 C-106 -1250 -96 -1330 -80 -1370 L-40 -1360 C-60 -1250 -66 -1100 -60 -960 C-40 -930 40 -918 120 -916 C170 -914 200 -905 214 -896 L220 -860 C150 -846 -60 -858 -122 -872 Z" fill={H.jacketS} />
      <path d="M150 -1395 C165 -1250 185 -1050 205 -862" stroke={OUTLINE} strokeWidth={3.5} fill="none" />
      <path d="M118 -1366 l10 26" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
      <path d="M60 -1060 C50 -1000 40 -950 20 -910" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
    </Union>
    {/* стойка воротника */}
    <Union d={['M-20 -1484 C10 -1504 44 -1494 76 -1474 L162 -1432 L152 -1394 C112 -1420 62 -1432 18 -1444 Z']} fill={H.jacketHi}>
      <path d="M100 -1460 L118 -1420" stroke={OUTLINE} strokeWidth={3} strokeLinecap="round" />
    </Union>
  </g>
);

// --- рюкзак и лямки ---
const Pack: React.FC = () => (
  <g>
    <Union d={['M-150 -1414 C-150 -1450 -110 -1454 -106 -1416']} fill="none" out={OUTLINE} />
    <path d="M-150 -1414 C-150 -1450 -110 -1454 -106 -1416" stroke={H.strap} strokeWidth={10} fill="none" strokeLinecap="round" />
    <Union d={['M-96 -1400 C-170 -1424 -240 -1384 -256 -1300 L-268 -1050 C-270 -962 -232 -930 -170 -928 L-92 -934 Z']} fill={H.pack}>
      <path d="M-120 -1404 C-190 -1400 -226 -1350 -236 -1280 L-246 -1060 C-244 -990 -210 -960 -160 -956 L-92 -958 L-92 -934 L-170 -928 C-232 -930 -270 -962 -268 -1050 L-256 -1300 C-240 -1384 -170 -1424 -96 -1400 Z" fill={H.packS} />
      <path d="M-200 -1320 C-212 -1250 -214 -1180 -210 -1120" stroke={OUTLINE} strokeWidth={3} fill="none" strokeLinecap="round" />
    </Union>
    <Union d={['M-262 -1190 C-286 -1190 -292 -1150 -290 -1060 C-288 -1010 -272 -996 -258 -998 Z']} fill={H.packHi}>
      <path d="M-290 -1110 L-262 -1110" stroke={OUTLINE} strokeWidth={3} />
    </Union>
    {/* нижняя стропа к низу рюкзака */}
    <path d="M60 -1150 C0 -1080 -80 -1020 -150 -990" stroke={OUTLINE} strokeWidth={36} fill="none" strokeLinecap="round" />
    <path d="M60 -1150 C0 -1080 -80 -1020 -150 -990" stroke={H.strap} strokeWidth={27} fill="none" strokeLinecap="round" />
  </g>
);
const STRAP = 'M-90 -1440 C10 -1460 66 -1360 74 -1250 C80 -1150 62 -1060 54 -990';
const Strap: React.FC = () => (
  <g>
    <path d={STRAP} stroke={OUTLINE} strokeWidth={40} fill="none" strokeLinecap="round" />
    <path d={STRAP} stroke={H.strap} strokeWidth={31} fill="none" strokeLinecap="round" />
    <path d="M-60 -1444 C20 -1450 60 -1370 66 -1270" stroke="#5f6655" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

export const Human: React.FC<{p: HumanPose; id: string}> = ({p, id}) => {
  const dy = p.dy, cx = 30, cy = -870 + dy;
  const la = (p.lean * Math.PI) / 180, ca = Math.cos(la), sa = Math.sin(la);
  const rot = (q: Pt): Pt => { const x = q[0] - cx, y = q[1] + dy - cy; return [cx + x * ca - y * sa, cy + x * sa + y * ca]; };
  const shN = rot(SH_N), shF = rot(SH_F);
  const hipN: Pt = [HIP_N[0], HIP_N[1] + dy], hipF: Pt = [HIP_F[0], HIP_F[1] + dy];
  const T = `rotate(${p.lean} ${cx} ${cy}) translate(0 ${dy})`;
  const PELVIS = 'M-108 -860 L184 -860 C190 -800 184 -750 164 -716 C110 -700 -40 -690 -92 -704 C-106 -744 -112 -800 -108 -860 Z';
  return (
    <g>
      <defs>
        <mask id={`${id}pm`} maskUnits="userSpaceOnUse" x={-800} y={-2000} width={1600} height={2200}>
          <rect x={-800} y={-2000} width={1600} height={2200} fill="#fff" />
          <path d={PELVIS} transform={`translate(0 ${dy}) translate(38 -780) scale(0.92) translate(-38 780)`} fill="#000" />
        </mask>
      </defs>
      <Arm sh={shF} A={p.armF} lean={p.lean} far part="all" />
      <Leg hip={hipF} F={p.f} far />
      <g transform={`translate(0 ${dy})`}><Union d={[PELVIS]} fill={H.pants}><path d="M100 -840 C110 -800 130 -780 160 -772" stroke={OUTLINE} strokeWidth={3} fill="none" /></Union></g>
      <Leg hip={hipN} F={p.n} mask={`${id}pm`} />
      <g transform={T}>
        <Head p={p} />
        <Jacket />
        <Pack />
      </g>
      <Arm sh={shN} A={p.armN} lean={p.lean} part="upper" />
      <g transform={T}><Strap /></g>
      <Arm sh={shN} A={p.armN} lean={p.lean} part="lower" />
    </g>
  );
};

// подошва не уходит под землю
const ground = (a: Pt, ang: number): Pt => {
  const r = (ang * Math.PI) / 180;
  const low = Math.max(...SOLE.map(([x, y]) => x * Math.sin(r) + y * Math.cos(r)));
  return [a[0], Math.min(a[1], -low)];
};

export const HOLD: Pt = [72, -1238];
export const humanStand = (): {n: FootPos; f: FootPos} => ({n: {a: [-30, -ANKLE_H], ang: 0}, f: {a: [80, -ANKLE_H], ang: 0}});

// шаг с неподвижными стопами: опора → подъём пятки (перекат через носок) → перенос → удар пяткой
export const humanGait = (tau: number, speed = 1, T0 = 1.15, S = 560) => {
  const T = T0 / speed, v = S / T, Te = T * 0.5;
  const bodyX = (u: number) => (u <= 0 ? 0 : v * (u - Te * (1 - Math.exp(-u / Te))));
  const bx = bodyX(tau);
  const ds = 0.4 * T, toe = 0.12 * T, HR = 25, LIFT = 60, C = 30;
  const st = humanStand();
  const foot = (ph: number, rest: number): FootPos => {
    const land = (n: number) => bodyX((n + ph) * T + ds) + C + 0.25 * S;
    const n = Math.floor(tau / T - ph);
    if (n < -1 || (n === -1 && tau < ph * T - toe)) return {a: [rest - bx, -ANKLE_H], ang: 0};
    const ts = (n + 1 + ph) * T;  // начало следующего переноса
    const cur = n < 0 ? rest : land(n);
    if (n >= 0 && tau < (n + ph) * T + ds) {
      // перенос
      const t0 = (n + ph) * T, u = (tau - t0) / ds, e = u * u * (3 - 2 * u);
      const from = n === 0 ? rest : land(n - 1);
      const r = (HR * Math.PI) / 180, dx0 = 130 - 130 * Math.cos(r) + 100 * Math.sin(r), h0 = 130 * Math.sin(r) + 100 * Math.cos(r) - 100;
      const x = from + dx0 + (land(n) - from - dx0) * e;
      const y = -ANKLE_H - h0 * (1 - u) * (1 - u) - LIFT * Math.sin(Math.PI * u);
      const ang = HR * (1 - u) * (1 - u) - 8 * u * u;
      return {a: ground([x - bx, y], ang), ang};
    }
    // опора
    const tl = (n + ph) * T + ds;
    let ang = n >= 0 ? -8 * Math.max(0, 1 - (tau - tl) / (0.1 * T)) : 0;
    let a: Pt = [cur - bx, -ANKLE_H];
    if (tau > ts - toe) {
      const k = (tau - (ts - toe)) / toe, e = k * k;
      ang = HR * e;
      const r = (ang * Math.PI) / 180, px = cur + 130;
      a = [px - 130 * Math.cos(r) + 100 * Math.sin(r) - bx, -(130 * Math.sin(r) + 100 * Math.cos(r))];
    }
    return {a: ground(a, ang), ang};
  };
  const w = Math.min(1, tau / Te);
  const ph = (2 * Math.PI * (tau - ds - toe)) / T;
  return {
    bx, T,
    n: foot(0.12, st.n.a[0]), f: foot(0.62, st.f.a[0]),
    dy: w * (6 + 8 * Math.cos(2 * ph)),
    swing: w * 18 * Math.cos(ph),
    lean: w * 3,
  };
};
