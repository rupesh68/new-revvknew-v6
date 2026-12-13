import { IconArrowUpRight } from '@tabler/icons-react';
import { getMessages } from 'next-intl/server';
import Image from 'next/image';
import { Button } from '../ui/Button';

export async function CtaBanner() {
  const messages = await getMessages();
  const {
    desktopImage,
    mobileImage,
    title,
    text,
    ctaLabel,
    ctaHref = '#contact',
    avatarsAriaLabel,
    avatars = [],
    stat,
  } = messages.CtaBanner;

  const validAvatars = avatars.filter((item) => Boolean(item?.src));

  return (
    <section className="section-padding bg-background font-sans text-foreground">
      <div className="content-container">
        <div
          aria-labelledby="cta-banner-title"
          className="relative isolate min-h-136 overflow-hidden rounded-xl bg-primary text-primary-foreground shadow-md sm:min-h-152 md:min-h-96 lg:min-h-104"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-30 md:hidden">
            <Image
              src={mobileImage}
              alt=""
              fill
              priority
              sizes="(max-width: 767px) calc(100vw - 2rem), 0px"
              className="object-cover object-bottom contrast-[1.06] saturate-[1.12]"
            />
          </div>

          <div aria-hidden="true" className="absolute inset-0 -z-30 hidden md:block">
            <Image
              src={desktopImage}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) min(100vw, 1152px), 0px"
              className="object-cover object-right contrast-[1.06] saturate-[1.12]"
            />
          </div>

          <div className="relative flex min-h-136 flex-col justify-start px-5 pt-7 pb-64 sm:min-h-152 sm:px-8 sm:pt-10 sm:pb-72 md:min-h-96 md:justify-center md:py-10 md:pr-8 md:pl-10 lg:min-h-104 lg:p-12">
            <div className="max-w-xl md:max-w-[54%] lg:max-w-[52%]">
              <h2
                id="cta-banner-title"
                className="text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance text-primary-foreground"
              >
                {title}
              </h2>

              <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-pretty text-primary-foreground/85 sm:text-base md:text-lg">
                {text}
              </p>

              <div className="mt-7 flex flex-col items-stretch gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <Button
                  href={ctaHref}
                  variant="secondary"
                  size="lg"
                  shiny
                  iconMotion="external"
                  rightIcon={<IconArrowUpRight stroke={2} aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  {ctaLabel}
                </Button>

                <div className="hidden items-center gap-3 sm:flex">
                  {validAvatars.length > 0 && (
                    <div className="flex -space-x-2.5" role="img" aria-label={avatarsAriaLabel}>
                      {validAvatars.map((person) => (
                        <Image
                          key={person.src}
                          src={person.src}
                          alt={person.alt ?? ''}
                          width={40}
                          height={40}
                          sizes="40px"
                          className="size-9 rounded-full border-2 border-primary object-cover sm:size-10"
                        />
                      ))}
                    </div>
                  )}

                  {stat && (
                    <p className="text-xs leading-tight text-primary-foreground/85 sm:text-sm">
                      <span className="block text-base font-semibold text-primary-foreground tabular-nums sm:text-lg">
                        {stat.value}
                      </span>
                      {stat.label}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
