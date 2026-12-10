'use client';

import { useEffect, useState } from 'react';

/** Czy urządzenie ma precyzyjny wskaźnik (mysz) — czyli komputer, a nie telefon. Po stronie serwera: false. */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    setFine(window.matchMedia('(pointer: fine)').matches);
  }, []);
  return fine;
}
