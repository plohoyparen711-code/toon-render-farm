// Ролик 1 — сцены частей 4–7: острова, лента времени, ДНК, причины, мерзлота, лаборатория, концовка.
import React from 'react';
import {random, useCurrentFrame, useVideoConfig} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {INK, SW, HAND_FONT, cl, Hepu, EgyptBackground} from '../HepuTest';
import {Mammoth, WrangelBackground} from '../BuryTest';
import {ToonFrame, Caveman, LOOKS} from '../MammothProbe';
import {Animal, WoollyMouse} from '../animals';
import {Label, Arrow, HandText, IconPop, PaperBg, HandChart, pop, ease01, Draw, Icon, Counter, Cue} from '../kit';
import {Ev, mix} from './shots1';

/* ---------- о. Святого Павла: озеро мелеет ---------- */

export const StPaulShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const dry = ease01(f, ev.dry ?? 99999, (ev.dry ?? 99999) + 160);
  const sky = mix('#6fa9c0', '#d9a66a', dry);
  return (
    <ToonFrame f={f} bg={sky} vig="#2a1a10" cam={{z: 1 + 0.06 * (f / len), cx: 960, cy: 620}}>
      <defs><linearGradient id="spSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky} /><stop offset="1" stopColor={mix('#e9f2ec', '#f6d9a0', dry)} /></linearGradient></defs>
      <rect x={-200} y={-200} width={2400} height={1500} fill="url(#spSky)" />
      <circle cx={1550} cy={260} r={70 + 30 * dry} fill={mix('#fff4cc', '#ffcf6a', dry)} stroke={INK} strokeWidth={5} />
      <rect x={-200} y={600} width={2400} height={200} fill="#2f7f8c" stroke={INK} strokeWidth={5} />
      <path d="M 120 720 C 300 600 700 580 1000 590 C 1400 600 1750 640 1840 720 C 1700 760 400 770 120 720 Z" fill={mix('#86a95c', '#b9a25a', dry)} stroke={INK} strokeWidth={SW} />
      <path d="M -200 1300 L -200 820 C 400 780 1200 820 2200 790 L 2200 1300 Z" fill={mix('#9bbd66', '#c9b06a', dry)} stroke={INK} strokeWidth={SW} />
      <ellipse cx={980} cy={930} rx={420 * (1 - dry * 0.85)} ry={70 * (1 - dry * 0.8)} fill="#5f9aa6" stroke={INK} strokeWidth={6} />
      {dry > 0.4 && Array.from({length: 10}, (_, i) => <path key={i} d={`M ${700 + i * 60} ${910 + (i % 3) * 14} l 20 10 l -6 14`} stroke="#8a6a3a" strokeWidth={4} fill="none" opacity={dry} />)}
      <g transform="translate(560 1010) scale(0.75)"><Mammoth id="sp1" f={f} sp={0} trunkK={dry > 0.3 ? 0 : 0.4} grass={false} sad={dry} /></g>
      <g transform="translate(300 1030) scale(0.42)"><Mammoth id="sp2" f={f + 30} sp={0} trunkK={0.2} grass={false} calf sad={dry} /></g>
      <Cue f={f} at={ev.sign + 6} name="thud" vol={0.32} />
      <g transform={`translate(1620 ${(1 - pop(f, ev.sign)) * -700})`}>
        <path d="M -12 1100 L -8 820 L 10 820 L 14 1100 Z" fill="#8a5426" stroke={INK} strokeWidth={SW} />
        <g transform="translate(0 820) rotate(-5)">
          <path d="M -190 -80 L 186 -88 L 194 70 L -184 78 Z" fill="#b97a3e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <text x={0} y={-24} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={56} fill="#2a1408">St. Paul Island</text>
          <text x={0} y={44} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={50} fill="#2a1408">{f > (ev.date ?? 99999) ? '~5,600 yrs ago' : 'Alaska'}</text>
        </g>
      </g>
      {ev.nohumans !== undefined && f > ev.nohumans && f < ev.nohumans + 150 && (
        <g transform="translate(1300 360)"><IconPop f={f} at={ev.nohumans} x={0} y={0} name="spear" s={1.2} /><IconPop f={f} at={ev.nohumans + 6} x={0} y={0} name="cross" s={1.1} label="NO HUNTERS" /></g>
      )}
      {ev.notspears !== undefined && <HandText f={f} at={ev.notspears} x={520} y={240} text="NOT SPEARS..." size={80} rot={-3} until={ev.thirst - 4} />}
      {ev.thirst !== undefined && <HandText f={f} at={ev.thirst} x={560} y={240} text="THIRST." size={130} color="#ffb46b" rot={-3} />}
      {ev.thirst !== undefined && <IconPop f={f} at={ev.thirst + 10} x={1000} y={280} name="drop" s={1.2} />}
    </ToonFrame>
  );
};

