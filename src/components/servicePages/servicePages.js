import { unstable_cache, revalidateTag } from 'next/cache';
import { prisma } from '../../lib/prisma';
import { defaultLocale } from './locale';

export const getPage = (type, slug, locale) =>
  unstable_cache(
    async () => {
      const page = await prisma.servicePage.findUnique({
        where: { type_slug_locale: { type, slug, locale } },
      });
      if (page || locale === defaultLocale) return page;

      // fallback to the default language
      return prisma.servicePage.findUnique({
        where: { type_slug_locale: { type, slug, locale: defaultLocale } },
      });
    },
    ['service-page', type, slug, locale],
    { tags: ['pages', `page:${type}:${slug}`], revalidate: 3600 },
  )();

export const getSlugs = (type) =>
  unstable_cache(
    () =>
      prisma.servicePage.findMany({
        where: { type, locale: defaultLocale, published: true },
        select: { slug: true },
      }),
    ['service-slugs', type],
    { tags: ['pages'], revalidate: 3600 },
  )();

export function invalidatePage(type, slug) {
  revalidateTag('pages');
  revalidateTag(`page:${type}:${slug}`);
}
