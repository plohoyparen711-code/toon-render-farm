// Jawdrop History — ролик 4 «Oxford Is Older Than the Aztecs?!» (сборка 26.11.2026, голос Marcus, мягкий стиль + атмосфера).
// Голос: public/voice/en04/p1..p11.mp3 (+ .words.json). Каждый кадр стоит на слове озвучки.
// Черновик: powershell -File tools/toon_render.ps1 -Comp En04 -Name en04; финал 2160p после одобрения.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BoilCtx} from '../boil';
import {FaceCtx} from '../en03/round';
import {CamCtx, CamMove} from '../camMove';
import {HoleCtx} from '../kit';
import {Mood, track} from '../music';
import {QAProbe} from '../QAProbe';
import {wordsAt} from '../words';
import {PageWipe, Sting4} from './ui4';
import {Shot4, P1, P2, P3, P4, P5} from './s4a';
import {P6, P7, P8, P9, P10, P11} from './s4b';
import w1 from '../../../public/voice/en04/p1.words.json';
import w2 from '../../../public/voice/en04/p2.words.json';
import w3 from '../../../public/voice/en04/p3.words.json';
import w4 from '../../../public/voice/en04/p4.words.json';
import w5 from '../../../public/voice/en04/p5.words.json';
import w6 from '../../../public/voice/en04/p6.words.json';
import w7 from '../../../public/voice/en04/p7.words.json';
import w8 from '../../../public/voice/en04/p8.words.json';
import w9 from '../../../public/voice/en04/p9.words.json';
import w10 from '../../../public/voice/en04/p10.words.json';
import w11 from '../../../public/voice/en04/p11.words.json';

const FPS = 30;
const WJ = [w1, w2, w3, w4, w5, w6, w7, w8, w9, w10, w11];
const VOICE = WJ.map((w) => Math.round(w.duration * 100) / 100);
const AT = WJ.map((w, i) => wordsAt(w, `p${i + 1}`));
const LEAD = 0.4, GAP = 1.2, LOGO = 6.5, TAIL = 6;

const starts: number[] = [];
{
  let t = LEAD;
  VOICE.forEach((d, i) => {
    starts.push(t);
    t += d + (i === 0 ? LEAD + LOGO : GAP);
  });
}
const LAST = VOICE.length - 1;
export const LOGO_AT4 = starts[0] + VOICE[0] + 0.2;
export const EN04_SEC = starts[LAST] + VOICE[LAST] + TAIL;

type R = (sec: number) => number;
type At = (p: string, n?: number) => number;
let evSink: number[] | null = null;
const E = (at: At, r: R) => (p: string, n = 1, off = -0.15) => { const v = r(at(p, n) + off); if (evSink) evSink.push(v); return v; };
const ShotTag: React.FC<{name: string; len: number; evs: number[]; children: React.ReactNode}> = ({name, len, evs, children}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill data-qa-shot={name} data-qa-len={len} data-qa-ev={evs.join(',')} data-qa-first={f === 0 ? '1' : '0'}>
      <HoleCtx.Provider value={{from: 0, holes: []}}>{children}</HoleCtx.Provider>
    </AbsoluteFill>
  );
};

const PARTS: Shot4[][] = [P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11].map((P) => P.map((sh, i) => (i === 0 && sh.at !== 0 ? {...sh, at: 0 as const} : sh)));
export const CHAPTERS4: [number, string, string][] = [[1, '1', 'The oldest classroom'], [2, '2', 'A city on a lake'], [3, '3', 'The city on the water'], [4, '4', 'A very short empire'], [5, '5', 'Older than calculus'], [6, '6', 'Lighter before match'], [7, '7', 'Fax before phone'], [8, '8', 'Same birthday'], [9, '9', 'Samurai and cowboys'], [10, '10', 'The year of lightsabers']];

