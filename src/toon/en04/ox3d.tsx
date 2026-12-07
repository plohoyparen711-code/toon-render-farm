// 27.11 — Оксфорд в мини-3D: улица строится один раз, кадры = разные неподвижные камеры (как в референсе).
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {mix} from '../en01/shots1';
import {Roundie, RLook, RAct, FaceCtx} from '../en03/round';
import {Grade, Bloom} from '../fx';
import {LK} from './FxTest';
import {Cam, Cam3, Item, V3, makeCam, plane, wall, billboard, poly, Scene3, norm, rightOf} from '../cam3d';
import {DHouse, DLamp, DTower, DWin, Masonry, Tiles, HouseKind, WinKind, shade, tint, LINE} from './detail4';

const R = (s: string) => random(s);
const vary = (c: string, s: string, k = 0.14) => { const v = R(s); return v < 0.5 ? shade(c, (0.5 - v) * k * 2) : tint(c, (v - 0.5) * k * 2); };

type HouseSpec = {w: number; h: number; floors: number; wall: string; roof: string; kind: HouseKind; win?: WinKind; door?: number; sign?: 'book' | 'key' | 'mug' | 'quill'; shutters?: string; litK?: number; jetty?: boolean; slate?: boolean; gap?: number};

/* ---------- дом-коробка: фасад (детальный рисунок), боковые стены, скаты крыши ---------- */
export const house3 = (C: Cam, id: string, n: V3, origin: V3, D: number, s: HouseSpec, night: boolean, f: number): (Item | null)[] => {
  const U = rightOf(n);
  const rh = Math.min(s.w * 0.55, s.h * 0.6), ov = 22;
  const facade = <DHouse id={id} x={0} y={0} w={s.w} h={s.h} floors={s.floors} wall={s.wall} roof={s.roof} kind={s.kind} roofType="gable" win={s.win} door={s.door} sign={s.sign} shutters={s.shutters} litK={s.litK ?? 0.5} jetty={s.jetty} slate={s.slate} night={night} f={f} pipe={false} />;
  const out: (Item | null)[] = [wall(C, `${id}F`, origin, n, [-150, -(s.h + rh + 120), s.w + 150, 40], facade, {zBias: -4})];
  // боковые стены: от фасада вглубь
  const back = norm([-n[0], -n[1], -n[2]]);
  const pL = origin, pR = [origin[0] + U[0] * s.w, origin[1], origin[2] + U[2] * s.w] as V3;
  const sideDraw = (sid: string) => {
    const fh = s.h / s.floors;
    const plaster = s.kind === 'timber' || s.kind === 'plaster';
    return <g>
      <rect x={0} y={-s.h} width={D} height={s.h} fill={s.wall} />
      <Masonry id={`${sid}m`} x={0} y={-s.h} w={D} h={s.h} c={s.wall} kind={plaster ? 'plaster' : s.kind === 'brick' ? 'brick' : 'stone'} />
      {s.kind === 'timber' && Array.from({length: s.floors + 1}, (_, k) => <rect key={k} x={0} y={-k * fh - 12} width={D} height={14} fill="#4a3022" />)}
      {Array.from({length: s.floors}, (_, k) => [0.3, 0.7].map((u) => <DWin key={`${k}${u}`} id={`${sid}w${k}${u}`} x={D * u} y={-k * fh - fh * 0.52} w={44} h={Math.min(fh * 0.5, 80)} wall={s.wall} kind={s.win ?? 'pane'} night={night} lit={night && R(`${sid}${k}${u}`) < (s.litK ?? 0.5) * 0.6} stone={!plaster} />))}
      <rect x={0} y={-s.h} width={D} height={s.h} fill="#120a18" opacity={0.28} />
      <rect x={0} y={-s.h} width={D} height={s.h} fill="none" stroke={LINE} strokeWidth={4} />
      <rect x={0} y={-26} width={D} height={26} fill={mix(s.wall, '#6a6058', 0.55)} stroke={LINE} strokeWidth={3} />
    </g>;
  };
  // ближняя к началу U сторона: нормаль -U, правая рука = back; дальняя: нормаль +U
  const nA: V3 = [-U[0], -U[1], -U[2]], nB: V3 = U;
  out.push(wall(C, `${id}SA`, [pL[0] + back[0] * D, 0, pL[2] + back[2] * D], nA, [0, -s.h, D, 0], sideDraw(`${id}sa`)));
  out.push(wall(C, `${id}SB`, pR, nB, [0, -s.h, D, 0], sideDraw(`${id}sb`)));
  // скаты: конёк идёт от фасада вглубь, над серединой фасада
  const mid: V3 = [origin[0] + U[0] * s.w / 2, s.h + rh, origin[2] + U[2] * s.w / 2];
  const L = Math.hypot(rh, s.w / 2 + ov);
  const roofDraw = (rid: string) => <g><rect x={0} y={0} width={D + 30} height={L} fill={shade(s.roof, 0.2)} /><Tiles id={rid} x0={0} x1={D + 30} yTop={0} yBot={L} c={s.roof} slate={s.slate} /><rect x={0} y={0} width={D + 30} height={L} fill="none" stroke={LINE} strokeWidth={4} /><rect x={0} y={L - 10} width={D + 30} height={10} fill="#3e2a22" /></g>;
  // скат к стороне A (вниз и к -U), рисуем вдоль «back»
  const vdA = norm([-U[0] * (s.w / 2 + ov), -rh, -U[2] * (s.w / 2 + ov)]);
  const vdB = norm([U[0] * (s.w / 2 + ov), -rh, U[2] * (s.w / 2 + ov)]);
  const fr: V3 = [mid[0] - back[0] * 6, mid[1], mid[2] - back[2] * 6];
  // для ската A правая рука зрителя = back (если смотреть со стороны A) → U' = back; для B — U' = -back, начало в глубине
  out.push(plane(C, `${id}RA`, [fr[0] + back[0] * (D + 30), fr[1], fr[2] + back[2] * (D + 30)], [-back[0], 0, -back[2]], vdA, [0, 0, D + 30, L], roofDraw(`${id}ra`)));
  out.push(plane(C, `${id}RB`, fr, back, vdB, [0, 0, D + 30, L], roofDraw(`${id}rb`)));
  return out;
};

