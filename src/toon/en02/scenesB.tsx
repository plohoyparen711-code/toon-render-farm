// Ролик 2 «Surviving the Ice Age», версия 2 (отзыв 25.11) — сцены частей 5–9.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Hepu, HEPU_WALK_SPEED} from '../HepuTest';
import {ToonFrame} from '../MammothProbe';
import {JawBadge, pop, ease01, Draw, Icon, Cue, Counter} from '../kit';
import {Ev, mix} from '../en01/shots1';
import {NightBg, Campfire, Wolf, Bison, Needle, Flute, Foot, MeatRack, Shell, Figurine, Fish, Bird, Brain, IceHole, HideFrame} from './bits';
import {Tundra, Tent, Reindeer, HideMapShot, MapText, Trail, DEER_SPEED} from './places';
import {Person, CAST, Look, walkX, personHand, flightPos} from './people';
import {HutInterior, CaveWall} from './interiors';
import {Ink, Carve, Frost} from './ui';
import {HepuFull, Who, BoneProp, Spear, Skull, seg} from './scenesA';

/* ================= часть 5: еда ================= */

// Хепу у костра трёт живот и дрожит → «меню», процарапанное на костяной пластине
export const Food: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  if (f < ev.meat - 4) return (
    <ToonFrame f={f} bg="#5f8fb8" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 600}}>
      <Tundra f={f} kind="taiga" len={len} />
      <g transform="translate(700 1000) scale(0.6)"><Campfire f={f} /></g>
      <HepuFull f={f} x={1150} ground={1010} s={0.44} act="warmHands" puff seed={31} />
      {/* «топка» внутри: огонёк в животе тускнеет */}
      <g transform="translate(1150 820)">{[0, 1, 2].map((i) => <circle key={i} r={40 - i * 10} fill={['#f08a3a', '#ffd24a', '#fff6d6'][i]} opacity={0.6 * (1 - ease01(f, ev.energy, ev.energy + 60) * 0.7)} />)}</g>
      <Ink f={f} at={ev.energy} x={1150} y={300} text="the body burns energy" size={72} color="#24414a" halo="#e6eff5" />
      <Ink f={f} at={ev.energy + 18} x={1150} y={390} text="just to stay warm" size={64} color="#b8452f" halo="#e6eff5" />
    </ToonFrame>
  );
  const g = f - ev.meat + 4;
  const items: [string, number, string][] = [
    ['reindeer', ev.reindeer, 'M -120 0 C -100 -60 60 -70 110 -30 L 150 -90 L 170 -80 L 140 -20 C 150 20 120 40 100 30 L 100 90 M 70 30 L 60 90 M -70 30 L -80 90 M -100 20 L -110 90 M 150 -90 L 130 -150 M 150 -90 L 190 -140 M 160 -110 L 200 -120'],
    ['horses', ev.horses, 'M -120 0 C -90 -50 70 -60 110 -40 C 140 -90 180 -100 190 -80 C 180 -60 160 -50 150 -40 C 160 0 140 30 110 30 L 110 90 M 80 30 L 70 90 M -80 30 L -90 90 M -110 20 L -120 90 M -120 0 C -150 20 -160 60 -150 80'],
    ['bison', ev.bison, 'M -130 10 C -130 -60 -40 -120 40 -110 C 100 -150 170 -120 170 -60 C 180 -20 160 20 120 30 L 120 90 M 90 30 L 80 90 M -70 30 L -80 90 M -110 20 L -120 90 M 140 -110 C 130 -140 150 -160 170 -150'],
    ['sometimes, mammoth', ev.mammoths, 'M -150 40 C -60 80 80 70 160 -40 M -150 40 C -150 20 -140 10 -120 10'],
  ];
  return (
    <ToonFrame f={g} bg="#5a3a22" vig="#24140a" cam={{z: 1.02, cx: 960, cy: 540}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#5a3a22" />
      {/* костяная пластина */}
      <path d="M 120 220 C 600 140 1400 150 1800 230 C 1860 520 1860 760 1780 940 C 1300 1000 600 1000 140 930 C 80 700 80 450 120 220 Z" fill="#efe2c2" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 26}, (_, i) => <path key={i} d={`M ${200 + random(`bpx${i}`) * 1500} ${260 + random(`bpy${i}`) * 640} q 30 -6 60 0`} fill="none" stroke="#d6c7a0" strokeWidth={5} strokeLinecap="round" />)}
      <Ink f={g} at={2} x={960} y={300} text="fat & meat on the menu" size={78} color="#5a4630" until={ev.horses - ev.meat + 4} />
      {items.map(([t, a, d], i) => {
        const at = a - ev.meat + 4;
        return (
          <g key={t}>
            <g transform={`translate(${330 + i * 420} 620) scale(1.3)`}><Draw f={g} at={at} dur={22} d={d} color="#5a4630" width={7} /></g>
            <Carve f={g} at={at + 10} x={330 + i * 420} y={820} text={t} size={46} groove="#5a4630" edge="#fff8ea" sound={false} />
          </g>
        );
      })}
    </ToonFrame>
  );
};

