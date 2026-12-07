// 27.11 — части 9–11 (Дарвин/Линкольн, самураи/ковбои/Nintendo, 1977, анонс, финал) в новом стиле.
import React from 'react';
import {Scene, PShot} from './pbkit';
import {Tag, Pop, Corner, Split} from '../pbedit';
import {Who} from '../pb';
import {PL} from '../pep';
import {ease01} from '../kit';
import {Street} from './PBTest';
import {BoxRoom} from './pbscenes';
import {TimeBars} from './pbsets3';
import {InsertLineup} from './pbinserts';
import {BirthCal, EnglandHouse, LogCabin, Galapagos, DarwinStudy, Election, Globe, JapanStreet, LastBattle, WildWest, KyotoShop, CardsInsert, GamepadInsert, Cinema, Guillotine, Gobekli, LK5} from './pbsets5';

export const P9PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} push={0.04} draw={(f) => <BirthCal f={f} k={0} />} />},
  {t: 'charles darwin', el: (len, e) => <Scene len={len} push={0.04} draw={(f) => <BirthCal f={f} k={ease01(f, 2, e('lincoln') + 6) } />} />},
  {t: 'the 12th', el: (len) => <Scene len={len} zoom={1.4} cy={480} push={0.03} draw={(f) => <BirthCal f={f} k={1} />} over={() => <Pop x={960} y={940} text="SAME DAY?!" at={30} size={90} sfx="boing" />} />},
  {t: 'one was born', el: (len) => <Scene len={len} push={0.05} draw={(f) => <EnglandHouse f={f} />} over={() => <Tag x={760} y={120} text="England" at={30} size={64} />} />},
  {t: 'the other in a log', el: (len) => <Scene len={len} push={0.05} draw={(f) => <LogCabin f={f} />} over={() => <Tag x={760} y={120} text="Kentucky" at={20} size={64} />} />},
  {t: 'one changed', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Galapagos f={f} />} over={() => <Tag x={1450} y={120} text="life on Earth" at={14} size={60} />} />},
  {t: 'the other led', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Election f={f} />} />},
  {t: 'and their big moments', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <DarwinStudy f={f} />, cx: 900}, {node: <Election f={f} />, cx: 960}]} appear={[0, 10]} />} />},
  {t: 'darwin published', el: (len) => <Scene len={len} push={0.06} cx={900} cy={700} draw={(f) => <DarwinStudy f={f} />} over={() => <Corner text="1859" at={30} />} />},
  {t: 'lincoln was elected', el: (len) => <Scene len={len} zoom={1.4} cx={960} cy={600} push={0.04} draw={(f) => <Election f={f} />} over={() => <Corner text="1860" at={8} />} />},
  {t: 'we usually put', el: (len) => <Scene len={len} zoom={1.2} cx={1300} cy={600} draw={(f) => <BoxRoom f={f} open={1} act="shrug" />} over={() => <Pop x={700} y={200} text="different chapters" at={20} size={70} c="#f4ecd8" />} />},
  {t: 'but they were born', el: (len) => <Scene len={len} push={0.04} draw={(f) => <BirthCal f={f} k={1} />} />},
];