/* ---------- графики численности ---------- */

export const PopShot: React.FC<{ev: Ev; drop?: boolean}> = ({ev, drop}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const pts: [number, number][] = drop
    ? [[0, 0.03], [0.12, 0.5], [0.22, 0.7], [0.4, 0.66], [0.6, 0.72], [0.8, 0.68], [0.9, 0.7], [0.93, 0.05], [1, 0]]
    : [[0, 0.03], [0.12, 0.5], [0.22, 0.7], [0.4, 0.66], [0.6, 0.72], [0.8, 0.68], [1, 0.7]];
  const dur = drop ? ev.sudden + 20 : Math.max(60, ev.years - 4);
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg tint="#ece3d0" />
      <HandText f={f} at={2} x={960} y={110} text="MAMMOTHS ON WRANGEL ISLAND" size={66} />
      <HandChart f={f} at={4} dur={dur} x={260} y={250} w={1400} h={560} pts={pts} color="#b8452f"
        xLabels={[[0, '~10,000 yrs ago'], [0.9, '~4,000']]} yLabel="how many" />
      {!drop && <Label f={f} at={4} x={330} y={760} text="FEWER THAN 10" size={40} rot={-3} fill="#ffe36b" />}
      {!drop && <Label f={f} at={ev.grew + 10} x={700} y={330} text="A FEW HUNDRED" size={44} rot={2} />}
      {!drop && <Draw f={f} at={ev.years} dur={20} d="M 430 880 L 1660 880" color="#2a1408" width={6} />}
      {!drop && <HandText f={f} at={ev.years + 10} x={1050} y={940} text="~6,000 YEARS" size={64} color="#ffe36b" />}
      {drop && <Label f={f} at={ev.stable} x={900} y={330} text="FAIRLY STABLE" size={44} rot={2} />}
      {drop && <HandText f={f} at={ev.sudden} x={1500} y={560} text="SUDDENLY..." size={90} color="#ffb46b" rot={-6} />}
      {Array.from({length: drop ? 0 : 9}, (_, i) => (
        <g key={i} transform={`translate(${520 + i * 120} ${520 - (i % 2) * 40}) scale(${0.12 * pop(f, ev.grew + 20 + i * 4)})`}><Mammoth id={`pg${i}`} f={f + i * 13} sp={0} trunkK={0.3} grass={false} calf={i % 3 === 2} /></g>
      ))}
    </ToonFrame>
  );
};

/* ---------- лента времени «пока мамонты жили на острове» ---------- */

const TL: {at: string; year: number; icon: string; label: string}[] = [
  {at: 'cities', year: -3500, icon: 'ziggurat', label: 'FIRST CITIES'},
  {at: 'writing', year: -3200, icon: 'tablet', label: 'WRITING'},
  {at: 'egypt', year: -3100, icon: 'pharaoh', label: 'PHARAOHS'},
  {at: 'pyramid', year: -2560, icon: 'pyramid', label: 'GREAT PYRAMID'},
  {at: 'stone', year: -2500, icon: 'stonehenge', label: 'STONEHENGE'},
];

