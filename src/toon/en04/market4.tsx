// 27.11 — рынок Тлателолко, проработанная версия (отзыв: «здания очень дёшево сделаны»):
// храм с кладкой, двойной лестницей, балюстрадами-змеями, святилищами с росписью и зубцами; вулканы с гребнями и снегом;
// городские дома с плоскими крышами, садами и лестницами; мощёная площадь; навесы с полосатой тканью и разным товаром.
import React from 'react';
import {random} from 'remotion';
import {PL, PK} from '../pep';
import {OL, DL, dk, lt, mx, Glow, FgCrowd, Who} from '../pb';
import {Smoke} from '../fx';

const R = (s: string) => random(s);

export const Volcano: React.FC<{x: number; y: number; w: number; h: number; c: string; seed: string}> = ({x, y, w, h, c, seed}) => {
  const top = y - h, cw = w * 0.09;
  const L = `M ${x - w / 2} ${y} L ${x - cw} ${top + 6} L ${x + cw} ${top} L ${x + w / 2} ${y} Z`;
  const snow = `M ${x - cw - w * 0.08} ${top + h * 0.2} L ${x - cw} ${top + 6} L ${x + cw} ${top} L ${x + cw + w * 0.09} ${top + h * 0.2} L ${x + w * 0.06} ${top + h * 0.15} L ${x + w * 0.03} ${top + h * 0.24} L ${x - w * 0.02} ${top + h * 0.16} L ${x - w * 0.06} ${top + h * 0.26} Z`;
  return <g>
    <path d={L} fill={c} stroke={PK} strokeWidth={DL + 1} strokeLinejoin="round" />
    <path d={`M ${x + cw} ${top} L ${x + w / 2} ${y} L ${x + w * 0.08} ${y} Z`} fill={dk(c, 0.16)} />
    {[-0.3, -0.12, 0.15, 0.32].map((u, i) => <path key={i} d={`M ${x + u * w * 0.2} ${top + h * 0.2} Q ${x + u * w * 0.7} ${top + h * 0.6} ${x + u * w * 1.1} ${y}`} stroke={dk(c, 0.22)} strokeWidth={DL} fill="none" />)}
    <path d={snow} fill="#f6f8ff" stroke={PK} strokeWidth={DL} strokeLinejoin="round" />
    <Smoke f={0} id={`${seed}sm`} x={x} y={top - 10} s={0.9} c="#e8e4ee" k={0.35} />
  </g>;
};

// плоскокрыший дом из саманa с росписью, садом на крыше и лестницей
export const Adobe: React.FC<{x: number; y: number; w: number; h: number; c: string; seed: string; two?: boolean}> = ({x, y, w, h, c, seed, two}) => {
  const band = ['#c8402a', '#2a8a8a', '#e8b030'][Math.floor(R(seed) * 3)];
  return <g>
    {two && <g><rect x={x + w * 0.3} y={y - h - h * 0.6} width={w * 0.55} height={h * 0.6} fill={lt(c, 0.05)} stroke={PK} strokeWidth={DL + 1} /><rect x={x + w * 0.3 - 6} y={y - h - h * 0.6 - 10} width={w * 0.55 + 12} height={12} fill={dk(c, 0.1)} stroke={PK} strokeWidth={DL} /><rect x={x + w * 0.5} y={y - h - h * 0.4} width={20} height={26} fill="#3a2418" stroke={PK} strokeWidth={DL - 1} /></g>}
    <rect x={x} y={y - h} width={w} height={h} fill={c} stroke={PK} strokeWidth={DL + 1} />
    <rect x={x + w * 0.7} y={y - h} width={w * 0.3} height={h} fill={dk(c, 0.12)} />
    <rect x={x - 6} y={y - h - 12} width={w + 12} height={14} fill={dk(c, 0.08)} stroke={PK} strokeWidth={DL} />
    <rect x={x} y={y - h + 14} width={w} height={8} fill={band} />
    {Array.from({length: Math.floor(w / 26)}, (_, i) => <rect key={i} x={x + 6 + i * 26} y={y - h + 14} width={10} height={8} fill={lt(band, 0.4)} />)}
    <path d={`M ${x + w * 0.2} ${y} V ${y - h * 0.55} Q ${x + w * 0.29} ${y - h * 0.68} ${x + w * 0.38} ${y - h * 0.55} V ${y} Z`} fill="#3a2418" stroke={PK} strokeWidth={DL} />
    {R(`${seed}g`) > 0.4 && <g>{[0, 1, 2].map((k) => <circle key={k} cx={x + w * (0.55 + k * 0.12)} cy={y - h - 20} r={14} fill={k % 2 ? '#4a8a4a' : '#5a9a52'} stroke={PK} strokeWidth={DL - 1} />)}</g>}
    {R(`${seed}s`) > 0.5 && <path d={`M ${x + w} ${y} L ${x + w + 30} ${y} L ${x + w} ${y - h}`} fill={dk(c, 0.2)} stroke={PK} strokeWidth={DL - 1} />}
  </g>;
};

