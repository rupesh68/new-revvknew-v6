export const categoryLabel = (slug) =>
  slug === 'date-time'
    ? 'Date & Time'
    : slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export const imageOf = (tool) => tool.image || '/tools/default.svg';
