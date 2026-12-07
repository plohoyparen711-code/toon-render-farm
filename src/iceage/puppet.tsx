// «Марионетка» для рисованных персонажей (12-04): картинка PNG с прозрачностью натягивается на сетку
// треугольников, сетка гнётся «костями» (поворот вокруг сустава с мягкой зоной влияния) — как Puppet Warp.
// Рисуем в <canvas> аффинным наложением текстуры на каждый треугольник. Всё детерминировано по кадру.
import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

export type Bone = {
  name: string;
  pivot: [number, number];             // сустав в пикселях картинки
  rect: [number, number, number, number]; // зона влияния x0,y0,x1,y1 (пиксели картинки)
  feather?: number;                    // мягкость края зоны, px
};
export type Pose = Record<string, {rot?: number; dx?: number; dy?: number; sx?: number; sy?: number}>;
export type Tint = {c: string; k: number; dir: 'left' | 'right' | 'top'};

const cache = new Map<string, {img: HTMLImageElement; alpha: Uint8ClampedArray; w: number; h: number}>();

const smooth = (e0: number, e1: number, x: number) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
const rectW = (b: Bone, x: number, y: number) => {
  const f = b.feather ?? 40, [x0, y0, x1, y1] = b.rect;
  return smooth(x0 - f, x0 + f, x) * (1 - smooth(x1 - f, x1 + f, x)) * smooth(y0 - f, y0 + f, y) * (1 - smooth(y1 - f, y1 + f, y));
};

export const Puppet: React.FC<{src: string; bones: Bone[]; pose: Pose; width: number; grid?: number; tint?: Tint[]; shadow?: number; flip?: boolean}> = ({src, bones, pose, width, grid = 34, tint = [], shadow = 0, flip = false}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(cache.has(src));
  const [handle] = useState(() => (cache.has(src) ? null : delayRender(`puppet ${src}`)));
  useEffect(() => {
    if (cache.has(src)) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const g = c.getContext('2d')!; g.drawImage(img, 0, 0);
      cache.set(src, {img, alpha: g.getImageData(0, 0, img.width, img.height).data, w: img.width, h: img.height});
      setReady(true);
      if (handle !== null) continueRender(handle);
    };
    img.src = staticFile(src);
  }, [src, handle]);

  const entry = cache.get(src);
  const W = entry?.w ?? 100, H = entry?.h ?? 100;
  const s = width / W, PAD = 160;

  useLayoutEffect(() => {
    if (!ready || !entry || !ref.current) return;
    const ctx = ref.current.getContext('2d')!;
    const cw = ref.current.width, ch = ref.current.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    // деформация вершины: сумма влияний костей (поворот вокруг сустава + сдвиг + масштаб)
    const deform = (x: number, y: number): [number, number] => {
      let ox = x, oy = y;
      for (const b of bones) {
        const p = pose[b.name]; if (!p) continue;
        const w = rectW(b, x, y); if (w <= 0) continue;
        const a = ((p.rot ?? 0) * Math.PI) / 180, [px, py] = b.pivot;
        const lx = (x - px) * (p.sx ?? 1), ly = (y - py) * (p.sy ?? 1);
        const nx = px + lx * Math.cos(a) - ly * Math.sin(a) + (p.dx ?? 0);
        const ny = py + lx * Math.sin(a) + ly * Math.cos(a) + (p.dy ?? 0);
        ox += (nx - x) * w; oy += (ny - y) * w;
      }
      return [ox, oy];
    };
    const nx = grid, ny = Math.max(4, Math.round((grid * H) / W));
    const cx = W / nx, cy = H / ny;
    const V: [number, number][] = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) V.push(deform(i * cx, j * cy));
    const at = (i: number, j: number) => V[j * (nx + 1) + i];
    const alpha = entry.alpha;
    const cellOn = (i: number, j: number) => {
      for (let q = 0; q <= 4; q++) for (let r = 0; r <= 4; r++) {
        const x = Math.min(W - 1, Math.floor((i + q / 4) * cx)), y = Math.min(H - 1, Math.floor((j + r / 4) * cy));
        if (alpha[(y * W + x) * 4 + 3] > 4) return true;
      }
      return false;
    };
    ctx.setTransform(flip ? -s : s, 0, 0, s, flip ? cw - PAD : PAD, PAD);
    // тень на земле
    if (shadow > 0) {
      const g = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, W * 0.5);
      g.addColorStop(0, `rgba(20,10,5,${shadow})`); g.addColorStop(1, 'rgba(20,10,5,0)');
      ctx.save(); ctx.translate(0, H * 0.985); ctx.scale(1, 0.09); ctx.translate(0, -H); ctx.fillStyle = g; ctx.fillRect(-W * 0.1, 0, W * 1.2, H * 2); ctx.restore();
    }
    const tri = (s0: number[], s1: number[], s2: number[], d0: number[], d1: number[], d2: number[]) => {
      const den = s0[0] * (s1[1] - s2[1]) + s1[0] * (s2[1] - s0[1]) + s2[0] * (s0[1] - s1[1]);
      if (Math.abs(den) < 1e-6) return;
      const m = (k: number) => [
        (d0[k] * (s1[1] - s2[1]) + d1[k] * (s2[1] - s0[1]) + d2[k] * (s0[1] - s1[1])) / den,
        (d0[k] * (s2[0] - s1[0]) + d1[k] * (s0[0] - s2[0]) + d2[k] * (s1[0] - s0[0])) / den,
        (d0[k] * (s1[0] * s2[1] - s2[0] * s1[1]) + d1[k] * (s2[0] * s0[1] - s0[0] * s2[1]) + d2[k] * (s0[0] * s1[1] - s1[0] * s0[1])) / den,
      ];
      const [a, c, e] = m(0), [b, d, f] = m(1);
      // клип чуть больше треугольника — без волосяных швов
      const gx = (d0[0] + d1[0] + d2[0]) / 3, gy = (d0[1] + d1[1] + d2[1]) / 3, k = 2.5 / s;
      // раздуваем от центра так, чтобы КАЖДЫЙ край (и диагональ тоже) ушёл наружу на k: множитель 1 + k / радиус вписанной окружности
      const L = (p: number[], q: number[]) => Math.hypot(p[0] - q[0], p[1] - q[1]);
      const area = Math.abs((d1[0] - d0[0]) * (d2[1] - d0[1]) - (d2[0] - d0[0]) * (d1[1] - d0[1])) / 2;
      const rin = (2 * area) / Math.max(1e-6, L(d0, d1) + L(d1, d2) + L(d2, d0));
      const grow = 1 + k / Math.max(rin, 0.5);
      const ex = (p: number[]) => [gx + (p[0] - gx) * grow, gy + (p[1] - gy) * grow];
      const [e0, e1, e2] = [ex(d0), ex(d1), ex(d2)];
      ctx.save();
      ctx.beginPath(); ctx.moveTo(e0[0], e0[1]); ctx.lineTo(e1[0], e1[1]); ctx.lineTo(e2[0], e2[1]); ctx.closePath(); ctx.clip();
      ctx.transform(a, b, c, d, e, f);
      const x0 = Math.max(0, Math.floor(Math.min(s0[0], s1[0], s2[0]) - 12)), y0 = Math.max(0, Math.floor(Math.min(s0[1], s1[1], s2[1]) - 12));
      const x1 = Math.min(W, Math.ceil(Math.max(s0[0], s1[0], s2[0]) + 12)), y1 = Math.min(H, Math.ceil(Math.max(s0[1], s1[1], s2[1]) + 12));
      ctx.drawImage(entry.img, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
      ctx.restore();
    };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if (!cellOn(i, j)) continue;
      const s00 = [i * cx, j * cy], s10 = [(i + 1) * cx, j * cy], s01 = [i * cx, (j + 1) * cy], s11 = [(i + 1) * cx, (j + 1) * cy];
      const d00 = at(i, j), d10 = at(i + 1, j), d01 = at(i, j + 1), d11 = at(i + 1, j + 1);
      tri(s00, s10, s11, d00, d10, d11);
      tri(s00, s11, s01, d00, d11, d01);
    }
    // подкраска под свет сцены (только по самому персонажу)
    for (const t of tint) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      const g = t.dir === 'top' ? ctx.createLinearGradient(0, 0, 0, H) : t.dir === 'right' ? ctx.createLinearGradient(W, 0, 0, 0) : ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, t.c); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = t.k; ctx.fillStyle = g; ctx.fillRect(-PAD, -PAD, W + PAD * 2, H + PAD * 2);
      ctx.restore();
    }
  });

  return <canvas ref={ref} width={Math.round(W * s + PAD * 2)} height={Math.round(H * s + PAD * 2)} style={{position: 'absolute', left: -PAD, top: -PAD}} />;
};

