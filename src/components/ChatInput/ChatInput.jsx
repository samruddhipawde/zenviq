import { useState, useRef, useEffect } from "react";
import {
  Send,
  Mic,
  Paperclip,
  Square,
} from "lucide-react";

import "./ChatInput.css";

function ChatInput({ onSend, disabled = false }) {
  const [value, setValue] = useState("");
  const [listening, setListening] = useState(false);

  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window) &&
        !("SpeechRecognition" in window)) {
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      let transcript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        transcript += event.results[i][0].transcript;
      }

      setValue(transcript);
    };

    recognition.onerror = () => {
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, []);

  const handleSubmit = () => {
    const text = value.trim();

    if (!text || disabled) return;

    onSend(text);
    setValue("");

    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert(
        "Voice recognition is not supported by this browser."
      );
      return;
    }

    if (listening) {
      recognitionRef.current.stop();
      return;
    }

    setValue("");

    try {
      recognitionRef.current.start();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="chat-input-wrapper">

      <div
        className={`chat-input-box ${
          listening ? "is-listening" : ""
        }`}
      >

        <button
          type="button"
          className="input-tool"
          title="Attach file"
          disabled={disabled}
          onClick={() => {
            console.log("Attachment support coming next.");
          }}
        >
          <Paperclip size={18} />
        </button>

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
          onChange={(event) =>
            setValue(event.target.value)
          }
          onKeyDown={handleKeyDown}
        />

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

        <button
          type="button"
          className="send-button"
          title="Send message"
          disabled={
            disabled || !value.trim()
          }
          onClick={handleSubmit}
        >
          <Send size={17} />
        </button>

      </div>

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