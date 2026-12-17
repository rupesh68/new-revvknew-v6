import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { Loader } from '@/components/ui/Loader';
import { TYPES } from '@/components/resourcePages/resource';
import { ResourceListing } from '@/components/resourcePages/ResourceListing';
import { buildHref } from '@/components/resourcePages/utils';

export const metadata = {
  title: 'Resources',
  description: 'Guides, case studies, research and whitepapers.',
};

async function ResourcesContent({ searchParams }) {
  const params = await searchParams;

  const legacy = typeof params.type === 'string' ? params.type.toUpperCase() : null;
  if (legacy && TYPES.includes(legacy)) {
    redirect(buildHref({ type: legacy, q: typeof params.q === 'string' ? params.q : '' }));
  }

  return <ResourceListing searchParams={params} />;
}

export default function ResourcesPage({ searchParams }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourcesContent searchParams={searchParams} />
    </Suspense>
  );
}
