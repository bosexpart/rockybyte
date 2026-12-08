import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { validateEnquiryPayload } from './shared/enquiryValidation.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

interface StoredEnquiry {
  id: string;
  createdAt: string;
  fingerprint: string;
  name: string;
  email: string;
  studioName: string;
  gameName: string;
  steamUrl: string;
  service: string;
  plannedReleaseDate: string;
  projectDetails: string;
  preferredContact: string;
  deliveredVia: string[];
}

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

async function readStoredEnquiries(): Promise<StoredEnquiry[]> {
  if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

async function writeStoredEnquiries(items: StoredEnquiry[]): Promise<void> {
  if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = path.resolve(
    DATA_DIR,
    `enquiries.${crypto.randomBytes(6).toString('hex')}.tmp`
  );
  await fs.writeFile(tempFile, JSON.stringify(items, null, 2), 'utf8');
  await fs.rename(tempFile, ENQUIRIES_FILE);
}

async function sendResendNotification(
  enquiry: Omit<StoredEnquiry, 'deliveredVia' | 'fingerprint'>
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || 'ajokexpart0@gmail.com';
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    'RockyByte Portfolio <onboarding@resend.dev>';

  const lines = [
    `New RockyByte Project Enquiry (${enquiry.id})`,
    '',
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Studio / Developer: ${enquiry.studioName || 'Not provided'}`,
    `Game Name: ${enquiry.gameName || 'Not provided'}`,
    `Steam URL: ${enquiry.steamUrl || 'Not provided'}`,
    `Service Required: ${enquiry.service}`,
    `Planned Release Date: ${enquiry.plannedReleaseDate || 'Not provided'}`,
    `Preferred Contact: ${enquiry.preferredContact}`,
    '',
    'Project Details:',
    enquiry.projectDetails,
  ];

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: enquiry.email,
      subject: `[RockyByte Enquiry] ${enquiry.service} — ${enquiry.gameName || enquiry.name}`,
      text: lines.join('\n'),
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => 'Unknown error');
    console.error('Resend notification failed:', response.status, errText);
    return false;
  }
  return true;
}

async function sendDiscordNotification(
  enquiry: Omit<StoredEnquiry, 'deliveredVia' | 'fingerprint'>
): Promise<boolean> {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL?.trim();
  if (!webhookUrl || !isAllowedDiscordWebhook(webhookUrl)) return false;

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      embeds: [
        {
          title: `New Enquiry: ${enquiry.service}`,
          color: 0x00d4ff,
          fields: [
            { name: 'Client', value: `${enquiry.name} (${enquiry.email})`, inline: true },
            { name: 'Preferred Contact', value: enquiry.preferredContact, inline: true },
            { name: 'Studio / Game', value: `${enquiry.studioName || '—'} / ${enquiry.gameName || '—'}`, inline: true },
            { name: 'Release Window', value: enquiry.plannedReleaseDate || '—', inline: true },
            { name: 'Steam Page', value: enquiry.steamUrl || 'Not provided', inline: false },
            { name: 'Project Details', value: enquiry.projectDetails.slice(0, 1000), inline: false },
          ],
          timestamp: enquiry.createdAt,
        },
      ],
    }),
  });

  if (!response.ok) {
    console.error('Discord webhook notification failed:', response.status);
    return false;
  }
  return true;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      emailConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      discordWebhookConfigured: Boolean(
        process.env.DISCORD_WEBHOOK_URL?.trim() &&
          isAllowedDiscordWebhook(process.env.DISCORD_WEBHOOK_URL.trim())
      ),
    });
  });

  app.post('/api/enquiries', async (req, res) => {
    const validation = validateEnquiryPayload(req.body);
    if (!validation.valid || !validation.sanitized) {
      return res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.errors,
      });
    }

    const sanitized = validation.sanitized;
    const fingerprint = crypto
      .createHash('sha256')
      .update(
        `${sanitized.email.toLowerCase()}|${sanitized.service}|${sanitized.projectDetails}`
      )
      .digest('hex');

    try {
      const existing = await readStoredEnquiries();
      const now = Date.now();
      const recentDuplicate = existing.find(
        (item) =>
          item.fingerprint === fingerprint &&
          now - new Date(item.createdAt).getTime() < 60_000
      );

      if (recentDuplicate) {
        return res.status(409).json({
          ok: false,
          error:
            'This enquiry was already submitted a moment ago. Please allow a minute before sending another identical message.',
        });
      }

      const id = `rb_${crypto.randomBytes(6).toString('hex')}`;
      const createdAt = new Date().toISOString();
      const baseRecord = {
        id,
        createdAt,
        ...sanitized,
      };

      const deliveredVia: string[] = ['local-storage'];

      const [emailSent, discordSent] = await Promise.all([
        sendResendNotification(baseRecord).catch(() => false),
        sendDiscordNotification(baseRecord).catch(() => false),
      ]);

      if (emailSent) deliveredVia.push('email');
      if (discordSent) deliveredVia.push('discord-webhook');

      const record: StoredEnquiry = {
        ...baseRecord,
        fingerprint,
        deliveredVia,
      };

      existing.push(record);
      await writeStoredEnquiries(existing);

      return res.status(201).json({
        ok: true,
        id,
        deliveredVia,
        message:
          "Thanks for reaching out to RockyByte! Your enquiry has been received. I'll review your project details and get back to you.",
      });
    } catch (error) {
      console.error('Failed to process enquiry:', error);
      return res.status(500).json({
        ok: false,
        error:
          'Something went wrong while submitting your enquiry. Please try again or contact RockyByte directly by email or Discord.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RockyByte server listening on http://localhost:${PORT}`);
  });
}

startServer();
