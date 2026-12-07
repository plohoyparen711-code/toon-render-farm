// 27.11 — декорации части 2 (Оксфорд) в новом стиле: городок 1096 у реки с нормандским замком, тронный зал,
// ворота Парижа, скрипторий, Кембридж с лодками, стена «семи наук», свиток LECTIO.
import React from 'react';
import {random} from 'remotion';
import {PK, PL, PepLook} from '../pep';
import {OL, DL, dk, lt, mx, Glow, Beam, Room, Shelf, Win, Candle, Banner, Book, Who, FgCrowd} from '../pb';
import {Smoke, Rain} from '../fx';
import {Cue, ease01} from '../kit';

const R = (s: string) => random(s);
const HAND = "'Caveat', cursive";

const Sky: React.FC<{id: string; c: [string, string, string]; sun?: [number, number]; clouds?: number}> = ({id, c, sun, clouds = 3}) => (
  <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.65" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
    <rect x={-20} y={-20} width={1960} height={1120} fill={`url(#${id})`} />
    {sun && <><circle cx={sun[0]} cy={sun[1]} r={66} fill="#fff2c4" stroke={PK} strokeWidth={DL} /><Glow id={`${id}s`} x={sun[0]} y={sun[1]} r={380} k={0.45} /></>}
    {Array.from({length: clouds}, (_, i) => { const x = 200 + i * (1500 / clouds) + R(`${id}c${i}`) * 200, y = 110 + R(`${id}y${i}`) * 140, s = 0.7 + R(`${id}s${i}`) * 0.5; const P = [[-90, 10, 40], [-40, -14, 52], [20, -24, 60], [80, -6, 46], [120, 12, 34]]; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{P.map(([cx, cy, r], k) => <circle key={`o${k}`} cx={cx} cy={cy} r={r + 3} fill={PK} />)}<rect x={-130} y={10} width={290} height={36} rx={18} fill={PK} />{P.map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={k === 3 ? '#eef2f6' : '#fff'} />)}<rect x={-127} y={13} width={284} height={30} rx={15} fill="#eef2f6" /></g>; })}
  </g>
);
const Tree: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#5a8a4c'}) => {
  const P = [[-50, -150, 56], [10, -195, 66], [60, -140, 52], [0, -120, 58]];
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -12 0 L -8 -130 L 8 -130 L 12 0 Z" fill="#6a4630" stroke={PK} strokeWidth={DL + 1} />{P.map(([cx, cy, r], i) => <circle key={`o${i}`} cx={cx} cy={cy} r={r + 3.5} fill={PK} />)}{P.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i > 1 ? dk(c, 0.12) : c} />)}{P.slice(0, 2).map(([cx, cy, r], i) => <circle key={`h${i}`} cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.3} fill={lt(c, 0.2)} />)}</g>;
};
// домик с соломенной крышей
const Cottage: React.FC<{x: number; y: number; w: number; h: number; wall?: string; seed: string; door?: boolean; smoke?: boolean; f?: number}> = ({x, y, w, h, wall = '#e4d4b2', seed, door = true, smoke, f = 0}) => {
  const top = y - h, rh = h * 0.9;
  return <g>
    <rect x={x + w * 0.68} y={top - rh * 0.8} width={30} height={rh * 0.5} fill="#8a6a54" stroke={PK} strokeWidth={DL} />
    {smoke && <Smoke f={f} id={`${seed}sm`} x={x + w * 0.68 + 15} y={top - rh * 0.8} s={0.5} c="#e8e4ee" k={0.35} />}
    <rect x={x} y={top} width={w} height={h} fill={wall} stroke={PK} strokeWidth={OL - 1} />
    {[0, 1].map((k) => <rect key={k} x={x + k * (w - 12)} y={top} width={12} height={h} fill="#5a3e2c" stroke={PK} strokeWidth={2} />)}
    <rect x={x} y={top + h * 0.45} width={w} height={10} fill="#5a3e2c" stroke={PK} strokeWidth={2} />
    {/* солома */}
    <path d={`M ${x - 26} ${top + 14} Q ${x + w / 2} ${top - rh * 1.08} ${x + w + 26} ${top + 14} Z`} fill="#c8a860" stroke={PK} strokeWidth={OL - 1} />
    {Array.from({length: Math.floor(w / 14)}, (_, i) => <path key={i} d={`M ${x - 14 + i * 16} ${top + 10} q ${4} ${-18} ${2} ${-30 - (i % 3) * 8}`} stroke={dk('#c8a860', 0.25)} strokeWidth={2} fill="none" />)}
    <path d={`M ${x - 26} ${top + 14} Q ${x + w / 2} ${top + 2} ${x + w + 26} ${top + 14}`} stroke={dk('#c8a860', 0.35)} strokeWidth={6} fill="none" />
    {door && <path d={`M ${x + w * 0.2} ${y} V ${y - h * 0.62} H ${x + w * 0.42} V ${y} Z`} fill="#5a3a24" stroke={PK} strokeWidth={DL} />}
    <rect x={x + w * 0.58} y={top + h * 0.18} width={w * 0.24} height={h * 0.22} fill="#3a3040" stroke={PK} strokeWidth={DL} />
    <path d={`M ${x + w * 0.7} ${top + h * 0.18} V ${top + h * 0.4}`} stroke="#5a3e2c" strokeWidth={4} />
  </g>;
};

