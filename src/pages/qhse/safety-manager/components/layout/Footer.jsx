import { NavLink } from "react-router-dom";
import { useAuth } from "../../../../../contexts/AuthContext";
import { resolveProfileMediaUrl } from "../../../../../utils/profileImage";
import { pathFor } from "../../shared/nav";

export default function Footer({ onLogout }) {
  const { user } = useAuth();
  const displayName =
    user?.staffName || user?.fullName || user?.contactPerson || user?.email || "Safety Manager";
  const displayRole = user?.staffDesignation || user?.designation || "Safety Manager · L4";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "SM";
  const photo = resolveProfileMediaUrl(user?.profileImageUrl || user?.photoUrl || "");

  return (
    <div className="user-block">
      <NavLink to={pathFor("profile")} className="user-ava" title="My Profile" aria-label="My Profile">
        {photo ? <img src={photo} alt="" /> : initials}
      </NavLink>
      <NavLink to={pathFor("profile")} className="user-info" title="My Profile">
        <div className="un">{displayName}</div>
        <div className="ur">{displayRole}</div>
      </NavLink>
      <button type="button" className="user-logout" onClick={onLogout} aria-label="Sign out" title="Sign out">
        <i className="fa-solid fa-arrow-right-from-bracket" aria-hidden="true" />
      </button>
    </div>
  );
}
