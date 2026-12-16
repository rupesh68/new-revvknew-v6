import { IconExternalLink } from '@tabler/icons-react';
import Image from 'next/image';
import { cn } from '@/lib/cn';
import SectionHeader from './SectionHeader';

function PartnerCard({ item, cta, featured }) {
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-6 rounded-xl border border-border bg-muted p-6 transition-colors hover:bg-accent has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-primary sm:p-8',
        featured && 'lg:grid lg:grid-cols-2 lg:items-center lg:gap-12',
      )}
    >
      <div className="flex h-full flex-col items-start gap-4">
        <span className="text-lg font-semibold tracking-tight">{item.company}</span>

        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
          {item.tags}
        </p>

        <h3
          className={cn(
            'font-medium tracking-tight text-balance',
            featured ? 'text-3xl sm:text-4xl' : 'text-2xl',
          )}
        >
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="outline-none after:absolute after:inset-0"
          >
            {item.title}
          </a>
        </h3>

        <p className="card-text">{item.subtitle}</p>

        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-primary">
          {cta}
          <IconExternalLink size={16} stroke={2} aria-hidden="true" />
        </span>
      </div>

      <div
        className={cn(
          'relative aspect-4/3 overflow-hidden rounded-lg bg-background',
          !featured && 'order-first',
        )}
      >
        <Image
          src={item.image}
          alt=""
          fill
          sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 768px) 50vw, 100vw'}
          className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
        />
      </div>
    </article>
  );
}

/** Partners / featured work grid (formerly NetworkSection). */
export default function AboutPartners({ data }) {
  return (
    <section
      aria-labelledby="about-partners-title"
      className="section-padding bg-muted/50 text-foreground"
    >
      <div className="content-container">
        <SectionHeader
          id="about-partners-title"
          eyebrow={data.eyebrow}
          title={data.title}
          description={data.description}
        />

        <ul className="grid gap-4 md:grid-cols-2">
          {data.platforms.map((item, i) => (
            <li key={item.company} className={cn(i === 0 && 'md:col-span-2')}>
              <PartnerCard item={item} cta={data.cta} featured={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
