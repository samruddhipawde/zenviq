import { useRef, useState } from "react";

import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import AssistantOrb from "../../components/AssistantOrb/AssistantOrb";
import Chat from "../../components/Chat/Chat";
import ChatInput from "../../components/ChatInput/ChatInput";
import QuickActions from "../../components/QuickActions/QuickActions";

import { sendMessage } from "../../services/chatService";
import { speak } from "../../services/voiceService";

import {
  detectLocalIntent,
  executeAction,
} from "../../services/actionService";

import "./Home.css";

function Home() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const inputRef = useRef(null);
  const speakingTimerRef = useRef(null);

  // =========================================================
  // ADD MESSAGE
  // =========================================================

  const addMessage = (
    role,
    content,
    type = "normal"
  ) => {
    setMessages((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${role}-${Math.random()
          .toString(36)
          .slice(2)}`,
        role,
        content: String(content || ""),
        type,
      },
    ]);
  };

  // =========================================================
  // SPEAK RESPONSE
  // =========================================================

  const speakResponse = (text) => {
    const responseText = String(text || "").trim();

    if (!responseText) {
      return;
    }

    if (speakingTimerRef.current) {
      clearTimeout(speakingTimerRef.current);
    }

    setSpeaking(true);

    try {
      speak(responseText);
    } catch (error) {
      console.error(
        "ZENVIQ SPEAK ERROR:",
        error
      );

      setSpeaking(false);
      return;
    }

    const duration = Math.min(
      Math.max(responseText.length * 45, 1000),
      12000
    );

    speakingTimerRef.current = setTimeout(() => {
      setSpeaking(false);
      speakingTimerRef.current = null;
    }, duration);
  };

  // =========================================================
  // HANDLE MESSAGE
  // =========================================================

  const handleNewMessage = async (message) => {
    const text = String(message || "").trim();

    if (!text || loading) {
      return;
    }

    addMessage("user", text);

    setLoading(true);

    try {
      // =====================================================
      // DETECT LOCAL INTENT
      // =====================================================

      let intent;

      try {
        intent = detectLocalIntent(text);
      } catch (intentError) {
        console.error(
          "ZENVIQ INTENT DETECTION ERROR:",
          intentError
        );

        intent = {
          intent: "GENERAL_CHAT",
        };
      }

      console.log(
        "ZENVIQ INTENT:",
        intent
      );

      // =====================================================
      // SAFETY FALLBACK
      // =====================================================

      if (!intent || !intent.intent) {
        intent = {
          intent: "GENERAL_CHAT",
        };
      }

      // =====================================================
      // GENERAL AI CHAT
      // =====================================================

      if (
        intent.intent === "GENERAL_CHAT"
      ) {
        const response = await sendMessage(text);

        const assistantText =
          typeof response === "string"
            ? response
            : response?.response ||
              response?.message ||
              response?.reply ||
              response?.content ||
              "I received your message.";

        addMessage(
          "assistant",
          assistantText,
          "normal"
        );

        speakResponse(assistantText);

        return;
      }

      // =====================================================
      // EXECUTE LOCAL ACTION
      // =====================================================

      const result = await executeAction(
        intent
      );

      console.log(
        "ZENVIQ ACTION RESULT:",
        result
      );

      // =====================================================
      // DEFAULT ACTION RESPONSE
      // =====================================================

      let responseText =
        result?.message ||
        "I've processed your request.";

      // =====================================================
      // SEARCH RESULT
      // =====================================================

      if (
        result?.success &&
        result?.intent === "SEARCH_WEB"
      ) {
        if (
          Array.isArray(result.results) &&
          result.results.length > 0
        ) {
          responseText =
            `I found ${result.results.length} ` +
            `result${
              result.results.length === 1
                ? ""
                : "s"
            } for "${result.query}".`;
        } else if (result.query) {
          responseText =
            `I searched the web for "${result.query}".`;
        }
      }

      // =====================================================
      // MEMORY RESULT
      // =====================================================

      if (
        result?.success &&
        result?.intent === "SAVE_MEMORY"
      ) {
        responseText =
          result.message ||
          "I'll remember that.";
      }

      // =====================================================
      // DELETE MEMORY RESULT
      // =====================================================

      if (
        result?.success &&
        result?.intent === "DELETE_MEMORY"
      ) {
        responseText =
          result.message ||
          "I've removed that memory.";
      }

      // =====================================================
      // TASK RESULT
      // =====================================================

      if (
        result?.success &&
        (
          result?.intent === "CREATE_TASK" ||
          result?.intent === "CREATE_REMINDER"
        )
      ) {
        responseText =
          result.message ||
          "I've created that for you.";
      }

      // =====================================================
      // OPEN APP / WEBSITE
      // =====================================================

      if (
        result?.success &&
        (
          result?.intent === "OPEN_APP" ||
          result?.intent === "OPEN_WEBSITE"
        )
      ) {
        responseText =
          result.message ||
          "I'm opening it for you.";
      }

      // =====================================================
      // DEVICE ACTION
      // =====================================================

      if (
        result?.requiresDeviceBridge
      ) {
        responseText =
          `I understood. ${
            result.message ||
            "This feature requires device access."
          }`;
      }

      // =====================================================
      // ACTION FAILED
      // =====================================================

      if (
        result &&
        result.success === false &&
        !result.requiresDeviceBridge &&
        result.message
      ) {
        responseText = result.message;
      }

      // =====================================================
      // ADD ASSISTANT MESSAGE
      // =====================================================

      addMessage(
        "assistant",
        responseText,
        "action"
      );

      // =====================================================
      // SPEAK RESPONSE
      // =====================================================

      speakResponse(responseText);

    } catch (error) {
      console.error(
        "ZENVIQ COMMAND ERROR:",
        error
      );

      let errorText =
        "Sorry, something went wrong.";

      if (
        error?.response?.data?.detail
      ) {
        errorText = String(
          error.response.data.detail
        );
      } else if (
        error?.response?.data?.message
      ) {
        errorText = String(
          error.response.data.message
        );
      } else if (
        error?.message
      ) {
        errorText = String(
          error.message
        );
      }

      addMessage(
        "assistant",
        errorText,
        "error"
      );

      speakResponse(errorText);

    } finally {
      setLoading(false);

      requestAnimationFrame(() => {
        inputRef.current?.focus?.();
      });
    }
  };

  // =========================================================
  // QUICK ACTIONS
  // =========================================================

  const handleQuickAction = (action) => {
    if (loading) {
      return;
    }

    const input = inputRef.current;

    if (!input) {
      return;
    }

    input.focus();

    const prompts = {
      chat: "",
      memory: "Remember this for me: ",
      search: "Search the web for ",
      task: "Create a task: ",
    };

    const prompt =
      prompts[action] ?? "";

    console.log(
      "ZENVIQ QUICK ACTION:",
      action,
      prompt
    );

    // ChatInput manages its own value.
    // Focus is intentionally preserved here.
  };

  // =========================================================
  // LISTENING STATE
  // =========================================================

  const handleListeningChange = (
    value
  ) => {
    setListening(Boolean(value));
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="zenviq-app">

      {/* ===================================================
          SIDEBAR
          =================================================== */}

      <Sidebar />

      {/* ===================================================
          MAIN AREA
          =================================================== */}

      <main className="zenviq-main">

        {/* =================================================
            HEADER
            ================================================= */}

        <Header />

        {/* =================================================
            ASSISTANT AREA
            ================================================= */}

        <section className="assistant-area">

          <div className="assistant-content">

            {/* =============================================
                ASSISTANT ORB
                ============================================= */}

            <AssistantOrb
              isListening={listening}
              isThinking={loading}
              isSpeaking={speaking}
            />

            {/* =============================================
                WELCOME
                ============================================= */}

            <div className="assistant-welcome">

              <span className="assistant-eyebrow">
                PERSONAL AI ASSISTANT
              </span>

              <h1>
                Hello, I'm{" "}
                <span>Zenviq</span>.
              </h1>

              <p>
                Your intelligent personal assistant
                for ideas, knowledge, productivity
                and everyday tasks.
              </p>

            </div>

            {/* =============================================
                QUICK ACTIONS
                ============================================= */}

            {messages.length === 0 && (
              <QuickActions
                onAction={
                  handleQuickAction
                }
              />
            )}

            {/* =============================================
                CHAT
                ============================================= */}

            <Chat
              messages={messages}
            />

            {/* =============================================
                THINKING INDICATOR
                ============================================= */}

            {loading && (
              <div className="zenviq-thinking">

                <div className="thinking-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <p>
                  Zenviq is thinking...
                </p>

              </div>
            )}

            {/* =============================================
                CHAT INPUT
                ============================================= */}

            <ChatInput
              onSend={handleNewMessage}
              inputRef={inputRef}
              disabled={loading}
              onListeningChange={
                handleListeningChange
              }
            />

          </div>

        </section>

      </main>

    </div>
  );
}

export default Home;