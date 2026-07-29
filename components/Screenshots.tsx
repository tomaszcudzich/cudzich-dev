'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export type Shot = { src: string; alt: string };

interface Props {
  images: Shot[];
  label: string;
  note: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
}

export default function Screenshots({ images, label, note, closeLabel, prevLabel, nextLabel }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setActive(null), []);
  const go = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, go]);

  return (
    <div className="shots">
      <div className="shots__head">
        <span className="wdr__label shots__label">{label}</span>
        <span className="shots__note">{note}</span>
      </div>
      <ul className="shots__grid">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              className="shots__thumb"
              onClick={() => setActive(i)}
              aria-label={img.alt}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.alt} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      {active !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={images[active].alt}
          onClick={close}
        >
          <button ref={closeRef} type="button" className="lightbox__close" onClick={close} aria-label={closeLabel}>✕</button>
          {images.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              aria-label={prevLabel}
            >‹</button>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="lightbox__img"
            src={images[active].src}
            alt={images[active].alt}
            onClick={(e) => e.stopPropagation()}
          />
          {images.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              aria-label={nextLabel}
            >›</button>
          )}
        </div>
      )}
    </div>
  );
}
