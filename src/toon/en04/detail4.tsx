// 27.11 — «проработанный мультяшный» стиль (отзыв: «слишком простой стиль, минимальная проработка»).
// Дома с кладкой/фахверком, черепицей по рядам, наличниками, ставнями, водостоками, вывесками; детальные фонари и мостовая.
// Люди остаются простыми (см. FaceCtx в en03/round.tsx).
import React from 'react';
import {random} from 'remotion';
import {mix} from '../en01/shots1';
import {Bloom} from '../fx';

const R = (s: string) => random(s);
export const shade = (c: string, k = 0.25) => mix(c, '#170f1c', k);
export const tint = (c: string, k = 0.2) => mix(c, '#fff3dc', k);
export const LINE = '#21161c';
const vary = (c: string, s: string, k = 0.12) => { const v = R(s); return v < 0.5 ? shade(c, (0.5 - v) * k * 2) : tint(c, (v - 0.5) * k * 2); };

/* ---------- окно ---------- */
export type WinKind = 'lattice' | 'pane' | 'arch';
export const DWin: React.FC<{id: string; x: number; y: number; w: number; h: number; wall: string; kind?: WinKind; night?: boolean; lit?: boolean; shutters?: string; stone?: boolean; curtain?: boolean}> = ({id, x, y, w, h, wall, kind = 'pane', night, lit, shutters, stone, curtain = true}) => {
  const x0 = x - w / 2, y0 = y - h / 2, wood = '#3e2a22';
  const top = kind === 'arch' ? w / 2 : 0;
  const glassD = kind === 'arch'
    ? `M ${x0 + 6} ${y0 + h - 6} L ${x0 + 6} ${y0 + top} A ${w / 2 - 6} ${w / 2 - 6} 0 0 1 ${x0 + w - 6} ${y0 + top} L ${x0 + w - 6} ${y0 + h - 6} Z`
    : `M ${x0 + 6} ${y0 + 6} H ${x0 + w - 6} V ${y0 + h - 6} H ${x0 + 6} Z`;
  const frameD = kind === 'arch'
    ? `M ${x0} ${y0 + h} L ${x0} ${y0 + top} A ${w / 2} ${w / 2} 0 0 1 ${x0 + w} ${y0 + top} L ${x0 + w} ${y0 + h} Z`
    : `M ${x0} ${y0} H ${x0 + w} V ${y0 + h} H ${x0} Z`;
  const stoneC = mix(wall, '#d8ccb4', 0.55);
  return (
    <g>
      <defs>
        {lit ? <radialGradient id={`${id}gl`} cx="0.5" cy="0.62" r="0.75"><stop offset="0" stopColor="#ffe6a8" /><stop offset="0.55" stopColor="#f2b45a" /><stop offset="1" stopColor="#b8642e" /></radialGradient>
          : night ? <linearGradient id={`${id}gl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2e3450" /><stop offset="1" stopColor="#151827" /></linearGradient>
            : <linearGradient id={`${id}gl`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#b6cad4" /><stop offset="0.5" stopColor="#6e8496" /><stop offset="1" stopColor="#3c4656" /></linearGradient>}
        <clipPath id={`${id}cp`}><path d={glassD} /></clipPath>
      </defs>
      {/* ставни */}
      {shutters && [-1, 1].map((sd) => {
        const sx = sd < 0 ? x0 - w * 0.52 - 4 : x0 + w + 4, sw = w * 0.52;
        return <g key={sd}>
          <rect x={sx} y={y0 + top * 0.6} width={sw} height={h - top * 0.6} fill={shutters} stroke={LINE} strokeWidth={3} />
          {[0.33, 0.66].map((u) => <line key={u} x1={sx + sw * u} y1={y0 + top * 0.6 + 3} x2={sx + sw * u} y2={y0 + h - 3} stroke={shade(shutters, 0.3)} strokeWidth={2} />)}
          <path d={`M ${sx + 4} ${y0 + h * 0.28} H ${sx + sw - 4} M ${sx + 4} ${y0 + h * 0.78} H ${sx + sw - 4} M ${sx + 4} ${y0 + h * 0.78} L ${sx + sw - 4} ${y0 + h * 0.28}`} stroke={shade(shutters, 0.35)} strokeWidth={5} fill="none" />
          <rect x={sx} y={y0 + top * 0.6} width={sw} height={6} fill={tint(shutters, 0.25)} opacity={0.6} />
          {[0.2, 0.8].map((u) => <rect key={u} x={sd < 0 ? sx + sw - 10 : sx} y={y0 + h * u - 3} width={10} height={6} fill="#1a1416" />)}
        </g>;
      })}
      {/* каменный наличник с замковым камнем */}
      {stone && <g>
        <path d={kind === 'arch' ? `M ${x0 - 14} ${y0 + h + 4} L ${x0 - 14} ${y0 + top} A ${w / 2 + 14} ${w / 2 + 14} 0 0 1 ${x0 + w + 14} ${y0 + top} L ${x0 + w + 14} ${y0 + h + 4} Z` : `M ${x0 - 12} ${y0 - 18} H ${x0 + w + 12} V ${y0 + h + 4} H ${x0 - 12} Z`} fill={stoneC} stroke={LINE} strokeWidth={3} />
        {kind !== 'arch' && <><path d={`M ${x0 - 12} ${y0 - 2} H ${x0 + w + 12}`} stroke={shade(stoneC, 0.3)} strokeWidth={2} /><path d={`M ${x - 10} ${y0 - 22} L ${x + 10} ${y0 - 22} L ${x + 7} ${y0 + 2} L ${x - 7} ${y0 + 2} Z`} fill={tint(stoneC, 0.15)} stroke={LINE} strokeWidth={2.5} /></>}
        {kind === 'arch' && <path d={`M ${x - 9} ${y0 - 16} L ${x + 9} ${y0 - 16} L ${x + 6} ${y0 + 6} L ${x - 6} ${y0 + 6} Z`} fill={tint(stoneC, 0.15)} stroke={LINE} strokeWidth={2.5} />}
        {[0.3, 0.62].map((u) => <path key={u} d={`M ${x0 - 12} ${y0 + h * u} h 12 M ${x0 + w} ${y0 + h * u} h 12`} stroke={shade(stoneC, 0.3)} strokeWidth={2} />)}
      </g>}
      {/* рама и стекло */}
      <path d={frameD} fill={wood} stroke={LINE} strokeWidth={3} />
      <path d={glassD} fill={`url(#${id}gl)`} />
      <g clipPath={`url(#${id}cp)`}>
        {lit && curtain && <>
          <path d={`M ${x0} ${y0} C ${x0 + w * 0.3} ${y0 + h * 0.2} ${x0 + w * 0.12} ${y0 + h * 0.7} ${x0 + w * 0.22} ${y0 + h}`} fill="none" stroke="#a8442e" strokeWidth={w * 0.32} opacity={0.75} />
          <path d={`M ${x0 + w} ${y0} C ${x0 + w * 0.7} ${y0 + h * 0.2} ${x0 + w * 0.88} ${y0 + h * 0.7} ${x0 + w * 0.78} ${y0 + h}`} fill="none" stroke="#a8442e" strokeWidth={w * 0.32} opacity={0.75} />
        </>}
        {lit && R(`${id}sh`) > 0.5 && <g opacity={0.55}>{Array.from({length: 4}, (_, i) => <rect key={i} x={x0 + w * 0.3 + i * w * 0.1} y={y0 + h * 0.62 - (i % 2) * 6} width={w * 0.08} height={h * 0.2 + (i % 2) * 6} fill="#6a3820" />)}<rect x={x0 + w * 0.25} y={y0 + h * 0.82} width={w * 0.5} height={4} fill="#5a2e1a" /></g>}
        {!lit && !night && <path d={`M ${x0 + w * 0.15} ${y0 + h} L ${x0 + w * 0.75} ${y0} L ${x0 + w * 0.95} ${y0} L ${x0 + w * 0.35} ${y0 + h} Z`} fill="#ffffff" opacity={0.16} />}
        {!lit && night && <path d={`M ${x0 + w * 0.2} ${y0 + h} L ${x0 + w * 0.7} ${y0} L ${x0 + w * 0.82} ${y0} L ${x0 + w * 0.32} ${y0 + h} Z`} fill="#8a94c8" opacity={0.12} />}
        {kind === 'lattice' && Array.from({length: Math.ceil((w + h) / 14) + 2}, (_, i) => <g key={i} stroke={lit ? '#5a3418' : '#1a1a24'} strokeWidth={1.6} opacity={0.75}>
          <line x1={x0 - h + i * 14} y1={y0 + h} x2={x0 + i * 14} y2={y0} /><line x1={x0 + i * 14} y1={y0 + h} x2={x0 - h + i * 14} y2={y0} />
        </g>)}
      </g>
      {kind !== 'lattice' && <path d={`M ${x} ${y0 + 4} V ${y0 + h - 4} M ${x0 + 4} ${y0 + top + (h - top) * 0.42} H ${x0 + w - 4}${kind === 'pane' ? ` M ${x0 + 4} ${y0 + h * 0.18} H ${x0 + w - 4}` : ''}`} stroke={wood} strokeWidth={5} />}
      {kind === 'lattice' && <path d={`M ${x} ${y0 + 4} V ${y0 + h - 4}`} stroke={wood} strokeWidth={6} />}
      {/* подоконник: блик сверху, тень снизу */}
      <rect x={x0 - 12} y={y0 + h} width={w + 24} height={11} fill={stone ? tint(stoneC, 0.1) : mix(wood, '#8a6a4a', 0.5)} stroke={LINE} strokeWidth={2.5} />
      <rect x={x0 - 10} y={y0 + h + 11} width={w + 20} height={10} fill="#000" opacity={0.22} />
      <rect x={x0 - 10} y={y0 + h + 1} width={w + 20} height={3} fill="#fff" opacity={0.25} />
    </g>
  );
};

/* ---------- дверь ---------- */
export const DDoor: React.FC<{id: string; x: number; y: number; w?: number; h?: number; wall: string; c?: string; night?: boolean; lamp?: boolean; f?: number}> = ({id, x, y, w = 74, h = 150, wall, c = '#5a3424', night, lamp, f = 0}) => {
  const x0 = x - w / 2, top = y - h;
  const stoneC = mix(wall, '#d0c4ac', 0.55);
  const d = `M ${x0} ${y} L ${x0} ${top + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x0 + w} ${top + w / 2} L ${x0 + w} ${y} Z`;
  return (
    <g>
      <path d={`M ${x0 - 16} ${y} L ${x0 - 16} ${top + w / 2} A ${w / 2 + 16} ${w / 2 + 16} 0 0 1 ${x0 + w + 16} ${top + w / 2} L ${x0 + w + 16} ${y} Z`} fill={stoneC} stroke={LINE} strokeWidth={3} />
      {Array.from({length: 7}, (_, i) => { const a = Math.PI * (1 + i / 6); const r0 = w / 2, r1 = w / 2 + 16, cx = x, cy = top + w / 2; return <line key={i} x1={cx + Math.cos(a) * r0} y1={cy + Math.sin(a) * r0} x2={cx + Math.cos(a) * r1} y2={cy + Math.sin(a) * r1} stroke={shade(stoneC, 0.3)} strokeWidth={2} />; })}
      <path d={d} fill={c} stroke={LINE} strokeWidth={3} />
      <defs><clipPath id={`${id}dc`}><path d={d} /></clipPath></defs>
      <g clipPath={`url(#${id}dc)`}>
        {Array.from({length: 4}, (_, i) => <line key={i} x1={x0 + (i + 1) * w / 5} y1={top} x2={x0 + (i + 1) * w / 5} y2={y} stroke={shade(c, 0.35)} strokeWidth={2.5} />)}
        {Array.from({length: 5}, (_, i) => <line key={`g${i}`} x1={x0 + 4 + i * w / 5} y1={top + 30 + R(`${id}g${i}`) * 40} x2={x0 + 6 + i * w / 5} y2={top + 70 + R(`${id}g${i}`) * 50} stroke={shade(c, 0.2)} strokeWidth={1.5} />)}
        <rect x={x0} y={top} width={w * 0.3} height={h} fill="#fff" opacity={0.07} />
        <rect x={x0 + w * 0.75} y={top} width={w * 0.25} height={h} fill="#000" opacity={0.15} />
      </g>
      {[0.36, 0.8].map((u) => <g key={u}><rect x={x0 - 2} y={top + h * u - 5} width={w * 0.7} height={10} fill="#2a2226" />{[0.15, 0.35, 0.55].map((v) => <circle key={v} cx={x0 + w * v} cy={top + h * u} r={2.4} fill="#8a8078" />)}</g>)}
      <circle cx={x0 + w * 0.78} cy={top + h * 0.58} r={8} fill="none" stroke="#2a2226" strokeWidth={4} />
      <rect x={x0 - 22} y={y - 4} width={w + 44} height={14} fill={mix(stoneC, '#8a8070', 0.3)} stroke={LINE} strokeWidth={2.5} />
      <rect x={x0 - 22} y={y - 4} width={w + 44} height={3} fill="#fff" opacity={0.25} />
      {lamp && <g>
        <path d={`M ${x0 + w + 26} ${top + 20} h 20 v 10`} stroke="#1e181c" strokeWidth={5} fill="none" />
        <path d={`M ${x0 + w + 36} ${top + 30} l 12 8 v 30 l -12 8 l -12 -8 v -30 Z`} fill={night ? '#ffd88a' : '#d8d0b8'} stroke="#1e181c" strokeWidth={3} />
        <path d={`M ${x0 + w + 36} ${top + 30} v 46`} stroke="#1e181c" strokeWidth={2} />
        {night && <Bloom id={`${id}dl`} x={x0 + w + 36} y={top + 52} r={170} c="#ffc878" k={0.5} f={f} flick={0.04} />}
      </g>}
    </g>
  );
};

/* ---------- кладка: камень, кирпич, штукатурка ---------- */
export const Masonry: React.FC<{id: string; x: number; y: number; w: number; h: number; c: string; kind: 'stone' | 'brick' | 'plaster'}> = ({id, x, y, w, h, c, kind}) => {
  const out: React.ReactNode[] = [];
  if (kind === 'plaster') {
    for (let i = 0; i < 9; i++) out.push(<ellipse key={`p${i}`} cx={x + R(`${id}px${i}`) * w} cy={y + R(`${id}py${i}`) * h} rx={20 + R(`${id}pr${i}`) * 40} ry={10 + R(`${id}pq${i}`) * 18} fill={shade(c, 0.12)} opacity={0.35} />);
    for (let i = 0; i < 4; i++) { const px = x + R(`${id}cx${i}`) * w, py = y + R(`${id}cy${i}`) * h; out.push(<g key={`b${i}`}>{[0, 1, 2].map((k) => <rect key={k} x={px + (k % 2) * 22} y={py + k * 12} width={20} height={10} fill={mix(c, '#a8624a', 0.35)} stroke={shade(c, 0.35)} strokeWidth={1.2} />)}</g>); }
    return <g>{out}</g>;
  }
  const rh = kind === 'brick' ? 16 : 32;
  for (let r = 0, yy = y + h - rh; yy > y - rh; r++, yy -= rh) {
    let xx = x - (r % 2 ? (kind === 'brick' ? 18 : 30) : 0);
    let k = 0;
    while (xx < x + w) {
      const bw = kind === 'brick' ? 36 : 48 + R(`${id}w${r}_${k}`) * 46;
      out.push(<rect key={`${r}_${k}`} x={xx + 1.5} y={yy + 1.5} width={bw - 3} height={rh - 3} rx={kind === 'brick' ? 1.5 : 5} fill={vary(c, `${id}c${r}_${k}`, kind === 'brick' ? 0.16 : 0.12)} />);
      if (kind === 'stone') out.push(<path key={`h${r}_${k}`} d={`M ${xx + 4} ${yy + 4} h ${bw - 10}`} stroke="#fff" strokeWidth={2} opacity={0.18} />);
      xx += bw; k++;
    }
  }
  return <g>
    <defs><clipPath id={`${id}mc`}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <g clipPath={`url(#${id}mc)`}>
      <rect x={x} y={y} width={w} height={h} fill={shade(c, kind === 'brick' ? 0.32 : 0.28)} />
      {out}
    </g>
  </g>;
};

/* ---------- крыша: черепица/сланец рядами, мох, конёк, слуховое окно ---------- */
export const Tiles: React.FC<{id: string; x0: number; x1: number; yTop: number; yBot: number; c: string; slate?: boolean}> = ({id, x0, x1, yTop, yBot, c, slate}) => {
  const rows: React.ReactNode[] = [];
  const rh = slate ? 16 : 20, tw = slate ? 30 : 26;
  for (let r = 0, yy = yBot - rh; yy > yTop - rh; r++, yy -= rh) {
    rows.push(<rect key={`s${r}`} x={x0} y={yy + rh - 4} width={x1 - x0} height={5} fill="#000" opacity={0.25} />);
    for (let xx = x0 - (r % 2) * tw / 2, k = 0; xx < x1; xx += tw, k++) {
      const col = vary(c, `${id}t${r}_${k}`, 0.18);
      rows.push(slate
        ? <rect key={`${r}_${k}`} x={xx + 1} y={yy} width={tw - 2} height={rh} rx={2} fill={col} />
        : <path key={`${r}_${k}`} d={`M ${xx + 1} ${yy} H ${xx + tw - 1} V ${yy + rh - 6} Q ${xx + tw / 2} ${yy + rh + 3} ${xx + 1} ${yy + rh - 6} Z`} fill={col} />);
    }
    rows.push(<rect key={`h${r}`} x={x0} y={yy} width={x1 - x0} height={2} fill="#fff" opacity={0.12} />);
  }
  // мох и потёки
  for (let i = 0; i < 6; i++) rows.push(<ellipse key={`m${i}`} cx={x0 + R(`${id}mx${i}`) * (x1 - x0)} cy={yTop + (0.4 + R(`${id}my${i}`) * 0.6) * (yBot - yTop)} rx={14 + R(`${id}mr${i}`) * 26} ry={6 + R(`${id}mq${i}`) * 8} fill="#5a6a3a" opacity={0.35} />);
  return <g>{rows}</g>;
};

export type HouseKind = 'timber' | 'stone' | 'brick' | 'plaster';
export const DHouse: React.FC<{
  id: string; x: number; y: number; w: number; h: number; wall: string; roof: string; kind?: HouseKind; roofType?: 'gable' | 'side';
  floors?: number; win?: WinKind; night?: boolean; litK?: number; shutters?: string; door?: number; sign?: 'book' | 'key' | 'mug' | 'quill'; dormer?: boolean; slate?: boolean;
  light?: 'left' | 'right'; f?: number; pipe?: boolean; jetty?: boolean;
}> = ({id, x, y, w, h, wall, roof, kind = 'stone', roofType = 'side', floors = 3, win = 'pane', night, litK = 0.5, shutters, door, sign, dormer, slate, light = 'left', f = 0, pipe = true, jetty}) => {
  const fh = h / floors;
  const ov = 22, rh = roofType === 'gable' ? Math.min(w * 0.55, h * 0.6) : Math.min(140, h * 0.35);
  const eave = y - h;
  const isTimber = kind === 'timber';
  const plaster = isTimber || kind === 'plaster';
  const wallC = wall;
  const lightX = light === 'left' ? 0 : 1;
  const roofD = roofType === 'gable'
    ? `M ${x - ov} ${eave + 4} L ${x + w / 2} ${eave - rh} L ${x + w + ov} ${eave + 4} Z`
    : `M ${x - ov} ${eave + 4} L ${x + 26} ${eave - rh} L ${x + w - 26} ${eave - rh} L ${x + w + ov} ${eave + 4} Z`;
  // ширина верхних этажей для фахверка с выступом
  const jet = jetty && isTimber ? 14 : 0;
  const wins: React.ReactNode[] = [];
  const nW = Math.max(1, Math.round(w / 120));
  for (let fl = 0; fl < floors; fl++) {
    const cy = y - fl * fh - fh * 0.52;
    for (let i = 0; i < nW; i++) {
      const cx = x + (i + 0.5) * (w / nW);
      if (fl === 0 && door !== undefined && Math.abs(cx - (x + door * w)) < w / nW * 0.6) continue;
      const lit = !!night && R(`${id}l${fl}${i}`) < litK;
      const ww = Math.min(62, (w / nW) * 0.5), wh = Math.min(fh * 0.56, 96);
      wins.push(<DWin key={`${fl}_${i}`} id={`${id}w${fl}${i}`} x={cx} y={cy} w={ww} h={wh} wall={wallC} kind={fl === 0 && win === 'pane' && kind === 'stone' ? 'arch' : win} night={night} lit={lit} shutters={shutters && fl > 0 ? shutters : undefined} stone={!plaster} />);
      if (lit) wins.push(<Bloom key={`bl${fl}_${i}`} id={`${id}wb${fl}${i}`} x={cx} y={cy} r={ww * 2.2} c="#ffc070" k={0.32} f={f} flick={0.02} />);
    }
  }
  return (
    <g>
      <defs>
        <linearGradient id={`${id}lg`} x1={lightX} y1="0" x2={1 - lightX} y2="0"><stop offset="0" stopColor="#fff2d8" stopOpacity={0.14} /><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#120a18" stopOpacity={0.3} /></linearGradient>
        <linearGradient id={`${id}gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120a18" stopOpacity={0.45} /><stop offset="0.12" stopColor="#120a18" stopOpacity={0} /><stop offset="0.8" stopColor="#120a18" stopOpacity={0} /><stop offset="1" stopColor="#2a2010" stopOpacity={0.35} /></linearGradient>
        <clipPath id={`${id}wc`}><rect x={x - jet} y={eave} width={w + jet * 2} height={h} /></clipPath>
      </defs>
      {/* стена */}
      <rect x={x - jet} y={eave} width={w + jet * 2} height={h - fh} fill={wallC} />
      <rect x={x} y={y - fh} width={w} height={fh} fill={wallC} />
      <g clipPath={`url(#${id}wc)`}>
        <Masonry id={`${id}ms`} x={x - jet} y={eave} w={w + jet * 2} h={h} c={wallC} kind={plaster ? 'plaster' : kind === 'brick' ? 'brick' : 'stone'} />
        {isTimber && <g>
          {Array.from({length: floors + 1}, (_, fl) => <rect key={`hb${fl}`} x={x - jet} y={y - fl * fh - 12} width={w + jet * 2} height={14} fill="#4a3022" />)}
          {Array.from({length: floors}, (_, fl) => {
            const yb = y - fl * fh, yt = yb - fh, n = nW * 2;
            return <g key={`f${fl}`}>
              {Array.from({length: n + 1}, (_, i) => <rect key={i} x={x - (fl ? jet : 0) + i * (w + (fl ? jet * 2 : 0)) / n - 6} y={yt} width={12} height={fh} fill="#4a3022" />)}
              {fl > 0 && Array.from({length: n}, (_, i) => { const xa = x - jet + i * (w + jet * 2) / n, xb = xa + (w + jet * 2) / n; const winHere = i % 2 === 0; return winHere ? null : <path key={`d${i}`} d={`M ${xa + 6} ${yb - 12} L ${xb - 6} ${yt + 4} M ${xb - 6} ${yb - 12} L ${xa + 6} ${yt + 4}`} stroke="#4a3022" strokeWidth={10} />; })}
            </g>;
          })}
          {/* блик и тень балок */}
          {Array.from({length: floors + 1}, (_, fl) => <rect key={`hl${fl}`} x={x - jet} y={y - fl * fh - 12} width={w + jet * 2} height={3} fill="#c89a6a" opacity={0.45} />)}
        </g>}
        {/* межэтажный карниз для каменных домов */}
        {!plaster && Array.from({length: floors - 1}, (_, fl) => <g key={`c${fl}`}><rect x={x - 4} y={y - (fl + 1) * fh - 6} width={w + 8} height={12} fill={mix(wallC, '#e0d4bc', 0.5)} /><rect x={x - 4} y={y - (fl + 1) * fh + 6} width={w + 8} height={6} fill="#000" opacity={0.22} /></g>)}
        {/* угловые камни */}
        {!plaster && [x, x + w - 30].map((qx, i) => Array.from({length: Math.floor(h / 44)}, (_, r) => <rect key={`q${i}${r}`} x={qx + (r % 2 ? (i ? -12 : 0) : 0)} y={y - 44 - r * 44 + 2} width={r % 2 ? 42 : 30} height={40} fill={mix(wallC, '#e6dcc6', 0.45)} stroke={shade(wallC, 0.4)} strokeWidth={1.5} />))}
        {wins}
        {/* свет/тень по стене и грязь у земли, тень под свесом */}
        <rect x={x - jet} y={eave} width={w + jet * 2} height={h} fill={`url(#${id}lg)`} />
        <rect x={x - jet} y={eave} width={w + jet * 2} height={h} fill={`url(#${id}gr)`} />
      </g>
      {/* консоли под выступом */}
      {jet > 0 && Array.from({length: nW * 2 + 1}, (_, i) => { const bx = x + i * w / (nW * 2); return <path key={`k${i}`} d={`M ${bx - 8} ${y - fh} l 0 22 l 16 -22 Z`} fill="#3a2418" />; })}
      <rect x={x - jet} y={eave} width={w + jet * 2} height={h - fh} fill="none" stroke={LINE} strokeWidth={4} />
      <rect x={x} y={y - fh} width={w} height={fh} fill="none" stroke={LINE} strokeWidth={4} />
      {/* цоколь */}
      <rect x={x - 4} y={y - 26} width={w + 8} height={26} fill={mix(wallC, '#6a6058', 0.55)} stroke={LINE} strokeWidth={3} />
      {door !== undefined && <DDoor id={`${id}dr`} x={x + door * w} y={y} wall={wallC} night={night} lamp f={f} c={['#5a3424', '#2e3e4a', '#4a2a2e'][Math.floor(R(`${id}dc`) * 3)]} />}
      {/* водосток */}
      {pipe && <g>
        <rect x={x + (light === 'left' ? w - 18 : 6)} y={eave + 4} width={12} height={h - 4} fill="#3a3438" stroke={LINE} strokeWidth={2} />
        <rect x={x + (light === 'left' ? w - 18 : 6) + 2} y={eave + 4} width={3} height={h - 4} fill="#fff" opacity={0.2} />
        {[0.25, 0.55, 0.85].map((u) => <rect key={u} x={x + (light === 'left' ? w - 22 : 2)} y={eave + h * u} width={20} height={6} fill="#262024" />)}
      </g>}
      {/* крыша */}
      <defs><clipPath id={`${id}rc`}><path d={roofD} /></clipPath></defs>
      <path d={roofD} fill={shade(roof, 0.2)} />
      <g clipPath={`url(#${id}rc)`}><Tiles id={`${id}tl`} x0={x - ov} x1={x + w + ov} yTop={eave - rh} yBot={eave + 4} c={roof} slate={slate} />
        <rect x={x - ov} y={eave - rh} width={w + ov * 2} height={rh + 4} fill={`url(#${id}lg)`} /></g>
      <path d={roofD} fill="none" stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
      {/* доска свеса + водосточный жёлоб */}
      <rect x={x - ov - 4} y={eave} width={w + ov * 2 + 8} height={12} fill="#3e2a22" stroke={LINE} strokeWidth={2.5} />
      <rect x={x - ov - 4} y={eave + 12} width={w + ov * 2 + 8} height={14} fill="#000" opacity={0.3} />
      {roofType === 'side' && <rect x={x + 22} y={eave - rh - 8} width={w - 44} height={12} rx={5} fill={shade(roof, 0.3)} stroke={LINE} strokeWidth={2.5} />}
      {/* слуховое окно */}
      {dormer && roofType === 'side' && (() => { const dx = x + w * 0.5, dy = eave - rh * 0.35, dw = 70; return <g>
        <rect x={dx - dw / 2} y={dy - 60} width={dw} height={66} fill={wallC} stroke={LINE} strokeWidth={3} />
        <DWin id={`${id}dw`} x={dx} y={dy - 26} w={36} h={44} wall={wallC} kind="pane" night={night} lit={!!night && R(`${id}dl`) < litK} />
        <path d={`M ${dx - dw / 2 - 12} ${dy - 56} L ${dx} ${dy - 100} L ${dx + dw / 2 + 12} ${dy - 56} Z`} fill={roof} stroke={LINE} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M ${dx - dw / 2 - 12} ${dy - 56} L ${dx} ${dy - 100}`} stroke="#fff" strokeWidth={2} opacity={0.2} />
      </g>; })()}
      {/* труба */}
      {(() => { const cx = x + w * (light === 'left' ? 0.72 : 0.22), cyTop = eave - rh - 50; const cw = 46; return <g>
        <rect x={cx} y={cyTop} width={cw} height={rh * 0.75 + 50} fill={roofType === 'gable' ? '#7a4a3a' : '#7a4a3a'} />
        <Masonry id={`${id}ch`} x={cx} y={cyTop} w={cw} h={rh * 0.6 + 50} c="#8a5240" kind="brick" />
        <rect x={cx - 6} y={cyTop - 10} width={cw + 12} height={12} fill="#5a3a30" stroke={LINE} strokeWidth={2.5} />
        {[0.28, 0.72].map((u) => <rect key={u} x={cx + cw * u - 7} y={cyTop - 28} width={14} height={18} fill="#9a5a3e" stroke={LINE} strokeWidth={2} />)}
        <rect x={cx} y={cyTop} width={cw} height={rh * 0.6 + 50} fill="none" stroke={LINE} strokeWidth={3} />
        <rect x={cx + cw * 0.6} y={cyTop} width={cw * 0.4} height={rh * 0.6 + 50} fill="#000" opacity={0.2} />
      </g>; })()}
      {/* вывеска на кованом кронштейне */}
      {sign && (() => { const sx = x + (light === 'left' ? w + 4 : -4), sy = y - fh - 20, dir = light === 'left' ? 1 : -1; return <g>
        <path d={`M ${sx} ${sy} h ${dir * 90} M ${sx} ${sy + 30} q ${dir * 30} -30 ${dir * 60} -30 M ${sx + dir * 20} ${sy} q ${dir * 10} -16 ${dir * 22} -4`} stroke="#1e181c" strokeWidth={5} fill="none" strokeLinecap="round" />
        {[30, 76].map((u) => <line key={u} x1={sx + dir * u} y1={sy} x2={sx + dir * u} y2={sy + 14} stroke="#1e181c" strokeWidth={3} />)}
        <rect x={sx + dir * 53 - 40} y={sy + 14} width={80} height={62} rx={6} fill="#5a3a26" stroke={LINE} strokeWidth={3} />
        <rect x={sx + dir * 53 - 34} y={sy + 20} width={68} height={50} rx={4} fill="none" stroke="#c8a05a" strokeWidth={2.5} />
        <g transform={`translate(${sx + dir * 53} ${sy + 45})`} fill="#d8b46a" stroke="#d8b46a">
          {sign === 'book' && <><path d="M -22 -12 Q -11 -16 0 -10 V 14 Q -11 8 -22 12 Z M 22 -12 Q 11 -16 0 -10 V 14 Q 11 8 22 12 Z" strokeWidth={1} /></>}
          {sign === 'key' && <><circle cx={-12} cy={0} r={9} fill="none" strokeWidth={5} /><path d="M -3 0 H 22 M 14 0 V 8 M 20 0 V 8" strokeWidth={5} fill="none" /></>}
          {sign === 'mug' && <><rect x={-14} y={-14} width={22} height={28} rx={3} /><path d="M 8 -8 q 14 0 14 8 q 0 8 -14 8" fill="none" strokeWidth={5} /></>}
          {sign === 'quill' && <path d="M -18 18 Q 0 -4 20 -20 Q 8 4 -12 14 Z" strokeWidth={1} />}
        </g>
      </g>; })()}
    </g>
  );
};

/* ---------- кованый фонарь ---------- */
export const DLamp: React.FC<{id: string; x: number; y: number; h?: number; night?: boolean; f?: number}> = ({id, x, y, h = 300, night, f = 0}) => {
  const top = y - h, iron = '#1c171c';
  return (
    <g>
      <ellipse cx={x} cy={y + 4} rx={40} ry={9} fill="#000" opacity={0.3} />
      {night && <><defs><radialGradient id={`${id}pool`}><stop offset="0" stopColor="#ffc878" stopOpacity={0.35} /><stop offset="1" stopColor="#ffc878" stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y + 40} rx={300} ry={70} fill={`url(#${id}pool)`} /></>}
      <path d={`M ${x - 22} ${y} L ${x - 16} ${y - 30} L ${x - 8} ${y - 40} L ${x + 8} ${y - 40} L ${x + 16} ${y - 30} L ${x + 22} ${y} Z`} fill={iron} />
      <rect x={x - 7} y={top + 40} width={14} height={h - 80} fill={iron} />
      <rect x={x - 4} y={top + 40} width={3} height={h - 80} fill="#fff" opacity={0.15} />
      {[0.35, 0.7].map((u) => <rect key={u} x={x - 11} y={top + 40 + (h - 80) * u} width={22} height={8} rx={3} fill={iron} />)}
      <path d={`M ${x - 40} ${top + 52} h 80 M ${x - 40} ${top + 52} q -8 10 0 18 M ${x + 40} ${top + 52} q 8 10 0 18`} stroke={iron} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* фонарь-клетка */}
      <path d={`M ${x - 26} ${top + 40} L ${x + 26} ${top + 40} L ${x + 34} ${top - 30} L ${x - 34} ${top - 30} Z`} fill={night ? '#ffdc96' : '#d8d2bc'} opacity={night ? 1 : 0.85} />
      {night && <path d={`M ${x - 16} ${top + 30} L ${x + 16} ${top + 30} L ${x + 22} ${top - 20} L ${x - 22} ${top - 20} Z`} fill="#fff4d0" />}
      <path d={`M ${x - 26} ${top + 40} L ${x + 26} ${top + 40} L ${x + 34} ${top - 30} L ${x - 34} ${top - 30} Z M ${x} ${top + 40} L ${x} ${top - 30} M ${x - 13} ${top + 40} L ${x - 17} ${top - 30} M ${x + 13} ${top + 40} L ${x + 17} ${top - 30}`} fill="none" stroke={iron} strokeWidth={3.5} />
      <path d={`M ${x - 44} ${top - 28} L ${x} ${top - 66} L ${x + 44} ${top - 28} Z`} fill={iron} />
      <path d={`M ${x - 44} ${top - 28} L ${x} ${top - 66}`} stroke="#fff" strokeWidth={2} opacity={0.2} />
      <circle cx={x} cy={top - 74} r={8} fill={iron} />
      {night && <Bloom id={`${id}b`} x={x} y={top + 5} r={260} c="#ffc878" k={0.6} f={f} flick={0.03} />}
    </g>
  );
};

/* ---------- мостовая с тротуаром, бордюром и стоком ---------- */
export const DStreet: React.FC<{id: string; y0: number; c: string; night?: boolean; f?: number; puddles?: [number, number][]}> = ({id, y0, c, night, puddles = []}) => {
  const stones: React.ReactNode[] = [];
  const curbY = y0 + 46;
  // тротуар: крупные плиты
  for (let xx = -40, k = 0; xx < 1960; xx += 120 + R(`${id}pw${k}`) * 40, k++) stones.push(<rect key={`p${k}`} x={xx} y={y0 + 2} width={116 + R(`${id}pw${k}`) * 40} height={40} rx={4} fill={vary(c, `${id}pc${k}`, 0.14)} stroke={shade(c, 0.4)} strokeWidth={2} />);
  // булыжник рядами с перспективой
  let row = 0;
  for (let yy = curbY + 18; yy < 1110; row++) {
    const s = 0.55 + row * 0.16, bw = 46 * s, bh = 14 + row * 3.2;
    for (let xx = -60 + (row % 2) * bw * 0.5, k = 0; xx < 1980; xx += bw + 5, k++) {
      const col = vary(c, `${id}b${row}_${k}`, 0.2);
      stones.push(<g key={`${row}_${k}`}><rect x={xx} y={yy} width={bw} height={bh} rx={bh * 0.45} fill={col} /><rect x={xx + bw * 0.15} y={yy + 2} width={bw * 0.5} height={Math.max(2, bh * 0.18)} rx={2} fill="#fff" opacity={0.18} /></g>);
    }
    yy += bh + 5;
  }
  return (
    <g>
      <rect x={-200} y={y0} width={2400} height={1300 - y0} fill={shade(c, 0.45)} />
      {stones}
      {/* бордюр и сток */}
      <rect x={-200} y={curbY - 4} width={2400} height={16} fill={tint(c, 0.12)} stroke={shade(c, 0.5)} strokeWidth={2.5} />
      <rect x={-200} y={curbY + 12} width={2400} height={10} fill="#000" opacity={0.3} />
      <rect x={-200} y={y0} width={2400} height={10} fill="#000" opacity={0.35} />
      {puddles.map(([px, py], i) => <g key={`pd${i}`}>
        <ellipse cx={px} cy={py} rx={150} ry={24} fill={night ? '#3a4060' : '#9aaabc'} opacity={0.55} />
        <ellipse cx={px - 20} cy={py - 3} rx={70} ry={6} fill={night ? '#ffd08a' : '#ffffff'} opacity={night ? 0.5 : 0.35} />
      </g>)}
      {/* тень от домов на тротуаре и общий градиент вглубь */}
      <rect x={-200} y={y0} width={2400} height={60} fill="#000" opacity={0.12} />
    </g>
  );
};

/* ---------- собор/колокольня среднего плана ---------- */
export const DTower: React.FC<{id: string; x: number; y: number; s?: number; c?: string; night?: boolean; f?: number}> = ({id, x, y, s = 1, c = '#b8a88c', night, f = 0}) => {
  const w = 170, h = 560;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-w / 2} ${-h})`}>
      <rect x={0} y={60} width={w} height={h - 60} fill={c} />
      <Masonry id={`${id}m`} x={0} y={60} w={w} h={h - 60} c={c} kind="stone" />
      {[0, w - 22].map((bx) => <rect key={bx} x={bx} y={60} width={22} height={h - 60} fill={mix(c, '#000000', 0.1)} stroke={LINE} strokeWidth={2.5} />)}
      {/* часы */}
      <circle cx={w / 2} cy={190} r={42} fill="#efe4c8" stroke={LINE} strokeWidth={4} />
      <circle cx={w / 2} cy={190} r={34} fill="none" stroke="#c8a85a" strokeWidth={3} />
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={w / 2 + Math.cos(a) * 28} y1={190 + Math.sin(a) * 28} x2={w / 2 + Math.cos(a) * 34} y2={190 + Math.sin(a) * 34} stroke={LINE} strokeWidth={2.5} />; })}
      <path d={`M ${w / 2} 190 L ${w / 2} 162 M ${w / 2} 190 L ${w / 2 + 18} 198`} stroke={LINE} strokeWidth={4} strokeLinecap="round" />
      <DWin id={`${id}w1`} x={w / 2} y={320} w={50} h={110} wall={c} kind="lattice" night={night} lit={night} stone />
      <DWin id={`${id}w2`} x={w / 2} y={460} w={50} h={90} wall={c} kind="arch" night={night} stone />
      {/* шпиль с башенками */}
      <path d={`M -10 66 L ${w + 10} 66 L ${w + 10} 50 L -10 50 Z`} fill={mix(c, '#ffffff', 0.15)} stroke={LINE} strokeWidth={3} />
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-6 + i * 28} y={30} width={16} height={22} fill={c} stroke={LINE} strokeWidth={2.5} />)}
      <path d={`M 20 50 L ${w / 2} -230 L ${w - 20} 50 Z`} fill={shade('#6a7280', 0.1)} stroke={LINE} strokeWidth={4} />
      <path d={`M ${w / 2} -230 L ${w - 20} 50 L ${w / 2 + 10} 50 Z`} fill="#000" opacity={0.2} />
      {Array.from({length: 8}, (_, i) => <line key={i} x1={20 + i * 8} y1={50 - i * 34} x2={w - 20 - i * 8} y2={50 - i * 34} stroke="#3a3e48" strokeWidth={2} opacity={0.6} />)}
      {[-12, w + 12].map((px) => <path key={px} d={`M ${px - 14} 50 L ${px} -40 L ${px + 14} 50 Z`} fill="#5a6270" stroke={LINE} strokeWidth={3} />)}
      <path d={`M ${w / 2} -230 v -36 M ${w / 2 - 12} -252 h 24`} stroke={LINE} strokeWidth={5} />
      {night && <Bloom id={`${id}b`} x={w / 2} y={320} r={140} c="#ffc070" k={0.35} f={f} />}
    </g>
  );
};