export const TimelineShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const X = (y: number) => 240 + ((y + 4200) / 2400) * 1500; // 4200 BC … 1800 BC
  const kings = ['crown', 'swords', 'scroll', 'jug', 'coins'];
  const kingAt = [ev.kings, ev.wars, ev.laws, ev.beer, ev.taxes];
  const kingLabel = ['KINGS', 'WARS', 'LAWS', 'BEER', 'TAXES'];
  const cam = ev.track !== undefined ? ease01(f, ev.track, ev.track + 40) : 0;
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a" cam={{z: 1 - 0.08 * cam, cx: 960, cy: 600}}>
      <PaperBg tint="#f3e2bf" />
      <HandText f={f} at={2} x={960} y={90} text="MEANWHILE, HUMANS..." size={70} color="#fff4dc" />
      <Draw f={f} at={4} dur={30} d={`M 160 520 C 600 505 1300 535 1840 515`} width={14} color="#8a5a2c" outline />
      {[-4000, -3500, -3000, -2500, -2000].map((y, i) => (
        <g key={y} opacity={cl(f, 10 + i * 4, 18 + i * 4, 0, 1)}>
          <path d={`M ${X(y)} 500 l 0 40`} stroke={INK} strokeWidth={6} />
          <text x={X(y)} y={590} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={36} fill="#2a1408">{`${-y} BC`}</text>
        </g>
      ))}
      {/* события ровным рядом, выноска к своей дате на линии */}
      {TL.map((e, i) => {
        const x = 300 + i * 330, y = 250;
        return (
          <g key={e.at}>
            <IconPop f={f} at={ev[e.at]} x={x} y={y} name={e.icon} s={1.2} />
            <HandText f={f} at={ev[e.at] + 4} x={x} y={y + 105} text={e.label} size={42} />
            {f > ev[e.at] + 6 && <path d={`M ${x} ${y + 140} L ${X(e.year)} 506`} stroke="#8a5a2c" strokeWidth={4} strokeDasharray="10 10" opacity={cl(f, ev[e.at] + 6, ev[e.at] + 14, 0, 1)} />}
            {f > ev[e.at] + 6 && <circle cx={X(e.year)} cy={516} r={11} fill="#b8452f" stroke={INK} strokeWidth={4} />}
          </g>
        );
      })}
      {kings.map((k, i) => <IconPop key={k} f={f} at={kingAt[i]} x={330 + i * 315} y={720} name={k} s={1.05} label={kingLabel[i]} labelSize={44} until={ev.egypt + 60} />)}
      {ev.pyramid !== undefined && <HandText f={f} at={ev.pyramid + 20} x={X(-2560)} y={650} text="~20 YEARS OF WORK" size={42} color="#ffe36b" until={ev.stone + 40} />}
      {/* дорожка мамонтов */}
      {ev.track !== undefined && (
        <g opacity={cl(f, ev.track, ev.track + 12, 0, 1)}>
          <path d={`M 160 860 C 700 850 1300 870 ${X(-2000)} 858`} stroke="#4f7fa0" strokeWidth={46} strokeLinecap="round" fill="none" />
          <path d={`M 160 860 C 700 850 1300 870 ${X(-2000)} 858`} stroke="#9fd3e0" strokeWidth={30} strokeLinecap="round" fill="none" />
          <text x={260} y={940} fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#2a1408">WRANGEL ISLAND: STILL MAMMOTHS</text>
          <g transform={`translate(${200 + ((f - ev.track) * 6) % (X(-2000) - 200)} 862) scale(0.1)`}><Mammoth id="tlM" f={f} sp={0} trunkK={0.3} grass={false} walk /></g>
        </g>
      )}
    </ToonFrame>
  );
};

/* ---------- одновременно: Хепу и Бурый ---------- */

export const SplitAlive: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  const split = ease01(f, 0, 16);
  return (
    <ToonFrame f={f} bg="#1d100b" vig="#0d0806">
      <defs>
        <clipPath id="spL"><path d={`M -100 -100 L ${960 * split + 40} -100 L ${960 * split - 40} 1200 L -100 1200 Z`} /></clipPath>
        <clipPath id="spR"><path d={`M ${960 + 960 * (1 - split) + 40} -100 L 2100 -100 L 2100 1200 L ${960 + 960 * (1 - split) - 40} 1200 Z`} /></clipPath>
      </defs>
      <g clipPath="url(#spL)"><g transform="translate(-480 0)"><EgyptBackground f={f} /><g transform="translate(1330 1110) scale(0.95)"><Hepu f={f} fps={fps} shockAt={99999} /></g></g></g>
      <g clipPath="url(#spR)"><g transform="translate(480 0)"><WrangelBackground f={f} /><g transform="translate(1080 960) scale(1.05)"><Mammoth id="saM" f={f} sp={0} trunkK={1} grass={false} /></g></g></g>
      <path d={`M ${960 + 40} -100 L ${960 - 40} 1200`} stroke={INK} strokeWidth={14} />
      <Label f={f} at={ev.alive} x={430} y={170} text="ALIVE" size={70} rot={-3} fill="#ffe36b" />
      <Label f={f} at={ev.alive + 6} x={1500} y={170} text="ALIVE" size={70} rot={3} fill="#ffe36b" />
      <HandText f={f} at={ev.same} x={960} y={980} text="SAME TIME. SAME PLANET." size={92} color="#fff4dc" />
    </ToonFrame>
  );
};

