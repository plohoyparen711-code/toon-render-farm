// 27.11 — ролик 4 целиком в новом стиле (люди «Пеп», фоны и монтаж уровня эталона).
// Тайминг как в En04: LEAD, заставка после части 1, паузы между частями, карточки глав, музыка по главам.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile} from 'remotion';
import {Mood, track} from '../music';
import {QAProbe} from '../QAProbe';
import {wordsAt} from '../words';
import {PageWipe, Sting4} from './ui4';
import {FPS, PShot, PartSeqs} from './pbkit';
import {SHOTS as P1PB} from './En04PB1';
import {P2PB} from './p2pb';
import {P3PB, P4PB, P5PB} from './p345pb';
import {P6PB, P7PB, P8PB} from './p678pb';
import {P9PB, P10PB, P11PB} from './p911pb';
import {CHAPTERS4} from './En04';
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

const WJ = [w1, w2, w3, w4, w5, w6, w7, w8, w9, w10, w11];
const SH: PShot[][] = [P1PB as PShot[], P2PB, P3PB, P4PB, P5PB, P6PB, P7PB, P8PB, P9PB, P10PB, P11PB];
const VOICE = WJ.map((w) => Math.round(w.duration * 100) / 100);
const AT = WJ.map((w, i) => wordsAt(w, `p${i + 1}`));
const LEAD = 0.4, GAP = 1.2, LOGO = 6.5, TAIL = 4;
const starts: number[] = [];
{ let t = LEAD; VOICE.forEach((d, i) => { starts.push(t); t += d + (i === 0 ? LEAD + LOGO : GAP); }); }
const LAST = VOICE.length - 1;
const LOGO_AT = starts[0] + VOICE[0] + 0.2;
export const EN04N_SEC = starts[LAST] + VOICE[LAST] + TAIL;

const MOODS: [number, Mood][] = [
  [0, 'theme2'], [starts[1] - 0.6, 'medieval'], [starts[2] - 0.6, 'aztec'], [starts[4] - 0.6, 'explorers'], [starts[5] - 0.6, 'archives'],
  [starts[6] - 0.6, 'inventor'], [starts[7] - 0.6, 'twist'], [starts[8] - 0.6, 'snowy'], [starts[9] - 0.6, 'japan'],
  [starts[9] + AT[9]('four years later') - 0.3, 'frontier'], [starts[9] + AT[9]('and in 1889') - 0.3, 'japan'],
  [starts[10] - 0.6, 'retro70s'], [starts[10] + AT[10]('and sometimes') - 0.3, 'explorers'], [starts[10] + AT[10]('this is jawdrop') - 0.2, 'theme2'],
];
const XF = 45;
const MusicBed: React.FC = () => {
  const total = Math.round(EN04N_SEC * FPS);
  const logoA = Math.round(LOGO_AT * FPS), logoB = Math.round((starts[1] - 0.6) * FPS), endA = Math.round((starts[LAST] + VOICE[LAST]) * FPS);
  const level = (f: number) => ((f >= logoA && f < logoB) || f >= endA ? 0.15 : 0.06) * interpolate(f, [total - 60, total], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const out: React.ReactNode[] = [];
  MOODS.forEach(([sec, mood], i) => {
    const a = Math.round(sec * FPS), b = i + 1 < MOODS.length ? Math.round(MOODS[i + 1][0] * FPS) : total;
    const tr = track(mood), loop = Math.round((tr.dur - 1.5) * FPS);
    for (let s = a, k = 0; s < b; s += loop, k++) {
      const segEnd = Math.min(b + XF, s + loop + XF), from = Math.max(0, s - (k === 0 && i > 0 ? XF : 0));
      out.push(<Sequence key={`${i}-${k}`} from={from} durationInFrames={segEnd - from} layout="none"><Audio src={staticFile(tr.file)} volume={(lf) => { const abs = from + lf; return level(abs) * interpolate(lf, [0, XF], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * interpolate(abs, [segEnd - XF, segEnd], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); }} /></Sequence>);
    }
  });
  return <>{out}</>;
};

export const En04New: React.FC = () => {
  const logoFrom = Math.round(LOGO_AT * FPS), logoLen = Math.round((starts[1] - 0.6) * FPS) - logoFrom;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {SH.map((shots, i) => {
        const from = Math.round(starts[i] * FPS);
        const end = i === 0 ? logoFrom : i + 1 < SH.length ? Math.round((starts[i + 1] - 0.6) * FPS) : Math.round(EN04N_SEC * FPS);
        const pre = i === 0 ? 0 : Math.round(0.6 * FPS);
        return <Sequence key={i} name={`часть ${i + 1}`} from={from - pre} durationInFrames={end - from + pre}>
          <Sequence from={pre} layout="none"><PartSeqs words={WJ[i]} shots={shots} label={`p${i + 1}`} total={end - from} /></Sequence>
          {pre > 0 && <Sequence durationInFrames={pre}><PartSeqs words={WJ[i]} shots={shots.slice(0, 1)} label={`p${i + 1}`} total={pre} /></Sequence>}
        </Sequence>;
      })}
      <Sequence name="заставка" from={logoFrom} durationInFrames={logoLen}><Sting4 len={logoLen} /></Sequence>
      <Sequence name="переход" from={logoFrom - 10} durationInFrames={22}><PageWipe dur={10} out={10} /></Sequence>
      {CHAPTERS4.slice(1).map(([pi, num, title]) => <Sequence key={title} name={`глава ${num}`} from={Math.round((starts[pi] - 1.1) * FPS)} durationInFrames={34}><PageWipe dur={9} hold={14} out={10} chapter={[num, title]} /></Sequence>)}
      <Sequence name="глава 1" from={Math.round((starts[1] - 0.6) * FPS) - 34} durationInFrames={36}><PageWipe dur={8} hold={18} out={9} chapter={[CHAPTERS4[0][1], CHAPTERS4[0][2]]} /></Sequence>
      {VOICE.map((_, i) => <Sequence key={`v${i}`} from={Math.round(starts[i] * FPS)} layout="none"><Audio src={staticFile(`voice/en04/p${i + 1}.mp3`)} /></Sequence>)}
      <MusicBed />
      <QAProbe />
    </AbsoluteFill>
  );
};
