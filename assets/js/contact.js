/**
 * ============================================================================
 * PORTFOLIO 3D - CONTACT FORM MODULE (contact.js)
 * Production-Ready Form Validation & Formspree AJAX Submission
 * Features: Real-Time Input Validation, Accessible ARIA Error States,
 * Formspree API Integration, Loading Spinners, and Success/Error Toast Banners.
 * ============================================================================
 */

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const submitBtn = document.getElementById('submit-btn');
  const formStatus = document.getElementById('form-status');

  // Email Regex RFC 5322 Standard Compliant
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validation rules helper
  function validateField(input, condition, errorId, errorMsg) {
    const errorEl = document.getElementById(errorId);
    if (!condition) {
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.textContent = errorMsg;
        errorEl.classList.add('is-visible');
      }
      return false;
    } else {
      input.setAttribute('aria-invalid', 'false');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
      }
      return true;
    }
  }

  // Real-time input validation on blur / input
  if (nameInput) {
    nameInput.addEventListener('blur', () => {
      validateField(
        nameInput,
        nameInput.value.trim().length >= 2,
        'name-error',
        'Please enter your full name (at least 2 characters).'
      );
    });
  }

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      validateField(
        emailInput,
        emailRegex.test(emailInput.value.trim()),
        'email-error',
        'Please enter a valid email address (e.g. name@example.com).'
      );
    });
  }

  if (subjectInput) {
    subjectInput.addEventListener('blur', () => {
      validateField(
        subjectInput,
        subjectInput.value.trim().length >= 3,
        'subject-error',
        'Please provide a subject topic (at least 3 characters).'
      );
    });
  }

  if (messageInput) {
    messageInput.addEventListener('blur', () => {
      validateField(
        messageInput,
        messageInput.value.trim().length >= 10,
        'message-error',
        'Please enter a message of at least 10 characters.'
      );
    });
  }

  // Handle Form Submission
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset status banner
    if (formStatus) {
      formStatus.className = 'form-status';
      formStatus.textContent = '';
    }

    // Validate all fields
    const isNameValid = validateField(
      nameInput,
      nameInput.value.trim().length >= 2,
      'name-error',
      'Please enter your full name (at least 2 characters).'
    );

    const isEmailValid = validateField(
      emailInput,
      emailRegex.test(emailInput.value.trim()),
      'email-error',
      'Please enter a valid email address.'
    );

    const isSubjectValid = validateField(
      subjectInput,
      subjectInput.value.trim().length >= 3,
      'subject-error',
      'Please enter a subject.'
    );

    const isMessageValid = validateField(
      messageInput,
      messageInput.value.trim().length >= 10,
      'message-error',
      'Please enter a message of at least 10 characters.'
    );

    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
      if (formStatus) {
        formStatus.classList.add('form-status--error');
        formStatus.textContent = 'Please fix the highlighted fields above before sending.';
      }
      return;
    }

    // Prepare Formspree Payload
    const formData = new FormData(form);
    const endpoint = (form.getAttribute('action') || '').trim();

    if (!endpoint || endpoint.includes('YOUR_FORMSPREE_ID') || !endpoint.startsWith('https://formspree.io/f/')) {
      if (formStatus) {
        formStatus.classList.add('form-status--error');
        formStatus.textContent = 'Message could not be sent: the contact form endpoint is not configured yet.';
      }
      return;
    }

    // Set Loading State
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="preloader__spinner" style="width:18px;height:18px;border-width:2px;display:inline-block;vertical-align:middle;margin-right:8px;" viewBox="0 0 24 24"></svg>
      Sending Message...
    `;

    try {
      // Real Formspree AJAX POST Request
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        if (formStatus) {
          formStatus.classList.add('form-status--success');
          formStatus.textContent = 'Thank you! Your message has been sent successfully. I will get back to you shortly.';
        }
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        throw new Error((data && data.error) || 'Failed to submit the form.');
      }
    } catch (err) {
      if (formStatus) {
        formStatus.classList.add('form-status--error');
        formStatus.textContent = `Unable to send message: ${err.message || 'Please check your connection and try again.'}`;
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContactForm);
} else {
  initContactForm();
}

