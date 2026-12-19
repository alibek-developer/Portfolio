export type RichSegment = { text: string; accent: boolean };

/** Splits "plain *accent* plain" into segments; `*word*` renders in the serif-italic accent style. */
export function parseRich(input: string): RichSegment[] {
  const out: RichSegment[] = [];
  const re = /\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(input))) {
    if (m.index > last) out.push({ text: input.slice(last, m.index), accent: false });
    out.push({ text: m[1], accent: true });
    last = m.index + m[0].length;
  }
  if (last < input.length) out.push({ text: input.slice(last), accent: false });
  return out;
}
