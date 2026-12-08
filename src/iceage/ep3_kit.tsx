// Ice Age Encounters, эпизод 3 (пещерный лев): строительные блоки кадров, 12-06.
// - Plate: кадр Blender (ice_age/blender) + зверь кодом, поставленный камерой этого кадра на землю, + слой ближней травы.
// - FlyShot: пролёт камеры (кадры padfly) со львом.
// - Card: картинка-вставка C* (рисунок тушью и гуашь) на бумаге, лёгкий наезд.
// - EuroMap: карта Италии/Европы (Natural Earth), булавки городов, ареал штриховкой.
// - SizeCompare: сравнение размеров пещерного и африканского льва.
// Все кадры в системе 1920×1080 (viewBox), композиция может быть 720p.
import {FARM} from './farm_flag';
import React from 'react';
import {Easing, Freeze, interpolate, OffthreadVideo, staticFile, useVideoConfig} from 'remotion';
import {Quad, quadGait, quadStand, QuadPose, Species} from './quad';
import {CAVE_LION} from './cavelion';
import {CaveLionFront, CaveLionBack} from './cavelion_views';
import {BearFront, BearBack} from './bear_views';
import {BearRearArt, BearRearPose} from './bear_rear';
import {Smilo, walkGait} from './smilo';
import {LION} from './lion';
import {HAND, FONT, k01, pop, SvgImg} from './scenes';
import europe from './europe.json';
import eurasia from './eurasia.json';
import namerica from './namerica.json';
import americas from './americas.json';
const AMERICAS = {land: (americas as {countries: {d: string}[]}).countries.map((c) => ({d: c.d})), rivers: [] as {d: string}[]};
// SvgImg держит кадр до загрузки картинки только при монтировании: ключ по адресу — новая картинка = новый компонент
const Pic: React.FC<React.ComponentProps<typeof SvgImg>> = (p) => <SvgImg key={p.src} {...p} />;
import padfly from './padfly_cams.json';
import RELIEF from './relief.json';

export type SP = {t: number; f: number; d: number};
// эпизод: от него пути к картинкам (iceage/<ep>/plates|moves|footage|art); Ep2 оборачивает ролик в <EpCtx.Provider value="ep2">
export const EpCtx = React.createContext('ep3');
const INK = '#3d2416';
const PAPER = '#f2eadb';
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/* ---------------- проекция камеры Blender ---------------- */
type Cam = {lens: number; sensor: number; w: number; matrix: number[][]; path?: number[][]};
export const project = (M: number[][], lens: number, sensor: number, W: number, H: number, P: number[]) => {
  const FPX = (lens / sensor) * W;
  const d = [P[0] - M[0][3], P[1] - M[1][3], P[2] - M[2][3]];
  const lx = M[0][0] * d[0] + M[1][0] * d[1] + M[2][0] * d[2];
  const ly = M[0][1] * d[0] + M[1][1] * d[1] + M[2][1] * d[2];
  const z = -(M[0][2] * d[0] + M[1][2] * d[1] + M[2][2] * d[2]);
  return {x: W / 2 + (FPX * lx) / z, y: H / 2 - (FPX * ly) / z, z, FPX};
};

/* поза идущего зверя: шаг установившийся (tau0), голова/хвост от фазы, моргание, один жест */
export type Walk = {sp?: Species; speed?: number; walk?: boolean; u0?: number; head?: (t: number) => number; jaw?: (t: number) => number; ear?: (t: number) => number; blinkAt?: number[]};
const MU = 1.2 / 560;                     // метров на единицу рига (холка 1,2 м)

const animal = (t: number, f: number, w: Walk) => {
  const sp = w.sp ?? CAVE_LION, speed = w.speed ?? 1.4;
  const moving = w.walk !== false;
  const tau = t + 4;
  const g = moving ? quadGait(sp, tau, speed) : {bx: 0, dy: 0, legs: quadStand(sp), T: sp.gait.T};
  const g0 = moving ? quadGait(sp, 4, speed) : g;
  const cyc = (tau / g.T) * Math.PI * 2;
  const p: QuadPose = {
    dy: g.dy, head: (moving ? Math.sin(cyc * 2) * 1.5 : 0) + (w.head ? w.head(t) : 0), jaw: w.jaw ? w.jaw(t) : 0,
    tail: moving ? Math.sin(cyc) * 5 : Math.sin(t * 1.3) * 3, legs: g.legs, ear: w.ear ? w.ear(t) : 0,
    blink: (w.blinkAt ?? []).some((b) => t >= b && t < b + 0.13),
  };
  return {p, dx: (g.bx - g0.bx) * MU, sp};
};

/* ---------------- 1. кадр Blender со зверем ---------------- */
export const Plate: React.FC<SP & {id: string; cam?: Cam; lion?: Walk; dim?: number; grade?: string; push?: number}> = ({t, f, d, id, cam, lion, dim = 0, grade, push = 1.06}) => {
  const ep = React.useContext(EpCtx);
  let L: React.ReactNode = null;
  if (cam && lion && cam.path && cam.path.length) {
    const a = animal(t, f, lion);
    const P0 = cam.path[0], P1 = cam.path[cam.path.length - 1];
    const len = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
    const u = Math.max(0, Math.min(1, (lion.u0 ?? 0) + a.dx / len));
    const i = Math.min(cam.path.length - 2, Math.floor(u * (cam.path.length - 1))), uu = u * (cam.path.length - 1) - i;
    const A = cam.path[i], B = cam.path[i + 1];
    const P = [lerp(A[0], B[0], uu), lerp(A[1], B[1], uu), lerp(A[2], B[2], uu)];
    const s = project(cam.matrix, cam.lens, cam.sensor, 1920, 1080, P);
    const k = (s.FPX / s.z) * MU;
    L = (
      <g transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${k.toFixed(5)})`}>
        <ellipse cx={-170} cy={6} rx={460} ry={30} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />
        <Quad sp={a.sp} p={a.p} id={`pl-${id}`} />
      </g>
    );
  }
  const pz = lerp(1, push, k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin)));
  return (
    <g transform={`translate(960 540) scale(${pz.toFixed(4)}) translate(-960 -540)`}>
      <Pic src={`iceage/${ep}/plates/${id}.png`} />
      {L}
      {cam && lion && <Pic src={`iceage/${ep}/plates/${id}_fg.png`} />}
      {grade === 'dusk' && <rect width={1920} height={1080} fill="#3a2a4a" opacity={0.28} style={{mixBlendMode: 'multiply'}} />}
      {dim > 0 && <rect width={1920} height={1080} fill="#0e0b09" opacity={dim} />}
    </g>
  );
};

/* ---------------- 2. пролёт со львом (кадры padfly 1280×720 → 1920) ---------------- */
export const FlyShot: React.FC<SP & {from?: number}> = ({f, from = 0}) => {
  const fr = Math.min(padfly.cams.length - 1, from + f);
  const pad = String(fr).padStart(4, '0');
  const t = fr / 30;
  const a = animal(t, fr, {blinkAt: [1.73]});
  const X = -64.8 + a.dx;
  const g = padfly.ground as number[][], gi = Math.max(0, Math.min(g.length - 2, Math.floor((X - g[0][0]) / 0.1)));
  const gz = g[gi][1] + (g[gi + 1][1] - g[gi][1]) * ((X - g[gi][0]) / 0.1);
  const s = project(padfly.cams[fr], padfly.lens, padfly.sensor, 1280, 720, [X, padfly.lion_y, gz]);
  const k = (s.FPX / s.z) * MU;
  return (
    <g>
      <Pic src={`iceage/padfly/bg/${pad}.png`} />
      <g transform="scale(1.5)">
        <g transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${k.toFixed(5)})`}>
          <ellipse cx={-170} cy={6} rx={460} ry={30} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />
          <Quad sp={CAVE_LION} p={a.p} id="fly" />
        </g>
      </g>
      <Pic src={`iceage/padfly/fg/${pad}.png`} />
    </g>
  );
};

