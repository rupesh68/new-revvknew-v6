'use client';

import Image from 'next/image';
import { useState } from 'react';

import { Button } from '../ui/Button';
import { Link } from '@/features/i18n/navigation';
import { formatValue, runLogic } from './run-logic';
import ToolCard from './ToolCard';
import { imageOf } from './tool-meta';

const control =
  'w-full rounded-lg bg-background px-4 py-3 text-base outline-none placeholder:text-muted-foreground/60 focus-visible:outline-2 focus-visible:outline-primary';

export default function ToolDetail({ tool, related }) {
  const [values, setValues] = useState({});
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const [headline, ...rest] = tool.result?.items ?? [];

  const setValue = (id, value) => setValues((v) => ({ ...v, [id]: value }));

  const calculate = (e) => {
    e.preventDefault();
    try {
      setResults(runLogic(tool, values));
      setError('');
    } catch (err) {
      setResults(null);
      setError(err.message || 'Could not calculate. Check your values.');
    }
  };

  const reset = () => {
    setValues({});
    setResults(null);
    setError('');
  };

  return (
    <main className="content-container pt-6 pb-16 sm:pt-8 sm:pb-24">
      <nav aria-label="Breadcrumb" className="mb-8 flex gap-2 text-sm text-muted-foreground">
        <Link href="/tools" className="hover:text-primary">
          All tools
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/tools?category=${tool.category}`} className="hover:text-primary">
          {tool.categoryName}
        </Link>
      </nav>

      <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center">
        <Image src={imageOf(tool)} alt="" width={80} height={80} className="size-20 shrink-0" />
        <div className="max-w-3xl space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">{tool.name}</h1>
          <p className="text-base text-muted-foreground sm:text-lg">{tool.info}</p>
          {tool.example && <p className="text-sm text-muted-foreground">{tool.example}</p>}
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <form
          onSubmit={calculate}
          className="space-y-5 rounded-xl bg-muted p-5 sm:p-8 lg:col-span-7"
        >
          {tool.fields?.map((field) => {
            const id = `field-${field.id}`;
            const props = {
              id,
              required: true,
              value: values[field.id] ?? '',
              onChange: (e) => setValue(field.id, e.target.value),
              'aria-describedby': field.hint ? `${id}-hint` : undefined,
              className: control,
            };

            return (
              <div key={field.id}>
                <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
                  {field.label}
                </label>
                {field.type === 'input' ? (
                  <input
                    {...props}
                    type="number"
                    step="any"
                    inputMode="decimal"
                    placeholder={field.placeholder || '0'}
                  />
                ) : (
                  <select {...props}>
                    <option value="">Select an option</option>
                    {field.values?.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                )}
                {field.hint && (
                  <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted-foreground">
                    {field.hint}
                  </p>
                )}
              </div>
            );
          })}

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg" pill>
              Calculate
            </Button>
            <Button type="button" size="lg" pill variant="ghost" onClick={reset}>
              Reset
            </Button>
          </div>

          {tool.note && <p className="text-xs text-muted-foreground">{tool.note}</p>}
        </form>

        <aside className="lg:sticky lg:top-24 lg:col-span-5" aria-live="polite">
          {results === null ? (
            <div className="rounded-xl bg-accent px-6 py-16 text-center">
              <p className="font-semibold">{tool.result?.title || 'Your results'}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in the form and select Calculate.
              </p>
            </div>
          ) : (
            <div className="space-y-3 transition duration-300 starting:translate-y-3 starting:opacity-0">
              {headline && (
                <div className="rounded-xl bg-primary p-6 text-primary-foreground sm:p-8">
                  <p className="text-sm opacity-80">{headline.label}</p>
                  <p className="mt-2 text-4xl font-semibold break-all tabular-nums sm:text-5xl">
                    {formatValue(results[headline.value], headline)}
                  </p>
                </div>
              )}
              {rest.length > 0 && (
                <dl className="space-y-2">
                  {rest.map((item) => (
                    <div
                      key={item.value}
                      className="flex items-center justify-between gap-4 rounded-lg bg-muted px-5 py-4"
                    >
                      <dt className="text-sm text-muted-foreground">{item.label}</dt>
                      <dd className="text-lg font-semibold break-all tabular-nums">
                        {formatValue(results[item.value], item)}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-5 text-2xl font-semibold tracking-tight">
            More {tool.categoryName} tools
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <li key={t.id}>
                <ToolCard tool={t} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
