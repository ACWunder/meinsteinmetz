'use server';

interface ContactResult {
  ok: boolean;
  error?: string;
}

export async function sendContact(fd: FormData): Promise<ContactResult> {
  // Honeypot: any bot will fill this hidden field.
  if (fd.get('website')) return { ok: true };

  const name = String(fd.get('name') ?? '').trim();
  const email = String(fd.get('email') ?? '').trim();
  const phone = String(fd.get('phone') ?? '').trim();
  const friedhof = String(fd.get('friedhof') ?? '').trim();
  const message = String(fd.get('message') ?? '').trim();

  if (!name || !email || !message) {
    return { ok: false, error: 'Bitte füllen Sie Name, E-Mail und Nachricht aus.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Bitte geben Sie eine gültige E-Mail-Adresse an.' };
  }
  if (message.length < 5) {
    return { ok: false, error: 'Die Nachricht ist zu kurz.' };
  }

  // Mock-Übermittlung: in einer echten Umgebung würde hier z.B. ein Mail-Service
  // (Resend, Postmark, SMTP) angebunden. Aktuell protokollieren wir nur.
  // eslint-disable-next-line no-console
  console.info('[kontakt]', {
    at: new Date().toISOString(),
    name, email, phone, friedhof,
    message: message.slice(0, 500),
  });

  return { ok: true };
}
