'use client';

import React, { memo, useId, useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '../src/lib/cn';

const ACCENTS = [
  '#a3e635', // lime
  '#3b82f6', // blue
  '#f97316', // orange
  '#10b981', // emerald
  '#a855f7', // purple
  '#06b6d4', // cyan
  '#f43f5e', // rose
  '#f59e0b', // amber
];

const EASE = [0.16, 1, 0.3, 1];

const DEFAULT_SERVICE_ITEMS = [
  {
    id: 'identities',
    indexLabel: '1',
    category: '(Identities)',
    headline: 'Creating motion identities that are compelling and distinct.',
    description:
      'We craft motion identities that embody the core and character of brands. Each identity is created with intention—to be distinct, differentiated, compelling and scalable into broader systems.',
    image: { src: '/images/services/identities.jpg', alt: 'Motion identity showcase' },
  },
  {
    id: 'systems',
    indexLabel: '2',
    category: '(Systems)',
    headline: 'Building motion systems that scale your identity.',
    description:
      'We build motion systems that scale harmoniously across formats, teams, and touchpoints, ensuring consistency through detailed guidelines and toolkits.',
    image: { src: '/images/services/systems.jpg', alt: 'Motion system grid' },
  },
  {
    id: 'guidelines',
    indexLabel: '2',
    category: '(Guidelines)',
    headline: 'Developing motion guidelines that ensure consistency and excellence.',
    description:
      'We develop best practices and documentation that empower internal and external teams to ensure the identity is consistent and output at the highest of standards.',
    image: { src: '/images/services/guidelines.jpg', alt: 'Motion guidelines document' },
  },
  {
    id: 'toolkits',
    indexLabel: '4',
    category: '(Toolkits)',
    headline: 'Delivering production-ready motion toolkits for product teams.',
    description:
      'We translate motion principles into reusable code tokens, easing curves, and component libraries—bridging design and engineering without friction.',
    image: { src: '/images/services/toolkits.jpg', alt: 'Easing curve toolkit' },
  },
  {
    id: 'direction',
    indexLabel: '5',
    category: '(Direction)',
    headline: 'Directing launch films and kinetic moments that move audiences.',
    description:
      'We art-direct flagship brand films, product reveals, and interactive web moments built to capture attention and elevate every launch.',
    image: { src: '/images/services/direction.jpg', alt: 'Brand film frame' },
  },
];

const reveal = (prefersReducedMotion, from, delay = 0, duration = 0.65) => ({
  initial: prefersReducedMotion ? false : { opacity: 0, ...from },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration, delay, ease: EASE },
});