/* городок 1096: река, мост, домики, рынок, церковь, нормандский замок на холме */
export const Town1096: React.FC<{f: number; people?: (f: number) => React.ReactNode; castleFocus?: boolean}> = ({f, people}) => (
  <g>
    <Sky id="t96" c={['#7ab0d8', '#cfe4ee', '#f6ecd0']} sun={[1680, 150]} />
    <path d="M -20 620 C 300 560 700 590 1000 570 C 1300 550 1600 580 1940 560 L 1940 700 L -20 700 Z" fill="#9ab89a" stroke={PK} strokeWidth={DL} />
    {Array.from({length: 18}, (_, i) => <Tree key={i} x={-20 + i * 115 + R(`ft${i}`) * 40} y={620 + R(`fy${i}`) * 20} s={0.32 + R(`fs${i}`) * 0.1} c="#6a9a6a" />)}
    {/* холм с замком */}
    <path d="M 1180 700 C 1260 560 1380 500 1500 500 C 1620 500 1700 560 1780 700 Z" fill="#7aa060" stroke={PK} strokeWidth={OL - 1} />
    <g transform="translate(1480 510)">
      <rect x={-110} y={-40} width={220} height={44} fill="#a8805a" stroke={PK} strokeWidth={DL} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M ${-110 + i * 20} -40 v -16 h 12 v 16`} fill="#a8805a" stroke={PK} strokeWidth={2} />)}
      <rect x={-50} y={-170} width={100} height={130} fill="#b89068" stroke={PK} strokeWidth={DL + 1} />
      {Array.from({length: 5}, (_, i) => <path key={i} d={`M ${-50 + i * 22} -170 v -18 h 14 v 18`} fill="#b89068" stroke={PK} strokeWidth={2} />)}
      <rect x={-12} y={-130} width={24} height={34} fill="#3a2a20" /><path d="M 0 -188 V -240 l 40 12 l -40 12" fill="#c8402a" stroke={PK} strokeWidth={2.5} />
    </g>
    <rect x={-20} y={690} width={1960} height={400} fill="#8ab06a" stroke={PK} strokeWidth={OL} />
    {/* церковь */}
    <g transform="translate(760 700)"><rect x={-90} y={-160} width={180} height={160} fill="#c8bca4" stroke={PK} strokeWidth={DL + 1} /><path d="M -110 -156 L 0 -230 L 110 -156 Z" fill="#6a5a6a" stroke={PK} strokeWidth={DL + 1} /><rect x={60} y={-300} width={70} height={300} fill="#bcb098" stroke={PK} strokeWidth={DL + 1} /><path d="M 52 -300 L 95 -380 L 138 -300 Z" fill="#5a4a5a" stroke={PK} strokeWidth={DL} /><path d="M -20 0 V -60 A 20 20 0 0 1 20 -60 V 0 Z" fill="#3a2a20" /><path d="M 88 -240 V -270 A 7 7 0 0 1 102 -270 V -240 Z" fill="#2a2a38" /></g>
    {/* река и мост */}
    <path d="M -20 860 C 400 820 800 880 1200 840 C 1500 810 1700 850 1940 830 L 1940 930 C 1700 950 1500 910 1200 940 C 800 980 400 920 -20 960 Z" fill="#6aa0c8" stroke={PK} strokeWidth={OL - 1} />
    {Array.from({length: 16}, (_, i) => <path key={i} d={`M ${R(`rw${i}`) * 1900} ${850 + R(`ry${i}`) * 80} q 20 -6 40 0`} stroke="#d8ecf8" strokeWidth={3} fill="none" />)}
    <g transform="translate(1320 880)"><path d="M -150 -40 Q 0 -110 150 -40 L 150 -20 Q 0 -86 -150 -20 Z" fill="#a8805a" stroke={PK} strokeWidth={DL + 1} />{[-110, -55, 0, 55, 110].map((x) => <path key={x} d={`M ${x} ${-48 - (1 - Math.abs(x) / 150) * 40} v -26`} stroke="#6a4a2a" strokeWidth={6} />)}<path d="M -150 -66 Q 0 -136 150 -66" stroke="#6a4a2a" strokeWidth={6} fill="none" /></g>
    <Cottage x={60} y={800} w={220} h={150} seed="c1" f={f} smoke />
    <Cottage x={320} y={790} w={180} h={130} wall="#d8c6a0" seed="c2" />
    <Cottage x={1000} y={780} w={190} h={130} wall="#e0cca8" seed="c3" f={f} smoke />
    <Cottage x={1660} y={800} w={230} h={150} wall="#dcc8a4" seed="c4" />
    {/* рынок: прилавки, корзины, телега */}
    {[[560, '#c8402a'], [1230, '#3a6a9a']].map(([x, c], i) => <g key={i} transform={`translate(${x} 830)`}>{[-80, 80].map((px) => <rect key={px} x={px - 5} y={-120} width={10} height={120} fill="#6a4a2a" stroke={PK} strokeWidth={2} />)}<path d="M -110 -124 L 110 -124 L 96 -90 L -96 -90 Z" fill={c as string} stroke={PK} strokeWidth={DL + 1} /><rect x={-90} y={-40} width={180} height={30} fill="#a87a4a" stroke={PK} strokeWidth={DL} />{[-50, 0, 50].map((bx, k) => <g key={k} transform={`translate(${bx} -40)`}><path d="M -20 0 L -16 -24 L 16 -24 L 20 0 Z" fill="#c8a060" stroke={PK} strokeWidth={2} />{[0, 1, 2].map((q) => <circle key={q} cx={-8 + q * 8} cy={-28} r={7} fill={['#c8402a', '#e8c040', '#5aaa4a'][(q + k) % 3]} stroke={PK} strokeWidth={1.5} />)}</g>)}</g>)}
    <g transform="translate(880 1000)"><rect x={-90} y={-70} width={180} height={50} fill="#8a5a34" stroke={PK} strokeWidth={DL + 1} />{[-55, 55].map((x) => <g key={x}><circle cx={x} cy={-10} r={28} fill="#6a4228" stroke={PK} strokeWidth={DL} /><circle cx={x} cy={-10} r={6} fill={PK} /></g>)}<path d="M 90 -50 L 170 -20" stroke={PK} strokeWidth={7} />{[-60, -20, 20].map((x) => <rect key={x} x={x} y={-110} width={36} height={40} fill="#c8a060" stroke={PK} strokeWidth={2} />)}</g>
    {/* забор, трава, утки */}
    {Array.from({length: 9}, (_, i) => <rect key={i} x={20 + i * 50} y={990} width={10} height={60} fill="#8a6a48" stroke={PK} strokeWidth={2} />)}<rect x={20} y={1006} width={420} height={8} fill="#8a6a48" stroke={PK} strokeWidth={2} />
    {Array.from({length: 20}, (_, i) => { const x = R(`gt${i}`) * 1920, y = 960 + R(`gy${i}`) * 110; return <path key={i} d={`M ${x} ${y} q -4 -16 -10 -24 M ${x} ${y} q 2 -18 0 -30 M ${x} ${y} q 6 -14 12 -22`} stroke="#4a7a3a" strokeWidth={4} fill="none" />; })}
    {[[500, 900], [580, 910]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(f / 20 + i) * 10} ${y})`}><ellipse rx={20} ry={11} fill="#f4f0e4" stroke={PK} strokeWidth={2.5} /><circle cx={16} cy={-10} r={8} fill="#2a6a3a" stroke={PK} strokeWidth={2} /><path d="M 23 -10 l 8 2 l -8 2" fill="#e8a030" /></g>)}
    {people?.(f)}
  </g>
);

