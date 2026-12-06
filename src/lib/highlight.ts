// A small Python highlighter: enough to tell keywords, strings, numbers and comments apart.
const KEYWORDS = new Set(
  'False None True and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '),
);
const BUILTINS = new Set('print len range sum max min sorted dict list tuple set int float str type zip enumerate map filter round abs any all open isinstance id'.split(' '));

export type Token = { t: 'kw' | 'bi' | 'str' | 'num' | 'com' | 'plain'; v: string };

const PATTERN = /(#[^\n]*)|([rRbBfF]{0,2}"""[\s\S]*?"""|[rRbBfF]{0,2}'''[\s\S]*?'''|[rRbBfF]{0,2}"(?:\\.|[^"\\\n])*"|[rRbBfF]{0,2}'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;

export function tokenize(code: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of code.matchAll(PATTERN)) {
    const i = m.index ?? 0;
    if (i > last) out.push({ t: 'plain', v: code.slice(last, i) });
    if (m[1]) out.push({ t: 'com', v: m[1] });
    else if (m[2]) out.push({ t: 'str', v: m[2] });
    else if (m[3]) out.push({ t: 'num', v: m[3] });
    else if (m[4]) out.push({ t: KEYWORDS.has(m[4]) ? 'kw' : BUILTINS.has(m[4]) ? 'bi' : 'plain', v: m[4] });
    last = i + m[0].length;
  }
  if (last < code.length) out.push({ t: 'plain', v: code.slice(last) });
  return out;
}
