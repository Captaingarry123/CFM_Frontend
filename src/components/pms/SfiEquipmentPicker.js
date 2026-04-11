import React, {
  useMemo,
  useState,
  useCallback,
  useEffect,
  memo,
  useRef,
  useLayoutEffect
} from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown } from 'lucide-react';
import { buildSfiSelectOptions } from '../../data/vesselPmsEquipmentData';
import './SfiEquipmentPicker.css';

function filterItemsWithAncestors(all, rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return all;
  const byCode = Object.fromEntries(all.map((i) => [i.c, i]));
  const keep = new Set();
  all.forEach((i) => {
    if (i.n.toLowerCase().includes(q) || i.c.toLowerCase().includes(q)) {
      let cur = i;
      while (cur) {
        keep.add(cur.c);
        const p = cur.p;
        cur = p && byCode[p] ? byCode[p] : null;
      }
    }
  });
  return all.filter((i) => keep.has(i.c));
}

function buildParentMap(items) {
  const m = new Map();
  for (const i of items) {
    const p = i.p;
    if (!p || p === '') continue;
    if (!m.has(p)) m.set(p, []);
    m.get(p).push(i);
  }
  m.forEach((arr) =>
    arr.sort((a, b) => a.c.localeCompare(b.c, undefined, { numeric: true }))
  );
  return m;
}

function computeMenuBox(triggerEl) {
  if (!triggerEl || typeof window === 'undefined') return null;
  const rect = triggerEl.getBoundingClientRect();
  const pad = 8;
  const w = Math.min(Math.max(rect.width, 480), window.innerWidth - 2 * pad);
  const left = Math.min(
    Math.max(pad, rect.left + (rect.width - w) / 2),
    window.innerWidth - w - pad
  );
  const top = rect.bottom + 4;
  const maxH = Math.min(520, window.innerHeight - top - pad);
  return { top, left, width: w, maxHeight: Math.max(220, maxH) };
}

