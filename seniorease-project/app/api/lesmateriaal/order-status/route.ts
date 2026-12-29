import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import {
  createDownloadToken,
  downloadUrlForOrderAsset,
  zipBundleLabel,
  zipFileIdForOrder,
  buildDownloadUrl,
} from '@/lib/lesmateriaal-fulfillment';
import { resolveOrderFromClientReferenceId } from '@/lib/lesmateriaal-order-resolve';
import { getSiteBaseUrl } from '@/lib/site-base-url';
import { isProductSpecificSessionsReference } from '@/lib/pakket-b-zelfredzaamheid';
import {
  getConsentByStripeSessionId,
  getFulfillmentByStripeSessionId,
  verifyConsentForOrder,
} from '@/lib/lesmateriaal-consent-store';
import { isNeonConfigured } from '@/lib/db/neon';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return null;
  return new Stripe(key);
}

export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get('session_id')?.trim();
  if (!sessionId || !sessionId.startsWith('cs_')) {
    return NextResponse.json({ error: 'Ongeldige session_id' }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: 'Stripe niet geconfigureerd' },
      { status: 503 },
    );
  }

  let session: Stripe.Checkout.Session;
  try {
    session = await stripe.checkout.sessions.retrieve(sessionId);
  } catch (err) {
    console.error('order-status retrieve failed:', err);
    return NextResponse.json({ error: 'Sessie niet gevonden' }, { status: 404 });
  }

  const referenceId = session.client_reference_id || '';
  const productSpecific = isProductSpecificSessionsReference(referenceId);
  if (session.payment_status !== 'paid') {
    return NextResponse.json({
      status: 'pending',
      message: 'Betaling is nog niet afgerond.',
    });
  }

  const email =
    session.customer_details?.email?.trim()?.toLowerCase() ||
    session.customer_email?.trim()?.toLowerCase() ||
    undefined;

  if (!email) {
    return NextResponse.json({
      status: 'paid',
      email: null,
      label: 'Uw bestelling',
      message:
        'Betaling ontvangen. De downloadlinks staan in uw e-mail. Controleer ook ongewenste e-mail.',
      downloads: [],
    });
  }

  const order = resolveOrderFromClientReferenceId(session.client_reference_id, email);
  if (!order) {
    return NextResponse.json({
      status: 'paid',
      email,
      label: 'Uw bestelling',
      message: 'Betaling ontvangen. Neem contact op als u geen e-mail heeft gekregen.',
      downloads: [],
    });
  }

  if (productSpecific) {
    if (!isNeonConfigured()) {
      return NextResponse.json({
        status: 'paid',
        email,
        label: order.label,
        kind: order.kind,
        price: order.price,
        message:
          'Betaling ontvangen. De download volgt nadat de toestemming en de bevestigingsmail zijn gecontroleerd.',
        downloads: [],
      });
    }
    try {
      const consent = await getConsentByStripeSessionId(session.id);
      const consentOk = consent
        ? verifyConsentForOrder({
            consent,
            email,
            referenceId,
            stripeSessionId: session.id,
          })
        : false;
      const fulfillment = await getFulfillmentByStripeSessionId(session.id);
      const mailSent = fulfillment?.status === 'completed' || fulfillment?.status === 'mail_sent';
      if (!consentOk || !mailSent) {
        return NextResponse.json({
          status: 'paid',
          email,
          label: order.label,
          kind: order.kind,
          price: order.price,
          message:
            'Betaling ontvangen. De bevestiging en downloadlinks volgen per e-mail. Daarna kunt u hier downloaden.',
          downloads: [],
        });
      }
    } catch (err) {
      console.error('order-status consent/fulfillment check failed:', err);
      return NextResponse.json({
        status: 'paid',
        email,
        label: order.label,
        kind: order.kind,
        price: order.price,
        message:
          'Betaling ontvangen. De downloadlinks volgen per e-mail. Controleer ook ongewenste e-mail.',
        downloads: [],
      });
    }
  }

  const baseUrl = getSiteBaseUrl();
  let downloads: {
    label: string;
    url: string;
    available: boolean;
    primary?: boolean;
  }[] = [];

  try {
    const zipId = zipFileIdForOrder(order);
    if (zipId) {
      const token = createDownloadToken({
        fileId: zipId,
        orderId: session.id,
        email: order.email,
      });
      downloads.push({
        label: zipBundleLabel(zipId),
        url: buildDownloadUrl(baseUrl, token),
        // Geen fs-check hier: voorkomt dat ~100MB PDF’s in deze function bundelen.
        available: true,
        primary: true,
      });
    }

    const courseOrder =
      order.kind === 'pakket_b_nl' ||
      order.kind === 'pakket_b_ar_nl' ||
      order.kind === 'pakket_b_combinatie';
    const zipPrimary = order.kind === 'chatgpt' || courseOrder;
    downloads.push(
      ...order.assets.map((asset) => {
        const token = createDownloadToken({
          fileId: asset.fileId,
          orderId: session.id,
          email: order.email,
        });
        return {
          label:
            zipPrimary && order.assets.length === 1 ? 'Download ZIP' : asset.label,
          url: downloadUrlForOrderAsset(baseUrl, token, order.kind, asset.fileId),
          available: true,
          primary: zipPrimary,
        };
      }),
    );
  } catch (err) {
    console.error('order-status token error:', err);
    return NextResponse.json({
      status: 'paid',
      email: order.email,
      label: order.label,
      message:
        'Betaling ontvangen. Downloadlinks staan in uw e-mail (of volgen zo).',
      downloads: [],
    });
  }

  return NextResponse.json({
    status: 'paid',
    email: order.email,
    label: order.label,
    price: order.price,
    kind: order.kind,
    message:
      'Uw betaling is gelukt. U kunt hieronder downloaden; dezelfde links staan in uw e-mail.',
    downloads,
  });
}
