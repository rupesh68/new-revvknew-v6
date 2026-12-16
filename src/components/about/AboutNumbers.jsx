import Image from 'next/image';
import CountUpValue from '../ui/CountUpValue';
import { useTranslations } from 'next-intl';

function PhotoPill({ src }) {
  return (
    <span className="relative mx-2 inline-block size-10 overflow-hidden rounded-full bg-accent align-middle sm:size-14">
      <Image src={src} alt="" fill sizes="56px" className="object-cover" />
    </span>
  );
}

function TextWithPill({ text, src }) {
  const words = text.split(' ');
  const last = words.pop();
  return (
    <>
      {words.join(' ')}{' '}
      <span className="whitespace-nowrap">
        {last}
        <PhotoPill src={src} />
      </span>{' '}
    </>
  );
}

export function AboutNumbers() {
  const t = useTranslations('About.numbers');
  const pillImages = t.raw('pill_images');
  const stats = t.raw('stats');
  const testimonials = t.raw('testimonials');

  return (
    <section
      aria-labelledby="about-numbers-title"
      className="section-padding bg-muted/50 text-foreground"
    >
      <div className="content-container text-center">
        <h2
          id="about-numbers-title"
          className="mx-auto max-w-5xl text-2xl leading-snug font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-tight"
        >
          <TextWithPill text={t('title_1')} src={pillImages[0]} />
          <TextWithPill text={t('title_2')} src={pillImages[1]} />
          {t('title_3')}
        </h2>

        <p className="section-lead mx-auto mt-6 max-w-2xl">{t('description')}</p>

        <dl className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse rounded-xl bg-card p-5 sm:p-8">
              <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-primary sm:text-5xl">
                <CountUpValue value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>

        {testimonials?.length > 0 && (
          <ul className="mt-4 grid gap-4 text-left md:grid-cols-2">
            {testimonials.map((item) => (
              <li key={item.name}>
                <figure className="h-full rounded-xl bg-card p-6 sm:p-8">
                  <blockquote className="card-text text-foreground!">“{item.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="block font-medium">{item.name}</span>
                    <span className="text-muted-foreground">{item.role}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
