import FeatureGrid from '../../../../src/components/verticals/FeatureGrid';
import InsightsSection from '../../../../src/components/verticals/InsightsSection';
import PaymentsSection from '../../../../src/components/verticals/PaymentsSection';
import ShowcaseSection from '../../../../src/components/verticals/ShowcaseSection';
import TrustSection from '../../../../src/components/verticals/TrustSection';
import VerticalHero from '../../../../src/components/verticals/VerticalHero';

export default function VerticalPage() {
  return (
    <>
      <VerticalHero />
      <ShowcaseSection />
      <TrustSection />
      <FeatureGrid />
      <InsightsSection />
      <PaymentsSection />
    </>
  );
}