/* ---------- мостовая, тротуары, бордюры ---------- */
const STREET = 350, FRONT = 430, SIDE_H = 12;
const ground = (C: Cam, id: string, night: boolean, z0: number, z1: number): Item => {
  const c = night ? '#5a5664' : '#a69a8a', sw = night ? '#6a6470' : '#b8ae9e';
  const out: React.ReactNode[] = [];
  const zCam = C.c.pos[2];
  for (let z = Math.max(z0, zCam - 400), r = 0; z < z1; z += 34, r++) {
    for (let x = -STREET - (r % 2) * 23, k = 0; x < STREET; x += 46, k++) {
      const xa = Math.max(-STREET, x + 3), xb = Math.min(STREET, x + 43);
      const d = poly(C, [[xa, 0, z + 3], [xb, 0, z + 3], [xb, 0, z + 31], [xa, 0, z + 31]]);
      if (d) out.push(<path key={`c${r}_${k}`} d={d} fill={vary(c, `${id}${r}_${k}`, 0.24)} />);
    }
  }
  // тротуары: плиты + бордюр
  [-1, 1].forEach((sd) => {
    const xi = sd * STREET, xo = sd * FRONT;
    const curb = poly(C, [[xi, 0, z0], [xi, 0, z1], [xi, SIDE_H, z1], [xi, SIDE_H, z0]]);
    if (curb) out.push(<path key={`cb${sd}`} d={curb} fill={shade(sw, 0.25)} />);
    for (let z = Math.max(z0, zCam - 400), k = 0; z < z1; z += 90, k++) {
      const d = poly(C, [[xi, SIDE_H, z + 2], [xo, SIDE_H, z + 2], [xo, SIDE_H, z + 88], [xi, SIDE_H, z + 88]]);
      if (d) out.push(<path key={`sw${sd}${k}`} d={d} fill={vary(sw, `${id}s${sd}${k}`, 0.14)} stroke={shade(sw, 0.4)} strokeWidth={1.5} />);
    }
    const lip = poly(C, [[xi, SIDE_H, z0], [xi, SIDE_H, z1], [xi + sd * 14, SIDE_H, z1], [xi + sd * 14, SIDE_H, z0]]);
    if (lip) out.push(<path key={`lp${sd}`} d={lip} fill={tint(sw, 0.15)} />);
  });
  return {z: 5e8, el: <g key={`${id}gr`}>{out}</g>};
};

