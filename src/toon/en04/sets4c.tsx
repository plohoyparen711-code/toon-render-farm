// Ролик 4 — декорации XVII–XX веков: Гарвард, сад Ньютона, лаборатория, аптека, мастерская с маятниками, Белл,
// дом Дарвина и хижина Линкольна, Галапагосы, Япония, Дикий Запад, мастерская карт в Киото, кинотеатр 1977, тюремный двор, Гёбекли-Тепе.
import React from 'react';
import {random} from 'remotion';
import {SkyS, Sky4, Hills, GroundS, mix, blob, softRect, softLine, ink, Vol, Bloom, Candle, Lantern, Hand, Parchment} from './base4';
import {StoryHouse, SoftTree, Cobbles, arch} from '../soft';
import {Fog, GroundMist, Haze, Far, Smoke, SunBeams, Snow, Rain, Leaves, Fire, Embers, DustMotes, WaterSparkle, Lightning, Fireflies} from '../fx';
import {G, Birds, Reeds} from '../en03/props3';
import {iconFor} from './sets4b';
import {Horse, Barrel, Cat, Dog, Crate, Chicken} from './life4';
import {INK, SW} from '../HepuTest';
import {Forest, Bush, Rock, Tufts, Village, Canoe, Cactus, Platform, Tree, Fence} from './fill4';

/* колониальный Гарвард: кирпичный колледж, клёны, осень */
export const Harvard: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="gold" id={`${id}s`} sun={[1600, 190]} />
    <Far id={`${id}far`}><Hills id={`${id}h`} y={620} c="#b8a07a" amp={40} /></Far>
    <Haze id={`${id}hz`} y0={360} y1={660} c="#fff0d8" k={0.4} />
    <g filter="url(#paintTex)">
      <Vol id={`${id}cl`} d={softRect(560, 420, 800, 400, `${id}cl`, 3, 6)} c="#b85a3a" />
      <path d={blob([[520, 430], [960, 250], [1400, 430]], `${id}rf`, 4)} fill="#4a4a5a" stroke={ink('#4a4a5a')} strokeWidth={10.2} />
      <path d={softRect(920, 200, 80, 90, `${id}bt`, 2, 6)} fill="#f4ead6" stroke={ink('#f4ead6')} strokeWidth={6.8} /><path d={blob([[910, 200], [960, 150], [1010, 200]], `${id}bs`, 2)} fill="#4a4a5a" />
      {Array.from({length: 12}, (_, i) => { const x = 620 + (i % 6) * 120, y = 480 + Math.floor(i / 6) * 150; return <g key={i}><path d={softRect(x, y, 60, 90, `${id}w${i}`, 2, 6)} fill="#f4ead6" stroke={ink('#b85a3a')} strokeWidth={6.8} /><path d={`M ${x + 30} ${y} L ${x + 30} ${y + 90} M ${x} ${y + 45} L ${x + 60} ${y + 45}`} stroke="#c8b898" strokeWidth={4} /></g>; })}
      <path d={blob([[920, 820], [920, 720], [960, 690], [1000, 720], [1000, 820]], `${id}dr`, 2)} fill="#3a2a2a" />
      {[[260, '#d86a2a'], [1640, '#e8a030'], [1860, '#c84a2a']].map(([x, c], i) => <SoftTree key={i} id={`${id}tr${i}`} x={x as number} y={830} s={1.2} c={c as string} />)}
    </g>
    <GroundS id={`${id}g`} y={820} c="#8a9a5a" />
    <path d={blob([[900, 820], [1020, 820], [1200, 1100], [720, 1100]], `${id}pt`, 3)} fill="#c8b090" />
    <Leaves f={f} id={`${id}lv`} n={18} />
  </g>
);

/* сад Ньютона: яблоня, домик, вечернее солнце */
export const Garden: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="sunset" id={`${id}s`} sun={[300, 440]} />
    <Far id={`${id}far`}><Hills id={`${id}h`} y={640} c="#8a7a8a" amp={40} /></Far>
    <Haze id={`${id}hz`} y0={400} y1={700} c="#ffd0a8" k={0.45} />
    <g filter="url(#paintTex)"><StoryHouse id={`${id}hs`} x={1300} y={760} w={420} h={300} wall="#d8c0a0" roof="#5a5a6a" lean={-4} lit={0.3} light="right" /></g>
    <GroundS id={`${id}g`} y={760} c="#7aa05a" tufts="#4a7a3a" />
    <g transform="translate(560 830) scale(1.6)"><SoftTree id={`${id}ap`} x={0} y={0} s={1} c="#4a8a3a" /></g>
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={440 + (i % 5) * 60 + (i > 4 ? 30 : 0)} cy={480 + Math.floor(i / 5) * 70 + (i % 2) * 20} r={13} fill="#d83a2a" stroke={ink('#d83a2a')} strokeWidth={3} />)}
    <Fireflies f={f} id={`${id}ff`} y0={700} y1={1000} n={10} />
  </g>
);

