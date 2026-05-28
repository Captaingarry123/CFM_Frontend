const MAX_VISIBLE_ITEMS = 6;
const ITEM_HEIGHT = 34;
const MENU_PADDING = 8;

const getCompactMenuHeight = (menu) => {
  const optionCount = menu.querySelectorAll('.co-custom-select-option').length;
  const contentHeight = optionCount * ITEM_HEIGHT + MENU_PADDING;
  return Math.min(contentHeight, MAX_VISIBLE_ITEMS * ITEM_HEIGHT + MENU_PADDING);
};

const SCROLL_BOUNDARY_SELECTORS = ['.co-modal-body', '.co-screen-body', '#content'];

const findScrollBoundary = (wrapper) => {
  for (const sel of SCROLL_BOUNDARY_SELECTORS) {
    const el = wrapper.closest(sel);
    if (el) return el;
  }
  return null;
};

const getMenu = (wrapper) =>
  wrapper._coMenu || wrapper.querySelector('.co-custom-select-menu');

const positionMenu = (wrapper) => {
  const boundary = findScrollBoundary(wrapper);
  const menu = getMenu(wrapper);
  const trigger = wrapper.querySelector('.co-custom-select-trigger');
  if (!menu || !trigger) return;

  const boundaryRect = boundary
    ? boundary.getBoundingClientRect()
    : {
        top: 0,
        left: 0,
        right: window.innerWidth,
        bottom: window.innerHeight,
      };
  const triggerRect = trigger.getBoundingClientRect();
  const compactHeight = getCompactMenuHeight(menu);
  const spaceBelow = boundaryRect.bottom - triggerRect.bottom - 6;
  const spaceAbove = triggerRect.top - boundaryRect.top - 6;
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
  const menu = getMenu(wrapper);
  if (!menu) return;
  menu.style.position = '';
  menu.style.left = '';
  menu.style.top = '';
  menu.style.width = '';
  menu.style.maxHeight = '';
  menu.style.zIndex = '';
};

const closeMenu = (wrapper) => {
  const menu = getMenu(wrapper);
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

export const enhanceCoModalSelects = (root, options = {}) => {
  if (!root) return () => {};

  const ownedMenus = new Set();
  const selector = options.selector || 'select:not([data-co-enhanced])';
  root.querySelectorAll(selector).forEach((select) => {
    if (select.dataset.coSkip === 'true') return;
    if (select.multiple) return;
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
    menu._coWrapper = wrapper;
    wrapper._coMenu = menu;
    ownedMenus.add(menu);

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

      // Move menu under document.body so transformed/overflow ancestors
      // don't break position:fixed coordinates.
      if (menu.parentElement !== document.body) {
        document.body.appendChild(menu);
      }

      // Inherit theme: detect any ancestor that carries the light-theme marker
      // (portal shell when inline, or the modal overlay when wrapper lives
      // inside a createPortal'd modal that isn't a DOM child of the portal).
      const themedAncestor =
        wrapper.closest('.co-theme-light') || root.closest?.('.co-theme-light');
      menu.classList.toggle('co-theme-light', Boolean(themedAncestor));
      const inModal = Boolean(wrapper.closest('.co-modal-overlay'));
      menu.classList.toggle('co-menu-from-modal', inModal);

      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      wrapper.classList.add('open');
      positionMenu(wrapper);
    });

    select.parentNode.insertBefore(wrapper, select);
    wrapper.append(select, trigger);
    syncValue();
  });

  const handleDocumentClick = () => closeAllMenus(root, null);
  const handleReposition = () => {
    root.querySelectorAll('.co-custom-select.open').forEach(positionMenu);
  };

  document.addEventListener('click', handleDocumentClick);
  window.addEventListener('resize', handleReposition);
  window.addEventListener('scroll', handleReposition, { passive: true, capture: true });

  const scrollHosts = new Set();
  SCROLL_BOUNDARY_SELECTORS.forEach((sel) => {
    root.querySelectorAll(sel).forEach((el) => scrollHosts.add(el));
  });
  scrollHosts.forEach((el) => {
    el.addEventListener('scroll', handleReposition, { passive: true });
  });

  return () => {
    document.removeEventListener('click', handleDocumentClick);
    window.removeEventListener('resize', handleReposition);
    window.removeEventListener('scroll', handleReposition, { capture: true });
    scrollHosts.forEach((el) => {
      el.removeEventListener('scroll', handleReposition);
    });
    // Remove menus we created so they don't pile up.
    ownedMenus.forEach((menu) => {
      if (menu.parentElement) menu.remove();
    });
    ownedMenus.clear();
  };
};
