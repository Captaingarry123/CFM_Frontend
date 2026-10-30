import React from "react";
import { Link } from "react-router-dom";
import { pathFor, DEFAULT_PAGE } from "../shared/nav";
// Fallback for any URL that is not one of the 25 portal routes.
export default function NotFoundPage() {
  return (
    <div className="card" role="alert">
      <div className="sh">
        <div>
          <h2>Page not found</h2>
          <div className="sub">
            This address is not part of the Safety Manager portal.
          </div>
        </div>
      </div>
      <Link className="tbtn pri" to={pathFor(DEFAULT_PAGE)}>
        <i className="fa-solid fa-gauge-high" /> Back to Dashboard
      </Link>
    </div>
  );
}