const SfiTreeRow = memo(function SfiTreeRow({
  item,
  byParent,
  depth,
  value,
  expanded,
  toggleExpanded,
  onSelect
}) {
  const children = byParent.get(item.c) || [];
  const hasChildren = children.length > 0;
  const open = expanded.has(item.c);
  const selected = value === item.c;

  return (
    <div className="jm-sfi-tree-node">
      <div
        className={`jm-sfi-tree-row${selected ? ' jm-sfi-tree-row--selected' : ''}`}
        style={{ paddingLeft: 6 + depth * 12 }}
      >
        <button
          type="button"
          className={`jm-sfi-tree-chev${hasChildren ? '' : ' jm-sfi-tree-chev--leaf'}`}
          aria-expanded={hasChildren ? open : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (hasChildren) toggleExpanded(item.c);
          }}
          tabIndex={-1}
        >
          {hasChildren ? (open ? '▼' : '▶') : '·'}
        </button>
        <button type="button" className="jm-sfi-tree-pick" onClick={() => onSelect(item.c)}>
          <span className="jm-sfi-tree-code">{item.c}</span>
          <span className="jm-sfi-tree-name">{item.n}</span>
          {item.vt ? (
            <span className="jm-sfi-tree-vt" title={item.vt}>
              {item.vt.split(/[\s/]/)[0]}
            </span>
          ) : null}
        </button>
      </div>
      {hasChildren && open ? (
        <div className="jm-sfi-tree-children">
          {children.map((ch) => (
            <SfiTreeRow
              key={ch.c}
              item={ch}
              byParent={byParent}
              depth={depth + 1}
              value={value}
              expanded={expanded}
              toggleExpanded={toggleExpanded}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
});

/**
 * Single field: opens a dropdown that contains search + full equipment tree (same catalog as PMS).
 */
export default function SfiEquipmentPicker({ value, onChange, menuPortalTarget }) {
  const items = useMemo(() => buildSfiSelectOptions(), []);
  const count = items.length;

  const itemsByCode = useMemo(() => Object.fromEntries(items.map((i) => [i.c, i])), [items]);
  const byParent = useMemo(() => buildParentMap(items), [items]);
  const roots = useMemo(
    () => items.filter((i) => !i.p || !itemsByCode[i.p]),
    [items, itemsByCode]
  );

  const selectedItem = value ? itemsByCode[value] : null;
  const displayText = selectedItem
    ? selectedItem.vt
      ? `${selectedItem.c} — ${selectedItem.n} (${selectedItem.vt})`
      : `${selectedItem.c} — ${selectedItem.n}`
    : '';

  const [open, setOpen] = useState(false);
  const [treeFilter, setTreeFilter] = useState('');
  const [menuBox, setMenuBox] = useState(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const filterInputRef = useRef(null);

  const portalTarget =
    menuPortalTarget ||
    (typeof document !== 'undefined' ? document.body : null);

  const updateMenuBox = useCallback(() => {
    setMenuBox(computeMenuBox(triggerRef.current));
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updateMenuBox();
    const onWin = () => updateMenuBox();
    window.addEventListener('scroll', onWin, true);
    window.addEventListener('resize', onWin);
    return () => {
      window.removeEventListener('scroll', onWin, true);
      window.removeEventListener('resize', onWin);
    };
  }, [open, updateMenuBox]);

  useEffect(() => {
    if (open) {
      const t = requestAnimationFrame(() => filterInputRef.current?.focus());
      return () => cancelAnimationFrame(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      const t = e.target;
      if (triggerRef.current?.contains(t)) return;
      if (menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const filteredItems = useMemo(
    () => filterItemsWithAncestors(items, treeFilter),
    [items, treeFilter]
  );
  const filteredByCode = useMemo(
    () => Object.fromEntries(filteredItems.map((i) => [i.c, i])),
    [filteredItems]
  );
  const filteredRoots = useMemo(
    () => filteredItems.filter((i) => !i.p || !filteredByCode[i.p]),
    [filteredItems, filteredByCode]
  );
  const filteredByParent = useMemo(() => buildParentMap(filteredItems), [filteredItems]);

  const searching = Boolean(treeFilter.trim());
  const displayRoots = searching ? filteredRoots : roots;
  const displayByParent = searching ? filteredByParent : byParent;

  const [expanded, setExpanded] = useState(() => new Set(roots.map((r) => r.c)));

  useEffect(() => {
    if (!searching) return;
    const needOpen = new Set();
    filteredItems.forEach((i) => {
      let p = i.p;
      while (p && filteredByCode[p]) {
        needOpen.add(p);
        p = filteredByCode[p].p;
      }
    });
    setExpanded((prev) => new Set([...prev, ...needOpen]));
  }, [searching, filteredItems, filteredByCode]);

  const toggleExpanded = useCallback((code) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  }, []);

  const handleSelect = useCallback(
    (code) => {
      onChange(code);
      setOpen(false);
    },
    [onChange]
  );

  const toggleOpen = useCallback(() => {
    setOpen((o) => !o);
  }, []);

  const dropdown =
    open && menuBox && portalTarget
      ? createPortal(
          <div
            ref={menuRef}
            className="jm-sfi-dropdown-menu"
            style={{
              position: 'fixed',
              top: menuBox.top,
              left: menuBox.left,
              width: menuBox.width,
              height: menuBox.maxHeight,
              maxHeight: menuBox.maxHeight,
              zIndex: 10000,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
            role="listbox"
            aria-label="SFI equipment tree"
          >
            <div className="jm-sfi-dropdown-head">
              <span className="jm-sfi-dropdown-title">Equipment / SFI</span>
              <span className="jm-sfi-dropdown-count">
                {count.toLocaleString()} codes — expand or search
              </span>
            </div>
            <input
              ref={filterInputRef}
              type="search"
              className="jm-sfi-tree-filter"
              placeholder="Search by SFI code or name…"
              value={treeFilter}
              onChange={(e) => setTreeFilter(e.target.value)}
              autoComplete="off"
              onMouseDown={(e) => e.stopPropagation()}
            />
            <div
              className="jm-sfi-tree-scroll jm-sfi-tree-scroll--in-dropdown"
              role="tree"
            >
              {displayRoots.map((item) => (
                <SfiTreeRow
                  key={item.c}
                  item={item}
                  byParent={displayByParent}
                  depth={0}
                  value={value}
                  expanded={expanded}
                  toggleExpanded={toggleExpanded}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>,
          portalTarget
        )
      : null;

  return (
    <div className="jm-sfi-picker">
      <div
        ref={triggerRef}
        className={`jm-sfi-picker-field${open ? ' jm-sfi-picker-field--open' : ''}`}
      >
        <button
          type="button"
          className="jm-sfi-picker-trigger"
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={toggleOpen}
        >
          <span
            className={`jm-sfi-picker-value${!value ? ' jm-sfi-picker-placeholder' : ''}`}
            title={displayText || undefined}
          >
            {value ? displayText : 'Select or search SFI Code...'}
          </span>
          <ChevronDown className="jm-sfi-picker-chev" size={18} strokeWidth={2.25} aria-hidden />
        </button>
        {value ? (
          <button
            type="button"
            className="jm-sfi-picker-clear"
            aria-label="Clear selection"
            onClick={() => onChange('')}
          >
            ×
          </button>
        ) : null}
      </div>
      {dropdown}
    </div>
  );
}
