// 'use server';

// import { FREE_EMAIL_DOMAINS } from './media-data';

// export async function saveLead({ email, jobTitle }) {
//   const cleanEmail = String(email ?? '').trim().toLowerCase();
//   const cleanTitle = String(jobTitle ?? '').trim();

//   // Re-validate on the server, because client checks can be bypassed
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Invalid email');
//   if (FREE_EMAIL_DOMAINS.includes(cleanEmail.split('@')[1])) throw new Error('Work email required');
//   if (cleanTitle.length < 2 || cleanTitle.length > 120) throw new Error('Invalid job title');

//   // Replace with your CRM / email provider / database call
//   const res = await fetch(process.env.LEAD_WEBHOOK_URL, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       email: cleanEmail,
//       jobTitle: cleanTitle,
//       source: 'media-kit',
//       createdAt: new Date().toISOString(),
//     }),
//   });

//   if (!res.ok) throw new Error('Could not save lead');
// }
