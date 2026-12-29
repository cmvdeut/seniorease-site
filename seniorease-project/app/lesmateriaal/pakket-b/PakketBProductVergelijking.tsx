'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import {
  PakketBTaalVergelijking,
  type PakketBVergelijkingPreview,
} from './PakketBTaalVergelijking';

export function PakketBProductVergelijking() {
  const [open, setOpen] = useState<PakketBVergelijkingPreview | null>(null);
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
      <PakketBTaalVergelijking
        onPreview={(preview) => {
          triggerRef.current = document.activeElement instanceof HTMLButtonElement
            ? document.activeElement
            : null;
          setOpen(preview);
        }}
      />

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
