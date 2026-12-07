// Ролик 4 — декорации: средневековый Оксфорд, Париж, библиотека, аудитория, Кембридж, карта «двух коробок».
import React from 'react';
import {random} from 'remotion';
import {INK} from '../HepuTest';
import {SkyS, Sky4, Hills, GroundS, mix, blob, softRect, softLine, ink, Vol, Bloom, Candle, Lantern, Book, Parchment, Hand} from './base4';
import {StoryHouse, Cobbles, SoftTree, arch, trap} from '../soft';
import {Fog, GroundMist, Haze, Far, Smoke, DustMotes, SunBeams, Rain, WaterSparkle} from '../fx';
import {G, Birds} from '../en03/props3';
import {Cat, Pigeon, Puddle, Laundry, Chicken, Dog, Duck, Barrel, Crate} from './life4';
import {Forest, Bush, Rock, Tufts, Village, Fence, Tree} from './fill4';

/* Оксфордская улица: дома «как в книжке», мостовая, фонари/факелы, туман по вечерам */
export const OxStreet: React.FC<{f: number; id: string; t?: Sky4; lamps?: boolean; fog?: boolean; spire?: boolean}> = ({f, id, t = 'dusk', lamps = true, fog = true, spire = true}) => {
  const night = t === 'night' || t === 'dusk';
  return (
    <g>
      <SkyS f={f} t={t} id={`${id}s`} moon={night ? [1180, 190] : undefined} sun={t === 'gold' || t === 'day' ? [1500, 160] : undefined} />
      <Far id={`${id}far`} blur={2.4}><path d={blob([[-200, 780], [-200, 560], [140, 540], [190, 420], [210, 290], [230, 420], [300, 540], [620, 560], [720, 470], [770, 380], [820, 470], [900, 560], [1200, 540], [1260, 360], [1290, spire ? 230 : 360], [1320, 360], [1380, 540], [1700, 560], [1780, 440], [1830, 470], [2200, 540], [2200, 780]], `${id}fr`, 4)} fill={night ? '#3e3660' : '#9a94b8'} /></Far>
      <Haze id={`${id}hz`} y0={420} y1={800} c={night ? '#9a86b0' : '#e8e4f4'} k={0.45} />
      <g filter="url(#paintTex)">
        <StoryHouse id={`${id}h1`} x={-60} y={880} w={380} h={420} wall="#d8c8a8" roof="#5a4a6a" lean={-10} lit={night ? 0.6 : 0} />
        <StoryHouse id={`${id}h2`} x={330} y={880} w={300} h={360} wall="#c8a888" roof="#7a3a3a" lean={8} lit={night ? 0.5 : 0} timber={false} />
        <SoftTree id={`${id}t1`} x={720} y={890} s={1.05} c={night ? '#3a6a4a' : '#5a9a4a'} />
        <StoryHouse id={`${id}h3`} x={1280} y={880} w={340} h={460} wall="#d0b898" roof="#4a5a7a" lean={12} lit={night ? 0.55 : 0} light="right" />
        <StoryHouse id={`${id}h4`} x={1640} y={880} w={360} h={380} wall="#bfa0a0" roof="#5a3a4a" lean={-6} lit={night ? 0.6 : 0} timber={false} light="right" />
      </g>
      {night && [[150, 720], [480, 700], [1440, 650], [1780, 720]].map(([x, y], i) => <Bloom key={i} id={`${id}wb${i}`} x={x} y={y} r={180} c="#ffc870" k={0.35} f={f} flick={0.03} />)}
      <Smoke f={f} id={`${id}sm`} x={1560} y={360} s={0.7} c={night ? '#9a90b0' : '#e8e4ee'} k={0.35} />
      <path d={blob([[-200, 870], [960, 884], [2200, 870], [2200, 1300], [-200, 1300]], `${id}gr`, 4)} fill={night ? '#5a4a58' : '#a89888'} />
      <Cobbles id={`${id}cb`} y0={880} y1={1090} c={night ? '#6e5e6c' : '#b8a898'} />
      {/* 26.11 живые детали: бельё через улицу, кошка на окне, голуби днём, лужи с отсветом фонарей ночью */}
      <Cat f={f} x={1450} y={660} s={0.32} c={night ? '#3a3a44' : '#8a6a4a'} />
      {!night && [[420, 1060], [480, 1080], [1560, 1070]].map(([x, y], i) => <Pigeon key={i} f={f} x={x} y={y} s={0.9} flip={i === 2} />)}
      {night && [[620, 1040], [1220, 1060]].map(([x, y], i) => <Puddle key={i} f={f} x={x} y={y} w={180} glow="#ffcf7a" />)}
      {lamps && [600, 1180].map((x, i) => <g key={x}>
        {night && <ellipse cx={x} cy={950} rx={200} ry={38} fill="#ffc870" opacity={0.22} />}
        <path d={softLine([[x, 960], [x - 4, 800], [x + 6, 680], [x + 30, 640]], `${id}lp${i}`, 2)} stroke="#241c2a" strokeWidth={22.1} fill="none" />
        <Lantern f={f} id={`${id}ln${i}`} x={x + 36} y={660} s={1} c={night ? '#ffd27a' : '#f4e8c8'} />
      </g>)}
      {fog && <Fog f={f} id={`${id}fog`} y0={720} y1={1000} c={night ? '#c8bce0' : '#ffffff'} k={night ? 0.3 : 0.2} />}
      {!night && <G x={300} y={200} s={0.9}><Birds f={f} n={4} seed={`${id}b`} /></G>}
    </g>
  );
};