/* ---------------- 2b. кадр с движением камеры (blender move: кадры 1280×720 → 1920) ---------------- */
// лев в профиле идёт по path; положение — от шага (ноги не скользят), u0 — откуда начинает; flip — идёт влево
export type MoveCams = {lens: number; sensor: number; w: number; h: number; n: number; step: number; cams: number[][][]; path: number[][]; pu?: number[]; paths?: Record<string, number[][]>};
// scale — размер к ригу (Arctodus 1.2, волк 0.85); face — чей рисунок анфас/со спины; kind: smilo — смилодон сбоку, rear — медведь на дыбах;
// path — имя своего пути из cams.paths (несколько зверей в одном пролёте); hold — стоит в точке u0 пути
// kind 'node' (эп.1): любой рисунок в единицах рига (node(t, f)), dx(t) — сколько метров прошёл по пути; sink — на сколько метров увяз (низ обрезан по земле + пятно асфальта)
export type MoveLion = Walk & {flip?: boolean; rev?: boolean; view?: 'side' | 'front' | 'back'; du?: number; scale?: number; face?: 'lion' | 'bear'; kind?: 'quad' | 'smilo' | 'rear' | 'node'; rear?: (t: number) => BearRearPose; path?: string; hold?: boolean; off?: [number, number];
  node?: (t: number, f: number) => React.ReactNode; dx?: (t: number) => number; shadow?: number; sink?: (t: number) => number; pitch?: (t: number) => number};
