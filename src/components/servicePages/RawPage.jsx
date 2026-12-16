import { notFound } from 'next/navigation';
import { getPage } from './servicePages';

export default async function RawPage({ type, slug, locale }) {
  const page = await getPage(type, slug, locale);
  if (!page || !page.published) notFound();

  return (
    <main className="content-container section-padding">
      <h1 className="section-title mb-6">{page.title}</h1>
      <pre className="overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm">
        {JSON.stringify(page, null, 2)}
      </pre>
    </main>
  );
}
