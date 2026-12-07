// 27.11 — часть 2 (Оксфорд, 67 с) в новом стиле: кадр каждые ~3 с, вставки, бирки, плашки.
import React from 'react';
import {Scene, PShot, walkX} from './pbkit';
import {Tag, Pop, Corner} from '../pbedit';
import {Room, Table, Candle, Book, Who, Glow} from '../pb';
import {PL} from '../pep';
import {ease01} from '../kit';
import {Town1096, Throne, ParisGate, Scriptorium, Cambridge, ArtsWall, Lectio, LOOKS2} from './pbsets2';
import {Lecture, Street} from './PBTest';
import {InsertQuill} from './pbinserts';

const {st, st2, st3} = LOOKS2;
const Argue: React.FC<{f: number}> = ({f}) => (
  <g>
    <Room wall="#5a4a5a" floor="#4a3a30" y={820} wainscot="#3e3036" />
    <Glow id="arg" x={960} y={640} r={700} k={0.45} c="#ffc070" f={f} />
    <Table x={640} y={830} w={640} c="#6a4630" />
    <Book x={960} y={808} s={1.3} /><Candle x={800} y={808} s={1} f={f} id="arc" /><Candle x={1120} y={808} s={0.8} f={f} id="arc2" />
    <Who f={f} id="ar1" x={560} y={900} s={0.85} look={st} acts={[[0, 'point'], [40, 'talk']]} />
    <Who f={f + 9} id="ar2" x={1360} y={900} s={0.85} look={st2} acts={[[0, 'shrug'], [36, 'point']]} facing={-1} />
  </g>
);
const Pricey: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect width={1920} height={1080} fill="#5a3e2c" />
    <Glow id="prg" x={960} y={420} r={700} k={0.5} c="#ffe0a0" f={f} />
    <path d="M 760 1080 L 800 700 L 1120 700 L 1160 1080 Z" fill="#6a4630" stroke="#1e1a1e" strokeWidth={6} />
    <rect x={740} y={670} width={440} height={40} fill="#7a5236" stroke="#1e1a1e" strokeWidth={6} />
    <Book x={960} y={672} s={2.6} c="#8a2a2a" />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${780 + i * 180} ${560 - Math.abs(Math.sin(f / 8 + i)) * 20})`}><circle r={30} fill="#e8b830" stroke="#1e1a1e" strokeWidth={5} /><text y={12} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={36} fill="#8a5a10">£</text></g>)}
  </g>
);

export const P2PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} push={0.06} draw={(f) => <Town1096 f={f} />} over={() => <Pop x={960} y={160} text="founded: ???" at={10} size={70} c="#f4ecd8" rot={-3} />} />},
  {t: 'teaching was already', el: (len, e) => <Scene len={len} zoom={1.6} cx={760} cy={780} push={0.05} draw={(f) => <Town1096 f={f} people={(f) => <>
    <Who f={f} id="tm" x={640} y={940} s={0.5} look={PL.monk} act="talk" />
    {[0, 1, 2].map((i) => <Who key={i} f={f + i * 7} id={`ts${i}`} x={780 + i * 80} y={950 + (i % 2) * 8} s={0.46} look={[st, st2, st3][i]} act={i === 1 ? 'nod' : 'look'} facing={-1} />)}</>} />} over={() => <Corner text="Oxford, 1096" at={e('1096')} />} />},
  {t: "that's 30 years", el: (len) => <Scene len={len} zoom={1.9} cx={1480} cy={470} push={0.04} draw={(f) => <Town1096 f={f} />} over={() => <Pop x={700} y={240} text="30 years after 1066" at={10} size={64} c="#f4ecd8" />} />},
  {t: 'at first it was', el: (len) => <Scene len={len} zoom={1.45} cx={620} cy={820} draw={(f) => <Town1096 f={f} people={(f) => <>
    <Who f={f} id="mt" x={420} y={960} s={0.55} look={PL.monk} act="talk" facing={1} />
    {[0, 1].map((i) => <Who key={i} f={f + i * 9} id={`ms${i}`} x={600 + i * 100} y={970} s={0.5} look={[st, st3][i]} act="look" facing={-1} />)}
    <Who f={f} id="mv" x={walkX(900, f, 0.5)} y={980} s={0.5} look={PL.townswoman} act="walk" /></>} />} over={() => <Tag x={1300} y={140} text="a few teachers, a few students" size={48} at={6} />} />},
  {t: 'then in 1167', el: (len) => <Scene len={len} draw={(f) => <Throne f={f} act="talk" />} over={() => <Corner text="1167" at={4} />} />},
  {t: 'king henry', el: (len) => <Scene len={len} zoom={1.7} cx={960} cy={560} push={0.04} draw={(f) => <Throne f={f} act="point" />} over={() => <Tag x={1450} y={140} text="King Henry II" at={4} size={60} />} />},
  {t: 'banned english students', el: (len) => <Scene len={len} push={0.05} draw={(f) => <ParisGate f={f} people={(f) => <>{[0, 1, 2].map((i) => <Who key={i} f={f + i * 6} id={`pgs${i}`} x={980 + i * 150} y={990 + (i % 2) * 14} s={0.66} look={[st, st2, st3][i]} act={i === 1 ? 'shock' : 'sad'} back />)}</>} />} over={() => <Pop x={1500} y={240} text="BANNED" at={14} size={90} c="#e86a5a" rot={6} sfx="thud" />} />},
  {t: 'so they came home', el: (len) => <Scene len={len} push={0.04} draw={(f) => <Town1096 f={f} people={(f) => <>{[0, 1, 2, 3].map((i) => <Who key={i} f={f + i * 5} id={`hw${i}`} x={walkX(-200 + i * 120, f, 0.5)} y={1010 - i * 10} s={0.5} look={[st, st2, st3, PL.student][i]} act="walk" />)}</>} />} over={() => <Tag x={1450} y={140} text="back to Oxford" at={8} size={56} />} />},
  {t: 'the town filled up', el: (len) => <Scene len={len} zoom={1.15} cy={600} draw={(f) => <Street f={f} />} />},
  {t: 'arguing about books', el: (len) => <Scene len={len} zoom={1.1} cy={620} push={0.07} draw={(f) => <Argue f={f} />} />},
  {t: 'everything was taught', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Lecture f={f} />} over={() => <Pop x={960} y={170} text="LATIN" at={8} size={110} />} />},
  {t: 'students learned grammar', el: (len, e) => <Scene len={len} push={0.03} draw={(f) => <ArtsWall f={f} at={[e('grammar'), e('logic'), e('speaking'), e('arithmetic'), e('geometry'), e('music'), e('astronomy')]} />} />},
  {t: 'books were copied', el: (len) => <Scene len={len} push={0.06} cx={900} cy={600} draw={(f) => <Scriptorium f={f} />} />},
  {t: 'so expensive', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Pricey f={f} />} over={() => <Tag x={1450} y={130} text="EXPENSIVE" at={4} size={64} c="#f4d06a" />} />},
  {t: 'a teacher often', el: (len) => <Scene len={len} zoom={1.6} cx={1100} cy={460} push={0.05} draw={(f) => <Lecture f={f} />} />},
  {t: 'the students wrote', el: (len) => <Scene len={len} push={0.05} cx={900} cy={420} draw={(f) => <InsertQuill f={f} len={len} />} />},
  {t: "that's where the word", el: (len, e) => <Scene len={len} push={0.04} draw={(f) => <Lectio f={f} k2={ease01(f, e('it means'), e('it means') + 8)} />} />},
  {t: 'some of them argued', el: (len) => <Scene len={len} zoom={1.4} cx={700} cy={800} draw={(f) => <Town1096 f={f} people={(f) => <>
    {[0, 1].map((i) => <Who key={i} f={f + i * 7} id={`gw${i}`} x={420 + i * 110} y={970} s={0.55} look={[st, st2][i]} acts={[[0, 'point'], [30, 'talk']]} />)}
    {[0, 1].map((i) => <Who key={`t${i}`} f={f + i * 5} id={`tw${i}`} x={820 + i * 110} y={975} s={0.55} look={[PL.townsman, PL.townswoman][i]} acts={[[0, 'shock'], [24, 'point']]} facing={-1} />)}</>} />} over={() => <Pop x={680} y={420} text="!!" at={10} size={90} c="#e86a5a" sfx="boing" />} />},
  {t: 'in 1209', el: (len) => <Scene len={len} push={0.04} draw={(f) => <Town1096 f={f} people={(f) => <>{[0, 1, 2].map((i) => <Who key={i} f={f + i * 6} id={`lv${i}`} x={walkX(900 + i * 140, f, 0.5)} y={1015 - i * 12} s={0.5} look={[PL.master, st, st2][i]} act="walk" />)}</>} />} over={() => <Corner text="1209" at={4} />} />},
  {t: 'started another', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Cambridge f={f} />} />},
  {t: 'that one is called', el: (len) => <Scene len={len} zoom={1.35} cx={1200} cy={480} push={0.04} draw={(f) => <Cambridge f={f} />} over={() => <Tag x={760} y={130} text="CAMBRIDGE" at={4} size={70} />} />},
];
