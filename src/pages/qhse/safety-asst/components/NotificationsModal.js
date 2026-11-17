import React, { useEffect } from 'react';
import { DataService, useSafetyAssistantDataStore } from '../shared/services/DataService';

export function NotificationsModal({ currentRole = 'SA', onClose, onShowTrail }) {
  useSafetyAssistantDataStore((state) => state.revision);
  const notes = DataService.notificationsFor(currentRole);
  useEffect(() => { DataService.markNotificationsRead(currentRole); }, [currentRole]);
  return <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/65" onClick={onClose}>
    <div role="dialog" aria-modal="true" aria-label="Notifications" className="flex max-h-[85vh] w-[90%] max-w-[680px] flex-col rounded-xl border border-border bg-navy2 text-text shadow-xl" onClick={(event) => event.stopPropagation()}>
      <div className="flex items-center justify-between border-b border-border p-4"><h3 className="text-sm font-bold">Notifications</h3><button type="button" onClick={onClose} aria-label="Close notifications">✕</button></div>
      <div className="flex-1 overflow-y-auto p-4">
        {notes.length ? <ul className="space-y-3">{notes.map((note, index) => <li key={note.id || index} className="rounded-lg border border-border bg-card p-3 text-xs">
          {DataService.getRecord(note.ref) && <button type="button" className="mb-1 block font-bold text-brand-light underline" onClick={() => { onClose(); onShowTrail(note.ref); }}>{note.ref}</button>}
          <p>{note.text}</p><p className="mt-1 text-[10.5px] text-text2">{note.time}</p>
        </li>)}</ul> : <p className="p-5 text-center text-xs text-text2">No notifications</p>}
      </div>
      <div className="border-t border-border p-4 text-[11px] text-text2">Notifications are for information — actions arrive in your Live Inbox.</div>
    </div>
  </div>;
}