const Temple: React.FC<{f: number}> = ({f}) => {
  const tiers = 4, base = 640, tw = 640, th = 66;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < tiers; i++) {
    const w = tw - i * 110, x = 960 - w / 2, y = base - (i + 1) * th, c = i % 2 ? '#d8c4a0' : '#e4d2b0';
    out.push(<g key={i}>
      {/* боковая грань — объём */}
      <path d={`M ${x + w} ${y + th} L ${x + w + 34} ${y + th - 18} L ${x + w + 34} ${y - 18} L ${x + w} ${y} Z`} fill={dk(c, 0.25)} stroke={PK} strokeWidth={DL} />
      <path d={`M ${x} ${y} L ${x + 34} ${y - 18} L ${x + w + 34} ${y - 18} L ${x + w} ${y} Z`} fill={lt(c, 0.12)} stroke={PK} strokeWidth={DL} />
      <rect x={x} y={y} width={w} height={th} fill={c} stroke={PK} strokeWidth={DL + 1} />
      {/* талуд-таблеро: светлая полоса и рамка */}
      <rect x={x + 8} y={y + 8} width={w - 16} height={20} fill={lt(c, 0.18)} stroke={dk(c, 0.3)} strokeWidth={2} />
      {/* швы кладки */}
      {Array.from({length: Math.floor(w / 46)}, (_, k) => <path key={k} d={`M ${x + 20 + k * 46 + (i % 2) * 23} ${y + 34} v 26`} stroke={dk(c, 0.22)} strokeWidth={2} />)}
      <path d={`M ${x} ${y + 46} H ${x + w}`} stroke={dk(c, 0.18)} strokeWidth={2} />
    </g>);
  }
  const topY = base - tiers * th;
  return <g>
    {out}
    {/* двойная лестница с балюстрадами */}
    {[-1, 1].map((sd) => {
      const cx = 960 + sd * 70, w0 = 110, w1 = 70;
      return <g key={sd}>
        <path d={`M ${cx - w0 / 2} ${base} L ${cx - w1 / 2} ${topY} L ${cx + w1 / 2} ${topY} L ${cx + w0 / 2} ${base} Z`} fill="#cdb894" stroke={PK} strokeWidth={DL + 1} />
        {Array.from({length: 16}, (_, k) => { const t = (k + 1) / 17, y = base - (base - topY) * t, hw = (w0 + (w1 - w0) * t) / 2; return <path key={k} d={`M ${cx - hw} ${y} H ${cx + hw}`} stroke={dk('#cdb894', 0.3)} strokeWidth={2} />; })}
      </g>;
    })}
    {[-130, 0, 130].map((dx, i) => <g key={i}>
      <path d={`M ${960 + dx - 12} ${base} L ${960 + dx * 0.65 - 9} ${topY} L ${960 + dx * 0.65 + 9} ${topY} L ${960 + dx + 12} ${base} Z`} fill="#b89e78" stroke={PK} strokeWidth={DL} />
      {/* голова змеи у основания */}
      <g transform={`translate(${960 + dx} ${base - 6})`}><path d="M -22 0 Q -26 -30 0 -32 Q 26 -30 22 0 Z" fill="#6a9a5a" stroke={PK} strokeWidth={DL} /><circle cx={-8} cy={-18} r={3} fill={PK} /><circle cx={8} cy={-18} r={3} fill={PK} /><path d="M -10 -4 H 10" stroke="#c8402a" strokeWidth={4} /></g>
    </g>)}
    {/* святилища */}
    {[-1, 1].map((sd) => {
      const cx = 960 + sd * 72, col = sd < 0 ? '#c8402a' : '#3a6ab0', w = 128, h = 112, y = topY + 2;
      return <g key={`s${sd}`}>
        <rect x={cx - w / 2} y={y - h} width={w} height={h} fill={lt('#e8dcc4', 0.05)} stroke={PK} strokeWidth={DL + 1} />
        <rect x={cx - w / 2} y={y - h} width={w} height={44} fill={col} stroke={PK} strokeWidth={DL} />
        {Array.from({length: 4}, (_, k) => <circle key={k} cx={cx - w / 2 + 19 + k * 30} cy={y - h + 22} r={8} fill="#f4ecd8" stroke={PK} strokeWidth={2} />)}
        <path d={`M ${cx - 26} ${y} V ${y - 56} H ${cx + 26} V ${y} Z`} fill="#2a1a14" stroke={PK} strokeWidth={DL} />
        <Glow id={`tsg${sd}`} x={cx} y={y - 30} r={70} k={0.35} c="#ffb060" f={f} />
        {/* зубцы-мерлоны */}
        {Array.from({length: 6}, (_, k) => <path key={`m${k}`} d={`M ${cx - w / 2 + 4 + k * 25} ${y - h} v -26 h 18 v 26`} fill={dk(col, 0.1)} stroke={PK} strokeWidth={DL - 1} />)}
        {/* жаровня с дымом */}
        <g transform={`translate(${960 + sd * 150} ${topY + 4}) scale(0.8)`}><path d="M -16 0 L -22 -30 L 22 -30 L 16 0 Z" fill="#8a6a4a" stroke={PK} strokeWidth={DL} /><path d={`M -12 -30 Q -6 ${-52 - Math.sin(f / 3) * 4} 0 -40 Q 6 ${-56 + Math.sin(f / 2.5) * 4} 12 -30 Z`} fill="#ff9a30" stroke={PK} strokeWidth={2} /><Glow id={`tbr${sd}`} x={0} y={-38} r={90} k={0.5} c="#ffa040" f={f} /><Smoke f={f} id={`tsm${sd}`} x={0} y={-60} s={0.5} c="#d8d4e0" k={0.4} /></g>
      </g>;
    })}
  </g>;
};

