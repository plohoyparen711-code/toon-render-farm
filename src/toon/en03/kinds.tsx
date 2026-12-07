// Образцы новых типов кадров для ролика 3 (28.11, версия 2 — насыщенные декорации): от первого лица, из-за плеча,
// сверху, снизу, с воздуха, 3D-интерьер, крупный план сверху, обратный план через пролом. Камера неподвижна.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK} from '../HepuTest';
import {mix} from '../en01/shots1';
import {Glow, Rays} from '../en02/light';
import {EgFrame, EgArm, Write, Gold, lightOf, Dust, Hiero, Treasure, Lamp, Scroll, Bread, BeerJar} from './stage';
import {GreatPyramid, Palm, Boat, SkyT, PAL, Block, Sledge, Jar} from './egypt';
import {Roundie, RL} from './round';
import {Quad, Box, RoomDefs, Masonry, pr, place, Cam, CAM, ThroneHall} from './room';
import {G, Amphora, Basket, Brazier, Statue, Chest, Wheel, Birds, Cloud, Tent, MudHouse, Reeds, Rock, Scaffold, Banner, OfferingTable, ReliefFigure, LotusColumn, Pottery} from './props3';

const At: React.FC<{x: number; y: number; s: number; children: React.ReactNode}> = ({x, y, s, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
import type {RLook} from './round';
const Label: React.FC<{f: number; text?: string; x?: number; y?: number; c?: string; h?: string}> = ({f, text, x = 960, y = 80, c = '#fff4dc', h = '#2a1408'}) => (text ? <Write f={f} at={6} x={x} y={y} text={text} size={66} color={c} halo={h} /> : null);
// надпись-дата золотом (опционально)
const Big: React.FC<{f: number; text?: string; x?: number; y?: number}> = ({f, text, x = 960, y = 170}) => (text ? <Gold f={f} at={8} x={x} y={y} text={text} size={100} /> : null);
// факел: рукоять проходит сквозь кулак (кулак в точке 0,0), пламя над рукой
const Torch3: React.FC<{f: number; s?: number}> = ({f, s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-10} y={-150} width={20} height={240} rx={6} fill="#6a4a26" stroke={INK} strokeWidth={6} />
    {[-110, -80].map((y) => <path key={y} d={`M -12 ${y} L 12 ${y + 10}`} stroke="#4a3018" strokeWidth={5} />)}
    <path d="M -22 -150 L 22 -150 L 18 -122 L -18 -122 Z" fill="#8a6a3a" stroke={INK} strokeWidth={6} />
    <path d={`M 0 ${-290 + Math.sin(f / 3) * 10} C 40 -230 44 -186 24 -150 L -24 -150 C -44 -186 -40 -230 0 ${-290 + Math.sin(f / 3) * 10} Z`} fill="#ffa040" stroke={INK} strokeWidth={6} />
    <path d={`M 0 ${-240 + Math.sin(f / 2.3) * 6} C 18 -210 18 -180 9 -156 L -9 -156 C -18 -180 -16 -210 0 ${-240 + Math.sin(f / 2.3) * 6} Z`} fill="#fff1a0" />
    {Array.from({length: 4}, (_, i) => { const k = ((f + i * 9) % 36) / 36; return <circle key={i} cx={Math.sin(i * 2 + f / 7) * 16} cy={-280 - k * 120} r={4 * (1 - k)} fill="#ffd070" opacity={1 - k} />; })}
  </g>
);

/* 1. От первого лица: коридор гробницы, звёздный потолок, рельефы, факелы на стенах, черепки на полу */
export const KTombPOV: React.FC<{title?: string; robbers?: boolean}> = ({title, robbers}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const W = 130, H = 260, cam: Cam = {...CAM, y: 150}, Z1 = 2600;
  const skins = ['#b8643a', '#c8844a', '#a85a34'];
  return (
    <EgFrame f={f} light={{dark: 0.66, tint: '#050302', pools: [{x: 1500, y: 600, r: 950, c: '#ffa040', k: 0.85, flick: 0.07}, {x: 960, y: 520, r: 280, c: '#ffd080', k: 0.3}]}} bg="#0a0604" vig="#000">
      <RoomDefs />
      <rect x={-200} y={-200} width={2400} height={1500} fill="#120a06" />
      {/* потолок: синий со звёздами */}
      <Quad cam={cam} ps={[[-W, H, 80], [W, H, 80], [W, H, Z1], [-W, H, Z1]]} fill="#1e3a6a" shade="u" />
      {Array.from({length: 70}, (_, i) => { const x = -W + 10 + random(`st${i}`) * (2 * W - 20), z = 120 + random(`sz${i}`) * 2300, [sx, sy] = pr([x, H, z], cam), s = cam.f / z; return <path key={i} transform={`translate(${sx} ${sy}) scale(${s * 0.9})`} d="M 0 -10 L 3 -3 L 10 0 L 3 3 L 0 10 L -3 3 L -10 0 L -3 -3 Z" fill="#f4d060" />; })}
      <Quad cam={cam} ps={[[-W, 0, 80], [W, 0, 80], [W, 0, Z1], [-W, 0, Z1]]} fill="#9a7a52" shade="u" />
      <Masonry cam={cam} a0={80} a1={Z1} y0={0} y1={1} x={0} bh={1} bw={140} c="rgba(0,0,0,0)" />
      {Array.from({length: 18}, (_, i) => <Quad key={`fl${i}`} cam={cam} ps={[[-W, 0.2, 120 + i * 140], [W, 0.2, 120 + i * 140]]} fill="none" stroke="rgba(60,30,10,0.35)" sw={3} />)}
      {[-1, 1].map((sd) => <g key={sd}>
        <Quad cam={cam} ps={[[sd * W, 0, 80], [sd * W, 0, Z1], [sd * W, H, Z1], [sd * W, H, 80]]} fill={sd < 0 ? '#e0c494' : '#d4b482'} shade={sd < 0 ? 'l' : 'h'} />
        {/* пояса росписи */}
        <Quad cam={cam} ps={[[sd * W, 228, 90], [sd * W, 228, Z1], [sd * W, 250, Z1], [sd * W, 250, 90]]} fill="#2a4a8a" sw={2} />
        <Quad cam={cam} ps={[[sd * W, 20, 90], [sd * W, 20, Z1], [sd * W, 38, Z1], [sd * W, 38, 90]]} fill="#8a3a2a" sw={2} />
        {/* панели: процессия фигур, колонки иероглифов между ними */}
        {Array.from({length: 9}, (_, i) => { const z0 = 160 + i * 260, zm = z0 + 100, s = cam.f / zm; const [fx, fy] = pr([sd * W, 70, zm], cam); return <g key={i}>
          <Quad cam={cam} ps={[[sd * W, 48, z0], [sd * W, 48, z0 + 200], [sd * W, 220, z0 + 200], [sd * W, 220, z0]]} fill="#f0dcb0" stroke="#8a6a3a" sw={3} />
          <g transform={`translate(${fx} ${fy}) scale(${-sd * s * 0.62} ${s * 0.62})`}><ReliefFigure pose={(i % 3) as 0 | 1 | 2} skin={skins[i % 3]} c={['#f4ead2', '#e8c060', '#9ac0d8'][i % 3]} /></g>
          {(() => { const [hx, hy] = pr([sd * W, 200, z0 + 210], cam); return <Hiero x={hx} y={hy} n={4} seed={`tw${sd}${i}`} vertical s={s * 0.9} c={['#8a2a1a', '#2a4a8a'][i % 2]} w={3} />; })()}
        </g>; })}
        {/* настенные факелы */}
        {[600, 1400].map((z) => { const [tx, ty] = pr([sd * (W - 4), 170, z], cam), s = cam.f / z; return <g key={`t${z}`} transform={`translate(${tx} ${ty}) scale(${s * 0.5})`}><Glow id={`twg${sd}${z}`} x={0} y={-200} r={260} c="#ffa040" k={0.6} /><Torch3 f={f + z} s={0.9} /></g>; })}
      </g>)}
      {/* дальний проём с притолокой */}
      <Quad cam={cam} ps={[[-W, 0, Z1], [W, 0, Z1], [W, H, Z1], [-W, H, Z1]]} fill="#3a2414" />
      <Masonry cam={cam} z={Z1} a0={-W} a1={W} y0={0} y1={H} bh={50} bw={80} c="rgba(0,0,0,0.35)" />
      <Quad cam={cam} ps={[[-55, 0, Z1 - 1], [55, 0, Z1 - 1], [55, 175, Z1 - 1], [-55, 175, Z1 - 1]]} fill="#1a0e06" />
      <Quad cam={cam} ps={[[-75, 175, Z1 - 2], [75, 175, Z1 - 2], [75, 200, Z1 - 2], [-75, 200, Z1 - 2]]} fill="#c8a070" sw={3} />
      {(() => { const [gx, gy] = pr([0, 70, Z1 - 1], cam); return <Glow id="kpg" x={gx} y={gy} r={110} c="#ffd060" k={0.9} />; })()}
      {/* черепки и кувшины на полу */}
      {[[-90, 360, 0.45], [70, 520, 0.4], [-60, 900, 0.35]].map(([x, z, s], i) => { const p = pr([x, 0, z], cam), k = cam.f / z; return <G key={i} x={p[0]} y={p[1]} s={k * s}><Amphora c={['#b86a3a', '#c9844a', '#a85a34'][i]} /></G>; })}
      {[[40, 300], [-30, 420], [90, 700]].map(([x, z], i) => { const p = pr([x, 0, z], cam), k = cam.f / z; return <path key={`sh${i}`} d={`M ${p[0]} ${p[1]} l ${30 * k} ${-6 * k} l ${18 * k} ${10 * k} l ${-34 * k} ${8 * k} Z`} fill="#b86a3a" stroke={INK} strokeWidth={3} />; })}
      <Dust f={f} id="ktp" n={30} y0={200} y1={900} c="#ffd8a0" />
      {/* рука с факелом: держит за рукоять */}
      <EgArm from={[1950, 1300]} to={[1540, 930]} w={150} skin="#d6a274"><g transform="rotate(-10)"><Torch3 f={f} s={1.4} /></g></EgArm>
      {robbers && [[-50, 700, RL.worker], [40, 860, RL.worker2]].map(([x, z, lk], i) => { const p = place(x as number, (z as number) + f * 4.3, cam); return <At key={i} x={p.x} y={p.y} s={p.s}><Roundie id={`rob${i}`} f={f + i * 9} look={{...(lk as RLook), cloth: '#5a4a3a'}} act="walk" back hold={i ? undefined : <Torch3 f={f} s={0.5} />} /></At>; })}
      <Label f={f} text={title} />
    </EgFrame>
  );
};

/* 2. Из-за плеча: Хепу смотрит на стройку — пандус, леса, бригады, шатры, вторая пирамида, птицы */
export const KOverShoulder: React.FC<{title?: string; big?: string; viewers?: RLook[]; done?: boolean; t?: 'sunset' | 'dawn' | 'noon'}> = ({title, big, viewers = [RL.hepu], done = false, t: tt = 'sunset'}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const t = tt;
  const topY = 700 - 470 * 0.72;
  return (
    <EgFrame f={f} light={lightOf(t, [{x: 1300, y: 520, r: 1000, c: '#ffb070', k: 0.45}])} bg={PAL[t].top}>
      <SkyT f={f} t={t} id="kos" />
      <G x={500} y={210} s={0.9}><Cloud w={360} c="#f4c8b0" /></G><G x={1500} y={160} s={0.7}><Cloud w={300} c="#f4c8b0" /></G>
      <G x={900} y={140}><Birds f={f} n={6} seed="osb" /></G>
      <path d="M -200 640 C 400 610 1300 650 2200 620 L 2200 1300 L -200 1300 Z" fill={PAL[t].far} />
      <GreatPyramid cx={1830} base={660} w={460} h={300} t={t} shadow={false} />
      <GreatPyramid cx={1260} base={700} w={900} h={470} built={done ? 1 : 0.72} casing={done} t={t} />
      {!done && <g>
      <G x={1580} y={700} s={0.6}><Scaffold h={260} w={200} /></G><G x={1680} y={700} s={0.5}><Scaffold h={200} w={160} /></G>
      <path d={`M 700 700 L 860 700 L 1170 ${topY + 50} L 1100 ${topY + 50} Z`} fill="#d9b67a" stroke={INK} strokeWidth={5} />
      {Array.from({length: 4}, (_, i) => <path key={i} d={`M ${720 + i * 100} ${700 - i * 72} L ${860 + i * 76} ${700 - i * 72}`} stroke="#b8945a" strokeWidth={3} />)}
      {Array.from({length: 9}, (_, i) => { const k = ((f / 200 + i / 9) % 1); return <g key={i} opacity={Math.min(1, k * 8, (1 - k) * 8)} transform={`translate(${720 + k * 400} ${698 - k * 290}) scale(0.05)`}><Roundie id={`ow${i}`} f={f + i * 9} look={i % 2 ? RL.worker : RL.worker2} act="walk" /></g>; })}
      {[-160, 10, 150].map((x, i) => <g key={`tp${i}`} transform={`translate(${1260 + x} ${topY}) scale(0.06)`}><Roundie id={`tq${i}`} f={f + i * 11} look={RL.worker} act={i === 1 ? 'work' : 'idle'} /></g>)}
      </g>}
      {/* средний план: лагерь — шатры, кувшины, костёр с дымом */}
      <path d="M -200 700 C 300 680 1000 720 2200 690 L 2200 1300 L -200 1300 Z" fill={PAL[t].sand} />
      {[[860, 760, 0.55], [1020, 750, 0.45], [1160, 768, 0.5]].map(([x, y, s], i) => <G key={i} x={x} y={y} s={s}><Tent c={['#e8dcc0', '#d8c8a8', '#efe4cc'][i]} /></G>)}
      {Array.from({length: 4}, (_, i) => { const k = ((f + i * 14) % 70) / 70; return <circle key={`sm${i}`} cx={950 + Math.sin(k * 6 + i) * 10} cy={720 - k * 160} r={10 + k * 22} fill="#e8e0d0" opacity={0.5 * (1 - k)} />; })}
      {[[1260, 790], [1360, 800], [1460, 795]].map(([x, y], i) => <g key={`w${i}`} transform={`translate(${x} ${y}) scale(0.16)`}><Roundie id={`cw${i}`} f={f + i * 7} look={[RL.worker, RL.worker2, RL.scribe][i]} act={i === 2 ? 'point' : 'talk'} facing={-1} /></g>)}
      <G x={1530} y={810} s={0.45}><Sledge x={0} y={0} /></G>
      {[1520, 1640, 1760].map((x, i) => <Block key={i} x={x + 120} y={850 + i * 6} w={110} h={60} />)}
      {/* передний план: блоки, кувшины, верёвки, тростник */}
      <G x={1100} y={1080} s={0.9}><Pottery n={3} seed="osp" /></G>
      <G x={1500} y={1100} s={1.1}><Basket fill="bread" /></G>
      <G x={1840} y={1140} s={1.1}><Reeds f={f} /></G>
      {[250, 1820].map((x, i) => <Palm key={i} x={x} y={760} s={1.1} c="#5a5a3a" f={f} />)}
      {viewers.map((lk, i) => <At key={i} x={viewers.length > 1 ? 330 + i * 520 : 420} y={viewers.length > 1 ? 1500 : 1620} s={viewers.length > 1 ? 1.35 : 1.75}><Roundie id={`hosb${i}`} f={f + i * 17} look={lk} act="idle" back /></At>)}
      <Label f={f} text={title} x={1300} />
      <Big f={f} text={big} x={1300} />
    </EgFrame>
  );
};

/* 3. Вид сверху: Гиза — пирамида с тенью, пандус, бригады, карьер, посёлок, пальмовая роща, Нил с лодками */
export const KTopDown: React.FC<{title?: string; big?: string}> = ({title, big}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const cx = 1120, cy = 470, h = 300;
  const head = (x: number, y: number, c: string, k: string | number, cl = '#f1ead6') => <g key={k}><ellipse cx={x + 6} cy={y + 8} rx={13} ry={9} fill="#000" opacity={0.2} /><ellipse cx={x} cy={y} rx={11} ry={10} fill={cl} stroke={INK} strokeWidth={3} /><circle cx={x} cy={y - 1} r={7} fill={c} stroke={INK} strokeWidth={3} /></g>;
  const palmTop = (x: number, y: number, r: number, k: string) => <g key={k} transform={`translate(${x} ${y}) rotate(${r + Math.sin(f / 30 + r) * 3})`}><ellipse cx={30} cy={34} rx={70} ry={40} fill="#000" opacity={0.15} />{Array.from({length: 7}, (_, j) => <path key={j} d="M 0 0 C 30 -16 70 -14 96 6 C 66 0 34 6 0 0 Z" fill={j % 2 ? '#5e7a3a' : '#6e8a44'} stroke={INK} strokeWidth={3} transform={`rotate(${j * 51})`} />)}<circle r={10} fill="#6a4a26" /></g>;
  return (
    <EgFrame f={f} light={lightOf('noon')} bg="#e6c58a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e6c58a" />
      {Array.from({length: 160}, (_, i) => <circle key={i} cx={random(`tdx${i}`) * 1920} cy={random(`tdy${i}`) * 1080} r={2 + random(`tdr${i}`) * 3} fill="#cfa868" opacity={0.6} />)}
      {Array.from({length: 14}, (_, i) => <path key={`dn${i}`} d={`M ${random(`dnx${i}`) * 1900} ${random(`dny${i}`) * 1080} q 40 -14 80 0`} stroke="#d4b072" strokeWidth={6} fill="none" />)}
      {/* дорожки */}
      <path d="M 260 880 C 520 820 700 760 800 700" stroke="#d8b47a" strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M 1450 760 C 1600 860 1700 900 1900 920" stroke="#d8b47a" strokeWidth={40} fill="none" strokeLinecap="round" />
      {/* Нил, поля, лодки */}
      <path d="M -200 -200 C 140 200 60 600 250 1300 L 380 1300 C 200 600 280 200 -40 -200 Z" fill="#7aa05a" />
      {Array.from({length: 8}, (_, i) => <path key={`fl${i}`} d={`M ${90 + i * 22} ${-100 + i * 180} l 110 20`} stroke="#5e8a44" strokeWidth={8} />)}
      <path d="M -200 -200 C 120 200 40 600 220 1300 L -200 1300 Z" fill="#4a8ab0" stroke={INK} strokeWidth={6} />
      {Array.from({length: 10}, (_, i) => <path key={`rp${i}`} d={`M ${-40 + random(`rpx${i}`) * 120} ${random(`rpy${i}`) * 1080} q 14 -4 28 0`} stroke="#bfe6ff" strokeWidth={3} fill="none" />)}
      {[[60, 300], [110, 760], [20, 1000]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(f / 20 + i) * 3}) rotate(80)`}><path d="M -70 0 C -50 -20 50 -20 70 0 C 50 20 -50 20 -70 0 Z" fill="#9a6a34" stroke={INK} strokeWidth={4} /><rect x={-20} y={-10} width={36} height={20} fill="#f1d7a0" stroke={INK} strokeWidth={3} /><path d="M 0 -14 L 0 14" stroke="#f4ecd8" strokeWidth={10} /></g>)}
      {/* тень и пирамида */}
      <path d={`M ${cx + h} ${cy - h} L ${cx + h + 260} ${cy + h + 140} L ${cx + h} ${cy + h} L ${cx - h} ${cy + h} Z`} fill="#000" opacity={0.17} />
      <path d={`M ${cx - h} ${cy - h} L ${cx + h} ${cy - h} L ${cx} ${cy} Z`} fill="#fbe6b8" stroke={INK} strokeWidth={6} />
      <path d={`M ${cx - h} ${cy - h} L ${cx} ${cy} L ${cx - h} ${cy + h} Z`} fill="#e6c48a" stroke={INK} strokeWidth={6} />
      <path d={`M ${cx + h} ${cy - h} L ${cx + h} ${cy + h} L ${cx} ${cy} Z`} fill="#a8844e" stroke={INK} strokeWidth={6} />
      <path d={`M ${cx - h} ${cy + h} L ${cx} ${cy} L ${cx + h} ${cy + h} Z`} fill="#8a6a3a" stroke={INK} strokeWidth={6} />
      {Array.from({length: 6}, (_, i) => { const k = (i + 1) / 7, d = h * (1 - k); return <g key={`rw${i}`} opacity={0.35}><path d={`M ${cx - d} ${cy - d} L ${cx + d} ${cy - d}`} stroke="#b8945a" strokeWidth={3} /><path d={`M ${cx - d} ${cy - d} L ${cx - d} ${cy + d}`} stroke="#b8945a" strokeWidth={3} /><path d={`M ${cx + d} ${cy - d} L ${cx + d} ${cy + d}`} stroke="#6a4a2a" strokeWidth={3} /><path d={`M ${cx - d} ${cy + d} L ${cx + d} ${cy + d}`} stroke="#5a3a1a" strokeWidth={3} /></g>; })}
      <path d={`M ${cx - h} ${cy - h} L ${cx} ${cy} M ${cx + h} ${cy - h} L ${cx} ${cy}`} stroke="#fff4d8" strokeWidth={5} opacity={0.7} />
      {/* пандус и бригада тянет салазки */}
      <path d={`M ${cx - h - 340} ${cy + 240} L ${cx - h} ${cy + 120} L ${cx - h} ${cy + 200} L ${cx - h - 340} ${cy + 320} Z`} fill="#d9b67a" stroke={INK} strokeWidth={5} />
      {(() => { const k = (f % 240) / 240, x0 = cx - h - 540 + k * 200, y0 = cy + 310 - k * 74; return <g>
        <rect x={x0 + 120} y={y0 - 22} width={70} height={44} fill="#e9cf96" stroke={INK} strokeWidth={4} transform={`rotate(-12 ${x0 + 155} ${y0})`} />
        {Array.from({length: 8}, (_, i) => <path key={`r${i}`} d={`M ${x0 + 120} ${y0 - 10 + (i % 2) * 20} L ${x0 + 90 - Math.floor(i / 2) * 40} ${y0 - 4 - (i % 2) * 30 + Math.floor(i / 2) * 9 + (i % 2 ? 0 : 22)}`} stroke="#6a4a24" strokeWidth={3} />)}
        {Array.from({length: 8}, (_, i) => head(x0 + 90 - Math.floor(i / 2) * 40, y0 - 4 - (i % 2) * 30 + Math.floor(i / 2) * 9 + (i % 2 ? 0 : 22), '#1a1412', i))}
        {head(x0 + 210, y0 + 20, '#1a1412', 'pour', '#9ac0d8')}
      </g>; })()}
      {/* карьер со ступенчатыми выемками и рабочими */}
      <path d="M 1500 70 L 1860 70 L 1860 300 L 1500 300 Z" fill="#c8a468" stroke={INK} strokeWidth={6} />
      {Array.from({length: 3}, (_, r) => Array.from({length: 5}, (_, c) => <rect key={`q${r}${c}`} x={1520 + c * 66} y={90 + r * 66} width={56} height={56} fill={(r + c) % 3 ? '#e9cf96' : '#b8925a'} stroke={INK} strokeWidth={3} />))}
      {Array.from({length: 6}, (_, i) => head(1530 + random(`qh${i}`) * 320, 100 + random(`qy${i}`) * 190, '#1a1412', `q${i}`))}
      {/* склад блоков */}
      {Array.from({length: 16}, (_, i) => <rect key={`b${i}`} x={1560 + (i % 4) * 62} y={860 + Math.floor(i / 4) * 52} width={52} height={42} fill="#e9cf96" stroke={INK} strokeWidth={3} />)}
      {Array.from({length: 5}, (_, i) => head(1520 + random(`hw${i}`) * 300, 820 + random(`hy${i}`) * 240, '#1a1412', `w${i}`))}
      {/* посёлок строителей: дворики с домиками */}
      {Array.from({length: 6}, (_, i) => { const x = 380 + (i % 3) * 120, y = 880 + Math.floor(i / 3) * 110; return <g key={`h${i}`}><rect x={x} y={y} width={100} height={90} fill="#c8a072" stroke={INK} strokeWidth={4} /><rect x={x + 10} y={y + 10} width={46} height={40} fill="#a8804e" stroke={INK} strokeWidth={3} /><circle cx={x + 76} cy={y + 64} r={10} fill="#b86a3a" stroke={INK} strokeWidth={3} /></g>; })}
      {/* пальмовая роща */}
      {[[520, 110, 0], [640, 200, 40], [470, 260, 80], [760, 120, 120], [1760, 640, 20], [1840, 520, 60], [880, 1000, 30]].map(([x, y, r], i) => palmTop(x, y, r, `p${i}`))}
      <Label f={f} text={title} x={1200} y={1030} c="#2a1408" h="#fff4dc" />
      <Big f={f} text={big} x={1200} y={980} />
    </EgFrame>
  );
};

/* 4. Снизу вверх: громада пирамиды, рабочие на уступах, леса, верёвки, облака и птицы */
export const KLowAngle: React.FC<{title?: string; big?: string}> = ({title, big}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const cam: Cam = {x: 0, y: 6, f: 900, cx: 960, cy: 980};
  const S = 900, H = 1400, Z0 = 520;
  const A: [number, number, number] = [-S, 0, Z0], B: [number, number, number] = [S, 0, Z0], T: [number, number, number] = [0, H, Z0 + S];
  const rows = 16;
  return (
    <EgFrame f={f} light={lightOf('noon', [{x: 300, y: 120, r: 900, c: '#fff1c4', k: 0.5}])} bg="#5ea4dc">
      <RoomDefs k={0.28} />
      <defs><linearGradient id="klsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a7ac0" /><stop offset="1" stopColor="#bfe0f4" /></linearGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#klsk)" />
      <circle cx={300} cy={120} r={70} fill="#fffbe8" /><Glow id="kls" x={300} y={120} r={320} c="#fff6d0" k={0.6} />
      <G x={1550} y={200}><Cloud w={420} /></G><G x={260} y={420} s={0.7}><Cloud w={320} /></G>
      <G x={1200} y={100}><Birds f={f} n={7} seed="lab" /></G>
      <rect x={-200} y={985} width={2400} height={400} fill="#e6c58a" />
      <Quad cam={cam} ps={[A, B, T]} fill="#f1d7a0" shade="v" sw={7} />
      <Quad cam={cam} ps={[B, [S, 0, Z0 + 2 * S], T]} fill="#c99f62" sw={7} />
      {Array.from({length: rows}, (_, i) => { const k = (i + 1) / (rows + 1); const lerp = (p: number[], q: number[]) => p.map((v, j) => v + (q[j] - v) * k) as [number, number, number]; return <g key={i}><Quad cam={cam} ps={[lerp(A, T), lerp(B, T)]} fill="none" stroke="rgba(90,60,20,0.45)" sw={4} /><Quad cam={cam} ps={[lerp(B, T), lerp([S, 0, Z0 + 2 * S], T)]} fill="none" stroke="rgba(60,40,10,0.4)" sw={4} /></g>; })}
      {Array.from({length: 60}, (_, i) => { const r = Math.floor(i / 8), c = i % 8; const k = (r + 0.5) / (rows + 1), kk = (r + 1.5) / (rows + 1); const xa = -S * (1 - k) + (c / 8) * 2 * S * (1 - k) + ((r % 2) * S) / 8 * (1 - k); const p0 = pr([xa, H * k, Z0 + S * k], cam), p1 = pr([xa, H * kk, Z0 + S * kk], cam); return <path key={`v${i}`} d={`M ${p0[0]} ${p0[1]} L ${p1[0]} ${p1[1]}`} stroke="rgba(90,60,20,0.3)" strokeWidth={3} />; })}
      {/* леса и верёвки по грани */}
      {(() => { const p = pr([-420, 300, Z0 + S * 0.22], cam), k = cam.f / (Z0 + S * 0.22); return <G x={p[0]} y={p[1] + 10} s={k * 0.9}><Scaffold h={340} w={240} /></G>; })()}
      {[[-200, 0.6], [200, 0.62]].map(([x, kk], i) => { const a = pr([x * (1 - kk), H * kk, Z0 + S * kk], cam), b = pr([x * 1.2, 0, Z0], cam); return <path key={`rope${i}`} d={`M ${a[0]} ${a[1]} Q ${(a[0] + b[0]) / 2 + 40} ${(a[1] + b[1]) / 2 + 60} ${b[0]} ${b[1]}`} fill="none" stroke="#6a4a24" strokeWidth={6} />; })}
      {[[-200, 0.18, 'work'], [120, 0.3, 'point'], [-60, 0.45, 'work'], [260, 0.12, 'carry'], [-380, 0.1, 'idle']].map(([x, k, a], i) => { const kk = k as number; const p = place((x as number) * (1 - kk), Z0 + S * kk, cam, H * kk); return <At key={i} x={p.x} y={p.y} s={p.s * 0.9}><Roundie id={`la${i}`} f={f + i * 13} look={i % 2 ? RL.worker2 : RL.worker} act={a as 'work'} facing={i % 2 ? -1 : 1} /></At>; })}
      {/* передний план: блок с инструментами и бригадир */}
      <Block x={500} y={1160} w={520} h={240} marks />
      <G x={420} y={920} r={-20}><rect x={-80} y={-10} width={160} height={20} rx={6} fill="#8a5a2c" stroke={INK} strokeWidth={5} /><path d="M 80 -14 L 130 -6 L 130 6 L 80 14 Z" fill="#c8743a" stroke={INK} strokeWidth={5} /></G>
      <G x={620} y={930} s={0.8}><Basket fill="grain" /></G>
      <At x={1460} y={1320} s={1.25}><Roundie id="labo" f={f} look={RL.scribe} act="look" facing={-1} /></At>
      <Label f={f} text={title} x={560} y={330} c="#2a1408" h="#fff4dc" />
      <Big f={f} text={big} x={560} y={220} />
    </EgFrame>
  );
};

/* 5. 3D-интерьер: тронный зал — статуи, жаровни, знамёна, столы с подношениями, лучи из окон */
export const KHall: React.FC<{title?: string; big?: string; ruler?: RLook; rulerAct?: 'idle' | 'point' | 'talk'; left?: RLook | null; right?: RLook | null; crownAt?: number}> = ({title, big, ruler = RL.cleo, rulerAct = 'idle', left = RL.caesar, right = RL.hepu, crownAt}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const cl = place(0, 1700, CAM, 40), cs = place(-150, 520), hp = place(160, 470);
  const pl = (x: number, z: number) => place(x, z);
  return (
    <EgFrame f={f} light={{dark: 0.42, tint: '#05030a', pools: [{x: cl.x, y: cl.y - 150, r: 620, c: '#ffc070', k: 0.6}, {x: 960, y: 900, r: 900, c: '#ffb060', k: 0.35}]}} bg="#2a2018">
      <RoomDefs />
      <ThroneHall f={f} childZ={500}>
        {/* статуи по бокам трона, знамёна, жаровни, столы */}
        {[-1, 1].map((sd) => { const p = pl(sd * 300, 1640); return <G key={`st${sd}`} x={p.x} y={p.y} s={p.s * 2.4}><Statue /></G>; })}
        {[-1, 1].map((sd) => [1300, 900].map((z) => { const p = pl(sd * 200, z); return <G key={`bz${sd}${z}`} x={p.x} y={p.y} s={p.s * 2.2}><Brazier f={f + z} /></G>; }))}
        {[-1, 1].map((sd) => { const p = pl(sd * 400, 1100); return <G key={`bn${sd}`} x={p.x} y={p.y} s={p.s * 2.6}><Banner f={f + sd * 7} c={sd < 0 ? '#a83a2a' : '#2a4a8a'} /></G>; })}
        {[-1, 1].map((sd) => { const p = pl(sd * 380, 700); return <G key={`ot${sd}`} x={p.x} y={p.y} s={p.s * 2.4}><OfferingTable /></G>; })}
        {(() => { const p = pl(-420, 560); return <G x={p.x} y={p.y} s={p.s * 2.6}><Pottery n={3} seed="hp" /></G>; })()}
        <At x={cl.x} y={cl.y} s={cl.s}><Roundie id="khc" f={f} look={crownAt !== undefined && f < crownAt ? {...ruler, crown: null} : ruler} act={rulerAct} /></At>
        {left && <At x={cs.x} y={cs.y} s={cs.s}><Roundie id="khs" f={f} look={left} act="talk" /></At>}
        {right && <At x={hp.x} y={hp.y} s={hp.s}><Roundie id="khh" f={f} look={right} act="look" facing={-1} /></At>}
      </ThroneHall>
      <Rays f={f} x={300} y={-60} ang={62} spread={14} len={1300} n={4} c="#fff1c4" k={0.13} />
      <Rays f={f} x={1620} y={-60} ang={118} spread={14} len={1300} n={4} c="#fff1c4" k={0.13} />
      <Dust f={f} id="khd" n={34} y0={100} y1={800} />
      <Label f={f} text={title} y={1010} />
      <Big f={f} text={big} y={150} />
    </EgFrame>
  );
};

/* 6. С воздуха: Нил к горизонту — поля с каналами, деревни, рощи, лодки под парусом, пирамиды в дымке, тени облаков */
export const KAerial: React.FC<{title?: string; big?: string; barge?: boolean}> = ({title, big, barge}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const cam: Cam = {x: 0, y: 900, f: 900, cx: 960, cy: 260};
  const river = (z: number) => -200 + Math.sin(z / 900) * 520;
  const zs = Array.from({length: 40}, (_, i) => 300 + i * i * 9);
  const L = zs.map((z) => pr([river(z) - 160, 0, z], cam)), Rr = zs.map((z) => pr([river(z) + 160, 0, z], cam));
  const t = 'dawn';
  const P = (x: number, z: number) => pr([x, 0, z], cam), K = (z: number) => 900 / z;
  return (
    <EgFrame f={f} light={lightOf(t)} bg={PAL[t].top}>
      <SkyT f={f} t={t} id="kae" />
      <G x={300} y={120} s={0.8}><Cloud w={400} /></G><G x={1500} y={90} s={0.6}><Cloud w={360} /></G>
      <rect x={-200} y={260} width={2400} height={1100} fill="#d8b47a" />
      {/* барханы пустыни по краям */}
      {Array.from({length: 18}, (_, i) => { const z = 500 + i * i * 22, x = (i % 2 ? 1 : -1) * (1400 + random(`dn${i}`) * 900); const p = P(x, z), k = K(z); return <path key={`d${i}`} d={`M ${p[0] - 260 * k} ${p[1]} q ${260 * k} ${-60 * k} ${520 * k} 0`} fill="#c8a468" stroke="#b8945a" strokeWidth={3} />; })}
      {/* поля полосами и каналы */}
      {zs.slice(0, -1).map((z, i) => { const z1 = zs[i + 1]; return [-1, 1].map((sd) => { const a = P(river(z) + sd * 160, z), b = P(river(z) + sd * 900, z), c = P(river(z1) + sd * 900, z1), d = P(river(z1) + sd * 160, z1); return <path key={`${i}${sd}`} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]} L ${d[0]} ${d[1]} Z`} fill={['#7aa05a', '#8ab468', '#a8b860', '#6e9a50'][(i + (sd > 0 ? 1 : 0)) % 4]} stroke="rgba(40,60,20,0.25)" strokeWidth={2} />; }); })}
      {zs.filter((_, i) => i % 4 === 2).map((z, i) => [-1, 1].map((sd) => { const a = P(river(z) + sd * 160, z), b = P(river(z) + sd * 880, z); return <path key={`cn${i}${sd}`} d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke="#4a8ab0" strokeWidth={Math.max(2, 10 * K(z))} />; }))}
      <path d={`M ${L.map((p) => p.join(' ')).join(' L ')} L ${[...Rr].reverse().map((p) => p.join(' ')).join(' L ')} Z`} fill="#4a8ab0" stroke={INK} strokeWidth={5} />
      {zs.filter((_, i) => i % 2 === 0).map((z, i) => { const p = P(river(z) + 40 * (i % 2 ? 1 : -1), z); return <path key={`w${i}`} d={`M ${p[0] - 30 * K(z)} ${p[1]} q ${15 * K(z)} -4 ${30 * K(z)} 0`} stroke="#bfe6ff" strokeWidth={3} fill="none" />; })}
      {/* деревни и пальмовые рощи у берегов */}
      {[[420, 700], [-560, 1300], [520, 2100], [-480, 3200]].map(([dx, z], i) => { const p = P(river(z) + dx, z), k = K(z); return <g key={`v${i}`}>{[0, 1, 2].map((j) => <G key={j} x={p[0] + (j - 1) * 120 * k} y={p[1] + (j % 2) * 20 * k} s={k * 0.6}><MudHouse w={160} /></G>)}{[0, 1, 2, 3].map((j) => <Palm key={`pp${j}`} x={p[0] + (j * 70 - 260) * k} y={p[1] + 30 * k} s={k * 0.9} c="#4a6a2a" f={f} />)}</g>; })}
      {[[600, 0], [1500, 40], [2600, -40], [4000, 20]].map(([z, dx], i) => { const p = P(river(z) + dx, z); return <g key={`b${i}`} transform={`translate(${p[0]} ${p[1] + Math.sin(f / 18 + i) * 2}) scale(${K(z) * 0.5})`}>{barge && i === 0 ? <g><path d="M -260 -10 C -200 50 200 50 270 -14 L 240 -40 C 120 -6 -120 -6 -230 -40 Z" fill="#d8a030" stroke={INK} strokeWidth={8} /><rect x={-80} y={-130} width={160} height={92} fill="#f4ecd8" stroke={INK} strokeWidth={6} /></g> : <Boat f={f} x={0} y={0} s={1} load={i === 1 ? 'block' : null} />}</g>; })}
      {/* тени облаков */}
      {[[-300, 900], [600, 1800]].map(([x, z], i) => { const p = P(x, z), k = K(z); return <ellipse key={`cs${i}`} cx={p[0]} cy={p[1]} rx={500 * k} ry={140 * k} fill="#000" opacity={0.1} />; })}
      {/* пирамиды у горизонта */}
      {[[1800, 6000, 700], [2500, 6400, 480], [1300, 6600, 400]].map(([x, z, s], i) => { const p = P(x, z), k = K(z); return <g key={`py${i}`}><path d={`M ${p[0] - s * k} ${p[1]} L ${p[0]} ${p[1] - s * k * 0.95} L ${p[0] + s * k} ${p[1]} Z`} fill="#f1d7a0" stroke={INK} strokeWidth={3} /><path d={`M ${p[0]} ${p[1] - s * k * 0.95} L ${p[0] + s * k} ${p[1]} L ${p[0] + s * k * 0.2} ${p[1]} Z`} fill="#c99f62" /></g>; })}
      <rect x={-200} y={230} width={2400} height={90} fill={PAL[t].haze} opacity={0.5} />
      <G x={1200} y={330}><Birds f={f} n={5} seed="aeb" /></G>
      <Label f={f} text={title} x={1300} y={1010} c="#2a1408" h="#fbe3b6" />
      <Big f={f} text={big} x={1300} y={170} />
    </EgFrame>
  );
};

