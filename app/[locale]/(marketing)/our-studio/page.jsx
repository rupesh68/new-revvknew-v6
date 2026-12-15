import { getTranslations } from 'next-intl/server';

import HeroSection from '@/components/about/HeroSection';
import ImpactSection from '@/components/about/ImpactSection';
import NetworkSection from '@/components/about/NetworkSection';
import ProcessSection from '@/components/about/ProcessSection';
import { CtaBanner } from '@/components/home/CtaBanner';
import { AboutCasestudies } from '@/components/about/AboutCasestudies';
import { AboutCarousel } from '../../../../src/components/about/AboutCarousel';
import { ToolWheelDemo } from '../../../../src/components/about/AboutTwoWheel';
import { AboutFeature } from '../../../../src/components/about/AboutFeature';

export default async function AboutPage() {
  const t = await getTranslations('About');

  return (
    <>
      <HeroSection data={t.raw('hero')} />
      <ImpactSection data={t.raw('impact')} />
      <ToolWheelDemo />
      <AboutFeature />
      <ProcessSection data={t.raw('process')} />
      <NetworkSection data={t.raw('network')} />
      <AboutCasestudies />
      <AboutCarousel />

      <CtaBanner />
    </>
  );
}
// https://21st.dev/community/components/s/carousel?preview=%2F%40louisstudios%2Fcomponents%2Ftool-wheel
