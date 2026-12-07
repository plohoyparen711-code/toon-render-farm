// Мокап CMU → движение человечков (tools/mocap_bake.py). Клипы — только направления костей и ритм,
// длины костей наши; координаты персонажа: подошвы на y = 0, вверх — минус, вперёд — +x.
import walk from './mocap/walk.json';
import walk2 from './mocap/walk2.json';
import walk3 from './mocap/walk3.json';
import carry from './mocap/carry.json';
import thr from './mocap/throw.json';
import pick from './mocap/pick.json';
import work from './mocap/work.json';
import wave from './mocap/wave.json';
import dance from './mocap/dance.json';
import walk2_s from './mocap/walk2_s.json';
import walk3_s from './mocap/walk3_s.json';
import carry_s from './mocap/carry_s.json';
import pick_s from './mocap/pick_s.json';
import work_s from './mocap/work_s.json';

type Clip = {fps: number; view: string; kind: string; T: number; speed?: number; f: Record<string, number[]>};
export const CLIPS: Record<string, Clip> = {walk, walk2, walk3, carry, throw: thr, pick, work, wave, dance, walk2_s, walk3_s, carry_s, pick_s, work_s} as unknown as Record<string, Clip>;

export type MoFrame = {
  hx: number; hy: number; lean: number; tilt: number;
  hL: [number, number]; kL: [number, number]; aL: [number, number]; rotL: number; dL: number;
  hR: [number, number]; kR: [number, number]; aR: [number, number]; rotR: number; dR: number;
  eL: [number, number]; wL: [number, number]; eR: [number, number]; wR: [number, number];
};

const KEYS = ['hx', 'hy', 'lean', 'tilt', 'hLx', 'hLy', 'kLx', 'kLy', 'aLx', 'aLy', 'hRx', 'hRy', 'kRx', 'kRy', 'aRx', 'aRy', 'rotL', 'rotR', 'eLx', 'eLy', 'wLx', 'wLy', 'eRx', 'eRy', 'wRx', 'wRy', 'dL', 'dR'];

// значение поля в дробном кадре i (линейно), для циклов — по кругу
const at = (c: Clip, k: string, i: number, loop: boolean) => {
  const a = c.f[k], n = a.length;
  let x = loop ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i));
  const i0 = Math.floor(x), i1 = loop ? (i0 + 1) % n : Math.min(n - 1, i0 + 1), u = x - i0;
  return a[i0] + (a[i1] - a[i0]) * u;
};

// кадр клипа. Для 'span'-клипов (танец, взмах) — по кругу с мягкой склейкой конца в начало (12 кадров)
export const moFrame = (name: string, i: number): MoFrame => {
  const c = CLIPS[name];
  const loop = c.kind === 'cycle';
  const get = (k: string) => {
    if (c.kind === 'span') {
      const n = c.T, B = Math.min(12, Math.floor(n / 4));
      const x = ((i % (n - B)) + (n - B)) % (n - B);
      const v = at(c, k, x, false);
      if (x < B) { const u = x / B; return at(c, k, n - B + x, false) * (1 - u) + v * u; }
      return v;
    }
    return at(c, k, i, loop);
  };
  const v: Record<string, number> = {};
  for (const k of KEYS) v[k] = get(k);
  return {
    hx: v.hx, hy: v.hy, lean: v.lean, tilt: v.tilt,
    hL: [v.hLx, v.hLy], kL: [v.kLx, v.kLy], aL: [v.aLx, v.aLy], rotL: v.rotL, dL: v.dL,
    hR: [v.hRx, v.hRy], kR: [v.kRx, v.kRy], aR: [v.aRx, v.aRy], rotR: v.rotR, dR: v.dR,
    eL: [v.eLx, v.eLy], wL: [v.wLx, v.wLy], eR: [v.eRx, v.eRy], wR: [v.wRx, v.wRy],
  };
};

// моменты касания земли (индексы кадров цикла, дробные): подошва опускается на землю — для звука шагов
const CONTACTS: Record<string, number[]> = {};
export const contacts = (name: string): number[] => {
  if (CONTACTS[name]) return CONTACTS[name];
  const c = CLIPS[name], out: number[] = [];
  if (c.kind === 'cycle') {
    for (const k of ['aLy', 'aRy']) {
      const a = c.f[k], n = a.length;
      for (let i = 0; i < n; i++) {
        const h0 = -(a[(i - 1 + n) % n] + 26), h1 = -(a[i] + 26); // высота подошвы над землёй
        if (h0 > 5 && h1 <= 5) out.push(i);
      }
    }
  }
  CONTACTS[name] = out.sort((x, y) => x - y);
  return CONTACTS[name];
};

// смешивание двух кадров (переход между действиями)
export const moMix = (A: MoFrame, B: MoFrame, k: number): MoFrame => {
  const n = (a: number, b: number) => a + (b - a) * k;
  const p = (a: [number, number], b: [number, number]): [number, number] => [n(a[0], b[0]), n(a[1], b[1])];
  return {hx: n(A.hx, B.hx), hy: n(A.hy, B.hy), lean: n(A.lean, B.lean), tilt: n(A.tilt, B.tilt), hL: p(A.hL, B.hL), kL: p(A.kL, B.kL), aL: p(A.aL, B.aL), rotL: n(A.rotL, B.rotL), dL: n(A.dL, B.dL),
    hR: p(A.hR, B.hR), kR: p(A.kR, B.kR), aR: p(A.aR, B.aR), rotR: n(A.rotR, B.rotR), dR: n(A.dR, B.dR), eL: p(A.eL, B.eL), wL: p(A.wL, B.wL), eR: p(A.eR, B.eR), wR: p(A.wR, B.wR)};
};
