'use client';

import { useState, useEffect } from 'react';
import { Lang } from '@/lib/content';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import DlaKogo from '@/components/DlaKogo';
import Proces from '@/components/Proces';
import Wdrozenia from '@/components/Wdrozenia';
import About from '@/components/About';
import Cennik from '@/components/Cennik';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Page() {
  const [lang, setLang] = useState<Lang>('pl');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('tc-lang') as Lang | null;
      if (saved === 'en') setLang('en');
    } catch {}
  }, []);

  function handleLangChange(l: Lang) {
    setLang(l);
    try { localStorage.setItem('tc-lang', l); } catch {}
  }

  return (
    <>
      <Nav lang={lang} onLangChange={handleLangChange} />
      <main id="top">
        <Hero lang={lang} />
        <Problem lang={lang} />
        <DlaKogo lang={lang} />
        <Proces lang={lang} />
        <Wdrozenia lang={lang} />
        <About lang={lang} />
        <Cennik lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
