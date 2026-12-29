'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export const WINKEL_QUERY_KEY = 'seniorease-winkel-query';

export function WinkelTerugLink({
  fallback = '/lesmateriaal',
  label = 'Terug naar lesmateriaal',
}: {
  fallback?: string;
  label?: string;
}) {
  const [href, setHref] = useState(fallback);

  useEffect(() => {
    const query = sessionStorage.getItem(WINKEL_QUERY_KEY);
    if (query) setHref(`/lesmateriaal?${query}`);
  }, []);

  return (
    <Link
      href={href}
      className="text-gold hover:text-gold-light font-semibold mb-4 md:mb-8 inline-flex text-senior-sm min-h-[44px] items-center"
    >
      ← {label}
    </Link>
  );
}
