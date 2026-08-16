import { MessageSquare, Plus, Trash2 } from "lucide-react";
import "./Conversations.css";

function Conversations() {
  const conversations = [
    {
      id: 1,
      title: "Learning Python",
      preview: "Explain Python functions...",
      time: "Today",
    },
    {
      id: 2,
      title: "Zenviq Development",
      preview: "Let's continue building Zenviq...",
      time: "Yesterday",
    },
    {
      id: 3,
      title: "Project Ideas",
      preview: "Give me some real-world project ideas...",
      time: "2 days ago",
    },
  ];

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <span className="page-eyebrow">YOUR HISTORY</span>
          <h1>Conversations</h1>
          <p>
            Continue your previous conversations with Zenviq.
          </p>
        </div>

        <button className="primary-btn">
          <Plus size={18} />
          New conversation
        </button>
      </div>

      <div className="conversation-list">

        {conversations.map((conversation) => (
          <div
            className="conversation-card"
            key={conversation.id}
          >
            <div className="conversation-icon">
              <MessageSquare size={20} />
            </div>

            <div className="conversation-content">
              <h3>{conversation.title}</h3>

              <p>{conversation.preview}</p>

              <span>{conversation.time}</span>
            </div>

            <button className="icon-btn">
              <Trash2 size={17} />
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Conversations;