import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '../../lib/prisma';

export const TYPES = ['BLOG', 'CASESTUDIES', 'RESEARCH', 'WHITEPAPER'];

const published = () => ({ publishedAt: { not: null, lte: new Date() } });

const flatten = (row) => {
  const metadata = row.metadata ?? {};

  return {
    id: row.id,
    type: row.type,
    slug: row.slug,
    href: `/resources/${row.type.toLowerCase()}/${row.slug}`,
    title: row.title,
    excerpt: row.excerpt,
    imageUrl: row.imageUrl,
    fileUrl: metadata.gated ? null : (row.fileUrl ?? null),
    ...(row.content !== undefined && { content: row.content }),
    author: row.author ?? null,
    tags: row.tags ?? [],
    seo: row.seo ?? {},
    metadata,
    readingTime: metadata.readingTime ?? 1,
    publishedAt: row.publishedAt?.toISOString() ?? null,
  };
};

export async function getAllResources(type = null) {
  'use cache';
  cacheLife('minutes');
  cacheTag('resources');

  const rows = await prisma.resourcePage.findMany({
    where: { ...published(), ...(type && { type }) },
    omit: { content: true },
    orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
  });

  return rows.map(flatten);
}

export async function getResource(type, slug) {
  'use cache';
  cacheLife('minutes');
  cacheTag('resources');

  const row = await prisma.resourcePage.findFirst({
    where: { type, slug, ...published() },
  });

  return row ? flatten(row) : null;
}

export async function getRelatedResources(type, excludeId, limit = 3) {
  'use cache';
  cacheLife('minutes');
  cacheTag('resources');

  const rows = await prisma.resourcePage.findMany({
    where: { type, id: { not: excludeId }, ...published() },
    omit: { content: true },
    orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
    take: limit,
  });

  return rows.map(flatten);
}
