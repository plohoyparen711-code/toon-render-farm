// Jawdrop History — ролик 3 «Cleopatra Was Closer to the iPhone» (сборка 26.11.2026, голос Marcus).
// Голос: public/voice/en03/p1..p11.mp3 (+ .words.json). Каждый кадр стоит на слове озвучки: a[i]('фраза').
// Монтаж (референс Paper Billions): новый кадр каждые 2–4 с, разные композиции, камера неподвижна.
// Черновик: powershell -File tools/toon_render.ps1 -Comp En03 -Name en03; финал 2160p — -Scale 2 после одобрения.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BoilCtx} from '../boil';
import {CamCtx, CamMove} from '../camMove';
import {HoleCtx} from '../kit';
import {Mood, track} from '../music';
import {QAProbe} from '../QAProbe';
import {wordsAt} from '../words';
import {EgChapter, SandWipe, EgSting, EgEnd} from './ui3';
import * as S from './s12';
import * as T from './s3';
import * as U from './s45';
import * as V from './s67';
import * as W from './s89';
import * as X from './s1011';
import * as K from './kinds';
import {RL, RLook} from './round';
import w1 from '../../../public/voice/en03/p1.words.json';
import w2 from '../../../public/voice/en03/p2.words.json';
import w3 from '../../../public/voice/en03/p3.words.json';
import w4 from '../../../public/voice/en03/p4.words.json';
import w5 from '../../../public/voice/en03/p5.words.json';
import w6 from '../../../public/voice/en03/p6.words.json';
import w7 from '../../../public/voice/en03/p7.words.json';
import w8 from '../../../public/voice/en03/p8.words.json';
import w9 from '../../../public/voice/en03/p9.words.json';
import w10 from '../../../public/voice/en03/p10.words.json';
import w11 from '../../../public/voice/en03/p11.words.json';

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
export const LOGO_AT3 = starts[0] + VOICE[0] + 0.2;
export const EN03_SEC = starts[LAST] + VOICE[LAST] + TAIL;

type R = (sec: number) => number;
type At = (p: string, n?: number) => number;
// el получает e(фраза, n) — кадр события от начала кадра
type Shot = {at: string | 0; n?: number; name: string; el: (e: (p: string, n?: number, off?: number) => number, len: number) => React.ReactNode};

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

// часть 1 — хук
const P1: Shot[] = [
  {at: 0, name: 'Клеопатра', el: () => <S.P1Cleo ev={{}} len={0} />},
  {at: 'iphone', name: 'айфон', el: () => <S.P1Phone ev={{}} len={0} />},
  {at: 'the building', name: 'стройка', el: () => <S.P1Build ev={{}} len={0} />},
  {at: 'it sounds', name: 'не верит', el: (e) => <S.P1Doubt ev={{isnt: e("it isn't")}} len={0} />},
  {at: 'when cleopatra', name: 'колыбель', el: () => <S.P1Baby ev={{}} len={0} />},
  {at: 'the great pyramid', n: 2, name: 'старая пирамида', el: (e) => <S.P1Old ev={{half: e('two and a half')}} len={0} />},
  {at: 'to her the', name: 'со спины', el: () => <S.P1Behind ev={{}} len={0} />},
  {at: 'older to her', name: 'сплит возрастов', el: (e) => <S.P1Split ev={{than: e('than she')}} len={0} />},
  {at: 'so today', name: 'в путь', el: () => <S.P1Travel ev={{}} len={0} />},
  {at: 'how old', name: 'вопрос', el: () => <S.P1Title ev={{}} len={0} />},
];

