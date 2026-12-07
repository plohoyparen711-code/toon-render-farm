// Новый рисунок человека (отзыв 25.11: «люди не аккуратные и не похожи на людей по форме»).
// Человеческое строение: голова, шея, плечи, корпус с талией, парка-трапеция, рукава и штанины, сапоги.
// Скелет тот же, что у мокапа (mo.ts): таз, колени, лодыжки, плечо-локоть-кисть, наклон корпуса и головы.
// style: 'A' — аккуратный мульт (голова ~1/5 роста), 'B' — ближе к человеку (~1/7), 'C' — простой крупноголовый.
import React from 'react';
import {INK, Hepu} from '../HepuTest';
import {Look, taperPath, saccade} from './people';
import {MoFrame} from './mo';
import {mix} from '../en01/shots1';

type V = [number, number];
export type HStyle = 'A' | 'B' | 'C';
type Spec = {head: [number, number]; neck: number; torso: number; leg: number; shW: number; hipW: number; waist: number; hem: number; arm: number; lw: number; eye: number};
const SPEC: Record<HStyle, Spec> = {
  A: {head: [74, 88], neck: 26, torso: 290, leg: 380, shW: 104, hipW: 40, waist: 86, hem: 124, arm: 1.0, lw: 6, eye: 14},
  B: {head: [56, 68], neck: 34, torso: 300, leg: 450, shW: 96, hipW: 38, waist: 78, hem: 112, arm: 1.12, lw: 5, eye: 9},
  C: {head: [104, 106], neck: 8, torso: 230, leg: 300, shW: 96, hipW: 36, waist: 92, hem: 118, arm: 0.86, lw: 7, eye: 20},
};
const LEGM = 361; // длина ноги в мокапе (бедро 170 + голень 165 + лодыжка 26)

const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const tp = (pts: V[], ws: number[]) => taperPath(pts, ws);
const mid = (a: V, b: V, k = 0.5): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

/* ---------- мягкий глаз (отзыв 25.11: белый овал с точкой выглядел «стрёмно», как вытаращенный) ----------
   Миндалевидная форма, большая тёмная радужка почти на весь глаз, блик, верхнее веко чуть прикрывает радужку
   (спокойный взгляд), тонкая линия ресниц сверху, низ без жёсткого контура. smile — нижнее веко поднято. */
const SoftEye: React.FC<{e: number; sd: number; open: number; lid: number; smile: boolean; lash: boolean; skin: string; gx: number; lw: number; uid: string}> = ({e, sd, open, lid, smile, lash, skin, gx, lw, uid}) => {
  const w = e * 1.25, h = e * 0.95 * Math.max(0.08, open);
  const almond = `M ${-w} 0 C ${-w * 0.6} ${-h * 1.15} ${w * 0.6} ${-h * 1.15} ${w} ${-h * 0.1} C ${w * 0.55} ${h * 1.0} ${-w * 0.55} ${h * 1.0} ${-w} 0 Z`;
  const ir = e * 0.66, ix = gx * e * 0.35;
  const lidY = -h + h * 2 * lid;               // нижний край верхнего века
  if (open < 0.3) return <path d={`M ${-w} 0 Q 0 ${e * 0.45} ${w} -2`} fill="none" stroke="#1d100b" strokeWidth={lw * 1.1} strokeLinecap="round" />;
  return (
    <g transform={`scale(${sd} 1)`}>
      <defs><clipPath id={`se${uid}`}><path d={almond} /></clipPath></defs>
      <path d={almond} fill="#fbf6ec" />
      <g clipPath={`url(#se${uid})`}>
        <circle cx={ix * sd} cy={e * 0.08} r={ir} fill="#5a3420" />
        <circle cx={ix * sd} cy={e * 0.08} r={ir * 0.55} fill="#1d100b" />
        <circle cx={ix * sd - ir * 0.35} cy={e * 0.08 - ir * 0.38} r={ir * 0.26} fill="#ffffff" />
        <circle cx={ix * sd + ir * 0.3} cy={e * 0.08 + ir * 0.3} r={ir * 0.1} fill="#ffffff" opacity={0.8} />
        {/* верхнее веко */}
        <path d={`M ${-w * 1.2} ${-h * 1.4} L ${w * 1.2} ${-h * 1.4} L ${w * 1.2} ${lidY - 2} Q 0 ${lidY + h * 0.25} ${-w * 1.2} ${lidY} Z`} fill={skin} />
        {smile && <path d={`M ${-w * 1.2} ${h * 1.3} L ${w * 1.2} ${h * 1.3} L ${w * 1.2} ${h * 0.8} Q 0 ${h * 0.35} ${-w * 1.2} ${h * 0.8} Z`} fill={skin} />}
      </g>
      {/* линия ресниц по верхнему веку, мягкий намёк на нижнее */}
      <path d={`M ${-w * 1.02} ${lidY * 0.2 + 1} C ${-w * 0.6} ${lidY - h * 0.15} ${w * 0.55} ${lidY - h * 0.15} ${w * 1.05} ${lidY * 0.5 - h * 0.05}`} fill="none" stroke="#1d100b" strokeWidth={lw * 1.15} strokeLinecap="round" />
      <path d={`M ${-w * 0.7} ${h * 0.72} Q 0 ${h * 1.02} ${w * 0.6} ${h * 0.7}`} fill="none" stroke="#1d100b" strokeWidth={lw * 0.45} strokeLinecap="round" opacity={smile ? 0.8 : 0.35} />
      {lash && <path d={`M ${w * 0.95} ${lidY * 0.5 - h * 0.05} l ${e * 0.42} ${-e * 0.3} M ${w * 0.7} ${lidY - h * 0.05} l ${e * 0.3} ${-e * 0.4}`} stroke="#1d100b" strokeWidth={lw * 0.8} strokeLinecap="round" />}
    </g>
  );
};

// поза «стоит спокойно» в системе мокапа (кости наших длин, таз −352)
export const STAND: MoFrame = {
  hx: 0, hy: -352, lean: 0, tilt: 0,
  hL: [-38, -352], kL: [-40, -186], aL: [-42, -26], rotL: 0, dL: 1,
  hR: [38, -352], kR: [40, -186], aR: [42, -26], rotR: 0, dR: 0,
  eL: [-34, 146], wL: [-30, 286], eR: [34, 146], wR: [30, 286],
};

