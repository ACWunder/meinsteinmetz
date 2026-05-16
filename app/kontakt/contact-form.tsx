'use client';
import { useState } from 'react';
import { sendContact } from './actions';

type FormState = 'idle' | 'submitting' | 'ok' | 'error';

export default function ContactForm() {
  const [state, setState] = useState<FormState>('idle');
  const [errMsg, setErrMsg] = useState<string>('');

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setState('submitting');
        setErrMsg('');
        const fd = new FormData(e.currentTarget);
        try {
          const res = await sendContact(fd);
          if (res.ok) {
            setState('ok');
            (e.target as HTMLFormElement).reset();
          } else {
            setState('error');
            setErrMsg(res.error ?? 'Unbekannter Fehler.');
          }
        } catch (err: any) {
          setState('error');
          setErrMsg(err?.message ?? 'Übermittlung fehlgeschlagen.');
        }
      }}
      className="space-y-7"
      aria-busy={state === 'submitting'}
    >
      <Field name="name" label="Name" required />
      <Field name="email" label="E-Mail-Adresse" type="email" required />
      <Field name="phone" label="Telefonnummer (optional)" type="tel" />
      <Field name="friedhof" label="Friedhof / Grabadresse (optional)" />
      <Field name="message" label="Nachricht" required multiline />

      {/* Honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off"
        className="absolute -left-[9999px]" aria-hidden />

      <p className="text-[12px] text-anthracite-500 leading-relaxed">
        Mit dem Absenden bestätigen Sie, unsere Datenschutzhinweise gelesen zu haben.
        Felder mit * sind erforderlich.
      </p>

      <button
        type="submit"
        disabled={state === 'submitting'}
        className="inline-flex items-center gap-3 border-b border-anthracite-900 pb-1 text-[12px] uppercase tracking-widest2 text-anthracite-900 hover:border-bronze hover:text-bronzeDark transition-colors disabled:opacity-50"
      >
        {state === 'submitting' ? 'Wird gesendet …' : 'Nachricht senden'} <span>→</span>
      </button>

      {state === 'ok' && (
        <p className="text-[14px] text-bronzeDark border-t border-anthracite-200 pt-5">
          Danke. Wir melden uns sobald wie möglich bei Ihnen zurück.
        </p>
      )}
      {state === 'error' && (
        <p className="text-[14px] text-deepred border-t border-anthracite-200 pt-5">
          {errMsg}
        </p>
      )}
    </form>
  );
}

interface FieldProps {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
}

function Field({ name, label, type = 'text', required, multiline }: FieldProps) {
  const id = `f-${name}`;
  const cls =
    'mt-2 block w-full bg-transparent border-0 border-b border-anthracite-300 focus:border-bronze focus:ring-0 px-0 py-2.5 text-[15px] text-anthracite-900 placeholder-anthracite-400 outline-none transition-colors';
  return (
    <div>
      <label htmlFor={id} className="text-[11px] uppercase tracking-widest2 text-anthracite-600">
        {label}{required && ' *'}
      </label>
      {multiline ? (
        <textarea id={id} name={name} required={required} rows={5} className={cls} />
      ) : (
        <input id={id} name={name} type={type} required={required} className={cls} />
      )}
    </div>
  );
}
