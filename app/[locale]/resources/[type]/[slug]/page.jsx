import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';
import { getRelatedResources, getResource, TYPES } from '@/components/resourcePages/resource';
import { ArticleContent } from '@/components/resourcePages/ArticleContent';
import { TableOfContents } from '@/components/resourcePages/TableOfContents';
import { ShareButtons } from '@/components/resourcePages/ShareButtons';
import { AdBanner } from '@/components/resourcePages/AdBanner';
import { ResourceCard } from '@/components/resourcePages/ResourceCard';
import {
  TYPE_LABELS,
  buildHref,
  formatDate,
  getHeadings,
  initials,
} from '@/components/resourcePages/utils';

export async function generateMetadata({ params }) {
  const { type: rawType, slug } = await params;
  const type = rawType.toUpperCase();
  if (!TYPES.includes(type)) return {};

  const resource = await getResource(type, slug);
  if (!resource) return {};

  const title = resource.seo?.title || resource.title;
  const description = resource.seo?.description || resource.excerpt;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: resource.publishedAt ?? undefined,
      authors: resource.author?.name ? [resource.author.name] : undefined,
      images: resource.imageUrl ? [resource.imageUrl] : undefined,
    },
  };
}

async function ResourceContent({ params }) {
  const { type: rawType, slug } = await params;
  const type = rawType.toUpperCase();
  if (!TYPES.includes(type)) notFound();

  const resource = await getResource(type, slug);
  if (!resource) notFound();

  const related = await getRelatedResources(type, resource.id);
  const headings = getHeadings(resource.content);
  const typeLabel = TYPE_LABELS[type] ?? type;

  return (
    <main className="content-container section-padding">
      <div className="mx-auto max-w-6xl">
        <header className="max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Link href="/resources" className="transition-colors hover:text-foreground">
              Resources
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={buildHref({ type })}
              className="font-medium text-accent-foreground transition-opacity hover:opacity-80"
            >
              {typeLabel}
            </Link>
          </nav>

          <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
            {resource.title}
          </h1>

          {resource.excerpt ? <p className="section-lead mt-5">{resource.excerpt}</p> : null}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {resource.author ? (
              <div className="flex items-center gap-3">
                {resource.author.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={resource.author.avatarUrl}
                    alt=""
                    className="size-11 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid size-11 place-items-center rounded-full bg-accent text-sm font-medium text-accent-foreground">
                    {initials(resource.author.name)}
                  </span>
                )}
                <div className="text-sm leading-tight">
                  <p className="font-medium text-foreground">{resource.author.name}</p>
                  {resource.author.role ? (
                    <p className="text-muted-foreground">{resource.author.role}</p>
                  ) : null}
                </div>
              </div>
            ) : null}

            <p className="text-sm text-muted-foreground">
              <time dateTime={resource.publishedAt ?? undefined}>
                {formatDate(resource.publishedAt)}
              </time>
              {' · '}
              {resource.readingTime} min read
            </p>
          </div>
        </header>

        {resource.imageUrl ? (
          <div className="mt-10 overflow-hidden rounded-4xl bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={resource.imageUrl} alt="" className="aspect-16/8 w-full object-cover" />
          </div>
        ) : null}

        <div className="mt-12 grid gap-10 lg:grid-cols-[3rem_minmax(0,1fr)_15rem] lg:gap-12">
          <aside aria-label="Share" className="order-last lg:order-0">
            <div className="lg:sticky lg:top-28">
              <ShareButtons title={resource.title} />
            </div>
          </aside>

          <article className="min-w-0">
            <TableOfContents items={headings} variant="inline" />

            <ArticleContent content={resource.content} />

            {resource.fileUrl ? (
              <div className="mt-12 flex flex-col gap-4 rounded-3xl bg-accent/50 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium text-foreground">
                    Download the full {typeLabel.toLowerCase()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Keep a copy to read offline or share with your team.
                  </p>
                </div>
                <a
                  href={resource.fileUrl}
                  className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Download PDF
                </a>
              </div>
            ) : null}

            {resource.tags?.length ? (
              <div className="mt-12 flex flex-wrap gap-2">
                {resource.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={buildHref({ type, q: tag })}
                    className="rounded-full bg-muted px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            ) : null}

            {resource.author ? (
              <div className="mt-10 flex items-center gap-4 rounded-3xl bg-muted p-6">
                {resource.author.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={resource.author.avatarUrl}
                    alt=""
                    className="size-14 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid size-14 place-items-center rounded-full bg-accent font-medium text-accent-foreground">
                    {initials(resource.author.name)}
                  </span>
                )}
                <div className="leading-snug">
                  <p className="text-sm text-muted-foreground">Written by</p>
                  <p className="font-medium text-foreground">{resource.author.name}</p>
                  {resource.author.role ? (
                    <p className="text-sm text-muted-foreground">{resource.author.role}</p>
                  ) : null}
                </div>
              </div>
            ) : null}
          </article>

          <aside aria-label="Table of contents" className="hidden lg:block">
            <TableOfContents items={headings} variant="sidebar" />
          </aside>
        </div>

        <div className="mt-20">
          <AdBanner />
        </div>

        {related.length ? (
          <section aria-labelledby="related-title" className="mt-20">
            <h2 id="related-title" className="section-title mb-10 text-[clamp(1.5rem,2.4vw,2rem)]">
              Keep reading
            </h2>
            <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}

export default function ResourceDetailPage({ params }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourceContent params={params} />
    </Suspense>
  );
}