// ферма GitHub: кадры пролёта лежат одним видео (фон mp4, передний план webm с прозрачностью), показываем кадр fr (30 к/с)
const MoveVid: React.FC<{src: string; fr: number; alpha?: boolean}> = ({src, fr, alpha}) => {
  const {fps} = useVideoConfig();
  return (
    <foreignObject x={0} y={0} width={1920} height={1080}>
      <Freeze frame={Math.round((fr * fps) / 30)}>
        <OffthreadVideo src={staticFile(src)} muted transparent={alpha} style={{width: 1920, height: 1080, display: 'block'}} />
      </Freeze>
    </foreignObject>
  );
};
export const MovePlate: React.FC<SP & {id: string; cams: MoveCams; lion?: MoveLion; lions?: MoveLion[]; from?: number; dim?: number; grade?: string; nofg?: boolean}> = ({t, f, d, id, cams, lion, lions, from = 0, dim = 0, grade, nofg}) => {
  const ep = React.useContext(EpCtx);
  const fi = Math.min(cams.n - 1, from + f);
  const ci = Math.min(cams.cams.length - 1, Math.floor(fi / cams.step)), fr = ci * cams.step;
  const pad = String(fr).padStart(4, '0');
  const M = cams.cams[ci];
  const at = (u: number, pk?: string, off?: [number, number]) => {
    const PT = (pk && cams.paths?.[pk]) || cams.path;
    const uc = Math.max(0, Math.min(1, u));
    const i = Math.min(PT.length - 2, Math.floor(uc * (PT.length - 1))), uu = uc * (PT.length - 1) - i;
    const A = PT[i], B = PT[i + 1];
    const s = project(M, cams.lens, cams.sensor, cams.w, cams.h, [lerp(A[0], B[0], uu) + (off ? off[0] : 0), lerp(A[1], B[1], uu) + (off ? off[1] : 0), lerp(A[2], B[2], uu)]);
    return {s, k: (s.FPX / s.z) * MU};
  };
  // авто-старт: если в середине склейки зверь оказался бы за краем кадра (длинный путь, камера ушла вперёд),
  // сдвигаем его старт так, чтобы к середине склейки он был в центре кадра; иначе кадр оставался пустым
  const tMid = Math.max(0.5, (d ?? 4) * 0.5);
  const fMid = Math.min(cams.n - 1, from + Math.round(tMid * 30));
  const Mm = cams.cams[Math.min(cams.cams.length - 1, Math.floor(fMid / cams.step))];
  const sxm = (u: number, PT: number[][]) => {
    const uc = Math.max(0, Math.min(1, u)), i = Math.min(PT.length - 2, Math.floor(uc * (PT.length - 1))), uu = uc * (PT.length - 1) - i;
    const A = PT[i], B = PT[i + 1];
    return project(Mm, cams.lens, cams.sensor, cams.w, cams.h, [lerp(A[0], B[0], uu), lerp(A[1], B[1], uu), lerp(A[2], B[2], uu)]);
  };
  const autoU = (ln: MoveLion, PT: number[][], plen: number): number => {
    const u0 = ln.u0 ?? 0;
    if (ln.hold || plen < 1 || (ln.view && ln.view !== 'side')) return u0;
    const v = ln.walk === false ? 0 : (ln as {run?: boolean}).run ? 3.2 : (ln.speed ?? 1.2);
    const du = (ln.rev ? -1 : 1) * (v * tMid) / plen;
    const W = cams.w;
    const s = sxm(u0 + du, PT);
    if (s.z > 0 && s.x > 0.12 * W && s.x < 0.88 * W) return u0;
    let best = u0, bd = 1e9;
    for (let u = 0; u <= 1; u += 0.004) {
      const q = sxm(u + du, PT);
      if (q.z <= 2) continue;
      const dd = Math.abs(q.x - 0.5 * W) + Math.abs(u - u0) * 60;
      if (dd < bd) { bd = dd; best = u; }
    }
    return best;
  };  const one = (ln0: MoveLion, j: number): React.ReactNode => {
    const tt = t + j * 0.37;   // у каждого в группе своя фаза шага
    const sc = ln0.scale ?? 1;
    const PT = (ln0.path && cams.paths?.[ln0.path]) || cams.path;
    const plen = Math.hypot(PT[PT.length - 1][0] - PT[0][0], PT[PT.length - 1][1] - PT[0][1]);
    const ln = {...ln0, u0: autoU(ln0, PT, plen)};
    // увязание: рисунок опускается на sink м, всё ниже линии земли обрезается, вокруг ног — чёрное блестящее пятно
    const sunk = (s: {x: number; y: number}, k: number, body: React.ReactNode, sh: number) => {
      const sk = ln.sink ? Math.max(0, ln.sink(t)) : 0;
      if (sk <= 0) return body;
      const cid = `snk-${id}-${j}`;
      return (
        <g>
          <clipPath id={cid}><rect x={-20000} y={-20000} width={40000} height={20000 + s.y + 1} /></clipPath>
          <g clipPath={`url(#${cid})`}><g transform={`translate(0 ${(sk / MU) * k})`}>{body}</g></g>
          <g transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${k.toFixed(5)})`}>
            <ellipse cx={-sh * 0.35} cy={0} rx={sh * 1.25} ry={46} fill="#17120f" />
            <path d={`M${-sh * 1.0} -6 q${sh * 0.4} -14 ${sh * 0.9} -4`} stroke="#8b8794" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
          </g>
        </g>
      );
    };
    if (ln.kind === 'node' && ln.node) {
      const {s, k: k0} = at((ln.u0 ?? 0) + (ln.rev ? -1 : 1) * (ln.dx ? ln.dx(t) : 0) / plen, ln.path, ln.off);
      const k = k0 * sc, sh = ln.shadow ?? 300;
      return (
        <g key={j}>
          {sunk(s, k, (
            <g transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${(ln.flip ? -k : k).toFixed(5)} ${k.toFixed(5)})`}>
              {sh > 0 && <ellipse cx={0} cy={4} rx={sh} ry={sh * 0.09} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />}
              {ln.node(tt, f)}
            </g>
          ), sh)}
        </g>
      );
    }
    if (ln.kind === 'rear') {
      const {s, k} = at(ln.u0 ?? 0, ln.path, ln.off);
      return (
        <g key={j} transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${(ln.flip ? -k * sc : k * sc).toFixed(5)} ${(k * sc).toFixed(5)})`}>
          <ellipse cx={0} cy={6} rx={300} ry={34} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />
          <BearRearArt p={ln.rear ? ln.rear(t) : {}} />
        </g>
      );
    }
    if (ln.kind === 'smilo') {
      const moving = !ln.hold && ln.walk !== false;
      const g = walkGait(moving ? tt + 4 : 0, 1.4, 300), g0 = walkGait(moving ? 4 : 0, 1.4, 300);
      const p = {dy: moving ? g.dy : 0, head: ln.head ? ln.head(t) : 0, jaw: ln.jaw ? ln.jaw(t) : 0, blink: (ln.blinkAt ?? []).some((b) => t >= b && t < b + 0.13),
        tail: Math.sin(t * 1.3) * 3, legs: g.legs};
      const {s, k} = at((ln.u0 ?? 0) + (ln.rev ? -1 : 1) * ((g.bx - g0.bx) * MU) / plen, ln.path, ln.off);
      return (
        <g key={j} transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${(ln.flip ? -k * sc : k * sc).toFixed(5)} ${(k * sc).toFixed(5)})`}>
          <ellipse cx={-180} cy={6} rx={440} ry={30} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />
          <Smilo p={p} id={`sm-${id}${j}`} />
        </g>
      );
    }
    if (ln.view && ln.view !== 'side') {
      // анфас / со спины: идёт по path с прогрессом pu (под него Blender резал ближнюю траву); walk:false — стоит
      const pu = cams.pu ?? [0, 1];
      const {s, k: k0} = ln.hold ? at(ln.u0 ?? 0, ln.path, ln.off) : at(pu[0] + (pu[1] - pu[0]) * Math.min(1, fi / Math.max(1, cams.n - 1)) + (ln.du ?? 0), ln.path, ln.off);
      const k = k0 * sc;
      const g = quadGait(ln.sp ?? CAVE_LION, tt + 4, ln.speed ?? 1.4);
      const vp = {step: ln.walk === false ? undefined : ((tt + 4) / g.T) * Math.PI * 2, blink: (ln.blinkAt ?? []).some((b) => t >= b && t < b + 0.13), head: ln.head ? ln.head(t) : 0};
      return (
        <g key={j} transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${k.toFixed(5)})`}>
          <ellipse cx={0} cy={4} rx={190} ry={30} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />
          {ln.face === 'bear'
            ? (ln.view === 'front' ? <BearFront id={`mbf-${id}${j}`} p={{...vp, jaw: ln.jaw ? ln.jaw(t) : 0}} /> : <BearBack id={`mbb-${id}${j}`} p={vp} />)
            : (ln.view === 'front' ? <CaveLionFront id={`mvf-${id}${j}`} p={vp} /> : <CaveLionBack id={`mvb-${id}${j}`} p={vp} />)}
        </g>
      );
    }
    const a = animal(tt, f, ln.hold ? {...ln, walk: false} : ln);
    if (ln.pitch) a.p.pitch = ln.pitch(t);
    const {s, k: k0} = at((ln.u0 ?? 0) + (ln.rev ? -1 : 1) * a.dx / plen, ln.path, ln.off);
    const k = k0 * sc;
    return (
      <g key={j}>
        {sunk(s, k, (
          <g transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) scale(${(ln.flip ? -k : k).toFixed(5)} ${k.toFixed(5)})`}>
            {!ln.sink && <ellipse cx={-170} cy={6} rx={460} ry={30} fill="#b3b3b3" style={{mixBlendMode: 'multiply'}} />}
            <Quad sp={a.sp} p={a.p} id={`mv-${id}${j}`} />
          </g>
        ), 460)}
      </g>
    );
  };
  // дальние рисуются первыми
  const all = [...(lions ?? []), ...(lion ? [lion] : [])];
  return (
    <g>
      {FARM || ep === 'ep1' ? <MoveVid src={`iceage/${ep}/moves/${id}/bg.mp4`} fr={fr} /> : <Pic src={`iceage/${ep}/moves/${id}/bg/${pad}.png`} x={0} y={0} w={1920} h={1080} />}
      <g transform={`scale(${1920 / cams.w})`}>{all.map(one)}</g>
      {!nofg && all.length > 0 && (FARM || ep === 'ep1' ? <MoveVid src={`iceage/${ep}/moves/${id}/fg.webm`} fr={fr} alpha /> : <Pic src={`iceage/${ep}/moves/${id}/fg/${pad}.png`} x={0} y={0} w={1920} h={1080} />)}
      {grade === 'dusk' && <rect width={1920} height={1080} fill="#3a2a4a" opacity={0.28} style={{mixBlendMode: 'multiply'}} />}
      {grade === 'cold' && <rect width={1920} height={1080} fill="#9fb4c8" opacity={0.22} style={{mixBlendMode: 'multiply'}} />}
      {dim > 0 && <rect width={1920} height={1080} fill="#0e0b09" opacity={dim} />}
    </g>
  );
};
/* ---------------- 2c. настоящая съёмка (Wikimedia Commons, свободные лицензии; авторы в footage/ep3/commons/CREDITS.json) ---------------- */
// at — с какой секунды исходника; cx/cy/s — кадрирование (s > 1 прячет логотипы); push — медленный наезд; grade подгоняет цвет к рисованному миру
export const Footage: React.FC<SP & {src: string; at: number; s?: number; cx?: number; cy?: number; push?: number; grade?: 'warm' | 'cold' | 'night' | 'none'; rate?: number}> =
  ({t, d, src, at, s = 1.06, cx = 960, cy = 540, push = 1.06, grade = 'warm', rate = 1}) => {
  const {fps} = useVideoConfig();
  const ep = React.useContext(EpCtx);
  const z = s * lerp(1, push, k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin)));
  return (
    <g>
      <rect width={1920} height={1080} fill="#1a1612" />
      <foreignObject x={0} y={0} width={1920} height={1080}>
        <div style={{width: 1920, height: 1080, overflow: 'hidden', position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translate(960px, 540px) scale(${z.toFixed(4)}) translate(${-cx}px, ${-cy}px)`, transformOrigin: '0 0'}}>
            <OffthreadVideo src={staticFile(src.startsWith('/') ? src.slice(1) + '.mp4' : `iceage/${ep}/footage/${src}.mp4`)} trimBefore={Math.round(at * fps)} playbackRate={rate} muted style={{width: 1920, height: 1080, objectFit: 'cover'}} />
          </div>
        </div>
      </foreignObject>
      {grade === 'warm' && <rect width={1920} height={1080} fill="#c9a56a" opacity={0.16} style={{mixBlendMode: 'multiply'}} />}
      {grade === 'cold' && <rect width={1920} height={1080} fill="#9fb4c8" opacity={0.2} style={{mixBlendMode: 'multiply'}} />}
      <rect width={1920} height={1080} fill="url(#ft-vig)" />
      <defs>
        <radialGradient id="ft-vig" cx="50%" cy="50%" r="75%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.35} /></radialGradient>
      </defs>
    </g>
  );
};

/* ---------------- 3. картинка-вставка на бумаге ---------------- */
// cx/cy/s — кадрирование (статично), push — лёгкий наезд за время кадра (1 = без наезда)
export const Card: React.FC<SP & {id: string; cx?: number; cy?: number; s?: number; push?: number; pan?: [number, number]}> = ({t, d, id, cx = 960, cy = 540, s = 1, push = 1.09, pan = [-34, -10]}) => {
  const ep = React.useContext(EpCtx);
  const e = k01(t, 0, Math.max(1, d), Easing.inOut(Easing.sin));
  const z = s * 1.03 * lerp(1, push, e);          // 1.03: запас, чтобы панорама не открывала край
  const px = pan[0] * (e - 0.5), py = pan[1] * (e - 0.5);
  return (
    <g>
      <rect width={1920} height={1080} fill={PAPER} />
      <g transform={`translate(${(960 + px).toFixed(2)} ${(540 + py).toFixed(2)}) scale(${z.toFixed(4)}) translate(${-cx} ${-cy})`}>
        <Pic src={id.includes('/') ? `iceage/${id}` : `iceage/${ep}/art/${id}.jpg`} x={0} y={0} w={1920} h={1080} />
      </g>
    </g>
  );
};

/* фото настоящего предмета (портретное) на тёмном фоне + подпись автора */
export const PhotoObj: React.FC<SP & {id: string; credit: string}> = ({t, d, id, credit}) => {
  const ep = React.useContext(EpCtx);
  const z = lerp(1, 1.04, k01(t, 0, Math.max(1, d), Easing.inOut(Easing.quad)));
  return (
    <g>
      <rect width={1920} height={1080} fill="#2b2b2b" />
      <g transform={`translate(960 540) scale(${z.toFixed(4)}) translate(-960 -540)`}>
        <Pic src={id.includes('/') ? `iceage/${id}` : `iceage/${ep}/art/${id}.jpg`} x={660} y={0} w={600} h={1080} />
      </g>
      <text x={1880} y={1050} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#ffffff" opacity={0.55}>{credit}</text>
    </g>
  );
};

/* ---------------- подписи: рукописные, на бумажной плашке ---------------- */
export const Note: React.FC<{x: number; y: number; text: string; t: number; at?: number; size?: number; anchor?: 'start' | 'middle' | 'end'}> = ({x, y, text, t, at = 0.3, size = 58, anchor = 'middle'}) => {
  const s = pop(t, at, 0.4);
  const dark = React.useContext(ThemeCtx) === 'dark';
  if (s <= 0) return null;
  const w = text.length * size * 0.42 + 50, x0 = anchor === 'middle' ? -w / 2 : anchor === 'end' ? -w : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-1.5)`}>
      <rect x={x0} y={-size * 0.95} width={w} height={size * 1.3} rx={6} fill={dark ? '#1c1814' : PAPER} fillOpacity={dark ? 0.92 : 1} stroke={dark ? '#c9a96a' : INK} strokeWidth={dark ? 2.5 : 3} />
      <text x={x0 + w / 2} y={0} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={size} fill={dark ? '#f1e4c6' : INK}>{text}</text>
    </g>
  );
};