// часть 2 — 3000 лет
const P2: Shot[] = [
  {at: 0, name: 'свиток', el: (_, len) => <S.P2Scroll ev={{}} len={len} />},
  {at: "ancient egypt wasn't", name: 'три эпохи', el: () => <S.P2Eras ev={{}} len={0} />},
  {at: 'it was a', name: 'шкала', el: (e) => <S.P2Timeline ev={{civ: e('it was a'), three: e('3 000', 1)}} len={0} />},
  {at: 'first kings', name: 'первые цари', el: () => <S.P2King ev={{}} len={0} />},
  {at: 'roman conquest', name: 'легион', el: () => <S.P2Romans ev={{}} len={0} />},
  {at: "that's longer", name: 'Цезарь', el: () => <S.P2Caesar ev={{}} len={0} />},
  {at: 'and you', name: 'ты', el: () => <S.P2You ev={{}} len={0} />},
  {at: 'in those', name: 'династии', el: (_, len) => <S.P2Dynasties ev={{}} len={len} />},
  {at: 'golden', name: 'золотой век', el: () => <S.P2Golden ev={{}} len={0} />},
  {at: 'collapses', name: 'упадок', el: (e) => <S.P2Collapse ev={{civil: e('civil wars')}} len={0} />},
  {at: 'foreign rulers', name: 'чужие цари', el: (e) => <S.P2Foreign ev={{come: e('comebacks')}} len={0} />},
  {at: 'the pyramids belonged', name: 'Древнее царство', el: () => <S.P2Old ev={{}} len={0} />},
  {at: 'tutankhamun', name: 'маска', el: () => <S.P2Tut ev={{}} len={0} />},
  {at: 'roughly halfway', name: 'середина', el: (e) => <S.P2Half ev={{half: e('halfway'), cleo: e('and cleopatra')}} len={0} />},
  {at: 'came at the', name: 'последний фараон', el: (e) => <S.P2Last ev={{last: e('last pharaoh')}} len={0} />},
  {at: 'and right near', name: 'Имхотеп идёт', el: (e) => <S.P2Begin ev={{nobody: e('nobody had')}} len={0} />},
];

