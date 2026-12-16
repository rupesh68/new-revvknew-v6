import Image from 'next/image';
import { IconQuote } from '@tabler/icons-react';
import CountUpValue from '../ui/CountUpValue';
import { Reveal } from '../ui/Reveal';
import { trustData } from './vertical';

export default function TrustSection() {
  return (
    <section id="product" className="section-padding">
      <div className="content-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure className="relative space-y-6 rounded-xl border border-border bg-accent p-8 sm:p-10">
              <IconQuote
                stroke={1.5}
                className="absolute top-6 right-6 size-12 text-primary/30"
                aria-hidden="true"
              />
              <div className="flex items-center gap-4">
                <div className="overflow-hidden rounded-full">
                  <Reveal effect="aperture">
                    <Image src="/verticals/user.png" alt={trustData.name} width={72} height={72} />
                  </Reveal>
                </div>
                <figcaption>
                  <p className="card-title">{trustData.name}</p>
                  <p className="card-text">{trustData.role}</p>
                </figcaption>
              </div>
              <blockquote className="text-xl leading-relaxed font-medium text-pretty text-accent-foreground sm:text-2xl">
                “{trustData.quote}”
              </blockquote>
            </figure>
          </Reveal>

          <div className="space-y-6 text-center lg:col-span-6 lg:text-start">
            <h2 className="section-title">{trustData.heading}</h2>
            <p className="section-lead">{trustData.lead}</p>

            <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6">
              {trustData.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <CountUpValue
                      value={s.value}
                      className="block text-2xl font-medium text-primary sm:text-3xl"
                    />
                    <span className="text-xs text-muted-foreground sm:text-sm">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            {/* <Button
              as="a"
              href="/"
              variant="soft"
              rightIcon={<IconArrowRight stroke={2} />}
              iconMotion="arrow"
            >
              Read customer stories
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
}
