// Тест нового стиля людей (27.11): круглоголовые человечки с тонкими чёрными руками и ногами
// в сценах «3D в 2D» (перспектива, объём по граням). 0–4 с: кабинет Шампольона; 4–8 с: тронный зал Клеопатры;
// 8–11 с: крупный план лиц у пирамид; 11–12 с: все персонажи в ряд.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {HAND_FONT} from '../HepuTest';
import {EgFrame, PapyrusBg, lightOf, Outdoor} from './stage';
import {GreatPyramid} from './egypt';
import {Roundie, RL} from './round';
import {Study, ThroneHall, DeskLamp, place, pr, CAM} from './room';

export const ROUND_LEN = 390;

const At: React.FC<{x: number; y: number; s: number; children: React.ReactNode}> = ({x, y, s, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;

export const RoundTest: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  if (f < 120) {
    const ch = place(-20, 420);
    const [lx, ly] = pr([150, 120, 340]);
    return (
      <EgFrame f={f} light={{dark: 0.55, tint: '#05030a', pools: [{x: lx, y: ly, r: 900, c: '#ffb050', k: 0.7, flick: 0.04}]}} bg="#2a2018">
        <Study f={f}>
          <At x={ch.x} y={ch.y} s={ch.s}><Roundie id="champ" f={f} look={RL.modern} acts={[[0, 'think'], [60, 'shock']]} /></At>
        </Study>
        <DeskLamp f={f} at={[150, 78, 340]} />
        <text x={960} y={90} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#ffd45a" stroke="#2a1408" strokeWidth={10} paintOrder="stroke">1822</text>
      </EgFrame>
    );
  }
  if (f < 240) {
    const g = f - 120;
    const cl = place(0, 1700, CAM, 40), cs = place(-140, 470), hp = place(150, 430);
    return (
      <EgFrame f={g} light={{dark: 0.4, tint: '#05030a', pools: [{x: cl.x, y: cl.y - 150, r: 700, c: '#ffc070', k: 0.6}, {x: 960, y: 900, r: 900, c: '#ffb060', k: 0.4}]}} bg="#2a2018">
        <ThroneHall f={g} childZ={430}>
          <At x={cl.x} y={cl.y} s={cl.s}><Roundie id="cleoT" f={g} look={RL.cleo} acts={[[0, 'idle'], [40, 'point']]} /></At>
          <At x={cs.x} y={cs.y} s={cs.s}><Roundie id="caesT" f={g} look={RL.caesar} acts={[[0, 'look'], [70, 'think']]} /></At>
          <At x={hp.x} y={hp.y} s={hp.s}><Roundie id="hepT" f={g} look={RL.hepu} facing={-1} acts={[[0, 'idle'], [80, 'shock']]} /></At>
        </ThroneHall>
      </EgFrame>
    );
  }
  if (f < 350) {
    const g = f - 240;
    return (
      <EgFrame f={g} light={lightOf('sunset', [{x: 960, y: 500, r: 900, c: '#ffb070', k: 0.4}])} bg="#ffb070">
        <Outdoor f={g} t="sunset" id="rt2" horizon={640} pyr={false} />
        <GreatPyramid cx={960} base={760} w={700} h={420} casing={false} t="sunset" />
        <At x={520} y={1700} s={1.75}><Roundie id="rc2" f={g} look={RL.cleo} acts={[[0, 'idle'], [30, 'point'], [80, 'look']]} /></At>
        <At x={1420} y={1700} s={1.75}><Roundie id="rh2" f={g} look={RL.hepu} facing={-1} acts={[[0, 'idle'], [45, 'think'], [85, 'shock']]} /></At>
      </EgFrame>
    );
  }
  const keys = Object.keys(RL);
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="rt3" />
      {keys.map((k, i) => <g key={k}><At x={140 + i * 235} y={900} s={0.5}><Roundie id={`l${k}`} f={f} look={RL[k]} act="idle" /></At>
        <text x={140 + i * 235} y={980} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#2a1408">{k}</text></g>)}
    </EgFrame>
  );
};

// лист поз (28.11): все действия у двух персонажей
export const RoundPoses: React.FC = () => {
  const f = useCurrentFrame();
  const acts = ['idle', 'look', 'talk', 'point', 'wave', 'shock', 'think', 'shrug', 'hold', 'sit', 'work', 'carry', 'clap', 'dance', 'scared', 'walk'] as const;
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="rp" />
      {acts.map((a, i) => <g key={a}><At x={120 + (i % 8) * 240} y={470 + Math.floor(i / 8) * 520} s={0.48}><Roundie id={`p${a}`} f={f + 20} look={i % 2 ? RL.hepu : RL.cleo} act={a} /></At>
        <text x={120 + (i % 8) * 240} y={510 + Math.floor(i / 8) * 520} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={34} fill="#2a1408">{a}</text></g>)}
    </EgFrame>
  );
};