// огромные следы мамонта в снегу — охотники пятятся
export const Tracks: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const sc = f >= ev.dangerous;
  return (
    <ToonFrame f={f} bg="#b9c4d2" vig="#3a4a5a" cam={{z: 1.04, cx: 960, cy: 620}}>
      <Tundra f={f} kind="blizzard" len={len} />
      {[[560, 1040], [1000, 960], [1440, 1050]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${1 - i * 0.12})`}>
          <ellipse rx={190} ry={60} fill="#c9d3e6" stroke={INK} strokeWidth={8} /><ellipse cy={8} rx={160} ry={44} fill="#b3bfd6" />
          {[-110, -55, 0, 55, 110].map((xx) => <ellipse key={xx} cx={xx} cy={-48} rx={22} ry={13} fill="#9aa8c4" stroke={INK} strokeWidth={5} />)}
        </g>
      ))}
      {[['tr1', CAST.hunter, 760], ['tr2', CAST.youth, 1220]].map(([id, lk, x], i) => (
        <Who key={id as string} f={f + i * 6} id={id as string} x={(x as number) + (sc ? (i ? 1 : -1) * 160 * ease01(f, ev.dangerous, ev.dangerous + 16) : 0)} y={1000} s={0.42} look={lk as Look} act={sc ? 'scared' : 'look'} facing={i ? -1 : 1} hold={sc ? undefined : <Spear len={300} />} />
      ))}
      <Cue f={f} at={ev.dangerous} name="boing" vol={0.16} />
      <Ink f={f} at={ev.rare} x={560} y={200} text="a mammoth hunt? rare." size={80} color="#24414a" halo="#e9edf2" />
      <Frost f={f} at={ev.dangerous + 4} x={1300} y={330} text="...and DANGEROUS" size={100} />
    </ToonFrame>
  );
};

// обычные дни: четыре окошка-сценки, нарисованные углём
const Pane: React.FC<{f: number; at: number; x: number; y: number; w: number; h: number; id: string; children: React.ReactNode}> = ({f, at, x, y, w, h, id, children}) => {
  const p = ease01(f, at, at + 10);
  if (p <= 0) return null;
  return (
    <g opacity={p} data-qa-enter="1">
      <defs><clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
      <g clipPath={`url(#${id})`}><g transform={`translate(${x} ${y}) scale(${w / 1920} ${h / 1080})`}>{children}</g></g>
      <path d={`M ${x - 4} ${y + 3} L ${x + w + 3} ${y - 4} L ${x + w + 5} ${y + h + 3} L ${x - 3} ${y + h + 5} Z`} fill="none" stroke="#2a1a10" strokeWidth={10} strokeLinejoin="round" />
    </g>
  );
};
export const Menu: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const W = 900, H = 470;
  return (
    <ToonFrame f={f} bg="#c49a68" vig="#3a2414" cam={{z: 1.0, cx: 960, cy: 540}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#c49a68" />
      <Ink f={f} at={2} x={960} y={50} text="most days:" size={56} color="#2a1408" />
      <Pane f={f} at={ev.reindeer} x={50} y={80} w={W} h={H} id="pn1"><Tundra f={f} kind="taiga" len={len} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${500 + i * 420} 1000) scale(1.2)`}><Reindeer f={f + i * 7} id={`mr${i}`} /></g>)}</Pane>
      <Pane f={f} at={ev.fish} x={970} y={80} w={W} h={H} id="pn2"><Tundra f={f} kind="river" len={len} /><g transform="translate(980 950) scale(1.6)"><IceHole f={f} /></g><Who f={f} id="mf1" x={1340} y={1000} s={0.7} look={CAST.boy} act="sit" /><g transform={`translate(1000 ${800 - Math.abs(Math.sin(f / 8)) * 60}) rotate(-20) scale(1.6)`}><Fish /></g></Pane>
      <Pane f={f} at={ev.birds} x={50} y={580} w={W} h={H} id="pn3"><Tundra f={f} kind="cliffs" len={len} /><g transform={`translate(${700 + Math.sin(f / 9) * 40} ${500 + Math.cos(f / 7) * 30}) scale(2)`}><Bird f={f} /></g><Who f={f} id="mb1" x={1400} y={1000} s={0.7} look={CAST.youth} act="point" facing={-1} /></Pane>
      <Pane f={f} at={ev.plants} x={970} y={580} w={W} h={H} id="pn4"><Tundra f={f} kind="dawn" len={len} snow={false} /><g transform="translate(800 980) scale(3)"><Icon name="bush" /></g><Who f={f} id="mp1" x={1300} y={1000} s={0.7} look={CAST.granny} act="work" facing={-1} /></Pane>
      {[ev.reindeer, ev.fish, ev.birds, ev.plants].map((a, i) => <Cue key={i} f={f} at={a} name={['crunch', 'splash', 'swish', 'rustle'][i]} vol={0.14} />)}
    </ToonFrame>
  );
};

// копьеметалка: юноша бросает, копьё летит далеко; призрачная рука — короче
export const Thrower: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const tt = cl(f, ev.throw - 10, ev.throw + 8, 0, 1);
  const rel = ev.throw + 6, fly = cl(f, rel, ev.faster + 20, 0, 1);
  const gx = 1780, g0 = 920;
  const hh = personHand('th1', CAST.youth, 'throw', rel, cl(rel, ev.throw - 10, ev.throw + 8, 0, 1), 1);
  const [sx, sy] = flightPos(fly, [420 + hh[0] * 0.5, 980 + hh[1] * 0.5], [gx, g0 - 40], 360);
  const spear = <g><path d="M -140 0 L 120 0" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M -140 0 L 120 0" stroke="#8a5a2c" strokeWidth={7} /><path d="M 120 -10 L 160 0 L 120 10 Z" fill="#8e9aa3" stroke={INK} strokeWidth={4} /></g>;
  return (
    <ToonFrame f={f} bg="#86b6d8" vig="#2a3a20" cam={{z: 1.02, cx: 960, cy: 560}}>
      <Tundra f={f} kind="steppe" len={len} snow={false} />
      <Ink f={f} at={ev.invented} x={960} y={150} text="the spear-thrower" size={90} color="#2a1408" halo="#f6ecd0" />
      {/* врезка: палка с крючком */}
      {pop(f, ev.stick) > 0 && <g transform={`translate(1560 360) rotate(-8) scale(${pop(f, ev.stick)})`}>
        <circle r={140} fill="#f6ecd0" stroke={INK} strokeWidth={7} />
        <path d="M -100 30 L 80 -20 L 86 -60" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -100 30 L 80 -20 L 86 -60" fill="none" stroke="#8a5a2c" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
      </g>}
      <Cue f={f} at={ev.stick} name="bone" vol={0.16} />
      <Who f={f} id="th1" x={420} y={980} s={0.5} look={CAST.youth} act="throw" t={tt} hold={f < rel ? <g transform="rotate(-20)">{spear}</g> : undefined} holdName="spear" />
      {f >= rel && fly < 1 && <g transform={`translate(${sx} ${sy}) rotate(${-30 + fly * 60}) scale(0.5)`} data-qa-prop="spear">{spear}</g>}
      {fly >= 1 && <g transform={`translate(${gx} ${g0 - 40}) rotate(30) scale(0.5)`}>{spear}</g>}
      <Cue f={f} at={ev.throw + 6} name="swish" vol={0.18} /><Cue f={f} at={ev.faster + 20} name="crunch" vol={0.18} />
      <Draw f={f} at={ev.arm} dur={16} d="M 520 600 Q 760 380 980 920" color="#9a948a" width={8} dash="22 16" />
      <Ink f={f} at={ev.arm + 8} x={980} y={980} text="arm alone" size={52} color="#5a4a3a" />
      <Ink f={f} at={ev.farther} x={1700} y={980} text="farther!" size={66} color="#b8452f" />
      <Ink f={f} at={ev.faster} x={1300} y={300} text="faster!" size={66} color="#b8452f" />
    </ToonFrame>
  );
};

export const Dry: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#c9925a" vig="#3a2414" cam={{z: 1.03, cx: 960, cy: 580}}>
      <Tundra f={f} kind="cliffs" len={len} />
      {Array.from({length: 5}, (_, i) => { const ph = ((f * (8 + i) + i * 400) % 2600) - 400; return <path key={i} d={`M ${ph} ${300 + i * 90} q 120 -40 240 0`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />; })}
      <g transform="translate(560 950)"><MeatRack f={f} /></g>
      <Who f={f} id="dr1" x={260} y={1000} s={0.46} look={CAST.mother} act="work" />
      <Cue f={f} at={ev.dried} name="gust" vol={0.1} />
      <Ink f={f} at={ev.dried} x={560} y={330} text="dried in the wind" size={66} color="#2a1408" halo="#fbe8c8" />
      {pop(f, ev.frozen) > 0 && <g transform={`translate(1380 960) scale(${pop(f, ev.frozen)})`}>
        <path d="M -250 -10 L 250 -10 L 250 120 L -250 120 Z" fill="#8a7458" stroke={INK} strokeWidth={6} />
        <path d="M -170 -10 C -170 100 170 100 170 -10 Z" fill="#cfe6f2" stroke={INK} strokeWidth={5} />
        {[-80, 0, 80].map((x, i) => <path key={i} d={`M ${x - 36} 40 C ${x - 26} 6 ${x + 26} 6 ${x + 36} 40 Z`} fill="#b8452f" stroke={INK} strokeWidth={5} />)}
      </g>}
      <Who f={f} id="dr2" x={1700} y={1000} s={0.44} look={CAST.red} act="carry" facing={-1} hold={<g transform="translate(40 -10)"><path d="M -30 0 C -20 -30 20 -30 30 0 Z" fill="#b8452f" stroke={INK} strokeWidth={5} /></g>} />
      <Cue f={f} at={ev.frozen} name="crunch" vol={0.16} />
      <Ink f={f} at={ev.frozen + 4} x={1380} y={700} text="frozen in the ground" size={60} color="#24414a" halo="#fbe8c8" />
      <Frost f={f} at={ev.waste} x={960} y={170} text="nothing wasted" size={100} />
    </ToonFrame>
  );
};

// волк → собака: девочка бросает кость, поколения, Хепу гладит пса
export const WolfDog: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const come = cl(f, ev.wolves - 10, ev.wolves + 50, 0, 1);
  const dog = ease01(f, ev.generations, ev.dogs);
  const rel = ev.leftovers - 10, land = ev.leftovers + 10;
  const toss = cl(f, rel, land, 0, 1);
  const gh = personHand('wd1', CAST.girl, 'throw', rel, cl(rel, ev.leftovers - 26, ev.leftovers, 0, 1), 1);
  const [bx, by] = flightPos(toss, [360 + gh[0] * 0.36, 1040 + gh[1] * 0.36], [1320, 1040], 240);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.05, cx: 960, cy: 640}}>
      <NightBg f={f} len={len} glow={1} />
      <g transform="translate(700 980) scale(0.7)"><Campfire f={f} /></g>
      <Who f={f} id="wd1" x={360} y={1040} s={0.36} look={CAST.girl} act={f < ev.leftovers + 4 ? 'throw' : 'clap'} t={cl(f, ev.leftovers - 26, ev.leftovers, 0, 1)} hold={f < rel ? <BoneProp len={200} rot={-30} /> : undefined} holdName="bone" />
      <HepuFull f={f} x={1000} ground={1050} s={0.4} act={dog > 0.6 ? 'laugh' : 'idle'} look={1} seed={33} shockAt={ev.wolves + 20} shockStyle="wide" shockLen={50} />
      {f >= rel && toss < 1 && <g transform={`translate(${bx} ${by}) rotate(${toss * 600})`} data-qa-prop="bone"><g transform="scale(0.36)"><BoneProp len={200} /></g></g>}
      <Cue f={f} at={rel} name="swish" vol={0.12} />
      {toss >= 1 && dog < 0.5 && <g transform="translate(1320 1040) scale(0.36)"><BoneProp len={200} /></g>}
      <g transform={`translate(${2200 - come * 820} 1050) scale(-0.6 0.6)`}><Wolf f={f} id="wolf" dog={dog} walk={come < 1} wag={dog > 0.5} look={f > ev.leftovers ? 1 : 0} /></g>
      <Cue f={f} at={ev.wolves} name="crunch" vol={0.14} /><Cue f={f} at={ev.dogs + 4} name="yip" vol={0.2} />
      <Ink f={f} at={ev.wolves + 6} x={1500} y={200} text="wolves..." size={72} color="#e9f6fb" until={ev.generations - 4} />
      {f >= ev.generations && f < ev.dogs + 20 && <Counter f={f} a={ev.generations} b={ev.dogs} from={1} to={500} x={1480} y={240} fmt={(v) => `generation ${Math.round(v)}`} size={70} tick={45} />}
      <Frost f={f} at={ev.dogs} x={960} y={160} text="DOGS!" size={150} />
      <Ink f={f} at={ev.helpers} x={1460} y={420} text="hunting buddy" size={56} color="#fff4dc" />
      <Ink f={f} at={ev.guards} x={1460} y={500} text="night guard" size={56} color="#fff4dc" />
      <Ink f={f} at={ev.warm} x={1460} y={580} text="warm friend" size={56} color="#ffd9a0" />
    </ToonFrame>
  );
};

/* ================= часть 6: Америка ================= */

const TREK: [number, number][] = [[160, 66.5], [170, 66.4], [180, 66], [-172, 65.6], [-164, 65.2], [-156, 64.4], [-148, 63], [-140, 61], [-134, 58], [-128, 54], [-124, 49], [-120, 44], [-116, 39], [-110, 35], [-106, 33]];
export const TrekMap: React.FC<{ev: Ev}> = ({ev}) => (
  <HideMapShot keys={[{at: 0, lon: 178, lat: 63, z: 0.7}, {at: ev.walk, lon: -172, lat: 63, z: 0.75}, {at: ev.americas, lon: -140, lat: 50, z: 0.42}]} ice={() => 1} bering={(f) => cl(f, ev.land, ev.land + 30, 0, 1)}
    draw={(f) => (<g>
      <MapText f={f} at={ev.beringia} lon={-178} lat={62} text="BERINGIA" size={100} color="#5a3a10" />
      <MapText f={f} at={ev.notbridge} lon={-178} lat={58} text="not a bridge — a whole land" size={56} rot={-4} />
      {[[-172, 63, 0], [-176, 61.5, 6], [178, 63.5, 12]].map(([lo, la, d], i) => {
        const p = pop(f, ev.mammoths + d, 30, 9);
        const x = ((lo < 0 ? lo + 360 : lo) * 0.55 * 24), y = -la * 24;
        return <g key={i}><Cue f={f} at={ev.mammoths + d} name="pop_a" vol={0.12} />{p > 0 && <g transform={`translate(${x} ${y}) scale(${0.22 * p})`}><Bison f={f} id={`tb${i}`} /></g>}</g>;
      })}
      {/* маршрут: угольный пунктир + следы */}
      <Draw f={f} at={ev.walk} dur={ev.americas - ev.walk + 40} d={'M ' + TREK.map(([lo, la]) => `${(lo < 0 ? lo + 360 : lo) * 0.55 * 24} ${-la * 24}`).join(' L ')} color="#b8452f" width={10} opacity={0.8} />
      <Trail f={f} pts={TREK} at={ev.walk} dur={ev.americas - ev.walk + 40} s={0.55} />
      <MapText f={f} at={ev.americas} lon={-100} lat={45} text="THE AMERICAS" size={130} color="#b8452f" />
    </g>)} />
);

// берег древнего озера: дети и подросток идут — за ними остаются следы
export const LakeShore: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const walkers: [string, Look, number, number][] = [['lk1', CAST.girl, 0.3, 0], ['lk2', CAST.boy, 0.28, 50], ['lk3', CAST.youth, 0.36, 100]];
  return (
    <ToonFrame f={f} bg="#e2c592" vig="#5a3a1a" cam={{z: 1.04, cx: 960, cy: 580}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e2c592" />
      <path d="M -200 -200 L 2200 -200 L 2200 420 C 1600 470 600 400 -200 460 Z" fill="#7fb6c4" stroke={INK} strokeWidth={6} />
      {Array.from({length: 10}, (_, i) => <path key={i} d={`M ${-100 + i * 220 + (f * 0.3) % 220} ${330 + (i % 3) * 30} q 30 -10 60 0`} fill="none" stroke="#bfe6ff" strokeWidth={5} strokeLinecap="round" />)}
      {Array.from({length: 40}, (_, i) => <path key={`c${i}`} d={`M ${random(`lkx${i}`) * 2100 - 90} ${520 + random(`lky${i}`) * 700} l ${30 + random(`lkl${i}`) * 50} ${random(`lkd${i}`) * 30 - 15} l 20 30`} fill="none" stroke="#c9a46a" strokeWidth={5} strokeLinecap="round" />)}
      {walkers.map(([id, lk, s, d], j) => {
        const t0 = ev.footprints - 40 + d, x0 = -120 - j * 160, x = walkX(x0, f, s, 1, t0), y = 620 + j * 190;
        const steps = Math.floor(Math.max(0, x - x0) / 31);
        return (
          <g key={id}>
            {Array.from({length: Math.min(steps, 70)}, (_, i) => <Foot key={i} x={x0 + i * 31 + (i % 2 ? 6 : -6)} y={y + 6 + (i % 2 ? 8 : -8)} rot={90} s={0.26 * (lk.age === 'kid' ? 0.85 : 1)} op={0.75} />)}
            {f >= t0 && x < 2100 && <Who f={f} id={id} x={x} y={y} s={s} look={lk} act="walk" />}
          </g>
        );
      })}
      <Ink f={f} at={ev.newmexico} x={420} y={110} text="New Mexico, USA" size={70} color="#2a1408" />
      <Ink f={f} at={ev.lake} x={1480} y={110} text="shore of an ancient lake" size={56} color="#24414a" until={ev.children - 4} />
      <Ink f={f} at={ev.children} x={1500} y={560} text="kids & teens!" size={66} color="#b8452f" until={ev.jaw - 4} />
      {f >= ev.over - 20 && <Counter f={f} a={ev.over - 20} b={ev.over + 6} from={0} to={20000} x={960} y={360} fmt={(v) => (v >= 19999 ? '20,000+ years' : `${Math.round(v / 1000)},000 years`)} size={100} tick={12} />}
      <JawBadge f={f} at={ev.jaw} n={4} x={1480} y={960} />
    </ToonFrame>
  );
};

export const Splash: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#6fb4e0" vig="#1b3550" cam={{z: 1.04, cx: 960, cy: 560}}>
      <Tundra f={f} kind="glacier" len={len} snow={false} />
      <ellipse cx={960} cy={1000} rx={1200} ry={220} fill="#7fb6c4" stroke={INK} strokeWidth={SW} />
      {[[560, CAST.girl], [900, CAST.boy], [1260, CAST.girl]].map(([x, lk], i) => {
        const dip = Math.abs(Math.sin(f / 6 + i * 2));
        return (
          <g key={i}>
            <Who f={f + i * 5} id={`sp${i}`} x={x as number} y={1010} s={0.34} look={i === 2 ? {...(lk as Look), coat: '#7a8ab0', coatSh: '#5a6a90', hairStyle: 'braids'} : lk as Look} act="dance" facing={i === 1 ? -1 : 1} mood="happy" />
            {dip > 0.9 && Array.from({length: 6}, (_, k) => <circle key={k} cx={(x as number) - 60 + k * 24} cy={990 - (k % 3) * 30 - dip * 20} r={10} fill="#e9f6fb" stroke={INK} strokeWidth={3} />)}
            <Cue f={f} at={6 + i * 14} name="splash" vol={0.12} />
          </g>
        );
      })}
      <Ink f={f} at={ev.ice} x={1440} y={140} text="ice sheets still covered half the continent" size={46} color="#24414a" halo="#e4f2f8" />
    </ToonFrame>
  );
};

/* ================= часть 7: один день ================= */

export const Morning: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const up = ease01(f, ev.wake + 10, ev.wake + 30);
  const {fps} = {fps: 30};
  return (
    <ToonFrame f={f} bg="#2e2016" vig="#000" cam={{z: 1.06, cx: 900, cy: 640}}>
      <HutInterior f={f} light="morning" hearthX={1100} />
      {/* Хепу просыпается под мехами на лежанке */}
      <g transform={`translate(400 ${1110 - 160 * up}) scale(0.3)`}><Hepu f={f} fps={fps} shockAt={99999} outfit="fur" act={up > 0.9 ? 'idle' : 'idle'} seed={35} mood={up > 0.9 ? 'happy' : 'bored'} /></g>
      <path d="M 60 1020 C 200 940 560 940 720 1020 C 700 1090 120 1100 60 1020 Z" fill="#a8763f" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M ${120 + i * 62} ${990 + (i % 2) * 16} q 12 22 2 42`} fill="none" stroke="#7a5228" strokeWidth={7} strokeLinecap="round" />)}
      <Who f={f} id="mo1" x={1380} y={1100} s={0.46} look={CAST.healer} act={f > ev.breakfast ? 'carry' : 'sit'} facing={-1} hold={f > ev.breakfast ? <g transform="translate(40 -10)"><path d="M -50 0 C -30 -20 30 -20 50 0 L 40 14 L -40 14 Z" fill="#8a3a1a" stroke={INK} strokeWidth={5} /></g> : undefined} />
      <Cue f={f} at={ev.wake + 10} name="rustle" vol={0.14} />
      <Ink f={f} at={ev.furs} x={420} y={250} text="a bed of furs" size={60} color="#ffd9a0" />
      <Ink f={f} at={ev.fire} x={1100} y={250} text="the fire never went out" size={56} color="#ffd9a0" />
      <Ink f={f} at={ev.breakfast} x={1380} y={560} text="breakfast: yesterday's dried meat" size={50} color="#fff4dc" />
    </ToonFrame>
  );
};

