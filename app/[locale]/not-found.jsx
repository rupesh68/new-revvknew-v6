'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { IconArrowLeft, IconHome } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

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
            className={`animate-in fade-in slide-in-from-bottom-4 fill-mode-both inline-flex items-center rounded-full bg-muted px-3 py-1 text-lg font-medium tracking-[0.14em] text-primary uppercase duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none`}
          >
            {t('code')}
          </span>

          <h1
            className={`animate-in fade-in slide-in-from-bottom-4 fill-mode-both text-4xl leading-[1.08] font-medium tracking-tight text-foreground duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [animation-delay:60ms] motion-reduce:animate-none sm:text-5xl md:text-6xl`}
          >
            {t('title')}
          </h1>

          <p
            className={`animate-in fade-in slide-in-from-bottom-4 fill-mode-both max-w-md text-base leading-relaxed text-muted-foreground duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [animation-delay:120ms] motion-reduce:animate-none sm:text-lg`}
          >
            {t('body')}
          </p>

          <div
            className={`animate-in fade-in slide-in-from-bottom-4 fill-mode-both mt-2 flex flex-wrap items-center gap-3 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [animation-delay:180ms] motion-reduce:animate-none`}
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