/* городок 1096: река, деревянные дома, мельница, холм с замком, поле */
export const OxTown1096: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="gold" id={`${id}s`} sun={[1550, 200]} />
    <Far id={`${id}far`} blur={2}><Hills id={`${id}h1`} y={600} c="#9ab89a" amp={60} /></Far>
    <Haze id={`${id}hz`} y0={420} y1={700} c="#fff0d0" k={0.5} />
    <Forest y={660} s={0.36} seed={`${id}fo`} kind="oak" c="#5a8a4a" gap={[1200, 1700]} />
    <Hills id={`${id}h2`} y={680} c="#7aa06a" amp={40} />
    {/* норманнский холм с деревянной крепостью */}
    <path d={blob([[1240, 700], [1360, 540], [1520, 520], [1640, 700]], `${id}mt`, 5)} fill="#6a9a5a" />
    <g filter="url(#paintTex)">{[[1400, 540, 80, 90], [1480, 520, 70, 120]].map(([x, y, w, h], i) => <g key={i}><Vol id={`${id}tw${i}`} d={softRect(x, y - h, w, h, `${id}tw${i}`, 3, 6)} c="#a8805a" /><path d={blob([[x - 10, y - h], [x + w / 2, y - h - 50], [x + w + 10, y - h]], `${id}tr${i}`, 2)} fill="#6a4a3a" stroke={ink('#6a4a3a')} strokeWidth={6.8} /></g>)}</g>
    <GroundS id={`${id}g`} y={700} c="#8ab06a" tufts="#5a8a44" />
    {/* поле с бороздами и стога */}
    {Array.from({length: 7}, (_, i) => <path key={`fu${i}`} d={`M ${620 + i * 30} 712 L ${420 + i * 90} 800`} stroke="#6a8a4a" strokeWidth={5} />)}
    {[[1080, 760], [1180, 770]].map(([x, y], i) => <g key={`hs${i}`} transform={`translate(${x} ${y})`}><path d="M -50 0 C -50 -60 -20 -90 0 -90 C 20 -90 50 -60 50 0 Z" fill="#e0b860" stroke={INK} strokeWidth={6} /><path d="M -30 -20 Q 0 -30 30 -20 M -36 -50 Q 0 -60 36 -50" stroke="#b88a3a" strokeWidth={4} fill="none" /></g>)}
    <Village x0={1660} x1={2040} y={720} s={0.4} kind="euro" seed={`${id}vl`} n={3} />
    <path d={blob([[-200, 860], [300, 820], [800, 850], [1300, 810], [2200, 840], [2200, 920], [1300, 890], [800, 930], [300, 900], [-200, 940]], `${id}rv`, 6)} fill="#6aa0c8" />
    <WaterSparkle f={f} id={`${id}ws`} y0={820} y1={920} n={24} />
    <g filter="url(#paintTex)">
      {[[60, 300, 220], [380, 240, 180], [1720, 260, 200]].map(([x, w, h], i) => <StoryHouse key={i} id={`${id}hs${i}`} x={x} y={800} w={w} h={h} wall={['#c8b08a', '#b8a07a', '#d0b890'][i]} roof="#a8884a" lean={(i - 1) * 6} lit={0} timber={i !== 1} />)}
      <SoftTree id={`${id}tr`} x={1000} y={790} s={0.9} c="#5a9a4a" />
    </g>
    <Fence x0={-100} x1={700} y={1050} s={0.9} c="#9a7048" />
    {[[1500, 1050], [1860, 1040]].map(([x, y], i) => <Bush key={`bu${i}`} x={x} y={y} s={0.9} />)}
    <Barrel x={720} y={1010} s={0.7} /><Crate x={800} y={1020} s={0.6} />
    <Tufts y0={940} y1={1070} n={16} seed={`${id}tf`} />
    <Smoke f={f} id={`${id}sm`} x={540} y={520} s={0.6} c="#f0ece4" k={0.35} />
    <G x={500} y={240} s={0.8}><Birds f={f} n={5} seed={`${id}b`} /></G>
    {[[240, 960], [320, 980], [1580, 970]].map(([x, y], i) => <Chicken key={i} f={f + i * 13} x={x} y={y} s={0.7} flip={i === 1} c={i === 2 ? '#c8783a' : '#f4ead6'} />)}
    <Dog f={f} x={1360} y={1000} s={0.7} sit />
    <Duck f={f} x={900} y={880} s={0.7} />
  </g>
);

