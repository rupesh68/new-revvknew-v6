import { NextResponse } from 'next/server';
import { parseContact } from '@/lib/contact';
import { prisma } from '@/lib/prisma';
import { enqueueEmail } from '@/features/email/queue';
import { EMAIL_TYPES } from '@/features/email/constants';

// export const runtime = 'nodejs'; // bullmq/ioredis don't work on the edge runtime

const reply = (body, status = 200) => NextResponse.json(body, { status });

const getClientIp = (request) =>
  request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
  request.headers.get('x-real-ip') ||
  'unknown';
const withTimeout = (promise, ms = 3000) =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('Queue timeout')), ms)),
  ]);
export async function POST(request) {
  const body = await request.json().catch(() => null);

  if (body?.website) return reply({ success: true }); // honeypot

  const { data, error } = parseContact(body);
  if (error) return reply({ success: false, message: error }, 400);

  const ipAddress = getClientIp(request);

  try {
    const { id } = await prisma.contactUs.create({
      data: {
        ...data,
        services: JSON.stringify(data.services),
        ipAddress,
      },
    });

    // Email is a side effect: never fail the request because of it
    try {
      await withTimeout(
        enqueueEmail(EMAIL_TYPES.CONTACT_FORM, {
          id,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          company: data.company,
          message: data.message,
          services: data.services,
          ipAddress,
        }),
      );
    } catch (mailErr) {
      console.error('Email enqueue failed (lead is saved):', mailErr);
    }
    return reply({ success: true, id }, 201);
  } catch (err) {
    console.error('Contact submission failed:', err);
    return reply({ success: false, message: 'Could not submit your inquiry' }, 500);
  }
}