/* ---------- годы идут, мамонты всё ещё здесь ---------- */

export const YearsShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#4f97ad" vig="#0d2229" cam={{z: 1 + 0.05 * (f / len), cx: 1300, cy: 560}}>
      <WrangelBackground f={f} />
      <g transform="translate(1300 960) scale(1.1)"><Mammoth id="yrM" f={f} sp={0} trunkK={cl(f, 0, 14, 0, 1)} grass={false} /></g>
      <g transform="translate(560 300)">
        <path d="M -330 -110 L 330 -120 L 340 110 L -320 120 Z" fill="#f3e2bf" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <Counter f={f} a={ev.centuries} b={ev.still} from={2560} to={2000} x={0} y={50} size={150} fmt={(v) => `${Math.round(v / 10) * 10} BC`} />
      </g>
      <IconPop f={f} at={ev.finished} x={260} y={620} name="pyramid" s={0.9} label="FINISHED" until={ev.centuries} />
      <IconPop f={f} at={ev.buried} x={560} y={620} name="sarcophagus" s={0.8} label="BURIED" until={ev.centuries} />
      <IconPop f={f} at={ev.centuries} x={860} y={620} name="hourglass" s={0.9} label="CENTURIES" />
      <HandText f={f} at={ev.still} x={1250} y={240} text="...STILL HERE!" size={100} color="#ffe36b" rot={-4} />
    </ToonFrame>
  );
};

/* ---------- ДНК: близкородственность, мутации, «генетический коллапс» ---------- */

export const DnaShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const melt = ease01(f, ev.meltdown, ev.meltdown + 40);
  const node = (x: number, y: number, at: number, c: string) => {
    const p = pop(f, at);
    return p > 0 ? <circle cx={x} cy={y} r={30 * p} fill={c} stroke={INK} strokeWidth={6} /> : null;
  };
  const rows = [[960], [760, 1160], [660, 860, 1060, 1260], [700, 900, 1020, 1220]];
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg tint="#e3ecd6" />
      <HandText f={f} at={2} x={500} y={120} text="SMALL HERD = INBREEDING" size={62} until={ev.pile + 60} />
      {rows.map((r, ri) => r.map((x, i) => (
        <g key={`${ri}-${i}`}>
          {ri > 0 && <Draw f={f} at={ev.inbreed + ri * 8} dur={10} d={`M ${x} ${260 + ri * 150 - 30} L ${rows[ri - 1][Math.min(i >> 1, rows[ri - 1].length - 1)]} ${260 + (ri - 1) * 150 + 30}`} width={6} />}
          {ri > 0 && ri < 3 && <Draw f={f} at={ev.inbreed + ri * 8 + 4} dur={10} d={`M ${x} ${260 + ri * 150 - 30} L ${rows[ri - 1][(i + 1) % rows[ri - 1].length]} ${260 + (ri - 1) * 150 + 30}`} width={4} color="#b8452f" />}
          {node(x, 260 + ri * 150, ev.inbreed + ri * 8, ri % 2 ? '#c7743f' : '#9b4b25')}
          {i === 0 && <Cue f={f} at={ev.inbreed + ri * 8} name="pop_b" vol={0.2} />}
        </g>
      )))}
      {Array.from({length: 8}, (_, i) => (
        <g key={i} transform={`translate(${1500 + (i % 3) * 90} ${860 - Math.floor(i / 3) * 90}) scale(${0.7 * pop(f, ev.pile + i * 5)})`}><Cue f={f} at={ev.pile + i * 5} name="pop_c" vol={0.14} /><Icon name="mutation" /></g>
      ))}
      <Label f={f} at={ev.pile} x={1590} y={960} text="HARMFUL MUTATIONS" size={38} rot={2} />
      {f > ev.meltdown - 10 && (
        <g transform={`translate(1500 450) scale(${0.32 * pop(f, ev.meltdown - 10)}) scale(${1 + melt * 0.3} ${1 - melt * 0.55})`} >
          <Mammoth id="melt" f={f} sp={0} trunkK={0} grass={false} sad={1} />
          {melt > 0.2 && <ellipse cx={0} cy={0} rx={380 * melt} ry={40} fill="#9b4b25" stroke={INK} strokeWidth={10} />}
        </g>
      )}
      <HandText f={f} at={ev.meltdown} x={1500} y={150} text={'"GENETIC MELTDOWN"'} size={72} color="#ffb46b" rot={-3} />
    </ToonFrame>
  );
};

