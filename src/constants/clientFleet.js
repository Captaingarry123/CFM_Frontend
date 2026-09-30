/**
 * Runtime store for the currently logged-in client's actual fleet vessels.
 *
 * Set by the portal once `/client/crewing/fleet-vessels-stats` resolves, then
 * read by `populateVesselSelects()` to dynamically populate every
 *   <select data-vessel-source="all">
 * and vessel-labeled selects in JSON-rendered HTML — no hard-coded dummy names.
 */

import { api } from '../utils/api';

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

const isPlaceholderOption = (text = '', value = '') => {
  const t = String(text || '').trim().toLowerCase();
  const v = String(value || '').trim().toLowerCase();
  if (!t || !v) return true;
  return (
    t.includes('select') ||
    t.includes('all vessel') ||
    t === '-' ||
    t.startsWith('--') ||
    v === '' ||
    v === '-'
  );
};

/** Looks like a hard-coded demo vessel name (MV/MT/SS …) */
const looksLikeStaticVesselName = (text = '') =>
  /^(mv|mt|ss|m\/v|m\/t)\b/i.test(String(text || '').trim());

export const setClientVessels = (vessels) => {
  clientVessels = normalize(vessels);
  // Re-hydrate any selects already in the DOM that were populated before
  // the fleet arrived (initial empty payload).
  if (typeof document !== 'undefined') {
    document
      .querySelectorAll('select[data-vessel-source][data-vessel-hydrated="1"], select[data-vessel-hydrated="1"]')
      .forEach((el) => {
        delete el.dataset.vesselHydrated;
      });
    populateVesselSelects(document);
  }
  subscribers.forEach((fn) => {
    try {
      fn(clientVessels);
    } catch {
      /* ignore */
    }
  });
};

export const getClientVessels = () => clientVessels;

/**
 * Ensure live vessels are loaded; returns the list.
 * Used by forms/modals before populating vessel selects.
 */
export const ensureClientVessels = async (fetcher) => {
  if (clientVessels.length > 0) return clientVessels;
  if (typeof fetcher === 'function') {
    await fetcher();
  }
  if (clientVessels.length > 0) return clientVessels;
  await loadLiveVesselOptions();
  return clientVessels;
};

const mapVesselForForm = (raw) => {
  if (!raw) return null;
  const id = raw._id || raw.id;
  const name = raw.name || raw.vesselName || raw.title;
  if (!id && !name) return null;
  return {
    ...raw,
    _id: id,
    id: String(id || name),
    name: String(name || ''),
  };
};

/** Live fleet list for React modal selects — cache, phase-1 API, then fleet stats. */
export async function loadLiveVesselOptions({ force = false } = {}) {
  if (!force && clientVessels.length > 0) {
    return clientVessels.map((v) => mapVesselForForm({ _id: v.id, id: v.id, name: v.name })).filter(Boolean);
  }

  try {
    const res = await api.get('/crewing-phase1/vessels');
    const list = Array.isArray(res.data?.data) ? res.data.data : [];
    if (list.length) {
      setClientVessels(list);
      return list.map(mapVesselForForm).filter(Boolean);
    }
  } catch {
    /* try fleet stats */
  }

  try {
    const res = await api.get('/client/crewing/fleet-vessels-stats');
    const list = Array.isArray(res.data?.vessels) ? res.data.vessels : [];
    if (list.length) {
      setClientVessels(list);
      return list.map(mapVesselForForm).filter(Boolean);
    }
  } catch {
    /* no vessels */
  }

  return [];
}

export const subscribeClientVessels = (fn) => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};

function findVesselSelects(root) {
  const set = new Set();
  root.querySelectorAll('select[data-vessel-source]').forEach((el) => set.add(el));
  root.querySelectorAll('select').forEach((select) => {
    const label = String(
      select.closest('.fi, .fg')?.querySelector('label, .fl')?.textContent || ''
    )
      .toLowerCase()
      .trim();
    if (label === 'vessel' || label.startsWith('vessel ')) {
      set.add(select);
    }
  });
  return [...set];
}

/**
 * Hydrate vessel <select>s with live client fleet only.
 * Placeholder options kept; static MV/MT demo options dropped (no duplicates).
 */
export const populateVesselSelects = (root, { force = false } = {}) => {
  if (!root || typeof root.querySelectorAll !== 'function') return;
  const selects = findVesselSelects(root);

  selects.forEach((select) => {
    if (!force && select.dataset.vesselHydrated === '1') return;

    if (!select.getAttribute('data-vessel-source')) {
      select.setAttribute('data-vessel-source', 'all');
    }

    const preserved = Array.from(select.querySelectorAll('option'))
      .map((o) => ({ value: o.value, text: o.textContent }))
      .filter((info) => isPlaceholderOption(info.text, info.value))
      .filter((info) => !looksLikeStaticVesselName(info.text));

    // Ensure at least one placeholder
    if (!preserved.length) {
      preserved.push({ value: '', text: 'Select Vessel' });
    }

    select.innerHTML = '';

    preserved.forEach((info) => {
      const opt = document.createElement('option');
      opt.value = info.value;
      opt.textContent = info.text;
      select.appendChild(opt);
    });

    // Live vessels only (dedupe by id/name)
    const seen = new Set();
    clientVessels.forEach((v) => {
      const key = `${v.id}::${v.name}`.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      const opt = document.createElement('option');
      opt.value = v.id || v.name;
      opt.textContent = v.name;
      opt.dataset.vesselId = v.id;
      select.appendChild(opt);
    });

    select.dataset.vesselHydrated = '1';

    // Rebuild custom dropdown UI if present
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
        valueEl.textContent = sel?.text || preserved[0]?.text || 'Select Vessel';
      }
    }
  });
};
