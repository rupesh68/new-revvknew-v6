'use client';

import { IconArrowRight, IconCheck } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { MAX, parseContact } from '@/lib/contact';
import Field, { inputClass } from './Field';
import PhoneField from './PhoneField';
import ServiceSelect from './ServiceSelect';

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  companyName: '',
  jobTitle: '',
  phoneNumber: '',
  services: [],
  message: '',
  website: '',
};

export default function ContactForm() {
  const t = useTranslations('Contact.form');
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setStatus('idle');
  };

  const bind = (name, maxLength) => ({
    id: name,
    name,
    maxLength,
    value: values[name],
    onChange: (e) => set(name, e.target.value),
    className: inputClass,
    placeholder: t(`fields.${name}.placeholder`),
  });

  const submit = async (e) => {
    e.preventDefault();
    const check = parseContact(values);
    if (check.error) return setError(check.error);

    setStatus('sending');
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setValues(EMPTY);
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setError(err.message || t('genericError'));
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      <Field id="firstName" label={t('fields.firstName.label')} required>
        <input {...bind('firstName', MAX.name)} required autoComplete="given-name" />
      </Field>
      <Field id="lastName" label={t('fields.lastName.label')} required>
        <input {...bind('lastName', MAX.name)} required autoComplete="family-name" />
      </Field>
      <Field id="email" label={t('fields.email.label')} required className="sm:col-span-2">
        <input {...bind('email', MAX.email)} type="email" required autoComplete="email" />
      </Field>
      <Field id="companyName" label={t('fields.companyName.label')}>
        <input {...bind('companyName', MAX.work)} autoComplete="organization" />
      </Field>
      <Field id="jobTitle" label={t('fields.jobTitle.label')}>
        <input {...bind('jobTitle', MAX.work)} autoComplete="organization-title" />
      </Field>
      <Field
        id="phoneNumber"
        label={t('fields.phoneNumber.label')}
        required
        className="sm:col-span-2"
      >
        <PhoneField
          id="phoneNumber"
          value={values.phoneNumber}
          onChange={(phone) => set('phoneNumber', phone)}
        />
      </Field>
      <Field id="services" label={t('fields.services.label')} className="sm:col-span-2">
        <ServiceSelect value={values.services} onChange={(s) => set('services', s)} />
      </Field>
      <Field id="message" label={t('fields.message.label')} className="sm:col-span-2">
        <textarea
          {...bind('message', MAX.message)}
          rows={4}
          className={`${inputClass} h-auto resize-y py-3 leading-relaxed`}
        />
      </Field>

      <input
        name="website"
        value={values.website}
        onChange={(e) => set('website', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <p className="text-xs text-muted-foreground sm:col-span-2">
        {t.rich('consent', {
          privacy: (chunks) => (
            <Link
              href="/privacy"
              target="_blank"
              className="text-primary underline underline-offset-4"
            >
              {chunks}
            </Link>
          ),
        })}
      </p>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p
          role="status"
          className="flex min-h-5 items-center gap-1.5 text-sm font-medium text-primary"
        >
          {status === 'sent' && (
            <>
              <IconCheck size={16} stroke={2} aria-hidden="true" />
              {t('success')}
            </>
          )}
        </p>
        <Button
          type="submit"
          size="lg"
          shiny
          loading={status === 'sending'}
          rightIcon={<IconArrowRight size={16} stroke={2} aria-hidden="true" />}
          iconMotion="arrow"
          className="w-full sm:w-auto"
        >
          {t('submit')}
        </Button>
      </div>
    </form>
  );
}