/* лаборатория 1823: колбы, стеклянная зажигалка Дёберейнера, полки */
export const Lab: React.FC<{f: number; id: string; flame?: number}> = ({f, id, flame = 0}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#4a5a52" />
    {Array.from({length: 10}, (_, r) => <path key={r} d={softLine([[-200, r * 100], [2200, r * 100 + 5]], `${id}wl${r}`, 2)} stroke="#3e4c46" strokeWidth={3} fill="none" />)}
    <g filter="url(#paintTex)">
      {[0, 1].map((r) => <g key={r}><path d={softRect(100, 300 + r * 220, 700, 18, `${id}sh${r}`, 2, 4)} fill="#5a3e28" stroke="#2a1c12" strokeWidth={6.8} />{Array.from({length: 9}, (_, i) => { const c = ['#7ac8b0', '#e8b040', '#c85a8a', '#6a9ad8'][(i + r) % 4]; return <g key={i} transform={`translate(${140 + i * 74} ${300 + r * 220})`}><path d={blob([[-20, 0], [-22, -40], [-8, -60], [-8, -90], [8, -90], [8, -60], [22, -40], [20, 0]], `${id}fl${r}${i}`, 2)} fill="#e8f4f0" stroke={ink('#a8c0c0')} strokeWidth={5.1} opacity={0.9} /><path d={blob([[-20, 0], [-21, -24], [21, -24], [20, 0]], `${id}lq${r}${i}`, 1)} fill={c} opacity={0.8} /></g>; })}</g>)}
      <path d={blob([[-200, 860], [2200, 856], [2200, 1300], [-200, 1300]], `${id}fl`, 3)} fill="#3a2e24" />
      <path d={softRect(700, 700, 900, 40, `${id}tb`, 2, 8)} fill="#7a5638" stroke={ink('#7a5638')} strokeWidth={8.5} />
      <path d="M 740 740 L 744 870 M 1560 740 L 1556 870" stroke="#3a2618" strokeWidth={14} strokeLinecap="round" />
      {/* зажигалка: стеклянный сосуд, кран, губка платины */}
      <g transform="translate(1150 700)">
        <path d={blob([[-90, 0], [-100, -160], [-60, -220], [60, -220], [100, -160], [90, 0]], `${id}jar`, 3)} fill="#d8eef0" stroke={ink('#a8c0c8')} strokeWidth={8.5} opacity={0.85} />
        <path d={blob([[-80, 0], [-86, -90], [86, -90], [80, 0]], `${id}acid`, 2)} fill="#a8d8b0" opacity={0.6} />
        <path d="M 60 -200 L 140 -230" stroke="#8a6a3a" strokeWidth={14} strokeLinecap="round" />
        <circle cx={150} cy={-234} r={14} fill="#c0c0c8" stroke={ink('#c0c0c8')} strokeWidth={6.8} />
        {flame > 0 && <g transform="translate(166 -244)"><path d={`M 0 0 C 30 ${-20 * flame} ${20 + Math.sin(f / 3) * 4} ${-60 * flame} 6 ${-80 * flame} C -6 ${-50 * flame} -10 ${-20 * flame} 0 0 Z`} fill="#8ac8ff" opacity={0.85} /><Bloom id={`${id}fb`} x={6} y={-40} r={220} c="#a8d8ff" k={0.7 * flame} f={f} flick={0.05} /></g>}
      </g>
    </g>
  </g>
);

/* аптека 1826: банки на полках, ступка, камин */
export const Pharmacy: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#6a5a44" />
    <g filter="url(#paintTex)">
      {[0, 1, 2].map((r) => <g key={r}><path d={softRect(60, 240 + r * 170, 1100, 16, `${id}sh${r}`, 2, 4)} fill="#4a3220" stroke="#2a1c12" strokeWidth={6.8} />{Array.from({length: 13}, (_, i) => { const c = ['#f4ead6', '#c8e0d8', '#e8d0a0'][(i + r) % 3]; return <g key={i} transform={`translate(${100 + i * 82} ${240 + r * 170})`}><path d={softRect(-28, -80, 56, 80, `${id}jr${r}${i}`, 2, 10)} fill={c} stroke={ink(c)} strokeWidth={5.1} /><path d={softRect(-30, -92, 60, 14, `${id}lid${r}${i}`, 1, 5)} fill="#5a4a3a" /><path d={softRect(-18, -56, 36, 20, `${id}lb${r}${i}`, 1, 3)} fill="#fff8e8" stroke="#8a7a5a" strokeWidth={2} /></g>; })}</g>)}
      <path d={softRect(1340, 420, 480, 440, `${id}fp`, 3, 8)} fill="#8a6a5a" stroke={ink('#8a6a5a')} strokeWidth={10.2} />
      <path d={arch(1580, 860, 320, 260)} fill="#2a1a14" />
      <path d={blob([[-200, 860], [2200, 856], [2200, 1300], [-200, 1300]], `${id}fl`, 3)} fill="#4a3424" />
      <path d={softRect(300, 700, 700, 40, `${id}cn`, 2, 8)} fill="#8a6040" stroke={ink('#8a6040')} strokeWidth={8.5} />
      <path d="M 330 740 L 334 870 M 970 740 L 966 870" stroke="#3a2618" strokeWidth={14} strokeLinecap="round" />
      <g transform="translate(780 700)"><path d={blob([[-50, 0], [-60, -50], [60, -50], [50, 0]], `${id}mo`, 2)} fill="#c8c0b0" stroke={ink('#c8c0b0')} strokeWidth={6.8} /><path d="M 10 -40 L 60 -110" stroke="#8a6a3a" strokeWidth={12} strokeLinecap="round" /></g>
    </g>
    <Fire f={f} id={`${id}fire`} x={1580} y={850} s={0.7} />
    <Embers f={f} id={`${id}em`} x={1580} y={780} w={120} h={160} n={12} />
  </g>
);

