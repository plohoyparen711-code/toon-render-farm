// Ice Age Encounters — пилот «Smilodon», черновая сборка глав 1–5 (12-04).
// Таймкоды предложений: ice_age/voice/out/timings.json (скопирован в src/iceage/timings.json).
// Склейка за 0.1 с до начала фразы; длинные фразы делятся на ракурсы (shots.tsx).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import timings from './timings.json';
import timingsIt from './timings_it.json';
import {SHOTS} from './shots';
import {Fonts, Tag, k01} from './scenes';
import {IceAudio} from './audio';
import {Lang, LangContext} from './i18n';

type T = {chapter: number; n: number; text: string; start: number; end: number; pause_after: number};
const TT = timings as T[];
const TT_IT = timingsIt as T[];
export const ICE_FPS = 30;
export const ICE_SEC = TT[TT.length - 1].end + 2.0;
export const ICE_SEC_IT = TT_IT[TT_IT.length - 1].end + 2.0;
const LEAD = 0.1;

type Cut = {from: number; to: number; key: string; sub: number; sentStart: number};
const buildCuts = (tt: T[], sec: number): Cut[] => {
  const out: Cut[] = [];
  tt.forEach((e, i) => {
    const key = `${e.chapter}.${e.n}`;
    const from = i === 0 ? 0 : e.start - LEAD;
    const to = i + 1 < tt.length ? tt[i + 1].start - LEAD : sec;
    const entry = SHOTS[key];
    if (Array.isArray(entry)) {
      entry.forEach(([frac], j) => {
        const a = j === 0 ? from : e.start + frac * (e.end - e.start);
        const b = j + 1 < entry.length ? e.start + entry[j + 1][0] * (e.end - e.start) : to;
        out.push({from: a, to: b, key, sub: j, sentStart: e.start});
      });
    } else out.push({from, to, key, sub: -1, sentStart: e.start});
  });
  return out;
};
const cuts = buildCuts(TT, ICE_SEC);
const cutsIt = buildCuts(TT_IT, ICE_SEC_IT);

const CHAPTERS: Record<number, string> = {
  2: 'WHERE YOU COULD MEET ONE',
  3: 'THE TRAP',
  4: 'HOW BIG?',
  5: 'THE SABERS',
  6: 'LONE HUNTER OR PACK?',
  7: 'FACE TO FACE',
  8: 'WHY DID IT VANISH?',
  9: 'THE LAST ECHOES',
};

const ShotView: React.FC<{c: Cut}> = ({c}) => {
  const fr = useCurrentFrame();
  return <ShotAt c={c} fr={fr} />;
};
const ShotAt: React.FC<{c: Cut; fr: number}> = ({c, fr}) => {
  const {fps} = useVideoConfig();
  const t = fr / fps, d = c.to - c.from;
  const f30 = Math.floor((fr * 30) / fps);
  const entry = SHOTS[c.key];
  const shot = !entry ? null : Array.isArray(entry) ? entry[c.sub][1] : entry;
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}>{shot ? shot({t, f: f30, d}) : <rect width={1920} height={1080} fill="#400" />}</svg>;
};

const ChapterTitle: React.FC<{text: string}> = ({text}) => {
  const fr = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = fr / fps;
  const o = k01(t, 0, 0.4) * (1 - k01(t, 2.6, 3.0));
  return <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position: 'absolute'}}><g opacity={o}><rect x={0} y={60} width={text.length * 30 + 140} height={80} fill="#120c0a" opacity={0.8} /><rect x={0} y={60} width={14} height={80} fill="#e8742a" /><Tag x={60} y={118} text={text} t={9} at={0} size={44} anchor="start" c="#ffe27a" /></g></svg>;
};

export const IceAge: React.FC<{lang?: Lang}> = ({lang = 'en'}) => {
  const {fps} = useVideoConfig();
  const activeCuts = lang === 'it' ? cutsIt : cuts;
  const activeTT = lang === 'it' ? TT_IT : TT;
  return (
    <LangContext.Provider value={lang}>
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts />
        {activeCuts.map((c, i) => (
          <Sequence key={i} from={Math.round(c.from * fps)} durationInFrames={Math.max(1, Math.round(c.to * fps) - Math.round(c.from * fps))}>
            <ShotView c={c} />
          </Sequence>
        ))}
        {activeTT.filter((e) => e.n === 1 && CHAPTERS[e.chapter]).map((e) => (
          <Sequence key={`ch${e.chapter}`} from={Math.round((e.start - LEAD) * fps)} durationInFrames={Math.round(3 * fps)}><ChapterTitle text={CHAPTERS[e.chapter]} /></Sequence>
        ))}
        <Audio src={staticFile(lang === 'de' ? 'iceage/narration_de.wav' : lang === 'it' ? 'iceage/narration_it.wav' : 'iceage/narration.wav')} />
        <IceAudio lang={lang} />
      </AbsoluteFill>
    </LangContext.Provider>
  );
};

/* проверка: кадр i = план i в его середине (для контактных листов) */
export const ICE_CUTS = cuts.length;
export const IceCheck: React.FC<{lang?: Lang}> = ({lang = 'en'}) => {
  const i = useCurrentFrame();
  const c = cuts[Math.min(i, cuts.length - 1)];
  const mid = Math.round(((c.to - c.from) * 0.6) * ICE_FPS);
  return (
    <LangContext.Provider value={lang}>
      <AbsoluteFill style={{background: '#000'}}>
        <Fonts />
        <ShotAt c={c} fr={mid} />
        <div style={{position: 'absolute', left: 20, top: 20, color: '#fff', font: '900 48px sans-serif', background: '#000a', padding: '4px 14px'}}>{c.key}{c.sub >= 0 ? `/${c.sub}` : ''}</div>
      </AbsoluteFill>
    </LangContext.Provider>
  );
};
