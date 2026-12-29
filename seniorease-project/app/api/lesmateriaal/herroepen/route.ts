import { NextRequest, NextResponse } from 'next/server';
import { getBrevoApiKeyCandidates } from '@/lib/brevo';
import { COMPANY } from '@/lib/company';
import {
  enforceHerroepenLimits,
  getHerroepenClientIp,
  inspectHerroepenAutomation,
} from '@/lib/lesmateriaal-herroepen-protect';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function isValidEmail(value: string): boolean {
  const trimmed = value.trim();
  const at = trimmed.indexOf('@');
  if (at <= 0) return false;
  const domain = trimmed.slice(at + 1);
  return Boolean(domain && domain.includes('.') && !domain.startsWith('.') && !domain.endsWith('.'));
}

async function sendMail(params: {
  to: string;
  subject: string;
  text: string;
}): Promise<boolean> {
  const apiKeys = getBrevoApiKeyCandidates();
  if (apiKeys.length === 0) return false;
  for (const apiKey of apiKeys) {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        sender: {
          email: process.env.BREVO_SENDER_EMAIL?.trim() || COMPANY.emailGeneral,
          name: process.env.BREVO_SENDER_NAME?.trim() || COMPANY.brandName,
        },
        to: [{ email: params.to }],
        subject: params.subject,
        textContent: params.text,
      }),
    });
    if (response.ok) return true;
  }
  return false;
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Ongeldige aanvraag' }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const automation = inspectHerroepenAutomation({
    website: data.website,
    formStartedAt: data.formStartedAt,
  });
  if (!automation.ok) {
    if (automation.silentOk) {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      { ok: false, error: automation.error },
      { status: automation.status },
    );
  }

  const naam = typeof data.naam === 'string' ? data.naam.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  const bestelling = typeof data.bestelling === 'string' ? data.bestelling.trim() : '';
  const toelichting = typeof data.toelichting === 'string' ? data.toelichting.trim() : '';

  if (!naam || !bestelling || !isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: 'Vul naam, e-mailadres en bestelling in.' },
      { status: 400 },
    );
  }

  const limits = await enforceHerroepenLimits({
    ip: getHerroepenClientIp(request.headers),
    email,
  });
  if (!limits.ok) {
    return NextResponse.json(
      { ok: false, error: limits.error },
      { status: limits.status },
    );
  }

  const receivedAt = new Date().toISOString();
  const confirmation = [
    'SeniorEase — ontvangstbevestiging herroepingsverzoek',
    '',
    `Naam: ${naam}`,
    `E-mail: ${email}`,
    `Bestelling: ${bestelling}`,
    `Ontvangen: ${receivedAt}`,
    '',
    'Wij hebben uw verzoek ontvangen. Dit is een ontvangstbevestiging, geen besluit over terugbetaling.',
    `Vragen: ${COMPANY.emailSupport}`,
  ].join('\n');

  const supportText = [
    'Nieuw herroepingsverzoek via de website',
    '',
    confirmation,
    toelichting ? `Toelichting: ${toelichting}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const confirmed = await sendMail({
    to: email,
    subject: 'SeniorEase — ontvangstbevestiging herroepingsverzoek',
    text: confirmation,
  });
  const notified = await sendMail({
    to: COMPANY.emailSupport,
    subject: '[SeniorEase] Herroepingsverzoek',
    text: supportText,
  });

  if (!confirmed || !notified) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'De ontvangstbevestiging kon niet worden verzonden. Mail uw verzoek naar support@seniorease.nl.',
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true });
}
