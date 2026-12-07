// Ролик 4 — декорации мира ацтеков: озеро Тескоко, Теночтитлан, рынок, Великий храм, акведук, зверинец, Мачу-Пикчу, Теотиуакан.
import React from 'react';
import {random} from 'remotion';
import {INK, SW} from '../HepuTest';
import {SkyS, Sky4, Hills, GroundS, mix, blob, softRect, softLine, ink, Vol, Bloom, Hand} from './base4';
import {SoftTree, trap} from '../soft';
import {Fog, GroundMist, Haze, Far, Smoke, SunBeams, WaterSparkle, SunRise, Fireflies} from '../fx';
import {G, Birds, Reeds} from '../en03/props3';
import {Duck, Chicken, Dog, Llama} from './life4';
import {Forest, Bush, Rock, Tufts, Village, Canoe, Cactus, Platform, Tree, Fence} from './fill4';

const LAKE = '#5a8ab0';

// вулканы долины Мехико
const Volcanoes: React.FC<{id: string; c: string; snow?: boolean}> = ({id, c, snow = true}) => (
  <g>
    <path d={blob([[-200, 640], [180, 420], [300, 300], [380, 290], [500, 420], [900, 640]], `${id}v1`, 4)} fill={c} />
    <path d={blob([[1100, 640], [1420, 380], [1520, 260], [1600, 250], [1720, 380], [2200, 640]], `${id}v2`, 4)} fill={mix(c, '#000000', 0.06)} />
    {snow && <><path d={blob([[262, 330], [300, 300], [380, 290], [430, 340], [380, 350], [330, 345]], `${id}s1`, 2)} fill="#f4f6ff" /><path d={blob([[1480, 300], [1520, 260], [1600, 250], [1650, 300], [1600, 315], [1540, 310]], `${id}s2`, 2)} fill="#f4f6ff" /></>}
  </g>
);

