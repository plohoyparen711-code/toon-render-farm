// Jawdrop History — ролик 1 «Mammoths Were Still Alive When the Pyramids Were Built» (сборка, 22.11).
// Голос: public/voice/en01/p1..p7.mp3 (+ .words.json). Каждая сцена стоит на слове (секунды внутри части, см. *.words.json).
// Композиция En01 (30 fps): черновик 720p --scale=0.6666666666666666; финал En01_60 в 1440p после одобрения.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {HepuTest} from '../HepuTest';
import {BuryTest} from '../BuryTest';
import {IceScene, SunsetScene, Caveman, LOOKS, mp} from '../MammothProbe';
import {ChapterBanner, HandText, IconPop, Arrow, Draw, Label, pop} from '../kit';
import {MapShot, MapLabel, MiniMammoth, LogoSting, SizeShot, AnatomyShot, EatingShot, ParadeShot, HutShot, ChangeShot, TempShot, SeaGauge, ForestShot, BalanceShot, FarmShot} from './shots1';
import {StPaulShot, PopShot, TimelineShot, SplitAlive, DnaShot, StudyShot, CausesShot, GapShot, PermafrostShot, LabShot, NextShot} from './shots2';
import {Wipe, LogoSting2, EndCard2, IceIntro, HaulShot, WrangelNight, SeasonsShot, MuseumShot} from './shots3';
import {Mood, track} from '../music';
import {QAProbe} from '../QAProbe';

const FPS = 30;
// длительности голоса (с) из words.json
const VOICE = [39.47, 77.17, 72.36, 77.09, 78.45, 76.67, 52.11];
const LEAD = 0.4, GAP = 1.2, LOGO = 4.0, TAIL = 15;

const starts: number[] = [];
{
  let t = LEAD;
  VOICE.forEach((d, i) => {
    starts.push(t);
    t += d + (i === 0 ? LEAD + LOGO : GAP);
  });
}
export const LOGO_AT = starts[0] + VOICE[0] + 0.2;
export const EN01_SEC = starts[6] + VOICE[6] + TAIL;

type Shot = {s: number; el: (r: (sec: number) => number, len: number) => React.ReactNode; name: string};
const W = (lon: number, lat: number) => mp(lon, lat);

const P1: Shot[] = [
  {s: 0, name: 'Египет', el: (r, len) => <HepuTest shockAt={99999} lang="en" len={len} signText="2560 BC" signAt={r(1.8)} shoutLines={null} />},
  {s: 12.26, name: 'Врангель', el: (r) => <BuryTest surpAt={r(25.48)} textAt={r(25.77)} lang="en" signLines={['Wrangel Island', '2560 BC']} shoutText="EXTINCT?!" />},
  {s: 27.35, name: 'карта +500', el: (r) => (
    <MapShot keys={[{at: 0, lon: 102, lat: 52, z: 0.5}, {at: r(31.92), lon: 110, lat: 54, z: 0.56}]}
      draw={(f) => {
        const g = W(31.13, 29.98), w = W(-179.5, 71.2);
        const d = `M ${g.x} ${g.y} Q ${(g.x + w.x) / 2 - 300} ${Math.min(g.y, w.y) - 500} ${w.x} ${w.y}`;
        return (<g>
          <IconPop f={f} at={0} x={g.x} y={g.y} name="pyramid" s={2.4} />
          <Draw f={f} at={r(28.21)} dur={r(30.26) - r(28.21)} d={d} color="#ffe36b" width={14} outline />
          <MiniMammoth f={f} x={w.x} y={w.y + 10} at={r(30.04)} id="m1" s={0.32} />
        </g>);
      }}
      ui={(f) => <HandText f={f} at={r(30.26)} x={960} y={200} text="+500 YEARS" size={120} color="#ffe36b" rot={-3} />} />
  )},
  {s: 31.92, name: 'Хепу шок', el: (r, len) => <HepuTest shockAt={r(35.83)} lang="en" len={len} signText={null} shoutLines={['SHARING A', 'CALENDAR?!']} />},
];