const Stall: React.FC<{x: number; c: string; c2: string; goods: 'beans' | 'pots' | 'cloth' | 'feathers' | 'corn'; seed: string}> = ({x, c, c2, goods, seed}) => (
  <g transform={`translate(${x} 810)`}>
    {/* циновка на земле */}
    <path d="M -200 6 L 200 6 L 220 40 L -220 40 Z" fill="#c8a868" stroke={PK} strokeWidth={DL} />
    {Array.from({length: 12}, (_, k) => <path key={k} d={`M ${-196 + k * 36} 8 L ${-212 + k * 38} 38`} stroke={dk('#c8a868', 0.25)} strokeWidth={2} />)}
    {/* стойки, обмотанные верёвкой */}
    {[-165, 165].map((px) => <g key={px}><rect x={px - 8} y={-210} width={16} height={216} fill="#7a5232" stroke={PK} strokeWidth={DL} />{[-160, -150, -60, -50].map((yy) => <path key={yy} d={`M ${px - 8} ${yy} l 16 -6`} stroke="#c8a868" strokeWidth={3} />)}</g>)}
    {/* навес: полосатая ткань, провис, фестоны */}
    <path d="M -210 -214 Q 0 -196 210 -214 L 190 -158 Q 0 -146 -190 -158 Z" fill={c} stroke={PK} strokeWidth={OL - 1} />
    {[-140, -70, 0, 70, 140].map((sx, k) => k % 2 === 0 ? <path key={sx} d={`M ${sx - 20} -207 Q ${sx} -205 ${sx + 20} -206 L ${sx + 18} -152 Q ${sx} -150 ${sx - 18} -152 Z`} fill={c2} opacity={0.9} /> : null)}
    {Array.from({length: 8}, (_, k) => <path key={`v${k}`} d={`M ${-188 + k * 47} -156 q 23 28 47 0`} fill={dk(c, 0.12)} stroke={PK} strokeWidth={DL - 1} />)}
    <path d="M -200 -206 Q 0 -190 200 -206" stroke={lt(c, 0.35)} strokeWidth={4} fill="none" opacity={0.6} />
    {/* прилавок-доска на козлах */}
    <rect x={-170} y={-62} width={340} height={18} fill="#a87a4a" stroke={PK} strokeWidth={DL} />
    {[-130, 130].map((px) => <path key={px} d={`M ${px - 20} 6 L ${px} -44 L ${px + 20} 6`} stroke="#6a4a2a" strokeWidth={8} fill="none" />)}
    {goods === 'beans' && Array.from({length: 4}, (_, q) => <g key={q} transform={`translate(${-120 + q * 80} -62)`}><path d="M -32 0 L -28 -36 L 28 -36 L 32 0 Z" fill="#c8a060" stroke={PK} strokeWidth={DL} />{[-18, 0, 18].map((xx) => <path key={xx} d={`M ${xx} -2 v -32`} stroke={dk('#c8a060', 0.25)} strokeWidth={2} />)}{Array.from({length: 7}, (_, b) => <ellipse key={b} cx={-20 + (b % 4) * 13} cy={-40 - Math.floor(b / 4) * 9} rx={8} ry={6} fill={['#6a3a20', '#e8c040', '#5aaa4a', '#d84a6a'][(q) % 4]} stroke={PK} strokeWidth={1.5} />)}</g>)}
    {goods === 'pots' && [-120, -50, 30, 110].map((px, q) => <g key={q} transform={`translate(${px} -62)`}><path d="M -30 0 C -44 -30 -30 -56 -14 -60 L 14 -60 C 30 -56 44 -30 30 0 Z" fill={['#b86a3a', '#c8804a', '#a85a32', '#d8905a'][q]} stroke={PK} strokeWidth={DL} /><path d="M -16 -62 H 16" stroke={PK} strokeWidth={6} /><path d="M -30 -26 Q 0 -18 30 -26" stroke="#f4e8d0" strokeWidth={4} fill="none" />{[-14, 0, 14].map((zx) => <path key={zx} d={`M ${zx - 6} -40 l 6 -6 l 6 6`} stroke="#3a2418" strokeWidth={2} fill="none" />)}</g>)}
    {goods === 'cloth' && [-110, -20, 70].map((px, q) => <g key={q}>{[0, 1, 2].map((k) => <rect key={k} x={px - 40} y={-62 - (k + 1) * 22} width={90} height={22} rx={6} fill={['#c8402a', '#2a8a8a', '#e8b030', '#7a4a9a'][(q + k) % 4]} stroke={PK} strokeWidth={DL - 1} />)}{[0, 1, 2].map((k) => <path key={`z${k}`} d={`M ${px - 34} ${-62 - k * 22 - 11} h 78`} stroke="#fff" strokeWidth={2} strokeDasharray="6 5" opacity={0.7} />)}</g>)}
    {goods === 'feathers' && [-110, -10, 90].map((px, q) => <g key={q} transform={`translate(${px} -62)`}><path d="M -26 0 L -22 -30 L 22 -30 L 26 0 Z" fill="#8a6a4a" stroke={PK} strokeWidth={DL} />{[-14, -4, 6, 16].map((a, k) => <path key={k} d={`M ${a * 0.5} -30 Q ${a * 1.6} -80 ${a * 2.4} -120 Q ${a * 1.2} -80 ${a * 0.5} -30 Z`} fill={['#2a9a7a', '#d84a3a', '#e8b030', '#3a6ad8'][(k + q) % 4]} stroke={PK} strokeWidth={2} />)}</g>)}
    {goods === 'corn' && Array.from({length: 9}, (_, k) => <g key={k} transform={`translate(${-130 + k * 32} -64) rotate(${(k % 3 - 1) * 12})`}><path d="M -12 0 C -14 -40 -6 -70 0 -76 C 6 -70 14 -40 12 0 Z" fill={['#e8c040', '#d8904a', '#c8402a'][k % 3]} stroke={PK} strokeWidth={DL - 1} />{[-50, -30, -10].map((y) => <path key={y} d={`M -10 ${y} H 10`} stroke={dk('#e8c040', 0.3)} strokeWidth={1.5} />)}<path d="M -12 0 Q -26 -30 -20 -50 M 12 0 Q 26 -30 20 -50" stroke="#8aaa5a" strokeWidth={4} fill="none" /></g>)}
    {seed && null}
  </g>
);