/* тронный зал: король Генрих II подписывает указ */
export const Throne: React.FC<{f: number; act?: 'point' | 'talk' | 'idle'}> = ({f, act = 'point'}) => (
  <g>
    <Room wall="#8a8478" floor="#5a4a3e" y={820} planks={false} tiles />
    {Array.from({length: 8}, (_, r) => Array.from({length: 12}, (_, i) => <rect key={`${r}${i}`} x={-40 + i * 170 + (r % 2) * 85} y={20 + r * 95} width={168} height={93} fill="none" stroke={dk('#8a8478', 0.25)} strokeWidth={2} />))}
    <Banner x={300} y={120} w={160} h={420} c="#8a2a2a" emblem="#e8b830" /><Banner x={1460} y={120} w={160} h={420} c="#8a2a2a" emblem="#e8b830" />
    <rect x={700} y={110} width={520} height={460} fill="#6a2a3a" stroke={PK} strokeWidth={OL} /><rect x={730} y={140} width={460} height={400} fill="none" stroke="#e8b830" strokeWidth={6} />
    {[[200, 320], [1720, 320]].map(([x, y], i) => <g key={i}><rect x={x - 8} y={y} width={16} height={60} fill="#5a4030" stroke={PK} strokeWidth={DL} /><path d={`M ${x - 14} ${y} Q ${x} ${y - 50 - Math.sin(f / 3 + i) * 6} ${x + 14} ${y} Z`} fill="#ffa040" stroke={PK} strokeWidth={2} /><Glow id={`thg${i}`} x={x} y={y - 20} r={260} k={0.55} c="#ffb060" f={f} /></g>)}
    {/* трон */}
    <g transform="translate(960 820)"><path d="M -150 0 V -420 Q 0 -480 150 -420 V 0 Z" fill="#7a4a2a" stroke={PK} strokeWidth={OL} /><path d="M -110 -40 V -380 Q 0 -420 110 -380 V -40 Z" fill="#a83a3a" stroke={PK} strokeWidth={DL + 1} />{[-150, 150].map((x) => <circle key={x} cx={x} cy={-430} r={22} fill="#e8b830" stroke={PK} strokeWidth={DL} />)}<rect x={-180} y={-160} width={360} height={60} rx={10} fill="#7a4a2a" stroke={PK} strokeWidth={DL + 1} /></g>
    <path d="M 760 820 L 1160 820 L 1260 1080 L 660 1080 Z" fill="#8a2a2a" stroke={PK} strokeWidth={DL + 1} /><path d="M 780 830 L 1140 830 L 1230 1080 L 690 1080 Z" fill="none" stroke="#e8b830" strokeWidth={4} />
    <Who f={f} id="king" x={960} y={790} s={0.78} look={PL.king} act={act} hold={<g><rect x={-6} y={-90} width={60} height={86} rx={6} fill="#f4ecd8" stroke={PK} strokeWidth={DL} /><path d="M 4 -70 h 40 M 4 -54 h 40 M 4 -38 h 30" stroke="#8a7a6a" strokeWidth={3} /><circle cx={30} cy={-16} r={9} fill="#c8402a" /></g>} />
    {[460, 1460].map((x, i) => <Who key={x} f={f + i * 9} id={`tg${i}`} x={x} y={900} s={0.72} look={PL.guard} act="idle" facing={i ? -1 : 1} hold={<path d="M 0 40 V -300 M -12 -280 L 0 -330 L 12 -280 Z" stroke={PK} strokeWidth={6} fill="#c8c8d0" />} />)}
  </g>
);