/* ворота Парижа: городская стена, стража, дорога, указ на воротах */
export const ParisGate: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="storm" id={`${id}s`} clouds={4} />
    <Far id={`${id}far`} blur={2.5}><path d={blob([[700, 520], [760, 380], [800, 300], [840, 380], [900, 520]], `${id}nd`, 3)} fill="#5a6070" /></Far>
    <g filter="url(#paintTex)">
      <Vol id={`${id}wl`} d={blob([[-200, 900], [-200, 420], [2200, 440], [2200, 900]], `${id}wl`, 6)} c="#a8a098" light="top" />
      {Array.from({length: 22}, (_, i) => <path key={i} d={softRect(-200 + i * 110, 380, 70, 50, `${id}cr${i}`, 2, 4)} fill="#a8a098" stroke={ink('#a8a098')} strokeWidth={6.8} />)}
      {Array.from({length: 5}, (_, r) => <path key={`r${r}`} d={softLine([[-200, 500 + r * 80], [2200, 510 + r * 80]], `${id}rl${r}`, 3)} stroke={ink('#a8a098', 0.3)} strokeWidth={6.8} fill="none" />)}
      <path d={blob([[760, 900], [760, 600], [960, 500], [1160, 600], [1160, 900]], `${id}gt`, 3)} fill="#2a2430" stroke={ink('#a8a098')} strokeWidth={13.6} />
      {Array.from({length: 7}, (_, i) => <path key={`p${i}`} d={`M ${790 + i * 54} 560 L ${790 + i * 54} 900`} stroke="#4a4048" strokeWidth={10} />)}
      <Vol id={`${id}t1`} d={softRect(560, 300, 180, 600, `${id}t1`, 4, 10)} c="#b0a8a0" /><Vol id={`${id}t2`} d={softRect(1180, 300, 180, 600, `${id}t2`, 4, 10)} c="#b0a8a0" light="right" />
      {[650, 1270].map((x, i) => <path key={i} d={blob([[x - 110, 310], [x, 200], [x + 110, 310]], `${id}tp${i}`, 3)} fill="#5a6a8a" stroke={ink('#5a6a8a')} strokeWidth={8.5} />)}
      <path d={softRect(880, 640, 160, 110, `${id}dc`, 3, 6)} fill="#f4ead2" stroke={ink('#f4ead2')} strokeWidth={6.8} />
      {[0, 1, 2, 3].map((i) => <path key={`dl${i}`} d={`M 900 ${670 + i * 20} L 1020 ${670 + i * 20}`} stroke="#8a7a5a" strokeWidth={4} />)}
      <circle cx={960} cy={740} r={14} fill="#c8402a" />
    </g>
    <GroundS id={`${id}g`} y={900} c="#8a8478" />
    <Rain f={f} id={`${id}rn`} n={70} groundY={960} dark={0.08} />
  </g>
);

