import Image from 'next/image';

const PILL_IMAGES = ['/home/cta/avatar-1.jpg', '/home/cta/avatar-2.jpg'];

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

export default function ImpactSection({ data }) {
  return (
    <section aria-labelledby="impact-title" className="section-padding bg-muted/50">
      <div className="content-container text-center">
        <p className="mb-5 text-xs font-semibold tracking-widest text-primary uppercase">
          {data.eyebrow}
        </p>
        <h2
          id="impact-title"
          className="mx-auto max-w-5xl text-2xl leading-snug font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl lg:leading-tight"
        >
          <TextWithPill text={data.title_1} src={PILL_IMAGES[0]} />
          <TextWithPill text={data.title_2} src={PILL_IMAGES[1]} />
          {data.title_3}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
          {data.description}
        </p>

        <dl className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {data.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse rounded-xl bg-card p-5 sm:p-8">
              <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-primary sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {data.testimonials.length > 0 && (
          <ul className="mt-4 grid gap-4 text-left md:grid-cols-2">
            {data.testimonials.map((item) => (
              <li key={item.name}>
                <figure className="h-full rounded-xl bg-card p-6 sm:p-8">
                  <blockquote className="text-base leading-relaxed">“{item.quote}”</blockquote>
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
