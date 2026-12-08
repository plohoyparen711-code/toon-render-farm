import {EP4_SHOTS} from './ep4_shots';
import timings from './timings_ep4_it.json';
const out: string[] = [];
for (const x of timings as {chapter: number; n: number}[]) { const k = `${x.chapter}.${x.n}`; const e = EP4_SHOTS[k]; if (Array.isArray(e)) e.forEach((_, j) => out.push(`${k}#${j}`)); else out.push(k); }
console.log(JSON.stringify(out));
