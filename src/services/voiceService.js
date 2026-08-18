// =========================================================
// ZENVIQ VOICE SERVICE
// Speech Recognition + Text-to-Speech
// =========================================================

let recognition = null;

// =========================================================
// SPEECH RECOGNITION SUPPORT
// =========================================================

export function isSpeechRecognitionSupported() {
  return Boolean(
    window.SpeechRecognition ||
    window.webkitSpeechRecognition
  );
}

// =========================================================
// START LISTENING
// =========================================================

export function startListening({
  onStart,
  onResult,
  onError,
  onEnd,
} = {}) {
  if (!isSpeechRecognitionSupported()) {
    onError?.(
      "Speech recognition is not supported by this browser."
    );
    return;
  }

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  stopListening();

  recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    onStart?.();
  };

  recognition.onresult = (event) => {
    let transcript = "";

    for (
      let i = event.resultIndex;
      i < event.results.length;
      i++
    ) {
      transcript +=
        event.results[i][0].transcript;
    }

    if (transcript.trim()) {
      onResult?.(transcript.trim());
    }
  };

  recognition.onerror = (event) => {
    console.error(
      "ZENVIQ SPEECH ERROR:",
      event.error
    );

    onError?.(
      event.error || "Voice recognition failed."
    );
  };

  recognition.onend = () => {
    recognition = null;
    onEnd?.();
  };

  try {
    recognition.start();
  } catch (error) {
    console.error(
      "ZENVIQ START LISTENING ERROR:",
      error
    );

    recognition = null;

    onError?.(
      error?.message ||
        "Unable to start voice recognition."
    );
  }
}

// =========================================================
// STOP LISTENING
// =========================================================

export function stopListening() {
  if (!recognition) {
    return;
  }

  try {
    recognition.stop();
  } catch (error) {
    console.error(
      "ZENVIQ STOP LISTENING ERROR:",
      error
    );
  }

  recognition = null;
}

// =========================================================
// TEXT TO SPEECH SUPPORT
// =========================================================

export function isSpeechSynthesisSupported() {
  return "speechSynthesis" in window;
}

// =========================================================
// SPEAK
// =========================================================

export function speak(
  text,
  {
    onStart,
    onEnd,
    onError,
  } = {}
) {
  if (!isSpeechSynthesisSupported()) {
    onError?.(
      "Speech synthesis is not supported by this browser."
    );
    return;
  }

  const cleanText = String(text || "").trim();

  if (!cleanText) {
    return;
  }

  window.speechSynthesis.cancel();

  const utterance =
    new SpeechSynthesisUtterance(
      cleanText
    );

  utterance.lang = "en-IN";
  utterance.rate = 0.95;
  utterance.pitch = 1.05;
  utterance.volume = 1;

  const voices =
    window.speechSynthesis.getVoices();

  const preferredVoice =
    voices.find((voice) =>
      /female|zira|samantha|aria|google uk english female|google us english/i.test(
        voice.name
      )
    ) ||
    voices.find((voice) =>
      /^en-IN/i.test(voice.lang)
    ) ||
    voices.find((voice) =>
      /^en-US/i.test(voice.lang)
    ) ||
    voices.find((voice) =>
      /^en-GB/i.test(voice.lang)
    );

  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  utterance.onstart = () => {
    onStart?.();
  };

  utterance.onend = () => {
    onEnd?.();
  };

  utterance.onerror = (event) => {
    console.error(
      "ZENVIQ TTS ERROR:",
      event.error
    );

    onError?.(
      event.error || "Speech synthesis failed."
    );
  };

  window.speechSynthesis.speak(
    utterance
  );
}

// =========================================================
// STOP SPEAKING
// =========================================================

export function stopSpeaking() {
  if (
    "speechSynthesis" in window
  ) {
    window.speechSynthesis.cancel();
  }
}