const P2: Shot[] = [
  {s: 0, name: 'ледниковый период', el: (r, len) => <IceIntro len={len} ev={{ice: r(3.96), ago: r(5.48), point: r(5.2)}} />},
  {s: 7.6, name: 'карта степи', el: (r) => (
    <MapShot keys={[{at: 0, lon: 60, lat: 58, z: 0.55}, {at: r(21.26), lon: 100, lat: 56, z: 0.42}]}
      ice={(f) => (f < r(7.82) ? 0 : Math.min(1, (f - r(7.82)) / 40))} steppe={(f) => (f < r(15.9) ? 0 : Math.min(1, (f - r(15.9)) / 30))}
      draw={(f) => (<g>
        <MapLabel f={f} at={r(8.12)} lon={30} lat={70} text="ICE SHEETS" size={150} />
        <MapLabel f={f} at={r(15.9)} lon={95} lat={52} text="MAMMOTH STEPPE" size={170} />
        <MapLabel f={f} at={r(20.88)} lon={-4} lat={36} text="SPAIN" size={130} />
        <MapLabel f={f} at={r(21.64)} lon={-133} lat={63} text="CANADA" size={130} />
      </g>)} />
  )},
  {s: 22.66, name: 'размер', el: (r) => <SizeShot ev={{ele: r(27.64), ruler: r(29.1), freezer: r(32.07)}} />},
  {s: 33.94, name: 'анатомия', el: (r, len) => <AnatomyShot len={len} ev={{hair: r(34.11), fat: r(35.91), ears: r(37.5), tail: r(38.64), tusks: r(41.48)}} />},
  {s: 47.32, name: 'еда', el: (r, len) => <EatingShot len={len} ev={{grass: r(50.34), herbs: r(51.12), shrubs: r(51.94), mountains: r(52.82), every: r(54.08)}} />},
  {s: 55.32, name: 'звери', el: (r, len) => <ParadeShot len={len} ev={{rhino: r(57.32), deer: r(58.54), lion: r(59.64), horse: r(60.66), humans: r(62.9)}} />},
  {s: 63.68, name: 'хижина', el: (r, len) => <HutShot len={len} ev={{meat: r(65.76), skins: r(66.74), huts: r(68.26)}} />},
  {s: 70.48, name: 'погода', el: (r, len) => <ChangeShot len={len} ev={{then: r(75.3)}} />},
];