// панорама стойбища: камера едет вправо мимо четырёх дел
export const CampPan: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const keys = [ev.scraping - 10, ev.sewing - 10, ev.fixing - 10, ev.collecting - 10];
  const xs = [600, 1500, 2400, 3300];
  let cx = xs[0];
  for (let i = 1; i < keys.length; i++) cx += (xs[i] - xs[i - 1]) * ease01(f, keys[i] - 6, keys[i] + 10);
  return (
    <ToonFrame f={f} bg="#8f7fc0" vig="#2a1f40" cam={{z: 1.05, cx, cy: 600}}>
      {[0, 1].map((k) => <g key={k} transform={`translate(${k * 2400} 0)`}><Tundra f={f} kind="dawn" len={len} snow={false} tents={k ? 0 : 2} /></g>)}
      <Ink f={f} at={ev.work} x={cx} y={150} text="work. lots of it." size={80} color="#2a1408" halo="#fde2c0" />
      <g transform="translate(700 980)"><HideFrame f={f} /></g>
      <Who f={f} id="cp1" x={470} y={1000} s={0.44} look={CAST.hooded} act="work" />
      <Who f={f} id="cp2" x={1500} y={1010} s={0.44} look={CAST.mother} act="sit" hold={<g transform="rotate(-30) scale(0.16)"><Needle /></g>} />
      <Who f={f} id="cp3" x={1650} y={1010} s={0.3} look={CAST.girl} act="sit" />
      <g transform="translate(2400 960) scale(0.6)"><Tent f={f} /></g>
      <Who f={f} id="cp4" x={2200} y={1000} s={0.44} look={CAST.red} act="work" />
      {(() => { const t0 = keys[3] - 40, hx = Math.max(3300, 3800 - HEPU_WALK_SPEED * 0.4 * Math.max(0, f - t0)); return <HepuFull f={f} x={hx} ground={1010} s={0.4} act="carry" walk={f >= t0 && hx > 3300 ? 1 : 0} flip seed={37} />; })()}
      <g transform="translate(3300 640)">{[-30, 0, 30].map((x, i) => <g key={i} transform={`translate(${x} ${i * -18}) rotate(${i * 20 - 20})`}><BoneProp len={110} /></g>)}</g>
      {keys.map((k, i) => <Cue key={i} f={f} at={k + 10} name={['stone', 'swish', 'bone', 'crunch'][i]} vol={0.12} />)}
    </ToonFrame>
  );
};