// скелет рисунка по позе: таз, оси корпуса, плечи, руки, центр головы (в координатах персонажа, до scale/facing)
export const humanRig = (pose: MoFrame, style: HStyle = 'A') => {
  const S = SPEC[style];
  const k = S.leg / LEGM;
  const hip: V = [(pose.hL[0] + pose.hR[0]) / 2 * k, (pose.hL[1] + pose.hR[1]) / 2 * k];
  const lean = (pose.lean * Math.PI) / 180;
  const up: V = [Math.sin(lean), -Math.cos(lean)], rt: V = [Math.cos(lean), Math.sin(lean)];
  const at = (u: number, v: number): V => [hip[0] + rt[0] * u + up[0] * v, hip[1] + rt[1] * u + up[1] * v];
  const T = S.torso;
  const shL = at(-S.shW + 30, T - 26), shR = at(S.shW - 30, T - 26);
  const armK = S.arm * (style === 'B' ? 1 : 0.95);
  const rotArm = (v: [number, number]): V => [rt[0] * v[0] - up[0] * v[1], rt[1] * v[0] - up[1] * v[1]];
  // угол «от вертикали вниз» (+ — к +x) и вектор по углу
  const ang = (v: V) => Math.atan2(v[0], v[1]), byAng = (a: number, L: number): V => [L * Math.sin(a), L * Math.cos(a)];
  const arm = (sh: V, e: [number, number], w: [number, number], side: number) => {
    let u: V = [e[0] * armK, e[1] * armK], fw: V = [(w[0] - e[0]) * armK, (w[1] - e[1]) * armK];
    let au = ang(u), af = ang(fw);
    const Lu = Math.hypot(u[0], u[1]), Lf = Math.hypot(fw[0], fw[1]);
    if (Math.abs(au) < 1.1) {
      // плечо отходит от тела хотя бы на 8°, иначе рука «приклеена» к парке
      if (au * side < 0.14) au = 0.14 * side;
      // локоть мягко согнут: предплечье на 16° ближе к телу, чем плечо
      if ((af - au) * side > -0.28) af = au - 0.28 * side;
    }
    u = byAng(au, Lu); fw = byAng(af, Lf);
    const eL = add(sh, rotArm(u));
    return {s: sh, e: eL, w: add(eL, rotArm(fw)), side};
  };
  const arms = [arm(shL, pose.eL, pose.wL, -1), arm(shR, pose.eR, pose.wR, 1)];
  const handC = (a: {e: V; w: V}): V => { const g = Math.atan2(a.w[1] - a.e[1], a.w[0] - a.e[0]); return [a.w[0] + Math.cos(g) * 22, a.w[1] + Math.sin(g) * 22]; };
  return {S, k, hip, lean, up, rt, at, T, arms, handC, headC: at(0, T + S.neck + S.head[1] * 0.92)};
};
// где центр ближней (правой на экране) кисти — для предметов в руке и бросков
export const humanHand = (pose: MoFrame, style: HStyle = 'A'): V => { const r = humanRig(pose, style); return r.handC(r.arms[1]); };

