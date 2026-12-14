'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { IconArrowUpRight, IconCheck, IconDownload } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Button } from '../ui/Button';

const FREE_EMAIL_DOMAINS = [
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
  'aol.com',
];

const inputClass =
  'h-11 w-full rounded-md border border-border bg-background px-4 text-sm text-foreground ' +
  'placeholder:text-muted-foreground transition-[border-color,box-shadow] duration-150 ' +
  'focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 focus-visible:outline-none ' +
  'aria-[invalid=true]:border-destructive';

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5 text-left text-sm font-medium text-foreground">
      {label}
      {children}
      {error && (
        <span role="alert" className="text-xs font-normal text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}

function triggerDownload(url) {
  const a = document.createElement('a');
  a.href = url;
  a.download = '';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function DownloadGate({ downloadUrl, onSubmit }) {
  const formId = useId();
  const [step, setStep] = useState('cta'); // 'cta' | 'form' | 'done'
  const [values, setValues] = useState({ email: '', jobTitle: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const update = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const validate = () => {
    const next = {};
    const email = values.email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Enter a valid email address.';
    } else if (FREE_EMAIL_DOMAINS.includes(email.split('@')[1])) {
      next.email = 'Use your work email, for example name@company.com.';
    }
    if (values.jobTitle.trim().length < 2) {
      next.jobTitle = 'Enter your job title.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    setSubmitError('');
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit?.({ email: values.email.trim(), jobTitle: values.jobTitle.trim() });
      triggerDownload(downloadUrl);
      setStep('done');
    } catch {
      setSubmitError('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-30">
      <AnimatePresence mode="wait" initial={false}>
        {step === 'cta' && (
          <motion.div
            key="cta"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <button
              type="button"
              onClick={() => setStep('form')}
              className="group flex items-center rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <span className="rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors duration-500 ease-in-out group-hover:bg-secondary group-hover:text-secondary-foreground sm:text-base">
                Download media kit
              </span>
              <span className="relative -ml-px flex size-12 items-center justify-center overflow-hidden rounded-full bg-primary text-primary-foreground transition-colors duration-500 ease-in-out group-hover:bg-secondary group-hover:text-secondary-foreground sm:size-13">
                <IconArrowUpRight
                  aria-hidden="true"
                  className="absolute size-5 transition-transform duration-500 ease-in-out group-hover:translate-x-8 group-hover:-translate-y-8"
                />
                <IconArrowUpRight
                  aria-hidden="true"
                  className="absolute size-5 -translate-x-8 translate-y-8 transition-transform duration-500 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0"
                />
              </span>
            </button>
          </motion.div>
        )}

        {step === 'form' && (
          <motion.form
            key="form"
            id={formId}
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-full max-w-xl p-4 sm:p-5"
          >
            <p className="section-head mb-6">
              Tell us where to send updates. Your download starts right after.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Work email" error={errors.email}>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  autoFocus
                  required
                  placeholder="name@company.com"
                  value={values.email}
                  onChange={update('email')}
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass}
                />
              </Field>
              <Field label="Job title" error={errors.jobTitle}>
                <input
                  type="text"
                  name="jobTitle"
                  autoComplete="organization-title"
                  required
                  placeholder="Head of Partnerships"
                  value={values.jobTitle}
                  onChange={update('jobTitle')}
                  aria-invalid={Boolean(errors.jobTitle)}
                  className={inputClass}
                />
              </Field>
            </div>

            {submitError && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {submitError}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {/* <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                <IconDownload aria-hidden="true" className="size-4" />
                {submitting ? 'Preparing download' : 'Download media kit'}
              </button> */}

              <Button type="button" onClick={() => setStep('cta')} variant="destructive-outline">
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                variant="outline"
                leftIcon={<IconDownload stroke={2} />}
                iconMotion="download"
              >
                {submitting ? 'Preparing download' : 'Download media kit'}
              </Button>

              {/* <button
                type="button"
                onClick={() => setStep('cta')}
                className="h-11 rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                Cancel
              </button> */}
            </div>
          </motion.form>
        )}

        {step === 'done' && (
          <motion.div
            key="done"
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="flex w-full max-w-xl items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5"
          >
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <IconCheck aria-hidden="true" className="size-3.5 stroke-3" />
            </span>
            <div className="text-left text-sm">
              <p className="font-medium text-foreground">Your media kit is downloading.</p>
              <p className="mt-1 text-muted-foreground">
                Nothing happened?{' '}
                <button
                  type="button"
                  onClick={() => triggerDownload(downloadUrl)}
                  className="font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  Download again
                </button>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function HeroSection({
  avatars = [], // [{ src, alt }]
  teamsCount = '15,000+',
  downloadUrl = '/downloads/media-kit.pdf',
  onSubmit, // async ({ email, jobTitle }) => void, send to your CRM / API route here
}) {
  const validAvatars = avatars.filter((a) => a?.src);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="download"
        className="relative w-full overflow-hidden bg-background text-foreground"
      >
        <div className="grid grid-cols-1 md:min-h-screen md:grid-cols-12">
          <div className="relative h-94 w-full md:col-span-6 md:h-auto">
            <Image
              alt=""
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover object-center"
              height={1080}
              width={1920}
              src="/media-kit/Gemini_Generated_Image_a5si1na5si1na5si.png"
            />
          </div>

          <div className="flex w-full items-center px-6 pt-8 pb-12 md:col-span-6 md:py-20 md:pr-10 md:pl-12 lg:pl-16">
            <div className="w-full max-w-2xl space-y-6">
              <h1 className="font-kanturmuy text-4xl font-normal tracking-tighter text-balance md:text-6xl lg:text-7xl">
                Everything you need to feature our work
              </h1>

              <p className="section-lead max-w-xl">
                Logos, brand guidelines, audience data and project highlights for press, partners
                and event teams.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                {validAvatars.length > 0 && (
                  <div className="flex -space-x-2.5" role="img" aria-label="Team members">
                    {validAvatars.map((person) => (
                      <Image
                        key={person.src}
                        src={person.src}
                        alt={person.alt ?? ''}
                        width={40}
                        height={40}
                        sizes="40px"
                        className="size-9 rounded-full border-2 border-background object-cover sm:size-10"
                      />
                    ))}
                  </div>
                )}
                <div className={cn('flex flex-col text-sm', validAvatars.length === 0 && 'pl-0')}>
                  <span className="text-base font-medium sm:text-lg">{teamsCount}</span>
                  <span className="text-muted-foreground">Teams connected</span>
                </div>
              </div>

              <DownloadGate downloadUrl={downloadUrl} onSubmit={onSubmit} />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
