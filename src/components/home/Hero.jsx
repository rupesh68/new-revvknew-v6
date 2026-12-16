'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { IconArrowRight, IconCirclePlay, IconCircleStop } from '@tabler/icons-react';
import { Button } from '../ui/Button';

const STAT_KEYS = ['bookedMeetings', 'replyRate', 'firstMeeting'];
const HEADLINE_BASE = 'max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance';
const NOOP_SUBSCRIBE = () => () => {};

function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function useHydrated() {
  return useSyncExternalStore(
    NOOP_SUBSCRIBE,
    () => true,
    () => false,
  );
}

function useVideoToggle(autoPlay) {
  const [el, setEl] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const userPaused = useRef(!autoPlay);

  useEffect(() => {
    userPaused.current = !autoPlay;
  }, [autoPlay]);

  const attachVideo = useCallback((node) => {
    setEl(node);
    if (!node) {
      setPlaying(false);
      setReady(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => {});
    } else {
      userPaused.current = true;
      el.pause();
    }
  }, [el]);

  useEffect(() => {
    if (!el) return;

    const isActuallyPlaying = !el.paused && !el.ended && el.readyState >= 3;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPlaying(isActuallyPlaying);
    setReady(isActuallyPlaying);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current && el.paused) {
            el.play().catch(() => {});
          }
        } else if (!el.paused) {
          el.pause();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [el]);

  const events = useMemo(
    () => ({
      onLoadedData: () => {
        if (el && !el.paused && el.readyState >= 3) setReady(true);
      },
      onCanPlay: () => {
        if (el && !el.paused && el.readyState >= 3) setReady(true);
      },
      onPlay: () => setPlaying(true),
      onPlaying: () => {
        setPlaying(true);
        setReady(true);
      },
      onPause: () => setPlaying(false),
      onEnded: () => setPlaying(false),
    }),
    [el],
  );

  return { attachVideo, playing, ready, toggle, events };
}

function useScrollProgressFallback(sectionRef, enabled) {
  useEffect(() => {
    if (!enabled) return;
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()')) return;
    const el = sectionRef.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const range = el.offsetHeight - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sectionRef, enabled]);
}

function PlayToggle({ playing, onToggle, className = '' }) {
  const t = useTranslations('Home.Hero');

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? t('pauseVideoLabel') : t('playVideoLabel')}
      className={`absolute z-30 inline-flex size-14 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${className}`}
    >
      {playing ? (
        <IconCircleStop stroke={1.25} className="size-10" aria-hidden="true" />
      ) : (
        <IconCirclePlay stroke={1.25} className="size-10" aria-hidden="true" />
      )}
    </button>
  );
}

