import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';
import { getRelatedResources, getResource, TYPES } from '@/components/resourcePages/resource';

async function ResourceContent({ params }) {
  const { type: rawType, slug } = await params;
  const type = rawType.toUpperCase();
  if (!TYPES.includes(type)) notFound();

  const resource = await getResource(type, slug);
  if (!resource) notFound();

  const related = await getRelatedResources(type, resource.id);

  return (
    <main className="content-container section-padding">
      <h1 className="section-title mb-6">{resource.title}</h1>
      <pre className="overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm">
        {JSON.stringify({ resource, related }, null, 2)}
      </pre>
    </main>
  );
}

export default function ResourceDetailPage({ params }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourceContent params={params} />
    </Suspense>
  );
}
