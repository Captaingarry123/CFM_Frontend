export function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return false;
  const inputs = form.querySelectorAll('[required]');
  let valid = true;
  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.style.borderColor = 'var(--red)';
      valid = false;
    } else {
      input.style.borderColor = 'var(--brd)';
    }
  });
  if (!valid) window.alert('Please fill in all required fields.');
  return valid;
}
