import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';
import { getAllResources, TYPES } from '@/components/resourcePages/resource';

async function ResourceContent({ searchParams }) {
  const { type } = await searchParams;
  const value = typeof type === 'string' ? type.toUpperCase() : null;
  const resources = await getAllResources(TYPES.includes(value) ? value : null);

  return (
    <main className="content-container section-padding">
      <h1 className="section-title mb-6">Resources</h1>
      <pre className="overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm">
        {JSON.stringify(resources, null, 2)}
      </pre>
    </main>
  );
}

export default function ResourcesPage({ searchParams }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourceContent searchParams={searchParams} />
    </Suspense>
  );
}