export const Knap: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const hits = [ev.chip, ev.chip + 12, ev.chip + 24, ev.chip + 36];
  const hitNow = hits.filter((h) => f >= h).pop();
  const ouch = f >= ev.fingers + 4;
  return (
    <ToonFrame f={f} bg="#4a3f6e" vig="#1a1428" cam={{z: 1.1, cx: 960, cy: 680}}>
      <Tundra f={f} kind="valley" len={len} />
      <Who f={f} id="kn1" x={1350} y={1040} s={0.5} look={CAST.elder} act="work" facing={-1} />
      <Who f={f} id="kn2" x={760} y={1040} s={0.36} look={CAST.boy} act={ouch ? 'scared' : 'work'} mood={ouch ? 'sad' : 'neutral'} />
      <g transform="translate(980 1010)"><path d="M -90 0 C -80 -60 60 -70 90 -10 C 70 20 -60 24 -90 0 Z" fill="#8e9aa3" stroke={INK} strokeWidth={SW} /></g>
      {hits.map((h, i) => <Cue key={i} f={f} at={h} name="stone" vol={0.2} />)}
      {hitNow !== undefined && f - hitNow < 14 && Array.from({length: 6}, (_, i) => {
        const k = (f - hitNow) / 14;
        return <path key={i} transform={`translate(${980 + (i - 3) * 50 * k} ${970 - 120 * k + 160 * k * k}) rotate(${i * 60 + k * 200})`} d="M -12 -8 L 14 -4 L 4 12 Z" fill="#c4ccd2" stroke={INK} strokeWidth={3} />;
      })}
      <Ink f={f} at={ev.watching} x={1350} y={300} text="watch..." size={70} color="#fff4dc" halo="#2a1f40" />
      <Ink f={f} at={ev.blade} x={640} y={300} text="...then try" size={70} color="#fff4dc" halo="#2a1f40" />
      <Cue f={f} at={ev.fingers + 4} name="boing" vol={0.16} />
      <Frost f={f} at={ev.fingers + 6} x={700} y={520} text="OUCH!" size={120} sound={false} />
    </ToonFrame>
  );
};

