import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Palette,
  Database,
  Globe,
  ChevronRight,
} from "lucide-react";

import "./Settings.css";

function Settings() {
  return (
    <div className="settings-page">

      {/* HEADER */}

      <div className="settings-header">
        <div>
          <span className="settings-eyebrow">
            PREFERENCES
          </span>

          <h1>Settings</h1>

          <p>
            Customize your Zenviq experience.
          </p>
        </div>
      </div>


      {/* PROFILE */}

      <section className="settings-section">

        <div className="settings-section-title">
          <User size={17} />

          <div>
            <h2>Profile</h2>

            <p>
              Your personal assistant profile
            </p>
          </div>
        </div>


        <div className="profile-card">

          <div className="profile-avatar">
            S
          </div>

          <div className="profile-info">
            <strong>Samruddhi</strong>

            <span>
              Personal account
            </span>
          </div>

          <button className="settings-action">
            Edit profile
          </button>

        </div>

      </section>


      {/* GENERAL */}

      <section className="settings-section">

        <div className="settings-section-title">
          <SettingsIcon size={17} />

          <div>
            <h2>General</h2>

            <p>
              Manage your assistant preferences
            </p>
          </div>
        </div>


        <div className="settings-list">

          <div className="setting-item">

            <div className="setting-icon">
              <Bell size={17} />
            </div>

            <div className="setting-content">
              <strong>Notifications</strong>

              <span>
                Manage Zenviq notifications
              </span>
            </div>

            <ChevronRight size={17} />

          </div>


          <div className="setting-item">

            <div className="setting-icon">
              <Palette size={17} />
            </div>

            <div className="setting-content">
              <strong>Appearance</strong>

              <span>
                Customize the look of Zenviq
              </span>
            </div>

            <span className="setting-value">
              Dark
            </span>

            <ChevronRight size={17} />

          </div>


          <div className="setting-item">

            <div className="setting-icon">
              <Globe size={17} />
            </div>

            <div className="setting-content">
              <strong>Language</strong>

              <span>
                Choose your preferred language
              </span>
            </div>

            <span className="setting-value">
              English
            </span>

            <ChevronRight size={17} />

          </div>

        </div>

      </section>


      {/* PRIVACY */}

      <section className="settings-section">

        <div className="settings-section-title">
          <Shield size={17} />

          <div>
            <h2>Privacy & Security</h2>

            <p>
              Control your data and privacy
            </p>
          </div>
        </div>


        <div className="settings-list">

          <div className="setting-item">

            <div className="setting-icon">
              <Database size={17} />
            </div>

            <div className="setting-content">
              <strong>Memory</strong>

              <span>
                Manage what Zenviq remembers
              </span>
            </div>

            <ChevronRight size={17} />

          </div>


          <div className="setting-item">

            <div className="setting-icon">
              <Shield size={17} />
            </div>

            <div className="setting-content">
              <strong>Data & Privacy</strong>

              <span>
                Manage your personal data
              </span>
            </div>

            <ChevronRight size={17} />

          </div>

        </div>

      </section>


      {/* VERSION */}

      <div className="settings-footer">
        <span>Zenviq AI</span>
        <span>Version 1.0.0</span>
      </div>

    </div>
  );
}

export default Settings;