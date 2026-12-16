import { AboutIntro } from '@/components/about/AboutIntro';
import { CtaBanner } from '@/components/home/CtaBanner';
import { AboutNumbers } from '@/components/about/AboutNumbers';
import { NetworkSection } from '@/components/about/NetworkSection';
import { AboutResults } from '@/components/about/AboutResults';
import { AboutPrinciples } from '@/components/about/AboutPrinciples';
import { AboutServices } from '@/components/about/AboutServices';

export default async function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutNumbers />
      <AboutServices />
      <AboutPrinciples />
      <AboutResults />
      <NetworkSection />
      <CtaBanner />
    </>
  );
}
