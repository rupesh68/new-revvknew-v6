import { CtaBanner } from '@/components/home/CtaBanner';
// import AssetsSection from '@/components/mediakit/AssetsSection';
// import BrandSection from '@/components/mediakit/BrandSection';
import { HeroSection } from '@/components/mediakit/HeroSection';
// import PressSection from '@/components/mediakit/PressSection';
import { StatsSection } from '@/components/mediakit/StatsSection';

export default async function MediaKitPage() {
  return (
    <>
      <HeroSection />
      {/* <HeroSection data={t.raw('hero')} />
      <StatsSection data={t.raw('stats')} />
      <AssetsSection data={t.raw('assets')} />
      <BrandSection data={t.raw('brand')} />
      <PressSection data={t.raw('press')} /> */}
      <StatsSection />
      <CtaBanner />
    </>
  );
}
