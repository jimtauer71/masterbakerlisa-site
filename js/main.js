document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // Highlight current page in nav
  const here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach(a => {
    const target = a.getAttribute('href');
    if (target === here || (here === '' && target === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Fill in business info from config where present
  if (typeof SITE_CONFIG !== 'undefined') {
    document.querySelectorAll('[data-config-email]').forEach(el => {
      el.textContent = SITE_CONFIG.BUSINESS_EMAIL;
      el.href = 'mailto:' + SITE_CONFIG.BUSINESS_EMAIL;
    });
    document.querySelectorAll('[data-config-location]').forEach(el => {
      el.textContent = SITE_CONFIG.BUSINESS_LOCATION;
    });
    document.querySelectorAll('[data-config-phone]').forEach(el => {
      el.textContent = SITE_CONFIG.BUSINESS_PHONE;
      el.href = 'tel:' + SITE_CONFIG.BUSINESS_PHONE.replace(/[^0-9]/g, '');
    });
    document.querySelectorAll('[data-config-instagram]').forEach(el => {
      if (SITE_CONFIG.BUSINESS_INSTAGRAM) el.href = SITE_CONFIG.BUSINESS_INSTAGRAM;
    });
  }
});
