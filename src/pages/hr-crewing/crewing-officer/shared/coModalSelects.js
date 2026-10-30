import { bindCustomSelectMenuScroll } from '../../../../utils/customSelectMenuScroll';

const MAX_VISIBLE_ITEMS = 13;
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

const getMenuZIndex = (wrapper) => {
  if (wrapper.closest('.co-modal-overlay')) return '50000';
  return '10001';
};

const positionMenu = (wrapper, { scrollSelectedIntoView = false } = {}) => {
  const menu = getMenu(wrapper);
  const trigger = wrapper.querySelector('.co-custom-select-trigger');
  if (!menu || !trigger) return;

  // The menu uses position:fixed and floats above the layout, so the natural
  // bound is the viewport — not the screen-body / modal scroll container.
  const triggerRect = trigger.getBoundingClientRect();
  const compactHeight = getCompactMenuHeight(menu);
  const VIEWPORT_GUTTER = 12;
  const spaceBelow = window.innerHeight - triggerRect.bottom - VIEWPORT_GUTTER;
  const spaceAbove = triggerRect.top - VIEWPORT_GUTTER;
  const openUp = spaceBelow < compactHeight && spaceAbove > spaceBelow;
  const availableSpace = openUp ? spaceAbove : spaceBelow;
  const maxHeight = Math.min(compactHeight, Math.max(160, availableSpace));

  menu.style.position = 'fixed';
  menu.style.left = `${triggerRect.left}px`;
  menu.style.width = `${triggerRect.width}px`;
  menu.style.maxHeight = `${maxHeight}px`;
  menu.style.overflowY = 'auto';
  menu.style.overflowX = 'hidden';
  menu.style.zIndex = getMenuZIndex(wrapper);
  menu.style.top = openUp
    ? `${Math.max(VIEWPORT_GUTTER, triggerRect.top - maxHeight)}px`
    : `${triggerRect.bottom}px`;

  // Force a bounded scroll container — maxHeight alone can fail to clip in portaled menus.
  menu.style.height = 'auto';
  if (menu.scrollHeight > maxHeight) {
    menu.style.height = `${maxHeight}px`;
  }

  if (scrollSelectedIntoView) {
    const selected = menu.querySelector('.co-custom-select-option.selected');
    if (selected) {
      selected.scrollIntoView({ block: 'nearest' });
    }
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
  menu.style.height = '';
  menu.style.overflowY = '';
  menu.style.overflowX = '';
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

const openMenu = (root, wrapper) => {
  const menu = getMenu(wrapper);
  const trigger = wrapper.querySelector('.co-custom-select-trigger');
  if (!menu || !trigger) return;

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
    wrapper.closest('.co-theme-light, .supt-theme-light, .cm-theme-light')
    || root.closest?.('.co-theme-light, .supt-theme-light, .cm-theme-light');
  menu.classList.toggle('co-theme-light', Boolean(themedAncestor));
  const inModal = Boolean(wrapper.closest('.co-modal-overlay'));
  menu.classList.toggle('co-menu-from-modal', inModal);
  menu.classList.toggle('ers-emergency-select-menu', Boolean(wrapper.closest('.ers-modal-overlay')));

  menu.hidden = false;
  trigger.setAttribute('aria-expanded', 'true');
  wrapper.classList.add('open');
  positionMenu(wrapper, { scrollSelectedIntoView: true });
};

const buildSingleSelect = (select, root, ownedMenus) => {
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
  bindCustomSelectMenuScroll(menu);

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
    openMenu(root, wrapper);
  });

  select.parentNode.insertBefore(wrapper, select);
  wrapper.append(select, trigger);
  syncValue();
};