const P3: Shot[] = [
  {s: 0, name: 'температура', el: (r) => <TempShot ev={{end: r(3.35), warm: r(5.62)}} />},
  {s: 7.01, name: 'таяние', el: (r) => (
    <MapShot keys={[{at: 0, lon: 50, lat: 60, z: 0.5}]} ice={(f) => 1 - Math.min(1, Math.max(0, (f - r(7.91)) / 120))} steppe={() => 1}
      ui={(f) => <SeaGauge f={f} at={r(9.24)} />} />
  )},
  {s: 12.52, name: 'лес', el: (r, len) => <ForestShot len={len} ev={{disappear: r(17), tundra: r(19.78), bogs: r(20.74), forests: r(21.54), moose: r(23.6), mammoth: r(25.64)}} />},
  {s: 26.06, name: 'люди', el: (r) => (
    <MapShot keys={[{at: 0, lon: 70, lat: 45, z: 0.45}, {at: r(33.37), lon: 110, lat: 52, z: 0.42}]} steppe={() => 1}
      draw={(f) => {
        const a = W(38, 30);
        const ends: [number, number][] = [[10, 50], [60, 56], [100, 62], [140, 66], [190, 66]];
        return (<g>
          {ends.map(([lo, la], i) => { const b = W(lo, la); return <Arrow key={i} f={f} at={r(28.44) + i * 8} x1={a.x} y1={a.y} x2={b.x} y2={b.y} bend={-0.15} width={22} color="#fff4dc" dur={24} />; })}
          {ends.map(([lo, la], i) => { const b = W(lo, la); return <IconPop key={`s${i}`} f={f} at={r(30.72) + i * 4} x={b.x} y={b.y - 120} name="spear" s={1.6} />; })}
          <MapLabel f={f} at={r(28.22)} lon={70} lat={34} text="HUMANS SPREAD" size={150} />
        </g>);
      }} />
  )},
  {s: 33.37, name: 'весы', el: (r) => <BalanceShot ev={{both: r(40.68), combo: r(41.64), pred: r(43.6), deadly: r(45.36)}} />},
  {s: 47.18, name: 'исчезли', el: (r) => (
    <MapShot keys={[{at: 0, lon: 90, lat: 58, z: 0.45}]} steppe={(f) => 1 - Math.min(1, Math.max(0, (f - r(53.08)) / 40)) * 0.7}
      draw={(f) => {
        const spots: [number, number][] = [[0, 48], [20, 50], [40, 52], [55, 58], [70, 60], [85, 55], [100, 62], [115, 58], [130, 64], [145, 62], [160, 66], [205, 66], [222, 64], [30, 56], [90, 68], [125, 70]];
        const sp = W(-170.3, 57.2), wr = W(-179.5, 71.2);
        return (<g>
          {spots.map(([lo, la], i) => { const p = W(lo, la); return <MiniMammoth key={i} f={f} x={p.x} y={p.y} at={i} out={r(53.08) + i * 2} id={`v${i}`} s={0.22} />; })}
          <MiniMammoth f={f} x={sp.x} y={sp.y} at={0} id="vsp" s={0.22} />
          <MiniMammoth f={f} x={wr.x} y={wr.y} at={0} id="vwr" s={0.22} />
          <MapLabel f={f} at={r(50.56)} lon={95} lat={40} text="~10,000 YEARS AGO" size={160} />
        </g>);
      }} />
  )},
  {s: 55.38, name: 'поля', el: (r, len) => <FarmShot len={len} ev={{jaw: r(56.88), east: r(60.66), crops: r(62.16), farming: r(63.87), still: r(67.72)}} />},
  {s: 70.3, name: 'не все', el: (r) => (
    <MapShot keys={[{at: 0, lon: 100, lat: 58, z: 0.45}, {at: r(72.36) + 30, lon: 120, lat: 60, z: 0.5}]} steppe={() => 0.3}
      draw={(f) => {
        const sp = W(-170.3, 57.2), wr = W(-179.5, 71.2);
        const ring = (x: number, y: number) => <circle cx={x} cy={y} r={60 + (f % 24) * 6} fill="none" stroke="#ffe36b" strokeWidth={10} opacity={1 - (f % 24) / 24} />;
        return (<g>{ring(sp.x, sp.y)}{ring(wr.x, wr.y)}<MiniMammoth f={f} x={sp.x} y={sp.y} id="nsp" s={0.22} /><MiniMammoth f={f} x={wr.x} y={wr.y} id="nwr" s={0.22} /></g>);
      }} />
  )},
];

const BERINGIA: [number, number][] = [[178, 72], [190, 71], [200, 70], [208, 66], [205, 60], [196, 56], [186, 55], [176, 58], [170, 62], [172, 68]];
const beringD = 'M ' + BERINGIA.map(([lo, la]) => { const p = W(lo, la); return `${p.x} ${p.y}`; }).join(' L ') + ' Z';

