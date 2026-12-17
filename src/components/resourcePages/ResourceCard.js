import Link from 'next/link';
import { TYPE_LABELS, formatDate, initials } from './utils';

function Author({ author, date, size = 'md' }) {
  if (!author) return <span className="text-sm text-muted-foreground">{date}</span>;
  const dim = size === 'lg' ? 'size-10' : 'size-8';

  return (
    <div className="flex items-center gap-3">
      {author.avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={author.avatarUrl} alt="" className={`${dim} rounded-full object-cover`} />
      ) : (
        <span
          className={`${dim} grid place-items-center rounded-full bg-accent text-xs font-medium text-accent-foreground`}
        >
          {initials(author.name)}
        </span>
      )}
      <div className="min-w-0 text-sm leading-tight">
        <p className="truncate font-medium text-foreground">{author.name}</p>
        <p className="text-muted-foreground">{date}</p>
      </div>
    </div>
  );
}

export function FeaturedResource({ resource }) {
  return (
    <Link
      href={resource.href}
      className="group grid overflow-hidden rounded-4xl bg-accent/50 transition-colors hover:bg-accent/80 md:grid-cols-[1.15fr_1fr]"
    >
      <div className="relative aspect-16/10 overflow-hidden md:aspect-auto md:min-h-88">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resource.imageUrl}
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col justify-center gap-5 p-7 sm:p-10">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          {/* <span className="rounded-full bg-background px-3 py-1 font-medium text-accent-foreground">
            {TYPE_LABELS[resource.type] ?? resource.type}
          </span> */}
          <span>{resource.readingTime} min read</span>
        </div>

        <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.15] font-medium tracking-tight text-balance text-foreground">
          {resource.title}
        </h2>

        <p className="card-text line-clamp-3">{resource.excerpt}</p>

        <Author author={resource.author} date={formatDate(resource.publishedAt)} size="lg" />
      </div>
    </Link>
  );
}

export function ResourceCard({ resource }) {
  return (
    <Link href={resource.href} className="group flex flex-col gap-4">
      <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resource.imageUrl}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-500"
        />
        {/* <span className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
          {TYPE_LABELS[resource.type] ?? resource.type}
        </span> */}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-1">
        <p className="text-sm text-muted-foreground">{resource.readingTime} min read</p>
        <h3 className="card-title line-clamp-2 transition-colors group-hover:text-primary">
          {resource.title}
        </h3>
        <p className="card-text line-clamp-2">{resource.excerpt}</p>
      </div>

      <div className="px-1">
        <Author author={resource.author} date={formatDate(resource.publishedAt)} />
      </div>
    </Link>
  );
}
