/**
 * Runtime store for the currently logged-in client's actual fleet vessels.
 *
 * Set by the portal once `/client/crewing/fleet-vessels-stats` resolves, then
 * read by `populateVesselSelects()` to dynamically populate every
 *   <select data-vessel-source="all">
 * in JSON-rendered HTML (Generate New Contract, filters, etc.) — so we never
 * hard-code dummy vessel names in JSON.
 */

let clientVessels = [];
const subscribers = new Set();

/** Normalize raw vessel entries from the API into a uniform shape. */
const normalize = (raw) =>
  (raw || [])
    .map((v) => {
      if (typeof v === 'string') return { id: v, name: v };
      const name = v?.name || v?.vesselName || v?.title || '';
      const id = v?._id || v?.id || name;
      if (!name) return null;
      return { id: String(id), name: String(name) };
    })
    .filter(Boolean);

export const setClientVessels = (vessels) => {
  clientVessels = normalize(vessels);
  // Re-hydrate any selects already in the DOM that were populated before
  // the fleet arrived (initial empty payload).
  if (typeof document !== 'undefined') {
    document
      .querySelectorAll('select[data-vessel-source][data-vessel-hydrated="1"]')
      .forEach((el) => {
        delete el.dataset.vesselHydrated;
      });
    populateVesselSelects(document);
  }
  subscribers.forEach((fn) => {
    try { fn(clientVessels); } catch { /* ignore */ }
  });
};

export const getClientVessels = () => clientVessels;

export const subscribeClientVessels = (fn) => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};

/**
 * Hydrate every `<select data-vessel-source="all">` inside `root` with the
 * client's actual vessels. Any existing options (typically a placeholder like
 * "Select" / "All Vessels") are preserved as the leading entries; real
 * vessels are appended after.
 *
 * If the custom dropdown UI (`co-custom-select`) has already wrapped the
 * native select, its visible options are also rebuilt to match.
 */
export const populateVesselSelects = (root) => {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  const selects = root.querySelectorAll('select[data-vessel-source]');
  selects.forEach((select) => {
    if (select.dataset.vesselHydrated === '1') return;

    const preserved = Array.from(select.querySelectorAll('option')).map((o) => ({
      value: o.value,
      text: o.textContent
    }));

    select.innerHTML = '';

    // Re-add the original placeholder option(s).
    preserved.forEach((info) => {
      const opt = document.createElement('option');
      opt.value = info.value;
      opt.textContent = info.text;
      select.appendChild(opt);
    });

    // Append real vessels.
    clientVessels.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = v.name;
      select.appendChild(opt);
    });

    select.dataset.vesselHydrated = '1';

    // If the custom-dropdown wrapper has already enhanced this select,
    // also refresh its rendered option buttons.
    const wrapper = select.closest('.co-custom-select');
    const menu = wrapper?._coMenu || wrapper?.querySelector('.co-custom-select-menu');
    if (menu) {
      menu.innerHTML = '';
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
          const valueEl = wrapper.querySelector('.co-custom-select-value');
          if (valueEl) valueEl.textContent = option.text;
          menu.querySelectorAll('.co-custom-select-option').forEach((btn, i) => {
            btn.classList.toggle('selected', i === index);
          });
          menu.hidden = true;
          wrapper.classList.remove('open');
        });
        menu.appendChild(optionBtn);
      });
      const valueEl = wrapper.querySelector('.co-custom-select-value');
      if (valueEl) {
        const sel = select.options[select.selectedIndex];
        valueEl.textContent = sel?.text || preserved[0]?.text || 'Select';
      }
    }
  });
};
