// 27.11 — вставки крупным планом для насыщенного монтажа: перо пишет рукопись, учебник с разными главами,
// карта озера с Теночтитланом, лента времени, на которую съезжаются коробки.
import React from 'react';
import {interpolate, random} from 'remotion';
import {PK} from '../pep';
import {OL, DL, dk, lt, mx, Glow} from '../pb';
import {Cue, ease01} from '../kit';
import {Castle, Pyramid, Pagoda} from './pbscenes';

const R = (s: string) => random(s);
const cl = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
const HAND = "'Caveat', cursive";

const Desk: React.FC = () => (
  <g><rect width={1920} height={1080} fill="#7a5236" />{Array.from({length: 9}, (_, i) => <g key={i}><path d={`M -20 ${i * 124} H 1940`} stroke={PK} strokeWidth={DL} />{Array.from({length: 3}, (_, k) => <path key={k} d={`M ${R(`dg${i}${k}`) * 1700} ${i * 124 + 30 + k * 28} q 80 -8 160 0 t 160 0`} stroke={dk('#7a5236', 0.2)} strokeWidth={2.5} fill="none" />)}</g>)}</g>
);

/* перо пишет строки на пергаменте при свече */
export const InsertQuill: React.FC<{f: number; len: number}> = ({f, len}) => {
  const lines = 7, per = Math.max(6, (len - 10) / lines);
  const li = Math.min(lines - 1, Math.floor((f - 4) / per)), lt0 = ((f - 4) % per) / per;
  const qx = 620 + Math.max(0, Math.min(1, lt0)) * 640, qy = 330 + Math.max(0, li) * 70;
  return <g>
    <Desk />
    <Glow id="iqc" x={1600} y={300} r={700} k={0.35} c="#ffd08a" f={f} />
    <g transform="rotate(-3 960 540)">
      <rect x={520} y={150} width={880} height={820} rx={10} fill="#efe2c2" stroke={PK} strokeWidth={OL} />
      <rect x={520} y={150} width={880} height={820} rx={10} fill="none" stroke={dk('#efe2c2', 0.2)} strokeWidth={22} opacity={0.4} />
      <rect x={580} y={200} width={90} height={90} fill="#8a2e2a" stroke={PK} strokeWidth={DL} />
      <text x={625} y={268} textAnchor="middle" fontFamily="'UnifrakturMaguntia', serif" fontSize={78} fill="#f0d890">G</text>
      <text x={700} y={262} fontFamily={HAND} fontWeight={700} fontSize={56} fill="#3a2418">rammatica</text>
      {Array.from({length: lines}, (_, i) => { const k = i < li ? 1 : i === li ? Math.max(0, Math.min(1, lt0)) : 0; const w = 640 - (i % 3) * 60; return <path key={i} d={`M 620 ${330 + i * 70} q 40 -10 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} stroke="#3a2a22" strokeWidth={4} fill="none" strokeDasharray={`${w * k} 2000`} />; })}
    </g>
    {/* рука с пером */}
    <g transform={`translate(${qx} ${qy + Math.sin(f / 1.6) * 3}) rotate(-28)`}>
      <path d="M 0 0 C 30 -90 80 -200 150 -300 C 110 -190 60 -90 6 4 Z" fill="#f6f0e2" stroke={PK} strokeWidth={DL} />
      <path d="M 4 0 L 140 -290" stroke={PK} strokeWidth={2} />
      <circle cx={30} cy={-60} r={26} fill="#f0d2b2" stroke={PK} strokeWidth={DL + 1} />
      <path d="M 40 -70 L 260 -40" stroke={PK} strokeWidth={60} strokeLinecap="round" /><path d="M 40 -70 L 260 -40" stroke="#2c2a3c" strokeWidth={46} strokeLinecap="round" />
    </g>
    <g transform="translate(1600 830)"><ellipse cx={0} cy={0} rx={90} ry={80} fill="#2a2630" stroke={PK} strokeWidth={OL} /><ellipse cx={0} cy={-10} rx={40} ry={34} fill="#0e0c12" /></g>
    <g transform="translate(300 330)"><circle r={110} fill="#c8b890" stroke={PK} strokeWidth={OL} /><circle r={56} fill="#f2ead2" stroke={PK} strokeWidth={DL} /><ellipse cx={0} cy={-6} rx={16} ry={24 + Math.sin(f / 2) * 3} fill="#ffcc50" stroke={PK} strokeWidth={2} /><Glow id="iqf" x={0} y={-6} r={260} k={0.5} f={f} /></g>
    {Array.from({length: Math.max(1, Math.floor(len / 24))}, (_, i) => <Cue key={i} f={f} at={6 + i * 24} name="scribble" vol={0.06} />)}
  </g>;
};

/* учебник: две отдельные главы — Европа и Америка; страница перелистывается */
export const InsertTextbook: React.FC<{f: number; len: number}> = ({f, len}) => {
  const flip = cl(f, len * 0.45, len * 0.45 + 10);
  return <g>
    <Desk />
    <g transform="translate(960 560) rotate(2)">
      <rect x={-760} y={-400} width={1520} height={820} rx={20} fill="#2a4a6a" stroke={PK} strokeWidth={OL + 2} />
      <path d="M -730 -380 Q -360 -410 0 -370 L 0 400 Q -360 370 -730 400 Z" fill="#f6efe0" stroke={PK} strokeWidth={OL} />
      <path d="M 730 -380 Q 360 -410 0 -370 L 0 400 Q 360 370 730 400 Z" fill="#f2eadb" stroke={PK} strokeWidth={OL} />
      <text x={-365} y={-270} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={72} fill="#8a2a1a">Chapter 4: EUROPE</text>
      <rect x={-560} y={-200} width={390} height={250} fill="#d8e4ec" stroke={PK} strokeWidth={DL + 1} /><g transform="translate(-365 30) scale(1.2)"><Castle /></g>
      {Array.from({length: 5}, (_, i) => <path key={i} d={`M -620 ${110 + i * 46} H ${-110 - (i % 2) * 60}`} stroke="#8a7a6a" strokeWidth={6} />)}
      {/* правая страница: Америка, переворачивается из «другой главы» */}
      <g transform={`scale(${Math.max(0.02, flip < 0.5 ? 1 - 2 * flip : 2 * flip - 1)} 1)`}>
        <text x={365} y={-270} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={72} fill="#2a6a3a">{flip < 0.5 ? 'Chapter 4: EUROPE' : 'Chapter 11: AMERICAS'}</text>
        <rect x={170} y={-200} width={390} height={250} fill="#f4e4c0" stroke={PK} strokeWidth={DL + 1} />
        <g transform="translate(365 30) scale(1.1)">{flip < 0.5 ? <Castle /> : <Pyramid />}</g>
        {Array.from({length: 5}, (_, i) => <path key={i} d={`M 110 ${110 + i * 46} H ${620 - (i % 2) * 60}`} stroke="#8a7a6a" strokeWidth={6} />)}
      </g>
      <path d="M 0 -370 V 400" stroke={dk('#f2eadb', 0.3)} strokeWidth={8} />
      <path d="M 0 -370 V 400" stroke={PK} strokeWidth={3} />
    </g>
    <Cue f={f} at={Math.round(len * 0.45)} name="card" vol={0.12} />
  </g>;
};

/* карта озера: берега, город на острове пульсирует, дамбы прорисовываются */
export const InsertMap: React.FC<{f: number; len: number}> = ({f, len}) => {
  const d = cl(f, 6, len - 6);
  const pulse = 1 + 0.15 * Math.sin(f / 4);
  return <g>
    <Desk />
    <g transform="translate(960 545) rotate(-2)">
      <path d="M -820 -440 L 820 -450 L 840 450 L -830 460 Z" fill="#ecdcb4" stroke={PK} strokeWidth={OL} />
      <path d="M -820 -440 L 820 -450 L 840 450 L -830 460 Z" fill="none" stroke="#c8a870" strokeWidth={26} opacity={0.35} />
      {/* озеро */}
      <path d="M -520 -260 C -300 -360 200 -340 420 -220 C 580 -120 560 120 360 240 C 120 360 -300 340 -480 200 C -640 80 -660 -160 -520 -260 Z" fill="#9cc4d8" stroke={PK} strokeWidth={OL - 1} />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${-400 + R(`mw${i}`) * 760} ${-200 + R(`mh${i}`) * 400} q 16 -6 32 0`} stroke="#6aa0bc" strokeWidth={3} fill="none" />)}
      {/* горы по краям */}
      {[[-700, -300], [-650, 280], [640, -320], [700, 260]].map(([x, y], i) => <path key={i} d={`M ${x - 70} ${y + 40} L ${x} ${y - 50} L ${x + 70} ${y + 40} Z`} fill="#b8a07a" stroke={PK} strokeWidth={DL} />)}
      {/* дамбы прорисовываются */}
      {[`M 0 0 L -480 -40`, `M 0 0 L 40 300`, `M 0 0 L 300 -200`].map((p, i) => <path key={i} d={p} stroke="#8a6a44" strokeWidth={14} strokeDasharray={`${560 * Math.min(1, d * 1.6 - i * 0.2)} 2000`} strokeLinecap="round" />)}
      <circle cx={0} cy={0} r={70 * pulse} fill="#c8402a" opacity={0.18} />
      <path d="M -50 -30 L 50 -30 L 60 30 L -60 30 Z" fill="#e8d8b8" stroke={PK} strokeWidth={DL + 1} />
      <path d="M -16 -30 L -12 -60 L 12 -60 L 16 -30 Z" fill="#c8402a" stroke={PK} strokeWidth={DL} />
      <text x={0} y={100} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={64} fill="#8a2a1a" opacity={cl(f, 8, 16)}>Tenochtitlan</text>
      <text x={-560} y={-360} fontFamily={HAND} fontWeight={700} fontSize={48} fill="#5a4a3a">Lake Texcoco</text>
      <g transform="translate(640 330)"><circle r={60} fill="none" stroke={PK} strokeWidth={DL} /><path d="M 0 -70 L 12 0 L 0 70 L -12 0 Z" fill="#c8402a" stroke={PK} strokeWidth={2} /><text x={0} y={-80} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={32} fill={PK}>N</text></g>
    </g>
    <Cue f={f} at={8} name="pencil" vol={0.1} />
  </g>;
};

/* лента времени: три коробки съезжаются и встают по датам */
export const InsertLineup: React.FC<{f: number; len: number}> = ({f, len}) => {
  const X = (y: number) => 260 + ((y - 1000) / 600) * 1400;
  const items: [number, string, React.ReactNode, string][] = [[1096, 'Oxford', <Castle key="c" />, '#8a2a1a'], [1325, 'Tenochtitlan', <Pyramid key="p" />, '#2a6a8a'], [1428, 'Aztec Empire', <Pagoda key="g" />, '#2a8a5a']];
  return <g>
    <rect width={1920} height={1080} fill="#d8ccb0" />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M 0 ${i * 96} H 1920`} stroke={dk('#d8ccb0', 0.08)} strokeWidth={2} />)}
    <rect x={200} y={700} width={1520} height={60} rx={30} fill="#c8a870" stroke={PK} strokeWidth={OL} />
    {Array.from({length: 7}, (_, i) => { const y = 1000 + i * 100; return <g key={i}><path d={`M ${X(y)} 690 V 770`} stroke={PK} strokeWidth={4} /><text x={X(y)} y={830} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={40} fill="#4a3a2a">{y}</text></g>; })}
    {items.map(([y, lb, icon, c], i) => { const k = ease01(f, 2 + i * 5, 11 + i * 5); const x = X(y), yy = interpolate(k, [0, 1], [-200, 560]); return <g key={i}>
      <g transform={`translate(${x} ${yy})`}>
        <rect x={-90} y={-120} width={180} height={120} fill="#c8a070" stroke={PK} strokeWidth={DL + 1} />
        <g transform="translate(0 -120) scale(0.55)">{icon}</g>
        <rect x={-70} y={-80} width={140} height={44} rx={4} fill="#f4ecd8" stroke={PK} strokeWidth={DL - 1} />
        <text x={0} y={-48} textAnchor="middle" fontFamily={HAND} fontWeight={700} fontSize={30} fill={c}>{lb}</text>
      </g>
      {k > 0.95 && <><path d={`M ${x} 580 V 700`} stroke={c} strokeWidth={6} strokeDasharray="10 8" /><circle cx={x} cy={730} r={16} fill={c} stroke={PK} strokeWidth={DL} /></>}
      <Cue f={f} at={11 + i * 5} name="thud" vol={0.1} />
    </g>; })}
  </g>;
};
