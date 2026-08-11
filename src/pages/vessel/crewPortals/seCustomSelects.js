const MAX_VISIBLE_ITEMS = 13;
const ITEM_HEIGHT = 34;
const MENU_PADDING = 8;
const TO_STYLE_PREFIXES = new Set(['to', 'bosun', 'ow', 'abos']);
const MENU_GAP_PREFIXES = new Set(['to', 'bosun', 'ow', 'abos', 'cook', 'mp', 'ce', 'co', 'se']);
const TALL_OPTION_PREFIXES = new Set(['to', 'bosun', 'ow', 'abos', 'cook', 'mp', 'ce', 'co', 'se']);

const createCustomSelectEnhancer = (prefix) => {
  const cls = (part) => `${prefix}-custom-select${part ? `-${part}` : ''}`;
  const mod = (variant) => `${prefix}-custom-select--${variant}`;
  const dataEnhanced = `${prefix}Enhanced`;
  const dataSkip = `${prefix}Skip`;
  const isToStyle = TO_STYLE_PREFIXES.has(prefix);

  const SCROLL_BOUNDARY_SELECTORS = [
    `.${prefix}-main-host > .main > .content`,
    '.content',
    '.modal',
  ];

  const getCompactMenuHeight = (menu) => {
    const optionCount = menu.querySelectorAll(`.${cls('option')}`).length;
    // 3/O options use taller padding — keep height calc in sync so the list isn't clipped short
    const itemHeight = TALL_OPTION_PREFIXES.has(prefix) ? 42 : ITEM_HEIGHT;
    const menuPadding = TALL_OPTION_PREFIXES.has(prefix) ? 16 : MENU_PADDING;
    const maxVisible = isToStyle ? 8 : MAX_VISIBLE_ITEMS;
    const contentHeight = optionCount * itemHeight + menuPadding;
    return Math.min(contentHeight, maxVisible * itemHeight + menuPadding);
  };

  const getMenu = (wrapper) => {
    if (!wrapper) return null;
    return wrapper[`_${prefix}Menu`] || wrapper.querySelector(`.${cls('menu')}`);
  };

  const positionMenu = (wrapper, { scrollSelectedIntoView = false } = {}) => {
    const menu = getMenu(wrapper);
    const trigger = wrapper.querySelector(`.${cls('trigger')}`);
    if (!menu || !trigger) return;

    const triggerRect = trigger.getBoundingClientRect();
    const compactHeight = getCompactMenuHeight(menu);
    const VIEWPORT_GUTTER = 12;
    const MENU_GAP = MENU_GAP_PREFIXES.has(prefix) ? 6 : 0;
    const spaceBelow = window.innerHeight - triggerRect.bottom - VIEWPORT_GUTTER - MENU_GAP;
    const spaceAbove = triggerRect.top - VIEWPORT_GUTTER - MENU_GAP;
    const openUp = spaceBelow < compactHeight && spaceAbove > spaceBelow;
    const availableSpace = openUp ? spaceAbove : spaceBelow;
    const minMenuHeight = isToStyle ? 200 : 160;
    const maxHeight = Math.min(compactHeight, Math.max(minMenuHeight, availableSpace));

    menu.style.position = 'fixed';
    menu.style.left = `${triggerRect.left}px`;
    menu.style.width = `${triggerRect.width}px`;
    menu.style.maxHeight = `${maxHeight}px`;
    menu.style.zIndex = '50000';
    menu.style.top = openUp
      ? `${Math.max(VIEWPORT_GUTTER, triggerRect.top - maxHeight - MENU_GAP)}px`
      : `${triggerRect.bottom + MENU_GAP}px`;
    if (isToStyle) {
      menu.dataset.openDir = openUp ? 'up' : 'down';
    }

    if (scrollSelectedIntoView) {
      const selected = menu.querySelector(`.${cls('option')}.selected`);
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
    if (!wrapper) return;
    const menu = getMenu(wrapper);
    const trigger = wrapper.querySelector(`.${cls('trigger')}`);
    if (!menu || !trigger) return;

    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    wrapper.classList.remove('open');
    resetMenuPosition(wrapper);
  };

  const closeAllMenus = (root, except) => {
    root.querySelectorAll(`.${prefix}-custom-select.open`).forEach((wrapper) => {
      if (wrapper !== except) closeMenu(wrapper);
    });
  };

  const openMenu = (root, wrapper) => {
    const menu = getMenu(wrapper);
    const trigger = wrapper.querySelector(`.${cls('trigger')}`);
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
      optionBtn.className = cls('option');
      optionBtn.setAttribute('role', 'option');
      optionBtn.textContent = option.text;
      optionBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        select.selectedIndex = index;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        syncValue();
        closeMenu(menu[`_${prefix}Wrapper`]);
      });
      menu.appendChild(optionBtn);
    });
    syncValue();
  };

  const buildSingleSelect = (select, root, ownedMenus) => {
    const isInline = select.classList.contains(`${prefix}-inline-select`);

    const wrapper = document.createElement('div');
    wrapper.className = isInline
      ? `${prefix}-custom-select ${mod('inline')}`
      : `${prefix}-custom-select`;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = cls('trigger');
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const valueEl = document.createElement('span');
    valueEl.className = cls('value');

    const chevron = document.createElement('i');
    chevron.className = `fa-solid fa-chevron-down ${cls('chevron')}`;
    chevron.setAttribute('aria-hidden', 'true');

    trigger.append(valueEl, chevron);

    const menu = document.createElement('div');
    menu.className = cls('menu');
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;
    menu[`_${prefix}Wrapper`] = wrapper;
    wrapper[`_${prefix}Menu`] = menu;
    ownedMenus.add(menu);
    bindMenuInteractionGuards(menu);

    const syncValue = () => {
      const selected = select.options[select.selectedIndex];
      valueEl.textContent = selected?.text || 'Select';
      menu.querySelectorAll(`.${cls('option')}`).forEach((optionBtn, idx) => {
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
    wrapper[`_${prefix}Sync`] = syncValue;
    wrapper[`_${prefix}Rebuild`] = () => rebuildMenuOptions(select, menu, syncValue);
  };

  const unwrapEnhancedSelects = (root) => {
    root.querySelectorAll(`.${prefix}-custom-select`).forEach((wrapper) => {
      const select = wrapper.querySelector('select');
      const menu = getMenu(wrapper);
      if (menu && menu.parentElement) menu.remove();
      if (select) {
        select.classList.remove(cls('native'));
        delete select.dataset[dataEnhanced];
        select.tabIndex = 0;
        wrapper.parentNode.insertBefore(select, wrapper);
      }
      wrapper.remove();
    });
  };

  return (root, options = {}) => {
    if (!root) return () => {};

    if (options.reset !== false) {
      unwrapEnhancedSelects(root);
    }

    const ownedMenus = new Set();
    const selector = options.selector || `select:not([data-${dataEnhanced}])`;

    root.querySelectorAll(selector).forEach((select) => {
      if (select.dataset[dataSkip] === 'true' || select.multiple) return;
      select.dataset[dataEnhanced] = 'true';
      select.classList.add(cls('native'));
      select.tabIndex = -1;
      buildSingleSelect(select, root, ownedMenus);
    });

    const handleDocumentClick = (event) => {
      const target = event.target;
      if (
        target instanceof Element &&
        (target.closest(`.${cls('menu')}`) || target.closest(`.${cls('trigger')}`))
      ) {
        return;
      }
      closeAllMenus(root, null);
    };
    const handleReposition = () => {
      root.querySelectorAll(`.${prefix}-custom-select.open`).forEach(positionMenu);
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
};

export const enhanceSeCustomSelects = createCustomSelectEnhancer('se');
export const enhanceSoCustomSelects = createCustomSelectEnhancer('so');
export const enhanceToCustomSelects = createCustomSelectEnhancer('to');
export const enhanceBosunCustomSelects = createCustomSelectEnhancer('bosun');
export const enhanceOwCustomSelects = createCustomSelectEnhancer('ow');
export const enhanceAbosCustomSelects = createCustomSelectEnhancer('abos');
export const enhanceCookCustomSelects = createCustomSelectEnhancer('cook');
export const enhanceMpCustomSelects = createCustomSelectEnhancer('mp');
export const enhanceCeCustomSelects = createCustomSelectEnhancer('ce');
export const enhanceCoCustomSelects = createCustomSelectEnhancer('co');