/* библиотека/скрипторий: полки, окно с лучами, свечи, пылинки */
export const Library: React.FC<{f: number; id: string; beams?: boolean; night?: boolean}> = ({f, id, beams = true, night}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill={night ? '#3a2a24' : '#5a4230'} />
    {Array.from({length: 12}, (_, r) => <path key={r} d={softLine([[-200, r * 90], [2200, r * 90 + 6]], `${id}wl${r}`, 2)} stroke={night ? '#2e2018' : '#4a3626'} strokeWidth={3} fill="none" />)}
    <g filter="url(#paintTex)">
      <path d={arch(1520, 560, 280, 440)} fill={night ? '#2a3456' : '#fff0c8'} stroke="#2a1a14" strokeWidth={13.6} />
      <path d="M 1520 130 L 1520 560 M 1380 360 L 1660 360" stroke="#3a2a1e" strokeWidth={12} />
      {[0, 1, 2].map((r) => <g key={r}><path d={softRect(80, 260 + r * 200, 900, 20, `${id}sh${r}`, 2, 4)} fill="#3a2618" stroke="#24160e" strokeWidth={6.8} />{Array.from({length: 22}, (_, i) => { const c = ['#8a2a2a', '#2a4a6a', '#5a6a2a', '#a87a3a', '#4a2a5a'][(i + r) % 5]; const h = 90 - ((i * 7 + r) % 4) * 8; return <path key={i} d={softRect(96 + i * 40, 260 + r * 200 - h, 32, h, `${id}b${r}${i}`, 1.5, 4)} fill={c} stroke={ink(c)} strokeWidth={5.1} />; })}</g>)}
    </g>
    <path d={blob([[-200, 880], [2200, 876], [2200, 1300], [-200, 1300]], `${id}fl`, 3)} fill={night ? '#2a1e16' : '#3a2a1e'} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-200 + i * 300} 880 L ${-600 + i * 400} 1300`} stroke="#2a1c12" strokeWidth={6.8} />)}
    {beams && !night && <><SunBeams f={f} id={`${id}sb`} x={1520} y={360} ang={150} spread={22} len={1500} n={4} k={0.3} w={170} /><DustMotes f={f} id={`${id}dm`} x0={500} y0={300} x1={1500} y1={900} n={60} /></>}
    {night && <Bloom id={`${id}mn`} x={1600} y={240} r={200} c="#c8d0ff" k={0.3} />}
  </g>
);
// стол писца с открытой книгой и свечой
export const Desk: React.FC<{f: number; id: string; x: number; y: number; book?: boolean; candle?: boolean}> = ({f, id, x, y, book = true, candle = true}) => (
  <g>
    <path d={softRect(x - 260, y - 140, 520, 30, `${id}dt`, 2, 6)} fill="#6a4a30" stroke={ink('#6a4a30')} strokeWidth={8.5} />
    <path d={`M ${x - 230} ${y - 110} L ${x - 226} ${y} M ${x + 230} ${y - 110} L ${x + 226} ${y}`} stroke="#3a2618" strokeWidth={12} strokeLinecap="round" />
    {book && <g transform={`translate(${x - 60} ${y - 140})`}><Book open s={1.2} /></g>}
    {candle && <Candle f={f} id={`${id}cn`} x={x + 160} y={y - 140} s={0.9} />}
  </g>
);

/* аудитория: кафедра, скамьи, свечи, витраж */
export const LectureHall: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#6a5040" />
    <g filter="url(#paintTex)">
      {[260, 960, 1660].map((x, i) => <g key={i}><path d={arch(x, 620, 240, 480)} fill="#4a3628" stroke="#2a1c14" strokeWidth={11.9} />{i === 1 && <><path d={arch(x, 600, 180, 420)} fill="#3a5a8a" />{Array.from({length: 12}, (_, q) => <path key={q} d={softRect(x - 80 + (q % 3) * 56, 300 + Math.floor(q / 3) * 70, 46, 60, `${id}gs${q}`, 1.5, 4)} fill={['#c8402a', '#e8b040', '#3a8a6a', '#6a8ad8'][q % 4]} opacity={0.85} />)}</>}</g>)}
      <path d={blob([[-200, 860], [2200, 856], [2200, 1300], [-200, 1300]], `${id}fl`, 3)} fill="#3e2e22" />
      {[0, 1].map((r) => <path key={r} d={softRect(-100 + r * 60, 930 + r * 90, 2100, 36, `${id}bn${r}`, 3, 8)} fill="#7a5638" stroke={ink('#7a5638')} strokeWidth={8.5} />)}
      <Vol id={`${id}lc`} d={blob([[860, 880], [880, 660], [1040, 660], [1060, 880]], `${id}lc`, 3)} c="#8a6040" />
      <path d={softRect(840, 620, 240, 40, `${id}lt`, 2, 8)} fill="#9a7050" stroke={ink('#9a7050')} strokeWidth={8.5} />
    </g>
    {[520, 1400].map((x, i) => <Candle key={x} f={f} id={`${id}c${i}`} x={x} y={640} s={1.1} />)}
    <SunBeams f={f} id={`${id}sb`} x={960} y={300} ang={90} spread={26} len={900} n={3} c="#c8d8ff" k={0.18} w={110} />
    <DustMotes f={f} id={`${id}dm`} x0={700} y0={300} x1={1220} y1={860} n={40} />
  </g>
);

/* Кембридж у реки: другие дома, плоскодонка, ивы */
export const CamRiver: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="dawn" id={`${id}s`} sun={[400, 300]} />
    <Far id={`${id}far`}><Hills id={`${id}h`} y={600} c="#a0a8c0" amp={30} /></Far>
    <g filter="url(#paintTex)">
      <StoryHouse id={`${id}k1`} x={900} y={720} w={420} h={360} wall="#e0d0b0" roof="#5a6a8a" lean={-4} lit={0.2} timber={false} light="right" />
      <StoryHouse id={`${id}k2`} x={1340} y={720} w={300} h={300} wall="#d8c0a0" roof="#7a4a3a" lean={6} lit={0.2} light="right" />
    </g>
    <Haze id={`${id}hz`} y0={400} y1={740} c="#ffe8d8" k={0.4} />
    <GroundS id={`${id}g`} y={720} c="#8ab06a" />
    <path d={blob([[-200, 800], [2200, 790], [2200, 1300], [-200, 1300]], `${id}rv`, 4)} fill="#6a90b8" />
    <WaterSparkle f={f} id={`${id}ws`} y0={810} y1={1080} n={30} c="#fff0d8" />
    <GroundMist f={f} id={`${id}gm`} y={820} h={140} c="#fff4ea" k={0.5} />
    <g transform={`translate(${400 + f * 0.8} ${900 + Math.sin(f / 14) * 3})`}><path d={blob([[-180, 0], [180, 0], [160, 26], [-160, 26]], `${id}pt`, 2)} fill="#7a5030" stroke={ink('#7a5030')} strokeWidth={8.5} /></g>
    {[160, 1840].map((x, i) => <SoftTree key={x} id={`${id}wi${i}`} x={x} y={800} s={1.2} c="#6a9a5a" />)}
  </g>
);

/* карта «двух коробок»: Европа и Америка на пергаменте, морской путь */
export const MapTwo: React.FC<{f: number; id: string; k?: number; mark?: 'ox' | 'mx' | 'both'}> = ({f, id, k = 1, mark = 'both'}) => (
  <g>
    <Parchment id={`${id}p`} c="#efe0bc" />
    <rect x={-200} y={-200} width={2400} height={1500} fill="#a8c8d0" opacity={0.35} />
    {Array.from({length: 26}, (_, i) => <path key={i} d={`M ${random(`${id}wx${i}`) * 1900} ${random(`${id}wy${i}`) * 1000} q 20 -8 40 0 q 20 -8 40 0`} stroke="#7a9aa8" strokeWidth={4} fill="none" opacity={0.5} />)}
    {/* Америка */}
    <path d={blob([[220, 160], [520, 130], [640, 260], [560, 380], [480, 470], [430, 560], [520, 640], [620, 720], [700, 820], [640, 980], [560, 1000], [520, 860], [440, 760], [360, 640], [300, 520], [220, 400], [160, 260]], `${id}am`, 10)} fill="#c8d8a0" stroke="#6a7a4a" strokeWidth={6} />
    {/* Европа и Африка */}
    <path d={blob([[1240, 200], [1420, 150], [1600, 220], [1640, 340], [1560, 420], [1660, 520], [1640, 700], [1540, 880], [1440, 960], [1380, 820], [1320, 640], [1240, 560], [1200, 440], [1260, 360], [1200, 280]], `${id}eu`, 10)} fill="#d8c8a0" stroke="#7a6a4a" strokeWidth={6} />
    <path d={blob([[1160, 260], [1210, 240], [1220, 300], [1170, 320]], `${id}gb`, 4)} fill="#d8c8a0" stroke="#7a6a4a" strokeWidth={5} />
    {(mark === 'ox' || mark === 'both') && <g><circle cx={1195} cy={285} r={14} fill="#8a2a2a" stroke="#3a1a10" strokeWidth={4} /><Hand x={1195} y={240} text="Oxford" size={44} /></g>}
    {(mark === 'mx' || mark === 'both') && <g><circle cx={430} cy={565} r={14} fill="#2a6a8a" stroke="#102a3a" strokeWidth={6.8} /><Hand x={430} y={520} text="Tenochtitlan" size={44} /></g>}
    {k > 0 && <path d={`M 1180 300 C 1000 220 700 300 450 550`} stroke="#8a2a1a" strokeWidth={7} fill="none" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - k} />}
    <g transform="translate(1720 900)"><circle r={70} fill="none" stroke="#7a6a4a" strokeWidth={4} /><path d="M 0 -80 L 12 0 L 0 80 L -12 0 Z" fill="#8a2a1a" /><Hand x={0} y={-100} text="N" size={36} /></g>
  </g>
);
