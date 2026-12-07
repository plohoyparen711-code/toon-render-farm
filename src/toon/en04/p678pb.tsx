// 27.11 — части 6–8 (Гарвард/анализ, зажигалка/спичка, факс/телефон) в новом стиле.
import React from 'react';
import {Scene, PShot, walkX} from './pbkit';
import {Tag, Pop, Corner, Split} from '../pbedit';
import {Who} from '../pb';
import {PL} from '../pep';
import {ease01} from '../kit';
import {Pharmacy} from './PBTest';
import {BoxRoom} from './pbscenes';
import {TimeBars} from './pbsets3';
import {HarvardYard, Donation, RocketBoard, NewtonGarden, Study, Lab, LighterInsert, MatchInsert, MatchBox, RichMen, BainShop, FaxInsert, BellLab, LK4n} from './pbsets4';

const colonists = (f: number) => <>{[0, 1, 2].map((i) => <Who key={i} f={f + i * 7} id={`co${i}`} x={720 + i * 160} y={940 + (i % 2) * 14} s={0.6} look={[LK4n.colonist, LK4n.colonist2, {...LK4n.colonist, hat: 'none'}][i]} act={['talk', 'look', 'nod'][i] as 'talk'} facing={i === 2 ? -1 : 1} />)}</>;

export const P6PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} zoom={1.2} cx={1300} cy={600} draw={(f) => <BoxRoom f={f} open={1} act="talk" />} over={() => <Tag x={700} y={330} text="strange pairs" at={10} size={64} />} />},
  {t: 'take harvard', el: (len) => <Scene len={len} push={0.06} draw={(f) => <HarvardYard f={f} />} over={() => <Tag x={960} y={110} text="HARVARD" at={4} size={70} />} />},
  {t: 'harvard university is older', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <HarvardYard f={f} />, cx: 960}, {node: <RocketBoard f={f} len={len} />, cx: 700}]} appear={[0, 8]} />} over={() => <Pop x={960} y={540} text="OLDER?!" at={30} size={110} rot={-4} sfx="boing" />} />},
  {t: 'harvard was founded', el: (len) => <Scene len={len} push={0.05} draw={(f) => <HarvardYard f={f} people={colonists} />} over={() => <Corner text="1636" at={36} />} />},
  {t: 'it was the very first', el: (len) => <Scene len={len} zoom={1.5} cx={960} cy={500} push={0.04} draw={(f) => <HarvardYard f={f} />} over={() => <Pop x={960} y={140} text="the 1st college in the colonies" at={8} size={60} c="#f4ecd8" />} />},
  {t: 'john harvard', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Donation f={f} />} over={() => <Tag x={960} y={110} text="John Harvard" at={6} size={60} />} />},
  {t: 'calculus the math', el: (len) => <Scene len={len} push={0.04} draw={(f) => <RocketBoard f={f} len={len} />} />},
  {t: 'isaac newton', el: (len) => <Scene len={len} push={0.05} draw={(f) => <NewtonGarden f={f} />} over={() => <><Tag x={1500} y={110} text="Isaac Newton" at={4} size={60} /><Corner text="1660s" at={30} /></>} />},
  {t: 'gottfried', el: (len) => <Scene len={len} push={0.06} cx={900} cy={650} draw={(f) => <Study f={f} />} over={() => <><Tag x={1500} y={110} text="Leibniz" at={4} size={60} /><Corner text="1684" at={24} /></>} />},
  {t: 'so for its first', el: (len) => <Scene len={len} push={0.05} draw={(f) => <HarvardYard f={f} people={(f) => <>{[0, 1].map((i) => <Who key={i} f={f + i * 7} id={`hs${i}`} x={820 + i * 220} y={960} s={0.66} look={[LK4n.colonist, {...LK4n.colonist, hat: 'none'}][i]} act="shrug" facing={i ? -1 : 1} />)}</>} />} over={() => <Pop x={960} y={240} text="calculus? not yet!" at={40} size={80} c="#f4ecd8" />} />},
];