export const Human: React.FC<{look: Look; pose?: MoFrame; style?: HStyle; f?: number; id?: string; facing?: 1 | -1; blink?: boolean; mood?: 'happy' | 'neutral' | 'sad';
  kidScale?: number; mouthOpen?: number; wide?: number; gaze?: number; flute?: boolean; hold?: React.ReactNode; holdName?: string;
  hepuAct?: string; shockAt?: number}> = ({look, pose = STAND, style = 'A', f = 0, id = 'h', facing = 1, mood = 'neutral', kidScale, mouthOpen = 0, wide = 0, gaze: gaze0, flute = false, hold, holdName, hepuAct, shockAt}) => {
  const rig = humanRig(pose, style);
  const S = rig.S;
  const kid = look.age === 'kid', elder = look.age === 'elder', fem = look.sex === 'f';
  const k = rig.k;                            // масштаб ног мокапа под стиль
  const sc = kidScale ?? (kid ? 0.74 : 1);    // дети ниже (в сценах рост задаёт сама сцена)
  const headK = kid ? 1.22 : 1;               // у детей голова крупнее относительно тела
  const lw = S.lw;
  // ноги: от таза; y мокапа → наш (подошва 0)
  const P = (p: [number, number]): V => [p[0] * k, p[1] * k];
  const hip = rig.hip;
  const legs = [
    {h: P(pose.hL), kn: P(pose.kL), a: P(pose.aL), rot: pose.rotL, d: pose.dL},
    {h: P(pose.hR), kn: P(pose.kR), a: P(pose.aR), rot: pose.rotR, d: pose.dR},
  ].sort((x, y) => y.d - x.d);
  // корпус: таз → плечи, наклон вокруг таза (общая геометрия humanRig)
  const {at, T, arms} = rig;
  const headC = at(0, T + S.neck + S.head[1] * 0.92 * headK);
  const bare = look.outfit === 'bare', hepu = !!look.hepu;
  const linen = look.outfit === 'linen' || bare;
  const coat = bare ? look.skin : look.coat, coatSh = look.coatSh, skin = look.skin, skinSh = look.skinSh, trim = linen ? mix(look.coat, '#000000', 0.08) : look.trim;
  const pants = linen ? skin : mix(coatSh, '#000000', 0.18), boot = linen ? '#9a6a34' : look.boots ?? '#4a3020';
  const hemV = Math.max(look.long ? -260 : -150, hip[1] + 24); // низ парки ниже таза, но не в землю (сидя)
  // парка: плечи → талия → расклёшенный подол
  const parka = (() => {
    const a = at(-S.shW, T - 10), b = at(-S.waist, T * 0.45), c = at(-S.hem, -hemV < 0 ? hemV : hemV), d = at(S.hem, hemV), e = at(S.waist, T * 0.45), g = at(S.shW, T - 10);
    const n1 = at(-34, T + 8), n2 = at(34, T + 8);
    const q = (p: V) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    return `M ${q(n1)} C ${q(at(-70, T + 10))} ${q(at(-S.shW + 6, T + 4))} ${q(a)} C ${q(at(-S.shW - 10, T - 80))} ${q(at(-S.waist - 6, T * 0.62))} ${q(b)} C ${q(at(-S.waist + 2, T * 0.2))} ${q(at(-S.hem + 8, hemV + 70))} ${q(c)} C ${q(at(-S.hem * 0.4, hemV - 10))} ${q(at(S.hem * 0.4, hemV - 10))} ${q(d)} C ${q(at(S.hem - 8, hemV + 70))} ${q(at(S.waist - 2, T * 0.2))} ${q(e)} C ${q(at(S.waist + 6, T * 0.62))} ${q(at(S.shW + 10, T - 80))} ${q(g)} C ${q(at(S.shW - 6, T + 4))} ${q(at(70, T + 10))} ${q(n2)} Z`;
  })();
  const q = (p: V) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  // штанины и сапоги
  const wk = style === 'B' ? 0.9 : 1;
  const legD = (h: V, kn: V, a: V) => tp([h, mid(h, kn, 0.5), kn, mid(kn, a, 0.45), a], [74, 66, 54, 52, 48].map((w) => w * wk));
  // нога + голенище + стопа рисуются одним силуэтом (сначала общий контур, потом заливки) — сапог не «отдельный»
  const FOOT = 'M -30 -22 L 22 -22 C 32 -8 56 -6 70 4 C 80 12 78 26 64 28 L -32 28 C -42 12 -42 -8 -30 -22 Z';
  const LegBoot = ({h, kn, a, rot, far}: {h: V; kn: V; a: V; rot: number; far: boolean}) => {
    const top = mid(kn, a, 0.5);
    const shaft = tp([top, mid(top, a, 0.5), a], [58, 56, 56].map((w) => w * wk));
    const legFill = far ? mix(pants, '#000000', linen ? 0.1 : 0.15) : pants;
    const bootFill = far ? mix(boot, '#000000', 0.15) : boot;
    const ftf = `translate(${a[0]} ${a[1]}) rotate(${rot})`;
    const dir = Math.atan2(a[1] - top[1], a[0] - top[0]), nx = -Math.sin(dir), ny = Math.cos(dir), cw = 28 * wk;
    const cuff = `M ${q([top[0] - nx * cw, top[1] - ny * cw])} L ${q([top[0] + nx * cw, top[1] + ny * cw])}`;
    return (<g strokeLinejoin="round">
      <path d={legD(h, kn, a)} fill={INK} stroke={INK} strokeWidth={lw * 2} />
      {!linen && <path d={shaft} fill={INK} stroke={INK} strokeWidth={lw * 2} />}
      <path d={FOOT} transform={ftf} fill={INK} stroke={INK} strokeWidth={lw * 2} />
      <path d={legD(h, kn, a)} fill={legFill} />
      {!linen && <path d={shaft} fill={bootFill} />}
      <path d={FOOT} transform={ftf} fill={linen ? legFill : bootFill} />
      {linen
        ? <g transform={ftf}><path d="M -32 22 L 66 22" stroke="#9a6a34" strokeWidth={12} strokeLinecap="round" /><path d="M 8 -10 L 30 16 M -14 -16 L -10 16" stroke="#7a4e24" strokeWidth={6} strokeLinecap="round" /></g>
        : <><path d={cuff} stroke={INK} strokeWidth={15 + lw * 2} strokeLinecap="round" /><path d={cuff} stroke={trim} strokeWidth={15} strokeLinecap="round" /></>}
      <path d={`M ${q([kn[0] - 16, kn[1] - 2])} q 16 10 32 0`} fill="none" stroke={mix(legFill, '#000000', 0.35)} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
    </g>);
  };
  // рукав: плечо → локоть → запястье, меховая манжета, кисть
  const aw = style === 'B' ? 0.88 : 1;
  // рукав: круглое плечо → локоть (сужение) → запястье; последние 16 % — манжета (мех у парки, подворот у льна)
  const sleeveParts = (s: V, e: V, w: V) => {
    const c0 = mid(e, w, 0.84);
    return {arm: tp([s, mid(s, e, 0.5), e, mid(e, c0, 0.5), c0], [62, 58, 50, 47, 45].map((x) => x * aw)), cuff: tp([c0, mid(c0, w, 0.5), w], [52, 54, 54].map((x) => x * aw))};
  };
  // кисть: ладонь и большой палец — один силуэт; палец смотрит к телу (side: −1 левая, +1 правая на экране)
  const PALM = 'M -4 -17 C 12 -23 34 -21 43 -8 C 49 4 44 20 27 23 C 13 25 2 21 -4 16 Z';
  const Hand = ({e, w, side}: {e: V; w: V; side: number}) => {
    const a = (Math.atan2(w[1] - e[1], w[0] - e[0]) * 180) / Math.PI;
    const ty = side;                                  // сторона большого пальца в осях кисти
    const thumb = `M 2 ${ty * 6} C -4 ${ty * 30} 18 ${ty * 38} 26 ${ty * 18} C 22 ${ty * 12} 12 ${ty * 8} 2 ${ty * 6} Z`;
    const tf = `translate(${w[0]} ${w[1]}) rotate(${a})`;
    return (<g transform={tf} strokeLinejoin="round">
      <path d={PALM} fill={INK} stroke={INK} strokeWidth={lw * 2} /><path d={thumb} fill={INK} stroke={INK} strokeWidth={lw * 2} />
      <path d={PALM} fill={skin} /><path d={thumb} fill={skin} />
      <path d={`M 30 ${-ty * 4} Q 36 ${ty * 2} 30 ${ty * 9}`} fill="none" stroke={skinSh} strokeWidth={4} strokeLinecap="round" />
    </g>);
  };
  const SleeveFill = ({a, fill, cuffFill}: {a: {s: V; e: V; w: V; side: number}; fill: string; cuffFill: string}) => {
    const sp = sleeveParts(a.s, a.e, a.w);
    if (linen) {
      // лён: голая рука — один цельный контур от плеча до запястья (без поперечных линий у локтя и запястья)
      const c0 = mid(a.e, a.w, 0.84);
      const full = tp([a.s, mid(a.s, a.e, 0.5), a.e, mid(a.e, c0, 0.5), c0, a.w], [60, 56, 49, 46, 44, 44].map((x) => x * aw));
      return (<g strokeLinejoin="round"><path d={full} fill={fill} /><path d={full} fill="none" stroke={INK} strokeWidth={lw} mask={`url(#sm${id})`} /></g>);
    }
    return (<g strokeLinejoin="round">
      {/* у льна рука и «манжета» — одна заливка: шов закрашен тем же цветом */}
      <path d={sp.arm} fill={fill} stroke={linen ? fill : 'none'} strokeWidth={3} /><path d={sp.cuff} fill={cuffFill} stroke={linen ? cuffFill : 'none'} strokeWidth={3} />
      <path d={sp.arm} fill="none" stroke={INK} strokeWidth={lw} mask={`url(#sm${id})`} />
      {!linen && <path d={sp.cuff} fill="none" stroke={INK} strokeWidth={lw} />}
      {!linen && <path d={`M ${q(add(a.e, [-12, -6]))} q 12 8 24 0`} fill="none" stroke={mix(fill, '#000000', 0.3)} strokeWidth={5} strokeLinecap="round" opacity={0.55} />}
    </g>);
  };
  // лён (27.11): голая рука одним цветом без «манжеты» и складки; у плеча — короткий рукав платья, рука выходит из него
  const CapSleeve = ({a}: {a: {s: V; e: V}}) => {
    if (bare) return null;
    const c = mid(a.s, a.e, 0.14), ang = (Math.atan2(a.e[1] - a.s[1], a.e[0] - a.s[0]) * 180) / Math.PI, L = Math.hypot(a.e[0] - a.s[0], a.e[1] - a.s[1]);
    return <ellipse cx={c[0]} cy={c[1]} rx={L * 0.24} ry={34 * aw} transform={`rotate(${ang} ${c[0]} ${c[1]})`} fill={coat} stroke={INK} strokeWidth={lw} />;
  };
  const sleeveOutline = (a: {s: V; e: V; w: V}) => { const sp = sleeveParts(a.s, a.e, a.w); return <g key={`so${a.s[0]}`}><path d={sp.arm} fill={INK} stroke={INK} strokeWidth={lw * 2} strokeLinejoin="round" /><path d={sp.cuff} fill={INK} stroke={INK} strokeWidth={lw * 2} strokeLinejoin="round" /></g>; };
  const Sleeve = ({a, fill, cuffFill, merge}: {a: {s: V; e: V; w: V; side: number}; fill: string; cuffFill: string; merge: boolean}) => {
    const sp = sleeveParts(a.s, a.e, a.w);
    if (linen) {
      const c0 = mid(a.e, a.w, 0.84);
      const full = tp([a.s, mid(a.s, a.e, 0.5), a.e, mid(a.e, c0, 0.5), c0, a.w], [60, 56, 49, 46, 44, 44].map((x) => x * aw));
      return <g strokeLinejoin="round"><path d={full} fill={INK} stroke={INK} strokeWidth={lw * 2} /><path d={full} fill={fill} /></g>;
    }
    return (<g strokeLinejoin="round">
      <path d={sp.arm} fill={INK} stroke={INK} strokeWidth={lw * 2} /><path d={sp.cuff} fill={INK} stroke={INK} strokeWidth={lw * 2} />
      <path d={sp.arm} fill={fill} /><path d={sp.cuff} fill={cuffFill} />
      {/* складка в локте */}
      <path d={`M ${q(add(a.e, [-12, -6]))} q 12 8 24 0`} fill="none" stroke={mix(fill, '#000000', 0.3)} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      {/* плечо врастает в парку: внутри силуэта парки шов закрашиваем цветом парки */}
      {merge && <circle cx={a.s[0]} cy={a.s[1]} r={30 * aw} fill={fill} clipPath={`url(#pk${id})`} />}
    </g>);
  };
  // голова
  const [rx, ry] = S.head;
  const jaw = wide > 0.5 && mouthOpen > 0.6 ? Math.min(1, mouthOpen) : 0;   // «отвисшая челюсть»
  const hc = headC, tilt = pose.tilt * 0.6 + pose.lean;
  const faceD = style === 'B'
    ? `M ${-rx} ${-ry * 0.15} C ${-rx} ${-ry * 1.05} ${rx} ${-ry * 1.05} ${rx} ${-ry * 0.15} C ${rx} ${ry * 0.45} ${rx * 0.5} ${ry * 0.95} 0 ${ry} C ${-rx * 0.5} ${ry * 0.95} ${-rx} ${ry * 0.45} ${-rx} ${-ry * 0.15} Z`
    : style === 'C'
      ? `M ${-rx} 0 C ${-rx} ${-ry * 1.33} ${rx} ${-ry * 1.33} ${rx} 0 C ${rx} ${ry * 1.33} ${-rx} ${ry * 1.33} ${-rx} 0 Z`
      : hepu
        ? `M ${-rx} ${-ry * 0.1} C ${-rx} ${-ry * 1.1} ${rx} ${-ry * 1.1} ${rx} ${-ry * 0.1} C ${rx} ${ry * (0.8 + jaw * 0.3)} ${rx * 0.72} ${ry * (1.14 + jaw * 0.34)} 0 ${ry * (1.14 + jaw * 0.34)} C ${-rx * 0.72} ${ry * (1.14 + jaw * 0.34)} ${-rx} ${ry * (0.8 + jaw * 0.3)} ${-rx} ${-ry * 0.1} Z`
        : `M ${-rx} ${-ry * 0.1} C ${-rx} ${-ry * 1.1} ${rx} ${-ry * 1.1} ${rx} ${-ry * 0.1} C ${rx} ${ry * 0.6} ${rx * 0.55} ${ry} 0 ${ry} C ${-rx * 0.55} ${ry} ${-rx} ${ry * 0.6} ${-rx} ${-ry * 0.1} Z`;
  const hairCol = look.hair;
  const hood = look.hairStyle === 'hood';
  const eyeY = style === 'C' ? -ry * 0.05 : -ry * 0.12, eyeDX = rx * (style === 'B' ? 0.38 : 0.42);
  const period = 100 + ((id.length * 37) % 50);
  const bl = (f % period) > period - 5 ? 0.1 : 1;
  const happy = mood === 'happy';
  const gaze = gaze0 ?? saccade(f, id.length * 131 + id.charCodeAt(0), 0.6);
  const Face = (
    <g>
      {/* уши */}
      {!hood && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * rx * 0.98} cy={ry * 0.05} rx={rx * 0.16} ry={ry * 0.22} fill={sd < 0 ? skin : skinSh} stroke={INK} strokeWidth={lw} />)}
      <path d={faceD} fill={skin} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
      <path d={`M ${rx * 0.35} ${-ry * 0.85} C ${rx * 1.05} ${-ry * 0.5} ${rx * 1.0} ${ry * 0.4} ${rx * 0.25} ${ry * 0.95} C ${rx * 0.8} ${ry * 0.3} ${rx * 0.8} ${-ry * 0.4} ${rx * 0.35} ${-ry * 0.85} Z`} fill={skinSh} opacity={0.55} />
      {/* глаза */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * eyeDX} ${eyeY})`}>
          {style === 'C'
            ? <ellipse cx={0} cy={0} rx={S.eye * 0.55} ry={S.eye * 0.7 * bl} fill={INK} />
            : <SoftEye e={S.eye * 1.15} sd={sd} open={bl} lid={wide > 0.5 ? 0.02 : hepu ? (happy ? 0.25 : 0.46) : elder ? 0.4 : 0.2} smile={happy} lash={fem && !kid} skin={skin} gx={gaze} lw={lw} uid={`${id}${sd}`} />}
          {hepu
            ? <path d={`M ${-S.eye * 1.5} ${-S.eye * (1.25 + jaw * 1.0)} L ${S.eye * 1.4} ${-S.eye * (wide > 0.5 ? 2.3 : 1.05) * (sd > 0 ? 1 : 1.05)}`} fill="none" stroke="#2a1a10" strokeWidth={13} strokeLinecap="round" />
            : <path d={`M ${-S.eye * 1.2} ${-S.eye * 1.6} Q 0 ${-S.eye * (happy ? 2.3 : 2)} ${S.eye * 1.2} ${-S.eye * 1.5}`} fill="none" stroke={elder ? '#9a948a' : hood ? '#3a2414' : hairCol} strokeWidth={style === 'B' ? 5 : 7} strokeLinecap="round" />}
        </g>
      ))}
      {/* нос и рот */}
      {hepu && <path d={`M ${-rx * 0.62} ${ry * 0.55} C ${-rx * 0.5} ${ry * 1.0} ${rx * 0.5} ${ry * 1.0} ${rx * 0.62} ${ry * 0.55} C ${rx * 0.8} ${ry * 0.2} ${rx * 0.9} ${ry * 0.9} ${rx * 0.5} ${ry * 1.08} C ${rx * 0.2} ${ry * 1.16} ${-rx * 0.2} ${ry * 1.16} ${-rx * 0.5} ${ry * 1.08} C ${-rx * 0.9} ${ry * 0.9} ${-rx * 0.8} ${ry * 0.2} ${-rx * 0.62} ${ry * 0.55} Z`} fill={skinSh} opacity={0.28} />}
      {hepu && [-1, 1].map((sd) => <ellipse key={`hb${sd}`} cx={sd * rx * 0.6} cy={ry * 0.3} rx={rx * 0.18} ry={ry * 0.09} fill="#d9704a" opacity={0.35} />)}
      {hepu
        ? <path d={`M ${-rx * 0.08} ${-ry * 0.14} C ${-rx * 0.02} ${ry * 0.12} ${rx * 0.3} ${ry * 0.34} ${rx * 0.2} ${ry * 0.5} C ${rx * 0.12} ${ry * 0.6} ${-rx * 0.16} ${ry * 0.58} ${-rx * 0.22} ${ry * 0.46} C ${-rx * 0.14} ${ry * 0.4} ${-rx * 0.12} ${ry * 0.1} ${-rx * 0.08} ${-ry * 0.14} Z`} fill={mix(skin, '#000000', 0.06)} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        : <path d={`M ${-rx * 0.04} ${ry * 0.08} Q ${rx * 0.14} ${ry * 0.28} ${-rx * 0.06} ${ry * 0.34}`} fill="none" stroke={mix(skinSh, '#000000', 0.25)} strokeWidth={lw * 0.8} strokeLinecap="round" />}
      {jaw > 0
        ? <g><ellipse cx={0} cy={ry * (0.78 + jaw * 0.2)} rx={rx * 0.26} ry={ry * (0.12 + jaw * 0.3)} fill="#5a1a14" stroke={INK} strokeWidth={lw} /><ellipse cx={0} cy={ry * (0.86 + jaw * 0.36)} rx={rx * 0.16} ry={ry * 0.08} fill="#c4504a" /><rect x={-rx * 0.16} y={ry * (0.68 + jaw * 0.0)} width={rx * 0.32} height={ry * 0.07} rx={4} fill="#fff8ec" /></g>
        : hepu && mouthOpen <= 0.15
          ? <path d={happy ? `M ${-rx * 0.3} ${ry * 0.72} Q 0 ${ry * 0.92} ${rx * 0.3} ${ry * 0.72}` : `M ${-rx * 0.24} ${ry * 0.76} Q 0 ${ry * 0.72} ${rx * 0.24} ${ry * 0.78}`} fill={happy ? '#7a2a20' : 'none'} stroke={INK} strokeWidth={lw * 0.9} strokeLinecap="round" />
          : mouthOpen > 0.15
        ? <ellipse cx={0} cy={ry * 0.58} rx={rx * (0.14 + mouthOpen * 0.08)} ry={ry * (0.05 + mouthOpen * 0.12)} fill="#5a1a14" stroke={INK} strokeWidth={lw * 0.8} />
        : <path d={happy ? `M ${-rx * 0.28} ${ry * 0.5} Q 0 ${ry * 0.74} ${rx * 0.28} ${ry * 0.5}` : mood === 'sad' ? `M ${-rx * 0.2} ${ry * 0.62} Q 0 ${ry * 0.52} ${rx * 0.2} ${ry * 0.62}` : `M ${-rx * 0.2} ${ry * 0.56} Q 0 ${ry * 0.62} ${rx * 0.2} ${ry * 0.56}`} fill={happy ? '#7a2a20' : 'none'} stroke={INK} strokeWidth={lw * 0.8} strokeLinecap="round" />}
      {(fem || kid) && [-1, 1].map((sd) => <ellipse key={`c${sd}`} cx={sd * rx * 0.55} cy={ry * 0.32} rx={rx * 0.16} ry={ry * 0.08} fill="#e07a6a" opacity={0.35} />)}
      {look.paint && <path d={`M ${-rx * 0.75} ${ry * 0.12} l ${rx * 0.25} -4 M ${rx * 0.5} ${ry * 0.08} l ${rx * 0.25} 4`} stroke={look.paint} strokeWidth={6} strokeLinecap="round" />}
      {/* борода */}
      {look.beard === 'long' && <path d={`M ${-rx * 0.9} ${ry * 0.2} C ${-rx * 0.9} ${ry * 1.3} ${-rx * 0.3} ${ry * 1.65} 0 ${ry * 1.7} C ${rx * 0.3} ${ry * 1.65} ${rx * 0.9} ${ry * 1.3} ${rx * 0.9} ${ry * 0.2} C ${rx * 0.6} ${ry * 0.55} ${rx * 0.35} ${ry * 0.45} 0 ${ry * 0.45} C ${-rx * 0.35} ${ry * 0.45} ${-rx * 0.6} ${ry * 0.55} ${-rx * 0.9} ${ry * 0.2} Z`} fill={hairCol} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.beard === 'short' && <path d={`M ${-rx * 0.9} ${ry * 0.25} C ${-rx * 0.85} ${ry * 0.9} ${-rx * 0.3} ${ry * 1.12} 0 ${ry * 1.12} C ${rx * 0.3} ${ry * 1.12} ${rx * 0.85} ${ry * 0.9} ${rx * 0.9} ${ry * 0.25} C ${rx * 0.5} ${ry * 0.62} ${-rx * 0.5} ${ry * 0.62} ${-rx * 0.9} ${ry * 0.25} Z`} fill={hairCol} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {(look.beard === 'long' || look.beard === 'short') && <path d={`M ${-rx * 0.2} ${ry * 0.56} Q 0 ${ry * 0.62} ${rx * 0.2} ${ry * 0.56}`} fill="none" stroke={INK} strokeWidth={lw * 0.8} strokeLinecap="round" />}
    </g>
  );
  // волосы (сверху на голове)
  const hairTop = (() => {
    switch (look.hairStyle) {
      case 'spiky': return `M ${-rx * 1.02} ${-ry * 0.15} C ${-rx * 1.05} ${-ry * 0.9} ${-rx * 0.5} ${-ry * 1.15} 0 ${-ry * 1.12} L ${-rx * 0.35} ${-ry * 1.4} L ${rx * 0.05} ${-ry * 1.18} L ${rx * 0.25} ${-ry * 1.45} L ${rx * 0.45} ${-ry * 1.12} C ${rx * 0.95} ${-ry * 1.0} ${rx * 1.06} ${-ry * 0.6} ${rx * 1.02} ${-ry * 0.15} C ${rx * 0.7} ${-ry * 0.6} ${-rx * 0.7} ${-ry * 0.6} ${-rx * 1.02} ${-ry * 0.15} Z`;
      case 'shaggy': return `M ${-rx * 1.08} ${ry * 0.3} C ${-rx * 1.2} ${-ry * 0.8} ${-rx * 0.5} ${-ry * 1.2} 0 ${-ry * 1.15} C ${rx * 0.6} ${-ry * 1.2} ${rx * 1.2} ${-ry * 0.8} ${rx * 1.08} ${ry * 0.3} L ${rx * 0.92} ${-ry * 0.2} L ${rx * 0.8} ${ry * 0.05} L ${rx * 0.7} ${-ry * 0.42} C ${rx * 0.35} ${-ry * 0.62} ${-rx * 0.35} ${-ry * 0.62} ${-rx * 0.7} ${-ry * 0.42} L ${-rx * 0.8} ${ry * 0.05} L ${-rx * 0.92} ${-ry * 0.2} Z`;
      case 'tail': case 'band': return `M ${-rx * 1.02} ${-ry * 0.05} C ${-rx * 1.1} ${-ry * 0.95} ${-rx * 0.45} ${-ry * 1.15} 0 ${-ry * 1.12} C ${rx * 0.5} ${-ry * 1.15} ${rx * 1.1} ${-ry * 0.95} ${rx * 1.02} ${-ry * 0.05} C ${rx * 0.8} ${-ry * 0.6} ${-rx * 0.8} ${-ry * 0.6} ${-rx * 1.02} ${-ry * 0.05} Z`;
      case 'bun': case 'braids': case 'long': return `M ${-rx * 1.04} ${ry * 0.2} C ${-rx * 1.15} ${-ry * 0.95} ${-rx * 0.45} ${-ry * 1.17} 0 ${-ry * 1.14} C ${rx * 0.5} ${-ry * 1.17} ${rx * 1.15} ${-ry * 0.95} ${rx * 1.04} ${ry * 0.2} C ${rx * 0.95} ${-ry * 0.4} ${rx * 0.4} ${-ry * 0.72} ${rx * 0.02} ${-ry * 0.62} C ${-rx * 0.35} ${-ry * 0.76} ${-rx * 0.9} ${-ry * 0.45} ${-rx * 1.04} ${ry * 0.2} Z`;
      default: return '';
    }
  })();
  // Хепу: голова старого Хепу без изменений (лицо, капюшон с помпонами, нос-крючок, брови, рот, шок); подбородок — на шею
  const neckTop = at(0, T + S.neck);
  const HepuHeadEl = hepu ? (
    <g transform={`translate(${neckTop[0]} ${neckTop[1]}) rotate(${tilt}) scale(0.42) translate(0 520)`}>
      <Hepu f={f} fps={30} headOnly shockAt={shockAt ?? 99999} shockStyle="jaw" outfit={bare ? 'egypt' : 'fur'} act={(hepuAct ?? 'idle') as never} mood={happy ? 'happy' : 'bored'} seed={id.length * 7 + id.charCodeAt(0)} />
    </g>
  ) : null;
  const Head = hepu ? HepuHeadEl : (
    <g transform={`translate(${hc[0]} ${hc[1]}) rotate(${tilt}) scale(${headK})`}>
      {/* за головой: капюшон / длинные волосы / косы / пучок */}
      {hood && <path d={`M ${-rx * 1.45} ${ry * 0.9} C ${-rx * 1.7} ${-ry * 0.6} ${-rx * 0.9} ${-ry * 1.55} 0 ${-ry * 1.55} C ${rx * 0.9} ${-ry * 1.55} ${rx * 1.7} ${-ry * 0.6} ${rx * 1.45} ${ry * 0.9} C ${rx * 0.9} ${ry * 1.3} ${-rx * 0.9} ${ry * 1.3} ${-rx * 1.45} ${ry * 0.9} Z`} fill={coat} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.hairStyle === 'long' && <path d={`M ${-rx * 1.1} 0 C ${-rx * 1.25} ${ry * 1.2} ${-rx * 1.1} ${ry * 1.9} ${-rx * 0.8} ${ry * 2.1} L ${rx * 0.8} ${ry * 2.1} C ${rx * 1.1} ${ry * 1.9} ${rx * 1.25} ${ry * 1.2} ${rx * 1.1} 0 Z`} fill={hairCol} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.hairStyle === 'braids' && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * rx * 0.85} ${ry * 0.1} C ${sd * rx * 1.05} ${ry * 0.8} ${sd * rx * 0.95} ${ry * 1.4} ${sd * rx * 1.0} ${ry * 1.9}`} fill="none" stroke={INK} strokeWidth={rx * 0.42 + lw * 2} strokeLinecap="round" />)}
      {look.hairStyle === 'braids' && [-1, 1].map((sd) => <path key={`b${sd}`} d={`M ${sd * rx * 0.85} ${ry * 0.1} C ${sd * rx * 1.05} ${ry * 0.8} ${sd * rx * 0.95} ${ry * 1.4} ${sd * rx * 1.0} ${ry * 1.9}`} fill="none" stroke={hairCol} strokeWidth={rx * 0.42} strokeLinecap="round" />)}
      {look.hairStyle === 'bun' && <circle cx={0} cy={-ry * 1.15} r={rx * 0.42} fill={hairCol} stroke={INK} strokeWidth={lw} />}
      {look.hairStyle === 'tail' && <path d={`M ${rx * 0.7} ${-ry * 0.6} C ${rx * 1.5} ${-ry * 0.5} ${rx * 1.5} ${ry * 0.4} ${rx * 1.2} ${ry * 0.9}`} fill="none" stroke={hairCol} strokeWidth={rx * 0.36} strokeLinecap="round" />}
      {/* немес: полосатые «крылья» по бокам лица — за лицом */}
      {look.crown === 'nemes' && [-1, 1].map((sd) => <g key={`nm${sd}`}>
        <path d={`M ${sd * rx * 0.7} ${-ry * 0.7} C ${sd * rx * 1.35} ${-ry * 0.4} ${sd * rx * 1.4} ${ry * 0.6} ${sd * rx * 1.25} ${ry * 1.75} L ${sd * rx * 0.72} ${ry * 1.75} C ${sd * rx * 0.85} ${ry * 0.9} ${sd * rx * 0.9} ${ry * 0.2} ${sd * rx * 0.85} ${-ry * 0.3} Z`} fill="#e8c040" stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${sd * rx * (0.9 + (i < 2 ? 0.05 : 0))} ${-ry * 0.1 + i * ry * 0.36} L ${sd * rx * (1.3 - (i > 3 ? 0.06 : 0))} ${-ry * 0.1 + i * ry * 0.36}`} stroke="#3a6ab0" strokeWidth={ry * 0.1} />)}
      </g>)}
      {Face}
      {hairTop && !look.crown && <path d={hairTop} fill={hairCol} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {hairTop && look.crown && look.crown !== 'nemes' && <path d={hairTop} fill={hairCol} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.crown === 'nemes' && <g>
        <path d={`M ${-rx * 1.02} ${-ry * 0.32} C ${-rx * 1.1} ${-ry * 1.25} ${rx * 1.1} ${-ry * 1.25} ${rx * 1.02} ${-ry * 0.32} C ${rx * 0.6} ${-ry * 0.5} ${-rx * 0.6} ${-ry * 0.5} ${-rx * 1.02} ${-ry * 0.32} Z`} fill="#e8c040" stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${-rx * (0.9 - i * 0.1)} ${-ry * (0.62 + i * 0.18)} Q 0 ${-ry * (0.8 + i * 0.18)} ${rx * (0.9 - i * 0.1)} ${-ry * (0.62 + i * 0.18)}`} fill="none" stroke="#3a6ab0" strokeWidth={ry * 0.09} />)}
        <path d={`M ${-rx * 0.95} ${-ry * 0.36} C ${-rx * 0.5} ${-ry * 0.5} ${rx * 0.5} ${-ry * 0.5} ${rx * 0.95} ${-ry * 0.36}`} fill="none" stroke="#c89a20" strokeWidth={ry * 0.1} strokeLinecap="round" />
        <path d={`M 0 ${-ry * 0.5} C ${-rx * 0.12} ${-ry * 0.75} ${rx * 0.12} ${-ry * 0.82} ${rx * 0.04} ${-ry * 0.6}`} fill="#e8c040" stroke={INK} strokeWidth={lw * 0.8} />
      </g>}
      {look.crown === 'gold' && <g>
        <path d={`M ${-rx * 1.0} ${-ry * 0.42} C ${-rx * 0.5} ${-ry * 0.6} ${rx * 0.5} ${-ry * 0.6} ${rx * 1.0} ${-ry * 0.42}`} fill="none" stroke={INK} strokeWidth={ry * 0.2 + lw * 2} strokeLinecap="round" />
        <path d={`M ${-rx * 1.0} ${-ry * 0.42} C ${-rx * 0.5} ${-ry * 0.6} ${rx * 0.5} ${-ry * 0.6} ${rx * 1.0} ${-ry * 0.42}`} fill="none" stroke="#ffd45a" strokeWidth={ry * 0.2} strokeLinecap="round" />
        <path d={`M 0 ${-ry * 0.55} C ${-rx * 0.16} ${-ry * 0.85} ${rx * 0.16} ${-ry * 0.95} ${rx * 0.05} ${-ry * 0.66}`} fill="#ffd45a" stroke={INK} strokeWidth={lw * 0.8} />
        <circle cx={0} cy={-ry * 0.53} r={ry * 0.07} fill="#3a6ab0" stroke={INK} strokeWidth={2} />
      </g>}
      {look.crown === 'double' && <g transform={`translate(0 ${-ry * 0.75})`}>
        <path d={`M ${-rx * 1.0} ${ry * 0.3} L ${-rx * 1.0} ${-ry * 0.55} L ${-rx * 0.45} ${-ry * 0.55} L ${-rx * 0.45} ${-ry * 0.2} L ${rx * 1.0} ${-ry * 0.2} L ${rx * 1.0} ${ry * 0.3} C ${rx * 0.5} ${ry * 0.15} ${-rx * 0.5} ${ry * 0.15} ${-rx * 1.0} ${ry * 0.3} Z`} fill="#c8402a" stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        <path d={`M ${-rx * 0.45} ${-ry * 0.2} C ${-rx * 0.6} ${-ry * 1.1} ${rx * 0.1} ${-ry * 1.5} ${rx * 0.35} ${-ry * 1.6} C ${rx * 0.6} ${-ry * 1.2} ${rx * 0.6} ${-ry * 0.6} ${rx * 0.45} ${-ry * 0.2} Z`} fill="#f4eee0" stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
      </g>}
      {hepu && hood && <path d={`M ${-rx * 0.9} ${-ry * 0.45} C ${-rx * 0.8} ${-ry * 1.05} ${rx * 0.8} ${-ry * 1.05} ${rx * 0.9} ${-ry * 0.45} L ${rx * 0.6} ${-ry * 0.6} L ${rx * 0.4} ${-ry * 0.45} L ${rx * 0.15} ${-ry * 0.62} L ${-rx * 0.1} ${-ry * 0.46} L ${-rx * 0.35} ${-ry * 0.62} L ${-rx * 0.6} ${-ry * 0.48} Z`} fill={hairCol} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.hairStyle === 'band' && <path d={`M ${-rx * 1.0} ${-ry * 0.45} C ${-rx * 0.4} ${-ry * 0.62} ${rx * 0.4} ${-ry * 0.62} ${rx * 1.0} ${-ry * 0.45}`} fill="none" stroke="#b8452f" strokeWidth={ry * 0.18} strokeLinecap="round" />}
      {/* опушка капюшона вокруг лица */}
      {hood && <path d={`M ${-rx * 1.12} ${ry * 0.7} C ${-rx * 1.35} ${-ry * 0.7} ${-rx * 0.7} ${-ry * 1.3} 0 ${-ry * 1.3} C ${rx * 0.7} ${-ry * 1.3} ${rx * 1.35} ${-ry * 0.7} ${rx * 1.12} ${ry * 0.7}`} fill="none" stroke={INK} strokeWidth={ry * 0.32 + lw * 2} strokeLinecap="round" />}
      {hood && <path d={`M ${-rx * 1.12} ${ry * 0.7} C ${-rx * 1.35} ${-ry * 0.7} ${-rx * 0.7} ${-ry * 1.3} 0 ${-ry * 1.3} C ${rx * 0.7} ${-ry * 1.3} ${rx * 1.35} ${-ry * 0.7} ${rx * 1.12} ${ry * 0.7}`} fill="none" stroke={trim} strokeWidth={ry * 0.32} strokeLinecap="round" />}
      {hood && hepu && Array.from({length: 15}, (_, i) => { const a = Math.PI * (0.02 + (i / 14) * 0.96); const px = -Math.cos(a) * rx * 1.22, py = ry * 0.6 - Math.sin(a) * ry * 1.92; return <circle key={`pp${i}`} cx={px} cy={py} r={ry * 0.15} fill={trim} stroke={INK} strokeWidth={lw * 0.8} />; })}
    </g>
  );
  const backArm = arms[0], frontArm = arms[1];
  const armUp = frontArm.w[1] < headC[1] + S.head[1] * 0.9 && Math.abs(frontArm.w[0] - headC[0]) < S.head[0] * 1.3;
  return (
    <g transform={`scale(${facing * sc} ${sc})`} data-qa-char={id}>
      <ellipse cx={0} cy={0} rx={110} ry={14} fill="#000" opacity={0.15} />
      <defs><clipPath id={`pk${id}`}><path d={parka} /></clipPath></defs>
      {/* ноги с сапогами: дальняя темнее */}
      <LegBoot h={legs[0].h} kn={legs[0].kn} a={legs[0].a} rot={legs[0].rot} far />
      <LegBoot h={legs[1].h} kn={legs[1].kn} a={legs[1].a} rot={legs[1].rot} far={false} />
      {/* шея */}
      <path d={`M ${q(at(-18, T - 6))} L ${q(at(-16, T + S.neck + 14))} L ${q(at(16, T + S.neck + 14))} L ${q(at(18, T - 6))} Z`} fill={skinSh} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
      {/* парка */}
      <defs><mask id={`sm${id}`} maskUnits="userSpaceOnUse" x={-900} y={-1600} width={1800} height={1800}>
        <rect x={-900} y={-1600} width={1800} height={1800} fill="#fff" />
        {[backArm, frontArm].map((a, i) => <circle key={i} cx={a.s[0]} cy={a.s[1]} r={50} fill="#000" />)}
      </mask></defs>
      {sleeveOutline(backArm)}
      {!armUp && sleeveOutline(frontArm)}
      <path d={parka} fill={INK} stroke={INK} strokeWidth={lw * 2} strokeLinejoin="round" />
      <path d={parka} fill={coat} />
      <path d={`M ${q(at(S.waist * 0.35, T - 20))} C ${q(at(S.waist * 0.9, T * 0.5))} ${q(at(S.hem * 0.6, hemV + 40))} ${q(at(S.hem * 0.55, hemV + 4))} L ${q(at(S.hem - 6, hemV + 2))} C ${q(at(S.hem - 10, hemV + 70))} ${q(at(S.waist + 2, T * 0.25))} ${q(at(S.waist + 4, T * 0.5))} C ${q(at(S.shW, T - 60))} ${q(at(S.shW - 10, T - 12))} ${q(at(S.waist * 0.35, T - 20))} Z`} fill={coatSh} opacity={0.7} />
      {bare && <g>
        <path d={`M ${q(at(-30, T * 0.78))} q 30 14 60 0`} fill="none" stroke={skinSh} strokeWidth={6} strokeLinecap="round" />
        <path d={`M ${q(at(-S.waist - 4, T * 0.4))} L ${q(at(S.waist + 4, T * 0.4))} L ${q(at(S.hem - 10, hemV + 6))} C ${q(at(S.hem * 0.4, hemV - 8))} ${q(at(-S.hem * 0.4, hemV - 8))} ${q(at(-S.hem + 10, hemV + 6))} Z`} fill={look.coat} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        {[-0.5, -0.15, 0.2, 0.55].map((u) => <path key={u} d={`M ${q(at(u * S.waist, T * 0.36))} L ${q(at(u * S.hem * 1.05, hemV + 10))}`} stroke={look.coatSh} strokeWidth={5} />)}
        <path d={`M ${q(at(-S.waist - 4, T * 0.4))} L ${q(at(S.waist + 4, T * 0.4))}`} stroke="#c9a24a" strokeWidth={16} strokeLinecap="round" />
      </g>}
      {hepu && !bare && <g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${q(at(-12, T - 40 - i * 36))} L ${q(at(12, T - 58 - i * 36))} M ${q(at(12, T - 40 - i * 36))} L ${q(at(-12, T - 58 - i * 36))}`} stroke="#e8c46a" strokeWidth={5} strokeLinecap="round" />)}</g>}
      {/* пояс, подол-опушка, воротник */}
      {!bare && <path d={`M ${q(at(-S.waist - 4, T * 0.42))} Q ${q(at(0, T * 0.38))} ${q(at(S.waist + 4, T * 0.42))}`} fill="none" stroke={mix(coatSh, '#000000', 0.35)} strokeWidth={14} strokeLinecap="round" />}
      {hepu && !bare && [-3, -2, -1, 0, 1, 2, 3].map((i) => <circle key={`bb${i}`} cx={at(i * 24, T * 0.405)[0]} cy={at(i * 24, T * 0.405)[1]} r={5} fill={['#d9472b', '#3f9aa6', '#e8c46a'][(i + 3) % 3]} stroke={INK} strokeWidth={2} />)}
      {!bare && <><path d={`M ${q(at(-S.hem + 2, hemV + 10))} C ${q(at(-S.hem * 0.4, hemV - 2))} ${q(at(S.hem * 0.4, hemV - 2))} ${q(at(S.hem - 2, hemV + 10))}`} fill="none" stroke={INK} strokeWidth={22 + lw * 2} strokeLinecap="round" />
      <path d={`M ${q(at(-S.hem + 2, hemV + 10))} C ${q(at(-S.hem * 0.4, hemV - 2))} ${q(at(S.hem * 0.4, hemV - 2))} ${q(at(S.hem - 2, hemV + 10))}`} fill="none" stroke={trim} strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${q(at(-52, T + 4))} C ${q(at(-30, T - 22))} ${q(at(30, T - 22))} ${q(at(52, T + 4))}`} fill="none" stroke={INK} strokeWidth={20 + lw * 2} strokeLinecap="round" />
      <path d={`M ${q(at(-52, T + 4))} C ${q(at(-30, T - 22))} ${q(at(30, T - 22))} ${q(at(52, T + 4))}`} fill="none" stroke={trim} strokeWidth={20} strokeLinecap="round" /></>}
      {look.beads && [-2, -1, 0, 1, 2].map((i) => <circle key={i} cx={at(i * 16, T - 30 - Math.abs(i) * -3)[0]} cy={at(i * 16, T - 30 + Math.abs(i) * 3)[1]} r={6} fill={i % 2 ? look.beads : '#f4ead8'} stroke={INK} strokeWidth={2.5} />)}
      {/* рука замаха выше подбородка уходит ЗА голову (иначе кисть закрывает лицо) */}
      {armUp && <><Sleeve a={frontArm} fill={linen ? skin : coat} cuffFill={linen ? skin : trim} merge={!linen} />{linen && <CapSleeve a={frontArm} />}<Hand e={frontArm.e} w={frontArm.w} side={frontArm.side} /></>}
      {Head}
      {/* ближняя рука поверх парки */}
      {flute && (() => { const m: V = [hc[0] + 4, hc[1] + S.head[1] * 0.6 * headK]; const hh = rig.handC(frontArm); return <g>
        <path d={`M ${q(m)} L ${q(hh)}`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M ${q(m)} L ${q(hh)}`} stroke="#efe2c2" strokeWidth={12} strokeLinecap="round" />
        {[0.35, 0.5, 0.65].map((t) => <circle key={t} cx={m[0] + (hh[0] - m[0]) * t} cy={m[1] + (hh[1] - m[1]) * t} r={3.5} fill={INK} />)}
      </g>; })()}
      {/* вид спереди: обе руки по бокам поверх парки (левая на тон темнее) */}
      <SleeveFill a={backArm} fill={linen ? mix(skin, '#000000', 0.05) : mix(coat, '#000000', 0.07)} cuffFill={linen ? mix(skin, '#000000', 0.05) : mix(trim, '#000000', 0.05)} />{linen && <CapSleeve a={backArm} />}
      <Hand e={backArm.e} w={backArm.w} side={backArm.side} />
      {!armUp && <SleeveFill a={frontArm} fill={linen ? skin : coat} cuffFill={linen ? skin : trim} />}
      {!armUp && linen && <CapSleeve a={frontArm} />}
      {hold && (() => { const hh = rig.handC(frontArm); return <g transform={`translate(${hh[0]} ${hh[1]}) rotate(${pose.lean})`} data-qa-held={holdName ?? 'item'}>{hold}</g>; })()}
      {!armUp && <Hand e={frontArm.e} w={frontArm.w} side={frontArm.side} />}
      {bare && hepu && (() => { const d = `M ${q(at(-S.shW + 26, T - 2))} C ${q(at(-20, T * 0.8))} ${q(at(40, T * 0.6))} ${q(at(S.waist - 6, T * 0.42))}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={34} /><path d={d} stroke="#d6ac62" strokeWidth={22} /><path d={d} stroke="#9b7235" strokeWidth={22} strokeDasharray="4 16" /></g>; })()}
    </g>
  );
};
