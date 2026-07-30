import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout, selectCurrentUser } from "../features/auth/authSlice";

const navItems = [
  { to: "/analytics", label: "Analytics", icon: "📊" },
  { to: "/calendar", label: "Calendar", icon: "📅" },
  { to: "/compose", label: "Compose", icon: "✍️" },
];

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>JWT Auth App</h2>
        {user && (
          <div className="sidebar-user">
            <span className="sidebar-user-name">{user.name || user.email}</span>
            <span className="sidebar-user-role">{user.role}</span>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}

        {user?.role === "admin" && (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              "sidebar-link" + (isActive ? " sidebar-link-active" : "")
            }
          >
            <span className="sidebar-icon">🛡️</span>
            Admin
          </NavLink>
        )}
      </nav>

      <button className="sidebar-logout" onClick={handleLogout}>
        Log out
      </button>
    </aside>
  );
};

export default Sidebar;