/* ---------------- 4. карта Европы ---------------- */
type MapV = {lon: number; lat: number; s: number};
const CITIES: Record<string, [number, number]> = {
  Milano: [9.19, 45.46], Torino: [7.69, 45.07], Verona: [10.99, 45.44], Venezia: [12.33, 45.44], Bologna: [11.34, 44.49],
  Anchorage: [-149.9, 61.22], Denver: [-104.99, 39.74], Chicago: [-87.63, 41.88], 'Los Angeles': [-118.24, 34.05], Dallas: [-96.8, 32.78], 'Città del Messico': [-99.13, 19.43],
  Fairbanks: [-147.7, 64.84], Dawson: [-139.43, 64.06],
  'San Diego': [-117.16, 32.72], Gainesville: [-82.32, 29.65], 'Buenos Aires': [-58.38, -34.6], Montevideo: [-56.16, -34.9], Talara: [-81.27, -4.58], Edmonton: [-113.49, 53.55],
  Roma: [12.5, 41.9], Londra: [-0.13, 51.5], Parigi: [2.35, 48.86], Berlino: [13.4, 52.52], Madrid: [-3.7, 40.42], Varsavia: [21.0, 52.23],
};
// ареал пещерного льва в Европе во время последнего оледенения (упрощённо): к северу от ~55° — ледниковый щит
const RANGE = 'M-10,-36 L-10,-44 L-5,-50 L0,-52.5 L5,-54 L10,-54.5 L20,-54 L30,-56 L48,-58 L70,-60 L70,-40 L30,-40 L20,-39 L12,-37.8 L5,-38.5 L-2,-36 Z';

