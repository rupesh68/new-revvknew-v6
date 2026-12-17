import Link from 'next/link';
import { buildHref, getPageWindow } from './utils';

const base =
  'grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm font-medium transition-colors';

export function Pagination({ page, totalPages, type, q }) {
  if (totalPages <= 1) return null;

  const href = (p) => buildHref({ type, q, page: p });
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <nav
      aria-label="Pagination"
      className="mt-14 flex flex-wrap items-center justify-center gap-1.5"
    >
      {prevDisabled ? (
        <span aria-disabled="true" className={`${base} px-4 text-muted-foreground/50`}>
          Previous
        </span>
      ) : (
        <Link
          href={href(page - 1)}
          rel="prev"
          className={`${base} px-4 text-foreground hover:bg-muted`}
        >
          Previous
        </Link>
      )}

      {getPageWindow(page, totalPages).map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className="px-1 text-muted-foreground">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={href(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`${base} ${
              p === page
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            {p}
          </Link>
        ),
      )}

      {nextDisabled ? (
        <span aria-disabled="true" className={`${base} px-4 text-muted-foreground/50`}>
          Next
        </span>
      ) : (
        <Link
          href={href(page + 1)}
          rel="next"
          className={`${base} px-4 text-foreground hover:bg-muted`}
        >
          Next
        </Link>
      )}
    </nav>
  );
}
