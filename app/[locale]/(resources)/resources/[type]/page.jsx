import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';
import { getAllResources, TYPES } from '@/components/resourcePages/resource';

async function ResourceTypeContent({ params }) {
  const { type: rawType } = await params;
  const type = rawType.toUpperCase();
  if (!TYPES.includes(type)) notFound();

  const resources = await getAllResources(type);

  return (
    <main className="content-container section-padding">
      <h1 className="section-title mb-6 capitalize">{rawType}</h1>
      <pre className="overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm">
        {JSON.stringify(resources, null, 2)}
      </pre>
    </main>
  );
}

export default function ResourceTypePage({ params }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourceTypeContent params={params} />
    </Suspense>
  );
}
