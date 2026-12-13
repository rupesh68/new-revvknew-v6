'use client';

import { useState } from 'react';

import { Button } from '../ui/Button';
import ToolCard from './ToolCard';

export default function AllTools({ tools, initialQuery = '', initialCategory = 'all' }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  const categories = new Map(tools.map((t) => [t.category, t.categoryName]));

  const needle = query.trim().toLowerCase();
  const matches = tools.filter(
    (t) =>
      (category === 'all' || t.category === category) &&
      `${t.name} ${t.slug} ${t.info ?? ''}`.toLowerCase().includes(needle),
  );

  const reset = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <main className="content-container pb-16 sm:pb-24">
      <header className="section-padding space-y-4 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Marketing math, <span className="text-primary">done for you</span>
        </h1>
        <p className="mx-auto max-w-xl text-base text-muted-foreground sm:text-lg">
          {tools.length} free calculators for email, ads and growth metrics.
        </p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tools, e.g. CTR, ROAS, churn"
          aria-label="Search tools"
          className="mx-auto block w-full max-w-xl rounded-full bg-muted px-6 py-4 text-base outline-none placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary"
        />
      </header>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {[['all', 'All tools'], ...categories].map(([slug, name]) => (
          <Button
            key={slug}
            type="button"
            size="sm"
            pill
            variant={category === slug ? 'default' : 'muted'}
            aria-pressed={category === slug}
            onClick={() => setCategory(slug)}
          >
            {name}
          </Button>
        ))}
      </div>

      {matches.length === 0 && (
        <div className="space-y-4 rounded-xl bg-muted px-4 py-16 text-center">
          <p className="text-lg font-medium">No tools match your search</p>
          <Button type="button" variant="soft" pill onClick={reset}>
            Reset filters
          </Button>
        </div>
      )}

      <div className="space-y-14">
        {[...categories].map(([slug, name]) => {
          const items = matches.filter((t) => t.category === slug);
          if (!items.length) return null;

          return (
            <section key={slug} aria-labelledby={`cat-${slug}`}>
              <h2 id={`cat-${slug}`} className="mb-5 text-2xl font-semibold tracking-tight">
                {name} <span className="text-base text-muted-foreground">({items.length})</span>
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((tool) => (
                  <li key={tool.id}>
                    <ToolCard tool={tool} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