// музыка по смыслу (26.11: новые треки пользователя — своя мелодия у каждой эпохи)
const MOODS: [number, Mood][] = [
  [0, 'theme2'],                                              // хук, заставка
  [starts[1] - 0.6, 'medieval'],                              // Оксфорд
  [starts[2] - 0.6, 'aztec'],                                 // озеро Тескоко, Теночтитлан
  [starts[4] - 0.6, 'explorers'],                             // короткая империя, Мачу-Пикчу, Теотиуакан
  [starts[5] - 0.6, 'archives'],                              // Гарвард и анализ
  [starts[6] - 0.6, 'inventor'],                              // зажигалка
  [starts[7] - 0.6, 'twist'],                                 // факс раньше телефона
  [starts[8] - 0.6, 'snowy'],                                 // Дарвин и Линкольн (зима 1809)
  [starts[9] - 0.6, 'japan'],                                 // Япония
  [starts[9] + AT[9]('four years later') - 0.3, 'frontier'], // Дикий Запад
  [starts[9] + AT[9]('and in 1889') - 0.3, 'japan'],         // Киото
  [starts[10] - 0.6, 'retro70s'],                             // 1977
  [starts[10] + AT[10]('and sometimes') - 0.3, 'explorers'],  // анонс: Гёбекли-Тепе
  [starts[10] + AT[10]('this is jawdrop') - 0.2, 'theme2'],  // финальная карточка
];
const XF = 45;
const MusicBed: React.FC = () => {
  const total = Math.round(EN04_SEC * FPS);
  const logoA = Math.round(LOGO_AT4 * FPS), logoB = Math.round((starts[1] - 0.6) * FPS);
  const endA = Math.round((starts[LAST] + VOICE[LAST]) * FPS);
  const level = (absF: number) => {
    const loud = (absF >= logoA && absF < logoB) || absF >= endA;
    return (loud ? 0.15 : 0.065) * interpolate(absF, [total - 60, total], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  };
  const moods = MOODS.filter((m, i) => i === 0 || m[1] !== MOODS[i - 1][1]);
  const out: React.ReactNode[] = [];
  moods.forEach(([sec, mood], i) => {
    const a = Math.round(sec * FPS), b = i + 1 < moods.length ? Math.round(moods[i + 1][0] * FPS) : total;
    const tr = track(mood);
    const loop = Math.round((tr.dur - 1.5) * FPS);
    for (let s = a, k = 0; s < b; s += loop, k++) {
      const segEnd = Math.min(b + XF, s + loop + XF);
      const from = Math.max(0, s - (k === 0 && i > 0 ? XF : 0));
      out.push(
        <Sequence key={`${i}-${k}`} from={from} durationInFrames={segEnd - from} layout="none">
          <Audio src={staticFile(tr.file)} volume={(lf) => {
            const absF = from + lf;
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

const STILL: CamMove = {kind: 'still', len: 1, evs: [], punch: false, angles: []};

const buildShots = () => {
  const all: {abs: number; shot: Shot4; part: number; from: number; len: number}[] = [];
  PARTS.forEach((P, pi) => P.forEach((sh) => all.push({abs: sh.at === 0 ? starts[pi] - (pi === 0 ? LEAD : 0.6) : starts[pi] + AT[pi](sh.at, sh.n ?? 1) - 0.2, shot: sh, part: pi, from: 0, len: 0})));
  for (let i = all.length - 2; i >= 0; i--) {
    const nextAbs = all[i + 1].abs;
    const end = all[i].part === 0 && all[i + 1].part === 1 ? Math.min(nextAbs, LOGO_AT4) : nextAbs;
    if (end - all[i].abs < 0.5) all.splice(i, 1);
  }
  all.forEach((a, i) => {
    let end = i + 1 < all.length ? all[i + 1].abs : EN04_SEC;
    if (a.part === 0 && (i + 1 >= all.length || all[i + 1].part === 1)) end = LOGO_AT4;
    a.from = Math.max(0, Math.round(a.abs * FPS));
    a.len = Math.round(end * FPS) - a.from;
  });
  return all;
};
export const en04ShotList = () => buildShots().map((a) => ({name: `${a.part + 1}·${a.shot.name}`, from: a.from, len: a.len}));

export const En04: React.FC = () => {
  const seqs: React.ReactNode[] = [];
  const all = buildShots();
  all.forEach((a) => {
    const {from, len} = a;
    if (len <= 0) throw new Error(`En04: кадр «${a.shot.name}» (часть ${a.part + 1}) нулевой длины — фразы идут не по порядку`);
    const r = (sec: number) => Math.round((starts[a.part] + sec) * FPS) - from;
    evSink = [];
    const el = a.shot.el(E(AT[a.part], r), len);
    const evs = evSink; evSink = null;
    const name = `${a.part + 1}·${a.shot.name}`;
    seqs.push(<Sequence key={name} name={name} from={from} durationInFrames={len}><ShotTag name={name} len={len} evs={evs}><CamCtx.Provider value={{...STILL, len, evs}}>{el}</CamCtx.Provider></ShotTag></Sequence>);
  });
  const logoFrom = Math.round(LOGO_AT4 * FPS), logoLen = Math.round((starts[1] - 0.6) * FPS) - logoFrom;
  return (
    <BoilCtx.Provider value={false}><FaceCtx.Provider value="full"><AbsoluteFill style={{background: '#000'}}>
      {seqs}
      <Sequence name="заставка" from={logoFrom} durationInFrames={logoLen}><Sting4 len={logoLen} /></Sequence>
      <Sequence name="переход" from={logoFrom - 10} durationInFrames={22}><PageWipe dur={10} out={10} /></Sequence>
      {CHAPTERS4.slice(1).map(([pi, num, title]) => (
        <Sequence key={title} name={`глава ${num}`} from={Math.round((starts[pi] - 1.1) * FPS)} durationInFrames={34}><PageWipe dur={9} hold={14} out={10} chapter={[num, title]} /></Sequence>
      ))}
      <Sequence name="глава 1" from={Math.round((starts[1] - 0.6) * FPS) - 34} durationInFrames={36}><PageWipe dur={8} hold={18} out={9} chapter={[CHAPTERS4[0][1], CHAPTERS4[0][2]]} /></Sequence>
      {VOICE.map((_, i) => (
        <Sequence key={`v${i}`} from={Math.round(starts[i] * FPS)} layout="none"><Audio src={staticFile(`voice/en04/p${i + 1}.mp3`)} /></Sequence>
      ))}
      <MusicBed />
      <QAProbe />
    </AbsoluteFill></FaceCtx.Provider></BoilCtx.Provider>
  );
};
