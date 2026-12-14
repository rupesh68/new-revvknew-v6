import { IconChevronRight } from '@tabler/icons-react';

import { Button } from '../../components/ui/Button';

// each topic must match an option of the "start" step
const TOPICS = ['Book a meeting', 'Talk to an expert', 'Explore services', 'Customer support'];

export default function HomeTab({ title, visitor, onStart }) {
  const name = visitor?.name?.split(' ')[0];

  return (
    <div
      className="h-full scrollbar-none overflow-y-auto overscroll-contain"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      <div className="bg-primary px-6 pt-8 pb-16 text-primary-foreground">
        <p className="text-sm font-medium opacity-80">{title}</p>
        <h2 className="mt-6 text-3xl leading-tight font-semibold tracking-tight">
          Hi {name ?? 'there'} 👋
          <br />
          How can we help?
        </h2>
      </div>

      <div className="-mt-8 space-y-3 px-4 pb-4">
        <div className="rounded-xl bg-card p-4 shadow-lg">
          <Button type="button" fullWidth pill onClick={() => onStart()}>
            Ask a question
          </Button>
        </div>

        <ul className="rounded-xl bg-muted p-2">
          {TOPICS.map((topic) => (
            <li key={topic}>
              <button
                type="button"
                onClick={() => onStart(topic)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
              >
                {topic}
                <IconChevronRight size={16} className="text-primary" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
