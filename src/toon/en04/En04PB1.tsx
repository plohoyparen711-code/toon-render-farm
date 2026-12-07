// 27.11 — вступление ролика 4 (часть 1, 34 с) в новом стиле: люди «Пеп», фоны и монтаж в манере эталона.
// Кадр меняется каждые 2–4 с по словам озвучки; сплиты, чёрные карточки, бирки, наезды, звук на действие.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {wordsAt} from '../words';
import {Frame, Split, BlackCard, Tag, Pop, Corner} from '../pbedit';
import {SilDefs, Vignette, Room} from '../pb';
import {Lecture, Street, Pharmacy} from './PBTest';
import {Market} from './market4';
import {InsertQuill, InsertTextbook, InsertMap, InsertLineup} from './pbinserts';
import {LakeDawn, EraBox, Castle, Pyramid, BoxRoom, WallCalendar} from './pbscenes';
import {ease01} from '../kit';
import w1 from '../../../public/voice/en04/p1.words.json';

const FPS = 30;
const at = wordsAt(w1, 'p1');
const V = Math.round(w1.duration * FPS);
export const PB1_LEN = V + 40;

type Shot = {t: number; el: (len: number, e: (p: string, n?: number) => number) => React.ReactNode};
const Scene: React.FC<{len: number; push?: number; cx?: number; cy?: number; draw: (f: number) => React.ReactNode; over?: (f: number) => React.ReactNode}> = ({len, push = 0.06, cx, cy, draw, over}) => {
  const f = useCurrentFrame();
  useLocalFonts();
  return <Frame len={len} push={push} cx={cx} cy={cy} over={<>{over?.(f)}<Vignette k={0.38} /></>}><SilDefs />{draw(f)}</Frame>;
};
const Card: React.FC<{len: number; children: React.ReactNode}> = ({children}) => <Frame len={1} push={0}>{children}</Frame>;

