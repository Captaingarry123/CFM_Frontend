import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { ChevronRight, ChevronDown, Search } from 'lucide-react';
import { SFI } from '../../data/vesselPmsEquipmentData';

function buildSfiTreeNodes() {
  const items = SFI.filter((x) => x?.c && x?.n);
  const byCode = new Map();
  for (const it of items) {
    byCode.set(String(it.c), { c: it.c, n: it.n, l: it.l, p: it.p, children: [] });
  }
  const roots = [];
  for (const it of items) {
    const node = byCode.get(String(it.c));
    const pStr = it.p != null && String(it.p).trim() !== '' ? String(it.p) : '';
    if (pStr && byCode.has(pStr)) {
      byCode.get(pStr).children.push(node);
    } else {
      roots.push(node);
    }
  }
  const sortChildren = (arr) => {
    arr.sort((a, b) => String(a.c).localeCompare(String(b.c), undefined, { numeric: true }));
    arr.forEach((n) => {
      if (n.children?.length) sortChildren(n.children);
    });
  };
  sortChildren(roots);
  return roots;
}

let cachedRoots = null;
export function getSfiTreeRoots() {
  if (!cachedRoots) cachedRoots = buildSfiTreeNodes();
  return cachedRoots;
}

let sfiLabelMapCache = null;
function getSfiNameForCode(code) {
  if (!code) return '';
  if (!sfiLabelMapCache) {
    sfiLabelMapCache = new Map();
    SFI.filter((x) => x?.c && x?.n).forEach((x) => sfiLabelMapCache.set(String(x.c), x.n));
  }
  return sfiLabelMapCache.get(String(code)) || '';
}

function filterSfiTree(nodes, q) {
  if (!q || !String(q).trim()) return nodes;
  const lower = String(q).trim().toLowerCase();
  return nodes
    .map((node) => {
      const self =
        String(node.c).toLowerCase().includes(lower) || String(node.n).toLowerCase().includes(lower);
      const kids = node.children?.length ? filterSfiTree(node.children, lower) : [];
      if (self || kids.length) {
        return { ...node, children: kids.length ? kids : self ? node.children : [] };
      }
      return null;
    })
    .filter(Boolean);
}

function collectAllCodes(nodes, acc = new Set()) {
  for (const n of nodes || []) {
    acc.add(String(n.c));
    if (n.children?.length) collectAllCodes(n.children, acc);
  }
  return acc;
}

function rootExpandedSet(roots) {
  const s = new Set();
  roots.forEach((r) => s.add(String(r.c)));
  return s;
}

/**
 * Hierarchical SFI picker: chevron expands children; row selects code.
 * With `dropdown` (default true), the tree opens from a trigger and closes after you pick a code (or clear).
 */
