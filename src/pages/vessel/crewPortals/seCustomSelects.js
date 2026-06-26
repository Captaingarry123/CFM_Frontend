const MAX_VISIBLE_ITEMS = 13;
const ITEM_HEIGHT = 34;
const MENU_PADDING = 8;

const SCROLL_BOUNDARY_SELECTORS = [
  '.se-main-host > .main > .content',
  '.content',
  '.se-form-panel',
  '.modal',
];

const getCompactMenuHeight = (menu) => {
  const optionCount = menu.querySelectorAll('.se-custom-select-option').length;
  const contentHeight = optionCount * ITEM_HEIGHT + MENU_PADDING;
  return Math.min(contentHeight, MAX_VISIBLE_ITEMS * ITEM_HEIGHT + MENU_PADDING);
};

const getMenu = (wrapper) =>
  wrapper._seMenu || wrapper.querySelector('.se-custom-select-menu');

const positionMenu = (wrapper, { scrollSelectedIntoView = false } = {}) => {
  const menu = getMenu(wrapper);
  const trigger = wrapper.querySelector('.se-custom-select-trigger');
  if (!menu || !trigger) return;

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
  menu.style.zIndex = '10001';
  menu.style.top = openUp
    ? `${Math.max(VIEWPORT_GUTTER, triggerRect.top - maxHeight)}px`
    : `${triggerRect.bottom}px`;

  if (scrollSelectedIntoView) {
    const selected = menu.querySelector('.se-custom-select-option.selected');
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
  menu.style.zIndex = '';
};

const closeMenu = (wrapper) => {
  const menu = getMenu(wrapper);
  const trigger = wrapper.querySelector('.se-custom-select-trigger');
  if (!menu || !trigger) return;

  menu.hidden = true;
  trigger.setAttribute('aria-expanded', 'false');
  wrapper.classList.remove('open');
  resetMenuPosition(wrapper);
};

const closeAllMenus = (root, except) => {
  root.querySelectorAll('.se-custom-select.open').forEach((wrapper) => {
    if (wrapper !== except) closeMenu(wrapper);
  });
};

const openMenu = (root, wrapper) => {
  const menu = getMenu(wrapper);
  const trigger = wrapper.querySelector('.se-custom-select-trigger');
  if (!menu || !trigger) return;

  closeAllMenus(root, wrapper);

  if (menu.parentElement !== document.body) {
    document.body.appendChild(menu);
  }

  menu.hidden = false;
  trigger.setAttribute('aria-expanded', 'true');
  wrapper.classList.add('open');
  positionMenu(wrapper, { scrollSelectedIntoView: true });
};

const bindMenuInteractionGuards = (menu) => {
  // Keep menu open while scrolling, dragging the scrollbar, or using the wheel.
  menu.addEventListener('mousedown', (event) => event.stopPropagation());
  menu.addEventListener('click', (event) => event.stopPropagation());
  menu.addEventListener('touchstart', (event) => event.stopPropagation(), { passive: true });
  menu.addEventListener('scroll', (event) => event.stopPropagation(), { passive: true });
  menu.addEventListener(
    'wheel',
    (event) => {
      event.stopPropagation();
      const maxScroll = menu.scrollHeight - menu.clientHeight;
      if (maxScroll <= 0) return;
      const next = menu.scrollTop + event.deltaY;
      if (next >= 0 && next <= maxScroll) {
        event.preventDefault();
        menu.scrollTop = next;
        return;
      }
      if (next < 0) {
        event.preventDefault();
        menu.scrollTop = 0;
        return;
      }
      if (next > maxScroll) {
        event.preventDefault();
        menu.scrollTop = maxScroll;
      }
    },
    { passive: false }
  );
};

const rebuildMenuOptions = (select, menu, syncValue) => {
  menu.replaceChildren();
  Array.from(select.options).forEach((option, index) => {
    const optionBtn = document.createElement('button');
    optionBtn.type = 'button';
    optionBtn.className = 'se-custom-select-option';
    optionBtn.setAttribute('role', 'option');
    optionBtn.textContent = option.text;
    optionBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      select.selectedIndex = index;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      syncValue();
      closeMenu(optionBtn.closest('.se-custom-select'));
    });
    menu.appendChild(optionBtn);
  });
  syncValue();
};

const buildSingleSelect = (select, root, ownedMenus) => {
  const isInline = select.classList.contains('se-inline-select');

  const wrapper = document.createElement('div');
  wrapper.className = isInline
    ? 'se-custom-select se-custom-select--inline'
    : 'se-custom-select';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'se-custom-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const valueEl = document.createElement('span');
  valueEl.className = 'se-custom-select-value';

  const chevron = document.createElement('i');
  chevron.className = 'fa-solid fa-chevron-down se-custom-select-chevron';
  chevron.setAttribute('aria-hidden', 'true');

  trigger.append(valueEl, chevron);

  const menu = document.createElement('div');
  menu.className = 'se-custom-select-menu';
  menu.setAttribute('role', 'listbox');
  menu.hidden = true;
  menu._seWrapper = wrapper;
  wrapper._seMenu = menu;
  ownedMenus.add(menu);
  bindMenuInteractionGuards(menu);

  const syncValue = () => {
    const selected = select.options[select.selectedIndex];
    valueEl.textContent = selected?.text || 'Select';
    menu.querySelectorAll('.se-custom-select-option').forEach((optionBtn, idx) => {
      optionBtn.classList.toggle('selected', idx === select.selectedIndex);
    });
  };

  rebuildMenuOptions(select, menu, syncValue);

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
  wrapper._seSync = syncValue;
  wrapper._seRebuild = () => rebuildMenuOptions(select, menu, syncValue);
};

const unwrapEnhancedSelects = (root) => {
  root.querySelectorAll('.se-custom-select').forEach((wrapper) => {
    const select = wrapper.querySelector('select');
    const menu = getMenu(wrapper);
    if (menu && menu.parentElement) menu.remove();
    if (select) {
      select.classList.remove('se-custom-select-native');
      delete select.dataset.seEnhanced;
      select.tabIndex = 0;
      wrapper.parentNode.insertBefore(select, wrapper);
    }
    wrapper.remove();
  });
};

export const enhanceSeCustomSelects = (root, options = {}) => {
  if (!root) return () => {};

  if (options.reset !== false) {
    unwrapEnhancedSelects(root);
  }

  const ownedMenus = new Set();
  const selector = options.selector || 'select:not([data-se-enhanced])';

  root.querySelectorAll(selector).forEach((select) => {
    if (select.dataset.seSkip === 'true' || select.multiple) return;
    select.dataset.seEnhanced = 'true';
    select.classList.add('se-custom-select-native');
    select.tabIndex = -1;
    buildSingleSelect(select, root, ownedMenus);
  });

  const handleDocumentClick = (event) => {
    const target = event.target;
    if (
      target instanceof Element &&
      (target.closest('.se-custom-select-menu') ||
        target.closest('.se-custom-select-trigger'))
    ) {
      return;
    }
    closeAllMenus(root, null);
  };
  const handleReposition = () => {
    root.querySelectorAll('.se-custom-select.open').forEach(positionMenu);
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
    ownedMenus.forEach((menu) => {
      if (menu.parentElement) menu.remove();
    });
    ownedMenus.clear();
    unwrapEnhancedSelects(root);
  };
};
