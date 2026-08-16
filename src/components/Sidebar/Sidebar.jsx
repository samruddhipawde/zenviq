import {
  Home,
  MessageSquare,
  Brain,
  Zap,
  CheckSquare,
  Search,
  Settings,
  Sparkles,
  Plus,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const navigation = [
    {
      to: "/",
      icon: Home,
      label: "Assistant",
    },
    {
      to: "/conversations",
      icon: MessageSquare,
      label: "Conversations",
    },
    {
      to: "/memory",
      icon: Brain,
      label: "Memory",
    },
    {
      to: "/actions",
      icon: Zap,
      label: "Actions",
    },
    {
      to: "/tasks",
      icon: CheckSquare,
      label: "Tasks",
    },
    {
      to: "/search",
      icon: Search,
      label: "Search",
    },
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-mark">
          <Sparkles size={17} />
        </div>

        <span>ZENVIQ</span>

        <small>AI</small>
      </div>

      <button
        className="new-chat-btn"
        type="button"
        onClick={() => navigate("/")}
      >
        <Plus size={17} />

        <span>New conversation</span>
      </button>

      <nav className="sidebar-nav">

        <p className="nav-label">
          MAIN
        </p>

        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-item ${
                  isActive ? "active" : ""
                }`
              }
            >
              <Icon size={18} />

              <span>{item.label}</span>
            </NavLink>
          );
        })}

      </nav>

      <div className="sidebar-bottom">

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `nav-item ${
              isActive ? "active" : ""
            }`
          }
        >
          <Settings size={18} />

          <span>Settings</span>
        </NavLink>

        <div className="user-card">

          <div className="user-avatar">
            S
          </div>

          <div className="user-info">
            <strong>Samruddhi</strong>

            <span>
              Personal account
            </span>
          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;