export const Chores: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const go = ease01(f, ev.hunting, ev.hunting + 90);
  return (
    <ToonFrame f={f} bg="#7fa8d6" vig="#1b3550" cam={{z: 1.03, cx: 960, cy: 560}}>
      <Tundra f={f} kind="river" len={len} />
      {[0, 1].map((i) => <Who key={i} f={f + i * 6} id={`ch${i}`} x={walkX(1350 + i * 150, f, 0.36 - i * 0.03, 1, ev.hunting)} y={980 - i * 20} s={0.36 - i * 0.03} look={i ? CAST.red : CAST.hunter} act="walk" hold={<Spear len={300} />} />)}
      <Ink f={f} at={ev.hunting} x={1500} y={300} text="some hunt" size={66} color="#24414a" halo="#eef6fb" />
      <g transform="translate(260 960)"><path d="M 0 0 L 0 -140" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M 0 0 L 0 -140" stroke="#8a5a2c" strokeWidth={9} strokeLinecap="round" /><ellipse cx={60} cy={-10} rx={60} ry={18} fill="none" stroke="#d6ac62" strokeWidth={6} /><path d="M 0 -130 C 40 -110 60 -60 60 -28" fill="none" stroke="#d6ac62" strokeWidth={6} /></g>
      <Who f={f} id="chT" x={470} y={1000} s={0.42} look={CAST.healer} act={f > ev.traps ? 'point' : 'idle'} />
      <Ink f={f} at={ev.traps} x={420} y={420} text="some check the traps" size={56} color="#24414a" halo="#eef6fb" />
      <g transform="translate(980 1010)"><IceHole f={f} /></g>
      <Who f={f} id="chW" x={1120} y={1020} s={0.32} look={CAST.girl} act="carry" facing={-1} hold={<g transform="translate(40 0)"><path d="M -30 -20 C -40 30 40 30 30 -20 Z" fill="#a8763f" stroke={INK} strokeWidth={5} /></g>} />
      <Cue f={f} at={ev.water} name="splash" vol={0.14} />
      <Ink f={f} at={ev.water} x={960} y={620} text="water from a hole in the ice" size={50} color="#24414a" halo="#eef6fb" />
    </ToonFrame>
  );
};

// вечер: рассказчик у огня, история проступает в дыме
export const Story: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const smoke = ease01(f, ev.story, ev.story + 30);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.065, cx: 960, cy: 640}}>
      <NightBg f={f} len={len} glow={1} />
      <g transform="translate(960 980) scale(0.8)"><Campfire f={f} /></g>
      <Cue f={f} at={4} name="crackle" vol={0.12} />
      <Who f={f} id="st1" x={520} y={1060} s={0.48} look={CAST.elder} act={f > ev.story ? 'talk' : 'sit'} />
      <Who f={f} id="st2" x={1400} y={1060} s={0.46} look={CAST.mother} act="sit" facing={-1} />
      <Who f={f} id="st3" x={1600} y={1070} s={0.3} look={CAST.boy} act="sit" facing={-1} />
      <HepuFull f={f} x={760} ground={1080} s={0.34} act={f > ev.shared ? 'eat' : 'idle'} seed={39} />
      <g transform="translate(1740 1090) scale(0.4)"><Wolf f={f} id="std" dog={1} sleep /></g>
      <g transform="translate(240 1090) scale(-0.36 0.36)"><Wolf f={f + 20} id="std2" dog={1} sleep /></g>
      <Cue f={f} at={ev.dogs} name="yip" vol={0.08} />
      {/* дым-история: олень и охотник проступают над огнём */}
      {smoke > 0 && <g opacity={smoke * 0.85} transform={`translate(960 ${560 - smoke * 40})`}>
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={Math.sin(i * 1.7 + f / 20) * 160} cy={-i * 30} r={90 + i * 10} fill="#d9d4cc" opacity={0.18} />)}
        <g transform="translate(-120 40) scale(0.8)" opacity={0.9}><Reindeer f={f} id="sm" /></g>
        <g transform="translate(220 60) scale(0.36)" data-qa-enter="1"><Person id="smh" f={f} look={{...CAST.hunter, coat: '#d9d4cc', coatSh: '#bcb6ae', skin: '#e8e4dc', skinSh: '#cfc8be', hair: '#9a948a'}} act="throw" t={((f - ev.story) % 40) / 40} /></g>
      </g>}
      <Cue f={f} at={ev.story} name="twinkle" vol={0.12} />
    </ToonFrame>
  );
};

/* ================= часть 8: культура ================= */

