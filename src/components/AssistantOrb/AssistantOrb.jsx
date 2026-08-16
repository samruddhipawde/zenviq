import "./AssistantOrb.css";

function AssistantOrb({
  isListening = false,
  isThinking = false,
  isSpeaking = false,
}) {
  let state = "idle";
  let status = "Online";

  if (isListening) {
    state = "listening";
    status = "Listening...";
  } else if (isThinking) {
    state = "thinking";
    status = "Thinking...";
  } else if (isSpeaking) {
    state = "speaking";
    status = "Speaking...";
  }

  return (
    <div className={`assistant-orb-container ${state}`}>
      <div className="orb-aura aura-one" />
      <div className="orb-aura aura-two" />

      <div className="orb-bubbles">
        <span className="bubble bubble-1" />
        <span className="bubble bubble-2" />
        <span className="bubble bubble-3" />
        <span className="bubble bubble-4" />
        <span className="bubble bubble-5" />
        <span className="bubble bubble-6" />
        <span className="bubble bubble-7" />
        <span className="bubble bubble-8" />
      </div>

      <div className="orb-ring ring-one" />
      <div className="orb-ring ring-two" />
      <div className="orb-ring ring-three" />

      <div className="assistant-orb">
        <div className="orb-shine" />
        <div className="orb-core">✦</div>
      </div>

      <div className="orb-status">
        <span className="status-dot" />
        {status}
      </div>
    </div>
  );
}

export default AssistantOrb;