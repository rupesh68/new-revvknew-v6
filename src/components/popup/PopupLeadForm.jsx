'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

const ROLES = ['Founder', 'Marketer', 'Developer', 'Student', 'Other'];

const control =
  'w-full rounded-full bg-muted px-5 py-3 text-base outline-none placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary';

export default function PopupLeadForm({ popupId, onSuccess, children }) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('loading');
    setError('');

    try {
      const res = await fetch(`/api/popups/${popupId}/lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setStatus('done');
      onSuccess();
    } catch (err) {
      setStatus('idle');
      setError(err.message || 'Something went wrong');
    }
  };

  if (status === 'done') {
    return (
      <div className="space-y-3" role="status">
        <p className="rounded-lg bg-accent px-4 py-3 font-medium text-accent-foreground">
          Thank you, you are on the list!
        </p>
        {children}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="you@company.com"
        aria-label="Email address"
        className={control}
      />
      <select name="role" required defaultValue="" aria-label="Your role" className={control}>
        <option value="" disabled>
          Select your role
        </option>
        {ROLES.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" pill fullWidth loading={status === 'loading'}>
        Subscribe
      </Button>
    </form>
  );
}