// исследование 2024: опасные мутации выброшены
export const StudyShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg tint="#f2ecd0" />
      <Cue f={f} at={1} name="card" vol={0.3} />
      <g transform={`translate(560 520) rotate(-4) scale(${pop(f, 0)})`}>
        <path d="M -260 -330 L 240 -340 L 260 330 L -250 340 Z" fill="#fffaf0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <text x={0} y={-250} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#2a1408">DNA STUDY</text>
        <text x={0} y={-180} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#b8452f">2024</text>
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M -180 ${-100 + i * 50} L ${120 + (i % 3) * 30} ${-104 + i * 50}`} stroke="#9a8a6a" strokeWidth={8} strokeLinecap="round" />)}
      </g>
      <IconPop f={f} at={ev.inbred} x={1150} y={330} name="mutation" s={1.1} label="INBRED: YES" labelSize={44} until={ev.rid} />
      <g transform="translate(1500 640) scale(1.4)"><IconPop f={f} at={ev.rid - 10} x={0} y={0} name="trash" /></g>
      {[0, 1, 2].map((i) => {
        const t = f - ev.rid - i * 8;
        if (t < 0 || t > 30) return null;
        const k = t / 30;
        return <g key={i} transform={`translate(${1100 + 400 * k} ${420 - 260 * Math.sin(k * Math.PI) + 200 * k}) rotate(${k * 360}) scale(${0.7 * (1 - k * 0.5)})`}><Icon name="mutation" /></g>;
      })}
      <HandText f={f} at={ev.rid + 10} x={1350} y={200} text="WORST MUTATIONS: GONE" size={70} color="#c8f08a" rot={-3} />
    </ToonFrame>
  );
};

// возможные причины
export const CausesShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const cards: [string, string, number][] = [['germ', 'DISEASE?', ev.disease], ['storm', 'BRUTAL WINTER?', ev.winter], ['iceGrass', 'GRASS UNDER ICE?', ev.ice], ['fire', 'WILDFIRE?', ev.fire]];
  const one = f >= ev.island;
  return (
    <ToonFrame f={f} bg="#3a2a5c" vig="#1a0d24">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#3d2d5e" />
      {Array.from({length: 30}, (_, i) => <circle key={i} cx={random(`cq${i}`) * 1920} cy={random(`cqy${i}`) * 1080} r={3} fill="#8a7ab0" />)}
      <HandText f={f} at={2} x={960} y={120} text="NOBODY KNOWS FOR SURE" size={72} color="#ffd9a0" until={one ? ev.island : undefined} />
      {cards.map(([ic, lb, at], i) => {
        const p = pop(f, at);
        const cue = <Cue key={`c${ic}`} f={f} at={at} name="card" vol={0.3} />;
        if (p <= 0) return cue;
        const x = 300 + i * 440, o = one ? cl(f, ev.island, ev.island + 10, 1, 0.15) : 1;
        return (
          <g key={ic} transform={`translate(${x} 540) rotate(${(i % 2 ? 3 : -3)}) scale(${p})`} opacity={o}>
            {cue}
            <path d="M -180 -230 L 176 -236 L 186 236 L -172 230 Z" fill="#f3e2bf" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <g transform="translate(0 -40) scale(1.6)"><Icon name={ic} f={f} /></g>
            <text x={0} y={170} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={i === 2 ? 40 : 46} fill="#2a1408">{lb}</text>
          </g>
        );
      })}
      {one && (
        <g>
          <IconPop f={f} at={ev.island} x={760} y={900} name="island" s={1.5} />
          <IconPop f={f} at={ev.year} x={1160} y={890} name="calendar" s={1.2} label="ONE BAD YEAR" />
        </g>
      )}
    </ToonFrame>
  );
};

// разрыв во времени: последний мамонт vs первые люди
export const GapShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const X = (ya: number) => 260 + ((4400 - ya) / 1000) * 1400;
  return (
    <ToonFrame f={f} bg="#f3e2bf" vig="#5a3a1a">
      <PaperBg tint="#f1ddd2" />
      <HandText f={f} at={2} x={960} y={130} text="WRANGEL ISLAND" size={70} />
      <Draw f={f} at={4} dur={24} d="M 200 560 C 700 548 1300 572 1760 556" width={14} color="#8a5a2c" outline />
      {[4400, 4000, 3600].map((y, i) => (
        <g key={y} opacity={cl(f, 8 + i * 4, 16 + i * 4, 0, 1)}>
          <path d={`M ${X(y)} 540 l 0 40`} stroke={INK} strokeWidth={6} />
          <text x={X(y)} y={630} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={38} fill="#2a1408">{`${y.toLocaleString('en-US')} yrs ago`}</text>
        </g>
      ))}
      <Cue f={f} at={6} name="pop_a" vol={0.22} /><Cue f={f} at={ev.people} name="pop_c" vol={0.22} />
      <g transform={`translate(${X(4000)} 440) scale(${0.2 * pop(f, 6)})`}><Mammoth id="gapM" f={f} sp={0} trunkK={0} grass={false} sad={1} /></g>
      <Label f={f} at={10} x={X(4000)} y={250} text="LAST MAMMOTH" size={40} rot={-2} />
      <g transform={`translate(${X(3600)} 500) scale(${0.3 * pop(f, ev.people)})`}><Caveman id="gapH" f={f} look={{...LOOKS[2], fur: '#e8e0d0', furSh: '#b9ae98'}} point={0} mouth={0.1} /></g>
      <Label f={f} at={ev.people + 6} x={X(3600)} y={250} text="FIRST PEOPLE" size={40} rot={2} />
      <Draw f={f} at={ev.centuries} dur={16} d={`M ${X(4000)} 720 C ${X(4000)} 780 ${X(3600)} 780 ${X(3600)} 720`} width={8} color="#b8452f" />
      <HandText f={f} at={ev.centuries + 8} x={(X(4000) + X(3600)) / 2} y={850} text="A FEW CENTURIES" size={66} color="#ffe36b" />
      <HandText f={f} at={ev.didnt} x={960} y={980} text="NOT GUILTY (THIS TIME)" size={60} color="#c8f08a" rot={-2} />
    </ToonFrame>
  );
};

/* ---------- часть 7 ---------- */

export const PermafrostShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const thaw = ease01(f, 10, 140);
  return (
    <ToonFrame f={f} bg="#8fb8cc" vig="#1b3550" cam={{z: 1 + 0.06 * (f / len), cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={500} fill="#9cc6da" />
      <path d="M -200 300 L 2200 300 L 2200 1300 L -200 1300 Z" fill="#6b5236" stroke={INK} strokeWidth={SW} />
      <path d="M -200 300 C 400 290 1200 310 2200 296 L 2200 380 C 1200 392 400 372 -200 384 Z" fill="#7d9a52" stroke={INK} strokeWidth={5} />
      <path d={`M -200 ${520 + thaw * 80} C 400 ${510 + thaw * 80} 1200 ${540 + thaw * 80} 2200 ${515 + thaw * 80} L 2200 1300 L -200 1300 Z`} fill="#8fb4c4" stroke={INK} strokeWidth={6} />
      {Array.from({length: 24}, (_, i) => <path key={i} d={`M ${random(`pfx${i}`) * 2000} ${560 + thaw * 80 + random(`pfy${i}`) * 500} l 30 6`} stroke="#d8eef5" strokeWidth={6} strokeLinecap="round" />)}
      {Array.from({length: 8}, (_, i) => { const y = 400 + ((f * 2 + i * 50) % 200); return <ellipse key={`d${i}`} cx={300 + i * 200} cy={y} rx={6} ry={10} fill="#bfe6ff" stroke={INK} strokeWidth={2} opacity={thaw} />; })}
      <g transform={`translate(1000 ${700 - thaw * 120}) rotate(-20)`}>
        <path d="M -300 60 C -100 120 200 80 320 -120" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
        <path d="M -300 60 C -100 120 200 80 320 -120" fill="none" stroke="#f4e6c4" strokeWidth={54} strokeLinecap="round" />
        {f > ev.hair && Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-280 + i * 14} ${50 + i * 3} q -20 30 -6 60`} stroke="#9b4b25" strokeWidth={8} fill="none" strokeLinecap="round" opacity={pop(f, ev.hair + i * 2)} />)}
      </g>
      <Label f={f} at={8} x={420} y={180} text="SIBERIAN PERMAFROST" size={46} />
      <Label f={f} at={ev.hair} x={1400} y={250} text="...WITH HAIR!" size={46} rot={3} fill="#ffe36b" />
    </ToonFrame>
  );
};

