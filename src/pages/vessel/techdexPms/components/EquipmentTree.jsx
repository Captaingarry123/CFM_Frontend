import React, { useMemo } from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';

const LEVEL_ICON = {
  G: 'fa-folder',
  M: 'fa-folder-open',
  S: 'fa-layer-group',
  I: 'fa-gear',
  U: 'fa-cube',
  P: 'fa-puzzle-piece'
};

function TreeNode({ level, code, uid, name, hasKids, childKey, children }) {
  const { expandedNodes, toggleTreeNode, selectedTreeCode, selectEquip } = useTechDexPms();
  const nodeKey = childKey || `${level}-${code}`;
  const isOpen = expandedNodes[nodeKey];
  const isSelected = selectedTreeCode === code;

  return (
    <div className={`tn lvl-${level}`} data-level={level} data-code={code || ''}>
      <div
        className={`tn-row${isSelected ? ' sel' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => {
          if (code) selectEquip(code, name, uid);
          if (hasKids) toggleTreeNode(nodeKey);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (code) selectEquip(code, name, uid);
            if (hasKids) toggleTreeNode(nodeKey);
          }
        }}
      >
        <span className="tw">
          {hasKids ? <i className={`fa-solid fa-caret-${isOpen ? 'down' : 'right'}`} aria-hidden /> : null}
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
      {hasKids && isOpen ? <div className="tn-kids open">{children}</div> : null}
    </div>
  );
}

export default function EquipmentTree() {
  const { sfiIndexes, treeSearch, setTreeSearch } = useTechDexPms();
  const { groups, majByG, subByM, itByS } = sfiIndexes;

  const q = treeSearch.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    if (!q) return groups;
    return groups.filter((g) => {
      const hay = `${g[1]} ${g[2]} ${g[3]}`.toLowerCase();
      return hay.includes(q);
    });
  }, [groups, q]);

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
      <button type="button" className="add-equip-btn" style={{ background: 'var(--gn)', fontSize: 13, padding: '8px 14px' }}>
        <i className="fa-solid fa-plus" aria-hidden /> Add Equipment
      </button>
      <div id="tree">
        {visibleGroups.map((g) => (
          <TreeNode key={g[2]} level="G" code={g[1]} uid={g[2]} name={g[3]} hasKids childKey={`G-${g[1]}`}>
            {(majByG[g[1]] || []).map((m) => (
              <TreeNode key={m[2]} level="M" code={m[1]} uid={m[2]} name={m[3]} hasKids childKey={`M-${m[1]}`}>
                {(subByM[m[1].slice(0, 2)] || []).map((s) => (
                  <TreeNode key={s[2]} level="S" code={s[1]} uid={s[2]} name={s[3]} hasKids childKey={`S-${s[1]}`}>
                    {(itByS[String(s[1])] || []).slice(0, 8).map((item) => (
                      <TreeNode
                        key={item[2]}
                        level="I"
                        code={item[1]}
                        uid={item[2]}
                        name={item[3]}
                        hasKids={false}
                      />
                    ))}
                  </TreeNode>
                ))}
              </TreeNode>
            ))}
          </TreeNode>
        ))}
      </div>
    </>
  );
}
