'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { COMPANY } from '@/lib/company';

export default function HerroepenPage() {
  const [naam, setNaam] = useState('');
  const [email, setEmail] = useState('');
  const [bestelling, setBestelling] = useState('');
  const [toelichting, setToelichting] = useState('');
  const [website, setWebsite] = useState('');
  const [formStartedAt] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/lesmateriaal/herroepen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          naam,
          email,
          bestelling,
          toelichting,
          website,
          formStartedAt,
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setError(data.error || 'Het verzoek kon niet worden verzonden.');
        return;
      }
      setDone(true);
    } catch {
      setError('Geen verbinding. Probeer het opnieuw of mail support@seniorease.nl.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-cream">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 py-10 md:py-14">
        <Link
          href="/voorwaarden"
          className="text-gold hover:text-gold-light font-semibold mb-8 inline-flex min-h-[48px] items-center text-senior-xs"
        >
          ← Terug naar voorwaarden
        </Link>
        <h1 className="font-serif font-semibold text-navy mb-3 leading-tight text-senior-2xl">
          Overeenkomst herroepen
        </h1>
        <p className="text-navy/80 text-senior-sm leading-relaxed mb-6">
          Kocht u als consument digitaal lesmateriaal, dan kunt u hier een herroepingsverzoek
          indienen. Wij bevestigen de ontvangst per e-mail. Of het herroepingsrecht nog geldt,
          hangt af van de aankoop en van de toestemming voor directe levering. Zie de{' '}
          <Link href="/voorwaarden" className="text-gold underline">
            voorwaarden
          </Link>
          .
        </p>

        {done ? (
          <p className="rounded-xl bg-paper border border-navy/10 px-5 py-4 text-navy text-senior-sm leading-relaxed">
            Uw verzoek is ontvangen. Als het e-mailadres klopt, sturen wij een ontvangstbevestiging.
            Vragen? Mail {COMPANY.emailSupport}.
          </p>
        ) : (
          <form onSubmit={(e) => void onSubmit(e)} className="space-y-4 bg-paper rounded-xl border border-navy/10 p-5 sm:p-6">
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="herroep-website">Website</label>
              <input
                id="herroep-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="herroep-naam" className="block font-semibold text-navy text-senior-sm mb-2">
                Naam
              </label>
              <input
                id="herroep-naam"
                value={naam}
                onChange={(e) => setNaam(e.target.value)}
                required
                className="w-full min-h-[48px] rounded-xl border-2 border-navy/15 bg-white px-4 py-3 text-senior-base text-navy"
              />
            </div>
            <div>
              <label htmlFor="herroep-email" className="block font-semibold text-navy text-senior-sm mb-2">
                E-mailadres van de bestelling
              </label>
              <input
                id="herroep-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full min-h-[48px] rounded-xl border-2 border-navy/15 bg-white px-4 py-3 text-senior-base text-navy"
              />
            </div>
            <div>
              <label htmlFor="herroep-bestelling" className="block font-semibold text-navy text-senior-sm mb-2">
                Bestelnummer of product
              </label>
              <input
                id="herroep-bestelling"
                value={bestelling}
                onChange={(e) => setBestelling(e.target.value)}
                required
                className="w-full min-h-[48px] rounded-xl border-2 border-navy/15 bg-white px-4 py-3 text-senior-base text-navy"
              />
            </div>
            <div>
              <label htmlFor="herroep-toelichting" className="block font-semibold text-navy text-senior-sm mb-2">
                Toelichting (optioneel)
              </label>
              <textarea
                id="herroep-toelichting"
                value={toelichting}
                onChange={(e) => setToelichting(e.target.value)}
                rows={4}
                className="w-full rounded-xl border-2 border-navy/15 bg-white px-4 py-3 text-senior-base text-navy"
              />
            </div>
            {error ? (
              <p role="alert" className="text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-senior-sm">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 font-semibold rounded-full border-2 bg-gold hover:bg-gold-light text-white border-navy/25 disabled:opacity-60"
            >
              {busy ? 'Even geduld…' : 'Herroeping indienen'}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
