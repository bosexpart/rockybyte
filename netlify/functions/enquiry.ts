import crypto from 'node:crypto';
import { validateEnquiryPayload } from '../../shared/enquiryValidation.ts';

function isAllowedDiscordWebhook(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'discord.com' ||
        parsed.hostname === 'discordapp.com') &&
      parsed.pathname.startsWith('/api/webhooks/')
    );
  } catch {
    return false;
  }
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ ok: false, error: 'Method not allowed.' }),
      { status: 405, headers: { 'Content-Type': 'application/json' } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const validation = validateEnquiryPayload(body);
  if (!validation.valid || !validation.sanitized) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.errors,
      }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const sanitized = validation.sanitized;
  const id = `rb_${crypto.randomBytes(6).toString('hex')}`;
  const createdAt = new Date().toISOString();
  const deliveredVia: string[] = [];

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || 'ajokexpart0@gmail.com';
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    'RockyByte Portfolio <onboarding@resend.dev>';

  if (resendKey) {
    const lines = [
      `New RockyByte Project Enquiry (${id})`,
      '',
      `Name: ${sanitized.name}`,
      `Email: ${sanitized.email}`,
      `Studio / Developer: ${sanitized.studioName || 'Not provided'}`,
      `Game Name: ${sanitized.gameName || 'Not provided'}`,
      `Steam URL: ${sanitized.steamUrl || 'Not provided'}`,
      `Service Required: ${sanitized.service}`,
      `Planned Release Date: ${sanitized.plannedReleaseDate || 'Not provided'}`,
      `Preferred Contact: ${sanitized.preferredContact}`,
      '',
      'Project Details:',
      sanitized.projectDetails,
    ];

    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: sanitized.email,
        subject: `[RockyByte Enquiry] ${sanitized.service} — ${sanitized.gameName || sanitized.name}`,
        text: lines.join('\n'),
      }),
    });

    if (emailRes.ok) {
      deliveredVia.push('email');
    }
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();
  if (webhookUrl && isAllowedDiscordWebhook(webhookUrl)) {
    const discordRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        embeds: [
          {
            title: `New Enquiry: ${sanitized.service}`,
            color: 0x00d4ff,
            fields: [
              { name: 'Client', value: `${sanitized.name} (${sanitized.email})`, inline: true },
              { name: 'Preferred Contact', value: sanitized.preferredContact, inline: true },
              { name: 'Studio / Game', value: `${sanitized.studioName || '—'} / ${sanitized.gameName || '—'}`, inline: true },
              { name: 'Release Window', value: sanitized.plannedReleaseDate || '—', inline: true },
              { name: 'Steam Page', value: sanitized.steamUrl || 'Not provided', inline: false },
              { name: 'Project Details', value: sanitized.projectDetails.slice(0, 1000), inline: false },
            ],
            timestamp: createdAt,
          },
        ],
      }),
    });

    if (discordRes.ok) {
      deliveredVia.push('discord-webhook');
    }
  }

  if (deliveredVia.length === 0) {
    return new Response(
      JSON.stringify({
        ok: false,
        error:
          'Something went wrong while submitting your enquiry. Please try again or contact RockyByte directly by email or Discord.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    );
  }

  return new Response(
    JSON.stringify({
      ok: true,
      id,
      deliveredVia,
      message:
        "Thanks for reaching out to RockyByte! Your enquiry has been received. I'll review your project details and get back to you.",
    }),
    { status: 201, headers: { 'Content-Type': 'application/json' } }
  );
}
