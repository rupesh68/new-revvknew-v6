import { NextResponse } from 'next/server';
import slugify from 'slugify';
import { prisma } from '@/lib/prisma';
import { toPageType } from '../../../src/components/servicePages/page-types';
import { defaultLocale, toLocale } from '../../../src/components/servicePages/locale';
import { invalidatePage } from '../../../src/components/servicePages/servicePages';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const type = toPageType(body.type);
  const { title, seo = {}, blocks = [], published = true } = body;

  const slug = slugify(String(title ?? ''), { lower: true, strict: true, trim: true });

  if (!type)
    return NextResponse.json(
      { error: 'type must be expertise, methodologies or verticals' },
      { status: 400 },
    );
  if (!slug || !title)
    return NextResponse.json({ error: 'slug and title are required' }, { status: 400 });
  if (!Array.isArray(blocks))
    return NextResponse.json({ error: 'blocks must be an array' }, { status: 400 });
  // inside POST, after parsing body:
  const locale = toLocale(body.locale ?? defaultLocale);
  if (!locale) return NextResponse.json({ error: 'Invalid locale' }, { status: 400 });
  try {
    const page = await prisma.servicePage.create({
      data: { type, locale, slug, title, seo, blocks, published },
    });
    invalidatePage(type, slug);
    return NextResponse.json({ data: page }, { status: 201 });
  } catch (e) {
    if (e.code === 'P2002') {
      return NextResponse.json(
        { error: 'A page with this type and slug already exists' },
        { status: 409 },
      );
    }
    console.error(e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