/* мастерская часовщика 1843: маятники, провод, дождь за окном */
export const Workshop: React.FC<{f: number; id: string; pend?: boolean; storm?: boolean}> = ({f, id, pend = true, storm = true}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#4a4652" />
    <svg x={1260} y={160} width={520} height={460} viewBox="1260 160 520 460">
      <rect x={1260} y={160} width={520} height={460} fill="#2a3a52" />
      {[[1280, 360, 140], [1440, 300, 200], [1640, 340, 160]].map(([x, h, w], i) => <path key={i} d={softRect(x, 620 - h, w, h, `${id}bd${i}`, 2, 4)} fill="#1a2436" />)}
      {storm && <><Rain f={f} id={`${id}rn`} n={60} groundY={600} dark={0} /><Lightning f={f} at={[50, 56]} /></>}
    </svg>
    <path d={softRect(1260, 160, 520, 460, `${id}wf`, 3, 6)} fill="none" stroke="#3a2a1e" strokeWidth={22} /><path d="M 1520 160 L 1520 620 M 1260 390 L 1780 390" stroke="#3a2a1e" strokeWidth={14} />
    <g filter="url(#paintTex)">
      <path d={blob([[-200, 860], [2200, 856], [2200, 1300], [-200, 1300]], `${id}fl`, 3)} fill="#3a2a1e" />
      <path d={softRect(200, 700, 900, 40, `${id}tb`, 2, 8)} fill="#7a5638" stroke={ink('#7a5638')} strokeWidth={8.5} />
      <path d="M 230 740 L 234 870 M 1070 740 L 1066 870" stroke="#3a2618" strokeWidth={14} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${130 + i * 70} ${230 + (i % 2) * 40})`}><circle r={46} fill="#e8dcc0" stroke={ink('#c8a860')} strokeWidth={10.2} /><path d={`M 0 0 L ${Math.sin(f / 30 + i) * 30} ${-Math.cos(f / 30 + i) * 30} M 0 0 L 18 10`} stroke="#3a2a1a" strokeWidth={5} strokeLinecap="round" /></g>)}
    </g>
    {pend && [460, 840].map((x, i) => { const a = Math.sin(f / 14) * 22; return <g key={x}>
      <path d={softRect(x - 70, 360, 140, 340, `${id}pc${i}`, 3, 10)} fill="#8a6a44" stroke={ink('#8a6a44')} strokeWidth={8.5} />
      <g transform={`translate(${x} 400) rotate(${a})`}><path d="M 0 0 L 0 220" stroke="#c8a040" strokeWidth={6} /><circle cx={0} cy={230} r={28} fill="#e8c040" stroke={ink('#e8c040')} strokeWidth={6.8} /></g>
      <path d={softRect(x - 50, 640, 100, 60, `${id}pp${i}`, 2, 6)} fill="#f4ead6" stroke="#8a7a5a" strokeWidth={3} />
    </g>; })}
    {pend && <path d={softLine([[530, 380], [650, 330], [770, 380]], `${id}wire`, 2)} stroke="#2a2a2a" strokeWidth={8.5} fill="none" />}
    <g transform="translate(1180 690)"><path d="M -16 0 L 16 0 L 22 -60 L -22 -60 Z" fill="#c8a040" /><circle cx={0} cy={-80} r={24} fill="#ffe8a0" /><Bloom id={`${id}lmp`} x={0} y={-80} r={340} k={0.55} f={f} flick={0.02} /></g>
  </g>
);

/* Англия 1809: уютный дом в снегу; Кентукки: бревенчатая хижина в снегу */
export const EnglandHouse: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="winter" id={`${id}s`} clouds={2} />
    <Far id={`${id}far`}><Hills id={`${id}h`} y={620} c="#c8d0e0" amp={40} /></Far>
    <Forest y={640} s={0.4} seed={`${id}fo`} kind="pine" c="#4a6a6a" />
    <Village x0={-80} x1={520} y={800} s={0.75} kind="euro" seed={`${id}vl`} n={3} />
    <g filter="url(#paintTex)"><StoryHouse id={`${id}hs`} x={600} y={820} w={620} h={420} wall="#e0c8a8" roof="#6a5a6a" lean={0} lit={0.7} timber={false} /><SoftTree id={`${id}t`} x={1500} y={830} s={1.1} c="#4a6a5a" /></g>
    <Tree x={1780} y={840} s={0.9} kind="pine" c="#3a5a4a" />
    <Smoke f={f} id={`${id}sm`} x={1050} y={320} s={0.8} c="#f0f0f4" k={0.45} />
    <GroundS id={`${id}g`} y={820} c="#f2f4fa" />
    <Fence x0={-100} x1={560} y={960} s={1} c="#8a6a48" /><Fence x0={1300} x1={2020} y={960} s={1} c="#8a6a48" />
    {[[300, 1050], [1640, 1060]].map(([x, y], i) => <Bush key={`b${i}`} x={x} y={y} s={0.9} c="#5a7a6a" />)}
    <Snow f={f} id={`${id}sn`} n={110} speed={1.2} />
  </g>
);
export const LogCabin: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="winter" id={`${id}s`} clouds={2} />
    <Far id={`${id}far`}><Hills id={`${id}h`} y={600} c="#aab4c8" amp={70} /></Far>
    <Forest y={650} s={0.45} seed={`${id}fo`} kind="pine" c="#3a5a5a" />
    {[200, 380, 1600, 1780].map((x, i) => <Tree key={i} x={x} y={840} s={1.05 + (i % 2) * 0.2} kind="pine" c="#2f5a4a" />)}
    <g transform="translate(960 840)" filter="url(#paintTex)">
      {Array.from({length: 7}, (_, i) => <path key={i} d={softRect(-300, -40 - i * 42, 600, 40, `${id}lg${i}`, 3, 18)} fill={i % 2 ? '#8a5a34' : '#9a6a3e'} stroke={ink('#8a5a34')} strokeWidth={6.8} />)}
      <path d={blob([[-340, -294], [0, -460], [340, -294]], `${id}rf`, 3)} fill="#5a4a3a" stroke={ink('#5a4a3a')} strokeWidth={8.5} />
      <path d={blob([[-330, -300], [0, -462], [330, -300], [300, -296], [0, -440], [-300, -296]], `${id}sn`, 3)} fill="#f4f6fc" />
      <path d={softRect(-60, -170, 120, 170, `${id}dr`, 2, 6)} fill="#4a3424" />
      <path d={softRect(140, -200, 90, 80, `${id}wn`, 2, 6)} fill="#ffd88a" /><Bloom id={`${id}wb`} x={185} y={-160} r={160} k={0.45} f={f} flick={0.03} />
      <path d={softRect(220, -520, 60, 160, `${id}ch`, 2, 6)} fill="#8a6a5a" stroke={ink('#8a6a5a')} strokeWidth={6.8} />
    </g>
    <Smoke f={f} id={`${id}sm`} x={1210} y={320} s={0.8} c="#f0f0f4" k={0.45} />
    <GroundS id={`${id}g`} y={840} c="#eef2fa" />
    <g transform="translate(560 900)">{Array.from({length: 9}, (_, i) => <g key={i}><circle cx={(i % 3) * 44} cy={-Math.floor(i / 3) * 40} r={21} fill="#9a6a3e" stroke={INK} strokeWidth={6} /><circle cx={(i % 3) * 44} cy={-Math.floor(i / 3) * 40} r={9} fill="#c8a070" /></g>)}</g>
    <Fence x0={1360} x1={2020} y={980} s={1} c="#8a6a48" />
    <Snow f={f} id={`${id}sw`} n={120} speed={1.3} />
  </g>
);

/* Галапагосы: вулканический берег, кактусы, вьюрки, черепаха */
export const Galapagos: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="day" id={`${id}s`} sun={[1650, 160]} />
    <path d="M 1100 600 C 1250 480 1450 470 1600 600 Z M 200 600 C 300 530 420 520 520 600 Z" fill="#7a7a8a" stroke={INK} strokeWidth={SW} />
    <rect x={-200} y={600} width={2400} height={700} fill="#3a8ab8" /><path d="M -200 600 H 2200" stroke={INK} strokeWidth={SW + 2} />
    <WaterSparkle f={f} id={`${id}ws`} y0={610} y1={760} n={30} />
    <path d={blob([[-200, 760], [600, 700], [1300, 720], [2200, 690], [2200, 1300], [-200, 1300]], `${id}sh`, 6)} fill="#5a5048" />
    {[[80, 900, 0.9], [1750, 920, 1.1], [860, 1000, 0.7]].map(([x, y, s], i) => <Rock key={`rk${i}`} x={x} y={y} s={s} c="#5a524c" />)}
    {[[520, 900], [1880, 960]].map(([x, y], i) => <Cactus key={`ca${i}`} x={x} y={y} s={0.8} />)}
    <Tufts y0={780} y1={1060} n={14} c="#8a9a4a" seed={`${id}tf`} />
    {[300, 1500].map((x, i) => <g key={i} transform={`translate(${x} 760)`}>{[[0, -90, 26, 90], [-40, -150, 18, 44], [36, -170, 18, 50]].map(([cx, cy, rx, ry], q) => <ellipse key={q} cx={cx} cy={cy} rx={rx} ry={ry} fill="#5a9a4a" stroke={ink('#5a9a4a')} strokeWidth={6.8} />)}</g>)}
    <g transform="translate(1200 900)"><path d={blob([[-160, 0], [-140, -110], [0, -150], [140, -110], [160, 0]], `${id}tt`, 4)} fill="#6a6a4a" stroke={ink('#6a6a4a')} strokeWidth={8.5} />{Array.from({length: 5}, (_, i) => <path key={i} d={softRect(-110 + i * 45, -120 + Math.abs(i - 2) * 14, 40, 40, `${id}sc${i}`, 1.5, 8)} fill="none" stroke={ink('#6a6a4a', 0.35)} strokeWidth={5.1} />)}<path d={blob([[150, -40], [230, -70], [260, -40], [220, -20]], `${id}hd`, 2)} fill="#7a7a5a" stroke={ink('#7a7a5a')} strokeWidth={6.8} /></g>
    {[[600, 640], [700, 600], [820, 660]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(f / 8 + i) * 4})`}><ellipse rx={22} ry={16} fill="#5a4a3a" /><circle cx={16} cy={-12} r={11} fill="#5a4a3a" /><path d="M 26 -12 L 40 -8 L 26 -4 Z" fill="#e8a040" /></g>)}
  </g>
);

