'use client';

import { IconSettings } from '@tabler/icons-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';

const OPEN_EVENT = 'cookie-consent:open';

const DEFAULT_CATEGORIES = [
  {
    id: 'necessary',
    name: 'Necessary',
    description: 'Sign-in, security, and remembering this choice.',
    required: true,
  },
  {
    id: 'analytics',
    name: 'Analytics',
    description: 'Page views and feature usage, aggregated.',
  },
  {
    id: 'marketing',
    name: 'Marketing',
    description: 'Attribution for the campaigns that brought you here.',
  },
];

const DEFAULT_LABELS = {
  title: 'We use cookies',
  description:
    'Necessary cookies keep the site working. With your permission we also use a few for analytics and to measure campaigns.',
  privacy: 'Privacy policy',
  acceptAll: 'Accept all',
  rejectAll: 'Reject all',
  save: 'Save choices',
  manage: 'Manage',
  alwaysOn: 'Always on',
};

function saveToServer(version, action, preferences) {
  fetch('/api/cookie-consent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ version: String(version), action, preferences }),
    keepalive: true,
  }).catch((err) => console.error('Consent not saved:', err));
}

function readStored(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStored(storageKey, version, prefs) {
  try {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({ version, prefs, savedAt: new Date().toISOString() }),
    );
  } catch {
    // Storage unavailable (private mode / quota).
  }
}

export function getCookieConsent(storageKey = 'cookie-consent') {
  if (typeof window === 'undefined') return null;
  return readStored(storageKey)?.prefs ?? null;
}

export function openCookieSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(OPEN_EVENT));
  }
}

function ConsentSwitch({ checked, disabled, onChange, labelledBy }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={[
        'relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full',
        'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
        'disabled:cursor-not-allowed disabled:opacity-60',
        checked ? 'bg-primary' : 'bg-muted-foreground/30',
      ].join(' ')}
    >
      <span
        aria-hidden="true"
        className={[
          'pointer-events-none block h-4.5 w-4.5 rounded-full bg-white shadow-sm',
          checked ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0.5 rtl:-translate-x-0.5',
        ].join(' ')}
      />
    </button>
  );
}

export function CookieConsent({
  storageKey = 'cookie-consent',
  version = '1',
  delay = 150,
  categories = DEFAULT_CATEGORIES,
  defaultPreferences,
  privacyHref = '/privacy',
  labels,
  onChange,
  className = '',
}) {
  const t = { ...DEFAULT_LABELS, ...labels };

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const initialPrefs = useMemo(() => {
    const base = {};
    for (const c of categories) {
      base[c.id] = c.required ? true : Boolean(defaultPreferences?.[c.id]);
    }
    return base;
  }, [categories, defaultPreferences]);

  const [prefs, setPrefs] = useState(initialPrefs);

  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  const show = useCallback(() => {
    setOpen(true);
  }, []);

  useEffect(() => {
    const stored = readStored(storageKey);
    if (stored && stored.version === version) return undefined;

    const timer = setTimeout(show, Math.max(0, delay));
    return () => clearTimeout(timer);
  }, [storageKey, version, delay, show]);

  useEffect(() => {
    const handler = () => {
      const stored = readStored(storageKey);
      if (stored?.prefs) {
        const merged = { ...initialPrefs };
        for (const c of categories) {
          merged[c.id] = c.required ? true : Boolean(stored.prefs[c.id]);
        }
        setPrefs(merged);
      }
      setExpanded(true);
      show();
    };

    window.addEventListener(OPEN_EVENT, handler);
    return () => window.removeEventListener(OPEN_EVENT, handler);
  }, [storageKey, categories, initialPrefs, show]);

  const commit = useCallback(
    (next, action) => {
      writeStored(storageKey, version, next);
      saveToServer(version, action, next);
      setPrefs(next);
      onChangeRef.current?.(next);
      setOpen(false);
      setExpanded(false);
    },
    [storageKey, version],
  );

  const acceptAll = () => {
    const next = {};
    for (const c of categories) next[c.id] = true;
    commit(next, 'accept_all');
  };

  const rejectAll = () => {
    const next = {};
    for (const c of categories) next[c.id] = Boolean(c.required);
    commit(next, 'reject_all');
  };

  const save = () => {
    const next = {};
    for (const c of categories) next[c.id] = Boolean(c.required) || Boolean(prefs[c.id]);
    commit(next, 'custom');
  };

  const setPref = (id, value) => setPrefs((prev) => ({ ...prev, [id]: value }));

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && expanded) {
      e.stopPropagation();
      setExpanded(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      onKeyDown={onKeyDown}
      className={[
        'fixed inset-x-3 bottom-3 z-60 flex max-h-[calc(100svh-1.5rem)] w-auto flex-col gap-4 overflow-y-auto',
        'rounded-xl bg-card p-4 font-sans text-card-foreground shadow-lg',
        'sm:inset-x-auto sm:inset-s-4 sm:bottom-4 sm:max-h-[calc(100svh-2rem)] sm:w-full sm:max-w-sm sm:p-5 md:max-w-md',
        className,
      ].join(' ')}
    >
      <div className="flex flex-col gap-2">
        <h2
          id="cookie-consent-title"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground sm:text-base"
        >
          <span className="flex shrink-0 items-center justify-center rounded-full">
            <Image
              src="/home/cookie/cookieImage.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="size-7 object-contain"
            />
          </span>
          <span>{t.title}</span>
        </h2>

        <p
          id="cookie-consent-description"
          className="text-xs leading-relaxed text-pretty text-muted-foreground sm:text-sm"
        >
          {t.description}{' '}
          <Link
            href={privacyHref}
            className="text-xs font-medium text-foreground underline underline-offset-4 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {t.privacy}
          </Link>
        </p>
      </div>

      {expanded ? (
        <ul className="flex flex-col gap-2 rounded-lg bg-background p-2 sm:p-2.5">
          {categories.map((c) => {
            const labelId = `cookie-consent-${c.id}-label`;
            const checked = Boolean(c.required) || Boolean(prefs[c.id]);

            return (
              <li
                key={c.id}
                className="flex items-start justify-between gap-3 rounded-lg bg-card p-2.5 sm:gap-4 sm:p-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span id={labelId} className="text-xs font-medium text-foreground sm:text-sm">
                      {c.name}
                    </span>
                    {c.required ? (
                      <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
                        {t.alwaysOn}
                      </span>
                    ) : null}
                  </div>
                  {c.description ? (
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                      {c.description}
                    </p>
                  ) : null}
                </div>

                <ConsentSwitch
                  checked={checked}
                  disabled={Boolean(c.required)}
                  labelledBy={labelId}
                  onChange={(v) => setPref(c.id, v)}
                />
              </li>
            );
          })}
        </ul>
      ) : null}

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex w-full gap-2 sm:w-auto">
          <Button size="sm" shiny fullWidth className="sm:w-auto" onClick={acceptAll}>
            {t.acceptAll}
          </Button>
          <Button size="sm" variant="outline" fullWidth className="sm:w-auto" onClick={rejectAll}>
            {t.rejectAll}
          </Button>
        </div>

        {expanded ? (
          <Button size="sm" variant="soft" fullWidth className="sm:w-auto" onClick={save}>
            {t.save}
          </Button>
        ) : (
          <Button
            size="sm"
            variant="ghost"
            fullWidth
            className="text-muted-foreground sm:ms-auto sm:w-auto"
            aria-expanded={expanded}
            leftIcon={<IconSettings size={16} stroke={1.75} />}
            onClick={() => setExpanded(true)}
          >
            {t.manage}
          </Button>
        )}
      </div>
    </div>
  );
}