// ледниковый щит последнего оледенения (упрощённо, координаты lon,-lat): Скандинавия, север Британии, Балтика
const ICE = 'M-11,-56 L-8,-54.6 L-4.5,-53.6 L-2,-54.4 L1,-56.5 L5,-55.6 L9,-54.8 L13,-53.9 L17,-53.2 L21,-53.4 L25,-54.2 L29,-55.4 L33,-57.2 L38,-59.4 L44,-62 L48,-66 L48,-75 L-11,-75 Z';
// Северная Америка 20 000 лет назад: Лаврентийский + Кордильерский щит (Берингия и центр Аляски свободны ото льда)
const ICE_NA = 'M-153,-59.5 L-146,-60.6 L-140,-59.2 L-133,-55.5 L-127,-50.5 L-123,-47.6 L-117,-48.2 L-111,-48.8 L-104,-48.4 L-98,-46.6 L-95,-44.6 L-92,-42.4 L-88.5,-39.6 L-84.5,-39.3 L-81.5,-40.8 L-77,-41.8 L-73,-40.9 L-70,-41.6 L-66,-43.5 L-58,-45.5 L-50,-47 L-50,-84 L-120,-84 L-127,-71 L-134,-69.3 L-139,-67.8 L-141,-64.5 L-143,-62.5 L-148,-62.2 Z';
// ареал Arctodus simus (по находкам: от Аляски до центральной Мексики)
const RANGE_NA = 'M-164,-66 L-145,-68 L-132,-65 L-120,-56 L-108,-49 L-95,-46 L-84,-43 L-78,-36 L-81,-27 L-88,-29.5 L-96,-26 L-99,-19 L-104,-21 L-112,-28 L-119,-34 L-124,-42 L-128,-52 L-148,-60 Z';
// Берингийский мост (уровень моря −120 м): Чукотка (долготы −190…−170) соединена с Аляской
const SHELF_NA_RAW = 'M-191,-64 L-186,-61.5 L-180,-60 L-174,-58 L-168,-57.5 L-163,-59.5 L-162,-63 L-164,-66.5 L-160,-70.5 L-168,-72 L-178,-71.5 L-187,-69.5 Z';
// замкнутый сглаженный контур (Catmull-Rom → кубические Безье) из «M x,y L x,y … Z»
const smoothClosed = (raw: string) => {
  const P = raw.replace(/[MLZ]/g, ' ').trim().split(/\s+/).map((s) => s.split(',').map(Number) as [number, number]);
  const n = P.length; let d = `M${P[0][0]},${P[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(2)},${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(2)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(2)},${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(2)} ${p2[0]},${p2[1]}`;
  }
  return d + ' Z';
};
const SHELF_NA = smoothClosed(SHELF_NA_RAW);
const ICE_NA_S = smoothClosed(ICE_NA);
const RIDGES_NA: [number, number][][] = [
  [[-150, 63.2], [-147, 63.5], [-143, 62.8], [-140, 61.4]],
  [[-136, 59], [-128, 55], [-122, 51], [-117, 47], [-112, 44], [-108, 41], [-106, 38], [-106, 35.5]],
  [[-121, 46], [-121.6, 43], [-121.5, 40.5]],
  [[-84, 35.5], [-81.5, 37.5], [-79, 39.5], [-76, 41.5]],
];
// хребты: значки гор вдоль линий (lon, lat)
const RIDGES: [number, number][][] = [
  [[6.4, 44.1], [6.9, 45.2], [7.2, 45.9], [8.5, 46.35], [10, 46.45], [11.5, 46.7], [13, 46.65], [14.2, 46.5]],
  [[-1.6, 43.0], [0.2, 42.75], [1.6, 42.6], [2.8, 42.45]],
  [[18.2, 49.4], [20.2, 49.3], [22.2, 49.0], [24.2, 48.0], [25.6, 46.8], [25.4, 45.6], [23.2, 45.4]],
  [[8.4, 44.3], [10.2, 44.2], [11.8, 43.6], [13.0, 42.6], [14.3, 41.6], [15.6, 40.5], [16.2, 39.3]],
];
// ареал по всей Евразии до Аляски (долготы Аляски сдвинуты на +360)
export const RANGE_WORLD = 'M-10,-36 L-10,-44 L-6,-51 L0,-54.5 L10,-55.5 L22,-58 L32,-63 L50,-67 L70,-70 L90,-73 L115,-73 L140,-72 L165,-70.5 L185,-69 L205,-70.5 L222,-69.5 L232,-66 L230,-60 L218,-58 L204,-59.5 L190,-62 L176,-59 L160,-55 L142,-50 L128,-46 L112,-44 L95,-44.5 L80,-42 L62,-40 L46,-38.5 L32,-39 L20,-39 L12,-37.8 L5,-38.5 L-2,-36 Z';
// северная Адриатика 20 000 лет назад (уровень моря −120 м): равнина от Венето до Хорватии, По течёт по ней
const SHELF = 'M12.15,-44.45 L12.45,-45.3 L12.9,-45.75 L13.6,-45.85 L13.95,-45.45 L14.45,-45.1 L14.95,-44.45 L15.55,-43.75 L15.45,-43.25 L14.75,-42.75 L14.2,-42.45 L13.75,-43.2 L13.1,-43.8 L12.6,-44.1 Z';
const PO_OLD = 'M12.35,-44.95 C12.9,-44.75 13.4,-44.5 13.8,-44.1 C14.2,-43.7 14.5,-43.3 14.6,-42.95';
type Place = {n: string; lon: number; lat: number; at: number; kind?: 'fossil' | 'city'; dx?: number; dy?: number};
type Label = {text: string; lon: number; lat: number; at: number; size?: number; rot?: number};
const MAP_PAPER = {sea: '#bccbc7', seaLine: '#cfdcd6', seaLine2: '#cfdcd6', land: '#efe4c6', coast: '#5a4330', river: '#93b2b4', mtn: '#ddcda6', mtnShade: '#c6b38a', range: '#c98d58', rangeEdge: '#9a5a32',
  label: '#5a4330', halo: '#efe4c6', paper: '#f2eadb', pin: '#a64a30', frame: '#f2eadb', frameLine: '#5a4330', shelf: '#e7dcb2', snow: '#fbf8f0', mtnLine: '#5a4330',
  ice: '#f7f9f8', iceLine: '#a9bfc9', vig: '#5a4630', vigO: 0.22, grain: '0 0 0 0 0.35  0 0 0 0 0.27  0 0 0 0 0.18  0 0 0 0.09 0', grainBlend: 'multiply', glow: 0, seaIn: '#bccbc7'};