/* Япония 1877: пагода, ворота-тории, гора, снег; опционально — паровоз */
export const Japan: React.FC<{f: number; id: string; snow?: boolean; train?: boolean; t?: Sky4}> = ({f, id, snow = true, train, t = 'winter'}) => (
  <g>
    <SkyS f={f} t={t} id={`${id}s`} clouds={2} sun={t === 'sunset' ? [1500, 420] : undefined} />
    <Far id={`${id}far`} blur={3}><path d={blob([[100, 720], [600, 320], [700, 290], [820, 320], [1300, 720]], `${id}fj`, 4)} fill="#8a94b0" /><path d={blob([[560, 360], [700, 290], [840, 360], [760, 390], [700, 370], [640, 392]], `${id}fs`, 2)} fill="#f4f6ff" /></Far>
    <Haze id={`${id}hz`} y0={300} y1={760} c={snow ? '#c8d0e8' : '#ffe0c8'} k={0.5} />
    <Forest y={760} s={0.42} seed={`${id}fo`} kind={snow ? 'pine' : 'cherry'} c={snow ? '#3a5a5a' : undefined} />
    <Village x0={-60} x1={1200} y={880} s={0.6} kind="japan" seed={`${id}vl`} n={6} />
    <g transform="translate(1400 860)" filter="url(#paintTex)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-i * 150})`}><Vol id={`${id}pg${i}`} d={softRect(-140 + i * 25, -110, 280 - i * 50, 110, `${id}pg${i}`, 2, 6)} c="#8a3a2a" /><path d={blob([[-230 + i * 30, -110], [-150, -130], [0, -150], [150, -130], [230 - i * 30, -110], [180 - i * 30, -150], [0, -170], [-180 + i * 30, -150]], `${id}pr${i}`, 3)} fill="#3a3a4a" stroke={ink('#3a3a4a')} strokeWidth={8.5} />{snow && <path d={softLine([[-220 + i * 30, -112], [0, -152], [220 - i * 30, -112]], `${id}ps${i}`, 2)} stroke="#f4f6ff" strokeWidth={10} fill="none" />}</g>)}</g>
    <g transform="translate(460 900)" filter="url(#paintTex)"><path d={softRect(-200, -320, 400, 30, `${id}t1`, 2, 8)} fill="#c8402a" stroke={ink('#c8402a')} strokeWidth={8.5} /><path d={blob([[-240, -350], [0, -372], [240, -350], [236, -330], [0, -350], [-236, -330]], `${id}t2`, 2)} fill="#2a2a2a" /><path d={softRect(-170, -320, 34, 320, `${id}t3`, 2, 8)} fill="#c8402a" stroke={ink('#c8402a')} strokeWidth={8.5} /><path d={softRect(136, -320, 34, 320, `${id}t4`, 2, 8)} fill="#c8402a" stroke={ink('#c8402a')} strokeWidth={8.5} /></g>
    {train && <g transform={`translate(${-500 + f * 6} 860)`}><path d={softRect(0, -150, 300, 120, `${id}lc`, 3, 10)} fill="#2a2a32" stroke="#141418" strokeWidth={8.5} /><path d={softRect(220, -230, 60, 90, `${id}ck`, 2, 6)} fill="#2a2a32" />{[60, 160, 250].map((x) => <circle key={x} cx={x} cy={-24} r={30} fill="#4a4a52" stroke="#141418" strokeWidth={8.5} />)}<Smoke f={f} id={`${id}tsm`} x={250} y={-230} s={1.2} c="#e8e8ee" k={0.6} drift={-120} /></g>}
    <GroundS id={`${id}g`} y={900} c={snow ? '#eef2fa' : '#b8a888'} />
    {[880, 1720].map((x, i) => <Lantern key={x} f={f} id={`${id}ln${i}`} x={x} y={880} s={1} />)}
    {[[180, 1050], [1880, 1060]].map(([x, y], i) => <Tree key={`jt${i}`} x={x} y={y} s={1.1} kind={snow ? 'pine' : 'cherry'} c={snow ? '#2f5a4a' : undefined} />)}
    {[[620, 1040], [1260, 1050]].map(([x, y], i) => <Rock key={`jr${i}`} x={x} y={y} s={0.5} c="#9aa0aa" />)}
    <Fog f={f} id={`${id}fog`} y0={700} y1={960} c="#e8eeff" k={0.28} />
    {snow && <Snow f={f} id={`${id}sn`} n={150} />}
  </g>
);