/* ---------- небо, луна, дымка у горизонта ---------- */
const sky = (C: Cam, id: string, night: boolean, f: number): Item[] => {
  const hz = C.horizon;
  const [a, b, c] = night ? ['#070a1c', '#141a36', '#2e2c4c'] : ['#4e7592', '#d8b98a', '#efdcb8'];
  const moonDir: V3 = norm([0.35, 0.42, 1]);
  const m = C.proj([C.c.pos[0] + moonDir[0] * 1e5, C.c.pos[1] + moonDir[1] * 1e5, C.c.pos[2] + moonDir[2] * 1e5]);
  return [
    {z: 1e9, el: <g key="sky">
      <defs><linearGradient id={`${id}sk`} gradientUnits="userSpaceOnUse" x1={0} y1={hz - 1100} x2={0} y2={hz}><stop offset="0" stopColor={a} /><stop offset="0.7" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <rect x={-50} y={-50} width={2020} height={Math.max(0, hz + 300)} fill={`url(#${id}sk)`} />
      {night && Array.from({length: 80}, (_, i) => <circle key={i} cx={R(`${id}x${i}`) * 1920} cy={R(`${id}y${i}`) * (hz - 60)} r={1 + R(`${id}r${i}`) * 1.8} fill="#fff6d6" opacity={0.3 + 0.3 * Math.sin(f / 9 + i)} />)}
      {m[2] > 0 && <><circle cx={m[0]} cy={m[1]} r={46} fill={night ? '#f2ecd8' : '#fff4d0'} /><Bloom id={`${id}mn`} x={m[0]} y={m[1]} r={300} c={night ? '#c8ccf0' : '#ffe0a0'} k={0.45} /></>}
    </g>},
    {z: 9e8, el: <rect key="gb" x={-50} y={hz} width={2020} height={Math.max(0, 1130 - hz)} fill={night ? '#3a3644' : '#8a7e70'} />},
    ...[2600, 4200].map((z, i) => ({z, el: <g key={`hz${i}`}>
      <defs><linearGradient id={`${id}hz${i}`} gradientUnits="userSpaceOnUse" x1={0} y1={hz - 500} x2={0} y2={hz + 200}><stop offset="0" stopColor={night ? '#2a2c50' : '#f0e2c6'} stopOpacity={0} /><stop offset="0.72" stopColor={night ? '#2a2c50' : '#f0e2c6'} stopOpacity={0.45} /><stop offset="1" stopColor={night ? '#2a2c50' : '#f0e2c6'} stopOpacity={0} /></linearGradient></defs>
      <rect x={-50} y={hz - 500} width={2020} height={700} fill={`url(#${id}hz${i})`} />
    </g>})),
  ];
};

