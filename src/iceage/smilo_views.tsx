// Смилодон с разных ракурсов (12-04): анфас, 3/4 спереди, со спины, 3/4 со спины. Рисую сам, без эталонов,
// в палитре и стиле бокового вида (smilo.tsx): тёмно-коричневый контур, ровная заливка, одна тень, розетки,
// светлые морда, горло и брюхо. Земля y = 0, холка ≈ −640 (как в боковом виде). Позы — поворот головы,
// пасть, моргание, хвост; шаг к камере — подъём лапы.
import React from 'react';
import {C, Smilo, SmiloPose, standLegs} from './smilo';
import {U, Line, smooth, mirror, Pt, OUT, SW, View} from './views';

export type SmiloViewPose = {head?: number; jaw?: number; blink?: boolean; tail?: number; step?: number; legs?: SmiloPose['legs']; dy?: number};
// ракурсное сокращение для 3/4: боковой вид сжат по длине (лапы и походка — от бокового рига)
const FS = 0.66;
const sidePose = (p: SmiloViewPose): SmiloPose => ({dy: p.dy ?? 0, head: 0, jaw: 0, blink: !!p.blink, tail: p.tail ?? 0, legs: p.legs ?? standLegs()});

// пятно-розетка
const Ros: React.FC<{x: number; y: number; r?: number; a?: number; sx?: number}> = ({x, y, r = 16, a = 0, sx = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${sx} 0.72)`}>
    <circle r={r * 0.62} fill={C.shade} opacity={0.55} />
    <circle r={r} fill="none" stroke={C.spot} strokeWidth={r * 0.42} strokeDasharray={`${r * 1.5} ${r * 0.55}`} strokeLinecap="round" opacity={0.85} />
  </g>
);
// лапа анфас/со спины: подушка с пальцами
const PawF: React.FC<{id: string; x: number; y?: number; w?: number; fill: string; back?: boolean}> = ({id, x, y = 0, w = 130, fill, back}) => {
  const h = w * 0.42;
  const d = `M${x - w / 2} ${y} C${x - w / 2} ${y - h * 1.1} ${x + w / 2} ${y - h * 1.1} ${x + w / 2} ${y} Z`;
  return (
    <U id={id} d={d} fill={fill}>
      {!back && <Line d={`M${x - w * 0.18} ${y - 2} l0 ${-h * 0.5} M${x + w * 0.02} ${y - 2} l0 ${-h * 0.6} M${x + w * 0.2} ${y - 2} l0 ${-h * 0.5}`} w={3} />}
      {back && <ellipse cx={x} cy={y - h * 0.3} rx={w * 0.22} ry={h * 0.22} fill={C.nose} opacity={0.6} />}
    </U>
  );
};
// лапа: плечо/бедро → локоть (выпуклость наружу) → запястье (узко) → пясть расширяется к подушке
const Column: React.FC<{id: string; top: Pt; bot: Pt; w0: number; w1: number; bulge?: number; fill: string; shade?: string; side?: 1 | -1}> = ({id, top, bot, w0, w1, bulge = 10, fill, shade, side = 1}) => {
  const [x0, y0] = top, [x1, y1] = bot, L = y1 - y0, s = side;
  const at = (k: number) => x0 + (x1 - x0) * k;
  const wE = w0 * 0.92, wW = w1 * 0.72;
  const pts: Pt[] = [
    [x0 - s * w0 / 2, y0],
    [at(0.38) - s * (wE / 2 + bulge), y0 + L * 0.38],
    [at(0.78) - s * wW / 2, y0 + L * 0.78],
    [x1 - s * w1 * 0.55, y1],
    [x1 + s * w1 * 0.55, y1],
    [at(0.78) + s * wW / 2, y0 + L * 0.78],
    [at(0.45) + s * (wE * 0.42), y0 + L * 0.45],
    [x0 + s * w0 / 2, y0],
  ];
  return (
    <U id={id} d={smooth(pts)} fill={fill}>
      {shade && <path d={smooth([[x0 + s * w0 * 0.15, y0 - 10], [at(0.45) + s * wE * 0.12, y0 + L * 0.45], [at(0.8) + s * wW * 0.1, y0 + L * 0.8], [x1 + s * w1, y1 + 10], [x0 + s * w0, y0 - 10]])} fill={shade} opacity={0.55} />}
    </U>
  );
};const Eye: React.FC<{x: number; y: number; s?: number; blink?: boolean; a?: number; sx?: number}> = ({x, y, s = 1, blink, a = 0, sx = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * sx} ${s})`}>
    {blink ? <Line d="M-18 0 Q0 9 18 0" w={5} /> : (
      <g>
        <path d="M-19 0 Q0 -15 19 0 Q0 12 -19 0 Z" fill={C.eye} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={0} cy={0} rx={3.6} ry={7.5} fill="#1c0f08" />
        <circle cx={3} cy={-4} r={2} fill="#fff6e0" />
      </g>
    )}
    <Line d="M-24 -12 Q0 -26 24 -11" w={4} />
  </g>
);
const Saber: React.FC<{x: number; y: number; len?: number; dir?: 1 | -1; w?: number; far?: boolean}> = ({x, y, len = 122, dir = 1, w = 26, far}) => (
  <path d={`M${x - w / 2} ${y} C${x - w / 2 - 2} ${y + len * 0.45} ${x - dir * 2} ${y + len * 0.8} ${x + dir * w * 0.25} ${y + len} C${x + dir * w * 0.25} ${y + len * 0.6} ${x + w / 2} ${y + len * 0.35} ${x + w / 2} ${y} Z`}
    fill={far ? C.ivoryS : C.ivory} stroke={OUT} strokeWidth={SW * 0.8} strokeLinejoin="round" />
);

