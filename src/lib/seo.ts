/** Search results show ~60 title chars and ~160 description chars; keep within that. */
const BRAND = ' | NZ Tech Repairs';

/** Drop the brand suffix (then trailing segments) until the title fits. */
export function fitTitle(title: string, max = 60): string {
  let t = title;
  if (t.length > max && t.endsWith(BRAND)) t = t.slice(0, -BRAND.length);
  while (t.length > max && t.includes(' | ')) t = t.slice(0, t.lastIndexOf(' | '));
  return t;
}

/** Trim to whole sentences (or, failing that, whole words) within the limit. */
export function fitDesc(desc: string, max = 160): string {
  if (desc.length <= max) return desc;
  const cut = desc.slice(0, max + 1);
  const sentence = cut.lastIndexOf('. ');
  if (sentence > 90) return cut.slice(0, sentence + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—-]+$/, '') + '…';
}
