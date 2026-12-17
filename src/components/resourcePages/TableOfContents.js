'use client';

import { useEffect, useState } from 'react';

function Items({ items, active, onSelect }) {
  return (
    <ul className="space-y-0.5">
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => onSelect(e, item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={`block rounded-xl py-2 pr-3 text-sm leading-snug transition-colors ${
                item.level === 3 ? 'pl-6' : 'pl-3'
              } ${
                isActive
                  ? 'bg-accent font-medium text-accent-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function TableOfContents({ items, variant = 'sidebar' }) {
  const [active, setActive] = useState(items[0]?.id ?? null);

  useEffect(() => {
    if (variant !== 'sidebar' || !items.length) return;

    const elements = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          // top-most heading inside the reading band wins
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-112px 0px -65% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items, variant]);

  const onSelect = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
    setActive(id);
    e.currentTarget.closest('details')?.removeAttribute('open');
  };

  if (!items.length) return null;

  if (variant === 'inline') {
    return (
      <details className="group mb-10 rounded-3xl bg-muted p-2 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
          On this page
          <svg
            viewBox="0 0 24 24"
            className="size-4 transition-transform group-open:rotate-180"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="px-1 pb-2">
          <Items items={items} active={null} onSelect={onSelect} />
        </div>
      </details>
    );
  }

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto"
    >
      <p className="mb-3 px-3 text-sm font-medium text-foreground">On this page</p>
      <Items items={items} active={active} onSelect={onSelect} />
    </nav>
  );
}
