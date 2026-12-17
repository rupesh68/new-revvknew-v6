import Link from 'next/link';
import { getAllResources, TYPES } from './resource';
import { ResourceSearch } from './ResourceSearch';
import { Pagination } from './Pagination';
import { FeaturedResource, ResourceCard } from './ResourceCard';
import { PAGE_SIZE, TYPE_DESCRIPTIONS, TYPE_LABELS, buildHref } from './utils';

const matches = (r, q) => {
  const haystack = [r.title, r.excerpt, ...(r.tags ?? []), r.author?.name]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
};

/**
 * type: one of TYPES, or null for all resources.
 * searchParams: the (awaited) page search params — { q, page }.
 */
export async function ResourceListing({ type = null, searchParams = {} }) {
  const q = typeof searchParams.q === 'string' ? searchParams.q.trim().slice(0, 100) : '';
  const requestedPage = Number.parseInt(
    typeof searchParams.page === 'string' ? searchParams.page : '1',
    10,
  );

  const all = await getAllResources(type);
  const filtered = q ? all.filter((r) => matches(r, q)) : all;

  // Feature the newest resource only when not searching
  const hasFeatured = !q && filtered.length > 1;
  const featured = hasFeatured ? filtered[0] : null;
  const list = hasFeatured ? filtered.slice(1) : filtered;

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const page = Number.isFinite(requestedPage)
    ? Math.min(Math.max(requestedPage, 1), totalPages)
    : 1;
  const items = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const tabs = [
    { value: null, label: 'All' },
    ...TYPES.map((t) => ({ value: t, label: TYPE_LABELS[t] ?? t })),
  ];

  const title = type ? (TYPE_LABELS[type] ?? type) : 'Resources';
  const lead = type
    ? TYPE_DESCRIPTIONS[type]
    : 'Guides, case studies, research and whitepapers to help you grow, written by the people doing the work.';

  return (
    <main className="content-container section-padding">
      <header className="section-head max-w-3xl">
        <h1 className="section-title">{title}</h1>
        <p className="section-lead">{lead}</p>
      </header>

      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <nav
          aria-label="Resource type"
          className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 md:pb-0"
        >
          {tabs.map((tab) => {
            const active = tab.value === type;
            return (
              <Link
                key={tab.label}
                href={buildHref({ type: tab.value, q })}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-foreground text-background'
                    : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <ResourceSearch />
      </div>

      {q ? (
        <p className="mb-8 text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'result' : 'results'} for{' '}
          <span className="font-medium text-foreground">{q}</span>
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <div className="grid place-items-center gap-3 rounded-4xl bg-muted px-6 py-20 text-center">
          <h2 className="card-title">No resources found</h2>
          <p className="card-text max-w-sm">
            Try a different keyword, or clear your search to see everything in this section.
          </p>
          <Link
            href={buildHref({ type })}
            className="mt-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Clear search
          </Link>
        </div>
      ) : (
        <>
          {featured && page === 1 ? (
            <div className="mb-14">
              <FeaturedResource resource={featured} />
            </div>
          ) : null}

          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>

          <Pagination page={page} totalPages={totalPages} type={type} q={q} />
        </>
      )}
    </main>
  );
}