/* ======================= АНФАС ======================= */
const Front: React.FC<{p: SmiloViewPose; id: string}> = ({p, id}) => {
  const st = p.step ?? 0, jaw = p.jaw ?? 0;
  return (
    <g>
      {/* задние лапы — между и за передними */}
      {[-1, 1].map((s) => <Column key={s} id={`${id}h${s}`} top={[s * 92, -300]} bot={[s * 74, -10]} w0={110} w1={66} bulge={5} fill={C.far} />)}
      {[-1, 1].map((s) => <PawF key={s} id={`${id}hp${s}`} x={s * 74} y={-8} w={104} fill={C.far} />)}
      {/* холка и плечи за головой */}
      <U id={`${id}b`} d={smooth([[-196, -420], [-176, -560], [-120, -630], [0, -660], [120, -630], [176, -560], [196, -420], [160, -320], [0, -290], [-160, -320]])} fill={C.base}>
        <path d="M-200 -380 C-120 -330 120 -330 200 -380 L200 -280 L-200 -280 Z" fill={C.shade} />
        <Ros x={-140} y={-560} /><Ros x={130} y={-575} a={30} /><Ros x={-150} y={-470} r={14} a={60} /><Ros x={150} y={-470} r={14} a={-20} /><Ros x={-96} y={-622} r={12} /><Ros x={92} y={-626} r={12} a={50} />
        {/* светлая грудь */}
        <path d={smooth([[-70, -470], [0, -500], [70, -470], [50, -400], [0, -380], [-50, -400]])} fill={C.light} />
      </U>
      {/* передние лапы-столбы; правая (для зрителя) поднимается при шаге */}
      {[-1, 1].map((s) => {
        const lift = s > 0 ? Math.max(0, st) * 60 : Math.max(0, -st) * 60;
        return (
          <g key={s}>
            <Column id={`${id}f${s}`} top={[s * 118, -440]} bot={[s * 112, -50 - lift]} w0={128} w1={82} bulge={5} fill={C.base} shade={C.shade} side={s as 1 | -1} />
            <PawF id={`${id}fp${s}`} x={s * 112} y={-lift} w={142} fill={C.base} />
          </g>
        );
      })}
      {/* голова */}
      <g transform={`rotate(${p.head ?? 0} 0 -520)`}>
        {/* светлый «воротник» щёк */}
        <U id={`${id}r`} d={smooth([[-150, -580], [-176, -510], [-138, -444], [-70, -410], [0, -402], [70, -410], [138, -444], [176, -510], [150, -580]])} fill={C.light}>
          <Line d="M-150 -500 l-20 10 M-140 -470 l-22 6 M150 -500 l20 10 M140 -470 l22 6" w={3} o={0.6} />
        </U>
        {/* уши */}
        {[-1, 1].map((s) => (
          <U key={s} id={`${id}e${s}`} d={smooth([[s * 72, -664], [s * 108, -716], [s * 140, -700], [s * 132, -640]])} fill={C.base}>
            <path d={smooth([[s * 92, -666], [s * 112, -700], [s * 128, -690], [s * 122, -652]])} fill={C.ear} />
          </U>
        ))}
        {/* пасть открывается: тёмный проём под верхней губой, подбородок уходит вниз */}
        {jaw > 0.02 && <path d={`M-40 -486 C-40 ${-470 + jaw * 70} 40 ${-470 + jaw * 70} 40 -486 Z`} fill={C.mouth} stroke={OUT} strokeWidth={SW} />}
        <g transform={`translate(0 ${jaw * 60})`}>
          <U id={`${id}c`} d={smooth([[-30, -474], [30, -474], [26, -442], [0, -430], [-26, -442]])} fill={C.light} />
        </g>
        {/* череп */}
        <U id={`${id}s`} d={smooth([[-122, -600], [-104, -662], [-52, -694], [0, -700], [52, -694], [104, -662], [122, -600], [118, -540], [94, -492], [56, -470], [0, -462], [-56, -470], [-94, -492], [-118, -540]])} fill={C.base}>
          <path d={smooth([[-60, -566], [0, -582], [60, -566], [74, -506], [42, -472], [0, -464], [-42, -472], [-74, -506]])} fill={C.light} />
          <path d="M-14 -690 q-4 30 0 52 M14 -690 q4 30 0 52 M-44 -684 q-6 22 -2 40 M44 -684 q6 22 2 40" stroke={C.spot} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
          <path d="M-122 -560 q24 8 40 26 M122 -560 q-24 8 -40 26" stroke={C.spot} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
          <path d="M-120 -620 C-90 -660 -40 -680 0 -680 C40 -680 90 -660 120 -620 L120 -700 L-120 -700 Z" fill={C.shade} opacity={0.4} />
        </U>
        {/* переносица, нос, рот */}
        <Line d="M-22 -590 C-18 -570 -18 -560 -20 -552 M22 -590 C18 -570 18 -560 20 -552" w={3.5} c={C.lightS} />
        <path d={smooth([[-26, -556], [0, -560], [26, -556], [16, -534], [0, -526], [-16, -534]])} fill={C.nose} stroke={OUT} strokeWidth={3} />
        <Line d="M0 -526 L0 -506 M0 -506 C-12 -492 -28 -490 -42 -496 M0 -506 C12 -492 28 -490 42 -496" w={3.5} />
        {[[-46, -512], [-58, -506], [-50, -500], [46, -512], [58, -506], [50, -500]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill={OUT} />)}
        <Eye x={-52} y={-598} a={8} blink={p.blink} /><Eye x={52} y={-598} a={-8} sx={-1} blink={p.blink} />
        {/* сабли из-под верхней губы */}
        <Saber x={-34} y={-484} dir={1} /><Saber x={34} y={-484} dir={-1} />
      </g>
    </g>
  );
};

