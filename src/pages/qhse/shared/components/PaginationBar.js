import React from "react";

/**
 * DPA-style footer: “Showing X to Y of Z” + page buttons.
 */
export function PaginationBar({
  page,
  setPage,
  pages,
  start,
  end,
  total,
  label = "entries",
}) {
  const nums = [];
  if (total > 0) {
    const maxBtns = 5;
    let from = Math.max(1, page - 2);
    let to = Math.min(pages, from + maxBtns - 1);
    from = Math.max(1, to - maxBtns + 1);
    for (let i = from; i <= to; i += 1) nums.push(i);
  }

  return (
    <div className="table-pagination">
      <span className="tp-info">
        {total === 0
          ? `Showing 0 of 0 ${label}`
          : `Showing ${start} to ${end} of ${total} ${label}`}
      </span>
      {total > 0 && (
        <div className="tp-pages" role="navigation" aria-label="Table pagination">
          <button
            type="button"
            className="tbtn sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            aria-label="Previous page"
          >
            <i className="fa-solid fa-chevron-left" aria-hidden="true" />
          </button>
          {nums.map((n) => (
            <button
              type="button"
              key={n}
              className={"tbtn sm" + (n === page ? " pri" : "")}
              onClick={() => setPage(n)}
              aria-current={n === page ? "page" : undefined}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            className="tbtn sm"
            disabled={page >= pages}
            onClick={() => setPage(page + 1)}
            aria-label="Next page"
          >
            <i className="fa-solid fa-chevron-right" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