/* ворота Парижа под дождём: решётка опущена, стражник, указ на воротах */
export const ParisGate: React.FC<{f: number; people?: (f: number) => React.ReactNode}> = ({f, people}) => (
  <g>
    <Sky id="pgs" c={['#4a5468', '#7a8494', '#a8b0b8']} clouds={4} />
    <path d="M -20 520 L 400 520 L 440 380 L 480 520 L 1300 520 L 1340 340 L 1380 520 L 1940 520 L 1940 600 L -20 600 Z" fill="#5a6070" stroke={PK} strokeWidth={DL} />
    <rect x={-20} y={420} width={1960} height={480} fill="#a8a098" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 9}, (_, r) => Array.from({length: 22}, (_, i) => <rect key={`${r}${i}`} x={-40 + i * 92 + (r % 2) * 46} y={430 + r * 52} width={90} height={50} fill="none" stroke={dk('#a8a098', 0.22)} strokeWidth={2} />))}
    {Array.from({length: 20}, (_, i) => <rect key={`m${i}`} x={-20 + i * 100} y={380} width={60} height={44} fill="#a8a098" stroke={PK} strokeWidth={DL} />)}
    {/* башни */}
    {[620, 1300].map((x, i) => <g key={x}><rect x={x - 100} y={260} width={200} height={640} fill="#b0a8a0" stroke={PK} strokeWidth={OL} /><path d={`M ${x - 120} 270 L ${x} 140 L ${x + 120} 270 Z`} fill="#4a5a7a" stroke={PK} strokeWidth={OL - 1} /><rect x={x - 16} y={360} width={32} height={60} fill="#2a2a38" stroke={PK} strokeWidth={DL} /><path d={`M ${x} 140 V 90 l 40 12 l -40 12`} fill="#3a5aa0" stroke={PK} strokeWidth={2.5} /></g>)}
    {/* ворота и решётка */}
    <path d="M 780 900 V 620 A 180 180 0 0 1 1140 620 V 900 Z" fill="#2a2430" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M ${805 + i * 44} 900 V ${620 - Math.sin(((i + 0.5) / 8) * Math.PI) * 160}`} stroke="#4a4048" strokeWidth={10} />)}
    {Array.from({length: 5}, (_, i) => <path key={`h${i}`} d={`M 790 ${640 + i * 56} H 1130`} stroke="#4a4048" strokeWidth={8} />)}
    <g transform="translate(1180 640) rotate(3)"><rect x={0} y={0} width={170} height={130} fill="#f4ead2" stroke={PK} strokeWidth={DL + 1} /><text x={85} y={40} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill="#8a2a1a">NO ENGLISH</text><text x={85} y={74} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill="#8a2a1a">STUDENTS</text><circle cx={85} cy={104} r={13} fill="#c8402a" stroke={PK} strokeWidth={2} /></g>
    <rect x={-20} y={890} width={1960} height={200} fill="#7a7468" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={200 + i * 320} cy={960 + (i % 2) * 50} rx={90} ry={14} fill="#9aa4b4" opacity={0.6} />)}
    <Who f={f} id="pgg" x={700} y={930} s={0.7} look={PL.guard} act="point" facing={1} hold={<path d="M 0 40 V -300 M -12 -280 L 0 -330 L 12 -280 Z" stroke={PK} strokeWidth={6} fill="#c8c8d0" />} />
    {people?.(f)}
    <Rain f={f} id="pgr" n={80} groundY={1000} dark={0.06} />
  </g>
);

/* скрипторий: монах переписывает книгу у окна */
export const Scriptorium: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#a89478" floor="#6a4a36" y={820} beams />
    <Win id="scw" x={1250} y={170} w={260} h={380} arch frame="#d8ccb0" />
    <Beam id="scb" x0={1380} x1={1000} y0={360} w0={200} w1={500} y1={1000} k={0.22} />
    <Shelf x={60} y={200} w={420} rows={4} seed="scs" />
    {/* наклонная конторка */}
    <g transform="translate(880 820)"><rect x={-20} y={-200} width={20} height={200} fill="#5a3e2c" stroke={PK} strokeWidth={DL} /><rect x={180} y={-200} width={20} height={200} fill="#5a3e2c" stroke={PK} strokeWidth={DL} /><path d="M -60 -200 L 260 -250 L 260 -220 L -60 -170 Z" fill="#7a5236" stroke={PK} strokeWidth={OL - 1} /><path d="M -20 -212 L 200 -246 L 206 -230 L -14 -196 Z" fill="#f4ecd4" stroke={PK} strokeWidth={DL} />{Array.from({length: 4}, (_, i) => <path key={i} d={`M ${10 + i * 4} ${-214 + i * 6} l 160 -24`} stroke="#6a5a4a" strokeWidth={2} strokeDasharray={`${160 * Math.min(1, ease01(f, 10 + i * 20, 30 + i * 20))} 400`} />)}</g>
    <Candle x={1150} y={640} s={0.9} f={f} id="scc" />
    <Who f={f} id="scm" x={760} y={820} s={0.82} look={PL.monk} act="write" />
    {[[1500, 820], [1600, 830]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-60} y={-40 - i * 30} width={120} height={40} fill={['#8a2a2a', '#2a4a6a'][i]} stroke={PK} strokeWidth={DL} /></g>)}
    <Book x={1550} y={760} s={1.1} />
  </g>
);

/* Кембридж: река, плоскодонки, мост, капелла */
export const Cambridge: React.FC<{f: number; people?: (f: number) => React.ReactNode}> = ({f, people}) => (
  <g>
    <Sky id="cbs" c={['#7aa8d0', '#e8d0c0', '#f6e0c0']} sun={[300, 200]} />
    <g transform="translate(1200 600)">
      <rect x={-380} y={-260} width={760} height={260} fill="#d8ccb0" stroke={PK} strokeWidth={OL} />
      {Array.from({length: 7}, (_, i) => <g key={i}><path d={`M ${-340 + i * 108} -40 V -200 A 30 30 0 0 1 ${-280 + i * 108} -200 V -40 Z`} fill="#4a5a7a" stroke={PK} strokeWidth={DL} /><path d={`M ${-310 + i * 108} -220 V -40`} stroke="#d8ccb0" strokeWidth={4} /></g>)}
      {[-380, 380].map((x) => <g key={x}><rect x={x - 30} y={-420} width={60} height={420} fill="#ccc0a4" stroke={PK} strokeWidth={DL + 1} /><path d={`M ${x - 36} -420 L ${x} -500 L ${x + 36} -420 Z`} fill="#8a8070" stroke={PK} strokeWidth={DL} /></g>)}
      {Array.from({length: 9}, (_, i) => <path key={`p${i}`} d={`M ${-340 + i * 85} -260 l 10 -40 l 10 40`} fill="#ccc0a4" stroke={PK} strokeWidth={DL - 1} />)}
    </g>
    <path d="M -20 620 L 1940 620 L 1940 700 L -20 700 Z" fill="#8ab06a" stroke={PK} strokeWidth={DL} />
    <Tree x={200} y={660} s={1.2} c="#6a9a5a" /><Tree x={560} y={650} s={0.9} c="#5a8a4c" />
    <rect x={-20} y={690} width={1960} height={400} fill="#5a8ab0" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M ${R(`cw${i}`) * 1900} ${720 + R(`cy${i}`) * 320} q 22 -6 44 0`} stroke="#c8e0f0" strokeWidth={3} fill="none" />)}
    {/* мост */}
    <g transform="translate(560 760)"><path d="M -260 0 Q 0 -150 260 0 L 260 40 L -260 40 Z" fill="#c8bca4" stroke={PK} strokeWidth={OL - 1} /><path d="M -160 40 Q 0 -60 160 40 Z" fill="#3a5a80" stroke={PK} strokeWidth={DL} />{Array.from({length: 9}, (_, i) => <rect key={i} x={-240 + i * 58} y={-34 - Math.sin(((i + 0.5) / 9) * Math.PI) * 70} width={14} height={30} fill="#c8bca4" stroke={PK} strokeWidth={2} />)}</g>
    {/* плоскодонка с шестом */}
    <g transform={`translate(${1100 + Math.sin(f / 40) * 30} ${930 + Math.sin(f / 10) * 3})`}><path d="M -200 -20 L 200 -20 L 180 10 L -180 10 Z" fill="#7a4a24" stroke={PK} strokeWidth={DL + 1} /><g transform="translate(-60 -16) scale(0.42)"><Who f={f} id="cbp" x={0} y={0} s={1} look={PL.student} act="idle" /></g><g transform="translate(120 -16) scale(0.44)"><Who f={f + 5} id="cbq" x={0} y={0} s={1} look={PL.student2} act="hold" /></g><path d={`M 160 -260 L ${200 + Math.sin(f / 10) * 10} 80`} stroke="#6a4a2a" strokeWidth={8} /></g>
    {people?.(f)}
  </g>
);