/* ======================= 3/4 СПЕРЕДИ (идёт на зрителя и вправо) ======================= */
const Q3F: React.FC<{p: SmiloViewPose; id: string}> = ({p, id}) => {
  const jaw = p.jaw ?? 0;
  return (
    <g>
      <g transform={`scale(${FS} 1)`}><Smilo p={sidePose(p)} id={`${id}sd`} noHead /></g>
      <g transform={`translate(-14 ${44 + (p.dy ?? 0)})`}>      {/* голова 3/4 */}
      <g transform={`rotate(${p.head ?? 0} 240 -520)`}>
        <U id={`${id}r`} d={smooth([[170, -580], [140, -500], [180, -444], [240, -430], [300, -446], [330, -500]])} fill={C.light} />
        <U id={`${id}fe`} d={smooth([[290, -676], [322, -728], [348, -706], [334, -650]])} fill={C.base}><path d={smooth([[304, -676], [324, -712], [338, -700], [328, -664]])} fill={C.ear} /></U>
        {jaw > 0.02 && <path d={`M244 -484 C250 ${-470 + jaw * 70} 318 ${-470 + jaw * 70} 324 -490 Z`} fill={C.mouth} stroke={OUT} strokeWidth={SW} />}
        <Saber x={322} y={-488} len={104} dir={1} w={20} far />
        <g transform={`translate(0 ${jaw * 60})`}><U id={`${id}c`} d={smooth([[262, -478], [318, -484], [312, -452], [288, -440], [266, -450]])} fill={C.light} /></g>
        <U id={`${id}s`} d={smooth([[150, -600], [172, -666], [236, -702], [298, -688], [332, -636], [350, -572], [342, -524], [318, -490], [276, -470], [226, -472], [186, -500], [158, -548]])} fill={C.base}>
          <path d={smooth([[244, -566], [304, -582], [352, -552], [348, -506], [316, -482], [268, -476], [236, -500]])} fill={C.light} />
          <path d="M226 -692 q-2 28 4 50 M254 -696 q2 26 4 46 M200 -680 q-6 22 -2 40" stroke={C.spot} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
          <path d="M156 -560 q24 6 40 24" stroke={C.spot} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
          <path d="M150 -620 C190 -680 260 -700 330 -650 L340 -720 L140 -720 Z" fill={C.shade} opacity={0.4} />
          <path d="M150 -600 C150 -540 170 -500 200 -480 L140 -470 Z" fill={C.shade} opacity={0.5} />
        </U>
        <U id={`${id}ne`} d={smooth([[166, -660], [158, -722], [196, -712], [214, -680]])} fill={C.base}><path d={smooth([[174, -664], [170, -704], [192, -698], [204, -676]])} fill={C.ear} /></U>
        <Line d="M290 -594 C298 -576 304 -564 310 -556" w={3.5} c={C.lightS} />
        <path d={smooth([[300, -558], [328, -566], [350, -556], [344, -536], [326, -528], [306, -536]])} fill={C.nose} stroke={OUT} strokeWidth={3} />
        <Line d="M328 -528 L326 -510 M326 -510 C312 -496 290 -494 272 -500 M326 -510 C334 -500 342 -498 350 -502" w={3.5} />
        {[[282, -514], [292, -506], [284, -500], [300, -512]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.4} fill={OUT} />)}
        <Eye x={238} y={-602} a={6} blink={p.blink} /><Eye x={310} y={-606} a={-10} s={0.85} sx={-0.75} blink={p.blink} />
        <Saber x={270} y={-486} len={124} dir={1} w={26} />
      </g>
      </g>
    </g>
  );
};