export const SHOTS: Shot[] = [
  {t: 0, el: (len) => <Scene len={len} draw={(f) => <Street f={f} />} over={() => <Tag x={960} y={120} text="OXFORD UNIVERSITY" at={8} size={60} />} />},
  {t: at('older than the aztec'), el: (len, e) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <Street f={f} />, cx: 900}, {node: <Market f={f} />, cx: 960}]} appear={[0, 6]} />} over={() => <Pop x={960} y={540} text="OLDER?!" at={e('empire') + 2} size={110} rot={-4} sfx="boing" />} />},
  {t: at('not older than'), el: (len, e) => <Scene len={len} push={0.07} cx={960} cy={420} draw={(f) => <Market f={f} />} over={() => <Pop x={960} y={160} text="not the END..." at={6} size={80} c="#f4ecd8" rot={3} />} />},
  {t: at('older than their beginning'), el: (len) => <Scene len={len} cx={960} cy={700} draw={(f) => <LakeDawn f={f} k={0.25 + ease01(f, 0, len) * 0.2} eagle={false} boat={0} />} over={() => <Tag x={1500} y={110} text="their BEGINNING" at={6} size={56} />} />},
  {t: at('when the aztecs founded'), el: (len, e) => <Scene len={len} push={0.08} cx={960} cy={520} draw={(f) => <LakeDawn f={f} k={0.7} eagle boat={interpolate(f, [0, len], [0, 1], {extrapolateRight: 'clamp'})} close />} over={() => <Corner text="Tenochtitlan, 1325" at={e('capital') + 2} />} />},
  {t: at('capital city'), el: (len) => <Scene len={len} push={0.08} cy={520} draw={(f) => <InsertMap f={f} len={len} />} />},
  {t: at('students in oxford'), el: (len) => <Scene len={len} push={0.07} cx={1100} cy={520} draw={(f) => <Lecture f={f} />} over={() => <Corner text="Oxford, already teaching" at={6} />} />},
  {t: at('already been studying'), el: (len) => <Scene len={len} push={0.06} cx={900} cy={420} draw={(f) => <InsertQuill f={f} len={len} />} />},
  {t: at('more than 200'), el: (len) => <Scene len={len} push={0.02} draw={(f) => <Split panels={[{node: <Lecture f={f} />, cx: 1050}, {node: <Street f={f} />, cx: 400}, {node: <Pharmacy f={f} />, cx: 300}]} appear={[0, 5, 10]} />} over={() => <Pop x={960} y={880} text="200+ YEARS" at={16} size={100} c="#f4ecd8" />} />},
  {t: at('it sounds wrong'), el: (len, e) => <Scene len={len} push={0.05} cx={1300} draw={(f) => <BoxRoom f={f} acts={[[0, 'think'], [Math.round(e('separate boxes')), 'shrug']]} />} over={() => <Pop x={700} y={140} text="separate boxes" at={e('separate boxes')} size={70} c="#f4ecd8" rot={2} />} />},
  {t: at('we learn history'), el: (len) => <Scene len={len} push={0.05} draw={(f) => <InsertTextbook f={f} len={len} />} over={() => <Pop x={960} y={990} text="different chapters" at={8} size={60} c="#f4ecd8" rot={-2} />} />},
  {t: at('europe in one'), el: (len, e) => <Scene len={len} push={0.04} draw={(f) => <Split panels={[{node: <g><Room wall="#7a8a84" floor="#6a5040" y={860} /><EraBox x={960} y={1000} s={1.5} label="EUROPE" open={ease01(f, 2, 14)} peek={<Castle />} /></g>}, {node: <g><Room wall="#8a7a84" floor="#6a5040" y={860} /><EraBox x={960} y={1000} s={1.5} label="AMERICAS" open={ease01(f, e('americas') + 2, e('americas') + 14)} peek={<Pyramid />} /></g>}]} appear={[0, Math.round(e('americas'))]} />} />},
  {t: at('but all of it'), el: (len) => <Scene len={len} push={0.05} cy={500} draw={(f) => <WallCalendar f={f} k={ease01(f, 4, len - 6)} />} />},
  {t: at("so today let's"), el: (len, e) => <Scene len={len} push={0.06} cx={960} cy={640} draw={(f) => <BoxRoom f={f} open={ease01(f, e('open') + 2, e('open') + 16)} acts={[[0, 'talk'], [Math.round(e('line them up')), 'point']]} />} />},
  {t: at('line them up'), el: (len) => <Scene len={len} push={0.04} draw={(f) => <InsertLineup f={f} len={len} />} />},
  {t: at('that sound'), el: (len, e) => <Scene len={len} push={0.05} cx={1350} cy={600} draw={(f) => <BoxRoom f={f} open={1} acts={[[0, 'think'], [Math.round(e('but are true')), 'happy']]} />} over={() => <><Pop x={1060} y={430} text="FAKE?" at={6} size={100} c="#f4ecd8" rot={-4} until={Math.round(e('but are true')) - 2} /><Pop x={1060} y={430} text="TRUE!" at={Math.round(e('but are true'))} size={110} rot={3} sfx="tada" /></>} />},
];

export const En04PB1: React.FC = () => {
  useLocalFonts();
  const starts = SHOTS.map((s) => Math.round(s.t * FPS));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {SHOTS.map((s, i) => {
        const from = starts[i], len = (i + 1 < SHOTS.length ? starts[i + 1] : PB1_LEN) - from;
        const e = (p: string, n = 1) => Math.round(at(p, n) * FPS) - from;
        return <Sequence key={i} from={from} durationInFrames={len}>{s.el(len, e)}</Sequence>;
      })}
      <Audio src={staticFile('voice/en04/p1.mp3')} />
      <Audio src={staticFile('music/toon/theme2.mp3')} volume={(f) => 0.07 * interpolate(f, [PB1_LEN - 30, PB1_LEN], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
