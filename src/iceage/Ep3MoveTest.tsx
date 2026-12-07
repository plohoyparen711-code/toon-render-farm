// Проба кадров с движением камеры (12-06): все move-кадры эпизода 3 подряд.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {MovePlate, MoveCams, MoveLion} from './ep3_kit';
import alps from './ep3cams/c2_alps_move.json';
import family from './ep3cams/c4_family_move.json';
import bank from './ep3cams/c8_bank_move.json';
import far from './ep3cams/c8_far_move.json';
import stare from './ep3cams/c8_stare_move.json';
import charge from './ep3cams/c8_charge_move.json';
import low from './ep3cams/c8_low_move.json';
import hold from './ep3cams/c8_hold_move.json';
import leave from './ep3cams/c8_leave_move.json';
import po from './ep3cams/c9_po_move.json';

export const MOVE_TEST: {id: string; cams: MoveCams; lions?: MoveLion[]; nofg?: boolean; grade?: string}[] = [
  {id: 'c2_alps', cams: alps as MoveCams, lions: [{speed: 1.3, u0: 0.12}]},
  {id: 'c4_family', cams: family as MoveCams, lions: [{speed: 1.2, u0: 0.18}, {speed: 1.2, u0: 0.3}, {speed: 1.2, u0: 0.4}]},
  {id: 'c8_bank', cams: bank as MoveCams, nofg: true},
  {id: 'c8_far', cams: far as MoveCams, lions: [{speed: 0.8, u0: 0.1, flip: true}]},
  {id: 'c8_stare', cams: stare as MoveCams, lions: [{view: 'front', walk: false, blinkAt: [2.5]}]},
  {id: 'c8_charge', cams: charge as MoveCams, lions: [{view: 'front', speed: 4.5}]},
  {id: 'c8_low', cams: low as MoveCams, lions: [{view: 'front', speed: 0.9, head: () => 6}]},
  {id: 'c8_hold', cams: hold as MoveCams, lions: [{view: 'front', walk: false, blinkAt: [3.0]}]},
  {id: 'c8_leave', cams: leave as MoveCams, lions: [{view: 'back', speed: 1.2}]},
  {id: 'c9_po', cams: po as MoveCams, nofg: true, grade: 'dusk'},
];

export const Ep3MoveTest: React.FC = () => {
  let f = useCurrentFrame();
  let k = 0;
  while (k < MOVE_TEST.length - 1 && f >= MOVE_TEST[k].cams.n) { f -= MOVE_TEST[k].cams.n; k++; }
  const s = MOVE_TEST[k];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <MovePlate t={f / 30} f={f} d={s.cams.n / 30} id={s.id} cams={s.cams} lions={s.lions} nofg={s.nofg} grade={s.grade} />
      </svg>
    </AbsoluteFill>
  );
};
