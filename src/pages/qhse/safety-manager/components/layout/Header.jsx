import React from 'react';
import { navItemById } from '../../shared/nav';
import { isOpen, roleAt, ROLE } from '../../stores/data';
// Shared header displays the active page title and approval shortcuts.
export default function Header({page,navigate,tabs,setTabs,toggles,setToggles,store,actions,contentRef,sidebarOpen,setSidebarOpen,theme,toggleTheme}){const nav=navItemById(page);const escalations=store.recs.filter(r=>isOpen(r)&&r.wf==="WF-ESC").length;const pending=store.recs.filter(r=>isOpen(r)&&roleAt(r)===ROLE).length;return (<header id="topbar" className="d-flex align-items-center"><button className="tbtn mobile-menu" aria-label="Toggle navigation" aria-expanded={sidebarOpen} onClick={()=>setSidebarOpen(x=>!x)}><i className="fa-solid fa-bars"/></button>
<div id="pg-title"><i className={"fa-solid "+(nav?nav.icon:"fa-circle-question")+" ic"}/><span>{nav?nav.label:"Page not found"}</span></div>
<button className="tbtn orange" onClick={()=>navigate("escalation")}><i className="fa-solid fa-arrow-up-right-from-square"></i>{" Escalations"}<span className="nb" id="nb-esc" style={{marginLeft:4}}>{escalations}</span></button>
<button className="tbtn green" onClick={()=>navigate("approvals")}><i className="fa-solid fa-stamp"></i>{" Pending"}<span className="nb" style={{marginLeft:4}}>{pending}</span></button>
<button className="tbtn" aria-label="Open live inbox" title="Notifications and live inbox" onClick={()=>navigate("inbox")}><i className="fa-solid fa-bell"></i></button>
<button className="tbtn" title="How the workflows run" aria-label="How the workflows run" onClick={()=>navigate("workflows")}><i className="fa-solid fa-circle-question"></i></button>
<button className="tbtn theme-toggle" onClick={toggleTheme} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} title={theme==='dark'?'Light mode':'Dark mode'}><i className={"fa-solid "+(theme==='dark'?'fa-sun':'fa-moon')}></i></button>
</header>);}