/* городок Дикого Запада: салун, коновязь, пыль, перекати-поле */
export const WildWest: React.FC<{f: number; id: string; t?: Sky4}> = ({f, id, t = 'gold'}) => (
  <g>
    <SkyS f={f} t={t} id={`${id}s`} sun={t === 'sunset' ? [1500, 460] : [300, 170]} clouds={2} />
    <Far id={`${id}far`} blur={2.4}><path d={blob([[-200, 680], [100, 680], [140, 480], [420, 480], [460, 680], [1300, 680], [1340, 520], [1600, 520], [1640, 680], [2200, 680], [2200, 720], [-200, 720]], `${id}ms`, 4)} fill="#c88a6a" /></Far>
    <Haze id={`${id}hz`} y0={420} y1={720} c="#ffe8c0" k={0.45} />
    <GroundS id={`${id}g`} y={720} c="#e0b880" />
    <g filter="url(#paintTex)">
      {[[60, 420, '#a8683a', 'SALOON'], [540, 360, '#c88a5a', 'BANK'], [1260, 440, '#9a5a3a', 'HOTEL']].map(([x, w, c, s], i) => <g key={i}>
        <Vol id={`${id}bd${i}`} d={softRect(x as number, 460, w as number, 280, `${id}bd${i}`, 3, 4)} c={c as string} />
        <path d={softRect(x as number, 400, w as number, 70, `${id}fc${i}`, 3, 4)} fill={mix(c as string, '#000000', 0.12)} stroke={ink(c as string)} strokeWidth={8.5} />
        <Hand x={(x as number) + (w as number) / 2} y={438} text={s as string} size={40} color="#f4e8c8" />
        <path d={softRect((x as number) + (w as number) / 2 - 44, 600, 88, 140, `${id}dr${i}`, 2, 4)} fill="#3a2414" />
        <path d={softRect(x as number, 560, w as number, 14, `${id}pc${i}`, 2, 3)} fill="#6a4a2a" />
      </g>)}
      <path d="M 1000 760 L 1000 700 M 1200 760 L 1200 700 M 990 710 L 1210 710" stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" />
    </g>
    <Village x0={1720} x1={2060} y={740} s={0.9} kind="western" seed={`${id}vl`} n={2} />
    <Fence x0={-100} x1={420} y={900} s={0.9} c="#8a6040" />
    {[[70, 1040], [1880, 1020], [760, 1060]].map(([x, y], i) => <Cactus key={`ca${i}`} x={x} y={y} s={0.8} />)}
    {[[1500, 1050], [380, 1060]].map(([x, y], i) => <Rock key={`rk${i}`} x={x} y={y} s={0.5} c="#b08a6a" />)}
    <Horse f={f} x={1110} y={800} s={0.5} flip />
    {[[480, 760], [540, 770], [1760, 760]].map(([x, y], i) => <Barrel key={i} x={x} y={y} s={0.6} />)}
    <g transform={`translate(${(f * 7) % 2300 - 200} 960) rotate(${f * 9})`}><circle r={46} fill="none" stroke="#8a6a3a" strokeWidth={5} /><path d="M -40 0 L 40 0 M 0 -40 L 0 40 M -28 -28 L 28 28 M -28 28 L 28 -28" stroke="#8a6a3a" strokeWidth={4} /></g>
    <Fog f={f} id={`${id}dust`} y0={760} y1={1060} c="#f0c890" k={0.32} n={8} speed={1.6} />
  </g>
);

