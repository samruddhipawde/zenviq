import { useRef, useState } from "react";

import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import AssistantOrb from "../../components/AssistantOrb/AssistantOrb";
import Chat from "../../components/Chat/Chat";
import ChatInput from "../../components/ChatInput/ChatInput";
import QuickActions from "../../components/QuickActions/QuickActions";

import { sendMessage } from "../../services/chatService";

import "./Home.css";

function Home() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const handleNewMessage = async (message) => {
    const text = message?.trim();

    if (!text || loading) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: text,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setLoading(true);

    try {
      const response = await sendMessage(text);

      const assistantMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          typeof response === "string"
            ? response
            : response?.response ||
              response?.message ||
              response?.content ||
              "I received your message.",
      };

      setMessages((previous) => [
        ...previous,
        assistantMessage,
      ]);
    } catch (error) {
      console.error("Zenviq error:", error);

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            error?.message ||
            "Sorry, I couldn't connect to Zenviq right now.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (action) => {
    if (action === "chat") {
      inputRef.current?.focus?.();
      return;
    }

    if (action === "memory") {
      handleNewMessage("Remember this for me: ");
      return;
    }

    if (action === "search") {
      handleNewMessage("Search the web for ");
      return;
    }

    if (action === "task") {
      handleNewMessage("Create a task: ");
    }
  };

  return (
    <div className="zenviq-app">
      <Sidebar />

      <main className="zenviq-main">
        <Header />

        <section className="assistant-area">
          <div className="assistant-content">

            <AssistantOrb
              isThinking={loading}
            />

            <div className="assistant-welcome">
              <span className="assistant-eyebrow">
                PERSONAL AI ASSISTANT
              </span>

              <h1>
                Hello, I'm <span>Zenviq</span>.
              </h1>

              <p>
                Your intelligent personal assistant for
                ideas, knowledge, productivity and everyday
                tasks.
              </p>
            </div>

            {messages.length === 0 && (
              <QuickActions
                onAction={handleQuickAction}
              />
            )}

            <Chat messages={messages} />

            {loading && (
              <div className="zenviq-thinking">
                <span />
                <span />
                <span />
                <p>Zenviq is thinking...</p>
              </div>
            )}

            <ChatInput
              onSend={handleNewMessage}
              inputRef={inputRef}
            />

          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;