/* ======================= СО СПИНЫ ======================= */
const Back: React.FC<{p: SmiloViewPose; id: string}> = ({p, id}) => (
  <g>
    {/* передние лапы видны между задними */}
    {[-1, 1].map((s) => <PawF key={s} id={`${id}fp${s}`} x={s * 70} y={-14} w={100} fill={C.far} back />)}
    {[-1, 1].map((s) => <Column key={s} id={`${id}fc${s}`} top={[s * 80, -280]} bot={[s * 70, -40]} w0={90} w1={60} bulge={4} fill={C.far} />)}
    {/* голова: затылок и уши над плечами (смотрит вперёд, от нас) */}
    <g transform={`rotate(${p.head ?? 0} 0 -600)`}>
      {[-1, 1].map((s) => (
        <U key={s} id={`${id}e${s}`} d={smooth([[s * 62, -690], [s * 96, -744], [s * 128, -730], [s * 122, -672]])} fill={C.base}>
          <path d={smooth([[s * 84, -700], [s * 100, -730], [s * 118, -722], [s * 114, -690]])} fill={C.deep} />
          <ellipse cx={s * 104} cy={-712} rx={8} ry={10} fill={C.light} />
        </U>
      ))}
      <U id={`${id}hd`} d={smooth([[-130, -630], [-100, -706], [0, -730], [100, -706], [130, -630], [100, -590], [-100, -590]])} fill={C.base}>
        <path d="M-14 -728 q-4 40 0 70 M14 -728 q4 40 0 70" stroke={C.spot} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M-140 -650 C-90 -700 90 -700 140 -650 L140 -740 L-140 -740 Z" fill={C.shade} opacity={0.35} />
      </U>
      {[-1, 1].map((s) => <U key={s} id={`${id}ch${s}`} d={smooth([[s * 116, -640], [s * 150, -600], [s * 140, -560], [s * 110, -580]])} fill={C.light} />)}
    </g>
    {/* плечи и спина */}
    <U id={`${id}sh`} d={smooth([[-200, -560], [-150, -640], [0, -662], [150, -640], [200, -560], [180, -480], [-180, -480]])} fill={C.base}>
      <path d="M-12 -662 C-10 -620 -8 -580 -6 -540 L6 -540 C8 -580 10 -620 12 -662 Z" fill={C.shade} />
      <Ros x={-120} y={-600} /><Ros x={120} y={-605} a={40} /><Ros x={-60} y={-640} r={12} /><Ros x={64} y={-640} r={12} a={20} />
    </U>
    {/* задние лапы: бёдра — одно целое с крупом, ниже скакательного сустава — узкая плюсна */}
    {[-1, 1].map((s) => (
      <g key={s}>
        <Column id={`${id}hl${s}`} top={[s * 121, -214]} bot={[s * 118, -44]} w0={46} w1={58} bulge={0} fill={C.base} shade={C.shade} side={s as 1 | -1} />
        <PawF id={`${id}hp${s}`} x={s * 118} y={0} w={118} fill={C.base} back />
      </g>
    ))}
    <U id={`${id}r`} d={smooth([[0, -604], [150, -582], [200, -506], [210, -404], [194, -306], [164, -232], [140, -196], [102, -202], [84, -262], [52, -322], [0, -338], [-52, -322], [-84, -262], [-102, -202], [-140, -196], [-164, -232], [-194, -306], [-210, -404], [-200, -506], [-150, -582]])} fill={C.base}>
      <path d="M-46 -330 C-30 -372 30 -372 46 -330 L60 -300 L-60 -300 Z" fill={C.light} />
      {[-1, 1].map((s) => <path key={s} d={`M${s * 214} -420 C${s * 200} -330 ${s * 170} -250 ${s * 146} -190 L${s * 240} -180 L${s * 240} -420 Z`} fill={C.shade} opacity={0.7} />)}
      {[-1, 1].map((s) => <path key={'i' + s} d={`M${s * 50} -330 C${s * 76} -300 ${s * 92} -250 ${s * 104} -196 L${s * 20} -190 L${s * 20} -330 Z`} fill={C.shade} opacity={0.5} />)}
      <path d="M-10 -604 C-8 -560 -6 -520 -4 -480 L4 -480 C6 -520 8 -560 10 -604 Z" fill={C.shade} />
      {[-1, 1].map((s) => <Line key={'l' + s} d={`M${s * 150} -470 C${s * 170} -420 ${s * 176} -360 ${s * 168} -300`} w={3} o={0.45} />)}
      <Ros x={-120} y={-500} /><Ros x={120} y={-505} a={50} /><Ros x={-150} y={-410} r={14} a={80} /><Ros x={150} y={-410} r={14} /><Ros x={-60} y={-550} r={13} /><Ros x={60} y={-552} r={13} a={30} /><Ros x={-140} y={-320} r={12} a={20} /><Ros x={140} y={-322} r={12} a={70} />
    </U>    {/* короткий хвост */}
    <g transform={`rotate(${p.tail ?? 0} 0 -560)`}>
      <U id={`${id}t`} d={smooth([[-26, -570], [26, -570], [30, -500], [22, -440], [0, -424], [-22, -440], [-30, -500]])} fill={C.base}>
        <path d="M-40 -470 L40 -470 L40 -410 L-40 -410 Z" fill={C.ear} />
      </U>
    </g>
  </g>
);

