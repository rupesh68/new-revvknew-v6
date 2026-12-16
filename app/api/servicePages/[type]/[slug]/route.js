import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { toPageType } from '../../../../../src/components/servicePages/page-types';
import { invalidatePage } from '../../../../../src/components/servicePages/servicePages';
import { toLocale } from '../../../../../src/components/servicePages/locale';

async function resolve(params, request) {
  const { type, slug } = await params;
  const locale = toLocale(request.nextUrl.searchParams.get('locale') ?? defaultLocale);
  return { type: toPageType(type), slug, locale };
}

// GET /api/pages/verticals/real-estate-and-infrastructure
export async function GET(_req, { params }) {
  const { type, slug, locale } = await resolve(params, request);
  if (!type || !locale)
    return NextResponse.json({ error: 'Invalid type or locale' }, { status: 400 });

  const page = await prisma.servicePage.findUnique({
    where: { type_slug_locale: { type, slug, locale } },
  });
  if (!page) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ data: page });
}

// PATCH: send only the fields you want to change
export async function PATCH(request, { params }) {
  const { type, slug, locale } = await resolve(params, request);
  if (!type || !locale)
    return NextResponse.json({ error: 'Invalid type or locale' }, { status: 400 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const data = {};
  if (body.title !== undefined) data.title = body.title;
  if (body.slug !== undefined) data.slug = body.slug;
  if (body.seo !== undefined) data.seo = body.seo;
  if (body.published !== undefined) data.published = body.published;
  if (body.blocks !== undefined) {
    if (!Array.isArray(body.blocks)) {
      return NextResponse.json({ error: 'blocks must be an array' }, { status: 400 });
    }
    data.blocks = body.blocks;
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });
  }

  try {
    const page = await prisma.servicePage.update({
      where: { type_slug_locale: { type, slug, locale } },
      data,
    });
    invalidatePage(type, slug);
    if (data.slug) invalidatePage(type, data.slug);
    return NextResponse.json({ data: page });
  } catch (e) {
    if (e.code === 'P2025') return NextResponse.json({ error: 'Not found' }, { status: 404 });
    if (e.code === 'P2002')
      return NextResponse.json({ error: 'That slug is already taken' }, { status: 409 });
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

// DELETE
export async function DELETE(_req, { params }) {
  const { type, slug, locale } = await resolve(params, request);
  if (!type || !locale)
    return NextResponse.json({ error: 'Invalid type or locale' }, { status: 400 });

  try {
    await prisma.servicePage.delete({
      where: { type_slug_locale: { type, slug, locale } },
    });
    invalidatePage(type, slug);
    return NextResponse.json({ message: 'Deleted' });
  } catch (e) {
    if (e.code === 'P2025') return NextResponse.json({ error: 'Not found' }, { status: 404 });
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
