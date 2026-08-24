/* Contact form — EmailJS integration
   Setup:
   1. Create an EmailJS account: https://www.emailjs.com/
   2. Replace SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY below
   3. The form fields map to template vars: from_name, from_email, subject, message
*/
const EMAILJS_CONFIG = {
  SERVICE_ID:  'YOUR_SERVICE_ID',
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
  PUBLIC_KEY:  'YOUR_PUBLIC_KEY',
};

function initContact() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const msg = document.getElementById('formMsg');
  const submitBtn = form.querySelector('button[type="submit"]');

  // Init EmailJS if available
  if (window.emailjs && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init({ publicKey: EMAILJS_CONFIG.PUBLIC_KEY });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.className = 'form-msg';
    msg.textContent = '';

    const data = {
      from_name:  form.name.value.trim(),
      from_email: form.email.value.trim(),
      subject:    form.subject.value.trim(),
      message:    form.message.value.trim(),
    };
    if (!data.from_name || !data.from_email || !data.message) {
      msg.className = 'form-msg error';
      msg.textContent = 'Please fill in name, email and message.';
      return;
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    try {
      if (!window.emailjs || EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        // Demo fallback when EmailJS isn't configured yet
        await new Promise(r => setTimeout(r, 900));
        msg.className = 'form-msg success';
        msg.innerHTML = '✓ Message captured (EmailJS not configured yet — edit <code>js/contact.js</code>).';
        form.reset();
      } else {
        await emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, data);
        msg.className = 'form-msg success';
        msg.textContent = '✓ Thank you! Your message has been sent.';
        form.reset();
      }
    } catch (err) {
      console.error(err);
      msg.className = 'form-msg error';
      msg.textContent = '✗ Sorry, something went wrong. Please try again.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}
