import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';
import { TYPES } from '@/components/resourcePages/resource';
import { ResourceListing } from '@/components/resourcePages/ResourceListing';
import { TYPE_DESCRIPTIONS, TYPE_LABELS } from '@/components/resourcePages/utils';

export async function generateMetadata({ params }) {
  const { type: rawType } = await params;
  const type = rawType.toUpperCase();
  if (!TYPES.includes(type)) return {};

  return {
    title: TYPE_LABELS[type],
    description: TYPE_DESCRIPTIONS[type],
  };
}

async function ResourceTypeContent({ params, searchParams }) {
  const { type: rawType } = await params;
  const type = rawType.toUpperCase();
  if (!TYPES.includes(type)) notFound();

  return <ResourceListing type={type} searchParams={await searchParams} />;
}

export default function ResourceTypePage({ params, searchParams }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourceTypeContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
