'use client';

import { memo, useId, useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useTranslations } from 'next-intl';
import { IconExternalLink } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Button } from '../ui/Button';

const ACCENTS = [
  'var(--primary)',
  '#3b82f6',
  '#f97316',
  '#10b981',
  '#a855f7',
  '#06b6d4',
  '#f43f5e',
  '#f59e0b',
];

const EASE = [0.16, 1, 0.3, 1];

const reveal = (reduced, from, delay = 0, duration = 0.6) => ({
  initial: reduced ? false : { opacity: 0, x: 0, y: 0, ...from },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration, delay, ease: EASE },
});

const getImageProps = (image, fallbackAlt) => {
  if (!image) return null;
  if (typeof image === 'string') return { src: image, alt: fallbackAlt };
  if (!image.src) return null;
  return { src: image.src, alt: image.alt ?? fallbackAlt };
};

const pad = (n) => String(n).padStart(2, '0');

const ServiceCard = memo(function ServiceCard({ item, index, total, progress, dim, reduced }) {
  const headingId = useId();
  const accent = item.accent ?? ACCENTS[index % ACCENTS.length];
  const media = getImageProps(item.image, item.headline);

  const animateStack = dim && !reduced && index < total - 1;
  const start = index / total;
  const targetScale = animateStack ? 1 - (total - 1 - index) * 0.03 : 1;

  // Card shrinks and dims as the cards after it slide over it.
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const overlayOpacity = useTransform(progress, [start, 1], [0, animateStack ? 0.55 : 0]);

  return (
    <li
      className="sticky list-none"
      style={{ top: `calc(var(--stack-top) + ${index} * var(--stack-step))` }}
    >
      <motion.article
        aria-labelledby={headingId}
        style={{ scale, transformOrigin: 'top center', '--card-accent': accent }}
        className="relative min-h-128 w-full overflow-hidden rounded-t-xl border border-b-0 border-border bg-card text-card-foreground shadow-lg will-change-transform sm:min-h-144"
      >
        {/* accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 80% at 88% 8%, color-mix(in oklab, var(--card-accent) 20%, transparent) 0%, transparent 100%)',
          }}
        />
        {/* accent hairline */}
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, var(--card-accent), color-mix(in oklab, var(--card-accent) 0%, transparent) 70%)',
          }}
        /> */}

        {/* stack depth overlay */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-background"
        />

        <div className="content-container relative z-10 grid grid-cols-1 gap-y-6 pt-8 pb-14 sm:pt-10 sm:pb-20 md:grid-cols-12 md:items-start md:gap-x-6">
          {/* Index */}
          <div className="overflow-hidden md:col-span-3">
            <motion.span
              {...reveal(reduced, { y: '35%' }, 0, 0.65)}
              aria-hidden="true"
              className="block text-[4rem] leading-[0.86] font-medium tracking-tighter tabular-nums select-none sm:text-[6rem] lg:text-[8rem]"
              style={{ color: 'color-mix(in oklab, var(--card-accent) 40%, var(--foreground))' }}
            >
              {pad(item.indexLabel ?? index + 1)}
            </motion.span>
          </div>

          {/* Category + counter */}
          <div className="flex items-center gap-3 md:col-span-2 md:flex-col md:items-start md:pt-1.5">
            {/* <motion.span {...reveal(reduced, { y: 10 }, 0.05, 0.5)} className="tag gap-2">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--card-accent)' }}
              />
              <span>{item.category}</span>
            </motion.span> */}
            {/* <span
              aria-hidden="true"
              className="text-xs font-medium tracking-wide text-muted-foreground tabular-nums"
            >
              {pad(index + 1)} / {pad(total)}
            </span> */}
          </div>

          {/* Content */}
          <div className="flex flex-col md:col-span-7">
            <motion.h3
              id={headingId}
              {...reveal(reduced, { y: 18 }, 0.08, 0.65)}
              className="max-w-140 text-[1.625rem] leading-[1.1] font-medium tracking-tight text-balance text-card-foreground sm:text-[2.125rem] lg:text-[2.5rem]"
            >
              {item.headline}
            </motion.h3>

            <div className="mt-7 grid gap-6 lg:grid-cols-5 lg:items-start">
              {media && (
                <motion.figure
                  {...reveal(reduced, { y: 16 }, 0.12, 0.65)}
                  className="group relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted shadow-md lg:col-span-3"
                >
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 60vw, 90vw"
                    priority={index === 0}
                    className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none"
                  />
                </motion.figure>
              )}

              <motion.p
                {...reveal(reduced, { y: 12 }, 0.16, 0.58)}
                className={cn('card-text', media ? 'lg:col-span-2' : 'max-w-130 lg:col-span-5')}
              >
                {item.description}
              </motion.p>
            </div>
          </div>
        </div>
      </motion.article>
    </li>
  );
});

export function AboutServices({ cardCount, enableStackDimming = true, className, ...rest }) {
  const t = useTranslations('About.services');
  const reduced = Boolean(useReducedMotion());
  const titleId = useId();
  const listRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start start', 'end end'],
  });

  const rawItems = t.raw('items');
  const items = Array.isArray(rawItems) ? rawItems : [];
  const count =
    typeof cardCount === 'number' && Number.isFinite(cardCount)
      ? Math.max(0, Math.min(items.length, Math.round(cardCount)))
      : items.length;
  const visible = items.slice(0, count);

  const ctaLabel = t.has('cta_label') ? t('cta_label') : null;
  const ctaHref = t.has('cta_href') ? t('cta_href') : '#top';

  return (
    <section
      id="workflow"
      aria-labelledby={titleId}
      className={cn('relative w-full scroll-mt-20 bg-background text-foreground', className)}
      {...rest}
    >
      <header className="content-container section-padding grid grid-cols-1 gap-y-4 border-b border-border/70 md:grid-cols-12 md:items-start md:gap-x-6">
        <div className="md:col-span-5">
          <h2 id={titleId} className="section-eyebrow">
            {t('label')}
          </h2>
        </div>

        <p className="card-text max-w-72 font-medium text-foreground md:col-span-4">{t('intro')}</p>

        <div className="md:col-span-3 md:flex md:justify-end">
          {ctaLabel && (
            <Button
              as="a"
              href={ctaHref}
              variant="outline"
              rightIcon={<IconExternalLink stroke={2} aria-hidden="true" />}
              iconMotion="external"
            >
              {ctaLabel}
            </Button>
          )}
        </div>
      </header>

      <ol
        ref={listRef}
        className="relative m-0 flex flex-col p-0 pt-6 [--stack-step:0.5rem] [--stack-top:--spacing(16)] sm:pt-10 sm:[--stack-step:0.875rem] sm:[--stack-top:--spacing(20)]"
      >
        {visible.map((item, i) => (
          <ServiceCard
            key={item.id ?? `${i}-${item.headline}`}
            item={item}
            index={i}
            total={visible.length}
            progress={scrollYProgress}
            dim={enableStackDimming}
            reduced={reduced}
          />
        ))}
      </ol>
    </section>
  );
}
