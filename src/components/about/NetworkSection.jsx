import { IconExternalLink } from '@tabler/icons-react';
import Image from 'next/image';
import SectionHeader from './SectionHeader';
import { useTranslations } from 'next-intl';

function PlatformCard({ item, cta, featured }) {
  return (
    <article
      className={`group relative flex h-full flex-col gap-6 rounded-xl bg-muted p-6 transition-colors hover:bg-accent has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-primary sm:p-8 ${
        featured ? 'lg:grid lg:grid-cols-2 lg:items-center lg:gap-12' : ''
      }`}
    >
      <div className="flex h-full flex-col items-start gap-4">
        <Image
          src={`/logo/media-property-light/${item.logo}`}
          alt={item.company}
          width={128}
          height={32}
          loading="lazy"
          className="block h-10 w-auto dark:hidden"
        />

        <Image
          src={`/logo/media-property-dark/${item.logo}`}
          alt=""
          aria-hidden="true"
          width={128}
          height={32}
          loading="lazy"
          className="hidden h-10 w-auto dark:block"
        />

        <p className="mt-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
          {item.tags}
        </p>
        <h3
          className={`font-medium tracking-tight text-balance ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}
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
        <p className="text-muted-foreground">{item.subtitle}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-medium text-primary">
          {cta}
          <IconExternalLink size={16} stroke={2} aria-hidden="true" />
        </span>
      </div>

      {featured && item.image && (
        <div className="relative aspect-4/3 overflow-hidden rounded-lg bg-background">
          <Image
            src={item.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
          />
        </div>
      )}
    </article>
  );
}

export function NetworkSection() {
  const t = useTranslations('About.network');
  const rawPlatforms = t.raw('platforms');
  const platforms = Array.isArray(rawPlatforms) ? rawPlatforms : [];
  const cta = t('cta');

  return (
    <section aria-labelledby="network-title" className="content-container section-padding">
      <SectionHeader
        id="network-title"
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {platforms.map((item, i) => (
          <li key={item.company} className={i === 0 ? 'md:col-span-2' : ''}>
            <PlatformCard item={item} cta={cta} featured={i === 0} />
          </li>
        ))}
      </ul>
    </section>
  );
}
