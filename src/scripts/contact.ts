// Contact form: client-side validation, then POST to the Worker at /api/contact.
// The Worker validates everything again; this layer is only for quick feedback.
const form = document.getElementById('contact-form') as HTMLFormElement | null;

if (form) {
  const status = form.querySelector<HTMLElement>('.form-status')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = submit.querySelector('span')!;

  // Messages follow the page language (<html lang>).
  const m =
    document.documentElement.lang === 'id'
      ? {
          nameShort: 'Masukkan nama Anda.',
          nameLong: 'Nama maksimal 100 karakter.',
          email: 'Masukkan alamat email yang valid.',
          msgShort: 'Tulis minimal 10 karakter.',
          msgLong: 'Pesan maksimal 5.000 karakter.',
          fix: 'Perbaiki kolom yang ditandai lalu kirim lagi.',
          sending: 'Mengirim',
          sent: 'Pesan terkirim. Saya akan membalas lewat email.',
          failed: 'Pesan gagal dikirim. Silakan email saya langsung.',
          send: 'Kirim pesan',
        }
      : {
          nameShort: 'Enter your name.',
          nameLong: 'Keep the name under 100 characters.',
          email: 'Enter a valid email address.',
          msgShort: 'Write at least 10 characters.',
          msgLong: 'Keep the message under 5,000 characters.',
          fix: 'Fix the highlighted fields and send again.',
          sending: 'Sending',
          sent: 'Message sent. I will reply by email.',
          failed: 'The message could not be sent. Email me directly instead.',
          send: 'Send message',
        };

  const rules: Record<string, (v: string) => string> = {
    name: (v) => (v.length < 2 ? m.nameShort : v.length > 100 ? m.nameLong : ''),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254 ? '' : m.email),
    message: (v) => (v.length < 10 ? m.msgShort : v.length > 5000 ? m.msgLong : ''),
  };

  function validate(field: HTMLInputElement | HTMLTextAreaElement): boolean {
    const error = rules[field.name]?.(field.value.trim()) ?? '';
    const slot = document.getElementById(`${field.id}-err`);
    if (slot) slot.textContent = error;
    field.setAttribute('aria-invalid', String(Boolean(error)));
    return !error;
  }

  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-validate]')];
  fields.forEach((f) => f.addEventListener('blur', () => validate(f)));

  const setStatus = (state: 'ok' | 'error' | '', text: string) => {
    status.dataset.state = state;
    status.textContent = text;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) {
      invalid[0]!.focus();
      setStatus('error', m.fix);
      return;
    }

    submit.disabled = true;
    label.textContent = m.sending;
    setStatus('', '');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('ok', m.sent);
    } catch {
      setStatus('error', m.failed);
    } finally {
      submit.disabled = false;
      label.textContent = m.send;
    }
  });
}
