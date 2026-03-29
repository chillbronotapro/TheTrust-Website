// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function () {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('active');
      menuToggle.setAttribute(
        'aria-expanded',
        menuToggle.getAttribute('aria-expanded') === 'false' ? 'true' : 'false'
      );
    });

    // Close menu when a link is clicked
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function () {
        nav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Form handling
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      
      // Basic form validation
      const inputs = this.querySelectorAll('input[required], textarea[required], select[required]');
      let isValid = true;

      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.classList.add('error');
          isValid = false;
        } else {
          input.classList.remove('error');
        }
      });

      if (isValid) {
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.textContent = 'Thank you! Your message has been sent successfully.';
        successMsg.setAttribute('role', 'alert');
        this.insertAdjacentElement('beforebegin', successMsg);

        // Reset form
        this.reset();

        // Remove success message after 5 seconds
        setTimeout(() => successMsg.remove(), 5000);
      } else {
        const errorMsg = document.createElement('div');
        errorMsg.className = 'error-message';
        errorMsg.textContent = 'Please fill out all required fields.';
        errorMsg.setAttribute('role', 'alert');
        this.insertAdjacentElement('beforebegin', errorMsg);

        setTimeout(() => errorMsg.remove(), 5000);
      }
    });
  });

  // Image lazy loading (modern browsers)
  if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.getAttribute('data-src');
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
});

// Alert styling (add to CSS or create separate file)
const style = document.createElement('style');
style.textContent = `
  .success-message, .error-message {
    padding: 1rem 1.5rem;
    margin-bottom: 1.5rem;
    border-radius: 4px;
    font-weight: 500;
  }

  .success-message {
    background-color: #D1FAE5;
    color: #065F46;
    border-left: 4px solid #10B981;
  }

  .error-message {
    background-color: #FEE2E2;
    color: #7F1D1D;
    border-left: 4px solid #EF4444;
  }

  input.error, textarea.error, select.error {
    border-color: #DC2626;
    background-color: rgba(220, 38, 38, 0.05);
  }
`;
document.head.appendChild(style);