/* озеро Тескоко: болотистый остров, тростник, кактус с орлом; k — рассвет 0→1 */
export const Lake: React.FC<{f: number; id: string; k?: number; island?: boolean; eagle?: boolean; huts?: number; t?: Sky4}> = ({f, id, k = 1, island = true, eagle = false, huts = 0, t = 'dawn'}) => (
  <g>
    <SkyS f={f} t={t} id={`${id}s`} clouds={2} />
    {t === 'dawn' && <SunRise id={`${id}sr`} k={k} x={1300} yFrom={720} yTo={470} horizon={640} />}
    <Far id={`${id}far`} blur={2.6}><Volcanoes id={`${id}vo`} c="#8a88a8" /></Far>
    <Haze id={`${id}hz`} y0={380} y1={680} c="#ffe0c0" k={0.45} />
    <path d="M -200 640 C 200 600 500 610 800 625 C 1200 600 1600 612 2200 630 L 2200 650 L -200 650 Z" fill="#7a9a5a" stroke={INK} strokeWidth={SW} />
    <Forest y={636} s={0.32} seed={`${id}fo`} kind="oak" c="#4a7a4a" gap={[700, 1300]} />
    <Village x0={1420} x1={1880} y={640} s={0.3} kind="adobe" seed={`${id}vl`} n={5} />
    <Village x0={-60} x1={360} y={642} s={0.28} kind="adobe" seed={`${id}vl2`} n={4} />
    <rect x={-200} y={640} width={2400} height={700} fill={LAKE} /><path d="M -200 640 H 2200" stroke={INK} strokeWidth={SW + 2} />
    <rect x={-200} y={640} width={2400} height={60} fill="#a8c8e0" opacity={0.6} />
    <WaterSparkle f={f} id={`${id}ws`} x0={900} x1={1700} y0={660} y1={1000} n={40} c="#fff6d8" />
    {island && <g>
      <path d={blob([[520, 760], [700, 700], [1000, 690], [1300, 710], [1460, 770], [1200, 820], [800, 820]], `${id}is`, 8)} fill="#8a9a5a" stroke={ink('#8a9a5a')} strokeWidth={10.2} />
      {Array.from({length: 8}, (_, i) => <G key={i} x={560 + i * 120} y={770 + (i % 2) * 20} s={0.5}><Reeds f={f + i * 5} n={6} c="#5a7a3a" /></G>)}
      {Array.from({length: huts}, (_, i) => <g key={`h${i}`} transform={`translate(${760 + i * 140} 760)`}><path d={blob([[-50, 0], [-50, -50], [0, -100], [50, -50], [50, 0]], `${id}hu${i}`, 3)} fill="#c8a868" stroke={ink('#c8a868')} strokeWidth={8.5} /><path d="M -14 0 L -14 -34 L 14 -34 L 14 0 Z" fill="#4a3424" /></g>)}
      {eagle && <g transform="translate(1000 720)">
        {/* кактус-нопаль */}
        {[[0, -60, 34, 50], [-40, -130, 30, 44], [40, -140, 30, 44], [0, -200, 28, 40]].map(([x, y, rx, ry], i) => <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#5a9a4a" stroke={ink('#5a9a4a')} strokeWidth={8.5} />{[-1, 1].map((sd) => <path key={sd} d={`M ${x + sd * rx * 0.5} ${y - ry * 0.3} l ${sd * 8} -4`} stroke="#f4f0d0" strokeWidth={3} />)}</g>)}
        {[[-40, -176], [40, -186]].map(([x, y], i) => <circle key={`fr${i}`} cx={x} cy={y} r={9} fill="#d84a6a" />)}
        {/* орёл со змеёй */}
        <g transform="translate(0 -250)">
          <path d={blob([[-90, -10], [-30, -60], [0, -40], [30, -60], [90, -10], [30, -20], [0, 10], [-30, -20]], `${id}eg`, 3)} fill="#6a4a2a" stroke={ink('#6a4a2a')} strokeWidth={8.5} />
          <circle cx={0} cy={-44} r={18} fill="#f4ecd8" stroke={ink('#f4ecd8')} strokeWidth={6.8} /><path d="M 14 -46 L 30 -40 L 16 -34 Z" fill="#e8b030" /><circle cx={6} cy={-48} r={3} fill="#1a1010" />
          <path d={`M 26 -38 C 50 ${-30 + Math.sin(f / 6) * 6} 40 0 70 ${10 + Math.sin(f / 5) * 6}`} stroke="#4a8a3a" strokeWidth={9} fill="none" strokeLinecap="round" />
        </g>
      </g>}
    </g>}
    <Canoe x={330} y={900} s={0.7} /><Canoe x={1580} y={860} s={0.55} /><Canoe x={1720} y={960} s={0.75} rower={false} />
    <GroundMist f={f} id={`${id}gm`} y={700} h={160} c="#fff0e0" k={0.55 * (t === 'dawn' ? 1 : 0.6)} />
    <G x={1760} y={1020} s={1.1}><Reeds f={f} n={9} c="#3a5a3a" /></G><G x={120} y={1030} s={0.9}><Reeds f={f + 9} n={7} c="#3a5a3a" /></G>
    <G x={420} y={260} s={0.9}><Birds f={f} n={5} seed={`${id}b`} /></G>
  </g>
);

// храм-пирамида с двумя святилищами (Templo Mayor)
export const TempleMayor: React.FC<{id: string; x: number; y: number; s?: number}> = ({id, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#paintTex)">
    {[0, 1, 2, 3].map((i) => <Vol key={i} id={`${id}st${i}`} d={softRect(-320 + i * 50, -(i + 1) * 80, 640 - i * 100, 82, `${id}st${i}`, 3, 6)} c={i % 2 ? '#d8c8a8' : '#e8d8b8'} light="left" />)}
    <path d={trap(-60, 60, 0, -40, 40, -320)} fill="#c8b898" stroke={ink('#c8b898')} strokeWidth={6.8} />
    {[-110, 110].map((sx, i) => <g key={i} transform={`translate(${sx} -320)`}>
      <Vol id={`${id}sh${i}`} d={softRect(-70, -110, 140, 110, `${id}sh${i}`, 2, 6)} c={i ? '#3a6ab0' : '#c8402a'} />
      <path d={blob([[-80, -110], [0, -170], [80, -110]], `${id}rf${i}`, 2)} fill={i ? '#2a4a8a' : '#8a2a1a'} stroke={ink('#8a2a1a')} strokeWidth={6.8} />
      <path d="M -20 0 L -20 -60 L 20 -60 L 20 0 Z" fill="#2a1a14" />
    </g>)}
  </g>
);

/* Теночтитлан: город на воде — дамбы, каналы, дома с плоскими крышами, храм, чинампы, каноэ */
export const Tenoch: React.FC<{f: number; id: string; t?: Sky4; smoke?: boolean; boats?: boolean}> = ({f, id, t = 'gold', smoke, boats = true}) => (
  <g>
    <SkyS f={f} t={t} id={`${id}s`} sun={t === 'gold' ? [1600, 180] : t === 'sunset' ? [1500, 420] : undefined} />
    <Far id={`${id}far`} blur={2.4}><Volcanoes id={`${id}vo`} c={t === 'dusk' ? '#5a5070' : '#9a9ab8'} /></Far>
    <Haze id={`${id}hz`} y0={380} y1={660} c={t === 'dusk' ? '#a88a9a' : '#fff0d0'} k={0.45} />
    <path d="M -200 620 C 300 590 700 600 1100 610 C 1500 592 1900 600 2200 612 L 2200 630 L -200 630 Z" fill="#7a9a5a" stroke={INK} strokeWidth={SW} />
    <Forest y={616} s={0.28} seed={`${id}fo`} kind="oak" c="#4a7a4a" />
    <rect x={-200} y={620} width={2400} height={700} fill={LAKE} /><path d="M -200 620 H 2200" stroke={INK} strokeWidth={SW + 2} />
    <WaterSparkle f={f} id={`${id}ws`} y0={640} y1={1060} n={36} c="#fff6d8" />
    {/* дамба через озеро */}
    <path d={blob([[-200, 900], [700, 760], [900, 720], [930, 740], [740, 790], [-200, 960]], `${id}cw`, 3)} fill="#c8b898" stroke={ink('#c8b898')} strokeWidth={8.5} />
    {/* остров-город */}
    <path d={blob([[560, 720], [1000, 650], [1500, 660], [1900, 720], [2100, 800], [1600, 840], [900, 820]], `${id}isl`, 6)} fill="#c8b890" />
    <g filter="url(#paintTex)">
      {Array.from({length: 16}, (_, i) => { const x = 720 + (i % 8) * 150 + (Math.floor(i / 8)) * 70, y = 720 + Math.floor(i / 8) * 60, w = 110, h = 50 + (i % 3) * 16; const c = ['#f0e4cc', '#e8d8bc', '#f4ead6'][i % 3]; return <g key={i}><Vol id={`${id}hs${i}`} d={softRect(x - w / 2, y - h, w, h, `${id}hs${i}`, 2, 5)} c={c} /><path d={`M ${x - w / 2} ${y - h} L ${x + w / 2} ${y - h}`} stroke="#c8402a" strokeWidth={6} />{i % 4 === 0 && <path d={blob([[x - 30, y - h], [x - 26, y - h - 26], [x + 26, y - h - 26], [x + 30, y - h]], `${id}gd${i}`, 2)} fill="#5a9a4a" />}</g>; })}
    </g>
    <TempleMayor id={`${id}tm`} x={1300} y={700} s={0.62} />
    {/* чинампы — грядки на воде */}
    {Array.from({length: 6}, (_, i) => <g key={`ch${i}`}><path d={softRect(120 + i * 290, 900 + (i % 2) * 40, 230, 40, `${id}ch${i}`, 3, 10)} fill="#6a9a4a" stroke={ink('#6a9a4a')} strokeWidth={6.8} />{Array.from({length: 6}, (_, q) => <circle key={q} cx={140 + i * 290 + q * 36} cy={896 + (i % 2) * 40} r={10} fill={['#e8c040', '#d84a6a', '#5aaa4a'][(q + i) % 3]} />)}</g>)}
    {boats && [0, 1, 2].map((i) => <g key={`bt${i}`} transform={`translate(${(300 + i * 600 + f * (1 + i * 0.3)) % 2200 - 100} ${1000 + i * 24 + Math.sin(f / 12 + i) * 3})`}><path d={blob([[-90, 0], [90, 0], [76, 16], [-76, 16]], `${id}cn${i}`, 2)} fill="#7a4a24" stroke={ink('#7a4a24')} strokeWidth={6.8} /><path d="M -10 0 L 30 -60" stroke="#5a3a1a" strokeWidth={5} /></g>)}
    {[[400, 1050], [1500, 1062], [1580, 1048]].map(([x, y], i) => <Duck key={`dk${i}`} f={f + i * 30} x={x} y={y} s={0.6} />)}
    {smoke && [900, 1300, 1700].map((x, i) => <Smoke key={x} f={f + i * 20} id={`${id}sm${i}`} x={x} y={680} s={1.6} c="#6a6070" k={0.4} drift={80} />)}
    <GroundMist f={f} id={`${id}gm`} y={660} h={120} c="#fff6ea" k={0.35} />
  </g>
);

/* рынок Тлателолко: навесы, корзины, какао-бобы, перья, кукуруза */
export const Market: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="day" id={`${id}s`} sun={[1700, 150]} />
    <Far id={`${id}far`} blur={2.4}><TempleMayor id={`${id}tm`} x={960} y={620} s={0.55} /></Far>
    <Haze id={`${id}hz`} y0={300} y1={640} c="#fff4e0" k={0.4} />
    <GroundS id={`${id}g`} y={620} c="#d8c098" />
    <g filter="url(#paintTex)">
      {[[260, '#c8402a'], [760, '#2a8a8a'], [1260, '#e8b030'], [1720, '#7a4a9a']].map(([x, c], i) => <g key={i} transform={`translate(${x} 700)`}>
        <path d={`M -150 0 L -150 -150 M 150 0 L 150 -150`} stroke="#6a4a2a" strokeWidth={9} strokeLinecap="round" />
        <path d={blob([[-190, -150], [-120, -190], [0, -200], [120, -190], [190, -150], [150, -130], [0, -140], [-150, -130]], `${id}aw${i}`, 4)} fill={c as string} stroke={ink(c as string)} strokeWidth={8.5} />
        <path d={softRect(-160, -40, 320, 40, `${id}tb${i}`, 2, 6)} fill="#a87a4a" stroke={ink('#a87a4a')} strokeWidth={6.8} />
        {i === 1 && <Chicken f={f} x={-200} y={60} s={0.6} />}{i === 2 && <Dog f={f} x={210} y={70} s={0.55} sit flip />}
        {Array.from({length: 4}, (_, q) => <g key={q} transform={`translate(${-110 + q * 72} -40)`}><path d={blob([[-28, 0], [-24, -30], [24, -30], [28, 0]], `${id}bs${i}${q}`, 2)} fill="#c8a060" stroke={ink('#c8a060')} strokeWidth={5.1} />{Array.from({length: 6}, (_, b) => <circle key={b} cx={-16 + (b % 3) * 16} cy={-32 - Math.floor(b / 3) * 10} r={7} fill={['#6a3a20', '#e8c040', '#5aaa4a', '#d84a6a'][(q + i) % 4]} />)}</g>)}
      </g>)}
    </g>
  </g>
);

/* акведук с холмов Чапультепек */
export const Aqueduct: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="gold" id={`${id}s`} sun={[300, 180]} />
    <Far id={`${id}far`}><Hills id={`${id}h`} y={560} c="#8aa07a" amp={90} /></Far>
    <Haze id={`${id}hz`} y0={300} y1={620} c="#fff0d0" k={0.45} />
    <Forest y={700} s={0.42} seed={`${id}fo`} kind="oak" c="#5a8a4a" />
    <Village x0={1300} x1={1900} y={712} s={0.32} kind="adobe" seed={`${id}vl`} n={6} />
    <rect x={-200} y={720} width={2400} height={600} fill={LAKE} /><path d="M -200 720 H 2200" stroke={INK} strokeWidth={SW + 2} />
    <WaterSparkle f={f} id={`${id}ws`} y0={740} y1={1060} n={30} />
    <g filter="url(#paintTex)">
      <Vol id={`${id}aq`} d={blob([[-200, 520], [2200, 640], [2200, 700], [-200, 580]], `${id}aq`, 3)} c="#c8b898" light="top" />
      {Array.from({length: 11}, (_, i) => { const x = -100 + i * 220, top = 580 + i * 12; return <path key={i} d={softRect(x, top, 46, 760 - top + 40, `${id}pl${i}`, 2, 6)} fill="#b8a888" stroke={ink('#b8a888')} strokeWidth={6.8} />; })}
      <path d={blob([[-200, 528], [2200, 648], [2200, 664], [-200, 544]], `${id}wt`, 2)} fill="#7ab8e0" />
    </g>
    <Canoe x={500} y={960} s={0.8} /><Canoe x={1400} y={1010} s={0.7} />
    {Array.from({length: 8}, (_, i) => { const q = ((f * 2 + i * 30) % 240) / 240; return <circle key={i} cx={-200 + q * 2400} cy={536 + q * 120} r={5} fill="#e8f6ff" opacity={0.8} />; })}
  </g>
);

/* зверинец императора: клетки-беседки, ягуар, орлы, попугаи */
export const Zoo: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="day" id={`${id}s`} clouds={2} />
    <Forest y={770} s={0.62} seed={`${id}fo`} kind="palm" c="#4a8a4a" />
    <GroundS id={`${id}g`} y={760} c="#8ab06a" tufts="#5a8a44" />
    <path d="M 760 1100 C 860 960 900 900 960 870 C 1020 900 1060 960 1160 1100 Z" fill="#d8c090" stroke={INK} strokeWidth={SW} />
    <g filter="url(#paintTex)">
      {[300, 960, 1620].map((x, i) => <g key={i} transform={`translate(${x} 860)`}>
        <path d={blob([[-240, 0], [-240, -330], [0, -440], [240, -330], [240, 0]], `${id}cg${i}`, 4)} fill={i === 1 ? '#f4ead2' : '#e8dcc0'} stroke={ink('#e8dcc0')} strokeWidth={10.2} opacity={0.55} />
        {Array.from({length: 9}, (_, q) => <path key={q} d={`M ${-220 + q * 55} 0 L ${-220 + q * 55} ${-330 + Math.abs(q - 4) * 8}`} stroke="#8a6a3a" strokeWidth={6} />)}
      </g>)}
      {/* ягуар */}
      <g transform="translate(300 850)"><path d={blob([[-130, 0], [-120, -80], [-40, -110], [80, -100], [140, -120], [170, -80], [140, -40], [120, 0]], `${id}jg`, 4)} fill="#e8b040" stroke={ink('#e8b040')} strokeWidth={8.5} />{Array.from({length: 12}, (_, q) => <circle key={q} cx={-100 + (q % 6) * 40} cy={-30 - Math.floor(q / 6) * 40} r={9} fill="none" stroke="#5a3a1a" strokeWidth={4} />)}<circle cx={150} cy={-96} r={5} fill="#1a1010" /><path d={`M -130 -40 C -180 ${-60 + Math.sin(f / 8) * 14} -200 -10 -170 20`} stroke="#e8b040" strokeWidth={14} fill="none" strokeLinecap="round" /></g>
    </g>
    {/* птицы в вольере */}
    {Array.from({length: 7}, (_, i) => { const a = f / 20 + i; const x = 960 + Math.cos(a) * 150, y = 640 + Math.sin(a * 1.3) * 90; return <g key={i} transform={`translate(${x} ${y}) scale(${Math.cos(a) > 0 ? 1 : -1} 1)`}><path d={`M -20 0 Q -10 ${-14 + Math.sin(f / 3 + i) * 8} 0 0 Q 10 ${-14 + Math.sin(f / 3 + i) * 8} 20 0`} stroke={['#d84a3a', '#2a8a5a', '#e8b030', '#3a6ad8'][i % 4]} strokeWidth={8} fill="none" strokeLinecap="round" /></g>; })}
    {[[110, 1000, '#e86a8a'], [640, 1040, '#f0c040'], [1290, 1030, undefined], [1820, 1000, '#e86a8a']].map(([x, y, fl], i) => <Bush key={`bu${i}`} x={x as number} y={y as number} s={0.9} flowers={fl as string | undefined} />)}
    <Tufts y0={880} y1={1070} n={22} seed={`${id}tf`} />
    {/* орёл на жерди */}
    <g transform="translate(1620 700)"><path d="M -60 40 L 60 40" stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" /><path d={blob([[-30, 40], [-36, -20], [0, -50], [36, -20], [30, 40]], `${id}ea`, 3)} fill="#6a4a2a" stroke={ink('#6a4a2a')} strokeWidth={6.8} /><circle cx={0} cy={-56} r={18} fill="#f4ecd8" stroke={ink('#f4ecd8')} strokeWidth={6.8} /><path d="M 14 -58 L 30 -52 L 16 -46 Z" fill="#e8b030" /></g>
  </g>
);

