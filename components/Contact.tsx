'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { content, Lang } from '@/lib/content';

// Formspree — sprawdź, czy ten formularz jest potwierdzony i wiadomości docierają.
const FORMSPREE_ID = 'mzdqvpoz';

interface ContactProps {
  lang: Lang;
}

const FIELDS = [
  { key: 'imie', name: 'name', type: 'text', required: true, textarea: false },
  { key: 'firma', name: 'company', type: 'text', required: false, textarea: false },
  { key: 'email', name: 'email', type: 'email', required: true, textarea: false },
  { key: 'proces', name: 'message', type: 'text', required: true, textarea: true },
] as const;

export default function Contact({ lang }: ContactProps) {
  const t = content[lang].kontakt;
  const f = t.form;

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const [focused, setFocused] = useState<Record<string, boolean>>({});

  const handleFocus = (name: string) => setFocused((s) => ({ ...s, [name]: true }));
  const handleBlur = (name: string, value: string) => {
    if (!value) setFocused((s) => ({ ...s, [name]: false }));
  };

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

  const labels: Record<string, string> = { imie: f.imie, firma: f.firma, email: f.email, proces: f.proces };
  const placeholders: Record<string, string> = { imie: f.imiePh, firma: f.firmaPh, email: f.emailPh, proces: f.procesPh };

  return (
    <section className="section contact-section" id="kontakt">
      <div className="wrap contact">
        <div className="contact__lead">
          <h2 className="contact__title">{t.title}</h2>
          <p className="contact__desc">{t.desc}</p>
        </div>

        <form
          ref={formRef}
          className="form"
          onSubmit={handleSubmit}
          noValidate
        >
          {FIELDS.map((field) => {
            const id = `f-${field.key}`;
            return (
              <div className={`field${focused[field.key] ? ' focused' : ''}`} key={field.key}>
                <label htmlFor={id}>{labels[field.key]}</label>
                {field.textarea ? (
                  <textarea
                    id={id}
                    name={field.name}
                    required={field.required}
                    placeholder={placeholders[field.key]}
                    onFocus={() => handleFocus(field.key)}
                    onBlur={(e) => handleBlur(field.key, e.target.value)}
                  />
                ) : (
                  <input
                    id={id}
                    type={field.type}
                    name={field.name}
                    required={field.required}
                    placeholder={placeholders[field.key]}
                    onFocus={() => handleFocus(field.key)}
                    onBlur={(e) => handleBlur(field.key, e.target.value)}
                  />
                )}
              </div>
            );
          })}

          <div className="form__actions">
            <button className="btn btn--gold" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? '...' : f.send}
            </button>
            <span className="form__status" role="status" aria-live="polite">
              {status === 'sent' && (
                <span className="form__success">
                  <span className="dot" aria-hidden="true" />
                  <span>{f.success}</span>
                </span>
              )}
            </span>
            {status === 'error' && (
              <span className="form__error" role="alert">{f.error}</span>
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
