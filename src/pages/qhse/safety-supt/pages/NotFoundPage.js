import { Link } from "react-router-dom";
import { DEFAULT_PAGE_ID, pagePath } from "../shared/navigation";


export default function NotFoundPage() {
  return (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Page not found</h2>
          <div className="sub">
            The address you opened is not a screen in this portal.
          </div>
        </div>
        <div className="sh-actions">
          <Link className="tbtn pri" to={pagePath(DEFAULT_PAGE_ID)}>
            <i className="fa-solid fa-gauge-high" aria-hidden="true" /> Go to
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
