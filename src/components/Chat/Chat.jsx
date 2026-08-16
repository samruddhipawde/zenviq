import { Bot, User } from "lucide-react";

import "./Chat.css";

function Chat({ messages = [] }) {
  if (!messages.length) {
    return null;
  }

  return (
    <div className="chat-container">

      {messages.map((message) => {
        const isUser = message.role === "user";

        return (
          <div
            className={`chat-message ${
              isUser ? "user" : "assistant"
            }`}
            key={message.id}
          >

            {!isUser && (
              <div className="message-avatar zenviq-avatar">
                <Bot size={16} />
              </div>
            )}

            <div className="chat-message-content">
              {message.content}
            </div>

            {isUser && (
              <div className="message-avatar user-message-avatar">
                <User size={15} />
              </div>
            )}

          </div>
        );
      })}

    </div>
  );
}

export default Chat;