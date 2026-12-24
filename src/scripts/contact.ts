/** Contact form, delivered through Web3Forms. */

const accessKey = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY ?? '';
const form = document.getElementById('contact-form') as HTMLFormElement;
const status = document.getElementById('contact-form-status') as HTMLElement;
const submit = form.querySelector('button') as HTMLButtonElement;

function report(message: string, ok = false) {
  status.classList.toggle('ok', ok);
  status.textContent = message;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  report('');

  if (!accessKey) {
    report('Contact form is not configured. Add PUBLIC_WEB3FORMS_ACCESS_KEY to your environment and rebuild.');
    return;
  }

  const fd = new FormData(form);
  const email = String(fd.get('email') ?? '').trim();
  const message = String(fd.get('message') ?? '').trim();

  submit.disabled = true;
  submit.textContent = 'Sending…';

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: 'Portfolio contact',
        from_name: email.includes('@') ? email.split('@')[0] : 'Portfolio visitor',
        email,
        message,
      }),
    });
    const data = await res.json();

    if (data.success) {
      report('Thanks — your message was sent. I’ll get back to you soon.', true);
      form.reset();
    } else {
      report(typeof data.message === 'string' ? data.message : 'Something went wrong. Try email or LinkedIn instead.');
    }
  } catch {
    report('Network error. Please try again or use the email link above.');
  } finally {
    submit.disabled = false;
    submit.textContent = 'Send message';
  }
});
