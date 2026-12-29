import { getBrevoApiKeyCandidates } from '@/lib/brevo';
import {
  consentEmailConfirmationForBuyerType,
  type ConsentBuyerType,
} from '@/lib/digital-delivery-consent-text';
import {
  buildDownloadUrl,
  createDownloadToken,
  downloadUrlForOrderAsset,
  zipBundleLabel,
  zipFileIdForOrder,
  type FulfillmentOrder,
} from '@/lib/lesmateriaal-fulfillment';
import { evaluateLesmateriaalMailAllowlist } from '@/lib/lesmateriaal-preview-mail-guard';
import { getSiteBaseUrl } from '@/lib/site-base-url';

export type FulfillmentMailDelivery = 'sent' | 'skipped_preview_guard' | 'failed';

export type FulfillmentMailResult =
  | {
      ok: true;
      delivery: 'sent' | 'skipped_preview_guard';
      skipReason?: string;
    }
  | {
      ok: false;
      delivery: 'failed';
      error: string;
    };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSender() {
  return {
    email: process.env.BREVO_SENDER_EMAIL?.trim() || 'info@seniorease.nl',
    name: process.env.BREVO_SENDER_NAME?.trim() || 'SeniorEase',
  };
}

function htmlButtonLabel(
  order: FulfillmentOrder,
  link: { label: string; url: string },
): string {
  if (order.kind !== 'pakket_b_combinatie') return link.label;
  if (link.url.includes('/api/lesmateriaal/pakket-b-ar-nl-download')) {
    return 'Arabisch + Nederlands';
  }
  if (link.url.includes('/api/lesmateriaal/pakket-b-nl-download')) {
    return 'Nederlands';
  }
  return link.label;
}

/** Bouwt de levermail zonder die te verzenden. */
export function buildLesmateriaalFulfillmentMailContent(params: {
  order: FulfillmentOrder;
  orderId: string;
  includeConsentConfirmation?: boolean;
  consentBuyerType?: ConsentBuyerType | null;
  consentText?: string | null;
}): { subject: string; html: string; text: string } {
  const {
    order,
    orderId,
    includeConsentConfirmation = false,
    consentBuyerType = null,
    consentText = null,
  } = params;
  const consentConfirmation = includeConsentConfirmation
    ? consentEmailConfirmationForBuyerType(consentBuyerType, consentText)
    : '';

  const baseUrl = getSiteBaseUrl();
  const links: { label: string; url: string; primary?: boolean }[] = [];

  const zipId = zipFileIdForOrder(order);
  if (zipId) {
    const token = createDownloadToken({
      fileId: zipId,
      orderId,
      email: order.email,
    });
    links.push({
      label: zipBundleLabel(zipId),
      url: buildDownloadUrl(baseUrl, token),
      primary: true,
    });
  }

  const courseOrder =
    order.kind === 'pakket_b_nl' ||
    order.kind === 'pakket_b_ar_nl' ||
    order.kind === 'pakket_b_combinatie';
  const zipPrimary = (order.kind === 'chatgpt' || courseOrder) && !zipId;
  for (const asset of order.assets) {
    const token = createDownloadToken({
      fileId: asset.fileId,
      orderId,
      email: order.email,
    });
    links.push({
      label: zipPrimary && order.assets.length === 1 ? 'Download ZIP' : asset.label,
      url: downloadUrlForOrderAsset(baseUrl, token, order.kind, asset.fileId),
      primary: zipPrimary,
    });
  }

  const primaryLinks = links.filter((l) => l.primary);
  const rest = links.filter((l) => !l.primary);
  const isLocatiepakket = courseOrder || order.kind === 'basis_ag';
  const bestelGegevens = isLocatiepakket
    ? [
        `Bestelnummer: ${orderId}`,
        `Totaal: ${new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(order.price)} inclusief btw.`,
        'Licentie voor één fysieke locatie.',
        order.kind === 'pakket_b_combinatie'
          ? 'Pak beide ZIP-bestanden uit en open in elke map eerst START HIER.pdf.'
          : courseOrder
            ? 'Pak het ZIP-bestand uit en open START HIER.pdf.'
            : 'Pak het ZIP-bestand uit en open de map van het gewenste thema.',
      ]
    : [];
  const bestelHtml = bestelGegevens.length
    ? `<p style="margin:0 0 12px;line-height:1.5;">${bestelGegevens.map(escapeHtml).join('<br>')}</p>`
    : '';

  const buttonStyle =
    'display:inline-block;background:#c49a4a;color:#fff;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:999px;';
  const primaryHtml = primaryLinks
    .map((link) => {
      const label = htmlButtonLabel(order, link);
      return `<p style="margin:0 0 16px;"><a href="${escapeHtml(link.url)}" style="${buttonStyle}">${escapeHtml(label)}</a></p>`;
    })
    .join('');
  const loosePdfHint =
    primaryLinks.length > 0 && rest.length > 0
      ? `<p style="margin:0 0 12px;line-height:1.5;font-size:14px;color:#5a6570;">Liever losse PDF’s? Die staan hieronder.</p>`
      : '';

  const linkHtml = rest
    .map(
      (l) =>
        `<li style="margin:0 0 10px;"><a href="${escapeHtml(l.url)}" style="color:#1a365d;font-weight:600;">${escapeHtml(l.label)}</a></li>`,
    )
    .join('');

  const html = `
<!DOCTYPE html>
<html lang="nl">
<body style="font-family:Georgia,serif;background:#f7f4ef;color:#1a365d;padding:24px;">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:28px;border:1px solid #e8e2d8;">
    <p style="margin:0 0 8px;color:#c49a4a;font-size:14px;letter-spacing:0.04em;">SENIOREASE</p>
    <h1 style="margin:0 0 16px;font-size:22px;">Uw lesmateriaal is klaar</h1>
    <p style="margin:0 0 12px;line-height:1.5;">Bedankt voor uw bestelling van <strong>${escapeHtml(order.label)}</strong>.</p>
    ${bestelHtml}
    <p style="margin:0 0 16px;line-height:1.5;">Downloadlinks werken ongeveer <strong>7 dagen</strong>. Sla de bestanden op uw computer op.</p>
    ${primaryHtml}${loosePdfHint}
    ${rest.length > 0 ? `<ul style="padding-left:18px;margin:0 0 20px;">${linkHtml}</ul>` : ''}
    ${
      includeConsentConfirmation
        ? `<p style="margin:0 0 12px;line-height:1.5;font-size:14px;color:#5a6570;">${escapeHtml(consentConfirmation)}</p>`
        : ''
    }
    <p style="margin:0 0 12px;line-height:1.5;font-size:14px;color:#5a6570;">Komt een link niet open? Controleer uw map ongewenste e-mail, of mail <a href="mailto:support@seniorease.nl">support@seniorease.nl</a>.</p>
    <p style="margin:0;font-size:14px;color:#5a6570;">Heeft u een <strong>officiële factuur</strong> nodig op naam van uw organisatie? Laat het ons weten — het Stripe-betalingsbewijs is geen formele factuur. Facturen op verzoek, en standaard waar wettelijk verplicht.</p>
  </div>
</body>
</html>`.trim();

  const textLines = [
    'SeniorEase — Uw lesmateriaal is klaar',
    '',
    `Bestelling: ${order.label}`,
    ...bestelGegevens,
    '',
    'Downloadlinks (geldig ±7 dagen):',
    ...links.map((l) => `- ${l.label}: ${l.url}`),
    '',
    ...(includeConsentConfirmation ? [consentConfirmation, ''] : []),
    'Vragen of factuur nodig? support@seniorease.nl',
  ];

  return {
    subject: `SeniorEase lesmateriaal — ${order.label}`,
    html,
    text: textLines.join('\n'),
  };
}