const P4: Shot[] = [
  {s: 0, name: 'берингия', el: (r) => (
    <MapShot keys={[{at: 0, lon: -175, lat: 64, z: 0.95}]}
      draw={(f) => {
        const k = Math.min(1, Math.max(0, (f - r(0.72)) / (r(5.9) - r(0.72))));
        const sp = W(-170.3, 57.2), wr = W(-179.5, 71.2);
        return (<g>
          <path d={beringD} fill="#e8c07a" stroke="#1d100b" strokeWidth={12} strokeDasharray="30 22" opacity={1 - k} />
          <MiniMammoth f={f} x={sp.x} y={sp.y} id="bsp" s={0.25} at={r(7.07)} />
          <MiniMammoth f={f} x={wr.x} y={wr.y} id="bwr" s={0.25} at={r(7.3)} />
          <MapLabel f={f} at={r(1.02)} lon={-168} lat={64} text="LAND BRIDGE" size={90} until={r(4.71)} />
          <MapLabel f={f} at={r(6.08)} lon={-170} lat={63} text="NEW ISLANDS!" size={110} />
        </g>);
      }} ui={(f) => <HandText f={f} at={r(0.52)} x={1580} y={160} text="SEAS RISE" size={90} color="#bfe6ff" />} />
  )},
  {s: 9.56, name: 'Сент-Пол', el: (r, len) => <StPaulShot len={len} ev={{sign: r(10.32), nohumans: r(15.44), date: r(22.68)}} />},
  {s: 25.16, name: 'жажда', el: (r, len) => <StPaulShot len={len} ev={{sign: -30, date: -1, notspears: r(26.54), thirst: r(27.94), dry: r(29.52)}} />},
  {s: 40.45, name: 'к Врангелю', el: (r) => (
    <MapShot keys={[{at: 0, lon: -170, lat: 58, z: 1.0}, {at: r(43.63), lon: -179.5, lat: 70, z: 1.5}]}
      draw={(f) => { const w = W(-179.5, 71.2); return (<g>
        <IconPop f={f} at={r(41.14)} x={w.x + 160} y={w.y - 140} name="trophy" s={1.1} />
        <MiniMammoth f={f} x={w.x} y={w.y} id="rw" s={0.16} at={r(42.52)} />
        <MapLabel f={f} at={r(43.63)} lon={-179.5} lat={73.6} text="WRANGEL ISLAND" size={70} />
        <MapLabel f={f} at={r(46.52)} lon={160} lat={66} text="SIBERIA" size={80} />
      </g>); }} ui={(f) => <HandText f={f} at={r(41.14)} x={960} y={170} text="THE RECORD HOLDER" size={96} color="#ffe36b" rot={-3} />} />
  )},
  {s: 47.94, name: 'отрезан', el: (r) => (
    <MapShot keys={[{at: 0, lon: -179, lat: 70, z: 1.6}]}
      draw={(f) => {
        const k = Math.min(1, Math.max(0, (f - r(51.38)) / (r(53.43) - r(51.38))));
        const a = W(-182, 70.8), b = W(-176, 68.9);
        const w = W(-179.5, 71.3);
        return (<g>
          <path d={`M ${a.x - 40} ${a.y} L ${b.x + 40} ${b.y} L ${b.x - 40} ${b.y + 60} L ${a.x - 120} ${a.y + 40} Z`} fill="#e8c07a" stroke="#1d100b" strokeWidth={8} strokeDasharray="20 14" opacity={1 - k} />
          {Array.from({length: 8}, (_, i) => <MiniMammoth key={i} f={f} x={w.x - 120 + (i % 4) * 70} y={w.y - 30 + Math.floor(i / 4) * 50} id={`c${i}`} s={0.06} at={r(55.57) + i * 3} />)}
        </g>);
      }} ui={(f) => <>
        <HandText f={f} at={r(52)} x={1500} y={180} text="CUT OFF!" size={100} color="#bfe6ff" until={r(58.02)} />
        <Label f={f} at={r(58.02)} x={1450} y={180} text="DNA: FEWER THAN 10" size={56} rot={2} fill="#ffe36b" />
      </>} />
  )},
  {s: 61.7, name: 'выжили', el: (r) => <PopShot ev={{grew: r(63.9), held: r(71.62), years: r(75.56)}} />},
];

