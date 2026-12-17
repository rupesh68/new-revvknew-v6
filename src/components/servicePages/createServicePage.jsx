import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';
import { routing } from '@/features/i18n/routing';
import { getPage, getSlugs } from './servicePages';
import { ServicePageView } from './ServicePageView';

export function createServicePage(type) {
  async function generateStaticParams() {
    const slugs = await getSlugs(type);
    return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
  }

  async function generateMetadata({ params }) {
    const { locale, slug } = await params;
    const page = await getPage(type, slug, locale);
    if (!page) return {};

    const title = page.seo?.title ?? page.title;
    const description = page.seo?.description;

    return {
      title,
      description,
      keywords: page.seo?.keywords,
      openGraph: { title, description, type: 'website', locale },
    };
  }

  async function Content({ params }) {
    const { locale, slug } = await params;
    const page = await getPage(type, slug, locale);
    if (!page) notFound();
    return <ServicePageView page={page} />;
  }

  function Page({ params }) {
    return (
      <Suspense fallback={<Loader />}>
        <Content params={params} />
      </Suspense>
    );
  }

  return { generateStaticParams, generateMetadata, Page };
}