export const P7PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <LighterInsert f={f + 40} len={60} />, cx: 1000}, {node: <MatchInsert f={0} len={60} />, cx: 900}]} />} over={() => <><Pop x={480} y={160} text="lighter" at={10} size={70} c="#f4ecd8" /><Pop x={1440} y={160} text="match" at={20} size={70} c="#f4ecd8" /></>} />},
  {t: 'in 1823', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Lab f={f} />} over={() => <Corner text="1823" at={4} />} />},
  {t: 'johann', el: (len) => <Scene len={len} zoom={1.5} cx={1200} cy={600} push={0.04} draw={(f) => <Lab f={f} flame={ease01(f, 20, 30)} />} over={() => <Tag x={700} y={120} text="Johann Döbereiner" at={4} size={56} />} />},
  {t: 'it shot a jet', el: (len) => <Scene len={len} push={0.05} draw={(f) => <LighterInsert f={f} len={len} />} />},
  {t: 'three years later', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Pharmacy f={f} />} over={() => <Corner text="1826" at={30} />} />},
  {t: 'john walker', el: (len) => <Scene len={len} zoom={1.6} cx={960} cy={560} push={0.04} draw={(f) => <Pharmacy f={f + 30} />} over={() => <Tag x={1500} y={110} text="John Walker" at={4} size={56} />} />},
  {t: 'he scraped', el: (len) => <Scene len={len} push={0.06} draw={(f) => <MatchInsert f={f} len={len} />} />},
  {t: 'that was the first', el: (len) => <Scene len={len} zoom={1.3} cx={960} cy={540} draw={(f) => <MatchInsert f={f + 30} len={60} />} over={() => <Tag x={960} y={110} text="the first friction match" at={4} size={56} />} />},
  {t: 'so for a few years', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <LighterInsert f={f + 60} len={60} />, cx: 1000}, {node: <MatchInsert f={0} len={60} />, cx: 900}]} />} over={(f) => <><Pop x={480} y={900} text="YES" at={12} size={90} c="#8ad07a" /><Pop x={1440} y={900} text="NO" at={24} size={90} c="#e86a5a" sfx="thud" /></>} />},
  {t: 'walker sold', el: (len) => <Scene len={len} push={0.05} draw={(f) => <MatchBox f={f} />} />},
  {t: 'but he never', el: (len) => <Scene len={len} push={0.05} draw={(f) => <RichMen f={f} />} over={() => <Pop x={1500} y={260} text="no patent" at={8} size={70} c="#e86a5a" />} />},
];

export const P8PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} zoom={1.2} cx={1300} cy={600} draw={(f) => <BoxRoom f={f} open={1} act="shrug" />} over={() => <Pop x={700} y={200} text="backwards?!" at={20} size={80} c="#f4ecd8" />} />},
  {t: 'the fax machine', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <FaxInsert f={f} len={len} />, cx: 1300}, {node: <BellLab f={f} />, cx: 1000}]} appear={[0, 8]} />} over={() => <Pop x={960} y={540} text="OLDER?!" at={24} size={110} rot={-4} sfx="boing" />} />},
  {t: 'in 1843', el: (len) => <Scene len={len} push={0.05} draw={(f) => <BainShop f={f} />} over={() => <Corner text="1843" at={4} />} />},
  {t: 'alexander', el: (len) => <Scene len={len} zoom={1.5} cx={1400} cy={600} push={0.04} draw={(f) => <BainShop f={f} />} over={() => <Tag x={700} y={110} text="Alexander Bain" at={4} size={60} />} />},
  {t: 'using swinging', el: (len) => <Scene len={len} zoom={1.6} cx={960} cy={620} push={0.04} draw={(f) => <BainShop f={f} />} />},
  {t: 'two pendulums', el: (len) => <Scene len={len} push={0.04} draw={(f) => <FaxInsert f={f} len={len} />} />},
  {t: 'the other copied', el: (len) => <Scene len={len} zoom={1.5} cx={1450} cy={540} push={0.03} draw={(f) => <FaxInsert f={f} len={len} />} />},
  {t: 'it was slow', el: (len) => <Scene len={len} zoom={1.3} cx={1300} cy={620} draw={(f) => <BainShop f={f} />} over={() => <Pop x={700} y={240} text="slow... but it worked" at={12} size={70} c="#f4ecd8" />} />},
  {t: 'the telephone came', el: (len) => <Scene len={len} push={0.05} draw={(f) => <BellLab f={f} />} over={() => <Corner text="1876" at={20} />} />},
  {t: "that's 33 years", el: (len) => <Scene len={len} push={0.03} draw={(f) => <TimeBars f={f} len={len} from={1800} to={1900} bars={[['fax', 1843, 1876, '#c8a040'], ['telephone', 1876, 1880, '#8a2a1a']]} />} over={() => <Pop x={1000} y={200} text="33 years" at={20} size={90} />} />},
  {t: 'so people could', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Split panels={[{node: <FaxInsert f={f + 60} len={90} />, cx: 1450}, {node: <BellLab f={f} />, cx: 1000}]} />} over={() => <Pop x={960} y={900} text="picture first, call later" at={20} size={64} c="#f4ecd8" />} />},
];
