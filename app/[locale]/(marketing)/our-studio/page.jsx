import { getTranslations } from 'next-intl/server';

import HeroSection from '@/components/about/HeroSection';
import ImpactSection from '@/components/about/ImpactSection';
import NetworkSection from '@/components/about/NetworkSection';
import ProcessSection from '@/components/about/ProcessSection';
import { CtaBanner } from '@/components/home/CtaBanner';

export default async function AboutPage() {
  const t = await getTranslations('About');

  return (
    <>
      <HeroSection data={t.raw('hero')} />
      <ImpactSection data={t.raw('impact')} />
      <ProcessSection data={t.raw('process')} />
      <NetworkSection data={t.raw('network')} />
      <CtaBanner />
    </>
  );
}