/* Киото 1889: маленькая мастерская игральных карт, фонари, ширма */
export const KyotoShop: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1500} fill="#7a5a3a" />
    <g filter="url(#paintTex)">
      {Array.from({length: 6}, (_, i) => <path key={i} d={softRect(-200 + i * 400, 120, 380, 560, `${id}sj${i}`, 3, 6)} fill="#f4e8cc" stroke="#5a3a24" strokeWidth={8} />)}
      {Array.from({length: 6}, (_, i) => <path key={`g${i}`} d={`M ${-10 + i * 400} 120 L ${-10 + i * 400} 680 M ${-200 + i * 400} 400 L ${180 + i * 400} 400`} stroke="#5a3a24" strokeWidth={5} />)}
      <path d={blob([[-200, 860], [2200, 856], [2200, 1300], [-200, 1300]], `${id}fl`, 3)} fill="#c8a870" />
      {Array.from({length: 8}, (_, i) => <path key={`tm${i}`} d={`M ${-200 + i * 300} 860 L ${-500 + i * 380} 1300`} stroke="#a88a58" strokeWidth={4} />)}
      <path d={softRect(560, 780, 800, 30, `${id}tb`, 2, 8)} fill="#5a3a24" stroke={ink('#5a3a24')} strokeWidth={8.5} />
      {Array.from({length: 12}, (_, i) => { const x = 600 + (i % 6) * 120, y = 640 + Math.floor(i / 6) * 70; const c = ['#c8402a', '#2a6a4a', '#e8b030', '#3a4a8a'][i % 4]; return <g key={`cd${i}`} transform={`translate(${x} ${y}) rotate(${(i % 3 - 1) * 6})`}><path d={softRect(-30, -44, 60, 88, `${id}cd${i}`, 1.5, 6)} fill="#fff8ea" stroke={ink('#fff8ea')} strokeWidth={5.1} /><circle cx={0} cy={-6} r={16} fill={c} /><path d={`M -18 22 L 18 22`} stroke={c} strokeWidth={5} /></g>; })}
    </g>
    {[340, 1580].map((x, i) => <Lantern key={x} f={f} id={`${id}ln${i}`} x={x} y={330} s={1.3} c="#ffb070" />)}
  </g>
);

