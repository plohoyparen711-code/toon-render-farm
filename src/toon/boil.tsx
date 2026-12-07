// «Живой» контур (boil), версия 24.11.2026.
// Раньше шум смещал всю картинку, и стоящие предметы слегка плыли. Теперь исходный рисунок (заливки, силуэты)
// остаётся на месте, а поверх кладётся смещённая шумом копия только тёмной линии контура (INK #1d100b):
// дрожит обводка, а предметы не двигаются.
import React from 'react';

// Ролик 2+: дрожание контура выключено совсем (отзыв 25.11: «объекты всё равно немного двигаются»).
// <BoilCtx.Provider value={false}> в корне композиции — ToonFrame рисует без фильтра и с неподвижным зерном.
export const BoilCtx = React.createContext(true);

// альфа копии = 3·A − 20·яркость: чернила (яркость ≈0,07) остаются, всё светлее ≈0,15 отбрасывается
const INK_ONLY = '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -6 -11.8 -2.2 3 0';

// legacy — старый вариант (смещает весь рисунок), только для сравнения в композиции BoilCheck
export const BoilFilter: React.FC<{seed: number; id?: string; scale?: number; legacy?: boolean}> = ({seed, id = 'boil', scale = 3.4, legacy}) => legacy ? (
  <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={1} seed={seed} result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale={2.8} xChannelSelector="R" yChannelSelector="G" />
  </filter>
) : (
  <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={1} seed={seed} result="n" />
    <feDisplacementMap in="SourceGraphic" in2="n" scale={scale} xChannelSelector="R" yChannelSelector="G" result="d" />
    <feColorMatrix in="d" type="matrix" values={INK_ONLY} result="ink" />
    <feMerge>
      <feMergeNode in="SourceGraphic" />
      <feMergeNode in="ink" />
    </feMerge>
  </filter>
);
