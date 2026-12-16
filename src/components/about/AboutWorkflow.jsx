'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import SectionHeader from './SectionHeader';

export default function AboutWorkflow({ data }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );

    stepRefs.current.forEach((step) => step && observer.observe(step));
    return () => observer.disconnect();
  }, [data.steps]);

  return (
    <section
      id="workflow"
      aria-labelledby="about-workflow-title"
      className="section-padding scroll-mt-24 bg-muted/50 text-foreground"
    >
      <div className="content-container">
        <SectionHeader
          id="about-workflow-title"
          eyebrow={data.eyebrow}
          title={data.title}
          description={data.description}
        />

        <div className="lg:grid lg:grid-cols-2 lg:gap-14">
          <ol className="space-y-10 lg:space-y-0">
            {data.steps.map((step, i) => (
              <li
                key={step.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                className="lg:flex lg:min-h-[70vh] lg:items-center"
              >
                <div
                  className={cn('transition-opacity duration-500', active !== i && 'lg:opacity-35')}
                >
                  <div className="relative mb-5 aspect-4/3 overflow-hidden rounded-xl bg-muted lg:hidden">
                    <Image
                      src={step.image}
                      alt={step.image_alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>

                  <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                    {i + 1}
                  </span>
                  <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{step.title}</h3>
                  <p className="card-text mt-3 max-w-md">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div aria-hidden="true" className="hidden lg:block">
            <div className="sticky top-[15vh] h-[70vh]">
              <div className="relative top-1/2 aspect-4/3 max-h-full w-full -translate-y-1/2 overflow-hidden rounded-xl border border-border bg-muted">
                {data.steps.map((step, i) => (
                  <Image
                    key={step.image}
                    src={step.image}
                    alt=""
                    fill
                    sizes="50vw"
                    className={cn(
                      'object-cover transition-opacity duration-500 motion-reduce:transition-none',
                      active === i ? 'opacity-100' : 'opacity-0',
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