/* кинотеатр 1977: неоновая вывеска, афиша со световыми мечами, очередь, ночь, дождь луж */
export const Cinema: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="night" id={`${id}s`} />
    <g filter="url(#paintTex)">
      <Vol id={`${id}bd`} d={softRect(240, 200, 1440, 700, `${id}bd`, 4, 8)} c="#5a3a5a" light="top" />
      <path d={softRect(300, 260, 1320, 170, `${id}mq`, 3, 10)} fill="#2a1a2a" stroke="#ffd86a" strokeWidth={10} />
      {Array.from({length: 24}, (_, i) => <circle key={i} cx={320 + i * 55} cy={250} r={8} fill={Math.sin(f / 4 + i) > 0 ? '#fff4b0' : '#a88a3a'} />)}
      <Hand x={960} y={350} text="NOW SHOWING" size={70} color="#ffe48a" />
      <path d={softRect(420, 500, 280, 380, `${id}ps`, 3, 8)} fill="#14142a" stroke="#c8a040" strokeWidth={8} />
      {Array.from({length: 20}, (_, i) => <circle key={`st${i}`} cx={440 + random(`${id}px${i}`) * 240} cy={520 + random(`${id}py${i}`) * 340} r={2 + random(`${id}pr${i}`) * 2} fill="#fff" />)}
      <path d={`M 500 820 L 600 560`} stroke="#6af0ff" strokeWidth={12} strokeLinecap="round" /><path d={`M 620 820 L 540 560`} stroke="#ff5a5a" strokeWidth={12} strokeLinecap="round" />
      <Bloom id={`${id}ls1`} x={550} y={690} r={160} c="#6af0ff" k={0.4} /><Bloom id={`${id}ls2`} x={580} y={690} r={140} c="#ff6a6a" k={0.3} />
      <path d={softRect(860, 600, 200, 300, `${id}dr`, 2, 6)} fill="#ffe8b0" />
      <Bloom id={`${id}door`} x={960} y={760} r={340} c="#ffd890" k={0.5} />
      <path d={softRect(1220, 500, 280, 380, `${id}ps2`, 3, 8)} fill="#3a1a1a" stroke="#c8a040" strokeWidth={8} />
      <Hand x={1360} y={690} text="1977" size={80} color="#ffd45a" />
    </g>
    <path d={blob([[-200, 900], [2200, 896], [2200, 1300], [-200, 1300]], `${id}sw`, 3)} fill="#2a2434" />
    <ellipse cx={960} cy={980} rx={600} ry={40} fill="#ffd890" opacity={0.15} />
    <Bloom id={`${id}mqb`} x={960} y={340} r={700} c="#ffd86a" k={0.25} />
  </g>
);

/* тюремный двор 1977: старая машина в тумане (без людей) */
export const Courtyard: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="night" id={`${id}s`} stars={false} clouds={2} />
    <g filter="url(#paintTex)">
      <Vol id={`${id}wl`} d={blob([[-200, 900], [-200, 300], [2200, 320], [2200, 900]], `${id}wl`, 5)} c="#5a5a68" light="top" />
      {Array.from({length: 6}, (_, r) => <path key={r} d={softLine([[-200, 380 + r * 90], [2200, 390 + r * 90]], `${id}br${r}`, 2)} stroke="#4a4a58" strokeWidth={4} fill="none" />)}
      {[400, 1500].map((x, i) => <path key={i} d={softRect(x, 420, 120, 160, `${id}bw${i}`, 2, 6)} fill="#2a2a38" stroke="#3a3a48" strokeWidth={6} />)}
      <g transform="translate(960 900)">
        <path d={softRect(-180, -60, 360, 60, `${id}bs`, 2, 6)} fill="#5a4030" stroke={ink('#5a4030')} strokeWidth={8.5} />
        {[-110, 110].map((x) => <path key={x} d={softRect(x - 18, -620, 36, 570, `${id}po${x}`, 2, 6)} fill="#6a4a34" stroke={ink('#6a4a34')} strokeWidth={8.5} />)}
        <path d={softRect(-140, -660, 280, 50, `${id}tp`, 2, 6)} fill="#5a4030" stroke={ink('#5a4030')} strokeWidth={8.5} />
        <path d="M -92 -520 L 92 -470 L 92 -430 L -92 -480 Z" fill="#a8a8b4" stroke="#3a3a48" strokeWidth={4} />
      </g>
    </g>
    <path d={blob([[-200, 900], [2200, 896], [2200, 1300], [-200, 1300]], `${id}gr`, 3)} fill="#3a3a44" />
    <g transform="translate(1650 340)"><path d="M 0 -40 V 20 M -30 -40 H 0" stroke={INK} strokeWidth={8} /><path d="M -24 20 H 24 L 30 90 H -30 Z" fill="#e8eeff" stroke={INK} strokeWidth={6} /></g>
    {[[260, 900], [330, 910], [1720, 900]].map(([x, y], i) => <Barrel key={`br${i}`} x={x} y={y} s={0.7} />)}
    {[[640, 920], [1180, 930]].map(([x, y], i) => <Crate key={`cr${i}`} x={x} y={y} s={0.7} />)}
    <Bloom id={`${id}lamp`} x={1650} y={380} r={300} c="#d8e0ff" k={0.35} />
    <Fog f={f} id={`${id}fog`} y0={600} y1={1000} c="#9aa0b8" k={0.38} />
  </g>
);

