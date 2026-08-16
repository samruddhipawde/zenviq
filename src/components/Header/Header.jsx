import {
  Bell,
  Command,
  Moon,
  ChevronDown,
} from "lucide-react";

import "./Header.css";

function Header() {
  return (
    <header className="top-header">

      <div className="header-status">
        <span className="header-status-dot" />
        <span>Zenviq is online</span>
      </div>

      <div className="header-actions">

        <button
          className="header-icon"
          type="button"
          title="Keyboard shortcuts"
        >
          <Command size={16} />
        </button>

        <button
          className="header-icon"
          type="button"
          title="Notifications"
        >
          <Bell size={16} />
        </button>

        <button
          className="header-icon"
          type="button"
          title="Appearance"
        >
          <Moon size={16} />
        </button>

        <button
          className="header-profile"
          type="button"
        >
          <span>S</span>

          <div className="header-profile-info">
            <strong>Samruddhi</strong>
            <small>Personal</small>
          </div>

          <ChevronDown size={14} />
        </button>

      </div>

    </header>
  );
}

export default Header;