const StickyServiceCard = memo(function StickyServiceCard({
  item,
  index,
  total,
  dim,
  prefersReducedMotion,
}) {
  const cardRef = useRef(null);
  const headingId = useId();
  const isLast = index === total - 1;
  const accent = item.accent ?? ACCENTS[index % ACCENTS.length];
  const shouldDim = dim && !prefersReducedMotion && !isLast;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  // One transform set per card, no per-card spring (cheaper on scroll).
  const overlayOpacity = useTransform(scrollYProgress, [0.08, 0.88], [0, shouldDim ? 0.55 : 0]);
  const scale = useTransform(scrollYProgress, [0.08, 0.92], [1, shouldDim ? 0.97 : 1]);
  const y = useTransform(scrollYProgress, [0.08, 0.92], [0, shouldDim ? -14 : 0]);

  return (
    <li ref={cardRef} className="sticky top-0 list-none" style={{ zIndex: index + 1 }}>
      <motion.article
        aria-labelledby={headingId}
        style={{
          scale,
          y,
          transformOrigin: 'top center',
          '--card-accent': accent,
        }}
        className={cn(
          'relative w-full overflow-hidden border-t border-border bg-card text-card-foreground will-change-transform',
          index > 0 && 'shadow-[0_-14px_40px_rgba(0,0,0,0.12)]',
        )}
      >
        {/* Accent glow, one layer, adapts to light/dark via color-mix */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(75% 85% at 87% 14%, color-mix(in oklab, var(--card-accent) 22%, transparent) 0%, transparent 100%)',
          }}
        />

        {/* Dim overlay (no backdrop-blur: it's expensive while scrolling) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-background"
        />

        <div className="content-container relative z-10 grid grid-cols-1 gap-y-6 pt-8 pb-16 sm:pt-10 sm:pb-24 md:grid-cols-12 md:gap-x-6">
          {/* Big number */}
          <div className="overflow-hidden md:col-span-3">
            <motion.span
              {...reveal(prefersReducedMotion, { y: '45%' }, 0, 0.72)}
              aria-hidden="true"
              className="block text-[4.5rem] leading-[0.84] font-medium tracking-[-0.05em] tabular-nums select-none sm:text-[6.5rem] lg:text-[8.75rem]"
            >
              {item.indexLabel ?? String(index + 1)}
            </motion.span>
          </div>

          {/* Category badge */}
          <div className="md:col-span-2 md:pt-1">
            <motion.span
              {...reveal(prefersReducedMotion, { y: 12 }, 0.05, 0.55)}
              className="tag gap-1.5 backdrop-blur-xs"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--card-accent)' }}
              />
              {item.category}
            </motion.span>
          </div>

          {/* Content */}
          <div className="flex flex-col md:col-span-7">
            <motion.h3
              id={headingId}
              {...reveal(prefersReducedMotion, { y: 20 }, 0.08, 0.7)}
              className="max-w-[560px] text-[1.625rem] leading-[1.08] font-medium tracking-[-0.03em] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
            >
              {item.headline}
            </motion.h3>

            {/* Image replaces the old animated preview */}
            <motion.figure
              {...reveal(prefersReducedMotion, { y: 18 }, 0.12, 0.7)}
              className="group relative my-8 aspect-video w-full max-w-md overflow-hidden rounded-xl border border-border bg-muted shadow-lg"
            >
              <Image
                src={item.image.src}
                alt={item.image.alt ?? item.headline}
                fill
                sizes="(min-width: 1024px) 448px, (min-width: 640px) 60vw, 90vw"
                priority={index === 0}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
            </motion.figure>

            <motion.p
              {...reveal(prefersReducedMotion, { y: 14 }, 0.18, 0.62)}
              className="card-text max-w-[500px] !text-[13px] sm:!text-sm"
            >
              {item.description}
            </motion.p>
          </div>
        </div>
      </motion.article>
    </li>
  );
});

export const AboutSticky = React.forwardRef(function StickyServicesStack(
  {
    sectionLabel = '(Services)',
    sectionIntro = 'From core brand foundations to cross-functional moments.',
    ctaLabel = "Let's work together",
    ctaHref = '#contact',
    onCtaClick,
    items = DEFAULT_SERVICE_ITEMS,
    cardCount,
    enableStackDimming = true,
    className,
    ...rest
  },
  ref,
) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const titleId = useId();
  const localRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: localRef,
    offset: ['start start', 'end end'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  const base = items.length > 0 ? items : DEFAULT_SERVICE_ITEMS;
  const count =
    typeof cardCount === 'number' && Number.isFinite(cardCount)
      ? Math.max(1, Math.min(base.length, Math.round(cardCount)))
      : base.length;
  const visible = base.slice(0, count);

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <section
      ref={setRefs}
      aria-labelledby={titleId}
      className={cn(
        'relative w-full bg-background font-sans text-foreground antialiased',
        className,
      )}
      {...rest}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="sticky top-0 z-50 h-[2px] w-full origin-left bg-gradient-to-r from-primary via-cyan-400 to-purple-500 opacity-80"
        />
      )}

      <header className="content-container grid grid-cols-1 gap-y-4 pt-10 pb-14 sm:pt-12 sm:pb-20 md:grid-cols-12 md:items-start md:gap-x-6">
        <div className="md:col-span-5">
          <h2 id={titleId} className="text-sm font-medium tracking-[-0.01em] text-muted-foreground">
            {sectionLabel}
          </h2>
        </div>

        <p className="max-w-[260px] text-sm leading-[1.38] font-medium tracking-[-0.01em] md:col-span-4">
          {sectionIntro}
        </p>

        <div className="md:col-span-3 md:flex md:justify-end">
          {ctaLabel && (
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { x: 2 }}
              href={ctaHref}
              onClick={onCtaClick}
              className="inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 text-sm font-medium tracking-[-0.01em] transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <span>{ctaLabel}</span>
              <span aria-hidden="true">↗</span>
            </motion.a>
          )}
        </div>
      </header>

      <ol className="relative m-0 flex flex-col p-0">
        {visible.map((item, i) => (
          <StickyServiceCard
            key={item.id}
            item={item}
            index={i}
            total={visible.length}
            dim={enableStackDimming}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </ol>
    </section>
  );
});

export default AboutSticky;
