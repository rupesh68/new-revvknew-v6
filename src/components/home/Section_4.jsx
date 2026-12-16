'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import CountUp from 'react-countup';
import { cn } from '@/lib/cn';
import CountUpValue from '../ui/CountUpValue';

const METRIC_KEYS = [
  'qualifiedLeads',
  'campaignsOnSchedule',
  'returnOnSpend',
  'industriesServed',
  'mediaProperties',
];

const VARIANTS = {
  featured: {
    card: 'bg-primary text-primary-foreground min-h-80 p-8 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-10 lg:col-span-5 lg:min-h-full',
    value: 'text-6xl sm:text-7xl',
    label: 'max-w-xs text-lg text-primary-foreground sm:text-xl',
    note: 'mt-2 max-w-xs text-sm text-primary-foreground/70',
  },
  default: {
    card: 'bg-card text-card-foreground border border-border min-h-60 p-7 shadow-sm hover:border-primary/40 hover:shadow-md sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-foreground sm:text-lg',
    note: 'mt-1.5 text-sm text-muted-foreground',
    glow: 'bg-primary/10 group-hover:bg-primary/20',
    bar: true,
  },
  dark: {
    card: 'bg-foreground text-background min-h-60 p-7 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-background sm:text-lg',
    note: 'mt-1.5 text-sm text-background/60',
    glow: 'bg-primary/30 group-hover:bg-primary/45',
  },
};

/* ---------- hooks (replace motion/react) ---------- */

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduce;
}

// inView = latched true after first intersect, onScreen = live value
function useSectionVisibility(ref) {
  const [state, setState] = useState({ inView: false, onScreen: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState({ inView: true, onScreen: true });
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        setState((prev) => ({
          inView: prev.inView || entry.isIntersecting,
          onScreen: entry.isIntersecting,
        }));
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);

  return state;
}

const useUid = () => useId().replace(/[^a-zA-Z0-9_-]/g, '');

/* ---------- SVG visuals (styled by section-4.css) ---------- */

const VISUAL_BOX =
  'pointer-events-none absolute top-5 right-5 size-24 sm:top-6 sm:right-6 sm:size-28';

const svData = (play, loop) => ({
  'data-play': String(!!play),
  'data-loop': String(!!loop),
});

function GrowthSparkline({ play, loop }) {
  const id = useUid();
  const line = 'M0 128 C 40 124, 70 104, 110 102 S 170 84, 210 70 S 280 60, 310 40 S 370 12, 400 8';
  const nodes = [
    [110, 102],
    [210, 70],
    [310, 40],
  ];

  return (
    <svg
      viewBox="0 0 400 150"
      className="sv h-auto w-full overflow-visible"
      aria-hidden="true"
      fill="none"
      {...svData(play, loop)}
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.4" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g>
        {[30, 70, 110].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.14" />
        ))}
      </g>

      <g className="sv-spark-area">
        <path d={`${line} L400 150 L0 150 Z`} fill={`url(#${id}-fill)`} />
      </g>

      <path
        className="sv-spark-line"
        d={line}
        pathLength="1"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      <g>
        {nodes.map(([x, y], i) => (
          <circle
            key={x}
            className="sv-spark-node sv-fb"
            style={{ '--i': i }}
            cx={x}
            cy={y}
            r="4"
            fill="currentColor"
          />
        ))}
      </g>

      <circle className="sv-spark-pulse sv-fb" cx="400" cy="8" r="5" fill="currentColor" />
      <circle className="sv-spark-dot sv-fb" cx="400" cy="8" r="5" fill="currentColor" />
    </svg>
  );
}

function MetricRing({ play, loop, percent = 85 }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn('sv', VISUAL_BOX)}
      aria-hidden="true"
      fill="none"
      {...svData(play, loop)}
    >
      <circle cx="60" cy="60" r="48" stroke="currentColor" strokeOpacity="0.12" strokeWidth="10" />
      <g transform="rotate(-90 60 60)">
        <circle
          className="sv-ring-arc"
          style={{ '--offset': 100 - percent }}
          cx="60"
          cy="60"
          r="48"
          pathLength="100"
          stroke="var(--primary)"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function RisingBars({ play, loop }) {
  const bars = [
    { x: 7, h: 14, o: 0.35 },
    { x: 20, h: 24, o: 0.6 },
    { x: 33, h: 34, o: 1 },
  ];

  return (
    <svg
      viewBox="0 0 48 48"
      className={cn('sv', VISUAL_BOX)}
      aria-hidden="true"
      fill="none"
      {...svData(play, loop)}
    >
      <line
        x1="4"
        x2="44"
        y1="44.5"
        y2="44.5"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {bars.map((b, i) => (
        <rect
          key={b.x}
          className="sv-bar"
          style={{ '--i': i }}
          x={b.x}
          y={43 - b.h}
          width="8"
          height={b.h}
          rx="2"
          fill="var(--primary)"
          fillOpacity={b.o}
        />
      ))}
    </svg>
  );
}

