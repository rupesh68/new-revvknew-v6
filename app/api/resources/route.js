import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getReadTime } from '@/lib/readTime';
import slugify from 'slugify';
import { revalidateTag } from 'next/cache';
const TYPES = ['BLOG', 'CASESTUDIES', 'RESEARCH', 'WHITEPAPER'];

const error = (message, status = 400) => NextResponse.json({ success: false, message }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return error('Invalid JSON body');
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return error('Body must be a JSON object');
  }

  const {
    type,
    title,
    excerpt,
    imageUrl,
    fileUrl,
    content,
    author,
    tags,
    seo,
    metadata,
    publishedAt,
  } = body;

  if (!TYPES.includes(type)) return error('Invalid type');
  if (typeof title !== 'string' || !title.trim()) return error('title is required');

  const slug = slugify(title, { lower: true, strict: true, trim: true });
  if (!slug) return error('Could not generate a slug from this title');

  if (!Array.isArray(content)) return error('content must be an array of blocks');
  if (tags != null && !Array.isArray(tags)) return error('tags must be an array');

  for (const [key, value] of Object.entries({ excerpt, imageUrl, fileUrl })) {
    if (value != null && typeof value !== 'string') return error(`${key} must be a string`);
  }

  for (const [key, value] of Object.entries({ author, seo, metadata })) {
    if (value != null && (typeof value !== 'object' || Array.isArray(value))) {
      return error(`${key} must be an object`);
    }
  }

  let date = null;
  if (publishedAt != null) {
    date = new Date(publishedAt);
    if (typeof publishedAt !== 'string' || isNaN(date)) return error('Invalid publishedAt');
  }

  try {
    const resource = await prisma.resourcePage.create({
      data: {
        type,
        slug,
        content,
        title: title.trim(),
        excerpt,
        imageUrl,
        fileUrl,
        author: author ?? undefined,
        tags: tags ?? undefined,
        seo: seo ?? undefined,
        metadata: { ...metadata, readingTime: getReadTime(content) },
        publishedAt: date,
      },
    });
    revalidateTag('resources', { expire: 0 });
    return NextResponse.json({ success: true, data: resource }, { status: 201 });
  } catch (e) {
    if (e.code === 'P2002') return error('This slug already exists for this type', 409);
    console.error('POST /api/resources:', e);
    return error('Internal server error', 500);
  }
}
