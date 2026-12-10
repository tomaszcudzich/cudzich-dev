'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { content, Lang } from '@/lib/content';
import { MESSENGER } from '@/lib/site';
import { useFinePointer } from '@/lib/useFinePointer';

// Formspree — potwierdzony, dostarczalność przetestowana ręcznie (2026-07).
const FORMSPREE_ID = 'mzdqvpoz';

interface ContactProps {
  lang: Lang;
}

export default function Contact({ lang }: ContactProps) {
  const t = content[lang].contact;
  const f = t.form;

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const [focused, setFocused] = useState<Record<string, boolean>>({});
  // Messenger na telefonie w tej samej karcie — tylko tak iPhone otwiera aplikację (zob. MESSENGER w lib/site.ts).
  const desktop = useFinePointer();

  // Skąd przyszło zapytanie — trafia do treści maila, żeby było wiadomo,
  // czy kontakt jest z wysłanej oferty, z wyszukiwarki, czy bezpośredni.
  const [source, setSource] = useState('');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = ['utm_source', 'utm_medium', 'utm_campaign']
        .map((k) => params.get(k))
        .filter(Boolean)
        .join(' / ');
      const host = document.referrer ? new URL(document.referrer).hostname : '';
      setSource([utm, host && `z: ${host}`].filter(Boolean).join(' | ') || 'wejscie bezposrednie');
    } catch {
      setSource('nieznane');
    }
  }, []);

  const handleFocus = (name: string) => setFocused((s) => ({ ...s, [name]: true }));
  const handleBlur = (name: string, value: string) => {
    if (!value) setFocused((s) => ({ ...s, [name]: false }));
  };

  useEffect(() => {
    if (status === 'sent') formRef.current?.classList.add('is-visible');
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('sent');
        formRef.current?.reset();
        setFocused({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="section" id="kontakt">
      <div className="wrap contact">
        <div className="reveal">
          <h2 className="contact__title">
            <span>{t.title1} </span>
            <em>{t.title2}</em>
          </h2>
          <p className="contact__desc">{t.desc}</p>
          <div className="contact__links">
            {t.links.map((l) => (
              <a className="contact__link" href={l.href} key={l.key} target={l.href.startsWith('mailto') || (l.href === MESSENGER.href && !desktop) ? undefined : '_blank'} rel="noopener noreferrer">
                <span className="ck">{l.key}</span>
                <span className="cv">{l.value}</span>
                <span className="arrow">→</span>
              </a>
            ))}
          </div>
        </div>

        <form
          ref={formRef}
          className={`form reveal${status === 'sent' ? ' sent' : ''}`}
          style={{ ['--reveal-delay' as string]: '120ms' }}
          onSubmit={handleSubmit}
          noValidate
        >
          {(['name', 'email', 'message'] as const).map((field) => {
            const isTextarea = field === 'message';
            const label = field === 'name' ? f.name : field === 'email' ? f.email : f.msg;
            const placeholder = field === 'name' ? f.namePh : field === 'email' ? f.emailPh : f.msgPh;
            const id = `f-${field}`;
            return (
              <div className={`field${focused[field] ? ' focused' : ''}`} key={field}>
                <label htmlFor={id}>{label}</label>
                {isTextarea ? (
                  <textarea
                    id={id}
                    name={field}
                    required
                    placeholder={placeholder}
                    onFocus={() => handleFocus(field)}
                    onBlur={(e) => handleBlur(field, e.target.value)}
                  />
                ) : (
                  <input
                    id={id}
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    required
                    placeholder={placeholder}
                    onFocus={() => handleFocus(field)}
                    onBlur={(e) => handleBlur(field, e.target.value)}
                  />
                )}
              </div>
            );
          })}

          {/* Honeypot — Formspree odrzuca zgłoszenie, jeśli boty wypełnią to pole */}
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
          />
          <input type="hidden" name="_subject" value="Zapytanie ze strony vlcode.pl" />
          <input type="hidden" name="zrodlo" value={source} />

          <div className="form__actions">
            <button className="btn btn--gold" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? '...' : f.send}
            </button>
            <span className="form__note" />
            <span className="form__success">
              <span className="dot" />
              <span>{f.success}</span>
            </span>
            {status === 'error' && (
              <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', color: '#e05a5a' }}>
                {f.error}
              </span>
            )}
          </div>

          <p className="form__rodo">
            {t.rodo.before}
            <Link href="/polityka-prywatnosci">{t.rodo.linkLabel}</Link>
            {t.rodo.after}
          </p>
        </form>
      </div>
    </section>
  );
}