export async function sendLesmateriaalFulfillmentEmail(params: {
  order: FulfillmentOrder;
  orderId: string;
  /**
   * Alleen true als consent voor déze Stripe-sessie server-side is geverifieerd.
   * Geen aanname / geen standaard-true.
   */
  includeConsentConfirmation?: boolean;
  consentBuyerType?: ConsentBuyerType | null;
  consentText?: string | null;
}): Promise<FulfillmentMailResult> {
  const {
    order,
    orderId,
    includeConsentConfirmation = false,
    consentBuyerType = null,
    consentText = null,
  } = params;
  const allow = evaluateLesmateriaalMailAllowlist(order.email);
  if (!allow.allowed) {
    console.warn('Lesmateriaal fulfillment mail skipped (preview guard):', {
      orderId,
      delivery: 'skipped_preview_guard',
      reason: allow.reason,
      recipientDomain: order.email.includes('@')
        ? order.email.split('@')[1]
        : null,
    });
    return {
      ok: true,
      delivery: 'skipped_preview_guard',
      skipReason: allow.reason,
    };
  }

  const apiKeys = getBrevoApiKeyCandidates();
  if (apiKeys.length === 0) {
    return { ok: false, delivery: 'failed', error: 'BREVO_API_KEY ontbreekt' };
  }

  const mail = buildLesmateriaalFulfillmentMailContent({
    order,
    orderId,
    includeConsentConfirmation,
    consentBuyerType,
    consentText,
  });
  const isLocatiepakket =
    order.kind === 'pakket_b_nl' ||
    order.kind === 'pakket_b_ar_nl' ||
    order.kind === 'pakket_b_combinatie' ||
    order.kind === 'basis_ag';

  const payload = {
    sender: getSender(),
    to: [{ email: order.email }],
    subject: mail.subject,
    htmlContent: mail.html,
    textContent: mail.text,
  };

  let lastError = '';
  for (const apiKey of apiKeys) {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: isLocatiepakket ? AbortSignal.timeout(10_000) : undefined,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });
    if (response.ok) {
      console.log('Lesmateriaal fulfillment mail sent:', {
        orderId,
        delivery: 'sent',
        kind: order.kind,
      });
      return { ok: true, delivery: 'sent' };
    }
    const body = await response.text().catch(() => '');
    lastError = `Brevo ${response.status}: ${body.slice(0, 200)}`;
    console.error('Lesmateriaal fulfillment mail failed:', {
      orderId,
      delivery: 'failed',
      error: lastError,
    });
  }

  return {
    ok: false,
    delivery: 'failed',
    error: lastError || 'Brevo verzenden mislukt',
  };
}