/* Мачу-Пикчу: горные пики, террасы, облака в долине */
export const Machu: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="day" id={`${id}s`} clouds={2} />
    <Far id={`${id}far`} blur={2.6}><Hills id={`${id}fh`} y={520} c="#8aa0b8" amp={150} n={7} peaks /></Far>
    <Haze id={`${id}hz`} y0={260} y1={620} c="#f0f6ff" k={0.5} />
    <path d={blob([[1180, 900], [1300, 420], [1380, 240], [1460, 230], [1520, 420], [1640, 900]], `${id}hp`, 6)} fill="#4a7a4a" stroke={ink('#4a7a4a')} strokeWidth={10.2} />
    <path d={blob([[-200, 1100], [-200, 700], [300, 640], [800, 620], [1300, 700], [1500, 900], [1500, 1100]], `${id}rd`, 6)} fill="#6a9a5a" />
    <g filter="url(#paintTex)">
      {Array.from({length: 5}, (_, i) => <path key={i} d={softRect(120 + i * 30, 700 + i * 60, 900 - i * 60, 40, `${id}tr${i}`, 3, 10)} fill="#7aaa5a" stroke={ink('#7aaa5a')} strokeWidth={6.8} />)}
      {Array.from({length: 10}, (_, i) => { const x = 360 + (i % 5) * 130, y = 680 - Math.floor(i / 5) * 70; return <g key={`h${i}`}><Vol id={`${id}mh${i}`} d={softRect(x - 50, y - 60, 100, 60, `${id}mh${i}`, 2, 5)} c="#b8b0a0" /><path d={blob([[x - 60, y - 60], [x, y - 110], [x + 60, y - 60]], `${id}mr${i}`, 2)} fill="#a8884a" stroke={ink('#a8884a')} strokeWidth={6.8} /></g>; })}
    </g>
    <Forest y={1000} x0={1350} x1={2100} s={0.5} seed={`${id}fo`} kind="pine" c="#3a6a4a" />
    {[[260, 1010], [1050, 990]].map(([x, y], i) => <Rock key={`rk${i}`} x={x} y={y} s={0.6} c="#9a948a" />)}
    <Llama f={f} x={1000} y={840} s={0.6} /><Llama f={f + 20} x={1120} y={860} s={0.5} flip />
    <Fog f={f} id={`${id}cl`} y0={820} y1={1060} c="#ffffff" k={0.45} speed={0.4} />
  </g>
);

