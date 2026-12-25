/** WHY: a made-up drill date or certificate must never be taken for the ship's own. */
import React from 'react';

export default function ExampleNote({ children = 'The figures, names and lists on this screen are not from your ship.' }) {
  return (
    <p role="note" className="!mb-3 rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface !px-4 !py-3 !text-[13px] !text-dx-text">
      <strong className="!text-dx-text">Example data.</strong> {children}
    </p>
  );
}
