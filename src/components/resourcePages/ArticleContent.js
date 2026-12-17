import { getHeadings } from './utils';

function List({ data }) {
  const Tag = data.style === 'ordered' ? 'ol' : 'ul';
  const marker = data.style === 'ordered' ? 'list-decimal' : 'list-disc';
  return (
    <Tag
      className={`mt-5 space-y-2 pl-6 text-[1.0625rem] leading-8 text-foreground/85 marker:text-primary ${marker}`}
    >
      {(data.items ?? []).map((item, i) => (
        <li key={i} className="pl-1">
          {item}
        </li>
      ))}
    </Tag>
  );
}

function Block({ block, headingId }) {
  const { type, data = {} } = block;

  switch (type) {
    case 'heading': {
      const H = Number(data.level) >= 3 ? 'h3' : 'h2';
      return (
        <H
          id={headingId}
          className={
            H === 'h2'
              ? 'mt-14 scroll-mt-28 text-2xl leading-snug font-medium tracking-tight text-balance text-foreground sm:text-[1.75rem]'
              : 'mt-10 scroll-mt-28 text-xl leading-snug font-medium tracking-tight text-balance text-foreground'
          }
        >
          {data.text}
        </H>
      );
    }

    case 'paragraph':
      return <p className="mt-5 text-[1.0625rem] leading-8 text-foreground/85">{data.text}</p>;

    case 'image':
      return (
        <figure className="mt-9">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={data.url}
            alt={data.alt ?? ''}
            loading="lazy"
            className="w-full rounded-3xl bg-muted object-cover"
          />
          {data.caption ? (
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              {data.caption}
            </figcaption>
          ) : null}
        </figure>
      );

    case 'list':
      return <List data={data} />;

    case 'code':
      return (
        <div className="relative mt-8">
          {data.language ? (
            <span className="absolute top-3 right-4 text-xs text-secondary-foreground/60">
              {data.language}
            </span>
          ) : null}
          <pre className="overflow-x-auto rounded-3xl bg-secondary p-6 text-sm leading-relaxed text-secondary-foreground">
            <code>{data.code}</code>
          </pre>
        </div>
      );

    case 'quote':
      return (
        <blockquote className="mt-9 rounded-3xl bg-accent/50 p-7 sm:p-9">
          <p className="text-xl leading-relaxed font-medium text-balance text-foreground">
            {data.text}
          </p>
          {data.cite ? (
            <footer className="mt-4 text-sm text-muted-foreground">{data.cite}</footer>
          ) : null}
        </blockquote>
      );

    case 'callout':
      return (
        <aside className="mt-8 rounded-3xl bg-muted p-6 text-[1.0625rem] leading-8 text-foreground/85">
          {data.title ? <p className="mb-1 font-medium text-foreground">{data.title}</p> : null}
          {data.text}
        </aside>
      );

    case 'divider':
      return <hr className="my-12 h-px border-0 bg-muted" />;

    default:
      return null; // unknown block types are skipped, not crashed on
  }
}

export function ArticleContent({ content }) {
  if (!Array.isArray(content)) return null;
  const ids = new Map(getHeadings(content).map((h) => [h.blockId, h.id]));

  return (
    <div className="[&>*:first-child]:mt-0">
      {content.map((block) => (
        <Block key={block.id} block={block} headingId={ids.get(block.id)} />
      ))}
    </div>
  );
}
