// 27.11 — каркас частей ролика 4 в новом стиле: кадр с наездом/кадрированием, привязка к словам, сборка части.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {wordsAt} from '../words';
import {Frame} from '../pbedit';
import {SilDefs, Vignette} from '../pb';
import {useLocalFonts} from '../../abg/localfonts';

export const FPS = 30;
export type Ev = (p: string, n?: number) => number;
export type PShot = {t: string | number; n?: number; el: (len: number, e: Ev) => React.ReactNode};

// кадр: zoom — статичное кадрирование (крупнее), cx/cy — куда смотреть, push — медленный наезд
export const Scene: React.FC<{len: number; push?: number; zoom?: number; cx?: number; cy?: number; draw: (f: number) => React.ReactNode; over?: (f: number) => React.ReactNode; vig?: number}> = ({len, push = 0.05, zoom = 1, cx = 960, cy = 540, draw, over, vig = 0.36}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return <Frame len={len} push={push} cx={cx} cy={cy} over={<>{over?.(f)}<Vignette k={vig} /></>}>
    <SilDefs />
    <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>{draw(f)}</g>
  </Frame>;
};

// часть: кадры по словам; tail — запас после голоса
export const partTimes = (words: {duration: number; words: {w: string; s: number; e: number}[]}, shots: PShot[], label: string, tail = 0) => {
  const at = wordsAt(words, label);
  const V = Math.round(words.duration * FPS);
  const total = V + tail;
  const starts = shots.map((s) => (typeof s.t === 'number' ? Math.round(s.t * FPS) : Math.round(at(s.t, s.n ?? 1) * FPS)));
  return {at, total, starts};
};
export const PartSeqs: React.FC<{words: {duration: number; words: {w: string; s: number; e: number}[]}; shots: PShot[]; label: string; total: number}> = ({words, shots, label, total}) => {
  const {at, starts} = partTimes(words, shots, label);
  return <>{shots.map((s, i) => {
    const from = starts[i], len = (i + 1 < shots.length ? starts[i + 1] : total) - from;
    if (len <= 0) throw new Error(`${label}: кадр #${i} нулевой длины`);
    const e: Ev = (p, n = 1) => Math.round(at(p, n) * FPS) - from;
    return <Sequence key={i} from={from} durationInFrames={len}><AbsoluteFill data-qa-shot={`${label}·${i}`} data-qa-len={len}>{s.el(len, e)}</AbsoluteFill></Sequence>;
  })}</>;
};
// отдельная часть для проверки: голос + кадры
export const PartPreview: React.FC<{words: {duration: number; words: {w: string; s: number; e: number}[]}; shots: PShot[]; label: string; voice: string}> = ({words, shots, label, voice}) => {
  const total = Math.round(words.duration * FPS) + 30;
  return <AbsoluteFill style={{background: '#000'}}><PartSeqs words={words} shots={shots} label={label} total={total} /><Audio src={staticFile(voice)} /></AbsoluteFill>;
};
export const walkX = (x0: number, f: number, s: number, dir = 1) => x0 + dir * f * 6.67 * s;
