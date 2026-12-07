// Проверка новых фонов (12-04): n = 0..4 — BASIN, WOOD, ANDES, DIG, LAB с героями
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Basin, CatStage, Board, Fonts, Tag} from './scenes';

export const BgTest: React.FC<{n: number}> = ({n}) => {
  const f = useCurrentFrame() + 40, p = {t: 3, f, d: 4};
  const shot = [
    <Basin {...p} />,
    <CatStage {...p} bg="wood" x={1000} s={1.3} pose={{crouch: 0.7}} />,
    <CatStage {...p} kind="populator" bg="andes" s={1.4} x={900} view="q3f"><Tag x={1500} y={300} text="SOUTH AMERICA" t={3} at={0} size={56} /></CatStage>,
    <Board f={f} bg="DIG"><Tag x={960} y={500} text="BOARD ON DIG" t={3} at={0} size={70} /></Board>,
    <Board f={f} bg="LAB"><Tag x={960} y={500} text="BOARD ON LAB" t={3} at={0} size={70} /></Board>,
  ][n];
  return <AbsoluteFill style={{background: '#000'}}><Fonts /><svg viewBox="0 0 1920 1080" width="100%" height="100%">{shot}</svg></AbsoluteFill>;
};
export const BgRaw: React.FC<{n: number}> = ({n}) => {
  const ids = ['BASIN', 'WOOD', 'ANDES', 'DIG', 'LAB', 'DEN', 'BURN', 'CORE'];
  return <AbsoluteFill><Fonts /><svg viewBox="0 0 1920 1080" width="100%" height="100%"><BGRaw id={ids[n]} /></svg></AbsoluteFill>;
};
import {BG} from './scenes';
const BGRaw: React.FC<{id: string}> = ({id}) => <BG id={id} />;