const MAX_VISIBLE_ITEMS = 6;
const ITEM_HEIGHT = 34;
const MENU_PADDING = 8;

const getCompactMenuHeight = (menu) => {
  const optionCount = menu.querySelectorAll('.co-custom-select-option').length;
  const contentHeight = optionCount * ITEM_HEIGHT + MENU_PADDING;
  return Math.min(contentHeight, MAX_VISIBLE_ITEMS * ITEM_HEIGHT + MENU_PADDING);
};

const positionMenu = (wrapper) => {
  const modalBody = wrapper.closest('.co-modal-body');
  const menu = wrapper.querySelector('.co-custom-select-menu');
  const trigger = wrapper.querySelector('.co-custom-select-trigger');
  if (!modalBody || !menu || !trigger) return;

  const bodyRect = modalBody.getBoundingClientRect();
  const triggerRect = trigger.getBoundingClientRect();
  const compactHeight = getCompactMenuHeight(menu);
  const spaceBelow = bodyRect.bottom - triggerRect.bottom - 6;
  const spaceAbove = triggerRect.top - bodyRect.top - 6;
  const openUp = spaceBelow < compactHeight && spaceAbove > spaceBelow;
  const maxHeight = Math.min(compactHeight, Math.max(120, openUp ? spaceAbove : spaceBelow));

  menu.style.position = 'fixed';
  menu.style.left = `${triggerRect.left}px`;
  menu.style.width = `${triggerRect.width}px`;
  menu.style.maxHeight = `${maxHeight}px`;
  menu.style.zIndex = '10001';
  menu.style.top = openUp
    ? `${triggerRect.top - maxHeight}px`
    : `${triggerRect.bottom}px`;

  const selected = menu.querySelector('.co-custom-select-option.selected');
  if (selected) {
    selected.scrollIntoView({ block: 'nearest' });
  }
};

const resetMenuPosition = (wrapper) => {
  const menu = wrapper.querySelector('.co-custom-select-menu');
  if (!menu) return;
  menu.style.position = '';
  menu.style.left = '';
  menu.style.top = '';
  menu.style.width = '';
  menu.style.maxHeight = '';
  menu.style.zIndex = '';
};

const closeMenu = (wrapper) => {
  const menu = wrapper.querySelector('.co-custom-select-menu');
  const trigger = wrapper.querySelector('.co-custom-select-trigger');
  if (!menu || !trigger) return;

  menu.hidden = true;
  trigger.setAttribute('aria-expanded', 'false');
  wrapper.classList.remove('open');
  resetMenuPosition(wrapper);
};

const closeAllMenus = (root, except) => {
  root.querySelectorAll('.co-custom-select.open').forEach((wrapper) => {
    if (wrapper !== except) closeMenu(wrapper);
  });
};

export const enhanceCoModalSelects = (root) => {
  if (!root) return () => {};

  root.querySelectorAll('.co-modal-body select:not([data-co-enhanced])').forEach((select) => {
    select.dataset.coEnhanced = 'true';
    select.classList.add('co-custom-select-native');
    select.tabIndex = -1;

    const wrapper = document.createElement('div');
    wrapper.className = 'co-custom-select';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'co-custom-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const valueEl = document.createElement('span');
    valueEl.className = 'co-custom-select-value';

    const chevron = document.createElement('i');
    chevron.className = 'fa-solid fa-chevron-down co-custom-select-chevron';
    chevron.setAttribute('aria-hidden', 'true');

    trigger.append(valueEl, chevron);

    const menu = document.createElement('div');
    menu.className = 'co-custom-select-menu';
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;

    const syncValue = () => {
      const selected = select.options[select.selectedIndex];
      valueEl.textContent = selected?.text || 'Select';
      menu.querySelectorAll('.co-custom-select-option').forEach((optionBtn, idx) => {
        optionBtn.classList.toggle('selected', idx === select.selectedIndex);
      });
    };

    Array.from(select.options).forEach((option, index) => {
      const optionBtn = document.createElement('button');
      optionBtn.type = 'button';
      optionBtn.className = 'co-custom-select-option';
      optionBtn.setAttribute('role', 'option');
      optionBtn.textContent = option.text;
      optionBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        select.selectedIndex = index;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        syncValue();
        closeMenu(wrapper);
      });
      menu.appendChild(optionBtn);
    });

    trigger.addEventListener('click', (event) => {
      event.stopPropagation();
      if (wrapper.classList.contains('open')) {
        closeMenu(wrapper);
        return;
      }
      closeAllMenus(root, wrapper);
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      wrapper.classList.add('open');
      positionMenu(wrapper);
    });

    select.parentNode.insertBefore(wrapper, select);
    wrapper.append(select, trigger, menu);
    syncValue();
  });

  const handleDocumentClick = () => closeAllMenus(root, null);
  const handleReposition = () => {
    root.querySelectorAll('.co-custom-select.open').forEach(positionMenu);
  };

  document.addEventListener('click', handleDocumentClick);
  window.addEventListener('resize', handleReposition);
  root.querySelectorAll('.co-modal-body').forEach((body) => {
    body.addEventListener('scroll', handleReposition, { passive: true });
  });

  return () => {
    document.removeEventListener('click', handleDocumentClick);
    window.removeEventListener('resize', handleReposition);
    root.querySelectorAll('.co-modal-body').forEach((body) => {
      body.removeEventListener('scroll', handleReposition);
    });
  };
};
