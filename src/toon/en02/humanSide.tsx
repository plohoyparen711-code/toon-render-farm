// Человек в профиль (26.11): ходьба, бросок, перенос, работа идут боком — так, как записан мокап (вид сбоку),
// поэтому движение ложится без искажений. Смотрит в +x (Person отражает при facing = −1). Тот же стиль A,
// что и вид спереди (human.tsx): цвета, причёски, борода, капюшон, лён/мех, мягкий глаз.
import React from 'react';
import {INK, Hepu} from '../HepuTest';
import {Look, taperPath} from './people';
import {MoFrame} from './mo';
import {mix} from '../en01/shots1';

type V = [number, number];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const mid = (a: V, b: V, k = 0.5): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const q = (p: V) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const S = {head: [74, 88] as [number, number], neck: 26, torso: 290, leg: 380, lw: 6, eye: 14};
const K = S.leg / 361;

// поза «стоит боком»: ноги прямые, руки чуть впереди корпуса
export const STAND_SIDE: MoFrame = {
  hx: 0, hy: -352, lean: 0, tilt: 0,
  hL: [-4, -352], kL: [2, -186], aL: [-6, -26], rotL: 0, dL: 1,
  hR: [4, -352], kR: [8, -186], aR: [10, -26], rotR: 0, dR: 0,
  eL: [10, 148], wL: [34, 286], eR: [16, 148], wR: [44, 284],
};
// держит груз перед собой двумя руками
export const CARRY_SIDE: MoFrame = {...STAND_SIDE, eL: [36, 140], wL: [150, 150], eR: [44, 138], wR: [160, 144]};

// геометрия профиля: таз, оси корпуса, плечо, руки (то же для отрисовки и для точки кисти при бросках)
export const sideRig = (pose: MoFrame) => {
  const hip: V = [(pose.hL[0] + pose.hR[0]) / 2 * K, (pose.hL[1] + pose.hR[1]) / 2 * K];
  const lean = (pose.lean * Math.PI) / 180;
  const up: V = [Math.sin(lean), -Math.cos(lean)], fw: V = [Math.cos(lean), Math.sin(lean)];
  const at = (u: number, v: number): V => [hip[0] + fw[0] * u + up[0] * v, hip[1] + fw[1] * u + up[1] * v];
  const T = S.torso;
  const rot = (v: V): V => [fw[0] * v[0] - up[0] * v[1], fw[1] * v[0] - up[1] * v[1]];
  const ang = (v: V) => Math.atan2(v[0], v[1]), byAng = (a: number, L: number): V => [L * Math.sin(a), L * Math.cos(a)];
  const arm = (e: [number, number], w: [number, number], dx: number) => {
    const sh = at(dx, T - 30);
    let u: V = [e[0] * 0.95, e[1] * 0.95], f: V = [(w[0] - e[0]) * 0.95, (w[1] - e[1]) * 0.95];
    let au = ang(u), af = ang(f);
    // в профиль локоть гнётся вперёд: предплечье хотя бы на 14° «вперёднее» плеча
    if (Math.abs(au) < 1.2 && af - au < 0.24) af = au + 0.24;
    u = byAng(au, Math.hypot(u[0], u[1])); f = byAng(af, Math.hypot(f[0], f[1]));
    const el = add(sh, rot(u));
    return {s: sh, e: el, w: add(el, rot(f))};
  };
  const near = pose.dL < pose.dR ? 'L' : 'R';
  const arms = {far: near === 'L' ? arm(pose.eR, pose.wR, -6) : arm(pose.eL, pose.wL, -6), near: near === 'L' ? arm(pose.eL, pose.wL, 6) : arm(pose.eR, pose.wR, 6)};
  const handC = (a: {e: V; w: V}): V => { const g = Math.atan2(a.w[1] - a.e[1], a.w[0] - a.e[0]); return [a.w[0] + Math.cos(g) * 22, a.w[1] + Math.sin(g) * 22]; };
  return {hip, lean, at, T, arms, handC};
};
export const sideHand = (pose: MoFrame): V => { const r = sideRig(pose); return r.handC(r.arms.near); };

