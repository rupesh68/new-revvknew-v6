'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

const TESTIMONIAL_COLUMNS = [
  [
    {
      key: 'enterprise',
      tone: 'card',
      size: 'lg',
      image:
        'https://cdn.21st.dev/assets/mirror/68/68c583189c0e1ce21e113c290c7052e2293db7036c14e54a632fb15290d9b8c4.jpg',
    },
    {
      key: 'publisher',
      tone: 'primary',
      size: 'sm',
      image:
        'https://cdn.21st.dev/assets/mirror/86/86a1c9c1309ca1d9fc99d59452c9c4a0f50ba192ddb264a3a0c76c4e78d7a405.jpg',
    },
  ],
  [
    {
      key: 'agency',
      tone: 'secondary',
      size: 'md',
      image:
        'https://cdn.21st.dev/assets/mirror/d7/d7ef0bb3c8517d3cb8bd73c054a87fcfbe86f836cff141a280a6431faa73847a.jpg',
    },
    {
      key: 'leadgen',
      tone: 'secondary',
      size: 'md',
      image:
        'https://cdn.21st.dev/assets/mirror/aa/aaff9c71c06802290840b09e412d9d7a92159d3182cb1fb0e88c216711d27e47.jpg',
    },
    {
      key: 'events',
      tone: 'secondary',
      size: 'md',
      image:
        'https://cdn.21st.dev/assets/mirror/34/34e73337944b73c8b25343cb5ff45ac43bb85358b64dc8d54f88769191d55253.jpg',
    },
  ],
  [
    {
      key: 'reporting',
      tone: 'primary',
      size: 'sm',
      image:
        'https://cdn.21st.dev/assets/mirror/5f/5fd63161d12eb2ed836aba11edd36efd6824e27b6a96151c1ee998a037b50f6d.jpg',
    },
    {
      key: 'partner',
      tone: 'card',
      size: 'lg',
      image:
        'https://cdn.21st.dev/assets/mirror/03/037ea54a1e1b16d4cb42b0ef3d87b27d6b39d3ced535afa3f97ef861753b6ea8.jpg',
    },
  ],
];

const TONES = {
  card: 'border-border bg-card text-card-foreground',
  primary: 'border-transparent bg-primary text-primary-foreground',
  secondary: 'border-transparent bg-secondary text-secondary-foreground',
};

const SIZES = {
  lg: 'flex-[6] lg:flex-[7]',
  md: 'flex-1',
  sm: 'flex-[4] lg:flex-[3]',
};

const gridBackdrop =
  '[background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]';

// true once the element has scrolled into view (and stays true)
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, shown];
}

function TestimonialCard({ item, index }) {
  const t = useTranslations('MediaKit.testimonials.items');
  const [ref, shown] = useInView();
  const name = t(`${item.key}.name`);
  const role = t(`${item.key}.role`);

  return (
    <figure
      ref={ref}
      style={{ transitionDelay: shown ? `${index * 100}ms` : '0ms' }}
      className={cn(
        'relative flex flex-col justify-end overflow-hidden rounded-lg border p-5',
        'transition-[opacity,translate,filter] duration-500 ease-out motion-reduce:transition-none',
        shown ? 'translate-y-0 opacity-100 blur-none' : '-translate-y-5 opacity-0 blur-md',
        TONES[item.tone],
        SIZES[item.size],
      )}
    >
      {item.tone === 'card' && (
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0', gridBackdrop)}
        />
      )}

      <blockquote className="relative text-sm leading-relaxed text-pretty sm:text-base">
        <p>&ldquo;{t(`${item.key}.quote`)}&rdquo;</p>
      </blockquote>

      <figcaption className="relative mt-5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-base font-semibold sm:text-lg">{name}</p>
          <p className="text-sm opacity-80">{role}</p>
        </div>
        <Image
          src={item.image}
          alt={`${name}, ${role}`}
          width={128}
          height={128}
          unoptimized
          className="size-14 shrink-0 rounded-full object-cover sm:size-16"
        />
      </figcaption>
    </figure>
  );
}

export function MediaTestimonials({ columns = TESTIMONIAL_COLUMNS, className }) {
  const t = useTranslations('MediaKit.testimonials');
  const titleId = useId();
  let index = 0;

  return (
    <section aria-labelledby={titleId} className={cn('section-padding', className)}>
      <div className="content-container">
        <header className="section-head mx-auto text-center">
          {/* <p className="section-eyebrow">{t('eyebrow')}</p> */}
          <h2 id={titleId} className="section-title">
            {t('title')}
          </h2>
          <p className="section-lead">{t('lead')}</p>
        </header>

        <div className="grid gap-3 lg:grid-cols-3">
          {columns.map((column, c) => (
            <div key={c} className="flex flex-col gap-3 md:flex-row lg:flex-col">
              {column.map((item) => (
                <TestimonialCard key={item.key} item={item} index={index++} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
