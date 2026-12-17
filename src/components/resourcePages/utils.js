// export const TYPE_LABELS = {
//   BLOG: 'Blog',
//   CASESTUDIES: 'Case studies',
//   RESEARCH: 'Research',
//   WHITEPAPER: 'Whitepapers',
// };

// export const PAGE_SIZE = 9;

// /** Builds /resources?type=..&q=..&page=.. and drops empty values. */
// export function buildHref({ type, q, page } = {}) {
//   const params = new URLSearchParams();
//   if (type) params.set('type', type.toLowerCase());
//   if (q) params.set('q', q);
//   if (page && page > 1) params.set('page', String(page));
//   const qs = params.toString();
//   return qs ? `/resources?${qs}` : '/resources';
// }

// export function formatDate(iso) {
//   if (!iso) return '';
//   return new Intl.DateTimeFormat('en-US', {
//     month: 'short',
//     day: 'numeric',
//     year: 'numeric',
//     timeZone: 'UTC',
//   }).format(new Date(iso));
// }

// export function initials(name = '') {
//   return name
//     .split(' ')
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((n) => n[0]?.toUpperCase())
//     .join('');
// }

// /** Pagination window: [1, '…', 4, 5, 6, '…', 12] */
// export function getPageWindow(current, total) {
//   if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
//   const pages = new Set([1, total, current - 1, current, current + 1]);
//   const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
//   const out = [];
//   sorted.forEach((p, i) => {
//     if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
//     out.push(p);
//   });
//   return out;
// }
// export const TYPE_LABELS = {
//   BLOG: 'Blog',
//   CASESTUDIES: 'Case studies',
//   RESEARCH: 'Research',
//   WHITEPAPER: 'Whitepapers',
// };

// export const PAGE_SIZE = 9;

// export const TYPE_DESCRIPTIONS = {
//   BLOG: 'Practical advice, playbooks and lessons from the team.',
//   CASESTUDIES: 'Real results from real customers, and how they got there.',
//   RESEARCH: 'Original data and analysis you can use in your own planning.',
//   WHITEPAPER: 'In-depth reports on the topics shaping our industry.',
// };

// /**
//  * Builds /resources[/type]?q=..&page=.. and drops empty values.
//  * The type lives in the path (matches /resources/[type]), not the query.
//  */
// export function buildHref({ type, q, page } = {}) {
//   const base = type ? `/resources/${type.toLowerCase()}` : '/resources';
//   const params = new URLSearchParams();
//   if (q) params.set('q', q);
//   if (page && page > 1) params.set('page', String(page));
//   const qs = params.toString();
//   return qs ? `${base}?${qs}` : base;
// }

// export function formatDate(iso) {
//   if (!iso) return '';
//   return new Intl.DateTimeFormat('en-US', {
//     month: 'short',
//     day: 'numeric',
//     year: 'numeric',
//     timeZone: 'UTC',
//   }).format(new Date(iso));
// }

// export function initials(name = '') {
//   return name
//     .split(' ')
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((n) => n[0]?.toUpperCase())
//     .join('');
// }

// /** Pagination window: [1, '…', 4, 5, 6, '…', 12] */
// export function getPageWindow(current, total) {
//   if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
//   const pages = new Set([1, total, current - 1, current, current + 1]);
//   const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
//   const out = [];
//   sorted.forEach((p, i) => {
//     if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
//     out.push(p);
//   });
//   return out;
// }
export const TYPE_LABELS = {
  BLOG: 'Blog',
  CASESTUDIES: 'Case studies',
  RESEARCH: 'Research',
  WHITEPAPER: 'Whitepapers',
};

export const PAGE_SIZE = 9;

export const TYPE_DESCRIPTIONS = {
  BLOG: 'Practical advice, playbooks and lessons from the team.',
  CASESTUDIES: 'Real results from real customers, and how they got there.',
  RESEARCH: 'Original data and analysis you can use in your own planning.',
  WHITEPAPER: 'In-depth reports on the topics shaping our industry.',
};

/**
 * Builds /resources[/type]?q=..&page=.. and drops empty values.
 * The type lives in the path (matches /resources/[type]), not the query.
 */
export function buildHref({ type, q, page } = {}) {
  const base = type ? `/resources/${type.toLowerCase()}` : '/resources';
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (page && page > 1) params.set('page', String(page));
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function formatDate(iso) {
  if (!iso) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');
}

/** Pagination window: [1, '…', 4, 5, 6, '…', 12] */
export function getPageWindow(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('…');
    out.push(p);
  });
  return out;
}

export function slugify(text = '') {
  return (
    text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') || 'section'
  );
}

/** Heading blocks → [{ blockId, id, text, level }] with de-duplicated anchor ids. */
export function getHeadings(content) {
  if (!Array.isArray(content)) return [];
  const used = new Map();
  const out = [];

  for (const block of content) {
    if (block?.type !== 'heading' || !block.data?.text) continue;
    const base = slugify(block.data.text);
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    out.push({
      blockId: block.id,
      id: n ? `${base}-${n}` : base,
      text: block.data.text,
      level: Number(block.data.level) >= 3 ? 3 : 2,
    });
  }
  return out;
}