function NetworkPulse({ play, loop, variant = 'globe' }) {
  const isGlobe = variant === 'globe';
  const sonar = isGlobe ? 'sv-sonar-globe' : 'sv-sonar-nodes';

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('sv', VISUAL_BOX)}
      aria-hidden="true"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      {...svData(play, loop)}
    >
      <g stroke="var(--primary)">
        <circle
          className={cn('sv-sonar sv-sonar-1 sv-fb', sonar)}
          cx="32"
          cy="32"
          r={isGlobe ? 16 : 6}
        />
        <circle
          className={cn('sv-sonar sv-sonar-2 sv-fb', sonar)}
          cx="32"
          cy="32"
          r={isGlobe ? 16 : 6}
        />
      </g>

      {isGlobe ? (
        <g stroke="currentColor">
          <circle cx="32" cy="32" r="16" />
          <ellipse cx="32" cy="32" rx="7" ry="16" />
          <path d="M16 32h32M18.2 24h27.6M18.2 40h27.6" />
        </g>
      ) : (
        <g stroke="currentColor">
          <path
            strokeOpacity="0.55"
            d="M32 32L12 16M32 32L52 14M32 32L54 44M32 32L30 56M32 32L10 42M54 44L30 56M12 16L10 42"
          />
          {[
            [12, 16],
            [52, 14],
            [54, 44],
            [30, 56],
            [10, 42],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="currentColor" stroke="none" />
          ))}
        </g>
      )}

      {!isGlobe && <circle cx="32" cy="32" r="5" fill="var(--primary)" stroke="none" />}
    </svg>
  );
}

const GlobePulse = (props) => <NetworkPulse variant="globe" {...props} />;
const NodesPulse = (props) => <NetworkPulse variant="nodes" {...props} />;

const VISUALS = [GrowthSparkline, MetricRing, RisingBars, GlobePulse, NodesPulse];

/* ---------- stat number (react-countup) ---------- */

function Stat({ to, suffix = '', reduce, className }) {
  const end = Number.isFinite(Number(to)) ? Number(to) : 0;

  return (
    <span className={cn('block leading-none font-medium tracking-tight tabular-nums', className)}>
      <span aria-hidden="true">
        <CountUp
          end={end}
          suffix={suffix}
          separator=","
          duration={reduce ? 0 : 1.8}
          enableScrollSpy
          scrollSpyOnce
        />
      </span>
      <span className="sr-only">
        {end.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
}

/* ---------- card ---------- */

function StatCard({ metric, index, variant = 'default', inView, loop, reduce }) {
  const v = VARIANTS[variant];
  const Visual = VISUALS[index];
  const isFeatured = variant === 'featured';

  return (
    <article
      data-in={inView ? 'true' : 'false'}
      style={{ '--i': index }}
      className={cn(
        's4-card group relative flex min-w-0 flex-col overflow-hidden rounded-xl transition-[translate,box-shadow,border-color] duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none',
        !isFeatured && 'justify-between',
        v.card,
      )}
    >
      {isFeatured ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 50% at 100% 0%, rgb(255 255 255 / 0.22), transparent 70%), radial-gradient(50% 40% at 0% 100%, rgb(0 0 0 / 0.18), transparent 70%)',
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl transition-colors duration-500',
            v.glow,
          )}
        />
      )}

      {!isFeatured && Visual && <Visual play={inView} loop={loop} />}

      <div className="relative z-10">
        {metric.tag && isFeatured && (
          <span className="mb-10 inline-block rounded-md bg-primary-foreground/15 px-3.5 py-1 text-xs font-medium tracking-wide uppercase">
            {metric.tag}
          </span>
        )}
        <CountUpValue
          value={`${metric.value}${metric.suffix}`}
          className={cn('block leading-none font-medium tracking-tight', v.value)}
        />

        {v.bar && <div className="mt-5 h-1.5 w-12 rounded-full bg-primary" />}
      </div>

      <div className="relative z-10 mt-6">
        <p className={cn('leading-snug font-medium', v.label)}>{metric.label}</p>
        {metric.note && <p className={v.note}>{metric.note}</p>}
      </div>

      {isFeatured && Visual && (
        <div className="relative z-10 mt-auto pt-10">
          <Visual play={inView} loop={loop} />
        </div>
      )}
    </article>
  );
}

/* ---------- section ---------- */

export function Section_4() {
  const t = useTranslations('Home.Section_4');
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const { inView, onScreen } = useSectionVisibility(sectionRef);
  const loop = onScreen && !reduce;

  const optional = (key) => (t.has(key) ? t.raw(key) : undefined);

  const metrics = METRIC_KEYS.map((key) => ({
    key,
    value: Number(t.raw(`metrics.${key}.value`)),
    suffix: optional(`metrics.${key}.suffix`) ?? '',
    label: t.raw(`metrics.${key}.label`),
    tag: optional(`metrics.${key}.tag`),
    note: optional(`metrics.${key}.note`),
  }));

  const [featured, ...rest] = metrics;
  const footnote = optional('footnote');

  return (
    <section
      id="impact"
      aria-labelledby="impact-title"
      ref={sectionRef}
      className="content-container section-padding overflow-x-clip bg-background text-foreground"
    >
      <div
        data-in={inView ? 'true' : 'false'}
        className="s4-head section-head flex max-w-none flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12"
      >
        <h2 id="impact-title" className="section-title lg:w-7/12">
          {t.raw('title')} <span className="text-primary">{t.raw('titleAccent')}</span>
        </h2>
        <p className="section-lead text-pretty lg:mt-0 lg:w-5/12 lg:border-l lg:border-border lg:pl-8">
          {t.raw('description')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <StatCard
          metric={featured}
          index={0}
          variant="featured"
          inView={inView}
          loop={loop}
          reduce={reduce}
        />

        <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {rest.map((metric, i, list) => (
            <StatCard
              key={metric.key}
              metric={metric}
              index={i + 1}
              variant={i === list.length - 1 ? 'dark' : 'default'}
              inView={inView}
              loop={loop}
              reduce={reduce}
            />
          ))}
        </div>
      </div>

      {/* {footnote && <p className="mt-8 text-sm text-muted-foreground">{footnote}</p>} */}
    </section>
  );
}