/* стена семи наук: таблички выпрыгивают по очереди (k — сколько видно 0..7) */
const ARTS: [string, string][] = [['grammar', '📖'], ['logic', '⚖'], ['speaking', '🗣'], ['arithmetic', '🧮'], ['geometry', '△'], ['music', '♫'], ['astronomy', '★']];
export const ArtsWall: React.FC<{f: number; at: number[]}> = ({f, at}) => (
  <g>
    <Room wall="#8a7660" floor="#5a4232" y={900} wainscot="#6a4a34" />
    {ARTS.map(([name, icon], i) => { const k = at[i] !== undefined ? Math.min(1, Math.max(0, (f - at[i]) / 6)) : 0; const x = 180 + (i % 4) * 520 + (i >= 4 ? 260 : 0), y = i < 4 ? 260 : 600; return k > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k}) rotate(${(i % 2 ? 2 : -2) * k})`} opacity={k}>
      <rect x={-200} y={-120} width={400} height={240} rx={14} fill="#f4ecd8" stroke={PK} strokeWidth={OL} />
      <circle cx={0} cy={-30} r={62} fill={['#c8402a', '#3a6ab0', '#5a8a4a', '#e8b030', '#7a4a9a', '#2a8a8a', '#3a3a6a'][i]} stroke={PK} strokeWidth={DL + 1} />
      <text x={0} y={-8} textAnchor="middle" fontSize={64} fill="#fff" fontFamily="'Inter', sans-serif" fontWeight={700}>{icon.length > 1 ? ['G', 'L', 'S', '123', '△', '♫', '★'][i] : icon}</text>
      <text x={0} y={84} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={56} fill="#2a1e18">{name}</text>
      <Cue f={f} at={at[i]} name={['pop_a', 'pop_b', 'pop_c'][i % 3]} vol={0.1} />
    </g> : null; })}
  </g>
);

/* свиток: LECTIO = reading */
export const Lectio: React.FC<{f: number; k2: number}> = ({f, k2}) => (
  <g>
    <rect width={1920} height={1080} fill="#7a5236" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M -20 ${i * 124} H 1940`} stroke={PK} strokeWidth={DL} />)}
    <Glow id="lcg" x={960} y={540} r={700} k={0.25} c="#ffe0a0" f={f} />
    <g transform="translate(960 540) rotate(-2)">
      <rect x={-620} y={-260} width={1240} height={520} fill="#efe2c2" stroke={PK} strokeWidth={OL} />
      {[-640, 640].map((x) => <g key={x}><rect x={x - 30} y={-300} width={60} height={600} rx={30} fill="#c8a870" stroke={PK} strokeWidth={OL - 1} /><circle cx={x} cy={-300} r={26} fill="#8a6a44" stroke={PK} strokeWidth={DL} /><circle cx={x} cy={300} r={26} fill="#8a6a44" stroke={PK} strokeWidth={DL} /></g>)}
      <text x={0} y={-40} textAnchor="middle" fontFamily="'UnifrakturMaguntia', serif" fontSize={170} fill="#3a2418">Lectio</text>
      <text x={0} y={150} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={110} fill="#8a2a1a" opacity={k2}>= reading</text>
    </g>
  </g>
);

export const LOOKS2: Record<string, PepLook> = {st: {...PL.student, hat: 'none'}, st2: PL.student2, st3: {...PL.student, hair: '#d8b070', cloth: '#2a3a2e', hat: 'none'}};
