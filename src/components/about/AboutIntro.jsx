import { IconArrowRight } from '@tabler/icons-react';
import Image from 'next/image';
import { Button } from '../ui/Button';

export default function AboutIntro({ data }) {
  return (
    <section
      aria-labelledby="about-intro-title"
      className="relative overflow-hidden bg-secondary text-secondary-foreground"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-radial-[at_90%_10%] from-primary/45 to-transparent to-60%"
      />

      <div className="content-container section-padding relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="section-eyebrow mb-4">{data.eyebrow}</p>
          <h1
            id="about-intro-title"
            className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-medium tracking-tight text-balance"
          >
            {data.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-secondary-foreground/75 sm:text-lg">
            {data.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              href={data.primary_href}
              size="lg"
              pill
              shiny
              rightIcon={<IconArrowRight stroke={2} aria-hidden="true" />}
              iconMotion="arrow"
            >
              {data.primary_label}
            </Button>
            <Button as="a" href={data.secondary_href} variant="white" size="lg" pill>
              {data.secondary_label}
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {data.pillars.map((pillar) => (
              <li
                key={pillar}
                className="rounded-full bg-secondary-foreground/10 px-4 py-1.5 text-xs font-medium"
              >
                {pillar}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-secondary-foreground/10">
          <Image
            src={data.image}
            alt={data.image_alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
