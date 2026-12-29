'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import { PAKKET_B_AR_NL_VOORBEELDEN, PAKKET_B_VOORBEELDEN } from './pakket-b-data';

type Beeld = (typeof PAKKET_B_VOORBEELDEN)[number] | (typeof PAKKET_B_AR_NL_VOORBEELDEN)[number];

export function PakketBInkijk({
  beelden = PAKKET_B_VOORBEELDEN,
}: {
  beelden?: readonly Beeld[];
}) {
  const [open, setOpen] = useState<Beeld | null>(null);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(null);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <div>
      <ul
        className={`grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0 items-stretch ${
          beelden.length > 2 ? 'lg:grid-cols-3' : ''
        }`}
      >
        {beelden.map((beeld) => (
          <li key={beeld.id}>
            <figure className="m-0 h-full">
              <button
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setOpen(beeld);
                }}
                className="flex h-full w-full flex-col rounded-xl border border-navy/10 bg-paper p-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                aria-label={`Vergroot: ${beeld.alt}`}
              >
                <span
                  className={`relative flex w-full items-center justify-center overflow-hidden rounded-lg bg-cream ${
                    'wide' in beeld && beeld.wide ? 'aspect-video' : 'aspect-[3/4]'
                  }`}
                >
                  <Image
                    src={beeld.src}
                    alt=""
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 300px, 45vw"
                  />
                </span>
                <span className="mt-2 block text-gold font-bold text-senior-xs leading-snug uppercase tracking-wide break-words">
                  {beeld.label}
                </span>
              </button>
            </figure>
          </li>
        ))}
      </ul>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={() => setOpen(null)}
        >
          <div
            ref={dialogRef}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-xl bg-cream p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <p id={titleId} className="text-navy text-senior-sm font-semibold m-0">
                {open.label}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(null)}
                className="min-h-touch min-w-[44px] rounded-full border border-navy/20 bg-paper px-4 text-navy font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                Sluiten
              </button>
            </div>
            <Image
              src={open.src}
              alt={open.alt}
              width={open.width}
              height={open.height}
              className="h-auto w-full"
              sizes="100vw"
            />
            <p className="mt-3 text-navy/75 text-senior-sm leading-relaxed">{open.caption}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