// 27.11 (пункт 5): меньше кадров, но проработаннее — проходные/слабые кадры убраны, их время берёт предыдущий кадр
const DROP = new Set([
  // убираем только те, чей текст озвучки покрывает соседний кадр по смыслу
  // (самопроверка 27.11: вернули кадры, без которых соседние тянулись 6–9 с)
  '2·свиток', '2·ты',
  '3·салазки', '3·кости',
  '4·имена',
  '6·уходят',
  '7·корона',
  '8·обелиск в Риме',
  '9·шлем',
  '10·родословная',
]);
// 28.11: разнообразие точек съёмки — часть кадров заменена на «3D в 2D», от первого лица, из-за плеча, сверху, снизу, с воздуха
const PHARAOH: RLook = {...RL.pharaoh, hairStyle: 'short', crown: 'double', beard: 'full', bored: true};
const PTOL: RLook = {...RL.caesar, hairStyle: 'short', beard: 'full', crown: 'double', bored: false};
const ROMAN: RLook = {...RL.caesar, hairStyle: 'short', beard: 'full', bored: false};
const ROMAN_W: RLook = {...RL.cleo, cloth: '#e0cce8', trim: '#8a5aa8', crown: null, hairStyle: 'bob'};
const REPLACE: Record<string, () => React.ReactNode> = {
  '1·стройка': () => <K.KOverShoulder big="≈ 2560 BC" />,
  '2·первые цари': () => <K.KHall ruler={PHARAOH} left={RL.scribe} right={null} big="THE FIRST KINGS · 3100 BC" />,
  '2·последний фараон': () => <K.KHall ruler={RL.cleo} left={null} right={null} big="THE LAST PHARAOH" />,
  '3·Гиза': () => <K.KTopDown big="GIZA" />,
  '3·толпа': () => <K.KLowAngle title="...and a LOT of people" />,
  '4·Мерер пишет': () => <K.KDesk big="MERER" />,
  '4·журнал': () => <K.KDesk title="a logbook, day by day" skin="#b8784a" />,
  '4·через Нил': () => <K.KAerial title="across the Nile" />,
  '5·камера': () => <K.KChamber big="RED GRANITE" />,
  '6·грабители': () => <K.KTombPOV robbers title="robbed in ancient times" />,
  '6·пусто': () => <K.KChamber open title="by Tutankhamun's time..." big="ALREADY EMPTY" />,
  '6·глаз': () => <K.KThroughHole />,
  '7·египтяне-туристы': () => <K.KOverShoulder done t="noon" viewers={[RL.worker, {...RL.cleo, crown: null}]} title="ancient... even for Egyptians" />,
  '7·фараон': () => <K.KHall ruler={{...RL.worker, crown: 'double', dress: 'kilt'}} crownAt={20} left={RL.scribe} right={null} big="PHARAOH THUTMOSE IV" />,
  '8·в гробнице': () => <K.KTombPOV robbers title="sightseeing in the royal tombs" />,
  '8·Геродот': () => <K.KDesk greek skin="#e0b090" big="≈ 450 BC" title="Herodotus" />,
  '9·библиотека': () => <K.KLibrary title="...and the famous library" />,
  '9·барка': () => <K.KAerial barge title="a Nile cruise with Julius Caesar" />,
  '9·мимо пирамид': () => <K.KOverShoulder done viewers={[RL.cleo, RL.caesar]} title="already thousands of years old" />,
  '9·Птолемей-фараон': () => <K.KHall ruler={PTOL} crownAt={15} left={null} right={null} big="...made himself PHARAOH" />,
  '10·Птолемей V': () => <K.KHall ruler={{...PTOL, beard: 'none'}} left={null} right={RL.scribe} big="PTOLEMY V · 196 BC" />,
  '10·Шампольон': () => <K.KStudy big="1822" title="Champollion" />,
  '10·эврика': () => <K.KStudy shockAt={4} big={'"I\'VE GOT IT!"'} />,
  '11·римские туристы': () => <K.KOverShoulder done t="noon" viewers={[ROMAN, ROMAN_W]} title="Roman tourists" />,
};
const PARTS: Shot[][] = [P1, P2, ...T.PARTS3(), ...U.PARTS45(), ...V.PARTS67(), ...W.PARTS89(), ...X.PARTS1011()].map((P, pi) => {
  const kept = P.filter((sh) => !DROP.has(`${pi + 1}·${sh.name}`)).map((sh) => { const r = REPLACE[`${pi + 1}·${sh.name}`]; return r ? {...sh, el: () => r()} : sh; });
  return kept.map((sh, i) => (i === 0 && sh.at !== 0 ? {...sh, at: 0 as const} : sh));
});
export const CHAPTERS: [number, string, string][] = [[1, '1', '3,000 years of Egypt'], [2, '2', 'The pyramid builders'], [3, '3', "Merer's diary"], [4, '4', 'The shining pyramid'], [5, '5', 'Tomb raiders'], [6, '6', 'Egyptians discover Egypt'], [7, '7', 'Ancient tourists'], [8, '8', 'Cleopatra'], [9, '9', 'The forgotten writing'], [10, '10', 'Time is bigger than it looks']];