// 12-08: тёмная «ночная» карта для эп.4 — глубокое море, тёплая тёмная суша, золотистый берег со свечением, кремовые подписи
const MAP_DARK = {sea: '#0a171d', seaLine: '#163845', seaLine2: '#1f4c5c', land: '#352e24', coast: '#e0c78e', river: '#4f93a6', mtn: '#8a7856', mtnShade: '#54483a', range: '#e2783a', rangeEdge: '#f2a05a',
  label: '#f4e8cc', halo: '#110e0b', paper: '#1a1612', pin: '#ef6a3c', frame: '#0b0a08', frameLine: '#c9a96a', shelf: '#3d3a2c', snow: '#f1e8d4', mtnLine: '#241e17',
  ice: '#d6e6ee', iceLine: '#8fb3c4', vig: '#000000', vigO: 0.6, grain: '0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 0.05 0', grainBlend: 'screen', glow: 1, seaIn: '#173844'};
type MapPal = typeof MAP_PAPER;
// 12-08: настоящий рельеф суши и дна (ice_age/tools/relief_layers.py): слой проявляется, когда масштаб карты дорастает до его детальности
const RELIEF_FADE: Record<string, [number, number]> = {world: [0, 0], eu: [0, 0], yamal: [16, 26], wrangel: [16, 26], iberia: [55, 80], italy: [60, 90], aegean: [60, 90], germany: [60, 90], roma: [200, 260], sicily: [200, 260]};
// тема вставок (карта, подписи): 'paper' — эп.1–3, 'dark' — эп.4
export const ThemeCtx = React.createContext<'paper' | 'dark'>('paper');