export const FluteCave: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const macro = f >= ev.holes - 6;
  if (!macro) return (
    <ToonFrame f={f} bg="#3a2418" vig="#0a0504" cam={{z: 1.08, cx: 900, cy: 580}}>
      <CaveWall f={f} torchX={1600} />
      <Who f={f} id="fl1" x={860} y={1000} s={0.6} look={CAST.healer} act={f > ev.flutes - 10 ? 'flute' : 'sit'} />
      <Who f={f} id="fl2" x={1220} y={1000} s={0.4} look={CAST.girl} act="sit" facing={-1} mood="happy" />
      <Cue f={f} at={ev.flutes} name="flute" vol={0.22} />
      {f > ev.flutes && [0, 1, 2].map((i) => { const k = ((f + i * 15) % 45) / 45; return <text key={i} x={980 + i * 40 + Math.sin(k * 6) * 20} y={600 - k * 200} fontSize={64} fontWeight={700} fill="#ffe36b" stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={1 - k}>♪</text>; })}
      <Frost f={f} at={ev.culture} x={960} y={160} text="they had CULTURE" size={110} sound={false} />
      <Ink f={f} at={ev.germany} x={500} y={300} text="Germany, ~40,000 years ago" size={56} color="#ffd9a0" />
    </ToonFrame>
  );
  const g = f - ev.holes + 6;
  return (
    <ToonFrame f={g} bg="#2a1a14" vig="#0a0504" cam={{z: 1.05, cx: 960, cy: 560}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3a2418" />
      <g transform="translate(960 520) rotate(-6) scale(1.5)"><Flute /></g>
      <Draw f={g} at={4} dur={14} d="M 960 820 Q 900 720 870 600" color="#fff4dc" width={8} />
      <Ink f={g} at={6} x={960} y={880} text="finger holes" size={66} color="#fff4dc" />
      <Ink f={g} at={2} x={1480} y={300} text="bird bone & mammoth ivory" size={50} color="#ffd9a0" />
      <JawBadge f={g} at={ev.jaw5 - ev.holes + 6} n={5} x={1460} y={880} />
      <Frost f={g} at={ev.oldest - ev.holes + 6} x={700} y={1000} text="the oldest instruments we know" size={70} />
    </ToonFrame>
  );
};

// художник рисует лошадь на стене — и лошадь «оживает»
const horseLegs = (k: number) => k < 0.5 ? 'M 200 50 L 230 130 M 200 50 L 170 130 M 40 40 L 70 130 M 40 40 L 10 130' : 'M 200 50 L 200 130 M 200 50 L 210 130 M 40 40 L 30 130 M 40 40 L 50 130';
export const Painting: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const alive = f > ev.move;
  const run = alive ? (f - ev.move) * 3 : 0;
  const body = 'M 0 0 C 40 -60 140 -70 200 -50 C 240 -100 290 -110 310 -80 C 300 -60 280 -50 260 -40 C 280 0 260 40 220 50 L 40 40 M 0 0 C -30 20 -40 50 -30 80';
  return (
    <ToonFrame f={f} bg="#3a2418" vig="#0a0504" cam={{z: 1.04, cx: 960, cy: 560}}>
      <CaveWall f={f} torchX={360} />
      <g transform={`translate(${720 + run} ${420 + (alive ? Math.abs(Math.sin(f / 3)) * -14 : 0)}) scale(1.5)`}>
        <Draw f={f} at={ev.painted} dur={46} d={body} color="#b8452f" width={10} />
        {f > ev.painted + 40 && <path d={alive ? horseLegs(((f / 4) % 2) / 2) : horseLegs(0.6)} fill="none" stroke="#b8452f" strokeWidth={10} strokeLinecap="round" />}
      </g>
      <g transform={`translate(${1260 + run * 0.8} 480) scale(1.3)`}><Draw f={f} at={ev.painted + 30} dur={40} d="M 0 0 C 0 -80 100 -130 190 -100 C 250 -80 280 -40 270 10 C 260 40 230 50 200 50 L 50 40 M 0 0 C -20 20 -30 40 -20 60 M 240 -80 C 230 -110 250 -130 270 -120" color="#2a1408" width={10} />
        {f > ev.painted + 70 && <path d={alive ? horseLegs(((f / 4 + 1) % 2) / 2) : horseLegs(0.6)} fill="none" stroke="#2a1408" strokeWidth={10} strokeLinecap="round" />}</g>
      <Who f={f} id="pt1" x={420} y={1000} s={0.56} look={CAST.youth} act={alive ? 'scared' : 'work'} facing={1} hold={<g transform="rotate(-40)"><path d="M 0 0 L 70 0" stroke="#6a4a2a" strokeWidth={10} strokeLinecap="round" /><circle cx={74} cy={0} r={10} fill="#b8452f" /></g>} mood={alive ? 'happy' : 'neutral'} />
      <Cue f={f} at={ev.painted} name="pencil" vol={0.12} />
      <Cue f={f} at={ev.move} name="drum" vol={0.16} /><Cue f={f} at={ev.move + 10} name="drum" vol={0.12} />
      <Ink f={f} at={ev.move + 2} x={1300} y={900} text="so lifelike they almost move" size={60} color="#fff4dc" />
    </ToonFrame>
  );
};

export const Carving: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const grow = ease01(f, ev.figures - 10, ev.figures + 40);
  const nk = ease01(f, ev.jewelry, ev.jewelry + 30);
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 1.06, cx: 960, cy: 640}}>
      <NightBg f={f} len={len} glow={0.8} aurora />
      <g transform="translate(900 1000) scale(0.6)"><Campfire f={f} /></g>
      <Who f={f} id="cv1" x={520} y={1050} s={0.52} look={CAST.elder} act={grow < 1 ? 'work' : 'point'} />
      {grow > 0 && <g transform={`translate(700 ${880 - grow * 30}) scale(${0.2 + grow * 0.3})`}><Figurine /></g>}
      {f > ev.figures - 10 && f < ev.figures + 40 && <Cue f={f} at={ev.figures - 10} name="stone" vol={0.14} />}
      <Who f={f} id="cv2" x={1400} y={1050} s={0.36} look={CAST.girl} act={nk >= 1 ? 'dance' : 'idle'} facing={-1} mood="happy" />
      {/* бусы из ракушек и зубов на девочке */}
      {nk > 0 && <g transform="translate(1400 700)">{Array.from({length: 7}, (_, i) => {
        const t = i / 6, x = -70 + 140 * t, y = 30 * Math.sin(t * Math.PI);
        return cl(nk, i / 8, i / 8 + 0.2, 0, 1) > 0 ? <g key={i} transform={`translate(${x} ${y})`}>{i % 2 ? <path d="M -6 -18 C 8 -6 8 12 -3 20 C -12 6 -14 -6 -6 -18 Z" fill="#f7f1e0" stroke={INK} strokeWidth={3} /> : <Shell s={0.4} />}</g> : null;
      })}</g>}
      <Cue f={f} at={ev.jewelry} name="twinkle" vol={0.12} />
      <Ink f={f} at={ev.figures} x={600} y={300} text="little carved figures" size={64} color="#fff4dc" />
      <Ink f={f} at={ev.jewelry} x={1400} y={300} text="jewelry: shells & teeth" size={60} color="#ffd9a0" />
    </ToonFrame>
  );
};

