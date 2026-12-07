// Короткая 16-секундная проба новых многослойных 2.5D-сцен Эпизода 2 (4 сцены по 4 с).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {WorldStage, PhotoCard, Actor} from './ep2_scenes';
import {Tag, EraTag, k01} from './scenes';
import {HeightRuler} from './ep2_gfx';

export const Ep2ScenesDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const seg = Math.min(3, Math.floor(frame / (fps * 4)));
  const lf = frame - seg * fps * 4;
  const lt = lf / fps;
  const p = {f: lf, t: lt, d: 4};

  return (
    <AbsoluteFill style={{background: '#0e0c0a'}}>
      <svg viewBox="0 0 1920 1080" style={{width: '100%', height: '100%'}}>
        {seg === 0 && (
          <g>
            {/* Сцена 1: Берингия, 2.5D-параллакс, человек и медведь на разных планах в движении */}
            <WorldStage {...p} loc="BERINGIA" zoom={[1.0, 1.07]} panX={[-35, 35]} snow birds mist={0.2}>
              <Actor kind="bear" id="dm_b1" f={lf} x={1580} depth="far" dir={-1} walk={1} walkFor={3.2} />
              <Actor kind="person" id="dm_p1" f={lf} x={320} depth="mid" walk={1} walkFor={2.8} />
            </WorldStage>
            <EraTag text="20.000 ANNI FA · BERINGIA" t={lt} />
          </g>
        )}

        {seg === 1 && (
          <g>
            {/* Сцена 2: Каньон Юкона — медведь на среднем плане, смилодон на переднем отходит */}
            <WorldStage {...p} loc="YUKON" zoom={[1.02, 1.1]} panX={[25, -25]} shake={lt < 0.6 ? 0.35 : 0} birds>
              <Actor kind="bearRear" id="dm_br2" f={lf} x={1360} depth="mid" scale={0.95} dir={-1} roar={0.75} />
              <Actor kind="cat" id="dm_c2" f={lf} x={560} depth="near" scale={0.82} dir={-1} walk={1} walkFor={3.0} pose={{crouch: 0.25}} />
            </WorldStage>
            <Tag x={960} y={170} text="NESSUNO RISCHIAVA LO SCONTRO" t={lt} at={0.2} size={56} c="#ffe27a" />
          </g>
        )}

        {seg === 2 && (
          <g>
            {/* Сцена 3: Векторная пещера Riverbluff — царапины 4,5 м и передний план свода */}
            <WorldStage {...p} loc="BCAVE" zoom={[1.0, 1.09]} panX={[-20, 20]} dust>
              <Actor kind="person" id="dm_p3" f={lf} x={560} depth="mid" view="q3f" />
              <Actor kind="bearRear" id="dm_br3" f={lf} x={1120} depth="mid" scale={0.96} roar={0.5 + k01(lt, 0.3, 1.4) * 0.35} />
              <HeightRuler t={lt} x={1440} yBot={925} yTop={215} label="4,5 M" />
            </WorldStage>
            <Tag x={960} y={155} text="GROTTA DI RIVERBLUFF · MISSOURI" t={lt} at={0.2} size={54} c="#ffe27a" />
          </g>
        )}

        {seg === 3 && (
          <g>
            {/* Сцена 4: Чистая сгенерированная картинка B1 (0–1.8с) -> переход в ночную тундру с идущим медведем */}
            {lt < 1.8 ? (
              <g>
                <PhotoCard {...p} bg="B1" zoom={[1.0, 1.08]} panX={[-15, 15]} snow darken={0.18} />
                <Tag x={960} y={540} text="ARCTODUS SIMUS" t={lt} at={0.1} size={108} c="#ffe27a" />
              </g>
            ) : (
              <WorldStage f={lf} t={lt - 1.8} d={2.2} loc="NTUNDRA" zoom={[1.0, 1.07]} panX={[-30, 30]} snow mist={0.22}>
                <Actor kind="bear" id="dm_b4" f={lf - 54} x={420} depth="mid" walk={1} />
              </WorldStage>
            )}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