const P5: Shot[] = [
  {s: 0, name: 'отдаление', el: (r) => <MapShot keys={[{at: 0, lon: -179.5, lat: 71, z: 1.8}, {at: r(3.74), lon: 130, lat: 58, z: 0.45}]} steppe={() => 0}
    ui={(f) => <HandText f={f} at={r(2.73)} x={960} y={200} text="ZOOM OUT..." size={90} color="#fff4dc" />} />},
  {s: 4.96, name: 'ночь на острове', el: (r, len) => <WrangelNight len={len} ev={{quiet: r(6.34)}} />},
  {s: 11.84, name: 'лента времени', el: (r, len) => <TimelineShot len={len} ev={{cities: r(13.08), writing: r(16.28), kings: r(22.36), wars: r(23.58), laws: r(24.45), beer: r(25.32), taxes: r(26.2), egypt: r(29.68), pyramid: r(32.96), stone: r(42.53), track: r(43.8)}} />},
  {s: 49.17, name: 'рабочие на рампе', el: (r, len) => <HaulShot len={len} ev={{idea: r(54.02), did: r(56.92)}} />},
  {s: 57.54, name: 'одновременно', el: (r) => <SplitAlive ev={{alive: r(58.52), same: r(59.72)}} />},
  {s: 62.38, name: 'путь на север', el: (r) => (
    <MapShot keys={[{at: 0, lon: 102, lat: 54, z: 0.48}, {at: r(67.98), lon: 108, lat: 56, z: 0.52}]}
      draw={(f) => {
        const pts: [number, number][] = [[31, 30], [36, 40], [45, 48], [60, 56], [90, 62], [130, 68], [160, 69], [180.5, 71]];
        const P = pts.map(([lo, la]) => W(lo, la));
        const d = 'M ' + P.map((p) => `${p.x} ${p.y}`).join(' L ');
        const k = Math.min(1, Math.max(0, (f - r(63.52)) / (r(67.44) - r(63.52))));
        const seg = Math.min(P.length - 2, Math.floor(k * (P.length - 1)));
        const u = k * (P.length - 1) - seg;
        const hx = P[seg].x + (P[seg + 1].x - P[seg].x) * u, hy = P[seg].y + (P[seg + 1].y - P[seg].y) * u;
        return (<g>
          <Draw f={f} at={r(63.52)} dur={r(67.44) - r(63.52)} d={d} color="#fff4dc" width={14} outline />
          <g transform={`translate(${hx} ${hy - 60}) scale(2.4)`}><circle r={26} fill="#c97a45" stroke="#1d100b" strokeWidth={6} /><circle cx={-8} cy={-4} r={6} fill="#fff" /><circle cx={8} cy={-4} r={6} fill="#fff" /></g>
          <MiniMammoth f={f} x={P[P.length - 1].x} y={P[P.length - 1].y} id="jw" s={0.34} at={r(67.11)} />
        </g>);
      }} ui={(f) => <IconPop f={f} at={r(64.6)} x={1650} y={260} name="calendar" s={1.2} label="MONTHS" />} />
  )},
  {s: 67.98, name: 'живой мамонт', el: (r, len) => <HepuTest shockAt={r(68.58)} lang="en" len={len} signText={null} shoutLines={['A LIVING', 'MAMMOTH?!']} closeUp />},
  {s: 70.93, name: 'годы', el: (r, len) => <SeasonsShot len={len} ev={{finished: r(71.92), buried: r(73.75), centuries: r(74.82), still: r(77.48)}} />},
];

const P6: Shot[] = [
  {s: 0, name: 'исчезли', el: (r, len) => <SunsetScene lang="en" shoutText="~4,000 YEARS AGO" shoutAt={r(1.3)} goneAt={r(3.37)} len={len} />},
  {s: 4.64, name: 'ДНК', el: (r) => <DnaShot ev={{inbreed: r(10.46), pile: r(13.52), meltdown: r(20.93)}} />},
  {s: 22.76, name: 'исследование', el: (r) => <StudyShot ev={{inbred: r(28.16), rid: r(31.14)}} />},
  {s: 34.1, name: 'внезапно', el: (r) => <PopShot drop ev={{stable: r(34.92), sudden: r(40.22)}} />},
  {s: 41.32, name: 'причины', el: (r) => <CausesShot ev={{disease: r(45.26), winter: r(47.1), ice: r(49.68), fire: r(51.64), island: r(54.62), year: r(56.46)}} />},
  {s: 58.85, name: 'люди позже', el: (r) => <GapShot ev={{people: r(63.18), centuries: r(68.34), didnt: r(72.64)}} />},
  {s: 73.9, name: 'опоздали', el: (r, len) => (
    <SunsetScene lang="en" shoutText="TOO LATE..." shoutAt={r(74.62)} goneAt={-100} len={len}
      extra={(f) => (<g>
        <g transform="translate(980 960) rotate(-8)"><path d="M -120 0 C -40 30 60 10 120 -60" fill="none" stroke="#1d100b" strokeWidth={34} strokeLinecap="round" /><path d="M -120 0 C -40 30 60 10 120 -60" fill="none" stroke="#d9c9a2" strokeWidth={22} strokeLinecap="round" /></g>
        <g transform={`translate(${1900 - Math.min(1, f / 60) * 420} 1010) scale(0.6)`}><Caveman id="late" f={f} look={{...LOOKS[2], fur: '#e8e0d0', furSh: '#b9ae98'}} point={pop(f, 50)} mouth={0.1} /></g>
      </g>)} />
  )},
];

