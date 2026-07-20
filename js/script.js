// Mobile menu toggle (simple show/hide of nav as a dropdown)
const toggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.style.display === 'flex';
    nav.style.display = isOpen ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '100%';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.background = '#faf8f4';
    nav.style.padding = '20px 28px';
    nav.style.borderBottom = '1px solid #e4e0d8';
    toggle.classList.toggle('open');
    toggle.setAttribute('aria-expanded', toggle.classList.contains('open'));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if (window.innerWidth <= 980) nav.style.display = 'none';
  }));
}

// Estimate form: POST to Formspree if configured, otherwise fallback to mailto
const form = document.getElementById('estimateForm');
if (form) {
  form.addEventListener('submit', async function(e){
    e.preventDefault();

    const gotcha = form.querySelector('input[name="_gotcha"]');
    if (gotcha && gotcha.value) {
      // likely bot
      return;
    }

    const showSuccess = () => {
      document.getElementById('formFields').style.display = 'none';
      document.getElementById('formSuccess').classList.add('show');
    };

    const id = form.dataset.formspreeId || '';
    const formData = new FormData(form);

    if (id && id !== 'YOUR_FORM_ID') {
      try {
        const resp = await fetch(`https://formspree.io/f/${id}`, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });
        if (resp.ok) {
          showSuccess();
          return;
        }
      } catch (err) {
        console.warn('Formspree submit failed, falling back to mailto', err);
      }
    }

    // Fallback: open user's mail client with form contents
    const name = encodeURIComponent(form.name.value || '');
    const phone = encodeURIComponent(form.phone.value || '');
    const email = encodeURIComponent(form.email.value || '');
    const service = encodeURIComponent(form.service.value || '');
    const message = encodeURIComponent(form.message.value || '');
    const subject = encodeURIComponent('Estimate Request — AM Flooring Painting and More');
    const body = encodeURIComponent(`Name: ${decodeURIComponent(name)}\nPhone: ${decodeURIComponent(phone)}\nEmail: ${decodeURIComponent(email)}\nService: ${decodeURIComponent(service)}\n\nMessage:\n${decodeURIComponent(message)}`);
    // Use mailto: as last resort (user should replace Formspree ID in the form dataset)
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    showSuccess();
  });
}
