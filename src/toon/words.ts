// Привязка сцен к словам озвучки по тексту, а не по секундам (24.11.2026).
// const at = wordsAt(p3json); at('bone needles') → секунда начала фразы; at('ice age', 2) — второе вхождение;
// at('ice age', 1, 'end') — конец фразы. Если фраза не найдена — ошибка с подсказкой (ловится на первом же рендере).
type W = {w: string; s: number; e: number};
// Whisper пишет числа цифрами («20 ,000», «64»), в сценарии они словами — приводим к цифрам с обеих сторон
const NUM: Record<string, string> = {one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', twenty: '20', thirty: '30', forty: '40', fifty: '50', sixty: '60', seventy: '70', eighty: '80', hundred: '100', thousand: '000'};
const norm = (s: string) => {
  const w = s.toLowerCase().replace(/[^a-z0-9']/g, '');
  return NUM[w] ?? w;
};

export const wordsAt = (data: {duration: number; words: W[]}, label = '') => {
  const ws = data.words.map((w) => ({...w, n: norm(w.w)})).filter((w) => w.n);
  return (phrase: string, nth = 1, edge: 'start' | 'end' = 'start'): number => {
    const toks = phrase.split(/\s+/).map(norm).filter(Boolean);
    let seen = 0;
    for (let i = 0; i + toks.length <= ws.length; i++) {
      if (toks.every((t, k) => ws[i + k].n === t || (k === toks.length - 1 && ws[i + k].n.startsWith(t)))) {
        seen++;
        if (seen === nth) return edge === 'start' ? ws[i].s : ws[i + toks.length - 1].e;
      }
    }
    throw new Error(`wordsAt${label ? ` [${label}]` : ''}: не найдено «${phrase}» (#${nth})`);
  };
};
