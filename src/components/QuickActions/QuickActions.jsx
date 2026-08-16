import {
  MessageCircle,
  Brain,
  Search,
  CheckSquare,
} from "lucide-react";

import "./QuickActions.css";

function QuickActions({ onAction }) {
  const actions = [
    {
      icon: MessageCircle,
      title: "Ask Zenviq",
      description: "Start a conversation",
      action: "chat",
    },
    {
      icon: Brain,
      title: "Save memory",
      description: "Remember something",
      action: "memory",
    },
    {
      icon: Search,
      title: "Search the web",
      description: "Find current information",
      action: "search",
    },
    {
      icon: CheckSquare,
      title: "Create a task",
      description: "Add a task",
      action: "task",
    },
  ];

  return (
    <section className="quick-actions">
      <div className="quick-actions-header">
        <div>
          <span className="quick-label">QUICK ACCESS</span>
          <h2>What can I help with?</h2>
          <p>Choose an action or simply talk to Zenviq.</p>
        </div>
      </div>

      <div className="quick-actions-grid">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              type="button"
              className="quick-action-card"
              key={action.title}
              onClick={() => onAction?.(action.action)}
            >
              <div className="quick-action-icon">
                <Icon size={18} />
              </div>

              <div className="quick-action-content">
                <strong>{action.title}</strong>
                <span>{action.description}</span>
              </div>

              <span className="quick-action-arrow">↗</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default QuickActions;