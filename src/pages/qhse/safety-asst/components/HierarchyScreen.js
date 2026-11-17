import React from 'react';

export function HierarchyScreen({ assistantName = 'Maria Santos' }) {
  const team = [
    ['L4', 'Safety Manager', 'Capt. James Wilson'],
    ['L3', 'Safety Superintendent', 'David Chen'],
    ['L2 · YOUR SUPERVISOR', 'Fleet Safety Officer', 'Ahmad Hassan'],
    ['L1 · YOU', 'Safety Assistant', assistantName],
  ];
  return <div id="s-hierarchy" className="animate-[fadeIn_0.15s_ease-in-out]">
    <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Hierarchy</h2>
    <p className="mb-[18px] mt-0.5 text-[11.5px] text-text2">You report to the Fleet Safety Officer (L2) and receive tasks from the Safety Superintendent and Safety Manager</p>
    <div className="rounded-[11px] border border-border bg-card p-[18px]"><ol className="flex flex-col items-center py-2.5" aria-label="Safety Division reporting hierarchy">
      {team.map(([level, role, name], index) => <li key={role} className="text-center">
        <div className={`min-w-[150px] rounded-[9px] px-3.5 py-[9px] ${index === 3 ? 'border-2 border-brand bg-brand-glow' : 'border border-border bg-card2'}`}>
          <div className={`text-[9px] font-bold tracking-[0.5px] ${index === 3 ? 'text-brand-light' : 'text-text2'}`}>{level}</div>
          <div className="text-[11.5px] font-bold text-text-strong">{role}</div><div className="mt-0.5 text-[10px] text-text2">{name}</div>
        </div>
        {index < team.length - 1 && <i className="fa-solid fa-arrow-down my-1.5 text-[13px] text-text2" aria-hidden="true" />}
      </li>)}
    </ol></div>
  </div>;
}
