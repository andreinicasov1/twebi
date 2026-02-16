import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../state/auth";
import { useMemo, useState } from "react";
import { useToasts } from "../ui/Toast";

export default function Header() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const { push } = useToasts();
  const [q, setQ] = useState("");

  const hotkey = useMemo(() => (navigator.platform.includes("Mac") ? "⌘K" : "Ctrl+K"), []);

  function onLogout() {
    logout();
    push({ title: "Logged out", message: "Sesiune închisă (mock)." });
    nav("/login", { replace: true });
  }

  return (
    <header className="topbar">
      <div className="topbarInner">
        <Link to="/dashboard" className="brand">
          <span className="brandMark">CA</span>
          <span className="brandText">CodeArena</span>
        </Link>

        <div className="search">
          <span className="searchIcon">⌕</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search (UI only) …"
            aria-label="Search"
          />
          <span className="searchHint">{hotkey}</span>
        </div>

        <div className="topActions">
          <div className="chip" title="Mock user">
            <span className="chipAvatar">{user?.name?.slice(0, 1).toUpperCase()}</span>
            <div className="chipText">
              <div className="chipName">{user?.name}</div>
              <div className="chipRole">{user?.role}</div>
            </div>
          </div>
          <button className="btn ghost" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
