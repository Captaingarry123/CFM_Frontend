import { bindCustomSelectMenuScroll } from './customSelectMenuScroll';

const MENU_MAX_HEIGHT = 240;

function resetFixedMenu(menu) {
  if (!menu) return;
  menu.style.position = '';
  menu.style.left = '';
  menu.style.top = '';
  menu.style.width = '';
  menu.style.maxHeight = '';
  menu.style.zIndex = '';
}

function positionFixedMenu(trigger, menu, select) {
  if (!trigger || !menu) return;
  const triggerRect = trigger.getBoundingClientRect();
  const gutter = 12;
  const spaceBelow = window.innerHeight - triggerRect.bottom - gutter;
  const spaceAbove = triggerRect.top - gutter;
  const openUp = spaceBelow < 160 && spaceAbove > spaceBelow;
  const maxHeight = Math.min(MENU_MAX_HEIGHT, openUp ? spaceAbove - 4 : spaceBelow - 4);

  const menuWidth = Math.round(triggerRect.width);
  const inHierarchyModal = Boolean(select?.closest('.hierarchy-modal-overlay'));
  menu.style.position = 'fixed';
  menu.style.left = `${triggerRect.left}px`;
  menu.style.width = `${menuWidth}px`;
  menu.style.minWidth = `${menuWidth}px`;
  menu.style.maxWidth = `${menuWidth}px`;
  menu.style.boxSizing = 'border-box';
  menu.style.maxHeight = `${Math.max(120, maxHeight)}px`;
  menu.style.zIndex = inHierarchyModal ? '20100' : '10060';
  menu.style.overflowX = 'hidden';
  menu.style.top = openUp
    ? `${Math.max(gutter, triggerRect.top - Math.max(120, maxHeight) - 4)}px`
    : `${triggerRect.bottom + 4}px`;
}

function syncTriggerLabel(select, triggerLabel) {
  const selected = select.options[select.selectedIndex];
  triggerLabel.textContent = selected?.text || select.options[0]?.text || 'Select';
}

function rebuildMenuOptions(select, menu, shell, triggerLabel) {
  menu.innerHTML = '';
  Array.from(select.options).forEach((option) => {
    const optionButton = document.createElement('button');
    optionButton.type = 'button';
    optionButton.className = `portal-select-option ${option.selected ? 'selected' : ''}`;
    optionButton.textContent = option.text;
    optionButton.addEventListener('click', () => {
      select.value = option.value;
      Array.from(select.options).forEach((nativeOption) => {
        nativeOption.selected = nativeOption.value === option.value;
      });
      syncTriggerLabel(select, triggerLabel);
      menu.querySelectorAll('.portal-select-option').forEach((item) => item.classList.remove('selected'));
      optionButton.classList.add('selected');
      shell.classList.remove('open');
      resetFixedMenu(menu);
      select.dispatchEvent(new Event('change', { bubbles: true }));
      select.dispatchEvent(new Event('input', { bubbles: true }));
    });
    menu.appendChild(optionButton);
  });
  syncTriggerLabel(select, triggerLabel);
}

/**
 * Enhance native selects with Fleet Director portal-select UI (trigger + option list).
 */
export function wireFdPortalSelects(root, options = {}) {
  if (!root) return () => {};

  const selector =
    options.selector || 'select.fc:not([data-fd-select-wired]), select.fsel:not([data-fd-select-wired])';
  const nativeSelects = Array.from(root.querySelectorAll(selector));
  const createdShells = [];

  const closeAllSelectMenus = () => {
    root.querySelectorAll('.portal-select-shell.open').forEach((shell) => {
      shell.classList.remove('open');
      resetFixedMenu(shell.querySelector('.portal-select-menu'));
    });
  };

  nativeSelects.forEach((select) => {
    select.dataset.fdSelectWired = 'true';
    select.classList.add('native-select-hidden');

    const existingShell = select.nextElementSibling;
    if (existingShell?.classList?.contains('portal-select-shell')) {
      existingShell.remove();
    }

    const shell = document.createElement('div');
    shell.className = `portal-select-shell ${select.classList.contains('fsel') ? 'compact' : 'field'}`;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'portal-select-trigger';

    const triggerLabel = document.createElement('span');
    triggerLabel.className = 'portal-select-trigger-label';

    const triggerIcon = document.createElement('span');
    triggerIcon.className = 'portal-select-trigger-icon';
    triggerIcon.textContent = '▾';

    trigger.appendChild(triggerLabel);
    trigger.appendChild(triggerIcon);
    shell.appendChild(trigger);

    const menu = document.createElement('div');
    menu.className = 'portal-select-menu';
    bindCustomSelectMenuScroll(menu);
    rebuildMenuOptions(select, menu, shell, triggerLabel);

    shell.appendChild(menu);

    const inModal = Boolean(
      select.closest('#fd-portal-modal-root') || select.closest('.hierarchy-modal-overlay')
    );

    trigger.addEventListener('click', () => {
      const isOpen = shell.classList.contains('open');
      closeAllSelectMenus();
      if (!isOpen) {
        if (inModal) {
          rebuildMenuOptions(select, menu, shell, triggerLabel);
        }
        shell.classList.add('open');
        if (inModal) {
          positionFixedMenu(trigger, menu, select);
        }
      }
    });

    select.insertAdjacentElement('afterend', shell);
    createdShells.push({ shell, select, menu, triggerLabel, trigger });
  });

  const handleDocumentClick = (event) => {
    if (!event.target.closest('.portal-select-shell')) {
      closeAllSelectMenus();
    }
  };

  const handleReposition = () => {
    root.querySelectorAll(
      '#fd-portal-modal-root .portal-select-shell.open, .hierarchy-modal-overlay.open .portal-select-shell.open'
    ).forEach((shell) => {
      const trigger = shell.querySelector('.portal-select-trigger');
      const menu = shell.querySelector('.portal-select-menu');
      const select = shell.previousElementSibling?.tagName === 'SELECT'
        ? shell.previousElementSibling
        : shell.parentElement?.querySelector('select');
      positionFixedMenu(trigger, menu, select);
    });
  };

  document.addEventListener('mousedown', handleDocumentClick);
  window.addEventListener('resize', handleReposition);
  window.addEventListener('scroll', handleReposition, true);

  return () => {
    document.removeEventListener('mousedown', handleDocumentClick);
    window.removeEventListener('resize', handleReposition);
    window.removeEventListener('scroll', handleReposition, true);
    createdShells.forEach(({ shell }) => shell.remove());
    nativeSelects.forEach((select) => {
      delete select.dataset.fdSelectWired;
      select.classList.remove('native-select-hidden');
    });
  };
}
