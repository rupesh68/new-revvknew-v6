import Link from 'next/link';

/**
 * Bottom-of-article banner. Pass props to swap the campaign,
 * e.g. <AdBanner title="…" cta="Start free trial" href="/signup" />
 */
export function AdBanner({
  title = 'Turn more readers into qualified leads',
  description = 'See how teams use Acme to run campaigns that fill the pipeline, then book a walkthrough built around your goals.',
  cta = 'Book a demo',
  href = '/contact',
  imageUrl = 'https://picsum.photos/seed/adbanner/900/700',
}) {
  return (
    <aside
      aria-label="Sponsored"
      className="overflow-hidden rounded-4xl bg-primary text-primary-foreground"
    >
      <div className="grid md:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col items-start justify-center gap-5 p-8 sm:p-12">
          <span className="rounded-full bg-primary-foreground/15 px-3 py-1 text-xs font-medium">
            Ad
          </span>
          <h2 className="text-[clamp(1.5rem,2.8vw,2.375rem)] leading-[1.12] font-medium tracking-tight text-balance">
            {title}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            {description}
          </p>
          <Link
            href={href}
            className="mt-1 rounded-full bg-primary-foreground px-6 py-3 text-sm font-medium text-primary transition-opacity hover:opacity-90"
          >
            {cta}
          </Link>
        </div>

        <div className="relative hidden min-h-64 md:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </aside>
  );
}
