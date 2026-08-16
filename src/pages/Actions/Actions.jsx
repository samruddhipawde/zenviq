import {
  Zap,
  Smartphone,
  Search,
  Camera,
  Bell,
  MapPin,
} from "lucide-react";

import "./Actions.css";

const actions = [
  {
    icon: Search,
    title: "Web Search",
    description: "Search the web for current information.",
  },
  {
    icon: Smartphone,
    title: "Phone Actions",
    description: "Control connected phone features.",
  },
  {
    icon: Camera,
    title: "Camera",
    description: "Access camera actions when connected.",
  },
  {
    icon: Bell,
    title: "Alarms & Reminders",
    description: "Create reminders and alarms.",
  },
  {
    icon: MapPin,
    title: "Maps",
    description: "Find places and navigation information.",
  },
];

function Actions() {
  return (
    <div className="actions-page">

      <div className="actions-header">
        <div>
          <h1>Actions</h1>

          <p>
            Give Zenviq the ability to perform useful actions.
          </p>
        </div>

        <div className="actions-header-icon">
          <Zap size={22} />
        </div>
      </div>


      <div className="actions-grid">

        {actions.map((action) => {

          const Icon = action.icon;

          return (
            <div
              className="action-card"
              key={action.title}
            >

              <div className="action-icon">
                <Icon size={21} />
              </div>

              <div className="action-content">

                <h3>
                  {action.title}
                </h3>

                <p>
                  {action.description}
                </p>

              </div>

              <span className="action-status">
                Coming soon
              </span>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Actions;