export function SfiTreePicker({
  value,
  onChange,
  searchPlaceholder = 'Search by code or name…',
  maxHeight = 320,
  className = '',
  /** When true, show a closed field that opens the tree; closes after selection. */
  dropdown = true
}) {
  const roots = useMemo(() => getSfiTreeRoots(), []);
  const [search, setSearch] = useState('');
  const displayTree = useMemo(() => filterSfiTree(roots, search), [roots, search]);
  const [expanded, setExpanded] = useState(() => rootExpandedSet(roots));
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const searchInputRef = useRef(null);

  const pickCode = useCallback(
    (code) => {
      onChange(code);
      if (dropdown) setOpen(false);
    },
    [onChange, dropdown]
  );

  useEffect(() => {
    if (search.trim()) {
      setExpanded(collectAllCodes(displayTree));
    } else {
      setExpanded(rootExpandedSet(roots));
    }
  }, [search, displayTree, roots]);

  useEffect(() => {
    if (!dropdown || !open) return undefined;
    const onDocMouseDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocMouseDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocMouseDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdown, open]);

  useEffect(() => {
    if (dropdown && open && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [dropdown, open]);

  const toggle = useCallback((code) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  }, []);

  const renderNode = (node, depth) => {
    const code = String(node.c);
    const hasChildren = node.children?.length > 0;
    const nodeOpen = expanded.has(code);
    const selected = String(value || '') === code;

    const handleRowClick = (e) => {
      pickCode(code);
      const chevronWrap = e.currentTarget.querySelector('[data-sfi-chevron-wrap]');
      if (hasChildren && chevronWrap && chevronWrap.contains(e.target)) {
        toggle(code);
      }
    };

    return (
      <div key={code} className="select-none">
        <div
          role="option"
          tabIndex={0}
          aria-selected={selected}
          onClick={handleRowClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              pickCode(code);
            }
          }}
          className={`flex items-center gap-1 rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
            selected ? 'bg-sky-100 ring-1 ring-inset ring-sky-400' : 'hover:bg-slate-50'
          }`}
          style={{ paddingLeft: Math.max(4, 6 + depth * 16), paddingRight: 8, paddingTop: 6, paddingBottom: 6 }}
        >
          <span
            data-sfi-chevron-wrap
            className={`w-7 h-7 shrink-0 inline-flex items-center justify-center rounded-md ${
              hasChildren ? 'text-slate-500 hover:bg-slate-200/90 cursor-pointer' : 'text-transparent'
            }`}
            aria-hidden={!hasChildren}
          >
            {hasChildren ? (
              nodeOpen ? (
                <ChevronDown className="h-4 w-4 pointer-events-none" />
              ) : (
                <ChevronRight className="h-4 w-4 pointer-events-none" />
              )
            ) : (
              <span className="w-4 h-4" />
            )}
          </span>
          <div className="flex-1 min-w-0 flex items-baseline gap-2 text-left">
            <span className="font-mono text-xs font-bold text-sky-800 shrink-0">{code}</span>
            <span className="text-xs text-slate-700 leading-snug line-clamp-2">{node.n}</span>
          </div>
        </div>
        {hasChildren && nodeOpen && <div>{node.children.map((ch) => renderNode(ch, depth + 1))}</div>}
      </div>
    );
  };

  const treePanel = (
    <div className="jm-sfi-tree-picker rounded-xl border border-slate-200 bg-white shadow-md overflow-hidden">
      <div className="relative border-b border-slate-100 bg-slate-50/90 px-2 py-2">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
        <input
          ref={searchInputRef}
          type="text"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
          placeholder={searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div
        className="overflow-y-auto overscroll-contain p-1"
        style={{ maxHeight }}
        role="listbox"
        aria-label="SFI equipment codes"
      >
        {displayTree.length === 0 ? (
          <p className="text-xs text-slate-500 py-8 px-3 text-center">No matching SFI codes.</p>
        ) : (
          displayTree.map((n) => renderNode(n, 0))
        )}
      </div>
      {value ? (
        <div className="flex items-center justify-between gap-2 px-3 py-2 border-t border-slate-100 bg-slate-50/80 text-xs">
          <span className="text-slate-600 truncate">
            Selected: <span className="font-mono font-bold text-sky-800">{value}</span>
          </span>
          <button
            type="button"
            className="shrink-0 text-sky-700 font-semibold hover:underline"
            onClick={() => pickCode('')}
          >
            Clear
          </button>
        </div>
      ) : null}
    </div>
  );

  if (!dropdown) {
    return <div className={className}>{treePanel}</div>;
  }

  const name = getSfiNameForCode(value);
  const summary = value ? `${value} — ${name}` : 'Select equipment / SFI code…';

  return (
    <div ref={wrapRef} className={`sfi-tree-picker-dropdown ${className}`}>
      <button
        type="button"
        className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left text-sm text-slate-800 shadow-sm hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((o) => !o)}
      >
        <span className={`min-w-0 flex-1 truncate font-medium ${value ? '' : 'text-slate-400'}`}>{summary}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden
        />
      </button>
      {open ? <div className="mt-2">{treePanel}</div> : null}
    </div>
  );
}

export default SfiTreePicker;
