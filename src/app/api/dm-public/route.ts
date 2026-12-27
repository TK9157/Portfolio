import { NextResponse } from 'next/server';

interface PublicDmPayload {
  name?: unknown;
  contact?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field — must remain empty for humans
}

const MAX_NAME_LEN = 80;
const MAX_CONTACT_LEN = 120;
const MAX_MESSAGE_LEN = 1500;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isValidWebhookUrl(url: string): boolean {
  return (
    url.startsWith('https://discord.com/api/webhooks/') ||
    url.startsWith('https://discordapp.com/api/webhooks/')
  );
}

function escapeCodeBlock(text: string): string {
  return text.replace(/```/g, "'''");
}

export async function POST(request: Request) {
  let body: PublicDmPayload;

  try {
    body = (await request.json()) as PublicDmPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  // Silently accept honeypot triggers so bots do not retry differently
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: 'Message received.',
    });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || name.length > MAX_NAME_LEN) {
    return NextResponse.json(
      {
        ok: false,
        error: `Please enter a name or handle (1–${MAX_NAME_LEN} characters).`,
      },
      { status: 400 }
    );
  }

  if (contact.length > MAX_CONTACT_LEN) {
    return NextResponse.json(
      {
        ok: false,
        error: `Reply contact must be ${MAX_CONTACT_LEN} characters or fewer.`,
      },
      { status: 400 }
    );
  }

  if (!message || message.length > MAX_MESSAGE_LEN) {
    return NextResponse.json(
      {
        ok: false,
        error: `Please enter a message (1–${MAX_MESSAGE_LEN} characters).`,
      },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Too many messages sent recently. Please wait a few minutes and try again.',
      },
      { status: 429 }
    );
  }

  const webhookUrl = process.env.DISCORD_PUBLIC_DM_WEBHOOK_URL?.trim() ?? '';
  if (!webhookUrl || !isValidWebhookUrl(webhookUrl)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'This DM inbox is not configured yet. Please check back shortly.',
      },
      { status: 503 }
    );
  }

  const safeMessage = escapeCodeBlock(message);
  const messageChunks: string[] = [];
  const chunkSize = 980;
  for (let i = 0; i < safeMessage.length; i += chunkSize) {
    messageChunks.push(safeMessage.slice(i, i + chunkSize));
  }

  const embed = {
    title: 'New Public DM',
    description: '**New anonymous / public message received via `/dm`.**',
    color: 0x00ff9d,
    fields: [
      {
        name: 'From',
        value: `**${name}**`,
        inline: false,
      },
      {
        name: 'Reply Contact',
        value: contact ? `\`${contact}\`` : '*Not provided*',
        inline: false,
      },
      ...messageChunks.map((chunk, idx) => ({
        name: idx === 0 ? 'Message' : 'Message (cont.)',
        value: `\`\`\`\n${chunk}\n\`\`\``,
        inline: false,
      })),
    ],
    footer: {
      text: 'TK9157 • Public DM Page',
    },
    timestamp: new Date().toISOString(),
  };

  try {
    const discordRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: 'TK9157 Public DM',
        embeds: [embed],
        allowed_mentions: { parse: [] },
      }),
    });

    if (!discordRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Could not deliver your message right now. Please try again shortly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Message delivered privately!',
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Network error while sending your message. Please try again.',
      },
      { status: 502 }
    );
  }
}
