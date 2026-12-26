interface ContactPayload {
  email: string | null;
  whatsapp_digits: string | null;
}

let cachedContact: ContactPayload | null = null;
let inflight: Promise<ContactPayload | null> | null = null;

function isValidEmail(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length > 3 &&
    value.length <= 254 &&
    !/[\s\r\n]/.test(value) &&
    /^[^@]+@[^@]+\.[^@]+$/.test(value)
  );
}

function isValidWhatsappDigits(value: unknown): value is string {
  return typeof value === 'string' && /^\d{10,15}$/.test(value);
}

async function fetchContactChannels(): Promise<ContactPayload | null> {
  if (cachedContact) return cachedContact;
  if (inflight) return inflight;

  inflight = fetch('/api/contact', {
    method: 'GET',
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
  })
    .then(async (res) => {
      if (!res.ok) return null;
      const raw = (await res.json()) as Record<string, unknown>;
      const parsed: ContactPayload = {
        email: isValidEmail(raw.email) ? raw.email : null,
        whatsapp_digits: isValidWhatsappDigits(raw.whatsapp_digits) ? raw.whatsapp_digits : null,
      };
      cachedContact = parsed;
      return parsed;
    })
    .catch(() => null)
    .finally(() => {
      inflight = null;
    });

  return inflight;
}

function announce(button: HTMLElement, message: string): void {
  const scope = button.closest('[data-contact-scope]');
  const statusEl = scope?.querySelector<HTMLElement>('[data-contact-status]');
  if (statusEl) {
    statusEl.textContent = message;
  }
}

export function initContactActions(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-contact-action]');
  for (const button of buttons) {
    if (button.dataset.bound === 'true') continue;
    button.dataset.bound = 'true';

    button.addEventListener('click', async () => {
      const action = button.dataset.contactAction;
      const loadingMsg = button.dataset.msgLoading ?? '';
      const unavailableMsg = button.dataset.msgUnavailable ?? '';
      const copiedMsg = button.dataset.msgCopied ?? '';
      const prefill = button.dataset.prefill ?? '';
      const subject = button.dataset.subject ?? '';

      if (loadingMsg) announce(button, loadingMsg);
      const data = await fetchContactChannels();

      if (action === 'whatsapp') {
        if (!data?.whatsapp_digits) {
          announce(button, unavailableMsg);
          return;
        }
        const query = prefill ? `?text=${encodeURIComponent(prefill)}` : '';
        const url = `https://wa.me/${data.whatsapp_digits}${query}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        announce(button, '');
        return;
      }

      if (action === 'email') {
        if (!data?.email) {
          announce(button, unavailableMsg);
          return;
        }
        const query = subject ? `?subject=${encodeURIComponent(subject)}` : '';
        window.location.href = `mailto:${data.email}${query}`;
        announce(button, '');
        return;
      }

      if (action === 'copy-email') {
        if (!data?.email) {
          announce(button, unavailableMsg);
          return;
        }
        try {
          await navigator.clipboard.writeText(data.email);
          announce(button, copiedMsg);
        } catch {
          window.location.href = `mailto:${data.email}`;
          announce(button, '');
        }
      }
    });
  }
}
