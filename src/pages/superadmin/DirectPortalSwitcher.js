import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink, ChevronDown, Ship, Shield, Building, Activity, Users } from 'lucide-react';

export default function DirectPortalSwitcher({ portals = [] }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Core':
        return <Shield className="w-4 h-4 text-amber-400" />;
      case 'Vessel':
        return <Ship className="w-4 h-4 text-sky-400" />;
      case 'Technical':
        return <Activity className="w-4 h-4 text-emerald-400" />;
      case 'QHSE':
        return <Shield className="w-4 h-4 text-purple-400" />;
      case 'Department':
        return <Users className="w-4 h-4 text-blue-400" />;
      default:
        return <Building className="w-4 h-4 text-slate-400" />;
    }
  };

  const handleLaunchPortal = (path) => {
    setOpen(false);
    window.open(path, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 text-slate-200 text-xs font-semibold tracking-wide transition-all shadow-sm"
      >
        <span className="flex items-center gap-1.5 text-amber-400">
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Launch Portal</span>
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 p-2 divide-y divide-slate-800">
          <div className="p-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Available Portals ({portals.length})
          </div>
          <div className="py-1 space-y-1">
            {portals.map((p) => (
              <button
                key={p.portalId}
                onClick={() => handleLaunchPortal(p.path)}
                className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800 text-left transition-colors group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-1.5 rounded-lg bg-slate-800 group-hover:bg-slate-700 shrink-0">
                    {getCategoryIcon(p.category)}
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-medium text-slate-200 truncate group-hover:text-amber-400">
                      {p.name}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {p.path}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                      p.isEnabled
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}
                  >
                    {p.isEnabled ? 'Active' : 'Disabled'}
                  </span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-amber-400" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

