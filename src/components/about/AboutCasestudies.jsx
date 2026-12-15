'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { IconDeviceDesktop, IconLayoutDashboard, IconUsers } from '@tabler/icons-react';
import Image from 'next/image';

// Avoid SSR hydration issues by loading react-countup on the client.
const CountUp = dynamic(() => import('react-countup'), { ssr: false });

/** Hook: respects user's motion preferences */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !('matchMedia' in window)) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReduced(e.matches);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

/** Utility: parse a metric like "98%", "3.8x", "$1,200+", "1.5M", "€23.4k" */
function parseMetricValue(raw) {
  const value = (raw ?? '').toString().trim();
  const m = value.match(/^([^\d\-+]*?)\s*([\-+]?\d{1,3}(?:,\d{3})*(?:\.\d+)?)\s*([^\d\s]*)$/);
  if (!m) {
    return { prefix: '', end: 0, suffix: value, decimals: 0 };
  }
  const [, prefix, num, suffix] = m;
  const normalized = num.replace(/,/g, '');
  const end = parseFloat(normalized);
  const decimals = normalized.split('.')[1]?.length ?? 0;
  return {
    prefix: prefix ?? '',
    end: isNaN(end) ? 0 : end,
    suffix: suffix ?? '',
    decimals,
  };
}

/** Small component: one animated metric */
function MetricStat({ value, label, sub, duration = 1.6 }) {
  const reduceMotion = usePrefersReducedMotion();
  const { prefix, end, suffix, decimals } = parseMetricValue(value);

  return (
    <div className="flex flex-col gap-2 p-6 text-left">
      <p
        className="text-2xl font-medium tracking-tight text-primary sm:text-4xl"
        aria-label={`${label} ${value}`}
      >
        {prefix}
        {reduceMotion ? (
          <span>
            {end.toLocaleString(undefined, {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            })}
          </span>
        ) : (
          <CountUp
            end={end}
            decimals={decimals}
            duration={duration}
            separator=","
            enableScrollSpy
            scrollSpyOnce
          />
        )}
        {suffix}
      </p>
      <p className="text-left font-medium text-foreground">{label}</p>
      {sub ? <p className="text-left text-sm text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

export function AboutCasestudies() {
  const caseStudies = [
    {
      id: 1,
      headline: 'Unified Design System Workflow',
      quote:
        'With Ruixen UI, our design team finally works in sync. Components are reusable, consistent, and we ship new features 40% faster.',
      name: 'Aarav Mehta',
      role: 'Frontend Engineer',
      image: '/home/section_3/stripped-compressed-pink-themed-corporate-training-seminar.webp',
      icon: IconDeviceDesktop,
      metrics: [
        { value: '40%', label: 'Faster Delivery', sub: 'Feature shipping speed' },
        { value: '95%', label: 'Developer Satisfaction', sub: 'Based on internal survey' },
      ],
    },
    {
      id: 2,
      headline: 'Intuitive Dashboard Experience',
      quote:
        'Ruixen UI gave us a unified dashboard experience. Our ops team reduced time spent on context switching and improved clarity across all projects.',
      name: 'Sophia Patel',
      role: 'Operations Manager',
      image: '/home/section_3/stripped-compressed-pink-themed-corporate-training-seminar.webp',
      icon: IconLayoutDashboard,
      metrics: [
        { value: '3.5x', label: 'Efficiency Gain', sub: 'Across workflows' },
        { value: '70%', label: 'Reduced Errors', sub: 'In daily reporting' },
      ],
    },
    {
      id: 3,
      headline: 'Seamless Team Collaboration',
      quote:
        'The collaborative features in Ruixen UI changed the way our team communicates. Everything is more transparent, and onboarding is seamless.',
      name: 'David Liu',
      role: 'Team Lead',
      image: '/home/section_3/stripped-compressed-pink-themed-corporate-training-seminar.webp',
      icon: IconUsers,
      metrics: [
        { value: '2x', label: 'Faster Onboarding', sub: 'For new hires' },
        { value: '88%', label: 'Collaboration Boost', sub: 'Teamwide adoption' },
      ],
    },
  ];

  return (
    <section
      className="section-padding bg-background font-sans text-foreground"
      aria-labelledby="case-studies-heading"
    >
      <div className="content-container">
        {/* Header */}
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <p className="section-eyebrow">Case Studies</p>
          <h2 id="case-studies-heading" className="section-title">
            Real results with Ruixen UI
          </h2>
          <p className="section-lead">
            From design systems to operations—Ruixen UI powers teams with speed, clarity, and
            consistency.
          </p>
        </div>

        {/* Cases */}
        <div className="mt-16 flex flex-col gap-16">
          {caseStudies.map((study, idx) => {
            const reversed = idx % 2 === 1;
            const Icon = study.icon;

            return (
              <div
                key={study.id}
                className="grid items-center gap-12 border-b border-border pb-12 lg:grid-cols-3 xl:gap-20"
              >
                {/* Left/Main: Image + Quote */}
                <div
                  className={[
                    'flex flex-col gap-8 text-left sm:flex-row lg:col-span-2 lg:border-r lg:border-border lg:pr-12 xl:pr-16',
                    reversed
                      ? 'lg:order-2 lg:border-r-0 lg:border-l lg:pr-0 lg:pl-12 xl:pl-16'
                      : '',
                  ].join(' ')}
                >
                  <Image
                    src={study.image}
                    alt={`${study.name} portrait`}
                    width={300}
                    height={400}
                    className="aspect-29/35 h-auto w-full max-w-60 rounded-(--radius-lg) object-cover ring-1 ring-border transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />

                  <figure className="flex flex-col justify-between gap-8 text-left">
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-2 text-accent-foreground">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent text-accent-foreground">
                          <Icon className="h-4 w-4" stroke={1.8} />
                        </span>
                        <h3 className="card-title">{study.headline}</h3>
                      </div>

                      <blockquote className="card-text">{study.quote}</blockquote>
                    </div>

                    <figcaption className="mt-4 flex items-center gap-6 text-left">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-base font-medium text-foreground">{study.name}</span>
                        <span className="text-sm text-muted-foreground">{study.role}</span>
                      </div>
                    </figcaption>
                  </figure>
                </div>

                {/* Right/Side: Metrics */}
                <div
                  className={[
                    'grid grid-cols-1 gap-6 self-center text-left',
                    reversed ? 'lg:order-1' : '',
                  ].join(' ')}
                >
                  {study.metrics.map((metric, i) => (
                    <MetricStat
                      key={`${study.id}-${i}`}
                      value={metric.value}
                      label={metric.label}
                      sub={metric.sub}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
