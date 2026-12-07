// Звери ледникового периода и прочие в той же рисовке (22.11). Все смотрят вправо, земля y=0.
import React from 'react';
import {random} from 'remotion';
import {INK, SW, Eye} from './HepuTest';

export type Beast = 'rhino' | 'deer' | 'lion' | 'horse' | 'moose' | 'elephant';

type Cfg = {
  fur: string; sh: string; lt: string;
  bodyRx: number; bodyRy: number; bodyY: number;
  legW: number; legTop: number; legX: [number, number, number, number];
  hair?: boolean;
};

const CFG: Record<Beast, Cfg> = {
  rhino: {fur: '#8a5f3c', sh: '#5f3f26', lt: '#a97a52', bodyRx: 165, bodyRy: 88, bodyY: -165, legW: 50, legTop: -120, legX: [-110, -60, 70, 120], hair: true},
  deer: {fur: '#a8743f', sh: '#7a5029', lt: '#c99560', bodyRx: 125, bodyRy: 58, bodyY: -230, legW: 26, legTop: -200, legX: [-90, -60, 70, 100]},
  lion: {fur: '#d8a860', sh: '#a87a3c', lt: '#ecc685', bodyRx: 130, bodyRy: 55, bodyY: -150, legW: 34, legTop: -130, legX: [-95, -65, 70, 100]},
  horse: {fur: '#b07a45', sh: '#7f5328', lt: '#cc9862', bodyRx: 120, bodyRy: 60, bodyY: -200, legW: 28, legTop: -170, legX: [-85, -55, 65, 95]},
  moose: {fur: '#5b3a24', sh: '#3d2616', lt: '#7a5236', bodyRx: 140, bodyRy: 70, bodyY: -260, legW: 30, legTop: -220, legX: [-100, -70, 75, 110]},
  elephant: {fur: '#8f969c', sh: '#6c7278', lt: '#aab1b6', bodyRx: 175, bodyRy: 115, bodyY: -290, legW: 62, legTop: -220, legX: [-120, -70, 80, 130]},
};

