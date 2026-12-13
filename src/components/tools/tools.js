import { prisma } from '@/lib/prisma';
import { categoryLabel } from './tool-meta';

const flatten = ({ data, ...row }) => ({
  ...data,
  id: row.id,
  slug: row.slug,
  name: row.name,
  category: row.category,
  categoryName: categoryLabel(row.category),
});

export async function getAllTools() {
  const rows = await prisma.tools.findMany({
    orderBy: [{ category: 'asc' }, { name: 'asc' }],
  });
  return rows.map(flatten);
}

export async function getTool(slug) {
  const row = await prisma.tools.findUnique({ where: { slug } });
  return row ? flatten(row) : null;
}

export async function getRelatedTools(category, excludeSlug) {
  const rows = await prisma.tools.findMany({
    where: { category, slug: { not: excludeSlug } },
    orderBy: { name: 'asc' },
    take: 3,
  });
  return rows.map(flatten);
}
