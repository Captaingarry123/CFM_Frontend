import React, { useMemo } from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';
import { instanceCount, partsFor } from '../utils/sfiUtils';

const LEVEL_ICON = {
  G: 'fa-folder',
  M: 'fa-folder-open',
  S: 'fa-layer-group',
  I: 'fa-gear',
  U: 'fa-cube',
  P: 'fa-puzzle-piece'
};

function getChildNodes(level, code, uid, name, sfiIndexes) {
  const { majByG, subByM, itByS, unitsOf } = sfiIndexes;

  if (level === 'G') {
    return (majByG[code[0]] || []).map((m) => ({
      level: 'M',
      code: m[1],
      uid: m[2],
      name: m[3],
      hasKids: true,
      childKey: `M-${m[1]}`
    }));
  }
  if (level === 'M') {
    return (subByM[code] || []).map((s) => ({
      level: 'S',
      code: s[1],
      uid: s[2],
      name: s[3],
      hasKids: (itByS[String(s[1])] || []).length > 0,
      childKey: `S-${s[1]}`
    }));
  }
  if (level === 'S') {
    return (itByS[String(code)] || []).map((item) => ({
      level: 'I',
      code: item[1],
      uid: item[2],
      name: item[3],
      hasKids: unitsOf ? Boolean(unitsOf[item[1]]) : true,
      childKey: `I-${item[1]} ${item[3]}`
    }));
  }
  // A real ship shows only the units it has. The numbers below are for the demo.
  if (level === 'I' && unitsOf) {
    return (unitsOf[code] || []).map((e) => ({ level: 'U', code: e.code, uid: '', name: e.name, hasKids: false, childKey: `U-${e.id}` }));
  }
  if (level === 'I') {
    const n = instanceCount(name);
    const labelBase = name.replace(/s$/, '');
    return Array.from({ length: n }, (_, i) => {
      const idx = i + 1;
      return {
        level: 'U',
        code: `${code}.${idx}`,
        uid: `${uid}-U${idx}`,
        name: n > 1 ? `${labelBase} ${idx}` : `${name} (unit)`,
        hasKids: true,
        childKey: `U-${code}.${idx}`
      };
    });
  }
  if (level === 'U') {
    return partsFor(name).map((part, idx) => ({
      level: 'P',
      code: `${code}.P${String(idx + 1).padStart(2, '0')}`,
      uid: `${uid}-P${idx + 1}`,
      name: part,
      hasKids: false,
      childKey: `P-${code}.P${idx + 1}`
    }));
  }
  return [];
}

function isGroupOneToNine(code) {
  const g = parseInt(String(code).charAt(0), 10);
  return g >= 1 && g <= 9;
}

