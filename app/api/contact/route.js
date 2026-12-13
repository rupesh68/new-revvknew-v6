import { NextResponse } from 'next/server';
import { parseContact } from '@/lib/contact';
import { prisma } from '@/lib/prisma';

const reply = (body, status = 200) => NextResponse.json(body, { status });

const getClientIp = (request) =>
  request.headers.get('x-forwarded-for')?.split(',')[0].trim() || request.headers.get('x-real-ip');

export async function POST(request) {
  const body = await request.json().catch(() => null);

  if (body?.website) return reply({ success: true });

  const { data, error } = parseContact(body);
  if (error) return reply({ success: false, message: error }, 400);

  try {
    const { id } = await prisma.contactUs.create({
      data: {
        ...data,
        services: JSON.stringify(data.services),
        ipAddress: getClientIp(request),
      },
    });
    return reply({ success: true, id }, 201);
  } catch (err) {
    console.error('Contact submission failed:', err);
    return reply({ success: false, message: 'Could not submit your inquiry' }, 500);
  }
}
