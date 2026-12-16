import { IconArrowRight } from '@tabler/icons-react';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { featureData } from './vertical';

export default function FeatureGrid() {
  return (
    <section id="features" className="section-padding bg-muted/50">
      <div className="content-container">
        <div className="section-head mx-auto text-center">
          <p className="section-eyebrow">Features</p>
          <h2 className="section-title">Amazing features, built for getting paid.</h2>
          <p className="section-lead">
            Everything you need to invoice, collect, and understand your cash flow in one place.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureData.map(({ icon: Icon, heading, paragraph }) => (
            <Reveal key={heading} className="flex flex-col rounded-xl bg-card p-6">
              <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon stroke={1.75} className="size-6" aria-hidden="true" />
              </span>
              <h3 className="card-title">{heading}</h3>
              <p className="card-text mt-2 flex-1">{paragraph}</p>
              <Button
                as="a"
                href="/"
                variant="link"
                size="sm"
                className="mt-5 self-start"
                rightIcon={<IconArrowRight stroke={2} />}
                iconMotion="arrow"
              >
                Learn more
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