/* ======================= 3/4 СО СПИНЫ (уходит от зрителя вправо) ======================= */
const Q3B: React.FC<{p: SmiloViewPose; id: string}> = ({p, id}) => (
  <g>
    <g transform={`scale(${FS} 1)`}><Smilo p={sidePose(p)} id={`sd`} noHead /></g>
    <g transform={`translate(-60 ${70 + (p.dy ?? 0)})`}>
    {/* голова со спины-сбоку: затылок, ухо, край щеки и кончик сабли */}
    <g transform={`rotate(${p.head ?? 0} 270 -580)`}>
      {/* кончик носа и морда выглядывают за щекой, сабля под ней */}
      <U id={`${id}mz`} d={smooth([[346, -590], [388, -584], [404, -566], [400, -540], [370, -528], [346, -546]])} fill={C.base}><path d="M340 -556 C370 -550 392 -552 410 -556 L410 -520 L340 -520 Z" fill={C.light} />
        <path d="M388 -588 C400 -584 408 -574 406 -564 C398 -562 390 -566 386 -574 Z" fill={C.nose} />
      </U>
      <Line d="M392 -548 q30 -4 52 4 M390 -540 q28 4 48 16" w={2.5} o={0.7} />
      <Saber x={372} y={-526} len={118} dir={1} w={22} far />
      <U id={`${id}fe`} d={smooth([[300, -690], [330, -736], [354, -716], [342, -664]])} fill={C.base}><path d={smooth([[312, -688], [330, -722], [344, -710], [334, -676]])} fill={C.deep} /><ellipse cx={330} cy={-704} rx={6} ry={8} fill={C.light} /></U>
      <U id={`${id}hd`} d={smooth([[196, -620], [214, -690], [276, -716], [336, -690], [362, -620], [358, -566], [338, -530], [296, -510], [240, -516], [204, -560]])} fill={C.base}>
        <path d="M262 -712 q-4 30 2 56 M290 -714 q2 30 4 52 M236 -700 q-6 24 -2 44" stroke={C.spot} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M196 -640 C230 -700 300 -716 360 -660 L370 -730 L180 -730 Z" fill={C.shade} opacity={0.35} />
        {/* тёмная полоса за щекой, как у кошек */}
        <path d="M330 -660 C344 -620 346 -584 336 -556" stroke={C.spot} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d="M200 -600 C206 -560 230 -530 270 -516 L190 -500 Z" fill={C.shade} opacity={0.5} />
      </U>
      {/* светлый «бакенбард» щеки торчит пучками за контур черепа */}
      <U id={`${id}ck`} d={smooth([[330, -606], [352, -598], [364, -574], [358, -550], [366, -534], [340, -520], [314, -512], [324, -560]])} fill={C.light}>
        <Line d="M344 -586 l12 4 M340 -560 l14 6" w={3} c={C.lightS} />
      </U>
      <U id={`${id}ne`} d={smooth([[214, -676], [212, -738], [250, -728], [262, -690]])} fill={C.base}><path d={smooth([[224, -682], [222, -722], [244, -716], [252, -690]])} fill={C.deep} /><ellipse cx={236} cy={-704} rx={7} ry={9} fill={C.light} /></U>
    </g>
    </g>
  </g>
);

export const SmiloView: React.FC<{view: View; p?: SmiloViewPose; id: string}> = ({view, p = {}, id}) =>
  view === 'front' ? <Front p={p} id={id} /> : view === 'q3f' ? <Q3F p={p} id={id} /> : view === 'back' ? <Back p={p} id={id} /> : <Q3B p={p} id={id} />;
