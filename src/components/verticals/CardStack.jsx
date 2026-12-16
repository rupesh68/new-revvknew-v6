'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

export function Highlight({ children, className }) {
  return (
    <span
      className={cn(
        'rounded-sm bg-accent px-1 py-0.5 font-semibold text-accent-foreground',
        className,
      )}
    >
      {children}
    </span>
  );
}

export default function CardStack({ items, offset = 10, scaleFactor = 0.06, interval = 5000 }) {
  const reduceMotion = useReducedMotion();
  const [cards, setCards] = useState(items);
  const timer = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;

    timer.current = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, interval);

    return () => clearInterval(timer.current);
  }, [interval, reduceMotion]);

  return (
    <div className="relative mx-auto my-4 h-48 w-full pt-6 md:w-96">
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          className="absolute flex h-48 w-full flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-lg md:w-96"
          style={{ transformOrigin: 'top center' }}
          animate={{
            top: index * -offset,
            scale: 1 - index * scaleFactor,
            zIndex: cards.length - index,
          }}
        >
          <p className="card-text text-foreground/80">
            {card.parts.map((part, i) =>
              part.highlight ? (
                <Highlight key={i}>{part.text}</Highlight>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </p>
          <div>
            <p className="font-medium text-foreground">{card.name}</p>
            <p className="text-sm text-muted-foreground">{card.designation}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
