// проверка раскадровки эп.4: каждая склейка видео укладывается в длину клипа, отрезки одного клипа не повторяются
import React from 'react';
import {EP4_SHOTS} from './ep4_shots';
import timings from './timings_ep4_it.json';
const LEN: Record<string, number> = JSON.parse(process.argv[2] ?? '{}');
const T = timings as {chapter: number; n: number; start: number; end: number}[];
const uses: Record<string, {k: string; a: number; b: number}[]> = {};
const out: string[] = [];
const walk = (el: any, k: string, d: number) => {
  if (!el || typeof el !== 'object') return;
  if (Array.isArray(el)) { el.forEach((x) => walk(x, k, d)); return; }
  const pr = el.props ?? {};
  if (pr.src !== undefined && pr.at !== undefined && typeof pr.src === 'string') {
    (uses[pr.src] ??= []).push({k, a: pr.at, b: pr.at + d});
  }
  if (pr.id && typeof pr.id === 'string' && el.type?.name !== 'Note') (uses['card:' + pr.id + ':' + (pr.s ?? 1) + ':' + (pr.cx ?? 960)] ??= []).push({k, a: 0, b: d});
  if (typeof el.type === 'function' && !pr.src && !pr.id) { /* компонент: не раскрываем */ }
  walk(pr.children, k, d);
};
let miss = 0;
for (const x of T) {
  const k = `${x.chapter}.${x.n}`; const D = x.end - x.start + 0.0; const e = EP4_SHOTS[k];
  if (!e) { out.push('MISSING ' + k); miss++; continue; }
  const sp: [number, any][] = typeof e === 'function' ? [[0, e]] : e;
  sp.forEach(([fr, sh], i) => {
    const d = ((i + 1 < sp.length ? sp[i + 1][0] : 1) - fr) * D;
    if (d < 1.2) out.push(`SHORT ${k}#${i} ${d.toFixed(2)}s`);
    walk(sh({t: 0, f: 0, d: Math.round(d * 30)}), `${k}#${i}`, d);
  });
}
for (const [src, u] of Object.entries(uses)) {
  if (src.startsWith('card:')) { if (u.length > 1) out.push(`CARDDUP ${src} ${u.map((x) => x.k).join(' ')}`); continue; }
  const L = LEN[src];
  u.forEach((x) => { if (L !== undefined && x.b > L + 0.02) out.push(`OVERRUN ${src} ${x.k} ${x.a.toFixed(1)}-${x.b.toFixed(1)} > ${L}`); });
  for (let i = 0; i < u.length; i++) for (let j = i + 1; j < u.length; j++) {
    const ov = Math.min(u[i].b, u[j].b) - Math.max(u[i].a, u[j].a);
    if (ov > 0.3) out.push(`OVERLAP ${src} ${u[i].k}(${u[i].a.toFixed(1)}-${u[i].b.toFixed(1)}) ${u[j].k}(${u[j].a.toFixed(1)}-${u[j].b.toFixed(1)}) ${ov.toFixed(1)}s`);
  }
}
console.log(out.join('\n') || 'OK'); console.log('missing', miss);
