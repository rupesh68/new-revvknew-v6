'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { IconArrowLeft, IconHome } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

const ENTER =
  'animate-in fade-in slide-in-from-bottom-4 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] fill-mode-both motion-reduce:animate-none';

export default function NotFound() {
  const t = useTranslations('NotFound');
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push('/');
    }
  };

  return (
    <main
      data-slot="not-found-page"
      className="section-padding flex min-h-svh items-center justify-center bg-background text-foreground"
    >
      <div className="content-container max-w-2xl">
        <div className="flex flex-col items-start gap-5">
          <span
            className={`${ENTER} inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium tracking-[0.14em] text-primary uppercase`}
          >
            {t('code')}
          </span>

          <h1
            className={`${ENTER} text-4xl leading-[1.08] font-medium tracking-tight text-foreground [animation-delay:60ms] sm:text-5xl md:text-6xl`}
          >
            {t('title')}
          </h1>

          <p
            className={`${ENTER} max-w-md text-base leading-relaxed text-muted-foreground [animation-delay:120ms] sm:text-lg`}
          >
            {t('body')}
          </p>

          <div
            className={`${ENTER} mt-2 flex flex-wrap items-center gap-3 [animation-delay:180ms]`}
          >
            <Button
              as={Link}
              href="/"
              variant="default"
              size="lg"
              shiny
              leftIcon={<IconHome stroke={2} />}
            >
              {t('home')}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              leftIcon={<IconArrowLeft stroke={2} />}
              iconMotion="back"
              onClick={handleBack}
            >
              {t('back')}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