function Stats({ className = '' }) {
  const t = useTranslations('Home.Hero');

  return (
    <dl className={`flex items-start gap-8 ${className}`}>
      {STAT_KEYS.map((key) => (
        <div key={key} className="grid gap-1">
          <dt className="order-2 text-xs text-muted-foreground">{t(`stats.${key}.label`)}</dt>
          <dd className="text-2xl leading-none font-medium tracking-tight text-foreground">
            {t(`stats.${key}.value`)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function HeroMedia({
  enabled,
  autoPlay,
  videoSrc,
  posterSrc,
  attachVideo,
  events,
  playing,
  ready,
  wrapperClass = '',
  videoClass = '',
}) {
  const showVideo = Boolean(enabled && videoSrc && playing && ready);

  return (
    <div className={`absolute inset-0 ${wrapperClass}`}>
      <Image
        src={posterSrc}
        alt=""
        fill
        priority
        sizes="(max-width: 1280px) 100vw, 1280px"
        className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
          showVideo ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      />
      {enabled && videoSrc && (
        <video
          ref={attachVideo}
          onLoadedData={events.onLoadedData}
          onCanPlay={events.onCanPlay}
          onPlay={events.onPlay}
          onPause={events.onPause}
          onPlaying={events.onPlaying}
          onEnded={events.onEnded}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
            showVideo ? 'opacity-100' : 'opacity-0'
          } ${videoClass}`}
          src={videoSrc}
          poster={posterSrc}
          autoPlay={autoPlay}
          loop
          muted
          playsInline
          preload={autoPlay ? 'auto' : 'metadata'}
        />
      )}
    </div>
  );
}

function HeroCopy({ onVideo = false }) {
  const t = useTranslations('Home.Hero');
  const primaryHref = t.raw('primaryCtaHref') ?? '#contact';
  const secondaryHref = t.raw('secondaryCtaHref') ?? '#work';

  return (
    <div className="grid max-w-[50ch] gap-5">
      <p
        className={`text-base leading-relaxed md:text-lg ${
          onVideo ? 'text-white/85' : 'text-muted-foreground'
        }`}
      >
        {t('copy')}
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button
          as={Link}
          href={primaryHref}
          size="xl"
          pill
          shiny
          rightIcon={<IconArrowRight stroke={2} />}
          iconMotion="arrow"
        >
          {t('primaryCta')}
        </Button>

        <Button
          as={Link}
          href={secondaryHref}
          variant="link"
          className={
            onVideo
              ? 'text-white decoration-white/50 hover:decoration-white'
              : 'text-foreground decoration-foreground/30 hover:decoration-primary'
          }
        >
          {t('secondaryCta')}
        </Button>
      </div>
    </div>
  );
}

function StaticHero({ reduced, enabled, videoSrc, posterSrc }) {
  const t = useTranslations('Home.Hero');
  const { attachVideo, playing, ready, toggle, events } = useVideoToggle(!reduced);

  return (
    <section
      id="hero-section"
      className="content-container section-padding motion-reduce:block sm:hidden"
    >
      <h1 className={`${HEADLINE_BASE} text-[clamp(30px,9vw,56px)]`}>{t('headline')}</h1>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-xl">
        <HeroMedia
          enabled={enabled}
          autoPlay={!reduced}
          videoSrc={videoSrc}
          posterSrc={posterSrc}
          attachVideo={attachVideo}
          events={events}
          playing={playing}
          ready={ready}
        />
        {enabled && (
          <PlayToggle
            playing={playing}
            onToggle={toggle}
            className="right-3 bottom-3 sm:right-5 sm:bottom-5"
          />
        )}
      </div>

      <div className="mt-6">
        <HeroCopy />
      </div>

      <Stats className="mt-10 justify-between pt-6" />
    </section>
  );
}

function PinnedHero({ enabled, videoSrc, posterSrc }) {
  const t = useTranslations('Home.Hero');
  const sectionRef = useRef(null);
  const { attachVideo, playing, ready, toggle, events } = useVideoToggle(true);

  useScrollProgressFallback(sectionRef, enabled);

  return (
    <section
      id="hero-pinned"
      ref={sectionRef}
      className="hero-pinned relative hidden h-[160svh] motion-reduce:hidden sm:block"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="content-container h-full">
          <div className="relative h-full">
            <div className="hero-head absolute inset-x-0 top-[max(2rem,6svh)] z-20 flex items-end justify-between gap-10 will-change-[transform,opacity]">
              <h1 className={`${HEADLINE_BASE} text-[min(4vw,7svh,3.75rem)]`}>{t('headline')}</h1>
              <Stats className="hidden pb-2 lg:flex" />
            </div>
          </div>
        </div>

        <div className="hero-frame absolute inset-0 z-10 overflow-hidden will-change-[clip-path]">
          <HeroMedia
            enabled={enabled}
            autoPlay
            videoSrc={videoSrc}
            posterSrc={posterSrc}
            attachVideo={attachVideo}
            events={events}
            playing={playing}
            ready={ready}
            wrapperClass="hero-video pointer-events-none transform-gpu will-change-transform"
          />

          <div className="absolute inset-0 bg-black/15" />
          <div className="hero-shade absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />

          <div className="hero-content content-container absolute inset-x-0 bottom-0 grid gap-4 pb-[calc(var(--gap)+var(--pad)+0.75rem)] text-white will-change-[transform,opacity]">
            <p aria-hidden="true" className={`${HEADLINE_BASE} text-[clamp(28px,4vw,60px)]`}>
              {t('headline')}
            </p>
            <HeroCopy onVideo />
          </div>
        </div>

        {enabled && <PlayToggle playing={playing} onToggle={toggle} className="hero-play" />}
      </div>
    </section>
  );
}

export function Hero() {
  const t = useTranslations('Home.Hero');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const isWide = useMediaQuery('(min-width: 640px)');
  const hydrated = useHydrated();

  const videoSrc = t.raw('videoSrc') ?? '/home/hero.mp4';
  const posterSrc = t.raw('posterSrc') ?? '/home/hero-banner.webp';

  const pinnedOn = hydrated && isWide && !reduced;
  const staticOn = hydrated && (!isWide || reduced);

  return (
    <>
      <StaticHero reduced={reduced} enabled={staticOn} videoSrc={videoSrc} posterSrc={posterSrc} />
      <PinnedHero enabled={pinnedOn} videoSrc={videoSrc} posterSrc={posterSrc} />
    </>
  );
}