/* 7. Стол писца сверху: папирус, рука с калямом, палетка, печати, хлеб, пиво, статуэтка, свитки */
export const KDesk: React.FC<{title?: string; big?: string; greek?: boolean; skin?: string}> = ({title, big, greek, skin = '#c08a5c'}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const k = (f % 120) / 120;
  return (
    <EgFrame f={f} light={{dark: 0.48, tint: '#050302', pools: [{x: 1450, y: 300, r: 950, c: '#ffa040', k: 0.7, flick: 0.06}]}} bg="#3a2414">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#6a4426" />
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M -200 ${i * 80 + Math.sin(i) * 10} C 600 ${i * 80 + 20} 1300 ${i * 80 - 20} 2200 ${i * 80}`} fill="none" stroke="#5a3820" strokeWidth={5} />)}
      {Array.from({length: 6}, (_, i) => <ellipse key={`kn${i}`} cx={random(`knx${i}`) * 1900} cy={random(`kny${i}`) * 1080} rx={30} ry={12} fill="none" stroke="#4a2c18" strokeWidth={4} />)}
      {/* циновка под папирусом */}
      <rect x={300} y={250} width={1240} height={630} fill="#c8a46a" stroke={INK} strokeWidth={6} transform="rotate(-4 900 560)" />
      {Array.from({length: 20}, (_, i) => <path key={`m${i}`} d={`M ${300 + i * 62} 250 L ${300 + i * 62} 880`} stroke="#a8844e" strokeWidth={4} transform="rotate(-4 900 560)" />)}
      <g transform="rotate(-4 900 560)">
        <rect x={360} y={300} width={1100} height={520} fill="#efdcaa" stroke={INK} strokeWidth={7} />
        {Array.from({length: 30}, (_, i) => <path key={i} d={`M 360 ${310 + i * 17} L 1460 ${310 + i * 17}`} stroke="#e4cf98" strokeWidth={3} />)}
        {greek ? ['ΠΥΡΑΜΙΔΕΣ ΘΑΥΜΑ ΜΕΓΑ', 'ΑΙΓΥΠΤΟΣ ΑΡΧΑΙΑ ΠΑΝΥ', 'ΟΙ ΒΑΣΙΛΕΙΣ ΕΠΟΙΗΣΑΝ', 'ΛΙΘΟΙ ΜΕΓΑΛΟΙ ΚΑΙ', 'ΕΤΗ ΠΟΛΛΑ'].map((tx, r) => <text key={r} x={420} y={392 + r * 80} fontFamily="Georgia, serif" fontSize={50} fill="#2a1408">{r < 4 ? tx : tx.slice(0, Math.floor(tx.length * k))}</text>) : [0, 1, 2, 3, 4].map((r) => <Hiero key={r} x={420} y={380 + r * 80} n={r < 4 ? 22 : Math.floor(22 * k)} seed={`kd${r}`} s={1.2} c={r % 2 ? '#8a2a1a' : '#2a1408'} />)}
        <rect x={320} y={290} width={50} height={540} rx={22} fill="#d8c08a" stroke={INK} strokeWidth={7} />
        <rect x={1450} y={290} width={50} height={540} rx={22} fill="#d8c08a" stroke={INK} strokeWidth={7} />
      </g>
      {/* палетка, кисти, печати */}
      <g transform="translate(1560 930) rotate(-8)"><rect x={-170} y={-40} width={340} height={80} rx={10} fill="#c8a878" stroke={INK} strokeWidth={6} /><circle cx={-110} cy={0} r={20} fill="#1a1412" stroke={INK} strokeWidth={4} /><circle cx={-56} cy={0} r={20} fill="#b8402a" stroke={INK} strokeWidth={4} /><rect x={0} y={-12} width={150} height={24} rx={6} fill="#8a6a3a" stroke={INK} strokeWidth={4} />{[20, 60, 100].map((x) => <rect key={x} x={x} y={-6} width={30} height={12} rx={5} fill="#c49a5a" stroke={INK} strokeWidth={2} />)}</g>
      {[[1700, 760], [1780, 800]].map(([x, y], i) => <g key={`sl${i}`} transform={`translate(${x} ${y})`}><circle r={32} fill={i ? '#3a6ab0' : '#c8902a'} stroke={INK} strokeWidth={5} /><circle r={16} fill="none" stroke={INK} strokeWidth={3} /></g>)}
      {/* еда и питьё писца */}
      <G x={200} y={420} s={1.2}><Bread x={0} y={0} /></G><G x={120} y={460} s={1.1}><Bread x={0} y={0} /></G>
      <G x={160} y={720} s={1}><BeerJar x={0} y={0} /></G>
      {/* статуэтка и свитки */}
      <G x={1750} y={560} s={0.5}><Statue /></G>
      {[[300, 990, -20], [440, 1030, 10], [600, 1000, 30]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><Scroll s={1.4} /></g>)}
      <Lamp f={f} x={1450} y={300} s={2} />
      <EgArm from={[1500, 1350]} to={[420 + Math.floor(22 * k) * 48 + 30, 720]} w={120} skin={skin}><g transform="rotate(-140) translate(0 70)"><rect x={-6} y={-150} width={12} height={150} fill="#c49a5a" stroke={INK} strokeWidth={4} /></g></EgArm>
      <Label f={f} text={title} y={1010} />
      <Big f={f} text={big} y={110} />
    </EgFrame>
  );
};

/* 8. Обратный план через пролом: лицо Картера в дыре, на переднем плане сокровища гробницы */
export const KThroughHole: React.FC<{title?: string}> = ({title}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const hole = 'M 860 260 L 930 220 L 1040 236 L 1150 280 L 1180 380 L 1140 480 L 1030 520 L 900 500 L 840 410 Z';
  return (
    <EgFrame f={f} light={{dark: 0.62, tint: '#020100', pools: [{x: 1020, y: 380, r: 520, c: '#ffc060', k: 0.8, flick: 0.07}, {x: 700, y: 900, r: 800, c: '#ffd060', k: 0.55}]}} bg="#0c0806" vig="#000">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#4a3624" />
      <Masonry cam={{x: 0, y: 0, f: 1000, cx: 960, cy: 540}} z={1000} a0={-1200} a1={1200} y0={-600} y1={600} bh={120} bw={240} c="rgba(0,0,0,0.35)" sw={5} />
      {/* роспись на стене гробницы */}
      {[200, 330, 1500, 1630].map((x, i) => <G key={i} x={x} y={640} s={1.3}><ReliefFigure pose={(i % 3) as 0 | 1 | 2} c={['#f4ead2', '#e8c060'][i % 2]} /></G>)}
      <path d="M -200 120 L 2200 120 M -200 160 L 2200 160" stroke="#2a4a8a" strokeWidth={12} />
      <Rays f={f} x={1010} y={380} ang={110} spread={30} len={900} n={5} c="#ffe0a0" k={0.12} />
      <path d={hole} fill="#120a06" stroke={INK} strokeWidth={8} />
      {[[880, 520], [1000, 540], [1140, 500]].map(([x, y], i) => <G key={`rb${i}`} x={x} y={y + 20} s={0.5}><Rock c="#6a5038" w={120} /></G>)}
      <g>
        <defs><clipPath id="kth"><path d={hole} /></clipPath></defs>
        <g clipPath="url(#kth)"><rect x={800} y={200} width={420} height={340} fill="#3a2410" /><At x={1010} y={830} s={0.62}><Roundie id="kcar" f={f} look={{...RL.modern, beard: 'full', cloth: '#c8b48a', hair: '#5a3a20', tie: false}} act="shock" /></At></g>
      </g>
      <g transform="translate(1150 470)"><rect x={-10} y={-50} width={20} height={50} fill="#fff4dc" stroke={INK} strokeWidth={4} /><path d={`M 0 -50 C 12 -70 ${8 + Math.sin(f / 3) * 3} -86 0 -94 C -8 -80 -10 -66 0 -50 Z`} fill="#ffb347" stroke={INK} strokeWidth={3} /></g>
      {/* сокровища: колесница, сундуки, статуи-стражи, кувшины */}
      <G x={1640} y={1060} s={1.6}><Statue c="#2a2420" /></G>
      <G x={240} y={1080} s={1.5}><Statue c="#2a2420" /></G>
      <G x={1450} y={940} s={1.3}><Wheel /></G>
      <G x={1300} y={1100} s={1.1}><Chest open /></G>
      <G x={460} y={1120} s={1}><Chest /></G>
      <G x={900} y={1180} s={1.2}><Pottery n={4} seed="thp" /></G>
      <Treasure f={f} x={700} y={1110} s={1.2} glow={0.6} />
      <Label f={f} text={title} y={80} c="#ffd8a0" h="#0c0806" />
    </EgFrame>
  );
};


/* 9. Погребальная камера в перспективе: красный гранит, саркофаг, факел (open — разграблена) */
export const KChamber: React.FC<{title?: string; big?: string; open?: boolean}> = ({title, big, open}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const W = 380, H = 340, N = 200, D = 900, cam: Cam = {...CAM, y: 170};
  const g = '#b05a4c';
  return (
    <EgFrame f={f} light={{dark: 0.6, tint: '#050202', pools: [{x: 1500, y: 360, r: 900, c: '#ffa040', k: 0.75, flick: 0.07}, {x: 900, y: 700, r: 600, c: '#ffb060', k: 0.35}]}} bg="#1a0a08" vig="#000">
      <RoomDefs />
      <Quad cam={cam} ps={[[-W, H, N], [W, H, N], [W, H, D], [-W, H, D]]} fill="#6a2a24" shade="u" />
      <Quad cam={cam} ps={[[-W, 0, N], [W, 0, N], [W, 0, D], [-W, 0, D]]} fill="#7a3a32" shade="u" />
      <Quad cam={cam} ps={[[-W, 0, D], [W, 0, D], [W, H, D], [-W, H, D]]} fill={g} shade="v" />
      <Quad cam={cam} ps={[[-W, 0, N], [-W, 0, D], [-W, H, D], [-W, H, N]]} fill={mix(g, '#000000', 0.12)} shade="l" />
      <Quad cam={cam} ps={[[W, 0, N], [W, 0, D], [W, H, D], [W, H, N]]} fill={mix(g, '#000000', 0.2)} shade="h" />
      <Masonry cam={cam} z={D} a0={-W} a1={W} y0={0} y1={H} bh={85} bw={190} c="rgba(40,0,0,0.45)" sw={4} />
      <Masonry cam={cam} x={-W} a0={N} a1={D} y0={0} y1={H} bh={85} bw={190} c="rgba(40,0,0,0.45)" sw={4} />
      <Masonry cam={cam} x={W} a0={N} a1={D} y0={0} y1={H} bh={85} bw={190} c="rgba(40,0,0,0.45)" sw={4} />
      {/* балки потолка */}
      {[360, 560, 760].map((z) => <Quad key={z} cam={cam} ps={[[-W, H, z], [W, H, z]]} fill="none" stroke="rgba(30,0,0,0.6)" sw={10} />)}
      {/* вентиляционный ход в стене */}
      <Quad cam={cam} ps={[[-60, 220, D - 1], [0, 220, D - 1], [0, 270, D - 1], [-60, 270, D - 1]]} fill="#1a0806" />
      <Box cam={cam} x0={-150} x1={170} y0={0} y1={110} z0={560} z1={720} c="#9a4a40" top="#b8645a" />
      {open && <Box cam={cam} x0={-60} x1={260} y0={110} y1={130} z0={470} z1={640} c="#a85448" top="#c06a5c" />}
      {open && <Quad cam={cam} ps={[[-130, 110.5, 580], [150, 110.5, 580], [150, 110.5, 700], [-130, 110.5, 700]]} fill="#1a0806" sw={3} />}
      {(() => { const [tx, ty] = pr([W - 4, 200, 420], cam), k = cam.f / 420; return <g transform={`translate(${tx} ${ty}) scale(${k * 0.6})`}><Glow id="kchg" x={0} y={-200} r={300} c="#ffa040" k={0.7} /><Torch3 f={f} s={1} /></g>; })()}
      {open && [[-260, 380], [220, 300], [-200, 300]].map(([x, z], i) => { const p = pr([x, 0, z], cam), k = cam.f / z; return <path key={i} d={`M ${p[0]} ${p[1]} l ${40 * k} ${-8 * k} l ${24 * k} ${12 * k} l ${-44 * k} ${10 * k} Z`} fill="#b86a3a" stroke={INK} strokeWidth={3} />; })}
      <Dust f={f} id="kchd" n={30} y0={200} y1={900} c="#ffc8a0" />
      <Label f={f} text={title} y={1000} />
      <Big f={f} text={big} y={150} />
    </EgFrame>
  );
};

/* 10. Библиотека Александрии в перспективе: стены-соты со свитками, стол, учёные */
export const KLibrary: React.FC<{title?: string; big?: string}> = ({title, big}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const W = 420, H = 360, N = 220, D = 1100;
  const cell = (x: number | null, z: number | null, y: number, a: number, k: string) => {
    const P = (u: number, v: number): [number, number, number] => (x !== null ? [x, v, u] : [u, v, z as number]);
    return <g key={k}><Quad ps={[P(a, y), P(a + 46, y), P(a + 46, y + 40), P(a, y + 40)]} fill="#3a2414" sw={2} />{(() => { const c = pr(P(a + 23, y + 20)), kk = 1000 / (x !== null ? a + 23 : (z as number)); return <circle cx={c[0]} cy={c[1]} r={14 * kk} fill="#efdcaa" stroke={INK} strokeWidth={2} />; })()}</g>;
  };
  const a = place(-140, 560), b = place(150, 620);
  return (
    <EgFrame f={f} light={{dark: 0.4, tint: '#050302', pools: [{x: 960, y: 420, r: 900, c: '#ffc070', k: 0.55}]}} bg="#3a2a1a">
      <RoomDefs />
      <Quad ps={[[-W, H, N], [W, H, N], [W, H, D], [-W, H, D]]} fill="#5a4030" shade="u" />
      <Quad ps={[[-W, 0, N], [W, 0, N], [W, 0, D], [-W, 0, D]]} fill="#a8805a" shade="u" />
      {Array.from({length: 10}, (_, i) => <Quad key={`ft${i}`} ps={[[-W, 0.3, N + i * 90], [W, 0.3, N + i * 90]]} fill="none" stroke="rgba(60,30,10,0.3)" sw={3} />)}
      <Quad ps={[[-W, 0, D], [W, 0, D], [W, H, D], [-W, H, D]]} fill="#8a6a48" shade="v" />
      <Quad ps={[[-W, 0, N], [-W, 0, D], [-W, H, D], [-W, H, N]]} fill="#7a5a3a" shade="l" />
      <Quad ps={[[W, 0, N], [W, 0, D], [W, H, D], [W, H, N]]} fill="#6a4a30" shade="h" />
      {Array.from({length: 5}, (_, r) => Array.from({length: 14}, (_, c) => cell(-W + 0.5, null, 30 + r * 60, N + 60 + c * 58, `l${r}${c}`)))}
      {Array.from({length: 5}, (_, r) => Array.from({length: 14}, (_, c) => cell(W - 0.5, null, 30 + r * 60, N + 60 + c * 58, `r${r}${c}`)))}
      {Array.from({length: 5}, (_, r) => Array.from({length: 14}, (_, c) => cell(null, D - 0.5, 30 + r * 60, -W + 20 + c * 58, `d${r}${c}`)))}
      <Box x0={-160} x1={160} y0={0} y1={80} z0={760} z1={860} c="#6a4224" top="#8a5a30" />
      <Quad ps={[[-120, 80.5, 780], [20, 80.5, 780], [20, 80.5, 840], [-120, 80.5, 840]]} fill="#efdcaa" sw={3} />
      {(() => { const p = pr([110, 80, 800]), k = 1000 / 800; return <G x={p[0]} y={p[1]} s={k * 0.9}><Lamp f={f} x={0} y={0} s={1} /></G>; })()}
      <At x={a.x} y={a.y} s={a.s}><Roundie id="lba" f={f} look={{...RL.caesar, hairStyle: 'curly', beard: 'full', crown: null}} act="talk" facing={1} /></At>
      <At x={b.x} y={b.y} s={b.s}><Roundie id="lbb" f={f} look={RL.scribe} act="look" facing={-1} hold={<Scroll s={0.8} open={0.6} />} /></At>
      <Rays f={f} x={960} y={-80} ang={90} spread={20} len={1200} n={4} c="#fff1c4" k={0.12} />
      <Dust f={f} id="lbd" n={26} y0={100} y1={800} />
      <Label f={f} text={title} y={1010} />
      <Big f={f} text={big} y={150} />
    </EgFrame>
  );
};

/* 11. Кабинет Шампольона (3D) */
import {Study, DeskLamp} from './room';
export const KStudy: React.FC<{title?: string; big?: string; shockAt?: number}> = ({title, big, shockAt}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const ch = place(-20, 420);
  const [lx, ly] = pr([150, 120, 340]);
  return (
    <EgFrame f={f} light={{dark: 0.55, tint: '#05030a', pools: [{x: lx, y: ly, r: 900, c: '#ffb050', k: 0.7, flick: 0.04}]}} bg="#2a2018">
      <RoomDefs />
      <Study f={f}><At x={ch.x} y={ch.y} s={ch.s}><Roundie id="champ" f={f} look={{...RL.modern, cloth: '#2a3a5a', tie: false}} acts={shockAt !== undefined ? [[0, 'think'], [shockAt, 'dance']] : [[0, 'think']]} /></At></Study>
      <DeskLamp f={f} at={[150, 78, 340]} />
      {/* стопки бумаг и свитки на столе */}
      {[[-180, 330], [-200, 360]].map(([x, z], i) => { const p = pr([x, 78, z]), k = 1000 / z; return <rect key={i} x={p[0] - 40 * k} y={p[1] - (12 + i * 10) * k} width={80 * k} height={(12 + i * 10) * k} fill="#f4ecd8" stroke={INK} strokeWidth={3} />; })}
      <Big f={f} text={big} y={110} />
      <Label f={f} text={title} y={1010} />
    </EgFrame>
  );
};
const S1: React.FC = () => <KTombPOV title="first person" />;
const S2: React.FC = () => <KOverShoulder title="over the shoulder" />;
const S3: React.FC = () => <KTopDown title="top-down view" />;
const S4: React.FC = () => <KLowAngle title="low angle" />;
const S5: React.FC = () => <KHall title="3D in 2D" />;
const S6: React.FC = () => <KAerial title="aerial view" />;
const S7: React.FC = () => <KDesk title="close-up from above" />;
const S8: React.FC = () => <KThroughHole title="reverse shot through the hole" />;
export const KINDS = [S1, S2, S3, S4, S5, S6, S7, S8];
export const KindsTest: React.FC = () => {
  const f = useCurrentFrame();
  const El = KINDS[Math.min(KINDS.length - 1, Math.floor(f / 90))];
  return <El />;
};