export const LabShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  const goal = f >= ev.goal;
  return (
    <ToonFrame f={f} bg="#dfe9ec" vig="#2a3a40" cam={{z: 1 + 0.04 * (f / len), cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#d7e6ea" />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M ${-100 + i * 420} -100 L ${-100 + i * 420} 760`} stroke="#bcd0d6" strokeWidth={10} />)}
      <path d="M -200 760 L 2200 760 L 2200 1300 L -200 1300 Z" fill="#9aa9ae" stroke={INK} strokeWidth={SW} />
      {[[300, 640, '#8fc45a'], [420, 660, '#f08a3a'], [1700, 640, '#7fbfc2']].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}><path d="M -26 -90 L 26 -90 L 26 -40 L 70 110 L -70 110 L -26 -40 Z" fill="#fffaf0" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M -50 60 L 50 60 L 70 110 L -70 110 Z" fill={c as string} /></g>
      ))}
      <Cue f={f} at={ev.mice} name="pop_a" vol={0.24} /><Cue f={f} at={ev.goal} name="pop_b" vol={0.24} />
      {!goal && <g transform={`translate(900 900) scale(${1.1 * pop(f, ev.mice)})`}><WoollyMouse f={f} /></g>}
      <Label f={f} at={ev.mice + 4} x={900} y={380} text="WOOLLY MICE (2025)" size={48} rot={-2} until={ev.goal - 4} />
      <IconPop f={f} at={ev.genes} x={1350} y={420} name="dna" s={0.9} label="GENES EDITED" until={ev.goal - 4} />
      {goal && (
        <g transform={`translate(900 1000) scale(${0.75 * pop(f, ev.goal)})`}>
          <Mammoth id="calfE" f={f} sp={0} trunkK={0.3} grass={false} calf />
        </g>
      )}
      {goal && <Label f={f} at={ev.goal + 6} x={960} y={300} text="THE GOAL: A MAMMOTH-LIKE CALF" size={50} rot={2} fill="#ffe36b" />}
      <HandText f={f} at={ev.company} x={1500} y={170} text="COLOSSAL" size={64} color="#fff4dc" until={ev.goal - 4} />
    </ToonFrame>
  );
};