/* ---------- весь набор улицы ---------- */
const LEFT: HouseSpec[] = [
  {w: 340, h: 500, floors: 3, wall: '#d8c8a6', roof: '#5a4844', kind: 'timber', win: 'lattice', jetty: true, sign: 'book', litK: 0.6},
  {w: 260, h: 420, floors: 3, wall: '#b8a890', roof: '#7a3e32', kind: 'stone', door: 0.5, shutters: '#3e5a4a', gap: 50},
  {w: 300, h: 460, floors: 3, wall: '#a8644a', roof: '#3e4250', kind: 'brick', door: 0.3, slate: true},
  {w: 320, h: 380, floors: 2, wall: '#d4c09c', roof: '#6a3a34', kind: 'plaster', shutters: '#6a2e2a', door: 0.6, gap: 40},
  {w: 300, h: 480, floors: 3, wall: '#c9b892', roof: '#4a3e3e', kind: 'timber', win: 'lattice', jetty: true},
  {w: 280, h: 440, floors: 3, wall: '#b4a48c', roof: '#5a4848', kind: 'stone', door: 0.5},
  {w: 320, h: 420, floors: 3, wall: '#9a5a44', roof: '#3e4250', kind: 'brick', slate: true, sign: 'mug'},
];
const RIGHT: HouseSpec[] = [
  {w: 300, h: 450, floors: 3, wall: '#a8644a', roof: '#3e4250', kind: 'brick', door: 0.3, slate: true, sign: 'key'},
  {w: 320, h: 400, floors: 3, wall: '#d8c6a2', roof: '#6a3a34', kind: 'plaster', shutters: '#6a2e2a', gap: 60},
  {w: 340, h: 520, floors: 3, wall: '#d0bc98', roof: '#4e4040', kind: 'timber', win: 'lattice', jetty: true, sign: 'quill'},
  {w: 260, h: 400, floors: 3, wall: '#bcae94', roof: '#7a3e32', kind: 'stone', door: 0.5, shutters: '#4a4a6a'},
  {w: 300, h: 460, floors: 3, wall: '#c8b490', roof: '#5a4844', kind: 'timber', win: 'lattice', jetty: true, gap: 40},
  {w: 300, h: 420, floors: 3, wall: '#a86a50', roof: '#3e4250', kind: 'brick', slate: true, door: 0.5},
  {w: 280, h: 380, floors: 2, wall: '#d8c8a8', roof: '#6a4038', kind: 'plaster', shutters: '#3e5a4a'},
];
const Z_END = 2500;

export const oxStreet3 = (C: Cam, night: boolean, f: number): (Item | null)[] => {
  const id = night ? 'o3n' : 'o3d';
  const out: (Item | null)[] = [...sky(C, id, night, f), ground(C, id, night, -800, Z_END)];
  const D = 420;
  let z = -300;
  LEFT.forEach((s, i) => { out.push(...house3(C, `${id}L${i}`, [1, 0, 0], [-FRONT, 0, z], D, s, night, f)); z += s.w + (s.gap ?? 0); });
  z = -260;
  RIGHT.forEach((s, i) => { out.push(...house3(C, `${id}R${i}`, [-1, 0, 0], [FRONT, 0, z + s.w], D, s, night, f)); z += s.w + (s.gap ?? 0); });
  // торец улицы: поперечный ряд и колокольня
  [[-640, 330, 'timber'], [-310, 300, 'stone'], [0, 340, 'plaster'], [340, 320, 'brick']].forEach(([x, w, k], i) => out.push(...house3(C, `${id}E${i}`, [0, 0, -1], [x as number, 0, Z_END], D, {w: w as number, h: 430 + (i % 2) * 50, floors: 3, wall: ['#ccb894', '#b8a88e', '#d2c2a0', '#a6624a'][i], roof: ['#5a4844', '#6a3a34', '#4e4040', '#3e4250'][i], kind: k as HouseKind, win: k === 'timber' ? 'lattice' : 'pane', door: i === 2 ? 0.5 : undefined}, night, f)));
  out.push(billboard(C, `${id}tw`, [120, 0, Z_END + 700], 1.9, <DTower id={`${id}tower`} x={0} y={0} s={1} c={night ? '#8a8278' : '#c4b294'} night={night} f={f} />, 0));
  // фонари на тротуарах
  [[-390, 250], [390, 620], [-390, 1150], [390, 1550], [-390, 2050]].forEach(([x, zz], i) => out.push(billboard(C, `${id}lp${i}`, [x, SIDE_H, zz], 0.85, <DLamp id={`${id}lamp${i}`} x={0} y={0} h={320} night={night} f={f} />)));
  return out;
};