const samurais = (f: number) => <>{[0, 1].map((i) => <Who key={i} f={f + i * 7} id={`js${i}`} x={700 + i * 180} y={960} s={0.7} look={i ? LK5.samurai2 : LK5.samurai} act={i ? 'look' : 'talk'} facing={i ? -1 : 1} />)}<Who f={f} id="jw" x={1100} y={970} s={0.66} look={LK5.jpwoman} act="idle" facing={-1} /></>;
export const P10PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} push={0.04} draw={(f) => <Globe f={f} />} />},
  {t: 'samurai and cowboys', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <JapanStreet f={f} people={samurais} />, cx: 900}, {node: <WildWest f={f} />, cx: 960}]} appear={[0, 8]} />} over={() => <Pop x={960} y={540} text="SAME TIME?!" at={30} size={100} rot={-4} sfx="boing" />} />},
  {t: 'by then japan', el: (len) => <Scene len={len} push={0.05} draw={(f) => <JapanStreet f={f} people={samurais} />} over={() => <Tag x={760} y={120} text="Japan, 1870s" at={8} size={60} />} />},
  {t: 'trains were arriving', el: (len) => <Scene len={len} push={0.04} draw={(f) => <JapanStreet f={f} train />} />},
  {t: 'the government banned', el: (len) => <Scene len={len} push={0.05} draw={(f) => <JapanStreet f={f} notice people={(f) => <Who f={f} id="jsb" x={760} y={960} s={0.7} look={LK5.samurai} act="sad" />} />} over={() => <Corner text="1876" at={4} />} />},
  {t: 'some of them refused', el: (len) => <Scene len={len} zoom={1.5} cx={760} cy={720} push={0.04} draw={(f) => <JapanStreet f={f} people={(f) => <><Who f={f} id="jr1" x={700} y={960} s={0.72} look={LK5.samurai2} act="shrug" /><Who f={f + 7} id="jr2" x={880} y={960} s={0.72} look={LK5.samurai} act="point" facing={-1} /></>} />} />},
  {t: 'their last big battle', el: (len) => <Scene len={len} push={0.05} draw={(f) => <LastBattle f={f} />} over={() => <Corner text="1877" at={30} />} />},
  {t: 'four years later', el: (len) => <Scene len={len} push={0.05} draw={(f) => <WildWest f={f} />} over={() => <Corner text="1881" at={30} />} />},
  {t: 'the most famous gunfight', el: (len) => <Scene len={len} push={0.06} draw={(f) => <WildWest f={f} duel sunset />} over={() => <Tag x={960} y={110} text="O.K. Corral, Arizona" at={40} size={56} />} />},
  {t: 'so while cowboys', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <WildWest f={f} />, cx: 900}, {node: <LastBattle f={f} />, cx: 900}]} appear={[0, 20]} />} />},
  {t: 'and in 1889', el: (len) => <Scene len={len} push={0.05} draw={(f) => <KyotoShop f={f} />} over={() => <Corner text="Kyoto, 1889" at={6} />} />},
  {t: 'making hand', el: (len) => <Scene len={len} push={0.05} draw={(f) => <CardsInsert f={f} />} />},
  {t: 'its name was', el: (len) => <Scene len={len} zoom={1.3} cx={960} cy={500} push={0.04} draw={(f) => <KyotoShop f={f} />} over={() => <Tag x={960} y={110} text="NINTENDO" at={24} size={80} />} />},
  {t: 'the same nintendo', el: (len) => <Scene len={len} push={0.05} draw={(f) => <GamepadInsert f={f} />} over={() => <Pop x={960} y={180} text="still making games" at={10} size={70} c="#f4ecd8" />} />},
];

export const P11PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} zoom={1.2} cx={1300} cy={600} draw={(f) => <BoxRoom f={f} open={1} act="think" />} over={() => <Pop x={700} y={200} text="the strangest one" at={30} size={70} c="#f4ecd8" />} />},
  {t: 'in 1977', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Cinema f={f} />} over={() => <Corner text="1977" at={4} />} />},
  {t: 'star wars', el: (len) => <Scene len={len} zoom={1.6} cx={600} cy={640} push={0.04} draw={(f) => <Cinema f={f} />} over={() => <Tag x={1400} y={120} text="Star Wars" at={4} size={64} />} />},
  {t: 'that same year', el: (len) => <Scene len={len} push={0.06} draw={(f) => <Guillotine f={f} />} over={() => <Tag x={960} y={110} text="France, 1977" at={30} size={60} />} />},
  {t: 'a machine from', el: (len) => <Scene len={len} push={0.03} draw={(f) => <TimeBars f={f} len={len} from={1750} to={2000} bars={[['guillotine in use', 1792, 1977, '#5a5a6a']]} />} over={() => <Corner text="1789 → 1977" at={10} />} />},
  {t: 'still in use', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <Cinema f={f} />, cx: 800}, {node: <Guillotine f={f} />, cx: 960}]} appear={[0, 10]} />} over={() => <Pop x={960} y={540} text="SAME YEAR?!" at={30} size={100} rot={-4} sfx="boing" />} />},
  {t: "history doesn't happen", el: (len) => <Scene len={len} zoom={1.2} cx={960} cy={640} draw={(f) => <BoxRoom f={f} open={1} act="shrug" />} over={() => <Pop x={960} y={240} text="not in neat boxes" at={12} size={70} c="#f4ecd8" />} />},
  {t: 'old and new', el: (len) => <Scene len={len} push={0.04} draw={(f) => <InsertLineup f={f} len={len} />} />},
  {t: 'and sometimes', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Gobekli f={f} />} />},
  {t: 'next time', el: (len) => <Scene len={len} zoom={1.4} cx={960} cy={720} push={0.04} draw={(f) => <Gobekli f={f} />} over={() => <Tag x={960} y={110} text="next time: TURKEY" at={6} size={64} />} />},
  {t: 'it was built', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Gobekli f={f} />} over={() => <Pop x={960} y={240} text="7,000 years before the pyramids" at={12} size={60} c="#f4ecd8" />} />},
  {t: 'this is jawdrop', el: (len) => <Scene len={len} push={0.04} draw={(f) => <><Street f={f} /><Who f={f} id="endh" x={1100} y={1000} s={0.75} look={PL.hepu} act="wave" facing={-1} /></>} over={(f) => <><Tag x={720} y={150} text="JAWDROP HISTORY" at={4} size={80} c="#f4d06a" /><Pop x={720} y={560} text="thanks for watching!" at={40} size={66} c="#f4ecd8" /></>} />},
];
