'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import DownloadGate from './DownloadGate';

export function HeroSection() {
  const t = useTranslations('MediaKit.hero');

  return (
    <section
      id="download"
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <div className="grid grid-cols-1 md:min-h-screen md:grid-cols-12">
        <div className="relative h-94 w-full md:col-span-6 md:h-auto">
          <Image
            alt=""
            sizes="(min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full rounded-r-4xl object-cover object-center"
            height={1080}
            width={1920}
            src="/media-kit/media-kit-hero.png"
          />
        </div>

        <div className="flex w-full items-center px-6 pt-8 pb-12 md:col-span-6 md:py-20 md:pr-10 md:pl-12 lg:pl-16">
          <div className="w-full max-w-2xl space-y-6">
            <h1 className="text-4xl font-normal tracking-tighter text-balance md:text-6xl lg:text-7xl">
              {t('title')}
            </h1>
            <p className="section-lead max-w-xl">{t('lead')}</p>
            <DownloadGate />
          </div>
        </div>
      </div>
    </section>
  );
}
