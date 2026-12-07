// Проба эп. 2 (12-07): один пролёт Blender с медведем, смилодоном и волком — проверка постановки и масштаба.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {MovePlate, MoveCams, EpCtx} from './ep3_kit';
import {BEAR} from './bear';
import {DIRE_WOLF} from './wolf';
import cams from './ep2cams/b_kill_wide_move.json';

export const EP2_TEST_LEN = 150;
export const Ep2MoveTest: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <EpCtx.Provider value="ep2">
      <AbsoluteFill style={{background: '#000'}}>
        <svg viewBox="0 0 1920 1080" width="100%" height="100%">
          <MovePlate t={f / 30} f={f} d={5} id="b_kill_wide" cams={cams as unknown as MoveCams}
            lions={[
              {sp: DIRE_WOLF, speed: 1.3, scale: 0.82, path: 'wolf', flip: true, u0: 0.3},
              {kind: 'smilo', hold: true, path: 'smilo', u0: 0, off: [-1.0, -0.7], head: (t) => 14 + 3 * Math.sin(t * 2.5)},
              {sp: BEAR, speed: 1.1, scale: 1.17, path: 'bear', flip: true, u0: 0.3},
            ]} />
        </svg>
      </AbsoluteFill>
    </EpCtx.Provider>
  );
};