// музыка по смыслу глав
const MOODS: [number, Mood][] = [
  [0, 'egypt'],
  [starts[1] - 0.6, 'curious'],
  [starts[2] - 0.6, 'adventure'],
  [starts[5] - 0.6, 'wonder'],
  [starts[7] - 0.6, 'curious'],
  [starts[8] - 0.6, 'egypt'],
  [starts[9] - 0.6, 'tender'],
  [starts[10] + AT[10]('this is jawdrop') - 0.2, 'outro'],
];
const XF = 45;
const MusicBed: React.FC = () => {
  const total = Math.round(EN03_SEC * FPS);
  const logoA = Math.round(LOGO_AT3 * FPS), logoB = Math.round((starts[1] - 0.6) * FPS);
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

// список кадров монтажа (для раскадровки: tools/storyboard.mjs берёт его через props композиции)
const buildShots = () => {
  const all: {abs: number; shot: Shot; part: number; from: number; len: number}[] = [];
  PARTS.forEach((P, pi) => P.forEach((sh) => all.push({abs: sh.at === 0 ? starts[pi] - (pi === 0 ? LEAD : 0.6) : starts[pi] + AT[pi](sh.at, sh.n ?? 1) - 0.2, shot: sh, part: pi, from: 0, len: 0})));
  // без «вспышек» (QA FLASH): кадр короче 0,5 с, а также кусок части перед заставкой/главой, не показываем — его время берёт соседний
  for (let i = all.length - 2; i >= 0; i--) {
    const nextAbs = all[i + 1].abs;
    const end = all[i].part === 0 && all[i + 1].part === 1 ? Math.min(nextAbs, LOGO_AT3) : nextAbs;
    if (end - all[i].abs < 0.5) all.splice(i, 1);
  }
  all.forEach((a, i) => {
    let end = i + 1 < all.length ? all[i + 1].abs : EN03_SEC;
    if (a.part === 0 && (i + 1 >= all.length || all[i + 1].part === 1)) end = LOGO_AT3;
    a.from = Math.max(0, Math.round(a.abs * FPS));
    a.len = Math.round(end * FPS) - a.from;
  });
  return all;
};
export const en03ShotList = () => buildShots().map((a) => ({name: `${a.part + 1}·${a.shot.name}`, from: a.from, len: a.len}));

export const En03: React.FC = () => {
  const seqs: React.ReactNode[] = [];
  const all = buildShots();
  all.forEach((a) => {
    const {from, len} = a;
    if (len <= 0) throw new Error(`En03: кадр «${a.shot.name}» (часть ${a.part + 1}) нулевой длины — фразы идут не по порядку`);
    const r = (sec: number) => Math.round((starts[a.part] + sec) * FPS) - from;
    evSink = [];
    const el = a.shot.el(E(AT[a.part], r), len);
    const evs = evSink; evSink = null;
    const name = `${a.part + 1}·${a.shot.name}`;
    seqs.push(<Sequence key={name} name={name} from={from} durationInFrames={len}><ShotTag name={name} len={len} evs={evs}><CamCtx.Provider value={{...STILL, len, evs}}>{el}</CamCtx.Provider></ShotTag></Sequence>);
  });
  const logoFrom = Math.round(LOGO_AT3 * FPS), logoLen = Math.round((starts[1] - 0.6) * FPS) - logoFrom;
  return (
    <BoilCtx.Provider value={false}><AbsoluteFill style={{background: '#000'}}>
      {seqs}
      <Sequence name="заставка" from={logoFrom} durationInFrames={logoLen}><EgSting len={logoLen} /></Sequence>
      <Sequence name="переход" from={logoFrom - 10} durationInFrames={20}><SandWipe dur={10} /></Sequence>
      {/* титры глав — на песчаной шторке в паузе между частями (голос не перекрывают) */}
      {CHAPTERS.slice(1).map(([pi, num, title]) => (
        <Sequence key={title} name={`глава ${num}`} from={Math.round((starts[pi] - 1.1) * FPS)} durationInFrames={32}><SandWipe dur={9} hold={14} out={9} chapter={[num, title]} /></Sequence>
      ))}
      <Sequence name="мягкий вход" from={logoFrom + logoLen - 24} durationInFrames={60}><SandWipe dur={24} out={36} title={false} /></Sequence>
      <Sequence name="глава 1" from={Math.round((starts[1] - 0.6) * FPS) - 34} durationInFrames={36}><SandWipe dur={8} hold={18} out={9} chapter={[CHAPTERS[0][1], CHAPTERS[0][2]]} /></Sequence>
      {VOICE.map((_, i) => (
        <Sequence key={`v${i}`} from={Math.round(starts[i] * FPS)} layout="none"><Audio src={staticFile(`voice/en03/p${i + 1}.mp3`)} /></Sequence>
      ))}
      <MusicBed />
      <QAProbe />
    </AbsoluteFill></BoilCtx.Provider>
  );
};

export {EgEnd};