export const EuroMap: React.FC<SP & {from: MapV; to?: MapV; pins?: {n: string; at: number; dx?: number; dy?: number}[]; range?: number; ice?: boolean; note?: {text: string; at: number; x: number; y: number};
  world?: boolean; na?: boolean; am?: boolean; rangePath?: string; shelf?: number; places?: Place[]; labels?: Label[]}> = ({t, d, from, to, pins = [], range = -1, ice = false, note, world = false, na = false, am = false, rangePath, shelf = -1, places = [], labels = []}) => {
  const MAP: MapPal = React.useContext(ThemeCtx) === 'dark' ? MAP_DARK : MAP_PAPER;
  const DATA = (am ? AMERICAS : na ? namerica : world ? eurasia : europe) as {land: {d: string}[]; rivers: {d: string}[]; lakes?: {d: string}[]};
  const RNG = rangePath ?? (na ? RANGE_NA : world ? RANGE_WORLD : RANGE);
  const shk = shelf >= 0 ? k01(t, shelf, shelf + 1.4, Easing.inOut(Easing.quad)) : 0;
  // движение: перелёт from→to, затем медленный дрейф до конца кадра (карта не стоит мёртво)
  const k = to ? k01(t, 0, Math.min(d, 3.2), Easing.inOut(Easing.cubic)) : 0;
  const drift = 1 + 0.035 * k01(t, 0, Math.max(1, d));
  const v0 = to ? {lon: lerp(from.lon, to.lon, k), lat: lerp(from.lat, to.lat, k), s: from.s * Math.pow(to.s / from.s, k)} : from;
  const v = {...v0, s: v0.s * drift};
  const cs = Math.cos((v.lat * Math.PI) / 180);
  const X = (lon: number) => 960 + (lon - v.lon) * v.s * cs, Y = (lat: number) => 540 - (lat - v.lat) * v.s;
  const mat = `matrix(${v.s * cs} 0 0 ${v.s} ${960 - v.lon * v.s * cs} ${540 + v.lat * v.s})`;
  const sw = 1 / v.s;
  const relief = MAP.glow > 0 && !na && !am;
  const vb = {lon0: v.lon - 1000 / (v.s * cs), lon1: v.lon + 1000 / (v.s * cs), lat0: v.lat - 580 / v.s, lat1: v.lat + 580 / v.s};
  const rk = range >= 0 ? k01(t, range, range + 1.8, Easing.inOut(Easing.quad)) : 0;
  const hs = 14 / v.s;
  // значки гор: шаг вдоль хребта ~ 26 px на экране, размер от масштаба
  const gs = Math.max(15, Math.min(30, v.s * 0.16)), stepDeg = (gs * 2.3) / v.s;
  const glyphs: {x: number; y: number; s: number}[] = [];
  (na ? RIDGES_NA : world ? [] : RIDGES).forEach((R) => {
    for (let i = 0; i < R.length - 1; i++) {
      const [a, b] = [R[i], R[i + 1]]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const n = Math.max(1, Math.round(L / stepDeg));
      for (let j = 0; j < n; j++) {
        const u = j / n, x = X(lerp(a[0], b[0], u)), y = Y(lerp(a[1], b[1], u));
        if (x > -60 && x < 1980 && y > -60 && y < 1140) glyphs.push({x, y, s: gs * (0.85 + 0.3 * Math.abs(Math.sin(glyphs.length * 2.3)))});
      }
    }
  });
  return (
    <g>
      <defs>
        <clipPath id="eu-land">{DATA.land.map((c, i) => <path key={i} d={c.d} transform={mat} />)}</clipPath>
        <pattern id="eu-hatch" width={hs} height={hs} patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1={0} y1={0} x2={0} y2={hs} stroke={MAP.rangeEdge} strokeWidth={2.2 / v.s} opacity={0.35} />
        </pattern>
        <pattern id="eu-icehatch" width={hs * 1.3} height={hs * 1.3} patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <line x1={0} y1={0} x2={0} y2={hs * 1.3} stroke="#9fc0cf" strokeWidth={1.6 / v.s} opacity={0.45} />
        </pattern>
        <clipPath id="eu-wipe"><rect x={0} y={0} width={1920 * rk} height={1080} /></clipPath>
        <radialGradient id="eu-vig" cx="50%" cy="50%" r="72%">
          <stop offset="58%" stopColor={MAP.vig} stopOpacity={0} /><stop offset="100%" stopColor={MAP.vig} stopOpacity={MAP.vigO} />
        </radialGradient>
        <filter id="eu-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} />
          <feColorMatrix values={MAP.grain} />
        </filter>
      <radialGradient id="eu-sea" cx="50%" cy="45%" r="75%"><stop offset="0%" stopColor={MAP.seaIn} /><stop offset="100%" stopColor={MAP.sea} /></radialGradient>
        <filter id="eu-glow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation={6} /></filter>
        <radialGradient id="eu-landlit" cx="48%" cy="40%" r="70%"><stop offset="0%" stopColor="#8a7350" stopOpacity={0.55} /><stop offset="60%" stopColor="#5a4a35" stopOpacity={0.18} /><stop offset="100%" stopColor="#000" stopOpacity={0.25} /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#eu-sea)" />
      <g transform={mat}>
        {relief && RELIEF.map((L) => {
          const [f0, f1] = RELIEF_FADE[L.name] ?? [0, 0];
          const o = f1 > f0 ? Math.min(1, Math.max(0, (v.s - f0) / (f1 - f0))) : 1;
          if (o <= 0 || L.lon1 < vb.lon0 || L.lon0 > vb.lon1 || L.lat1 < vb.lat0 || L.lat0 > vb.lat1) return null;
          if (L.name === 'world' && !world && vb.lon0 > -15 && vb.lon1 < 62 && vb.lat0 > 26 && vb.lat1 < 72) return null;
          return <g key={L.name} opacity={o}><SvgImg src={`iceage/relief/${L.name}.webp`} x={L.lon0} y={-L.lat1} w={L.lon1 - L.lon0} h={L.lat1 - L.lat0} fit="none" /></g>;
        })}
        {!relief && <>
        {/* береговой ореол на воде: две мягкие полосы вдоль берега */}
        {DATA.land.map((c, i) => <path key={`h1${i}`} d={c.d} fill="none" stroke={MAP.seaLine} strokeWidth={sw * 34} strokeLinejoin="round" opacity={0.55} />)}
        {DATA.land.map((c, i) => <path key={`h2${i}`} d={c.d} fill="none" stroke={MAP.seaLine2} strokeWidth={sw * 14} strokeLinejoin="round" />)}
        {/* только береговая линия: сначала обводка всех кусков, потом заливка поверх — внутренние границы стран исчезают */}
        {na && shk > 0 && <path d={SHELF_NA} fill={MAP.shelf} opacity={shk} stroke={MAP.coast} strokeWidth={sw * 2.2} strokeDasharray={`${sw * 10} ${sw * 7}`} strokeLinejoin="round" />}
        {MAP.glow > 0 && <g filter="url(#eu-glow)" opacity={0.75}>{DATA.land.map((c, i) => <path key={`g${i}`} d={c.d} fill="none" stroke={MAP.coast} strokeWidth={sw * 10} strokeLinejoin="round" />)}</g>}
        {DATA.land.map((c, i) => <path key={`o${i}`} d={c.d} fill={MAP.coast} stroke={MAP.coast} strokeWidth={sw * 6} strokeLinejoin="round" />)}
        {DATA.land.map((c, i) => <path key={`f${i}`} d={c.d} fill={MAP.land} stroke={MAP.land} strokeWidth={sw * 3.2} strokeLinejoin="round" />)}
        </>}
        {(DATA.lakes ?? []).map((l, i) => <path key={`lk${i}`} d={l.d} fill={MAP.sea} stroke={MAP.coast} strokeWidth={sw * 2} strokeLinejoin="round" />)}
        {DATA.rivers.map((r, i) => <path key={`r${i}`} d={r.d} fill="none" stroke={MAP.river} opacity={relief ? 0.55 : 1} strokeWidth={sw * (relief ? 2 : 2.6)} strokeLinecap="round" strokeLinejoin="round" />)}
      </g>
      {/* горы */}
      <g clipPath="url(#eu-land)">
        {!relief && glyphs.map((g, i) => (
          <g key={i} transform={`translate(${g.x.toFixed(1)} ${g.y.toFixed(1)})`}>
            <path d={`M${-g.s} ${g.s * 0.35} L${-g.s * 0.1} ${-g.s * 0.75} L${g.s * 0.9} ${g.s * 0.35} Z`} fill={MAP.mtn} />
            <path d={`M${-g.s * 0.1} ${-g.s * 0.75} L${g.s * 0.9} ${g.s * 0.35} L${g.s * 0.15} ${g.s * 0.35} Z`} fill={MAP.mtnShade} />
            <path d={`M${-g.s * 0.36} ${-g.s * 0.42} L${-g.s * 0.1} ${-g.s * 0.75} L${g.s * 0.18} ${-g.s * 0.42} L${-g.s * 0.02} ${-g.s * 0.5} Z`} fill={MAP.snow} />
            <path d={`M${-g.s} ${g.s * 0.35} L${-g.s * 0.1} ${-g.s * 0.75} L${g.s * 0.9} ${g.s * 0.35}`} fill="none" stroke={MAP.mtnLine} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        ))}
      </g>
      {/* ареал: мягкая заливка + тонкая штриховка + пунктирный край, проявляется слева направо */}
      {rk > 0 && (
        <g clipPath="url(#eu-land)"><g clipPath="url(#eu-wipe)"><g transform={mat}>
          <path d={RNG} fill={MAP.range} opacity={relief ? 0.13 : 0.22} />
          <path d={RNG} fill="url(#eu-hatch)" />
          <path d={RNG} fill="none" stroke={MAP.rangeEdge} strokeWidth={sw * 3} strokeDasharray={`${sw * 12} ${sw * 9}`} strokeLinecap="round" opacity={0.75} />
        </g></g></g>
      )}
      {shk > 0 && !na && (
        <g opacity={shk}>
          <g transform={mat}>
            <path d={SHELF} fill={MAP.shelf} stroke={MAP.coast} strokeWidth={sw * 2.2} strokeDasharray={`${sw * 10} ${sw * 7}`} strokeLinejoin="round" />
            {!na && <path d={PO_OLD} fill="none" stroke={MAP.river} strokeWidth={sw * 3.2} strokeLinecap="round" />}
          </g>
        </g>
      )}
      {labels.map((l, i) => {
        const o = k01(t, l.at, l.at + 0.6); if (o <= 0) return null;
        return <text key={`lb${i}`} x={X(l.lon)} y={Y(l.lat)} transform={`rotate(${l.rot ?? 0} ${X(l.lon)} ${Y(l.lat)})`} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={l.size ?? 46} fill={MAP.label} opacity={0.85 * o} letterSpacing={3}>{l.text}</text>;
      })}
      {places.map((p) => {
        const s = pop(t, p.at, 0.35); if (s <= 0) return null;
        const x = X(p.lon), y = Y(p.lat);
        return (
          <g key={`pl${p.n}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
            {p.kind === 'fossil'
              ? <g><circle r={17} fill={MAP.paper} stroke={MAP.coast} strokeWidth={2.5} /><path d="M-8 6 L8 -6 M-10 3 a3.5 3.5 0 1 1 3 -5 M10 -3 a3.5 3.5 0 1 1 -3 5" stroke={MAP.coast} strokeWidth={4} fill="none" strokeLinecap="round" /></g>
              : <g><circle r={13} fill={MAP.paper} opacity={0.9} /><circle r={7.5} fill={MAP.pin} stroke={MAP.coast} strokeWidth={2.5} /></g>}
            <text x={p.dx ?? 22} y={p.dy ?? -14} fontFamily={HAND} fontWeight={700} fontSize={42} fill={MAP.label} stroke={MAP.halo} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">{p.n}</text>
          </g>
        );
      })}
      {ice && (
        na ? (
          <g clipPath="url(#eu-land)"><g transform={mat}>
            <path d={ICE_NA_S} fill="#eaf3f6" opacity={0.93} />
            <path d={ICE_NA_S} fill="url(#eu-icehatch)" />
            <path d={ICE_NA_S} fill="none" stroke="#86aabb" strokeWidth={sw * 4} strokeLinejoin="round" />
            <path d={ICE_NA_S} fill="none" stroke="#b9d3de" strokeWidth={sw * 2.5} strokeDasharray={`${sw * 14} ${sw * 10}`} transform="translate(-0.5 -0.5)" />
          </g></g>
        ) : <g transform={mat} opacity={0.88}>
          <path d={ICE} fill={MAP.ice} stroke={MAP.iceLine} strokeWidth={sw * 3} strokeLinejoin="round" />
        </g>
      )}
      {pins.map((p) => {
        const c = CITIES[p.n]; const s = pop(t, p.at, 0.35);
        if (!c || s <= 0) return null;
        const x = X(c[0]), y = Y(c[1]);
        return (
          <g key={p.n} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
            {MAP.glow > 0 && <circle r={22} fill={MAP.pin} opacity={0.35} filter="url(#eu-glow)" />}
            <circle r={13} fill={MAP.paper} opacity={0.9} />
            <circle r={7.5} fill={MAP.pin} stroke={MAP.coast} strokeWidth={2.5} />
            <text x={(p.dx ?? 16)} y={(p.dy ?? -12)} fontFamily={HAND} fontWeight={700} fontSize={44} fill={MAP.label} stroke={MAP.halo} strokeWidth={9} paintOrder="stroke" strokeLinejoin="round">{p.n}</text>
          </g>
        );
      })}
      <rect width={1920} height={1080} filter="url(#eu-grain)" style={{mixBlendMode: MAP.grainBlend as React.CSSProperties['mixBlendMode']}} />
      <rect width={1920} height={1080} fill="url(#eu-vig)" />
      {note && <Note x={note.x} y={note.y} text={note.text} t={t} at={note.at} />}
      {/* рамка: бумажное поле и двойная тонкая линия */}
      <rect width={1920} height={1080} fill="none" stroke={MAP.frame} strokeWidth={56} />
      <rect x={38} y={38} width={1844} height={1004} fill="none" stroke={MAP.frameLine} strokeWidth={2.5} opacity={0.7} />
      <rect x={46} y={46} width={1828} height={988} fill="none" stroke={MAP.frameLine} strokeWidth={1.2} opacity={0.45} />
    </g>
  );
};

/* ---------------- 5. сравнение размеров ---------------- */
export const SizeCompare: React.FC<SP> = ({t}) => {
  const st = (sp: Species): QuadPose => ({dy: 0, head: 0, jaw: 0, tail: Math.sin(t * 1.4) * 3, legs: quadStand(sp), blink: t > 4.1 && t < 4.24});
  const a = k01(t, 0.2, 0.9), b = k01(t, 1.4, 2.1);
  const GY = 860, k1 = 0.52, k2 = k1 * 1.14;     // пещерный лев ~10–15 % крупнее
  return (
    <g>
      <rect width={1920} height={1080} fill={PAPER} />
      <g transform={`translate(960 600) scale(${(1 + 0.06 * k01(t, 0, 7.5, Easing.inOut(Easing.sin))).toFixed(4)}) translate(-960 -600)`}>
      <line x1={120} y1={GY + 4} x2={1800} y2={GY + 4} stroke={INK} strokeWidth={4} opacity={0.6} />
      <g opacity={a} transform={`translate(${640} ${GY}) scale(${k1})`}><Quad sp={LION} p={st(LION)} id="sz-af" /></g>
      <g opacity={b} transform={`translate(${1400} ${GY}) scale(${k2})`}><Quad sp={CAVE_LION} p={st(CAVE_LION)} id="sz-cl" /></g>
      {/* мерка высоты в холке */}
      <g opacity={b}>
        <line x1={1690} y1={GY} x2={1690} y2={GY - 560 * k2} stroke={INK} strokeWidth={4} />
        <line x1={1670} y1={GY - 560 * k2} x2={1710} y2={GY - 560 * k2} stroke={INK} strokeWidth={4} />
      </g>
      <Note x={560} y={980} text="leone africano · 200 kg" t={t} at={0.6} size={50} />
      <Note x={1330} y={980} text="leone delle caverne · fino a 350 kg" t={t} at={1.8} size={50} />
      <Note x={1700} y={GY - 560 * k2 - 40} text="1,2 m" t={t} at={2.4} size={46} />
      </g>
    </g>
  );
};

void interpolate;