const P7: Shot[] = [
  {s: 0, name: 'мерзлота', el: (r, len) => <PermafrostShot len={len} ev={{hair: r(6.5)}} />},
  {s: 10.08, name: 'лаборатория', el: (r, len) => <LabShot len={len} ev={{company: r(13.78), mice: r(15.78), genes: r(18.34), goal: r(20.2)}} />},
  {s: 24.54, name: 'музей', el: (r, len) => <MuseumShot len={len} ev={{outlive: r(28.78), us: r(32.85)}} />},
  {s: 34.54, name: 'дальше', el: (r, len) => <NextShot len={len} ev={{next: r(38.48), houses: r(41.99), shops: r(43), heating: r(44.04)}} />},
  {s: 46.88, name: 'финал', el: (r, len) => <EndCard2 len={len} ev={{closed: r(49.84)}} />},
];

const PARTS = [P1, P2, P3, P4, P5, P6, P7];
const CHAPTERS: [number, string, string][] = [[1, '1', 'THE MAMMOTH WORLD'], [2, '2', 'THE GREAT THAW'], [3, '3', 'THE LAST REFUGES'], [4, '4', 'MEANWHILE...'], [5, '5', 'THE END'], [6, '6', 'COMING BACK?']];

// звуки вне элементов набора: [часть, секунда, файл, громкость]. Появления иконок, подписей, карточек, табличек,
// стрелок и реакций героев звучат сами (kit.Cue, HepuTest, BuryTest), здесь — только особые моменты.
const SFX: [number, number, string, number][] = [
  [2, 25.64, 'toot', 0.2], [2, 45.36, 'thud', 0.22], [2, 53.08, 'plop', 0.16],
  [3, 27.94, 'thud', 0.2], [3, 52, 'thud', 0.18],
  [5, 20.93, 'plop', 0.18], [5, 40.22, 'thud', 0.26], [5, 3.58, 'plop', 0.16],
];

const Chapter: React.FC<{num: string; title: string}> = ({num, title}) => {
  const f = useFrame();
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080"><ChapterBanner f={f} num={num} title={title} at={10} hold={100} /></svg>
    </AbsoluteFill>
  );
};
import {useCurrentFrame as useFrame} from 'remotion';

