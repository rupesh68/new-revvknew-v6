'use client';

import { IconArrowRight, IconCheck } from '@tabler/icons-react';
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
      setError(err.message || 'Could not send your message. Please try again.');
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      <Field id="firstName" label="First Name" required>
        <input
          {...bind('firstName', MAX.name)}
          required
          autoComplete="given-name"
          placeholder="Enter first name"
        />
      </Field>
      <Field id="lastName" label="Last Name" required>
        <input
          {...bind('lastName', MAX.name)}
          required
          autoComplete="family-name"
          placeholder="Enter last name"
        />
      </Field>
      <Field id="email" label="Email Address" required className="sm:col-span-2">
        <input
          {...bind('email', MAX.email)}
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
        />
      </Field>
      <Field id="companyName" label="Company Name">
        <input
          {...bind('companyName', MAX.work)}
          autoComplete="organization"
          placeholder="Company name"
        />
      </Field>
      <Field id="jobTitle" label="Job Title">
        <input
          {...bind('jobTitle', MAX.work)}
          autoComplete="organization-title"
          placeholder="e.g. VP of Demand Gen"
        />
      </Field>
      <Field id="phoneNumber" label="Phone Number" required className="sm:col-span-2">
        <PhoneField
          id="phoneNumber"
          value={values.phoneNumber}
          onChange={(phone) => set('phoneNumber', phone)}
        />
      </Field>
      <Field id="services" label="What do you need help with?" className="sm:col-span-2">
        <ServiceSelect value={values.services} onChange={(s) => set('services', s)} />
      </Field>
      <Field id="message" label="How Can We Help?" className="sm:col-span-2">
        <textarea
          {...bind('message', MAX.message)}
          rows={4}
          placeholder="Tell us about your goals, target audience, or timeline..."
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
        By submitting this form, you agree to our{' '}
        <Link href="/privacy" target="_blank" className="text-primary underline underline-offset-4">
          Privacy Policy
        </Link>
        .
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
              Thanks, we&rsquo;ll be in touch shortly.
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
          Send Message
        </Button>
      </div>
    </form>
  );
}