export const Market: React.FC<{f: number}> = ({f}) => (
  <g>
    <defs><linearGradient id="mkSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a9ad0" /><stop offset="0.7" stopColor="#b8d8ec" /><stop offset="1" stopColor="#f4ead8" /></linearGradient></defs>
    <rect width={1920} height={760} fill="url(#mkSky2)" />
    <circle cx={1660} cy={140} r={64} fill="#fff4c8" stroke={PK} strokeWidth={DL} /><Glow id="mks2" x={1660} y={140} r={340} k={0.4} />
    {[[260, 150, 1.1], [1060, 100, 0.9], [1420, 230, 0.7]].map(([x, y, s], i) => { const puffs = [[-90, 10, 40], [-40, -14, 52], [20, -24, 60], [80, -6, 46], [120, 12, 34]]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{puffs.map(([cx, cy, r], k) => <circle key={`o${k}`} cx={cx} cy={cy} r={r + 3} fill={PK} />)}<rect x={-130} y={10} width={290} height={36} rx={18} fill={PK} />{puffs.map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k === 3 ? '#e8eef6' : '#ffffff'} />)}<rect x={-127} y={13} width={284} height={30} rx={15} fill="#e8eef6" /></g>; })}
    <Volcano x={300} y={620} w={700} h={330} c="#8a92b8" seed="v1" />
    <Volcano x={1620} y={620} w={780} h={380} c="#8088ae" seed="v2" />
    {/* дальний город: ряды домов и деревья */}
    {Array.from({length: 14}, (_, i) => <Adobe key={`fa${i}`} x={-40 + i * 145} y={640} w={110 + R(`fw${i}`) * 30} h={60 + R(`fh${i}`) * 30} c="#d8c8a8" seed={`fa${i}`} two={i % 4 === 1} />)}
    <Temple f={f} />
    {[[180, 640], [560, 650], [1380, 650], [1760, 640]].map(([x, y], i) => <g key={`tr${i}`} transform={`translate(${x} ${y})`}><rect x={-8} y={-70} width={16} height={70} fill="#6a4630" stroke={PK} strokeWidth={DL} />{[[-40, -90, 40], [10, -120, 50], [50, -80, 36]].map(([cx, cy, r], k) => <circle key={`o${k}`} cx={cx} cy={cy} r={r + 3} fill={PK} />)}{[[-40, -90, 40], [10, -120, 50], [50, -80, 36]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k === 2 ? '#4a7a44' : '#5a8a4c'} />)}</g>)}
    {/* площадь: каменные плиты */}
    <rect x={-20} y={640} width={1960} height={460} fill="#d6c29c" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 7}, (_, r) => { const y = 660 + r * r * 8 + r * 26; return <path key={`pr${r}`} d={`M -20 ${y} H 1940`} stroke={dk('#d6c29c', 0.16)} strokeWidth={2.4} />; })}
    {Array.from({length: 26}, (_, i) => { const x = -200 + i * 92; return <path key={`pc${i}`} d={`M ${960 + (x - 960) * 0.45} 640 L ${x} 1100`} stroke={dk('#d6c29c', 0.12)} strokeWidth={2} />; })}
    {Array.from({length: 14}, (_, i) => { const x = R(`ps${i}`) * 1900, y = 680 + R(`py${i}`) * 380; return <rect key={`ps${i}`} x={x} y={y} width={60 + y * 0.03} height={16 + y * 0.01} fill={mx('#d6c29c', '#bfa880', 0.6)} stroke={dk('#d6c29c', 0.25)} strokeWidth={1.5} />; })}
    {/* навесы с товаром */}
    <Stall x={230} c="#c8402a" c2="#e8b030" goods="pots" seed="s1" />
    <Stall x={720} c="#2a8a8a" c2="#f4ead8" goods="beans" seed="s2" />
    <Stall x={1210} c="#e8b030" c2="#c8402a" goods="feathers" seed="s3" />
    <Stall x={1690} c="#7a4a9a" c2="#f4ead8" goods="cloth" seed="s4" />
    <Who f={f} id="mk1" x={470} y={900} s={0.66} look={PL.aztecW} acts={[[0, 'talk'], [80, 'hold']]} />
    <Who f={f} id="mk2" x={610} y={910} s={0.66} look={PL.aztec} act="point" facing={-1} />
    <Who f={f + 7} id="mk3" x={560 + f * 6.67 * 0.72} y={950} s={0.72} look={{...PL.aztec, hat: 'none'}} act="walk" />
    <Who f={f + 3} id="mk4" x={1460} y={905} s={0.64} look={{...PL.aztecW, cloth2: '#c8402a'}} act="clap" facing={-1} />
    <FgCrowd f={f} xs={[110, 1830]} y={1300} s={1.2} looks={[PL.aztec, PL.aztecW]} seed="mfg" />
  </g>
);
