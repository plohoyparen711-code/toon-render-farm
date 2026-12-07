// Ролик 4 — живые детали мира: животные (собака, кошка, курица, лошадь, лама, утка, голубь) и мелочи (бельё, лужи, бочки).
// (x, y) — точка у земли; s — масштаб. Движения маленькие и мягкие: хвост, клевок, покачивание.
import React from 'react';
import {blob, softRect, ink} from '../soft';
import {mix} from '../en01/shots1';
import {Bloom} from '../fx';

const sw = 5;
export const Dog: React.FC<{f: number; x: number; y: number; s?: number; c?: string; sit?: boolean; flip?: boolean}> = ({f, x, y, s = 1, c = '#b07a4a', sit, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={2} rx={90} ry={12} fill="#000" opacity={0.18} />
    <path d={`M -60 ${sit ? -40 : -50} C -90 ${-60 + Math.sin(f / 4) * 14} -110 ${-80 + Math.sin(f / 4) * 20} -100 ${-100 + Math.sin(f / 4) * 20}`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d={blob(sit ? [[-60, 0], [-70, -60], [-20, -90], [40, -80], [50, 0]] : [[-70, -40], [-60, -90], [40, -90], [60, -40]], 'dgb', 3)} fill={c} stroke={ink(c)} strokeWidth={sw} />
    {!sit && [[-50, 0], [-20, 0], [30, 0], [50, 0]].map(([lx], i) => <path key={i} d={`M ${lx} -50 L ${lx + Math.sin(f / 5 + i) * 0} 0`} stroke={ink(c, 0.3)} strokeWidth={20.4} strokeLinecap="round" />)}
    <g transform={`translate(${sit ? 40 : 60} ${sit ? -100 : -100}) rotate(${Math.sin(f / 40) * 4})`}>
      <path d={blob([[-30, 10], [-34, -30], [0, -46], [36, -30], [50, 0], [20, 20]], 'dgh', 2)} fill={c} stroke={ink(c)} strokeWidth={sw} />
      <path d={blob([[-30, -30], [-46, 0], [-26, 10]], 'dge', 1)} fill={ink(c, 0.25)} />
      <circle cx={10} cy={-14} r={5} fill="#1a1010" /><ellipse cx={48} cy={-2} rx={9} ry={7} fill="#1a1010" />
    </g>
  </g>
);
export const Cat: React.FC<{f: number; x: number; y: number; s?: number; c?: string}> = ({f, x, y, s = 1, c = '#5a5a64'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M 30 -10 C 70 -10 ${80 + Math.sin(f / 18) * 10} -40 ${70 + Math.sin(f / 18) * 14} -80`} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d={blob([[-40, 0], [-44, -50], [-10, -80], [30, -60], [40, 0]], 'ctb', 2)} fill={c} stroke={ink(c)} strokeWidth={sw} />
    <g transform="translate(-10 -96)"><circle r={30} fill={c} stroke={ink(c)} strokeWidth={sw} /><path d="M -26 -14 L -22 -44 L -6 -26 Z M 26 -14 L 22 -44 L 6 -26 Z" fill={c} stroke={ink(c)} strokeWidth={6.8} /><path d={f % 140 > 134 ? 'M -14 -2 L -4 -2 M 4 -2 L 14 -2' : 'M -10 -4 l 0 6 M 10 -4 l 0 6'} stroke="#e8d040" strokeWidth={5} strokeLinecap="round" /></g>
  </g>
);
export const Chicken: React.FC<{f: number; x: number; y: number; s?: number; c?: string; flip?: boolean}> = ({f, x, y, s = 1, c = '#f4ead6', flip}) => {
  const peck = Math.max(0, Math.sin(f / 7)) ** 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -10 -10 L -14 0 M 10 -10 L 14 0" stroke="#e8a030" strokeWidth={5} />
      <path d={blob([[-40, -20], [-50, -60], [-10, -70], [30, -50], [30, -20]], 'chb', 2)} fill={c} stroke={ink(c)} strokeWidth={6.8} />
      <g transform={`translate(30 ${-60 + peck * 40}) rotate(${peck * 50})`}><circle r={18} fill={c} stroke={ink(c)} strokeWidth={6.8} /><path d="M 14 0 L 30 6 L 14 10 Z" fill="#e8a030" /><path d="M -6 -18 C 0 -30 10 -28 8 -16" fill="#d8402a" /><circle cx={6} cy={-2} r={3} fill="#1a1010" /></g>
    </g>
  );
};
export const Horse: React.FC<{f: number; x: number; y: number; s?: number; c?: string; flip?: boolean}> = ({f, x, y, s = 1, c = '#8a5a34', flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={2} rx={170} ry={16} fill="#000" opacity={0.18} />
    {[-90, -60, 70, 100].map((lx, i) => <path key={i} d={`M ${lx} -120 L ${lx + (i === 1 ? Math.sin(f / 30) * 4 : 0)} 0`} stroke={ink(c, 0.25)} strokeWidth={27.2} strokeLinecap="round" />)}
    <path d={blob([[-130, -110], [-120, -190], [0, -200], [120, -190], [140, -120], [0, -100]], 'hsb', 4)} fill={c} stroke={ink(c)} strokeWidth={sw} />
    <path d={`M -130 -170 C -170 -150 ${-180 + Math.sin(f / 12) * 10} -100 ${-170 + Math.sin(f / 12) * 12} -60`} stroke="#3a2418" strokeWidth={18} fill="none" strokeLinecap="round" />
    <g transform={`translate(130 -190) rotate(${-30 + Math.sin(f / 50) * 4})`}><path d={blob([[-20, 20], [0, -90], [40, -120], [90, -70], [70, -50], [20, 10]], 'hsh', 3)} fill={c} stroke={ink(c)} strokeWidth={sw} /><path d="M 0 -80 C -10 -40 -6 -10 -14 20" stroke="#3a2418" strokeWidth={14} fill="none" /><circle cx={48} cy={-90} r={6} fill="#1a1010" /></g>
  </g>
);
export const Llama: React.FC<{f: number; x: number; y: number; s?: number; flip?: boolean}> = ({f, x, y, s = 1, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-50, -24, 34, 60].map((lx, i) => <path key={i} d={`M ${lx} -80 L ${lx} 0`} stroke="#8a7a6a" strokeWidth={14} strokeLinecap="round" />)}
    <path d={blob([[-80, -70], [-70, -140], [70, -140], [80, -70]], 'llb', 4)} fill="#f0e6d6" stroke={ink('#f0e6d6')} strokeWidth={sw} />
    <path d={softRect(-60, -132, 120, 30, 'lls', 2, 10)} fill="#c8402a" />
    <g transform={`translate(66 -130) rotate(${Math.sin(f / 40) * 4})`}><path d={blob([[-14, 10], [-10, -120], [20, -140], [44, -120], [24, -100], [16, 10]], 'llh', 2)} fill="#f0e6d6" stroke={ink('#f0e6d6')} strokeWidth={sw} /><path d="M 2 -138 L -2 -166 L 12 -146 M 22 -140 L 22 -168 L 30 -146" stroke={ink('#f0e6d6')} strokeWidth={8.5} /><circle cx={24} cy={-118} r={5} fill="#1a1010" /></g>
  </g>
);
export const Duck: React.FC<{f: number; x: number; y: number; s?: number}> = ({f, x, y, s = 1}) => (
  <g transform={`translate(${x + Math.sin(f / 40) * 20} ${y + Math.sin(f / 9) * 2}) scale(${s})`}>
    <path d={blob([[-40, 0], [-44, -24], [10, -30], [40, -10], [30, 4]], 'dkb', 2)} fill="#8a6a4a" stroke={ink('#8a6a4a')} strokeWidth={6.8} />
    <circle cx={30} cy={-34} r={14} fill="#2a6a4a" stroke={ink('#2a6a4a')} strokeWidth={5.1} /><path d="M 42 -34 L 58 -30 L 42 -26 Z" fill="#e8a030" />
    <path d="M -50 4 Q 0 12 50 4" stroke="#cfe6f6" strokeWidth={3} fill="none" opacity={0.7} />
  </g>
);
export const Pigeon: React.FC<{f: number; x: number; y: number; s?: number; flip?: boolean}> = ({f, x, y, s = 1, flip}) => {
  const peck = Math.max(0, Math.sin(f / 6 + x)) ** 4;
  return <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d={blob([[-30, -10], [-34, -34], [10, -38], [26, -16]], 'pgb', 2)} fill="#8a8a9a" stroke={ink('#8a8a9a')} strokeWidth={5.1} /><g transform={`translate(22 ${-34 + peck * 24})`}><circle r={11} fill="#7a7a8a" stroke={ink('#7a7a8a')} strokeWidth={5.1} /><path d="M 9 0 L 18 3 L 9 5 Z" fill="#e8a030" /></g><path d="M -6 -8 L -8 0 M 6 -8 L 8 0" stroke="#d86a6a" strokeWidth={3} /></g>;
};
/* бельё на верёвке между двумя точками */
export const Laundry: React.FC<{f: number; x0: number; y0: number; x1: number; y1: number; id: string}> = ({f, x0, y0, x1, y1, id}) => {
  const n = 5, sag = 40;
  return <g>
    <path d={`M ${x0} ${y0} Q ${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}`} stroke="#5a4a3a" strokeWidth={4} fill="none" />
    {Array.from({length: n}, (_, i) => { const t = (i + 0.7) / (n + 0.4); const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) * 2 / 2; const c = ['#f4ead6', '#c8402a', '#6a9ad8', '#e8c040', '#f4ead6'][i]; const w = 50 + (i % 2) * 20; return <path key={i} d={softRect(x - w / 2, y, w, 60 + (i % 3) * 14, `${id}l${i}`, 2, 4)} fill={c} stroke={ink(c)} strokeWidth={5.1} transform={`rotate(${Math.sin(f / 20 + i) * 4} ${x} ${y})`} />; })}
  </g>;
};
/* лужа с отражением огня */
export const Puddle: React.FC<{f: number; x: number; y: number; w?: number; c?: string; glow?: string}> = ({f, x, y, w = 220, c = '#3a3448', glow}) => (
  <g><ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill={c} opacity={0.75} />{glow && <ellipse cx={x + Math.sin(f / 20) * 6} cy={y} rx={w * 0.25} ry={w * 0.06} fill={glow} opacity={0.6} />}<path d={`M ${x - w * 0.6} ${y - 2} q ${w * 0.3} -6 ${w * 0.6} 0`} stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.3} /></g>
);
export const Barrel: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={blob([[-50, 0], [-60, -60], [-50, -120], [50, -120], [60, -60], [50, 0]], 'brl', 2)} fill="#9a6a3a" stroke={ink('#9a6a3a')} strokeWidth={8.5} /><path d="M -58 -40 L 58 -40 M -58 -84 L 58 -84" stroke="#5a5a60" strokeWidth={8} /></g>
);
export const Crate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d={softRect(-60, -100, 120, 100, 'crt', 2, 6)} fill="#b8905a" stroke={ink('#b8905a')} strokeWidth={8.5} /><path d="M -56 -96 L 56 -4 M 56 -96 L -56 -4" stroke={ink('#b8905a', 0.3)} strokeWidth={10.2} /></g>
);
