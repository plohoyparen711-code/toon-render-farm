// Локальные шрифты (tools/get_fonts.py): рендер не ждёт сеть и не подставляет запасные шрифты при сбоях.
import {useEffect, useState} from 'react';
import {delayRender, continueRender, staticFile} from 'remotion';
import FACES from './fonts.json';

let loaded: Promise<void> | null = null;
const loadAll = () => {
  if (!loaded) {
    loaded = Promise.all(FACES.map((f) => {
      const ff = new FontFace(f.family, `url(${staticFile(f.file)}) format('woff2')`, {style: f.style, weight: f.weight, unicodeRange: f.range});
      return ff.load().then((x) => { (document as any).fonts.add(x); });
    })).then(() => undefined);
  }
  return loaded;
};

export const useLocalFonts = () => {
  const [h] = useState(() => delayRender('local-fonts'));
  const [ok, setOk] = useState(false);
  useEffect(() => { loadAll().then(() => { setOk(true); continueRender(h); }).catch(() => { setOk(true); continueRender(h); }); }, [h]);
  return ok;
};