export const TradeMap: React.FC<{ev: Ev}> = ({ev}) => (
  <HideMapShot keys={[{at: 0, lon: 18, lat: 48, z: 1.1}]}
    draw={(f) => {
      const pts: [number, number][][] = [[[-4, 44], [10, 48]], [[10, 48], [24, 50]], [[24, 50], [36, 47]], [[2, 46], [16, 52]], [[16, 52], [30, 54]]];
      const P = (lo: number, la: number) => ({x: lo * 0.55 * 24, y: -la * 24});
      return (<g>
        {pts.map(([a, b], i) => {
          const A = P(a[0], a[1]), B = P(b[0], b[1]);
          const my = Math.min(A.y, B.y) - 160;
          const d = `M ${A.x} ${A.y} Q ${(A.x + B.x) / 2} ${my} ${B.x} ${B.y}`;
          const t = Math.max(0, ((f - ev.traded - i * 8) % 60) / 60);
          const x = (1 - t) * (1 - t) * A.x + 2 * (1 - t) * t * (A.x + B.x) / 2 + t * t * B.x;
          const y = (1 - t) * (1 - t) * A.y + 2 * (1 - t) * t * my + t * t * B.y;
          return (<g key={i}>
            <Draw f={f} at={ev.traded + i * 8} dur={20} d={d} color="#b8452f" width={8} dash="20 14" />
            {f > ev.traded + i * 8 + 20 && <g transform={`translate(${x} ${y})`}><Shell s={0.7} /></g>}
          </g>);
        })}
        <MapText f={f} at={ev.hundreds} lon={18} lat={57} text="hundreds of kilometers" size={90} color="#b8452f" />
      </g>);
    }} />
);

// сплит: наш современник и человек ледникового периода — тот же мозг; на второго падает снег
const MODERN: Look = {sex: 'm', skin: '#e0b48a', skinSh: '#b88a62', coat: '#3f6fa8', coatSh: '#2f5585', trim: '#d9dde4', hair: '#5a3a22', hairStyle: 'tail', beard: 'stubble', nose: 'round', boots: '#2a2a2a'};
export const Brains: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const snow = ease01(f, ev.snow, ev.snow + 16);
  return (
    <ToonFrame f={f} bg="#e9edf2" vig="#5a6a7a" cam={{z: 1.0, cx: 960, cy: 540}}>
      <defs><clipPath id="brL"><rect x={-200} y={-200} width={1160} height={1500} /></clipPath><clipPath id="brR"><rect x={960} y={-200} width={1260} height={1500} /></clipPath></defs>
      <g clipPath="url(#brL)"><rect x={-200} y={-200} width={2400} height={1500} fill="#f3ead8" /><rect x={-200} y={900} width={2400} height={400} fill="#c9b8a0" /><rect x={120} y={260} width={300} height={360} fill="#bfe0ee" stroke={INK} strokeWidth={6} />
        <Who f={f} id="brM" x={560} y={1000} s={0.6} look={MODERN} act="idle" hold={<rect x={-14} y={-30} width={28} height={50} rx={5} fill="#2a2a2a" stroke={INK} strokeWidth={4} />} /></g>
      <g clipPath="url(#brR)"><Tundra f={f} kind="blizzard" len={len} />
        <Who f={f} id="brI" x={1380} y={1000} s={0.6} look={CAST.hunter} act="idle" facing={-1} />
        {snow > 0 && <g transform={`translate(1380 ${-200 + snow * 620})`}><path d="M -160 120 C -160 0 -70 -40 0 -40 C 70 -40 160 0 160 120 Z" fill="#ffffff" stroke={INK} strokeWidth={SW} /></g>}</g>
      <path d="M 960 -200 L 960 1300" stroke={INK} strokeWidth={12} />
      {pop(f, ev.brains) > 0 && [560, 1380].map((x) => <g key={x} transform={`translate(${x} 260) scale(${1.1 * pop(f, ev.brains)})`}><Brain /></g>)}
      <Cue f={f} at={ev.brains} name="twinkle" vol={0.14} />
      <Ink f={f} at={ev.brains + 6} x={960} y={110} text="same brain" size={90} color="#2a1408" halo="#ffffff" />
      <Cue f={f} at={ev.snow + 16} name="crunch" vol={0.2} />
      <Frost f={f} at={ev.snow + 6} x={1460} y={460} text="+ a lot more snow" size={70} sound={false} />
    </ToonFrame>
  );
};

// никто не выживал в одиночку: все у огня под сиянием, слова проступают в сиянии
export const Together: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const words: [string, number, number, number][] = [['family', ev.family, 420, 260], ['friends', ev.friends, 1500, 230], ['sharing food', ev.sharing, 560, 390], ['passing on knowledge', ev.knowledge, 1380, 370], ['stories & songs', ev.songs, 960, 520]];
  const party = f > ev.songs;
  return (
    <ToonFrame f={f} bg="#0d1530" vig="#05070f" cam={{z: 0.99, cx: 960, cy: 600}}>
      <NightBg f={f} len={len} glow={1} aurora moon={false} />
      <g transform="translate(960 980) scale(0.8)"><Campfire f={f} /></g>
      {([['tg1', CAST.hunter, 360], ['tg2', CAST.mother, 560], ['tg3', CAST.girl, 700], ['tg4', CAST.elder, 1240], ['tg5', CAST.healer, 1420], ['tg6', CAST.boy, 1580]] as [string, Look, number][]).map(([id, lk, x], i) => (
        <Who key={id} f={f + i * 5} id={id} x={x} y={1060} s={lk.age === 'kid' ? 0.32 : 0.44} look={lk} act={party ? (i % 2 ? 'clap' : 'dance') : 'talk'} facing={x > 960 ? -1 : 1} mood="happy" />
      ))}
      <HepuFull f={f} x={1050} ground={1080} s={0.34} act={party ? 'cheer' : 'idle'} seed={45} mood="happy" />
      {party && <Cue f={f} at={ev.songs + 2} name="drum" vol={0.16} />}
      {words.map(([t, a, x, y]) => <Frost key={t} f={f} at={a} x={x} y={y} text={t} size={66} sound={false} />)}
      <Ink f={f} at={ev.alone} x={960} y={120} text="no one survived alone" size={90} color="#fff4dc" until={ev.knowledge} />
    </ToonFrame>
  );
};

/* ================= часть 9: финал ================= */

