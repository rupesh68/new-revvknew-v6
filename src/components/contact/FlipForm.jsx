'use client';

import { IconCalendarEvent } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import BookCall, { getCalendlySrc } from './BookCall';
import ContactForm from './ContactForm';

const face =
  'col-start-1 row-start-1 min-w-0 rounded-xl bg-card p-6 text-card-foreground shadow-xl backface-hidden sm:p-10';

export default function FlipForm() {
  const t = useTranslations('Contact.flip');
  const [flipped, setFlipped] = useState(false);
  const [calendarSrc, setCalendarSrc] = useState('');

  const openCalendar = () => {
    setCalendarSrc((src) => src || getCalendlySrc());
    setFlipped(true);
  };

  return (
    <div className="perspective-[1600px]">
      <div
        className={`grid transition-transform duration-600 ease-out transform-3d motion-reduce:transition-none ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        <div className={face} inert={flipped}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('title')}</h2>
              <p className="mt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t('eyebrow')}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<IconCalendarEvent size={16} stroke={1.75} aria-hidden="true" />}
              onClick={openCalendar}
            >
              {t('bookCall')}
            </Button>
          </div>
          <ContactForm />
        </div>

        <div className={`${face} rotate-y-180`} inert={!flipped}>
          <BookCall src={calendarSrc} onBack={() => setFlipped(false)} />
        </div>
      </div>
    </div>
  );
}
