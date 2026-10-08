export const DATE_INPUT_SELECTOR =
  'input[type="date"]:not([data-date-enhanced]):not([data-no-date-enhance]), input[type="time"]:not([data-date-enhanced]):not([data-no-date-enhance]), input[type="datetime-local"]:not([data-date-enhanced]):not([data-no-date-enhance]), input[type="month"]:not([data-date-enhanced]):not([data-no-date-enhance])';

const getIconClass = (type) => {
  if (type === 'time') return 'fa-regular fa-clock';
  if (type === 'month') return 'fa-regular fa-calendar-days';
  return 'fa-regular fa-calendar';
};

const openPicker = (input) => {
  if (input.disabled || input.readOnly) return;
  if (typeof input.showPicker === 'function') {
    try {
      input.showPicker();
      return;
    } catch {
      // showPicker can throw if not triggered by user gesture
    }
  }
  input.focus();
};

export const enhanceDateInputs = (root, options = {}) => {
  if (!root) return 0;

  const selector = options.selector || DATE_INPUT_SELECTOR;
  let count = 0;

  root.querySelectorAll(selector).forEach((input) => {
    if (input.dataset.dateEnhanced === 'true') return;
    if (input.closest('.f25-screen')) return;
    input.dataset.dateEnhanced = 'true';
    input.classList.add('date-input-enhanced');
    count += 1;

    let wrap = input.closest('.date-input-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'date-input-wrap';
      input.parentNode.insertBefore(wrap, input);
      wrap.appendChild(input);

      const icon = document.createElement('span');
      icon.className = 'date-input-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = `<i class="${getIconClass(input.type)}"></i>`;
      wrap.appendChild(icon);
    }

    input.addEventListener('click', () => openPicker(input));
  });

  return count;
};

export const mountDateInputEnhancer = (root = document.body) => {
  enhanceDateInputs(root);

  let timer = null;
  const observer = new MutationObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => enhanceDateInputs(root), 40);
  });

  observer.observe(root, { childList: true, subtree: true });

  return () => {
    clearTimeout(timer);
    observer.disconnect();
  };
};