/* «история по коробкам»: картонные коробки с эпохами на пергаменте */
export const Boxes: React.FC<{f: number; id: string; open?: number; labels?: string[]}> = ({f, id, open = 0, labels = ['EUROPE', 'AMERICAS', 'ASIA']}) => (
  <g>
    <Parchment id={`${id}p`} />
    {labels.map((l, i) => { const x = 420 + i * 540, lid = open * 70; return <g key={i} transform={`translate(${x} 760)`} filter="url(#paintTex)">
      <ellipse cx={20} cy={6} rx={240} ry={26} fill="#000" opacity={0.18} />
      <Vol id={`${id}bx${i}`} d={softRect(-200, -300, 400, 300, `${id}bx${i}`, 3, 8)} c="#c8a070" />
      {[0, 1, 2, 3].map((q) => <path key={q} d={`M -196 ${-226 + q * 75} L 196 ${-228 + q * 75}`} stroke="#9a7a4a" strokeWidth={4} />)}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 176} -296 L ${sd * 176} -4`} stroke="#8a6a3a" strokeWidth={14} />)}
      {[-150, 150].map((x) => [-260, -40].map((y) => <circle key={`${x}${y}`} cx={x + (x > 0 ? 26 : -26)} cy={y} r={6} fill="#5a4a3a" />))}
      <g opacity={open}><g transform="translate(0 -320) scale(0.9)">{iconFor(l)}</g></g>
      <path d={blob([[-210, -300], [-210 - lid * 0.6, -330 - lid], [-10, -320 - lid * 0.2], [0, -300]], `${id}lf${i}`, 2)} fill="#b89060" stroke={ink('#b89060')} strokeWidth={6.8} />
      <path d={blob([[210, -300], [210 + lid * 0.6, -330 - lid], [10, -320 - lid * 0.2], [0, -300]], `${id}rt${i}`, 2)} fill="#b89060" stroke={ink('#b89060')} strokeWidth={6.8} />
      <path d={softRect(-120, -180, 240, 70, `${id}lb${i}`, 2, 6)} fill="#f4ead6" stroke="#8a6a3a" strokeWidth={3} />
      <Hand x={0} y={-145} text={l} size={42} />
    </g>; })}
  </g>
);

/* Гёбекли-Тепе: холм, раскоп, Т-образные столбы с резными зверями, рассвет */
export const Gobekli: React.FC<{f: number; id: string}> = ({f, id}) => (
  <g>
    <SkyS f={f} t="dawn" id={`${id}s`} sun={[1500, 380]} />
    <Far id={`${id}far`}><Hills id={`${id}h`} y={600} c="#b89a8a" amp={50} /></Far>
    <Haze id={`${id}hz`} y0={360} y1={660} c="#ffd8b8" k={0.5} />
    <Forest y={630} s={0.3} seed={`${id}fo`} kind="oak" c="#7a8a5a" gap={[600, 1400]} />
    <GroundS id={`${id}g`} y={640} c="#c8a880" />
    {[[120, 760, 0.8], [1800, 780, 0.9], [300, 1020, 0.7], [1700, 1040, 0.6]].map(([x, y, s], i) => <Rock key={`rk${i}`} x={x} y={y} s={s} c="#b89a7a" />)}
    <Tufts y0={660} y1={760} n={16} c="#8a8a4a" seed={`${id}tf`} />
    <path d={blob([[260, 760], [960, 700], [1660, 760], [1500, 1040], [420, 1040]], `${id}pit`, 8)} fill="#a88a68" stroke={ink('#a88a68')} strokeWidth={10.2} />
    <g filter="url(#paintTex)">{[[600, 1], [960, 1.3], [1320, 1]].map(([x, s], i) => <g key={i} transform={`translate(${x} 960) scale(${s})`}>
      <Vol id={`${id}pl${i}`} d={softRect(-40, -320, 80, 320, `${id}pl${i}`, 3, 8)} c="#d8c8a8" />
      <Vol id={`${id}tp${i}`} d={softRect(-110, -400, 220, 90, `${id}tp${i}`, 3, 10)} c="#d8c8a8" />
      <path d={blob([[-26, -240], [10, -270], [30, -250], [20, -200], [-10, -190]], `${id}an${i}`, 3)} fill="none" stroke="#8a7a5a" strokeWidth={5} />
      <path d={`M -20 -140 C 0 -160 20 -120 0 -100`} stroke="#8a7a5a" strokeWidth={5} fill="none" />
    </g>)}</g>
    <SunBeams f={f} id={`${id}sb`} x={1500} y={380} ang={175} spread={50} len={1600} n={5} k={0.16} w={100} />
    <GroundMist f={f} id={`${id}gm`} y={700} h={160} c="#fff0e0" k={0.4} />
  </g>
);
