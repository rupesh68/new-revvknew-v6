'use client';

import React, { memo, useId, useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/cn';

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

const reveal = (reduced, from, delay = 0, duration = 0.65) => ({
  initial: reduced ? false : { opacity: 0, ...from },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration, delay, ease: EASE },
});

const ServiceCard = memo(function ServiceCard({ item, index, total, dim, reduced }) {
  const cardRef = useRef(null);
  const headingId = useId();
  const accent = item.accent ?? ACCENTS[index % ACCENTS.length];
  const shouldDim = dim && !reduced && index !== total - 1;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  const overlayOpacity = useTransform(scrollYProgress, [0.08, 0.88], [0, shouldDim ? 0.55 : 0]);
  const scale = useTransform(scrollYProgress, [0.08, 0.92], [1, shouldDim ? 0.97 : 1]);
  const y = useTransform(scrollYProgress, [0.08, 0.92], [0, shouldDim ? -14 : 0]);

  return (
    <li ref={cardRef} className="sticky top-0 list-none" style={{ zIndex: index + 1 }}>
      <motion.article
        aria-labelledby={headingId}
        style={{ scale, y, transformOrigin: 'top center', '--card-accent': accent }}
        className={cn(
          'relative w-full overflow-hidden border-t border-border bg-card text-card-foreground will-change-transform',
          index > 0 && 'shadow-[0_-14px_40px_rgba(0,0,0,0.12)]',
        )}
      >
        {/* Accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(75% 85% at 87% 14%, color-mix(in oklab, var(--card-accent) 22%, transparent) 0%, transparent 100%)',
          }}
        />

        {/* Dim overlay */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-background"
        />

        <div className="content-container relative z-10 grid grid-cols-1 gap-y-6 pt-8 pb-16 sm:pt-10 sm:pb-24 md:grid-cols-12 md:gap-x-6">
          <div className="overflow-hidden md:col-span-3">
            <motion.span
              {...reveal(reduced, { y: '45%' }, 0, 0.72)}
              aria-hidden="true"
              className="block text-[4.5rem] leading-[0.84] font-medium tracking-tighter tabular-nums select-none sm:text-[6.5rem] lg:text-[8.75rem]"
            >
              {item.indexLabel ?? String(index + 1)}
            </motion.span>
          </div>

          <div className="md:col-span-2 md:pt-1">
            <motion.span {...reveal(reduced, { y: 12 }, 0.05, 0.55)} className="tag gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--card-accent)' }}
              />
              {item.category}
            </motion.span>
          </div>

          <div className="flex flex-col md:col-span-7">
            <motion.h3
              id={headingId}
              {...reveal(reduced, { y: 20 }, 0.08, 0.7)}
              className="max-w-140 text-[1.625rem] leading-[1.08] font-medium tracking-[-0.03em] text-balance sm:text-[2.125rem] lg:text-[2.5rem]"
            >
              {item.headline}
            </motion.h3>

            <motion.figure
              {...reveal(reduced, { y: 18 }, 0.12, 0.7)}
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

            <motion.p {...reveal(reduced, { y: 14 }, 0.18, 0.62)} className="card-text max-w-125">
              {item.description}
            </motion.p>
          </div>
        </div>
      </motion.article>
    </li>
  );
});

/** Sticky stacking services list (formerly AboutSticky). */
const AboutServices = React.forwardRef(function AboutServices(
  { data, cardCount, enableStackDimming = true, className, ...rest },
  ref,
) {
  const reduced = Boolean(useReducedMotion());
  const titleId = useId();
  const localRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: localRef,
    offset: ['start start', 'end end'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });

  const count =
    typeof cardCount === 'number' && Number.isFinite(cardCount)
      ? Math.max(1, Math.min(data.items.length, Math.round(cardCount)))
      : data.items.length;
  const visible = data.items.slice(0, count);

  const setRefs = (node) => {
    localRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <section
      ref={setRefs}
      aria-labelledby={titleId}
      className={cn('relative w-full bg-background text-foreground', className)}
      {...rest}
    >
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="sticky top-0 z-50 h-0.5 w-full origin-left bg-linear-to-r from-primary via-cyan-400 to-purple-500 opacity-80"
        />
      )}

      <header className="content-container grid grid-cols-1 gap-y-4 pt-10 pb-14 sm:pt-12 sm:pb-20 md:grid-cols-12 md:items-start md:gap-x-6">
        <div className="md:col-span-5">
          <h2 id={titleId} className="text-sm font-medium tracking-[-0.01em] text-muted-foreground">
            {data.label}
          </h2>
        </div>

        <p className="max-w-65 text-sm leading-[1.38] font-medium tracking-[-0.01em] md:col-span-4">
          {data.intro}
        </p>

        <div className="md:col-span-3 md:flex md:justify-end">
          {data.cta_label && (
            <motion.a
              whileHover={reduced ? undefined : { x: 2 }}
              href={data.cta_href}
              className="inline-flex items-center gap-1.5 border-b border-foreground pb-0.5 text-sm font-medium tracking-[-0.01em] transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <span>{data.cta_label}</span>
              <span aria-hidden="true">↗</span>
            </motion.a>
          )}
        </div>
      </header>

      <ol className="relative m-0 flex flex-col p-0">
        {visible.map((item, i) => (
          <ServiceCard
            key={item.id}
            item={item}
            index={i}
            total={visible.length}
            dim={enableStackDimming}
            reduced={reduced}
          />
        ))}
      </ol>
    </section>
  );
});

export default AboutServices;
