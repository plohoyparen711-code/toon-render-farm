// Проверка раскладки до рендера (12-11). Ставится в контактный лист Ep*Check: на каждом кадре меряет в браузере
// все видимые <text> и пишет в консоль строку "LINT {...}" с проблемами:
//   overlap — две надписи наезжают друг на друга;
//   onfig   — надпись лежит на силуэте (элемент с фильтром invert / class="sil") — проверка по точкам, а не по рамке;
//   edge    — надпись вылезает за кадр (или в 30 px от края).
// Запуск: ice_age/tools/layout_lint.sh <CheckComp> — рендерит лист и собирает отчёт.
import React from 'react';
import {continueRender, delayRender} from 'remotion';

const opacityOf = (el: Element | null): number => {
  let o = 1;
  for (let e = el; e && e.tagName.toLowerCase() !== 'svg'; e = e.parentElement) {
    const cs = getComputedStyle(e);
    o *= parseFloat(cs.opacity || '1');
    const a = e.getAttribute('opacity'); if (a !== null) o *= parseFloat(a);
    if (cs.display === 'none' || cs.visibility === 'hidden') return 0;
  }
  return o;
};
const isSil = (el: Element | null): boolean => {
  for (let e = el; e && e.tagName.toLowerCase() !== 'svg'; e = e.parentElement) {
    const f = (e as HTMLElement).style?.filter || '';
    if (f.includes('invert') || e.classList?.contains('sil')) return true;
  }
  return false;
};

export const LayoutProbe: React.FC<{tag: string}> = ({tag}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [h] = React.useState(() => delayRender('lint ' + tag));
  React.useEffect(() => {
    const id = setTimeout(() => {
      try {
        const root = ref.current?.parentElement;
        const svg = root?.querySelector('svg');
        if (!root || !svg) return;
        const R = svg.getBoundingClientRect(), k = 1920 / R.width;
        const texts = Array.from(svg.querySelectorAll('text')).filter((t) => (t.textContent || '').trim() && opacityOf(t) > 0.15);
        // рамка шрифта выше и ниже заглавных букв — ужимаем по вертикали на 20 %, иначе соседние строки «наезжают» ложно
        const boxes = texts.map((t) => { const b = t.getBoundingClientRect(), pad = b.height * 0.2; return {t: (t.textContent || '').trim().slice(0, 40), b,
          x0: (b.left - R.left) * k, y0: (b.top + pad - R.top) * k, x1: (b.right - R.left) * k, y1: (b.bottom - pad - R.top) * k}; });
        const issues: string[] = [];
        for (let i = 0; i < boxes.length; i++) {
          const A = boxes[i];
          if (A.x0 < 30 || A.y0 < 20 || A.x1 > 1890 || A.y1 > 1060) issues.push(`edge "${A.t}"`);
          for (let j = i + 1; j < boxes.length; j++) {
            const B = boxes[j];
            const w = Math.min(A.x1, B.x1) - Math.max(A.x0, B.x0), hh = Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0);
            if (w <= 0 || hh <= 0) continue;
            const small = Math.min((A.x1 - A.x0) * (A.y1 - A.y0), (B.x1 - B.x0) * (B.y1 - B.y0));
            if (w * hh > 0.12 * small) issues.push(`overlap "${A.t}" × "${B.t}"`);
          }
          // точки внутри надписи: сколько из них попадает на силуэт
          let hit = 0, n = 0;
          for (let gx = 1; gx <= 5; gx++) for (let gy = 1; gy <= 3; gy++) {
            n++;
            const px = A.b.left + (A.b.width * gx) / 6, py = A.b.top + (A.b.height * gy) / 4;
            if (document.elementsFromPoint(px, py).some((e) => e.tagName.toLowerCase() !== 'text' && isSil(e) && opacityOf(e) > 0.15)) hit++;
          }
          if (hit / n > 0.25) issues.push(`onfig "${A.t}"`);
        }
        if (issues.length) console.log('LINT ' + JSON.stringify({tag, issues}));
      } finally { continueRender(h); }
    }, 50);
    return () => clearTimeout(id);
  }, [h, tag]);
  return <div ref={ref} style={{display: 'none'}} />;
};