/* ---------- пилотные ракурсы ---------- */
type P3 = {look: RLook; act: RAct; at: V3; facing?: 1 | -1; back?: boolean};
const ST = {...LK.student, hat: 'mortar' as const, build: 'tall' as const};
const MS: RLook = {skin: '#f0d0b0', hair: '#e8e4dc', cloth: '#4a3a5a', trim: '#d8a030', hairStyle: 'short', dress: 'robe', beard: 'full', build: 'stout', nose: 'big'};
const S2 = {...LK.student2, build: 'stout' as const};
export const SHOTS3: {name: string; cam: Cam3; people: P3[]; night: boolean}[] = [
  {name: 'общий сверху', night: true, cam: {pos: [-180, 820, -700], yaw: 10, pitch: -24, F: 1000}, people: [{look: ST, act: 'walk', at: [-60, 0, 700]}, {look: S2, act: 'walk', at: [40, 0, 760]}, {look: MS, act: 'idle', at: [250, SIDE_H, 1100], facing: -1}]},
  {name: 'вдоль улицы', night: true, cam: {pos: [30, 130, -250], yaw: 0, pitch: 3, F: 1050}, people: [{look: ST, act: 'talk', at: [-90, 0, 420]}, {look: MS, act: 'think', at: [60, 0, 470], facing: -1}, {look: S2, act: 'walk', at: [200, 0, 1100]}]},
  {name: 'снизу', night: true, cam: {pos: [140, 28, 150], yaw: -14, pitch: 16, F: 1000}, people: [{look: ST, act: 'point', at: [-40, 0, 420]}, {look: S2, act: 'wow', at: [80, 0, 470], facing: -1}]},
  {name: 'через плечо', night: true, cam: {pos: [-120, 150, 240], yaw: 14, pitch: -3, F: 1050}, people: [{look: ST, act: 'idle', at: [-70, 0, 330], back: true}, {look: MS, act: 'talk', at: [80, 0, 620], facing: -1}]},
  {name: 'угол, две точки', night: true, cam: {pos: [300, 170, 120], yaw: -52, pitch: 2, F: 1000}, people: [{look: S2, act: 'walk', at: [-150, 0, 620], facing: -1}, {look: ST, act: 'idle', at: [-260, SIDE_H, 800]}]},
  {name: 'днём сверху из окна', night: false, cam: {pos: [-320, 560, 200], yaw: 38, pitch: -30, F: 1000}, people: [{look: ST, act: 'walk', at: [-20, 0, 640]}, {look: S2, act: 'walk', at: [80, 0, 700]}, {look: MS, act: 'wave', at: [300, SIDE_H, 760], facing: -1}]},
];

export const Ox3Pilot: React.FC<{shot: number}> = ({shot}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const S = SHOTS3[shot];
  const C = makeCam(S.cam);
  const items = oxStreet3(C, S.night, f);
  S.people.forEach((p, i) => items.push(billboard(C, `pp${i}`, p.at, 0.2, <g><ellipse cx={0} cy={4} rx={130} ry={26} fill="#000" opacity={0.3} /><Roundie f={f + i * 13} id={`o3p${shot}${i}`} act={p.act} soft look={p.look} facing={p.facing ?? 1} back={p.back} /></g>)));
  return (
    <AbsoluteFill style={{background: '#101018'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" strokeLinejoin="round" strokeLinecap="round">
        <FaceCtx.Provider value="stern"><Scene3 items={items} /></FaceCtx.Provider>
        <Grade id="o3g" g={S.night ? 'night' : 'golden'} f={f} vig={0.45} grain={false} />
      </svg>
    </AbsoluteFill>
  );
};
