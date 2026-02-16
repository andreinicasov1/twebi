import { NavLink } from "react-router-dom";
import { useAuth } from "../../state/auth";

export default function SideMenu() {
  const { user } = useAuth();
  return (
    <aside className="sidemenu">
      <nav className="nav">
        <NavLink to="/dashboard" className={({isActive})=> isActive ? "navItem active" : "navItem"}>Dashboard</NavLink>
        <NavLink to="/problems" className={({isActive})=> isActive ? "navItem active" : "navItem"}>Problems</NavLink>
        <NavLink to="/submissions" className={({isActive})=> isActive ? "navItem active" : "navItem"}>Submissions</NavLink>
        {user?.role === "admin" && (
          <NavLink to="/admin/problems" className={({isActive})=> isActive ? "navItem active" : "navItem"}>Admin: Problems</NavLink>
        )}
        <NavLink to="/profile" className={({isActive})=> isActive ? "navItem active" : "navItem"}>Profile</NavLink>
        <NavLink to="/about" className={({isActive})=> isActive ? "navItem active" : "navItem"}>About</NavLink>
      </nav>

      <div className="panel">
        <div className="panelTitle">Tip</div>
        <div className="panelBody">
          Admin poate adăuga/edita probleme în <strong>Admin: Problems</strong>. Datele se salvează în <strong>localStorage</strong>.
        </div>
      </div>
    </aside>
  );
}
