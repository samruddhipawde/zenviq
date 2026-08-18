import { useEffect, useRef, useState } from "react";

import {
  Send,
  Mic,
  Paperclip,
  Square,
} from "lucide-react";

import {
  startListening,
  stopListening,
  isSpeechRecognitionSupported,
} from "../../services/voiceService";

import "./ChatInput.css";

function ChatInput({
  onSend,
  disabled = false,
  inputRef: externalInputRef,
  onListeningChange,
}) {
  const [value, setValue] = useState("");
  const [listening, setListening] = useState(false);

  const internalInputRef = useRef(null);

  const inputRef =
    externalInputRef || internalInputRef;

  // =========================================================
  // SYNC LISTENING STATE WITH HOME
  // =========================================================

  useEffect(() => {
    onListeningChange?.(listening);
  }, [listening, onListeningChange]);

  // =========================================================
  // CLEANUP VOICE RECOGNITION
  // =========================================================

  useEffect(() => {
    return () => {
      stopListening();
    };
  }, []);

  // =========================================================
  // SEND MESSAGE
  // =========================================================

  const handleSubmit = () => {
    const text = value.trim();

    if (!text || disabled) {
      return;
    }

    onSend?.(text);

    setValue("");

    setTimeout(() => {
      inputRef.current?.focus?.();
    }, 50);
  };

  // =========================================================
  // ENTER KEY
  // =========================================================

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();

      handleSubmit();
    }
  };

  // =========================================================
  // VOICE INPUT
  // =========================================================

  const toggleListening = () => {
    // Stop current listening session
    if (listening) {
      stopListening();

      setListening(false);

      return;
    }

    // Check browser support
    if (!isSpeechRecognitionSupported()) {
      alert(
        "Voice recognition is not supported by this browser."
      );

      return;
    }

    // Clear previous text
    setValue("");

    // Start listening
    startListening({
      onStart: () => {
        setListening(true);
      },

      onResult: (transcript) => {
        setValue(transcript);
      },

      onError: (error) => {
        console.error(
          "ZENVIQ VOICE ERROR:",
          error
        );

        setListening(false);
      },

      onEnd: () => {
        setListening(false);

        setTimeout(() => {
          inputRef.current?.focus?.();
        }, 50);
      },
    });
  };

  // =========================================================
  // ATTACHMENT
  // =========================================================

  const handleAttachment = () => {
    console.log(
      "ZENVIQ ATTACHMENT: Coming next."
    );
  };

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="chat-input-wrapper">

      <div
        className={`chat-input-box ${
          listening ? "is-listening" : ""
        }`}
      >

        {/* ATTACHMENT */}

        <button
          type="button"
          className="input-tool"
          title="Attach file"
          disabled={disabled}
          onClick={handleAttachment}
        >
          <Paperclip size={18} />
        </button>

        {/* TEXT INPUT */}

        <textarea
          ref={inputRef}
          value={value}
          disabled={disabled}
          rows={1}
          placeholder={
            listening
              ? "Listening to you..."
              : "Ask Zenviq anything..."
          }
          onChange={(event) => {
            setValue(event.target.value);
          }}
          onKeyDown={handleKeyDown}
        />

        {/* VOICE */}

        <button
          type="button"
          className={`voice-button ${
            listening ? "active" : ""
          }`}
          title={
            listening
              ? "Stop listening"
              : "Voice input"
          }
          disabled={disabled}
          onClick={toggleListening}
        >
          {listening ? (
            <Square size={15} />
          ) : (
            <Mic size={18} />
          )}
        </button>

        {/* SEND */}

        <button
          type="button"
          className="send-button"
          title="Send message"
          disabled={
            disabled ||
            !value.trim()
          }
          onClick={handleSubmit}
        >
          <Send size={17} />
        </button>

      </div>

      {/* FOOTER */}

      <div className="input-footer">

        <span>
          Zenviq can make mistakes. Verify important information.
        </span>

        <span className="input-shortcut">
          ENTER ↵
        </span>

      </div>

    </div>
  );
}

export default ChatInput;