export const Thaw: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const warm = ease01(f, ev.melt, ev.melt + 120) * 0.9;
  return (
    <ToonFrame f={f} bg="#6fb4e0" vig="#1b3550" cam={{z: 1.03, cx: 960, cy: 560}}>
      <Tundra f={f} kind="river" len={len} warm={warm} />
      {[[1000, 830, 0.5], [1220, 820, 0.42], [1400, 840, 0.3]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + DEER_SPEED * (s as number) * f} ${y}) scale(${s})`}><Reindeer f={f + i * 9} id={`tw${i}`} walk calf={i === 2} /></g>)}
      <HepuFull f={f} x={500} ground={1010} s={0.44} act={warm > 0.5 ? 'cheer' : 'idle'} look={1} seed={47} mood={warm > 0.5 ? 'happy' : undefined} />
      <Cue f={f} at={ev.melt + 30} name="ice_crack" vol={0.14} />
      <Ink f={f} at={ev.years} x={1300} y={180} text="~11,700 years ago" size={70} color="#24414a" />
      <Frost f={f} at={ev.melt} x={1300} y={310} text="the ice melts" size={100} sound={false} />
    </ToonFrame>
  );
};

// наследие: от двоих людей ледниковой эпохи — дерево до всех нас; вещи тогда → сейчас
const Modern: React.FC<{k: string; f: number}> = ({k, f}) => {
  switch (k) {
    case 'needle': return <g><path d="M -60 10 L 60 -10" stroke={INK} strokeWidth={8} /><ellipse cx={-50} cy={8} rx={8} ry={4} fill="#fff" /></g>;
    case 'coat': return <path d="M -50 -50 L 50 -50 L 60 50 L -60 50 Z M -50 -20 L 50 -20 M -55 10 L 55 10" fill="#d9472b" stroke={INK} strokeWidth={6} />;
    case 'home': return <Icon name="house" />;
    case 'fire': return <g><rect x={-50} y={-30} width={100} height={70} rx={8} fill="#9aa3a6" stroke={INK} strokeWidth={6} /><circle cx={-20} cy={-30} r={14} fill="none" stroke="#f08a3a" strokeWidth={6} /><circle cx={20} cy={-30} r={14} fill="none" stroke="#f08a3a" strokeWidth={6} /></g>;
    default: return <g><ellipse cx={-10} cy={20} rx={40} ry={34} fill="#c97a45" stroke={INK} strokeWidth={6} /><path d="M 20 0 L 70 -60" stroke={INK} strokeWidth={12} /><circle cx={-10} cy={20} r={10} fill={INK} /></g>;
  }
};
export const Legacy: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const grow = ease01(f, ev.every, ev.every + 50);
  const old: [string, number, React.ReactNode][] = [['needle', ev.needle, <Needle s={0.25} />], ['coat', ev.coat, <g transform="scale(0.1)"><Hepu f={f} fps={30} shockAt={99999} outfit="fur" mood="happy" seed={49} /></g>], ['home', ev.home, <Tent f={f} s={0.3} smoke={false} />], ['fire', ev.fire, <Icon name="fire" f={f} />], ['music', ev.music, <Flute s={0.2} />]];
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#e9dcc0" />
      <JawBadge f={f} at={ev.jaw} n={6} x={960} y={110} until={ev.every + 50} />
      <Who f={f} id="lg0" x={240} y={660} s={0.32} look={CAST.hunter} act="idle" />
      <Who f={f} id="lg1" x={360} y={670} s={0.3} look={CAST.mother} act="wave" />
      {Array.from({length: 40}, (_, i) => {
        const tx = 820 + (i % 10) * 110, ty = 300 + Math.floor(i / 10) * 100;
        const k = cl(grow, i / 48, i / 48 + 0.2, 0, 1);
        if (k <= 0) return null;
        const c = ['#c97a45', '#e0b48a', '#8f5532', '#d79a6a', '#f0c8a0'][i % 5], sh = ['#3f6fa8', '#b8452f', '#2f8a4f', '#e0a82a', '#7a6a8a'][i % 5];
        return (<g key={i}>
          <path d={`M 420 520 C 600 520 ${tx - 200} ${ty} ${tx} ${ty}`} fill="none" stroke="#c9a46a" strokeWidth={3} opacity={0.5 * k} />
          <g transform={`translate(${tx} ${ty}) scale(${k})`}><path d="M -26 50 C -26 10 26 10 26 50 Z" fill={sh} stroke={INK} strokeWidth={4} /><circle cx={0} cy={-6} r={18} fill={c} stroke={INK} strokeWidth={4} />{i % 3 === 0 && <path d="M -18 -18 C -10 -30 10 -30 18 -18" fill="none" stroke="#3a2414" strokeWidth={8} />}</g>
        </g>);
      })}
      <Ink f={f} at={ev.every + 10} x={1320} y={210} text="everyone alive today" size={66} color="#2a1408" />
      {old.map(([k, a, el], i) => {
        const p = pop(f, a, 30, 10), q = pop(f, a + 12, 30, 10);
        return (<g key={k}>
          <Cue f={f} at={a} name={['bone', 'swish', 'rustle', 'crackle', 'flute'][i]} vol={0.14} />
          {p > 0 && <g transform={`translate(${260 + i * 350} 880) scale(${p})`}><circle r={70} fill="#fff8ea" stroke={INK} strokeWidth={6} />{el}</g>}
          {q > 0 && <g transform={`translate(${260 + i * 350 + 130} 880) scale(${q * 0.8})`}><path d="M -70 0 L -30 0" stroke={INK} strokeWidth={6} /><path d="M -40 -12 L -26 0 L -40 12" fill="none" stroke={INK} strokeWidth={6} /><g transform="translate(20 0) scale(0.7)"><Modern k={k} f={f} /></g></g>}
        </g>);
      })}
      <Frost f={f} at={ev.still} x={960} y={1030} text="...still with us" size={70} />
    </ToonFrame>
  );
};

export const Teaser: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const x0 = 220, x1 = 1700, X = (yr: number) => x0 + (x1 - x0) * ((yr + 2560) / (2007 + 2560));
  const cx = X(-30);
  const line = ease01(f, ev.cleo - 10, ev.cleo + 20);
  return (
    <ToonFrame f={f} bg="#e9c98a" vig="#5a3a1a" cam={{z: 1.02, cx: 960, cy: 540}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#ead2a0" />
      <Ink f={f} at={ev.next} x={960} y={150} text="next time..." size={100} color="#b8452f" until={ev.closer} />
      <Draw f={f} at={ev.cleo - 10} dur={30} d={`M ${x0} 640 L ${x1} 640`} width={10} />
      {pop(f, ev.pyramid) > 0 && <g transform={`translate(${x0} 500) scale(${1.3 * pop(f, ev.pyramid)})`}><Icon name="pyramid" /></g>}
      <Ink f={f} at={ev.pyramid + 4} x={x0} y={720} text="Great Pyramid" size={46} color="#2a1408" />
      <Ink f={f} at={ev.pyramid + 8} x={x0} y={770} text="~2560 BC" size={38} color="#5a4630" />
      {pop(f, ev.cleo) > 0 && <g transform={`translate(${cx} 500) scale(${1.2 * pop(f, ev.cleo)})`}><Icon name="crown" /></g>}
      <Ink f={f} at={ev.cleo + 4} x={cx} y={720} text="Cleopatra" size={46} color="#2a1408" />
      <Ink f={f} at={ev.cleo + 8} x={cx} y={770} text="30 BC" size={38} color="#5a4630" />
      {pop(f, ev.iphone) > 0 && <g transform={`translate(${x1} 500) scale(${pop(f, ev.iphone)})`}><rect x={-46} y={-80} width={92} height={160} rx={18} fill="#2a2a2a" stroke={INK} strokeWidth={6} /><rect x={-36} y={-64} width={72} height={124} rx={8} fill="#7fbfc2" /></g>}
      <Ink f={f} at={ev.iphone + 4} x={x1} y={720} text="iPhone" size={46} color="#2a1408" />
      <Ink f={f} at={ev.iphone + 8} x={x1} y={770} text="2007" size={38} color="#5a4630" />
      {line > 0.9 && <>
        <Draw f={f} at={ev.closer} dur={14} d={`M ${x0 + 10} 820 Q ${(x0 + cx) / 2} 900 ${cx - 10} 820`} color="#b8452f" width={8} />
        <Ink f={f} at={ev.closer + 6} x={(x0 + cx) / 2} y={935} text="~2,500 years between" size={50} color="#b8452f" />
        <Draw f={f} at={ev.closer + 10} dur={14} d={`M ${cx + 10} 820 Q ${(cx + x1) / 2} 900 ${x1 - 10} 820`} color="#2f8a4f" width={8} />
        <Ink f={f} at={ev.closer + 16} x={(cx + x1) / 2} y={935} text="~2,000 years between" size={50} color="#2f8a4f" />
      </>}
      <HepuFull f={f} x={960} ground={1078} s={0.2} outfit="egypt" act="think" shockAt={ev.closer + 20} shockStyle="cheeks" seed={51} shockLen={9999} />
    </ToonFrame>
  );
};

export {mix, Bison, Person, Skull};
