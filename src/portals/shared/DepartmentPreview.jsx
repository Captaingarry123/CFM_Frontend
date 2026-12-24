/**
 * Development preview of a department's portals with sample data, without a server
 * or a login.
 *
 * WHY: shows every screen filled, including those the new backend has no data for
 * yet. The portals share one set of sample data, so a step finished in one of them
 * arrives in the next. Switch with the links at the bottom; a page reload starts
 * again. App.js mounts previews in development only.
 */
import React from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';

/** `portals` is a list of { slug, label, Portal }. */
export default function DepartmentPreview({ basePath, portals }) {
  return (
    <>
      <nav aria-label="Preview as" className="fixed bottom-2 right-2 z-[900] flex flex-wrap gap-2 rounded border border-dx-border bg-dx-surface p-2 text-xs text-dx-text">
        Preview as:
        {portals.map(({ slug, label }) => (
          <NavLink key={slug} to={`${basePath}/${slug}`} className="text-dx-brand underline">{label}</NavLink>
        ))}
      </nav>
      <Routes>
        {portals.map(({ slug, Portal }) => (
          <Route key={slug} path={`${slug}/*`} element={<Portal />} />
        ))}
        <Route path="*" element={<Navigate to={`${basePath}/${portals[0].slug}`} replace />} />
      </Routes>
    </>
  );
}