export const HumanSide: React.FC<{look: Look; pose?: MoFrame; f?: number; id?: string; mood?: 'happy' | 'neutral' | 'sad'; mouthOpen?: number; hold?: React.ReactNode; holdName?: string; hepuAct?: string; shockAt?: number}> = ({look, pose = STAND_SIDE, f = 0, id = 'hs', mood = 'neutral', mouthOpen = 0, hold, holdName, hepuAct, shockAt}) => {
  const lw = S.lw;
  const kid = look.age === 'kid', elder = look.age === 'elder', fem = look.sex === 'f';
  const headK = kid ? 1.22 : 1;
  const bare = look.outfit === 'bare', hepu = !!look.hepu;
  const linen = look.outfit === 'linen' || bare;
  const coat = bare ? look.skin : look.coat, coatSh = look.coatSh, skin = look.skin, skinSh = look.skinSh, trim = linen ? mix(look.coat, '#000000', 0.08) : look.trim;
  const pants = linen ? skin : mix(coatSh, '#000000', 0.18), boot = linen ? '#9a6a34' : look.boots ?? '#4a3020';
  const rig = sideRig(pose);
  const {hip, at, T, arms} = rig;
  const P = (p: [number, number]): V => [p[0] * K, p[1] * K];
  const legs = [
    {h: P(pose.hL), kn: P(pose.kL), a: P(pose.aL), rot: pose.rotL, d: pose.dL},
    {h: P(pose.hR), kn: P(pose.kR), a: P(pose.aR), rot: pose.rotR, d: pose.dR},
  ].sort((x, y) => y.d - x.d);                       // дальняя нога первой
  const hemV = Math.max(look.long ? -260 : -150, hip[1] + 24);
  const fwv: V = [Math.cos(rig.lean), Math.sin(rig.lean)];
  const uOf = (p: V) => (p[0] - hip[0]) * fwv[0] + (p[1] - hip[1]) * fwv[1];
  const legPts = legs.flatMap((l) => (look.long ? [l.kn, mid(l.kn, l.a, 0.45)] : [l.kn]));
  const hemF = Math.max(86, ...legPts.map((p) => uOf(p) + 30)), hemB = Math.min(-84, ...legPts.map((p) => uOf(p) - 30));
  // ---- нога + сапог одним силуэтом (как во фронтальном виде) ----
  const legD = (h: V, kn: V, a: V) => taperPath([h, mid(h, kn, 0.5), kn, mid(kn, a, 0.45), a], [78, 70, 56, 52, 48]);
  const FOOT = 'M -30 -22 L 22 -22 C 32 -8 56 -6 70 4 C 80 12 78 26 64 28 L -32 28 C -42 12 -42 -8 -30 -22 Z';
  const Leg = ({h, kn, a, rot, far}: {h: V; kn: V; a: V; rot: number; far: boolean}) => {
    const top = mid(kn, a, 0.5);
    const shaft = taperPath([top, mid(top, a, 0.5), a], [58, 56, 56]);
    const lf = far ? mix(pants, '#000000', linen ? 0.12 : 0.2) : pants, bf = far ? mix(boot, '#000000', 0.18) : boot;
    const tf = `translate(${a[0]} ${a[1]}) rotate(${rot})`;
    const dir = Math.atan2(a[1] - top[1], a[0] - top[0]), nx = -Math.sin(dir) * 28, ny = Math.cos(dir) * 28;
    const cuff = `M ${q([top[0] - nx, top[1] - ny])} L ${q([top[0] + nx, top[1] + ny])}`;
    return (<g strokeLinejoin="round">
      <path d={legD(h, kn, a)} fill={INK} stroke={INK} strokeWidth={lw * 2} />
      {!linen && <path d={shaft} fill={INK} stroke={INK} strokeWidth={lw * 2} />}
      <path d={FOOT} transform={tf} fill={INK} stroke={INK} strokeWidth={lw * 2} />
      <path d={legD(h, kn, a)} fill={lf} />
      {!linen && <path d={shaft} fill={bf} />}
      <path d={FOOT} transform={tf} fill={linen ? lf : bf} />
      {linen
        ? <g transform={tf}><path d="M -32 22 L 66 22" stroke="#9a6a34" strokeWidth={12} strokeLinecap="round" /><path d="M 8 -10 L 30 16" stroke="#7a4e24" strokeWidth={6} strokeLinecap="round" /></g>
        : <><path d={cuff} stroke={INK} strokeWidth={15 + lw * 2} strokeLinecap="round" /><path d={cuff} stroke={far ? mix(trim, '#000000', 0.12) : trim} strokeWidth={15} strokeLinecap="round" /></>}
    </g>);
  };
  // ---- рукав и кисть ----
  const armGeo = (a: {s: V; e: V; w: V}) => { const c0 = mid(a.e, a.w, 0.84); return {armD: taperPath([a.s, mid(a.s, a.e, 0.5), a.e, mid(a.e, c0, 0.5), c0], [64, 58, 50, 47, 45]), cuffD: taperPath([c0, mid(c0, a.w, 0.5), a.w], [52, 54, 54])}; };
  const Arm = ({a, far, union}: {a: {s: V; e: V; w: V}; far: boolean; union?: boolean}) => {
    const c0 = mid(a.e, a.w, 0.84);
    const armD = taperPath([a.s, mid(a.s, a.e, 0.5), a.e, mid(a.e, c0, 0.5), c0], [64, 58, 50, 47, 45]);
    const cuffD = taperPath([c0, mid(c0, a.w, 0.5), a.w], [52, 54, 54]);
    const fill = linen ? (far ? mix(skin, '#000000', 0.06) : skin) : far ? coatSh : coat, cf = linen ? fill : far ? mix(trim, '#000000', 0.12) : trim, sk = far ? skinSh : skin;
    const ang = (Math.atan2(a.w[1] - a.e[1], a.w[0] - a.e[0]) * 180) / Math.PI;
    const PALM = 'M -4 -17 C 12 -23 34 -21 43 -8 C 49 4 44 20 27 23 C 13 25 2 21 -4 16 Z';
    const TH = 'M 2 -6 C -4 -30 18 -38 26 -18 C 22 -12 12 -8 2 -6 Z';
    return (<g strokeLinejoin="round">
      {!union && <><path d={armD} fill={INK} stroke={INK} strokeWidth={lw * 2} /><path d={cuffD} fill={INK} stroke={INK} strokeWidth={lw * 2} /></>}
      <path d={armD} fill={fill} /><path d={cuffD} fill={cf} />
      {union && <><path d={armD} fill="none" stroke={INK} strokeWidth={lw} mask={`url(#ssm${id})`} />{!linen && <path d={cuffD} fill="none" stroke={INK} strokeWidth={lw} />}</>}
      {/* лён: голая рука без шва-манжеты и складки, у плеча — короткий рукав */}
      {!linen && <path d={`M ${q(add(a.e, [-10, -8]))} q 10 10 22 2`} fill="none" stroke={mix(fill, '#000000', 0.3)} strokeWidth={5} strokeLinecap="round" opacity={0.55} />}
      {linen && !bare && <path d={taperPath([add(a.s, [0, -6]), mid(a.s, a.e, 0.2), mid(a.s, a.e, 0.38)], [76, 72, 64])} fill={far ? coatSh : coat} stroke={INK} strokeWidth={lw} />}
      <g transform={`translate(${a.w[0]} ${a.w[1]}) rotate(${ang})`}>
        <path d={PALM} fill={INK} stroke={INK} strokeWidth={lw * 2} /><path d={TH} fill={INK} stroke={INK} strokeWidth={lw * 2} />
        <path d={PALM} fill={sk} /><path d={TH} fill={sk} />
      </g>
    </g>);
  };
  // ---- парка сбоку: спина слева, грудь справа; подол расширяется ----
  const parka = (() => {
    const pts = {
      nb: at(-30, T + 10), sb: at(-56, T - 14), bb: at(-62, T * 0.55), wb: at(-56, T * 0.3), hb: at(hemB, hemV),
      hf: at(hemF, hemV), wf: at(54, T * 0.3), cf: at(60, T * 0.62), sf: at(44, T - 18), nf: at(24, T + 8),
    };
    return `M ${q(pts.nb)} C ${q(at(-48, T + 6))} ${q(pts.sb)} ${q(pts.sb)} C ${q(at(-68, T * 0.8))} ${q(pts.bb)} ${q(pts.bb)} C ${q(at(-58, T * 0.42))} ${q(pts.wb)} ${q(pts.wb)} C ${q(at(-60, T * 0.1))} ${q(at(hemB + 4, hemV + 60))} ${q(pts.hb)} C ${q(at(hemB * 0.35, hemV - 8))} ${q(at(hemF * 0.35, hemV - 8))} ${q(pts.hf)} C ${q(at(hemF - 6, hemV + 60))} ${q(at(56, T * 0.1))} ${q(pts.wf)} C ${q(at(56, T * 0.42))} ${q(pts.cf)} ${q(pts.cf)} C ${q(at(66, T * 0.8))} ${q(pts.sf)} ${q(pts.sf)} C ${q(at(38, T))} ${q(pts.nf)} ${q(pts.nf)} Z`;
  })();
  // ---- голова в профиль (смотрит вправо) ----
  const [rx, ry] = S.head;
  const hc = at(10, T + S.neck + ry * 0.92 * headK);
  const tilt = pose.tilt * 0.6 + pose.lean;
  const period = 100 + ((id.length * 37) % 50), blink = (f % period) > period - 5;
  const happy = mood === 'happy';
  const hood = look.hairStyle === 'hood';
  const faceD = `M ${-rx * 0.95} ${ry * 0.15} C ${-rx * 1.02} ${-ry * 1.05} ${rx * 0.72} ${-ry * 1.22} ${rx * 0.9} ${-ry * 0.34} L ${rx * 0.92} ${-ry * 0.05} C ${rx * (hepu ? 1.1 : 1.02)} ${ry * 0.06} ${rx * (hepu ? 1.42 : 1.14)} ${ry * (hepu ? 0.36 : 0.18)} ${rx * (hepu ? 1.32 : 1.1)} ${ry * (hepu ? 0.46 : 0.24)} C ${rx * (hepu ? 1.18 : 1.04)} ${ry * (hepu ? 0.52 : 0.3)} ${rx * 0.96} ${ry * (hepu ? 0.46 : 0.3)} ${rx * 0.92} ${ry * (hepu ? 0.5 : 0.33)} C ${rx * 0.98} ${ry * 0.46} ${rx * 0.94} ${ry * 0.56} ${rx * 0.86} ${ry * 0.64} C ${rx * 0.84} ${ry * 0.86} ${rx * 0.62} ${ry * 1.0} ${rx * 0.32} ${ry * 0.98} C ${-rx * 0.2} ${ry * 0.98} ${-rx * 0.82} ${ry * 0.78} ${-rx * 0.95} ${ry * 0.15} Z`;
  const e = S.eye * 1.1, ex = rx * 0.56, ey = -ry * 0.12;
  const hairTop = (() => {
    switch (look.hairStyle) {
      case 'hood': return '';
      case 'spiky': return `M ${rx * 0.75} ${-ry * 0.62} C ${rx * 0.4} ${-ry * 1.3} ${-rx * 0.4} ${-ry * 1.35} ${-rx * 0.8} ${-ry * 0.95} L ${-rx * 1.05} ${-ry * 1.2} L ${-rx * 0.98} ${-ry * 0.7} L ${-rx * 1.2} ${-ry * 0.5} L ${-rx * 1.0} ${ry * 0.2} C ${-rx * 0.6} ${-ry * 0.1} ${-rx * 0.1} ${-ry * 0.5} ${rx * 0.75} ${-ry * 0.62} Z`;
      case 'shaggy': return `M ${rx * 0.78} ${-ry * 0.6} C ${rx * 0.4} ${-ry * 1.3} ${-rx * 0.6} ${-ry * 1.3} ${-rx * 1.08} ${-ry * 0.6} C ${-rx * 1.25} ${ry * 0.1} ${-rx * 1.1} ${ry * 0.6} ${-rx * 0.9} ${ry * 0.8} L ${-rx * 0.7} ${ry * 0.3} L ${-rx * 0.5} ${ry * 0.55} C ${-rx * 0.4} ${-ry * 0.2} ${0} ${-ry * 0.5} ${rx * 0.78} ${-ry * 0.6} Z`;
      default: return `M ${rx * 0.8} ${-ry * 0.58} C ${rx * 0.4} ${-ry * 1.3} ${-rx * 0.55} ${-ry * 1.32} ${-rx * 1.02} ${-ry * 0.62} C ${-rx * 1.12} ${-ry * 0.1} ${-rx * 1.05} ${ry * 0.3} ${-rx * 0.92} ${ry * 0.5} C ${-rx * 0.7} ${ry * 0.1} ${-rx * 0.3} ${-ry * 0.45} ${rx * 0.8} ${-ry * 0.58} Z`;
    }
  })();
  const nt = at(14, T + S.neck);
  const Head = hepu ? (
    <g transform={`translate(${nt[0]} ${nt[1]}) rotate(${tilt}) scale(0.42) translate(0 520)`}>
      <Hepu f={f} fps={30} headOnly shockAt={shockAt ?? 99999} shockStyle="jaw" outfit={bare ? 'egypt' : 'fur'} act={(hepuAct ?? 'idle') as never} mood={happy ? 'happy' : 'bored'} look={1} seed={id.length * 7 + id.charCodeAt(0)} />
    </g>
  ) : (
    <g transform={`translate(${hc[0]} ${hc[1]}) rotate(${tilt}) scale(${headK})`}>
      {hood && <path d={`M ${-rx * 1.4} ${ry * 0.95} C ${-rx * 1.65} ${-ry * 0.6} ${-rx * 0.6} ${-ry * 1.6} ${rx * 0.5} ${-ry * 1.4} C ${rx * 1.0} ${-ry * 1.1} ${rx * 1.0} ${ry * 0.3} ${rx * 0.7} ${ry * 1.05} C ${rx * 0.2} ${ry * 1.3} ${-rx * 0.9} ${ry * 1.3} ${-rx * 1.4} ${ry * 0.95} Z`} fill={coat} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.hairStyle === 'long' && <path d={`M ${-rx * 0.3} ${-ry * 0.9} C ${-rx * 1.3} ${-ry * 0.6} ${-rx * 1.3} ${ry * 1.2} ${-rx * 1.0} ${ry * 2.0} L ${-rx * 0.2} ${ry * 2.0} C ${-rx * 0.5} ${ry * 1.0} ${-rx * 0.4} ${ry * 0.2} ${-rx * 0.3} ${-ry * 0.9} Z`} fill={look.hair} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.hairStyle === 'braids' && <><path d={`M ${-rx * 0.7} ${ry * 0.2} C ${-rx * 0.9} ${ry * 0.9} ${-rx * 0.7} ${ry * 1.5} ${-rx * 0.8} ${ry * 2.0}`} fill="none" stroke={INK} strokeWidth={rx * 0.42 + lw * 2} strokeLinecap="round" /><path d={`M ${-rx * 0.7} ${ry * 0.2} C ${-rx * 0.9} ${ry * 0.9} ${-rx * 0.7} ${ry * 1.5} ${-rx * 0.8} ${ry * 2.0}`} fill="none" stroke={look.hair} strokeWidth={rx * 0.42} strokeLinecap="round" /></>}
      {look.hairStyle === 'bun' && <circle cx={-rx * 0.75} cy={-ry * 0.85} r={rx * 0.42} fill={look.hair} stroke={INK} strokeWidth={lw} />}
      {look.hairStyle === 'tail' && <path d={`M ${-rx * 0.8} ${-ry * 0.5} C ${-rx * 1.6} ${-ry * 0.3} ${-rx * 1.6} ${ry * 0.6} ${-rx * 1.3} ${ry * 1.0}`} fill="none" stroke={look.hair} strokeWidth={rx * 0.36} strokeLinecap="round" />}
      <path d={faceD} fill={skin} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
      <path d={`M ${-rx * 0.9} ${ry * 0.2} C ${-rx * 0.85} ${ry * 0.7} ${-rx * 0.3} ${ry * 0.95} ${rx * 0.1} ${ry * 0.97} C ${-rx * 0.3} ${ry * 0.7} ${-rx * 0.6} ${ry * 0.3} ${-rx * 0.9} ${ry * 0.2} Z`} fill={skinSh} opacity={0.5} />
      {!hood && <path d={`M ${-rx * 0.02} ${-ry * 0.08} C ${-rx * 0.3} ${-ry * 0.12} ${-rx * 0.32} ${ry * 0.34} ${-rx * 0.02} ${ry * 0.3}`} fill={skinSh} stroke={INK} strokeWidth={lw * 0.9} strokeLinejoin="round" />}
      {/* глаз в профиль: миндаль, радужка у переднего края, верхнее веко, блик */}
      {blink
        ? <path d={`M ${ex - e} ${ey} Q ${ex} ${ey + e * 0.5} ${ex + e * 0.8} ${ey}`} fill="none" stroke={INK} strokeWidth={lw * 1.1} strokeLinecap="round" />
        : <g>
          <path d={`M ${ex - e} ${ey} C ${ex - e * 0.4} ${ey - e} ${ex + e * 0.6} ${ey - e * 0.9} ${ex + e * 0.85} ${ey - e * 0.1} C ${ex + e * 0.5} ${ey + e * 0.8} ${ex - e * 0.4} ${ey + e * 0.8} ${ex - e} ${ey} Z`} fill="#fbf6ec" />
          <circle cx={ex + e * 0.25} cy={ey + e * 0.05} r={e * 0.55} fill="#5a3420" /><circle cx={ex + e * 0.32} cy={ey + e * 0.05} r={e * 0.3} fill={INK} />
          <circle cx={ex + e * 0.1} cy={ey - e * 0.22} r={e * 0.16} fill="#fff" />
          <path d={`M ${ex - e * 1.02} ${ey - e * 0.05} C ${ex - e * 0.4} ${ey - e * 1.05} ${ex + e * 0.6} ${ey - e * 0.95} ${ex + e * 0.9} ${ey - e * 0.15}`} fill="none" stroke={INK} strokeWidth={lw * 1.1} strokeLinecap="round" />
          {fem && !kid && <path d={`M ${ex + e * 0.8} ${ey - e * 0.3} l ${e * 0.35} ${-e * 0.3}`} stroke={INK} strokeWidth={lw * 0.8} strokeLinecap="round" />}
        </g>}
      <path d={hepu ? `M ${ex - e * 1.2} ${ey - e * 1.3} L ${ex + e * 1.0} ${ey - e * 1.15}` : `M ${ex - e * 1.1} ${ey - e * 1.6} Q ${ex} ${ey - e * (happy ? 2.2 : 1.95)} ${ex + e * 0.9} ${ey - e * 1.4}`} fill="none" stroke={hepu ? '#2a1a10' : elder ? '#9a948a' : hood ? '#3a2414' : look.hair} strokeWidth={hepu ? 13 : 7} strokeLinecap="round" />
      {/* рот */}
      {mouthOpen > 0.15
        ? <ellipse cx={rx * 0.84} cy={ry * 0.5} rx={rx * 0.08} ry={ry * (0.04 + mouthOpen * 0.08)} fill="#5a1a14" stroke={INK} strokeWidth={lw * 0.7} />
        : <path d={happy ? `M ${rx * 0.66} ${ry * 0.46} Q ${rx * 0.78} ${ry * 0.58} ${rx * 0.9} ${ry * 0.48}` : `M ${rx * 0.7} ${ry * 0.52} L ${rx * 0.9} ${ry * 0.5}`} fill="none" stroke={INK} strokeWidth={lw * 0.8} strokeLinecap="round" />}
      {(fem || kid) && <ellipse cx={rx * 0.45} cy={ry * 0.3} rx={rx * 0.16} ry={ry * 0.08} fill="#e07a6a" opacity={0.35} />}
      {look.paint && <path d={`M ${rx * 0.25} ${ry * 0.12} l ${rx * 0.3} -4`} stroke={look.paint} strokeWidth={6} strokeLinecap="round" />}
      {look.beard === 'long' && <path d={`M ${-rx * 0.2} ${ry * 0.4} C ${-rx * 0.3} ${ry * 1.2} ${rx * 0.2} ${ry * 1.75} ${rx * 0.6} ${ry * 1.6} C ${rx * 0.95} ${ry * 1.3} ${rx * 0.95} ${ry * 0.85} ${rx * 0.88} ${ry * 0.62} C ${rx * 0.7} ${ry * 0.72} ${rx * 0.3} ${ry * 0.5} ${-rx * 0.2} ${ry * 0.4} Z`} fill={look.hair} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.beard === 'short' && <path d={`M ${-rx * 0.15} ${ry * 0.45} C ${-rx * 0.15} ${ry * 0.95} ${rx * 0.3} ${ry * 1.15} ${rx * 0.65} ${ry * 1.02} C ${rx * 0.9} ${ry * 0.9} ${rx * 0.92} ${ry * 0.75} ${rx * 0.88} ${ry * 0.62} C ${rx * 0.6} ${ry * 0.7} ${rx * 0.3} ${ry * 0.55} ${-rx * 0.15} ${ry * 0.45} Z`} fill={look.hair} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {hairTop && <path d={hairTop} fill={look.hair} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />}
      {look.hairStyle === 'band' && <path d={`M ${rx * 0.82} ${-ry * 0.5} C ${rx * 0.2} ${-ry * 0.7} ${-rx * 0.6} ${-ry * 0.6} ${-rx * 1.02} ${-ry * 0.3}`} fill="none" stroke="#b8452f" strokeWidth={ry * 0.18} strokeLinecap="round" />}
      {hood && <><path d={`M ${rx * 0.62} ${-ry * 1.2} C ${rx * 1.08} ${-ry * 0.8} ${rx * 1.08} ${ry * 0.4} ${rx * 0.55} ${ry * 1.05}`} fill="none" stroke={INK} strokeWidth={ry * 0.3 + lw * 2} strokeLinecap="round" /><path d={`M ${rx * 0.62} ${-ry * 1.2} C ${rx * 1.08} ${-ry * 0.8} ${rx * 1.08} ${ry * 0.4} ${rx * 0.55} ${ry * 1.05}`} fill="none" stroke={trim} strokeWidth={ry * 0.3} strokeLinecap="round" /></>}
      {hood && hepu && Array.from({length: 8}, (_, i) => { const u = i / 7, a = 1 - u; const x = a * a * a * rx * 0.62 + 3 * a * a * u * rx * 1.08 + 3 * a * u * u * rx * 1.08 + u * u * u * rx * 0.55, y = a * a * a * -ry * 1.2 + 3 * a * a * u * -ry * 0.8 + 3 * a * u * u * ry * 0.4 + u * u * u * ry * 1.05; return <circle key={i} cx={x} cy={y} r={ry * 0.15} fill={trim} stroke={INK} strokeWidth={lw * 0.8} />; })}
    </g>
  );
  // рука замаха (кисть выше подбородка и позади лица) уходит ЗА голову
  const nearBehind = arms.near.w[1] < hc[1] + ry * 0.9 && arms.near.w[0] < hc[0] + rx * 0.3;
  return (
    <g data-qa-char={id}>
      <ellipse cx={20} cy={0} rx={120} ry={14} fill="#000" opacity={0.15} />
      {/* дальняя рука и нога — за телом, темнее */}
      <Arm a={arms.far} far />
      <Leg h={legs[0].h} kn={legs[0].kn} a={legs[0].a} rot={legs[0].rot} far />
      <Leg h={legs[1].h} kn={legs[1].kn} a={legs[1].a} rot={legs[1].rot} far={false} />
      {/* шея и парка */}
      <path d={`M ${q(at(-14, T - 6))} L ${q(at(-4, T + S.neck + 16))} L ${q(at(26, T + S.neck + 16))} L ${q(at(24, T - 6))} Z`} fill={skinSh} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
      <defs><mask id={`ssm${id}`} maskUnits="userSpaceOnUse" x={-900} y={-1600} width={1800} height={1800}><rect x={-900} y={-1600} width={1800} height={1800} fill="#fff" /><circle cx={arms.near.s[0]} cy={arms.near.s[1]} r={50} fill="#000" /></mask></defs>
      {(() => { const g = armGeo(arms.near); return <><path d={g.armD} fill={INK} stroke={INK} strokeWidth={lw * 2} strokeLinejoin="round" /><path d={g.cuffD} fill={INK} stroke={INK} strokeWidth={lw * 2} strokeLinejoin="round" /></>; })()}
      <path d={parka} fill={INK} stroke={INK} strokeWidth={lw * 2} strokeLinejoin="round" />
      <path d={parka} fill={coat} />
      <path d={`M ${q(at(-50, T - 20))} C ${q(at(-62, T * 0.6))} ${q(at(-54, T * 0.3))} ${q(at(-80, hemV + 4))} L ${q(at(-40, hemV - 2))} C ${q(at(-30, T * 0.3))} ${q(at(-34, T * 0.6))} ${q(at(-50, T - 20))} Z`} fill={coatSh} opacity={0.7} />
      <path d={`M ${q(at(-58, T * 0.42))} Q ${q(at(0, T * 0.38))} ${q(at(58, T * 0.42))}`} fill="none" stroke={mix(coatSh, '#000000', 0.35)} strokeWidth={14} strokeLinecap="round" />
      {bare && <g>
        <path d={`M ${q(at(-58, T * 0.4))} L ${q(at(56, T * 0.4))} L ${q(at(hemF - 8, hemV + 6))} C ${q(at(hemF * 0.35, hemV - 8))} ${q(at(hemB * 0.35, hemV - 8))} ${q(at(hemB + 8, hemV + 6))} Z`} fill={look.coat} stroke={INK} strokeWidth={lw} strokeLinejoin="round" />
        <path d={`M ${q(at(-58, T * 0.4))} L ${q(at(56, T * 0.4))}`} stroke="#c9a24a" strokeWidth={16} strokeLinecap="round" />
        <path d={`M ${q(at(-30, T - 8))} L ${q(at(44, T * 0.44))}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M ${q(at(-30, T - 8))} L ${q(at(44, T * 0.44))}`} stroke="#c9a24a" strokeWidth={14} strokeLinecap="round" />
      </g>}
      {!bare && <><path d={`M ${q(at(hemB + 2, hemV + 8))} C ${q(at(hemB * 0.35, hemV - 4))} ${q(at(hemF * 0.35, hemV - 4))} ${q(at(hemF - 2, hemV + 8))}`} fill="none" stroke={INK} strokeWidth={22 + lw * 2} strokeLinecap="round" />
      <path d={`M ${q(at(hemB + 2, hemV + 8))} C ${q(at(hemB * 0.35, hemV - 4))} ${q(at(hemF * 0.35, hemV - 4))} ${q(at(hemF - 2, hemV + 8))}`} fill="none" stroke={trim} strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${q(at(-32, T + 6))} C ${q(at(-10, T - 16))} ${q(at(20, T - 16))} ${q(at(30, T + 4))}`} fill="none" stroke={INK} strokeWidth={20 + lw * 2} strokeLinecap="round" />
      <path d={`M ${q(at(-32, T + 6))} C ${q(at(-10, T - 16))} ${q(at(20, T - 16))} ${q(at(30, T + 4))}`} fill="none" stroke={trim} strokeWidth={20} strokeLinecap="round" /></>}
      {look.beads && [0, 1, 2].map((i) => <circle key={i} cx={at(16 + i * 8, T - 30 - i * 6)[0]} cy={at(16 + i * 8, T - 30 - i * 6)[1]} r={6} fill={i % 2 ? look.beads : '#f4ead8'} stroke={INK} strokeWidth={2.5} />)}
      {nearBehind && <Arm a={arms.near} far={false} />}
      {Head}
      {/* ближняя рука поверх */}
      {hold && (() => { const hh = rig.handC(arms.near); return <g transform={`translate(${hh[0]} ${hh[1]}) rotate(${pose.lean})`} data-qa-held={holdName ?? 'item'}>{hold}</g>; })()}
      {!nearBehind && <Arm a={arms.near} far={false} union />}
    </g>
  );
};