const buildMultiSelect = (select, root, ownedMenus) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'co-custom-select co-custom-select-multi';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className =
    'co-custom-select-trigger co-custom-select-trigger-multi';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const valueEl = document.createElement('span');
  valueEl.className = 'co-custom-select-value co-custom-select-value-multi';

  const chevron = document.createElement('i');
  chevron.className = 'fa-solid fa-chevron-down co-custom-select-chevron';
  chevron.setAttribute('aria-hidden', 'true');

  trigger.append(valueEl, chevron);

  const menu = document.createElement('div');
  menu.className = 'co-custom-select-menu co-custom-select-menu-multi';
  menu.setAttribute('role', 'listbox');
  menu.setAttribute('aria-multiselectable', 'true');
  menu.hidden = true;
  menu._coWrapper = wrapper;
  wrapper._coMenu = menu;
  ownedMenus.add(menu);

  bindCustomSelectMenuScroll(menu);

  const placeholder =
    select.getAttribute('data-placeholder') ||
    select.getAttribute('placeholder') ||
    'Select';

  const renderChips = () => {
    valueEl.innerHTML = '';
    const selectedOpts = Array.from(select.options).filter((o) => o.selected);
    if (selectedOpts.length === 0) {
      const ph = document.createElement('span');
      ph.className = 'co-custom-select-placeholder';
      ph.textContent = placeholder;
      valueEl.appendChild(ph);
      return;
    }
    selectedOpts.forEach((opt) => {
      const chip = document.createElement('span');
      chip.className = 'co-custom-select-chip';

      const label = document.createElement('span');
      label.className = 'co-custom-select-chip-label';
      label.textContent = opt.text;

      const remove = document.createElement('span');
      remove.className = 'co-custom-select-chip-remove';
      remove.setAttribute('role', 'button');
      remove.setAttribute('aria-label', `Remove ${opt.text}`);
      remove.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
      remove.addEventListener('click', (event) => {
        event.stopPropagation();
        event.preventDefault();
        opt.selected = false;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        renderChips();
        syncMenuChecks();
      });

      chip.append(label, remove);
      valueEl.appendChild(chip);
    });
  };

  const syncMenuChecks = () => {
    menu.querySelectorAll('.co-custom-select-option').forEach((btn, idx) => {
      const isSel = !!select.options[idx]?.selected;
      btn.classList.toggle('selected', isSel);
      btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });
  };

  Array.from(select.options).forEach((option, index) => {
    const optionBtn = document.createElement('button');
    optionBtn.type = 'button';
    optionBtn.className =
      'co-custom-select-option co-custom-select-option-multi';
    optionBtn.setAttribute('role', 'option');

    const box = document.createElement('span');
    box.className = 'co-custom-select-checkbox';
    box.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';

    const label = document.createElement('span');
    label.className = 'co-custom-select-option-label';
    label.textContent = option.text;

    optionBtn.append(box, label);
    optionBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const target = select.options[index];
      if (!target) return;
      target.selected = !target.selected;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      renderChips();
      syncMenuChecks();
      // Recompute menu height/position because chip area may have grown.
      if (wrapper.classList.contains('open')) positionMenu(wrapper);
    });
    menu.appendChild(optionBtn);
  });

  trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    if (wrapper.classList.contains('open')) {
      closeMenu(wrapper);
      return;
    }
    openMenu(root, wrapper);
  });

  select.parentNode.insertBefore(wrapper, select);
  wrapper.append(select, trigger);
  renderChips();
  syncMenuChecks();
};

/** Tear down custom wrappers so selects can be re-enhanced after async options load. */
export const resetCoCustomSelectEnhancement = (root) => {
  if (!root) return;
  root.querySelectorAll('.co-custom-select').forEach((wrapper) => {
    const select = wrapper.querySelector('select');
    const menu = wrapper._coMenu || wrapper.querySelector('.co-custom-select-menu');
    if (menu?.parentElement) menu.remove();
    if (select?.parentNode) {
      wrapper.parentNode.insertBefore(select, wrapper);
      delete select.dataset.coEnhanced;
      select.classList.remove('co-custom-select-native');
      select.tabIndex = 0;
    }
    wrapper.remove();
  });
};

export const enhanceCoModalSelects = (root, options = {}) => {
  if (!root) return () => {};

  const ownedMenus = new Set();
  const selector = options.selector || 'select:not([data-co-enhanced])';
  root.querySelectorAll(selector).forEach((select) => {
    if (select.dataset.coSkip === 'true') return;
    if (select.closest('.f25-screen')) return;
    select.dataset.coEnhanced = 'true';
    select.classList.add('co-custom-select-native');
    select.tabIndex = -1;

    if (select.multiple) {
      buildMultiSelect(select, root, ownedMenus);
    } else {
      buildSingleSelect(select, root, ownedMenus);
    }
  });

  const handleDocumentClick = (event) => {
    const target = event.target;
    if (
      target instanceof Element
      && (target.closest('.co-custom-select-menu') || target.closest('.co-custom-select-trigger'))
    ) {
      return;
    }
    closeAllMenus(root, null);
  };
  const handleReposition = () => {
    root.querySelectorAll('.co-custom-select.open').forEach((wrapper) => {
      positionMenu(wrapper);
    });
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
