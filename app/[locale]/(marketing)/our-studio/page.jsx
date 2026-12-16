import { getTranslations } from 'next-intl/server';
import {
  AboutIntro,
  AboutNumbers,
  AboutPrinciples,
  AboutResults,
  AboutServices,
  AboutWorkflow,
  NetworkSection,
} from '@/components/about';
import { CtaBanner } from '@/components/home/CtaBanner';

export default async function AboutPage() {
  const t = await getTranslations('About');

  return (
    <main>
      <AboutIntro data={t.raw('intro')} />
      <AboutNumbers data={t.raw('numbers')} />
      <AboutServices data={t.raw('services')} />
      <AboutPrinciples data={t.raw('principles')} />
      <AboutWorkflow data={t.raw('workflow')} />
      <AboutResults data={t.raw('results')} />
      <NetworkSection data={t.raw('network')} />
      <CtaBanner />
    </main>
  );
}
