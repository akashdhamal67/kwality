/**
 * Contact Us Page Client-Side Validation & Honest Routing Handler
 * - Validates required fields and email format without claiming false server submission.
 * - Reports clearly when backend delivery & designated department emails await configuration.
 */
document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.contact-enquiry-form');
  if (!forms.length) return;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  forms.forEach((form) => {
    const statusBox = form.querySelector('.contact-status-box');
    const fields = Array.from(form.querySelectorAll('input, select, textarea'));

    fields.forEach((field) => {
      field.addEventListener('input', () => {
        field.classList.remove('is-invalid');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!statusBox) return;

      const missingLabels = [];
      let invalidEmailField = null;

      fields.forEach((field) => {
        field.classList.remove('is-invalid');
        const val = (field.value || '').trim();
        const isRequired = field.hasAttribute('required');
        const labelEl = form.querySelector(`label[for="${field.id}"]`);
        const labelText = labelEl ? labelEl.textContent.replace('*', '').trim() : field.name;

        if (isRequired && !val) {
          field.classList.add('is-invalid');
          missingLabels.push(labelText);
        } else if (field.type === 'email' && val && !emailPattern.test(val)) {
          field.classList.add('is-invalid');
          invalidEmailField = labelText;
        }
      });

      if (missingLabels.length || invalidEmailField) {
        statusBox.className = 'contact-status-box is-visible contact-status-box--error';
        const parts = [];
        if (missingLabels.length) {
          parts.push(`Please complete required field(s): ${missingLabels.join(', ')}.`);
        }
        if (invalidEmailField) {
          parts.push(`Please enter a valid ${invalidEmailField}.`);
        }
        statusBox.textContent = parts.join(' ');
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const sectionTitle = form.getAttribute('data-section-name') || 'this enquiry stream';
      statusBox.className = 'contact-status-box is-visible contact-status-box--pending';
      statusBox.innerHTML =
        `<strong>Validation Complete — Backend Not Connected Yet:</strong> All required fields for <em>${sectionTitle}</em> are valid, ` +
        `but live submission is awaiting the designated departmental email and backend form handler from Kwality UAE. ` +
        `For immediate assistance, please contact Sharjah HQ on <a href="tel:+97165332153">+971 6 533 2153</a> or <a href="mailto:pureices@emirates.net.ae">pureices@emirates.net.ae</a>.`;
    });
  });
});
