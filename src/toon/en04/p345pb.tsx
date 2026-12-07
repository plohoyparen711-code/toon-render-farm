// 27.11 — части 3–5 (ацтеки) в новом стиле.
import React from 'react';
import {Scene, PShot, walkX} from './pbkit';
import {Tag, Pop, Corner, Split} from '../pbedit';
import {Who, Glow} from '../pb';
import {PL, PK} from '../pep';
import {ease01} from '../kit';
import {Lecture} from './PBTest';
import {Market} from './market4';
import {LakeDawn, BoxRoom} from './pbscenes';
import {OceanMap, TenochCity, Canals, Chinampas, CocoaMoney, Aqueduct, Zoo, Alliance, TimeBars, Machu, Teo, OxfordToday, Giza, LK3} from './pbsets3';

const Mexica: React.FC = () => <>{[0, 1, 2, 3].map((i) => <Who key={i} f={0} id={`mx${i}`} x={300 + i * 130} y={1060} s={0.7} look={[PL.aztec, PL.aztecW, {...PL.aztec, hat: 'none'}, PL.aztecW][i]} act="look" back />)}</>;
const MexWord: React.FC<{f: number; k: number}> = ({f, k}) => (
  <g>
    <rect width={1920} height={1080} fill="#7a5236" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M -20 ${i * 124} H 1940`} stroke={PK} strokeWidth={3} />)}
    <Glow id="mwg" x={960} y={540} r={700} k={0.3} c="#ffe0a0" f={f} />
    <g transform="translate(960 540) rotate(-2)"><rect x={-600} y={-240} width={1200} height={480} fill="#efe2c2" stroke={PK} strokeWidth={6} />
      <text x={0} y={-30} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={190} fill="#2a6a8a">{k < 0.5 ? 'MEXICA' : 'MEXICO'}</text>
      <text x={0} y={140} textAnchor="middle" fontFamily="'Caveat', cursive" fontWeight={700} fontSize={64} fill="#8a2a1a" opacity={k}>the people → the country</text></g>
  </g>
);

export const P3PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} push={0.04} draw={(f) => <OceanMap f={f} len={len} />} />},
  {t: 'in the valley', el: (len) => <Scene len={len} push={0.05} draw={(f) => <LakeDawn f={f} k={0.3} eagle={false} boat={0} />} over={() => <Corner text="Valley of Mexico" at={6} />} />},
  {t: 'and in the middle', el: (len) => <Scene len={len} zoom={1.7} cx={960} cy={720} push={0.05} draw={(f) => <LakeDawn f={f} k={0.4} eagle={false} boat={0} />} over={() => <Tag x={1400} y={130} text="a swampy little island" at={8} size={54} />} />},
  {t: 'in 1325', el: (len) => <Scene len={len} draw={(f) => <LakeDawn f={f} k={0.55} eagle={false} boat={ease01(f, 0, len)} />} over={() => <Corner text="1325" at={6} />} />},
  {t: 'a wandering people', el: (len) => <Scene len={len} push={0.06} draw={(f) => <><LakeDawn f={f} k={0.6} eagle={false} boat={0} />{[0, 1, 2, 3].map((i) => <Who key={i} f={f + i * 6} id={`wp${i}`} x={walkX(-100 + i * 140, f, 0.62)} y={1040 - (i % 2) * 14} s={0.62} look={[PL.aztec, PL.aztecW, {...PL.aztec, hat: 'none'}, PL.aztecW][i]} act="walk" />)}</>} over={() => <Tag x={1450} y={130} text="the MEXICA" at={8} size={64} />} />},
  {t: 'according to their legend', el: (len) => <Scene len={len} push={0.05} draw={(f) => <><LakeDawn f={f} k={0.7} eagle={false} boat={0} /><Mexica /></>} over={() => <Pop x={1300} y={300} text="a sign?" at={30} size={72} c="#f4ecd8" />} />},
  {t: 'an eagle sitting', el: (len) => <Scene len={len} zoom={2.2} cx={960} cy={470} push={0.04} draw={(f) => <LakeDawn f={f} k={0.9} eagle boat={0} />} />},
  {t: 'they found it', el: (len) => <Scene len={len} push={0.05} draw={(f) => <LakeDawn f={f} k={1} eagle boat={0.9 + ease01(f, 0, len) * 0.1} />} />},
  {t: 'and they built', el: (len) => <Scene len={len} push={0.04} draw={(f) => <TenochCity f={f} stage={0.15 + ease01(f, 4, len) * 0.5} />} />},
  {t: 'they called it', el: (len) => <Scene len={len} push={0.05} draw={(f) => <TenochCity f={f} stage={1} />} over={() => <Tag x={960} y={120} text="TENOCHTITLAN" at={8} size={70} />} />},
  {t: 'and the name of those', el: (len, e) => <Scene len={len} push={0.04} draw={(f) => <MexWord f={f} k={ease01(f, e('mexico', 2) - 2, e('mexico', 2) + 6)} />} />},
  {t: 'at that moment', el: (len) => <Scene len={len} push={0.02} draw={(f) => <Split panels={[{node: <Lecture f={f} />, cx: 1050}, {node: <TenochCity f={f} stage={0.3} />, cx: 900}]} appear={[0, 6]} />} over={() => <Pop x={960} y={900} text="Oxford: 200+ years old" at={20} size={70} c="#f4ecd8" />} />},
  {t: 'and it gets stranger', el: (len) => <Scene len={len} zoom={1.3} cx={1500} cy={650} draw={(f) => <BoxRoom f={f} open={1} act="shock" />} />},
  {t: 'the aztec empire itself', el: (len) => <Scene len={len} zoom={2} cx={960} cy={560} push={0.04} draw={(f) => <TenochCity f={f} stage={1} />} />},
  {t: 'when three cities', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Alliance f={f} len={len} />} />},
  {t: 'by then', el: (len) => <Scene len={len} push={0.03} draw={(f) => <TimeBars f={f} len={len} bars={[['Oxford teaching', 1096, 1428, '#8a2a1a'], ['Aztec Empire', 1428, 1440, '#2a8a5a']]} />} over={() => <Pop x={1100} y={190} text="300+ YEARS" at={30} size={90} />} />},
];

export const P4PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} push={0.05} draw={(f) => <TenochCity f={f} stage={0.3 + ease01(f, 0, len) * 0.7} />} />},
  {t: 'tenochtitlan grew', el: (len) => <Scene len={len} push={0.06} draw={(f) => <TenochCity f={f} stage={1} />} over={() => <Pop x={960} y={170} text="one of the biggest cities on Earth" at={14} size={60} c="#f4ecd8" />} />},
  {t: 'it had long', el: (len) => <Scene len={len} zoom={1.9} cx={300} cy={820} push={0.04} draw={(f) => <TenochCity f={f} stage={1} />} over={() => <Tag x={1300} y={130} text="causeways" at={6} size={64} />} />},
  {t: 'canals instead', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Canals f={f} />} />},
  {t: 'and floating gardens', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Chinampas f={f} />} over={() => <Tag x={1400} y={130} text="CHINAMPAS" at={20} size={64} />} />},
  {t: 'where farmers grew', el: (len) => <Scene len={len} zoom={1.7} cx={600} cy={760} push={0.04} draw={(f) => <Chinampas f={f} />} />},
  {t: 'its main market', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Market f={f} />} />},
  {t: 'thousands of people', el: (len) => <Scene len={len} zoom={1.4} cx={700} cy={800} draw={(f) => <Market f={f} />} over={() => <Pop x={1300} y={300} text="thousands every day" at={8} size={64} c="#f4ecd8" />} />},
  {t: 'and cocoa beans', el: (len) => <Scene len={len} push={0.05} draw={(f) => <CocoaMoney f={f} />} />},
  {t: 'in the center stood', el: (len) => <Scene len={len} zoom={2} cx={960} cy={420} push={0.05} draw={(f) => <Market f={f} />} over={() => <Tag x={1500} y={140} text="the Great Temple" at={20} size={56} />} />},
  {t: 'fresh drinking water', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Aqueduct f={f} />} />},
  {t: 'because the lake', el: (len) => <Scene len={len} zoom={1.7} cx={960} cy={760} push={0.04} draw={(f) => <Aqueduct f={f} />} over={() => <Pop x={960} y={300} text="lake = SALTY" at={8} size={80} c="#f4ecd8" />} />},
  {t: 'the emperor even', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Zoo f={f} />} over={() => <Tag x={960} y={120} text="the emperor's zoo" at={10} size={60} />} />},
  {t: 'jaguars', el: (len) => <Scene len={len} zoom={1.8} cx={360} cy={700} push={0.04} draw={(f) => <Zoo f={f} />} />},
  {t: 'and so many birds', el: (len) => <Scene len={len} zoom={1.8} cx={1590} cy={600} push={0.04} draw={(f) => <Zoo f={f} />} />},
  {t: 'hundreds of people', el: (len) => <Scene len={len} zoom={1.4} cx={960} cy={820} draw={(f) => <Zoo f={f} />} over={() => <Pop x={960} y={260} text="hundreds of keepers" at={8} size={64} c="#f4ecd8" />} />},
  {t: 'when the first spanish', el: (len) => <Scene len={len} push={0.05} draw={(f) => <TenochCity f={f} stage={1} spaniards />} />},
  {t: 'some of them said', el: (len) => <Scene len={len} push={0.07} draw={(f) => <TenochCity f={f} stage={1} />} over={(f) => <><rect width={1920} height={1080} fill="#ffe8c0" opacity={0.15} /><Pop x={960} y={200} text="...like a dream" at={12} size={80} c="#f4ecd8" /></>} />},
];

export const P5PB: PShot[] = [
  {t: 0, el: (len) => <Scene len={len} push={0.05} draw={(f) => <TenochCity f={f} stage={1} dusk />} />},
  {t: 'arrived in', el: (len) => <Scene len={len} push={0.05} draw={(f) => <TenochCity f={f} stage={1} spaniards />} over={() => <><Corner text="1519" at={10} /><Tag x={1500} y={130} text="Hernán Cortés" at={2} size={56} /></>} />},
  {t: 'and two years later', el: (len) => <Scene len={len} zoom={1.6} cx={1000} cy={620} push={0.05} draw={(f) => <TenochCity f={f} stage={1} dusk />} over={() => <Corner text="1521" at={8} />} />},
  {t: 'so the aztec empire lasted', el: (len) => <Scene len={len} push={0.03} draw={(f) => <TimeBars f={f} len={len} bars={[['Aztec Empire', 1428, 1521, '#2a8a5a']]} />} over={() => <Pop x={1000} y={200} text="less than 100 years" at={30} size={80} />} />},
  {t: 'oxford was older', el: (len) => <Scene len={len} push={0.03} draw={(f) => <TimeBars f={f} len={len} bars={[['Oxford', 1096, 2026, '#8a2a1a'], ['Aztec Empire', 1428, 1521, '#2a8a5a']]} />} />},
  {t: "and it's still", el: (len) => <Scene len={len} push={0.05} draw={(f) => <OxfordToday f={f} />} over={() => <Tag x={960} y={120} text="STILL OPEN TODAY" at={8} size={64} />} />},
  {t: '500 years after', el: (len) => <Scene len={len} zoom={1.5} cx={960} cy={720} push={0.04} draw={(f) => <OxfordToday f={f} />} over={() => <Pop x={960} y={260} text="500 years later" at={8} size={80} />} />},
  {t: "it's also older", el: (len) => <Scene len={len} push={0.05} draw={(f) => <Machu f={f} />} over={() => <Tag x={760} y={120} text="Machu Picchu" at={14} size={64} />} />},
  {t: 'that was built', el: (len) => <Scene len={len} zoom={1.6} cx={600} cy={640} push={0.04} draw={(f) => <Machu f={f} />} over={() => <Corner text="≈ 1450" at={12} />} />},
  {t: 'when oxford was already', el: (len) => <Scene len={len} push={0.02} draw={(f) => <Split panels={[{node: <Lecture f={f} />, cx: 1050}, {node: <Machu f={f} />, cx: 800}]} appear={[0, 6]} />} over={() => <Pop x={960} y={900} text="350 years old" at={20} size={80} c="#f4ecd8" />} />},
  {t: "and here's something", el: (len) => <Scene len={len} zoom={1.3} cx={1500} cy={650} draw={(f) => <BoxRoom f={f} open={1} act="think" />} />},
  {t: 'the aztecs had their own', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Teo f={f} />} over={() => <Tag x={760} y={120} text="their own ancient ruins" at={20} size={56} />} />},
  {t: 'not far from', el: (len) => <Scene len={len} zoom={1.5} cx={1000} cy={500} push={0.05} draw={(f) => <Teo f={f} />} />},
  {t: 'its builders had', el: (len) => <Scene len={len} zoom={1.3} cx={900} cy={760} push={0.04} draw={(f) => <Teo f={f} />} />},
  {t: 'nobody remembered', el: (len) => <Scene len={len} push={0.03} draw={(f) => <Teo f={f} />} over={() => <Pop x={960} y={240} text="???" at={8} size={110} c="#f4ecd8" />} />},
  {t: 'the aztecs went there', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Teo f={f} pilgrims />} />},
  {t: 'usually translated', el: (len) => <Scene len={len} zoom={1.7} cx={1000} cy={380} push={0.04} draw={(f) => <Teo f={f} />} over={() => <Tag x={960} y={120} text="where the gods were born" at={30} size={56} />} />},
  {t: 'today we call it', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Teo f={f} sunset={false} />} over={() => <Tag x={960} y={120} text="TEOTIHUACAN" at={14} size={70} />} />},
  {t: 'just like cleopatra', el: (len) => <Scene len={len} push={0.05} draw={(f) => <Giza f={f} />} />},
  {t: 'the aztecs were looking', el: (len) => <Scene len={len} zoom={1.2} cy={600} push={0.05} draw={(f) => <Teo f={f} pilgrims />} />},
];
