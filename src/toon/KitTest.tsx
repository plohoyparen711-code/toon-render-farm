// Лист проверки: звери и иконки (композиция ToonKitTest)
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useLocalFonts} from '../abg/localfonts';
import {ToonFrame} from './MammothProbe';
import {Animal, WoollyMouse} from './animals';
import {Icon, PaperBg, HandChart, Label, Arrow, ChapterBanner, JawBadge} from './kit';

const ICONS = ['ziggurat', 'tablet', 'crown', 'swords', 'scroll', 'jug', 'coins', 'pharaoh', 'pyramid', 'stonehenge', 'sarcophagus', 'thermo', 'spear', 'skull', 'germ', 'storm', 'iceGrass', 'fire', 'trophy', 'calendar', 'hourglass', 'wheat', 'mutation', 'trash', 'island', 'drop', 'house', 'shop', 'cross'];

export const ToonKitTest: React.FC = () => {
  const f = useCurrentFrame() + 200;
  useLocalFonts();
  return (
    <ToonFrame f={f} bg={'#f3e2bf'} vig="#5a3a1a">
      <PaperBg />
      {(['rhino', 'deer', 'lion', 'horse', 'moose', 'elephant'] as const).map((k, i) => (
        <g key={k} transform={`translate(${170 + (i % 3) * 560} ${i < 3 ? 460 : 960}) scale(0.62)`}><Animal kind={k} id={k} f={f} walk={i % 2 === 0} /></g>
      ))}
      <g transform="translate(1700 1040) scale(0.5)"><WoollyMouse f={f} /></g>
      {ICONS.map((n, i) => <g key={n} transform={`translate(${60 + (i % 15) * 128} ${i < 15 ? 70 : 190}) scale(0.7)`}><Icon name={n} f={0.6} /></g>)}
      <HandChart f={f} at={0} dur={1} x={1500} y={300} w={360} h={200} pts={[[0, 0.1], [0.4, 0.2], [0.6, 0.15], [1, 0.9]]} xLabels={[[0, '20k'], [1, 'now']]} />
      <Label f={f} at={0} x={1200} y={620} text="SMALL EARS" />
      <Arrow f={f} at={0} x1={1100} y1={680} x2={980} y2={780} />
      <ChapterBanner f={f - 200 + 20} num="1" title="THE MAMMOTH WORLD" at={0} hold={999} />
      <JawBadge f={f} at={0} n={1} x={1500} y={560} />
    </ToonFrame>
  );
};