/* Теотиуакан: Дорога мёртвых, Пирамида Солнца в траве, лучи заката */
export const Teotihuacan: React.FC<{f: number; id: string; t?: Sky4; pilgrims?: boolean}> = ({f, id, t = 'sunset'}) => (
  <g>
    <SkyS f={f} t={t} id={`${id}s`} sun={t === 'sunset' ? [1460, 480] : undefined} />
    {t === 'sunset' && <SunBeams f={f} id={`${id}sb`} x={1460} y={480} ang={180} spread={70} len={1700} n={7} k={0.18} w={90} />}
    <Far id={`${id}far`}><Hills id={`${id}fh`} y={680} c="#a86a6a" amp={50} /></Far>
    <g opacity={0.92}><Platform x={1650} y={810} s={0.9} c="#b8886a" steps={4} /><Platform x={150} y={815} s={0.7} c="#b8886a" /></g>
    <g transform="translate(800 820)" filter="url(#paintTex)">
      {[0, 1, 2, 3, 4].map((i) => <Vol key={i} id={`${id}py${i}`} d={softRect(-560 + i * 100, -(i + 1) * 90, 1120 - i * 200, 92, `${id}py${i}`, 4, 8)} c={i % 2 ? '#b8805a' : '#c8906a'} light="right" />)}
      <path d={trap(-60, 60, 0, -40, 40, -450)} fill="#a8704a" stroke={ink('#a8704a')} strokeWidth={8.5} />
      {Array.from({length: 14}, (_, i) => <path key={i} d={`M ${-500 + i * 74} ${-20 - (i % 4) * 90} q 6 -18 12 -24`} stroke="#6a8a3a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>
    <Haze id={`${id}hz`} y0={480} y1={820} c="#ffc890" k={0.45} />
    <GroundS id={`${id}g`} y={820} c="#c89a6a" tufts="#7a8a4a" />
    <path d={blob([[880, 820], [1040, 820], [1300, 1100], [620, 1100]], `${id}rd`, 4)} fill="#d8b080" opacity={0.8} />
    {[[420, 880, 0.55], [1430, 885, 0.6], [240, 960, 0.8], [1640, 970, 0.85]].map(([x, y, s], i) => <Platform key={`pf${i}`} x={x} y={y} s={s} c="#c0906a" steps={2} />)}
    {[[90, 1040], [1820, 1050], [560, 1070]].map(([x, y], i) => <Cactus key={`ca${i}`} x={x} y={y} s={0.7} agave={i !== 1} />)}
    {[[700, 1050], [1250, 1040]].map(([x, y], i) => <Rock key={`rk${i}`} x={x} y={y} s={0.5} c="#b09078" />)}
    <Tufts y0={840} y1={1060} n={20} c="#7a8a4a" seed={`${id}tf`} />
    <Fog f={f} id={`${id}dust`} y0={820} y1={1040} c="#ffd0a0" k={0.25} n={6} speed={0.6} />
  </g>
);

// маленькие картинки-медальоны для отметок шкалы (по подписи)
const IK = '#3a2410';
export const iconFor = (label: string): React.ReactNode => {
  const l = label.toLowerCase();
  if (l.includes('asia') || l.includes('samurai')) return <g stroke={IK} strokeWidth={4}><path d="M -20 40 L -20 0 L 20 0 L 20 40 Z" fill="#8a3a2a" /><path d="M -46 0 L 0 -16 L 46 0 L 34 -8 L 0 -22 L -34 -8 Z" fill="#3a3a4a" /><path d="M -14 -22 L -14 -40 L 14 -40 L 14 -22" fill="#8a3a2a" /><path d="M -34 -40 L 0 -54 L 34 -40 Z" fill="#3a3a4a" /></g>;
  if (l.includes('science')) return iconFor('darwin');
  if (l.includes('politics')) return iconFor('lincoln');
  if (l.includes('americas')) return iconFor('aztec');
  if (l.includes('oxford') || l.includes('europe')) return <g fill="#c8b090" stroke={IK} strokeWidth={4}><path d="M -40 40 L -40 -10 L -20 -10 L -20 -40 L 0 -60 L 20 -40 L 20 -10 L 40 -10 L 40 40 Z" /><path d="M -6 40 L -6 16 L 6 16 L 6 40" fill={IK} /></g>;
  if (l.includes('nintendo')) return <g stroke={IK} strokeWidth={3}>{[-18, 0, 18].map((x, i) => <g key={x} transform={`rotate(${(i - 1) * 14})`}><rect x={x - 16} y={-34} width={32} height={50} rx={5} fill="#fff8ea" /><circle cx={x} cy={-10} r={8} fill={['#c8402a', '#2a6a4a', '#e8b030'][i]} strokeWidth={0} /></g>)}</g>;
  if (l.includes('tenoch') || l.includes('aztec') || l.includes('start') || l.includes('end')) return <g stroke={IK} strokeWidth={4}><path d="M -46 40 L -34 10 L 34 10 L 46 40 Z M -30 10 L -20 -16 L 20 -16 L 30 10 Z" fill="#e0d0b0" /><path d="M -18 -16 L -18 -40 L -4 -40 L -4 -16 Z" fill="#c8402a" /><path d="M 4 -16 L 4 -40 L 18 -40 L 18 -16 Z" fill="#3a6ab0" /></g>;
  if (l.includes('harvard')) return <g stroke={IK} strokeWidth={4}><path d="M -44 40 L -44 -10 L 44 -10 L 44 40 Z" fill="#b85a3a" /><path d="M -50 -10 L 0 -44 L 50 -10 Z" fill="#4a4a5a" />{[-26, 0, 26].map((x) => <rect key={x} x={x - 6} y={4} width={12} height={16} fill="#f4ead6" strokeWidth={2} />)}</g>;
  if (l.includes('lighter')) return <g stroke={IK} strokeWidth={4}><path d="M -26 40 C -36 0 -20 -10 0 -10 C 20 -10 36 0 26 40 Z" fill="#d8eef0" /><path d="M 0 -14 C 16 -30 10 -46 0 -56 C -10 -44 -14 -30 0 -14 Z" fill="#8ac8ff" /></g>;
  if (l.includes('fax') || l.includes('telephone')) return <g stroke={IK} strokeWidth={4}><path d="M -40 30 L -40 -20 L 40 -20 L 40 30 Z" fill="#c8a060" /><path d="M -30 -20 L -30 -46 L 30 -46 L 30 -20" fill="#f4ead6" /><circle cx={0} cy={6} r={12} fill="#2a2a32" /></g>;
  if (l.includes('1977')) return <g stroke={IK} strokeWidth={4}><rect x={-40} y={-30} width={80} height={60} rx={8} fill="#2a2a3a" /><circle cx={-16} cy={-36} r={14} fill="#8a8a9a" /><circle cx={16} cy={-36} r={14} fill="#8a8a9a" /><path d="M 40 -10 L 56 -20 L 56 20 L 40 10 Z" fill="#2a2a3a" /></g>;
  if (l.includes('darwin')) return <g stroke={IK} strokeWidth={4}><path d="M -30 10 C -30 -20 20 -24 30 0 C 20 10 0 20 -30 10 Z" fill="#8a6a4a" /><path d="M 30 0 L 46 4 L 30 8 Z" fill="#e8a030" /><path d="M -20 14 L -24 34 M -4 16 L -4 34" /></g>;
  if (l.includes('lincoln')) return <g stroke={IK} strokeWidth={4}><path d="M -40 20 L 40 20 L 34 12 L -34 12 Z M -24 12 L -26 -40 L 26 -40 L 24 12 Z" fill="#1e1c24" /></g>;
  if (l.includes('born')) return <g stroke={IK} strokeWidth={3}><path d="M 0 -34 L 9 -10 L 34 -10 L 14 6 L 22 30 L 0 16 L -22 30 L -14 6 L -34 -10 L -9 -10 Z" fill="#ffd45a" /></g>;
  return null;
};

/* шкала времени на пергаменте: длинная полоса Оксфорда, короткая — империи ацтеков */
export const Timeline: React.FC<{id: string; k?: number; marks?: [number, string, string][]; from?: number; to?: number}> = ({id, k = 1, marks = [], from = 1000, to = 2030}) => {
  const X = (y: number) => 160 + ((y - from) / (to - from)) * 1600;
  return (
    <g>
      {/* лента времени: пергаментная полоса с тенью */}
      <path d={softRect(X(from) - 20, 540, X(to) - X(from) + 40, 40, `${id}rib`, 2, 18)} fill="#d8bc88" stroke="#8a6a3a" strokeWidth={4} />
      <path d={`M ${X(from)} 560 L ${X(to)} 560`} stroke="#8a6a3a" strokeWidth={3} strokeDasharray="14 10" />
      {marks.map(([y, label, c], i) => { const hy = 520 - (i % 3) * 125; const ic = iconFor(label); return <g key={i} opacity={Math.min(1, Math.max(0, k * marks.length - i))}>
        <path d={`M ${X(y)} 560 L ${X(y)} ${hy}`} stroke={c} strokeWidth={5} />
        <circle cx={X(y)} cy={560} r={16} fill={c} stroke="#3a2410" strokeWidth={4} />
        {ic && <g transform={`translate(${X(y)} ${hy - 50})`}><circle r={44} fill="#f6ead0" stroke={c} strokeWidth={6} /><g transform="scale(0.7)">{ic}</g></g>}
        <Hand x={X(y)} y={ic ? hy - 118 : hy - 30} text={label} size={50} color={c} />
      </g>; })}
      {Array.from({length: Math.floor((to - from) / 100) + 1}, (_, i) => { const y = Math.ceil(from / 100) * 100 + i * 100; return y <= to ? <g key={`t${i}`}><path d={`M ${X(y)} 550 L ${X(y)} 570`} stroke="#3a2410" strokeWidth={4} /><Hand x={X(y)} y={610} text={`${y}`} size={32} color="#6a4a2a" /></g> : null; })}
    </g>
  );
};
export const Bar: React.FC<{id: string; y: number; a: number; b: number; k: number; c: string; label: string; from?: number; to?: number}> = ({id, y, a, b, k, c, label, from = 1000, to = 2030}) => {
  const X = (v: number) => 160 + ((v - from) / (to - from)) * 1600;
  const x1 = X(a) + (X(b) - X(a)) * k;
  return <g><path d={softRect(X(a), y - 22, Math.max(4, x1 - X(a)), 44, `${id}bar`, 1.5, 14)} fill={c} stroke={ink(c)} strokeWidth={6.8} /><Hand x={X(a)} y={y - 46} text={label} size={40} color={ink(c, 0.35)} anchor="start" /></g>;
};
