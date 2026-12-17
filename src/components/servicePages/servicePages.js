import { cacheLife, cacheTag, revalidateTag } from 'next/cache';
import { prisma } from '../../lib/prisma';
import { defaultLocale } from './locale';

/**
 * One published page, with fallback to the default language.
 *
 * - ONE query (not two): fetch the requested + default locale together and pick in memory.
 * - `published: true` is enforced here, so drafts from the builder never leak.
 * - Only the columns the page needs are selected.
 * - generateMetadata() and the page both call this with the same args → one cache entry, one DB hit.
 */
export async function getPage(type, slug, locale) {
  'use cache';
  cacheLife('hours');
  cacheTag('service-pages', `page:${type}:${slug}`);

  const rows = await prisma.servicePage.findMany({
    where: {
      type,
      slug,
      published: true,
      locale: { in: locale === defaultLocale ? [defaultLocale] : [locale, defaultLocale] },
    },
    select: {
      id: true,
      type: true,
      locale: true,
      slug: true,
      title: true,
      seo: true,
      blocks: true,
    },
  });

  return (
    rows.find((r) => r.locale === locale) ?? rows.find((r) => r.locale === defaultLocale) ?? null
  );
}

/** Published slugs for a type (default locale) — used by generateStaticParams. */
export async function getSlugs(type) {
  'use cache';
  cacheLife('hours');
  cacheTag('service-pages', `pages:${type}`);

  const rows = await prisma.servicePage.findMany({
    where: { type, locale: defaultLocale, published: true },
    select: { slug: true },
    orderBy: { slug: 'asc' },
  });

  return rows.map((r) => r.slug);
}

/**
 * Call after create / update / delete / publish-toggle.
 * Invalidates just this page and that type's slug list, not every service page.
 */
export function invalidatePage(type, slug) {
  revalidateTag(`page:${type}:${slug}`, { expire: 0 });
  revalidateTag(`pages:${type}`, { expire: 0 });
}

/** Escape hatch: invalidate every service page (e.g. after a bulk import). */
export function invalidateAllPages() {
  revalidateTag('service-pages', { expire: 0 });
}
