// Shared by the backend (which sources did the answer cite?) and the chat UI (make them clickable).

export interface Source {
  n: number;
  documentId: string;
  filename: string;
  passage: number;
  content: string;
}

// Matches [1], [1, 2] and the 【1】 / 【1†L1-L3】 style that gpt-oss models sometimes emit.
// The lookahead skips real markdown links such as [1](https://...).
const CITATION = /[[【]\s*(\d+(?:\s*,\s*\d+)*)\s*(?:†[^\]】]*)?[\]】](?!\()/g;

const numbersIn = (list: string) => list.split(',').map((x) => Number(x.trim()));

/** The sources an answer really cites, in number order. Invented numbers are ignored. */
export function citedSources(text: string, sources: Source[]): Source[] {
  const cited = new Set([...text.matchAll(CITATION)].flatMap((m) => numbersIn(m[1] ?? '')));
  return sources.filter((s) => cited.has(s.n)).sort((a, b) => a.n - b.n);
}

/** Turns citations into #source-N links. Text such as "[2023]" that matches no source is left alone. */
export function linkCitations(text: string, sources: Source[]): string {
  const known = new Set(sources.map((s) => s.n));
  return text.replace(CITATION, (whole, list: string) => {
    const valid = numbersIn(list).filter((n) => known.has(n));
    return valid.length ? valid.map((n) => `[${n}](#source-${n})`).join(' ') : whole;
  });
}
