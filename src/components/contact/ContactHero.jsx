import Image from 'next/image';

import { AUDIENCE, AVATARS } from './contact-data';

export default function ContactHero() {
  return (
    <header className="flex h-120 flex-col justify-center text-secondary-foreground lg:h-136">
      <h1 className="text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.06] tracking-tight">
        Seeing is believing.
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed opacity-90 sm:text-lg">
        We&rsquo;d love to show you a demo in action. Get specific use cases, personalized pricing,
        and answers to all your questions.
      </p>

      <p className="mt-12 text-xs font-medium tracking-widest uppercase">
        Built for creativity, loved for efficiency
      </p>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex -space-x-2.5" aria-hidden="true">
          {AVATARS.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full border-2 border-primary object-cover"
            />
          ))}
        </div>
        <p className="text-sm leading-tight">
          <span className="block text-lg font-semibold tabular-nums">{AUDIENCE.value}</span>
          {AUDIENCE.label}
        </p>
      </div>
    </header>
  );
}