export const OutliveShot: React.FC<{ev: Ev}> = ({ev}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#1d100b" vig="#0d0806">
      <defs><clipPath id="olL"><path d="M -100 -100 L 1000 -100 L 920 1200 L -100 1200 Z" /></clipPath><clipPath id="olR"><path d="M 1000 -100 L 2100 -100 L 2100 1200 L 920 1200 Z" /></clipPath></defs>
      <g clipPath="url(#olL)"><g transform="translate(-480 0)"><EgyptBackground f={f} /><g transform="translate(1330 1110) scale(0.95)"><Hepu f={f} fps={fps} shockAt={ev.outlive ?? 99999} /></g></g></g>
      <g clipPath="url(#olR)"><g transform="translate(480 0)"><WrangelBackground f={f} /><g transform="translate(1080 960) scale(1.05)"><Mammoth id="olM" f={f} sp={0} trunkK={1} grass={false} /></g></g></g>
      <path d="M 1000 -100 L 920 1200" stroke={INK} strokeWidth={14} />
      <HandText f={f} at={ev.outlive} x={960} y={160} text="OUTLIVED THE PYRAMID BUILDERS" size={76} color="#ffe36b" until={ev.us - 4} />
      <HandText f={f} at={ev.us} x={960} y={160} text="...AND MAYBE US?" size={100} color="#ffb46b" />
    </ToonFrame>
  );
};

