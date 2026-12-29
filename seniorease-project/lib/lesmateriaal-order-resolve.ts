/**
 * Dispatch: chatgpt_* → ChatGPT fulfillment; anders A–H.
 * Fail-closed: onbekende refs → null.
 */

import {
  parseClientReferenceId,
  resolveFulfillmentOrder,
  type FulfillmentOrder,
} from '@/lib/lesmateriaal-fulfillment';
import { resolveChatgptFulfillmentOrder } from '@/lib/chatgpt-fulfillment';
import { BASISBUNDEL_AG_REFERENCE } from '@/lib/lesmateriaal-bundle-slugs';
import {
  isBlockedPakketBReference,
  resolvePakketBFulfillmentOrder,
} from '@/lib/pakket-b-zelfredzaamheid';

export function resolveOrderFromClientReferenceId(
  raw: string | null | undefined,
  email: string,
): FulfillmentOrder | null {
  const trimmedEmail = email.trim().toLowerCase();
  if (!trimmedEmail.includes('@')) return null;
  if (isBlockedPakketBReference(raw)) return null;

  const chatgpt = resolveChatgptFulfillmentOrder(raw, trimmedEmail);
  if (chatgpt) return chatgpt;

  const pakketB = resolvePakketBFulfillmentOrder(raw, trimmedEmail);
  if (pakketB) return pakketB;

  if (raw?.trim() === BASISBUNDEL_AG_REFERENCE) {
    return resolveFulfillmentOrder({ kind: 'basis_ag', email: trimmedEmail });
  }

  const parsed = parseClientReferenceId(raw);
  if (!parsed) return null;
  return resolveFulfillmentOrder({ ...parsed, email: trimmedEmail });
}
