import Link from 'next/link';

import { SECURITY_FEATURES, STATS } from './contact-data';

const link = 'font-medium text-foreground underline underline-offset-4 hover:text-primary';

export default function ContactInfo() {
  return (
    <div className="space-y-12">
      <dl className="grid grid-cols-3 gap-3 sm:gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse justify-end rounded-lg bg-muted/50 p-4"
          >
            <dt className="mt-1.5 text-[11px] tracking-wider text-muted-foreground uppercase">
              {stat.label}
            </dt>
            <dd className="text-2xl tracking-tight sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div>
        <h2 className="text-xs font-medium tracking-widest text-primary uppercase">Security</h2>
        <ul className="mt-5 space-y-3.5">
          {SECURITY_FEATURES.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-center gap-3 text-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Icon size={17} stroke={1.75} aria-hidden="true" />
              </span>
              <p>
                <strong className="font-semibold">{title}</strong>{' '}
                <span className="text-muted-foreground">{description}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-muted-foreground">
        Existing customer or support question?{' '}
        <Link href="/support" className={link}>
          Support
        </Link>
        <span className="mx-2">&middot;</span>
        Just exploring?{' '}
        <Link href="/docs" className={link}>
          Docs
        </Link>
      </p>
    </div>
  );
}
