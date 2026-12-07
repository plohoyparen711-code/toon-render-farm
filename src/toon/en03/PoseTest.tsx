// Проверка поз и переходов крупным планом (27.11, пункт 2): одни и те же действия по очереди у трёх персонажей.
// В роликах используем только действия из этого списка, прошедшие проверку.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../../abg/localfonts';
import {HAND_FONT} from '../HepuTest';
import {Act} from '../en02/people';
import {EG} from './egypt';
import {EgFrame, P, Hp, PapyrusBg} from './stage';

export const POSE_ACTS: Act[] = ['idle', 'look', 'point', 'talk', 'wave', 'clap', 'work', 'carry', 'scared', 'shock', 'sit', 'idle'];
export const POSE_STEP = 45;
export const POSE_LEN = POSE_ACTS.length * POSE_STEP;

export const PoseTest: React.FC = () => {
  const f = useCurrentFrame();
  useLocalFonts();
  const acts: [number, Act][] = POSE_ACTS.map((a, i) => [i * POSE_STEP, a]);
  const cur = POSE_ACTS[Math.min(POSE_ACTS.length - 1, Math.floor(f / POSE_STEP))];
  return (
    <EgFrame f={f} light={null} bg="#e9d6a4">
      <PapyrusBg id="pt" />
      <P f={f} id="ptm" x={380} y={1060} s={0.95} look={EG.w3} acts={acts} />
      <P f={f} id="ptc" x={960} y={1060} s={0.95} look={EG.cleo} acts={acts} crown="gold" />
      <Hp f={f} id="pth" x={1540} y={1060} s={0.95} acts={acts} />
      <text x={960} y={90} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#2a1408">{cur}</text>
    </EgFrame>
  );
};