const Leg: React.FC<{x: number; top: number; w: number; fill: string; lift: number; hoof?: string}> = ({x, top, w, fill, lift, hoof}) => (
  <g transform={`translate(0 ${-lift})`}>
    <path d={`M ${x - w / 2} ${top} L ${x - w / 2 + 3} -8 Q ${x} 4 ${x + w / 2 - 3} -8 L ${x + w / 2} ${top} Z`} fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {hoof && <path d={`M ${x - w / 2 + 2} -18 L ${x + w / 2 - 2} -18 L ${x + w / 2 - 3} -6 Q ${x} 4 ${x - w / 2 + 3} -6 Z`} fill={hoof} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
  </g>
);

export const Animal: React.FC<{kind: Beast; id: string; f: number; walk?: boolean; look?: number; scared?: number; happy?: number}> = ({kind, id, f, walk, look = 0, scared = 0, happy = 0}) => {
  const c = CFG[kind];
  const ph = f / 4.2;
  const st = walk ? Math.sin(ph) : 0;
  const bob = walk ? -Math.abs(Math.sin(ph)) * 5 : Math.sin(f / 14) * 2;
  const hoof = kind === 'horse' || kind === 'deer' || kind === 'moose' ? '#3a2416' : undefined;
  const lift = (i: number) => Math.max(0, (i % 2 ? 1 : -1) * st) * 16;
  const body = `M ${-c.bodyRx} ${c.bodyY} C ${-c.bodyRx} ${c.bodyY - c.bodyRy * 1.3} ${c.bodyRx} ${c.bodyY - c.bodyRy * 1.3} ${c.bodyRx} ${c.bodyY} C ${c.bodyRx} ${c.bodyY + c.bodyRy * 1.2} ${-c.bodyRx} ${c.bodyY + c.bodyRy * 1.2} ${-c.bodyRx} ${c.bodyY} Z`;
  const fx = c.bodyRx, fy = c.bodyY;
  const eyeR = 13 * (1 + scared * 0.5);
  const lid = scared > 0.1 ? 0 : 0.3 - happy * 0.15;
  let head: React.ReactNode = null;
  let extra: React.ReactNode = null;
  let tail: React.ReactNode = null;
  if (kind === 'rhino') {
    head = (<g>
      <path d={`M ${fx - 30} ${fy - 60} C ${fx + 40} ${fy - 90} ${fx + 120} ${fy - 30} ${fx + 140} ${fy + 30} C ${fx + 120} ${fy + 60} ${fx + 40} ${fy + 60} ${fx - 20} ${fy + 40} Z`} fill={c.fur} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M ${fx + 110} ${fy + 10} C ${fx + 130} ${fy - 60} ${fx + 170} ${fy - 110} ${fx + 200} ${fy - 130} C ${fx + 180} ${fy - 80} ${fx + 160} ${fy - 20} ${fx + 140} ${fy + 20} Z`} fill="#d9c9a2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M ${fx + 70} ${fy - 30} C ${fx + 80} ${fy - 60} ${fx + 95} ${fy - 80} ${fx + 105} ${fy - 86} C ${fx + 100} ${fy - 60} ${fx + 95} ${fy - 40} ${fx + 90} ${fy - 24} Z`} fill="#d9c9a2" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={fx + 10} cy={fy - 66} rx={16} ry={24} fill={c.sh} stroke={INK} strokeWidth={5} />
      <Eye id={`${id}e`} cx={fx + 60} cy={fy - 10} r={eyeR} lid={lid} px={4 + look} py={0} pr={4} lidFill={c.fur} sw={5} />
    </g>);
  } else if (kind === 'lion') {
    head = (<g>
      <circle cx={fx + 40} cy={fy - 50} r={62} fill={c.fur} stroke={INK} strokeWidth={SW} />
      <ellipse cx={fx + 4} cy={fy - 104} rx={16} ry={14} fill={c.sh} stroke={INK} strokeWidth={5} />
      <path d={`M ${fx + 60} ${fy - 30} C ${fx + 100} ${fy - 40} ${fx + 120} ${fy - 20} ${fx + 110} ${fy} C ${fx + 90} ${fy + 14} ${fx + 60} ${fy + 6} ${fx + 50} ${fy - 6} Z`} fill={c.lt} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={fx + 112} cy={fy - 26} rx={10} ry={8} fill={INK} />
      <Eye id={`${id}e`} cx={fx + 60} cy={fy - 70} r={eyeR} lid={lid} px={4 + look} py={0} pr={4} lidFill={c.fur} sw={5} />
      <path d={`M ${fx + 80} ${fy + 2} q 10 8 22 0`} fill="none" stroke={INK} strokeWidth={4} />
    </g>);
    tail = <path d={`M ${-c.bodyRx + 10} ${fy - 20} C ${-c.bodyRx - 60} ${fy - 10} ${-c.bodyRx - 70} ${fy + 60} ${-c.bodyRx - 40 + Math.sin(f / 6) * 8} ${fy + 80}`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />;
  } else if (kind === 'elephant') {
    head = (<g>
      <path d={`M ${fx - 40} ${fy - 100} C ${fx + 20} ${fy - 170} ${fx + 120} ${fy - 140} ${fx + 120} ${fy - 60} C ${fx + 122} ${fy - 20} ${fx + 100} ${fy + 10} ${fx + 70} ${fy + 20} C ${fx + 20} ${fy + 30} ${fx - 40} ${fy} ${fx - 40} ${fy - 100} Z`} fill={c.fur} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M ${fx + 100} ${fy - 30} C ${fx + 150} ${fy + 20} ${fx + 150} ${fy + 120} ${fx + 130} ${fy + 200}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" />
      <path d={`M ${fx + 100} ${fy - 30} C ${fx + 150} ${fy + 20} ${fx + 150} ${fy + 120} ${fx + 130} ${fy + 200}`} fill="none" stroke={c.fur} strokeWidth={36} strokeLinecap="round" />
      <path d={`M ${fx + 70} ${fy + 10} C ${fx + 110} ${fy + 40} ${fx + 150} ${fy + 30} ${fx + 170} ${fy}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${fx + 70} ${fy + 10} C ${fx + 110} ${fy + 40} ${fx + 150} ${fy + 30} ${fx + 170} ${fy}`} fill="none" stroke="#f4e6c4" strokeWidth={12} strokeLinecap="round" />
      <path d={`M ${fx - 10} ${fy - 120} C ${fx - 90} ${fy - 130} ${fx - 110} ${fy - 10} ${fx - 70} ${fy + 50} C ${fx - 40} ${fy + 60} ${fx} ${fy + 20} ${fx + 10} ${fy - 30} Z`} fill={c.sh} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <Eye id={`${id}e`} cx={fx + 60} cy={fy - 80} r={eyeR + 3} lid={lid} px={4 + look} py={0} pr={5} lidFill={c.fur} sw={5} />
    </g>);
    tail = <path d={`M ${-c.bodyRx + 6} ${fy - 30} C ${-c.bodyRx - 30} ${fy} ${-c.bodyRx - 30 + Math.sin(f / 7) * 6} ${fy + 60} ${-c.bodyRx - 26} ${fy + 90}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />;
  } else {
    // лошадь / олень / лось: шея и вытянутая морда
    const nx = fx - 20, ny = fy - 20;
    const hx = fx + (kind === 'moose' ? 70 : 90), hy = fy - (kind === 'moose' ? 120 : 150);
    const neck = `M ${nx - 10} ${ny + 10} C ${nx + 20} ${ny - 40} ${hx - 30} ${hy + 10} ${hx} ${hy + 10}`;
    head = (<g>
      <path d={neck} fill="none" stroke={INK} strokeWidth={kind === 'moose' ? 84 : 72} strokeLinecap="round" />
      <path d={neck} fill="none" stroke={c.fur} strokeWidth={kind === 'moose' ? 70 : 58} strokeLinecap="round" />
      {kind === 'horse' && <path d={`M ${nx - 26} ${ny - 16} C ${nx} ${ny - 70} ${hx - 50} ${hy - 30} ${hx - 14} ${hy - 26}`} fill="none" stroke="#3a2416" strokeWidth={22} strokeLinecap="round" />}
      <path d={`M ${hx - 30} ${hy - 30} C ${hx + 20} ${hy - 50} ${hx + 110} ${hy - 10} ${hx + 120} ${hy + 30} C ${hx + 124} ${hy + 60} ${hx + 90} ${hy + 64} ${hx + 60} ${hy + 50} C ${hx + 20} ${hy + 40} ${hx - 30} ${hy + 30} ${hx - 30} ${hy - 30} Z`} fill={c.fur} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {kind === 'moose' && <path d={`M ${hx + 70} ${hy + 10} C ${hx + 130} ${hy} ${hx + 140} ${hy + 50} ${hx + 110} ${hy + 64} C ${hx + 90} ${hy + 70} ${hx + 70} ${hy + 50} ${hx + 70} ${hy + 10} Z`} fill={c.lt} stroke={INK} strokeWidth={5} />}
      {kind === 'moose' && <path d={`M ${hx + 10} ${hy + 40} C ${hx} ${hy + 90} ${hx + 30} ${hy + 110} ${hx + 40} ${hy + 60}`} fill={c.sh} stroke={INK} strokeWidth={5} />}
      <ellipse cx={hx + 108} cy={hy + 32} rx={7} ry={5} fill={INK} />
      <path d={`M ${hx - 10} ${hy - 30} L ${hx - 2} ${hy - 66} L ${hx + 16} ${hy - 34} Z`} fill={c.sh} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <Eye id={`${id}e`} cx={hx + 30} cy={hy - 4} r={eyeR} lid={lid} px={4 + look} py={0} pr={4} lidFill={c.fur} sw={5} />
      {happy > 0.1 && <path d={`M ${hx + 70} ${hy + 50} q 20 12 40 -4`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />}
    </g>);
    if (kind === 'horse') {
      tail = <path d={`M ${-c.bodyRx + 6} ${fy - 30} C ${-c.bodyRx - 60} ${fy - 10} ${-c.bodyRx - 50 + Math.sin(f / 6) * 10} ${fy + 60} ${-c.bodyRx - 40} ${fy + 100}`} fill="none" stroke="#3a2416" strokeWidth={26} strokeLinecap="round" />;
    }
    if (kind === 'deer' || kind === 'moose') {
      const ax = hx + (kind === 'moose' ? 0 : 0), ay = hy - 40, big = kind === 'deer' ? 1.6 : 1;
      const antler = (dir: number) => `M ${ax} ${ay} C ${ax + dir * 40 * big} ${ay - 40 * big} ${ax + dir * 70 * big} ${ay - 60 * big} ${ax + dir * 120 * big} ${ay - 90 * big} L ${ax + dir * 130 * big} ${ay - 130 * big} L ${ax + dir * 105 * big} ${ay - 110 * big} L ${ax + dir * 90 * big} ${ay - 140 * big} L ${ax + dir * 70 * big} ${ay - 100 * big} L ${ax + dir * 50 * big} ${ay - 120 * big} L ${ax + dir * 40 * big} ${ay - 76 * big} C ${ax + dir * 20 * big} ${ay - 50 * big} ${ax + dir * 10 * big} ${ay - 20 * big} ${ax} ${ay} Z`;
      extra = <g fill="#e6d3a8" stroke={INK} strokeWidth={SW} strokeLinejoin="round"><path d={antler(-1)} fill="#cdb98c" /><path d={antler(1)} /></g>;
      tail = <path d={`M ${-c.bodyRx + 4} ${fy - 30} l -24 16`} stroke={INK} strokeWidth={14} strokeLinecap="round" />;
    }
  }
  // шерсть-бахрома у носорога
  let fringe = '';
  if (c.hair) {
    for (let i = 0; i <= 12; i++) fringe += ` L ${(-c.bodyRx + (2 * c.bodyRx * i) / 12).toFixed(0)} ${(fy + c.bodyRy * 0.9 + (i % 2 ? 26 + random(`${id}r${i}`) * 14 : 0)).toFixed(0)}`;
  }
  return (
    <g transform={`translate(0 ${bob})`}>
      <ellipse cx={0} cy={4 - bob} rx={c.bodyRx * 1.2} ry={20} fill="#000" opacity={0.16} />
      {tail}
      <Leg x={c.legX[0]} top={c.legTop} w={c.legW} fill={c.sh} lift={lift(0)} hoof={hoof} />
      <Leg x={c.legX[2]} top={c.legTop} w={c.legW} fill={c.sh} lift={lift(1)} hoof={hoof} />
      <Leg x={c.legX[1]} top={c.legTop} w={c.legW} fill={c.fur} lift={lift(1)} hoof={hoof} />
      <Leg x={c.legX[3]} top={c.legTop} w={c.legW} fill={c.fur} lift={lift(0)} hoof={hoof} />
      {kind === 'moose' && <path d={`M ${c.bodyRx - 80} ${fy - c.bodyRy} C ${c.bodyRx - 40} ${fy - c.bodyRy - 60} ${c.bodyRx} ${fy - c.bodyRy - 40} ${c.bodyRx + 10} ${fy - c.bodyRy + 10} Z`} fill={c.fur} stroke={INK} strokeWidth={SW} />}
      <defs><clipPath id={`${id}bc`}><path d={body} /></clipPath></defs>
      <path d={body} fill={c.fur} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g clipPath={`url(#${id}bc)`}>
        <ellipse cx={-c.bodyRx * 0.1} cy={fy + c.bodyRy * 1.05} rx={c.bodyRx * 1.2} ry={c.bodyRy * 0.6} fill={c.sh} />
        <ellipse cx={-c.bodyRx * 0.15} cy={fy - c.bodyRy * 0.85} rx={c.bodyRx * 0.6} ry={c.bodyRy * 0.18} fill={c.lt} />
      </g>
      {c.hair && <path d={`M ${-c.bodyRx} ${fy + c.bodyRy * 0.9}${fringe} L ${c.bodyRx} ${fy} L ${-c.bodyRx} ${fy} Z`} fill={c.fur} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
      <path d={body} fill="none" stroke={INK} strokeWidth={SW} />
      {extra}
      {head}
    </g>
  );
};

// шерстистая мышь из лаборатории
export const WoollyMouse: React.FC<{f: number}> = ({f}) => {
  const b = Math.sin(f / 6) * 3;
  let fur = '';
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI + (Math.PI * i) / 14;
    const r = i % 2 ? 128 : 104;
    fur += `${i ? ' L' : 'M'} ${(Math.cos(a) * r * 1.3).toFixed(0)} ${(Math.sin(a) * r * 0.9 - 10).toFixed(0)}`;
  }
  return (
    <g transform={`translate(0 ${b})`}>
      <ellipse cx={0} cy={6} rx={170} ry={18} fill="#000" opacity={0.15} />
      <path d={`M -150 -20 C -230 -10 -260 40 -200 60`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <path d={`M -150 -20 C -230 -10 -260 40 -200 60`} fill="none" stroke="#e7a7a0" strokeWidth={6} strokeLinecap="round" />
      <path d={`${fur} L 150 0 L -150 0 Z`} fill="#e0954a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {Array.from({length: 10}, (_, i) => <path key={i} d={`M ${-110 + i * 22} ${-70 + (i % 3) * 16} q 8 14 0 28`} fill="none" stroke="#b56a28" strokeWidth={5} strokeLinecap="round" />)}
      <ellipse cx={-60} cy={2} rx={16} ry={10} fill="#e7a7a0" stroke={INK} strokeWidth={5} /><ellipse cx={60} cy={2} rx={16} ry={10} fill="#e7a7a0" stroke={INK} strokeWidth={5} />
      <circle cx={128} cy={-98} r={36} fill="#e7a7a0" stroke={INK} strokeWidth={SW} />
      <path d="M 120 -50 C 160 -110 230 -80 220 -40 C 210 -16 150 -10 120 -50 Z" fill="#e0954a" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <circle cx={222} cy={-42} r={9} fill="#e7a7a0" stroke={INK} strokeWidth={4} />
      <Eye id="mouseE" cx={178} cy={-72} r={16} lid={0.15} px={3} py={0} pr={6} lidFill="#e0954a" sw={5} />
      <path d="M 210 -30 l 40 -10 M 210 -26 l 40 4" stroke={INK} strokeWidth={3} />
    </g>
  );
};