export const NextShot: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#1b2a3a" vig="#0a1018" cam={{z: 1 + 0.05 * (f / len), cx: 960, cy: 600}}>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#22324a" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={random(`nx${i}`) * 1920} cy={random(`ny${i}`) * 560} r={2 + random(`nr${i}`) * 2} fill="#fff4dc" />)}
      <path d="M -200 1300 L -200 760 C 500 730 1300 780 2200 750 L 2200 1300 Z" fill="#dfe8ef" stroke={INK} strokeWidth={SW} />
      <ellipse cx={960} cy={920} rx={420} ry={80} fill="#ffb46b" opacity={0.25} />
      <g transform="translate(960 900) scale(1.4)"><Icon name="fire" f={f} /></g>
      <g transform="translate(620 990) scale(0.6)"><Caveman id="nx1" f={f} look={LOOKS[0]} point={0} mouth={0.05} /></g>
      <g transform="translate(1300 1000) scale(0.56)"><Caveman id="nx2" f={f + 9} look={LOOKS[1]} point={0} mouth={0.05} /></g>
      <IconPop f={f} at={ev.houses} x={420} y={330} name="house" s={1} /><IconPop f={f} at={ev.houses + 4} x={420} y={330} name="cross" s={0.9} />
      <IconPop f={f} at={ev.shops} x={760} y={330} name="shop" s={1} /><IconPop f={f} at={ev.shops + 4} x={760} y={330} name="cross" s={0.9} />
      <IconPop f={f} at={ev.heating} x={1100} y={330} name="thermo" s={1} /><IconPop f={f} at={ev.heating + 4} x={1100} y={330} name="cross" s={0.9} />
      <HandText f={f} at={ev.next} x={960} y={140} text="NEXT: SURVIVING THE ICE AGE" size={80} color="#ffe36b" rot={-2} />
    </ToonFrame>
  );
};

export const EndCard: React.FC<{ev: Ev; len: number}> = ({ev, len}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  useLocalFonts();
  return (
    <ToonFrame f={f} bg="#c9502c" vig="#1a0606">
      <rect x={-200} y={-200} width={2400} height={1500} fill="#c9502c" />
      {Array.from({length: 18}, (_, i) => {
        const a = (i / 18) * Math.PI * 2 + f / 120;
        return <path key={i} d={`M 1480 640 L ${1480 + Math.cos(a) * 1700} ${640 + Math.sin(a) * 1700} L ${1480 + Math.cos(a + 0.12) * 1700} ${640 + Math.sin(a + 0.12) * 1700} Z`} fill="#e0683a" />;
      })}
      <g transform="translate(1500 1180) scale(0.9)"><Hepu f={f + 50} fps={fps} shockAt={52} closeAt={ev.closed + 50} /></g>
      <g transform="translate(560 300) rotate(-5)">
        <text x={0} y={0} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={150} fill="#ffe36b" stroke={INK} strokeWidth={18} paintOrder="stroke">JAWDROP</text>
        <text x={20} y={140} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={130} fill="#fff4dc" stroke={INK} strokeWidth={16} paintOrder="stroke">HISTORY</text>
      </g>
      {/* места под конечную заставку YouTube: следующий ролик и подписка */}
      <g opacity={cl(f, ev.closed + 20, ev.closed + 35, 0, 1)}>
        <path d="M 120 560 L 900 552 L 906 990 L 126 996 Z" fill="#000" opacity={0.18} />
        <path d="M 120 560 L 900 552 L 906 990 L 126 996 Z" fill="none" stroke="#fff4dc" strokeWidth={8} strokeDasharray="30 20" />
        <text x={512} y={1050} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={48} fill="#fff4dc" stroke={INK} strokeWidth={6} paintOrder="stroke">WATCH NEXT</text>
      </g>
    </ToonFrame>
  );
};