/* кости плоского смилодона P1 v2 (P1f.png 1549×858) */
export const SMILODON_P1F: Bone[] = [
  {name: 'body', pivot: [780, 850], rect: [-200, -200, 1800, 1100], feather: 1},
  {name: 'chest', pivot: [720, 600], rect: [387, 155, 1290, 580], feather: 110},
  {name: 'head', pivot: [1213, 297], rect: [1235, -100, 1650, 430], feather: 80},
  {name: 'tail', pivot: [160, 320], rect: [-100, 250, 175, 430], feather: 45},
  {name: 'hindN', pivot: [180, 520], rect: [20, 560, 262, 900], feather: 40},
  {name: 'hindF', pivot: [400, 520], rect: [282, 560, 540, 900], feather: 40},
  {name: 'foreN', pivot: [930, 540], rect: [790, 580, 1072, 900], feather: 30},
  {name: 'foreF', pivot: [1120, 560], rect: [1088, 580, 1215, 900], feather: 25},
];

/* кости смилодона P1 (координаты вырезанного P1.png 1156×736) */
export const SMILODON_P1: Bone[] = [
  {name: 'body', pivot: [600, 700], rect: [-200, -200, 1400, 1000], feather: 1},
  {name: 'chest', pivot: [560, 470], rect: [200, 120, 900, 470], feather: 90},
  {name: 'head', pivot: [860, 300], rect: [880, -100, 1300, 380], feather: 70},
  {name: 'tail', pivot: [140, 250], rect: [-100, 180, 120, 420], feather: 40},
  {name: 'hindN', pivot: [170, 440], rect: [40, 470, 245, 800], feather: 35},
  {name: 'hindF', pivot: [360, 450], rect: [255, 470, 460, 800], feather: 35},
  {name: 'foreN', pivot: [700, 450], rect: [600, 480, 780, 800], feather: 30},
  {name: 'foreF', pivot: [810, 460], rect: [790, 480, 900, 800], feather: 30},
];
