import RawPage from '@/components/servicePages/RawPage';
import { getPage, getSlugs } from '@/components/servicePages/servicePages';
import { routing } from '@/features/i18n/routing';
import { Loader } from '@/components/ui/Loader';
import { Suspense } from 'react';

const TYPE = 'METHODOLOGY';

export async function generateStaticParams() {
  const slugs = await getSlugs(TYPE);
  return routing.locales.flatMap((locale) => slugs.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const page = await getPage(TYPE, slug, locale);
  return {
    title: page?.seo?.title ?? page?.title,
    description: page?.seo?.description,
  };
}

async function PageContent({ params }) {
  const { locale, slug } = await params;

  return <RawPage type={TYPE} slug={slug} locale={locale} />;
}

export default function ServiceDetailPage({ params }) {
  return (
    <Suspense fallback={<Loader />}>
      <PageContent params={params} />
    </Suspense>
  );
}