function TreeNode({ level, code, uid, name, hasKids, childKey, sfiIndexes, fullClickable = false }) {
  const { expandedNodes, toggleTreeNode, selectedTreeCode, selectEquip } = useTechDexPms();
  const nodeKey = childKey || `${level}-${code}`;
  const isOpen = expandedNodes[nodeKey];
  const isSelected = selectedTreeCode === code;
  // Sections 1–9: full tree clickable. Other groups: only G/M clickable; S/I/U/P visible only.
  const lockedByDepth =
    !fullClickable && (level === 'S' || level === 'I' || level === 'U' || level === 'P');
  const isClickable = !lockedByDepth;

  const children = useMemo(() => {
    if (!hasKids || !isOpen) return [];
    return getChildNodes(level, code, uid, name, sfiIndexes);
  }, [hasKids, isOpen, level, code, uid, name, sfiIndexes]);

  const handleActivate = () => {
    if (!isClickable) return;
    if (code) selectEquip(code, name, uid, level);
    if (hasKids) toggleTreeNode(nodeKey);
  };

  return (
    <div className={`tn lvl-${level}`} data-level={level} data-code={code || ''}>
      <div
        className={`tn-row${isSelected ? ' sel' : ''}${lockedByDepth ? ' locked' : ''}`}
        role={isClickable ? 'button' : 'presentation'}
        tabIndex={isClickable ? 0 : -1}
        onClick={isClickable ? handleActivate : undefined}
        onKeyDown={
          isClickable
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleActivate();
                }
              }
            : undefined
        }
      >
        <span className="tw">
          {hasKids ? (
            <i
              className={`fa-solid fa-caret-${isOpen ? 'down' : 'right'}`}
              style={isOpen ? { transform: 'rotate(0deg)' } : undefined}
              aria-hidden
            />
          ) : null}
        </span>
        <span className="ti">
          <i className={`fa-solid ${LEVEL_ICON[level] || 'fa-gear'}`} aria-hidden />
        </span>
        {code ? <span className="tn-code">{code}</span> : null}
        <span className="tn-name" title={name}>
          {name}
        </span>
        {uid ? <span className="tn-uid">{uid}</span> : null}
      </div>
      {hasKids && isOpen ? (
        <div className="tn-kids open">
          {children.map((child) => (
            <TreeNode
              key={child.childKey || `${child.level}-${child.code}`}
              {...child}
              sfiIndexes={sfiIndexes}
              fullClickable={fullClickable}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function SearchResultNode({ entry }) {
  const { selectedTreeCode, selectEquip } = useTechDexPms();
  const level = String(entry.code).includes('.') ? 'I' : 'S';
  const isSelected = selectedTreeCode === entry.code;
  const inEarlySections = isGroupOneToNine(entry.code);
  const locked = !inEarlySections && (level === 'S' || level === 'I');
  const isClickable = !locked;

  const handleActivate = () => {
    if (!isClickable) return;
    selectEquip(entry.code, entry.name, entry.uid, level);
  };

  return (
    <div className={`tn lvl-${level}`} data-level={level} data-code={entry.code}>
      <div
        className={`tn-row${isSelected ? ' sel' : ''}${locked ? ' locked' : ''}`}
        role={isClickable ? 'button' : 'presentation'}
        tabIndex={isClickable ? 0 : -1}
        onClick={isClickable ? handleActivate : undefined}
        onKeyDown={
          isClickable
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleActivate();
                }
              }
            : undefined
        }
      >
        <span className="tw" />
        <span className="ti">
          <i className={`fa-solid ${LEVEL_ICON[level]}`} aria-hidden />
        </span>
        <span className="tn-code">{entry.code}</span>
        <span className="tn-name" title={entry.name}>
          {entry.name}
        </span>
        <span className="tn-uid">{entry.uid}</span>
      </div>
    </div>
  );
}

export default function EquipmentTree({ canAdd = true }) {
  const { sfiIndexes, treeSearch, setTreeSearch, openAddEquip } = useTechDexPms();
  const { groups, sfiIndex } = sfiIndexes;

  const q = treeSearch.trim().toLowerCase();

  const searchHits = useMemo(() => {
    if (q.length < 2) return null;
    return sfiIndex
      .filter((e) => {
        const hay = `${e.code} ${e.name} ${e.uid}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 60);
  }, [q, sfiIndex]);

  return (
    <>
      <div className="rail-h">
        <i className="fa-solid fa-sitemap" aria-hidden /> Equipment Register — UID tree
      </div>
      <input
        className="tree-search"
        placeholder="Search SFI code, name or CDX UID…"
        value={treeSearch}
        onChange={(e) => setTreeSearch(e.target.value)}
      />
      {canAdd ? <button
        type="button"
        className="add-equip-btn"
        style={{ background: 'var(--gn)', fontSize: 13, padding: '8px 14px' }}
        onClick={openAddEquip}
      >
        <i className="fa-solid fa-plus" aria-hidden /> Add Equipment
      </button> : null}
      <div id="tree">
        {searchHits ? (
          searchHits.length > 0 ? (
            searchHits.map((entry) => <SearchResultNode key={`${entry.code} ${entry.uid} ${entry.name}`} entry={entry} />)
          ) : (
            <div style={{ padding: 14, color: 'var(--text3)', fontSize: 12 }}>No register match.</div>
          )
        ) : (
          groups.map((g) => (
            <TreeNode
              key={g[2]}
              level="G"
              code={g[1]}
              uid={g[2]}
              name={g[3]}
              hasKids
              childKey={`G-${g[1]}`}
              sfiIndexes={sfiIndexes}
              fullClickable={parseInt(g[1], 10) <= 9}
            />
          ))
        )}
      </div>
    </>
  );
}
