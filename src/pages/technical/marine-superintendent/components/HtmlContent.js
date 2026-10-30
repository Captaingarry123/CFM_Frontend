import React, { useMemo } from 'react';
import { htmlToReact } from '../shared/utils/htmlToReact';
import { withRowReviewData } from '../shared/utils/processMsTabContent';

const HtmlContent = ({ html, reviews = {}, onOpenReview }) => {
  const nodes = useMemo(() => htmlToReact(html), [html]);

  const handleClick = (event) => {
    const btn = event.target.closest('[data-ms-open-review]');
    if (!btn || typeof onOpenReview !== 'function') return;
    event.preventDefault();
    const reviewId = btn.getAttribute('data-ms-open-review');
    const base = reviews[reviewId];
    if (!base) return;
    onOpenReview(withRowReviewData(btn, base));
  };

  return (
    <div className="ms-html-panel" onClick={handleClick} role="presentation">
      {nodes}
    </div>
  );
};

export default HtmlContent;