// музыка по смыслу глав: каждое настроение — свой трек из библиотеки (src/toon/music.ts), трек крутится по кругу,
// на стыках мягкий кроссфейд 1,5 с; под голосом тихо, в заставке и на финальной карточке громче.
const MOODS: [number, Mood][] = [
  [0, 'curious'],
  [starts[1] - 0.6, 'ice'],
  [starts[2] - 0.6, 'adventure'],
  [starts[4] - 0.6, 'egypt'],
  [starts[5] - 0.6, 'wonder'],
  [starts[6] - 0.6, 'tender'],
  [starts[6] + 46.88, 'outro'],
];
const XF = 45;
const MusicBed: React.FC = () => {
  const total = Math.round(EN01_SEC * FPS);
  const logoA = Math.round(LOGO_AT * FPS), logoB = Math.round((starts[1] - 0.6) * FPS);
  const endA = Math.round((starts[6] + VOICE[6]) * FPS);
  const level = (absF: number) => {
    const loud = (absF >= logoA && absF < logoB) || absF >= endA;
    return (loud ? 0.15 : 0.065) * interpolate(absF, [total - 60, total], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  };
  const out: React.ReactNode[] = [];
  MOODS.forEach(([sec, mood], i) => {
    const a = Math.round(sec * FPS), b = i + 1 < MOODS.length ? Math.round(MOODS[i + 1][0] * FPS) : total;
    const tr = track(mood);
    const loop = Math.round((tr.dur - 1.5) * FPS);
    for (let s = a, k = 0; s < b; s += loop, k++) {
      const segEnd = Math.min(b + XF, s + loop + XF);
      const len = segEnd - s;
      out.push(
        <Sequence key={`${i}-${k}`} from={Math.max(0, s - (k === 0 && i > 0 ? XF : 0))} durationInFrames={len + (k === 0 && i > 0 ? XF : 0)} layout="none">
          <Audio src={staticFile(tr.file)} volume={(lf) => {
            const absF = Math.max(0, s - (k === 0 && i > 0 ? XF : 0)) + lf;
            const fadeIn = interpolate(lf, [0, XF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            const fadeOut = interpolate(absF, [segEnd - XF, segEnd], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
            return level(absF) * fadeIn * fadeOut;
          }} />
        </Sequence>,
      );
    }
  });
  return <>{out}</>;
};

export const En01: React.FC = () => {
  const seqs: React.ReactNode[] = [];
  const all: {abs: number; shot: Shot; part: number}[] = [];
  PARTS.forEach((P, pi) => P.forEach((sh) => all.push({abs: sh.s === 0 ? starts[pi] - (pi === 0 ? LEAD : 0.6) : starts[pi] + sh.s, shot: sh, part: pi})));
  // заставка после хука
  const logoAbs = LOGO_AT;
  all.forEach((a, i) => {
    let end = i + 1 < all.length ? all[i + 1].abs : EN01_SEC;
    if (a.part === 0 && (i + 1 >= all.length || all[i + 1].part === 1)) end = logoAbs;
    const from = Math.max(0, Math.round(a.abs * FPS));
    const len = Math.round(end * FPS) - from;
    const r = (sec: number) => Math.round((starts[a.part] + sec) * FPS) - from;
    seqs.push(<Sequence key={`${a.part}-${a.shot.name}`} name={`${a.part + 1}·${a.shot.name}`} from={from} durationInFrames={len}>{a.shot.el(r, len)}</Sequence>);
  });
  const logoFrom = Math.round(logoAbs * FPS), logoLen = Math.round((starts[1] - 0.6) * FPS) - logoFrom;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {seqs}
      <Sequence name="заставка" from={logoFrom} durationInFrames={logoLen}><LogoSting2 len={logoLen} /></Sequence>
      {[logoFrom, logoFrom + logoLen, ...[2, 3, 4, 5, 6].map((pi) => Math.round((starts[pi] - 0.6) * FPS))].map((cut, i) => (
        <Sequence key={`w${i}`} name="переход" from={cut - 10} durationInFrames={20}><Wipe dur={10} /></Sequence>
      ))}
      {CHAPTERS.map(([pi, num, title]) => (
        <Sequence key={title} name={`глава ${num}`} from={Math.round((starts[pi] - 0.6) * FPS)} durationInFrames={150}><Chapter num={num} title={title} /></Sequence>
      ))}
      {VOICE.map((_, i) => (
        <Sequence key={`v${i}`} from={Math.round(starts[i] * FPS)} layout="none"><Audio src={staticFile(`voice/en01/p${i + 1}.mp3`)} /></Sequence>
      ))}
      {SFX.map(([pi, sec, name, vol], i) => (
        <Sequence key={`s${i}`} from={Math.round((starts[pi] + sec) * FPS)} durationInFrames={90} layout="none"><Audio src={staticFile(`sfx/toon/${name}.wav`)} volume={vol} /></Sequence>
      ))}
      <MusicBed />
      <QAProbe />
    </AbsoluteFill>
  );
};
