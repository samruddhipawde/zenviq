// ============================================================
// ZENVIQ COMMAND SERVICE
// Central command detection and routing engine
// ============================================================

const APP_ALIASES = {
  whatsapp: [
    "whatsapp",
    "whats app",
  ],

  instagram: [
    "instagram",
    "insta",
  ],

  youtube: [
    "youtube",
    "you tube",
  ],

  chrome: [
    "chrome",
    "google chrome",
  ],

  google: [
    "google",
    "google search",
  ],

  facebook: [
    "facebook",
    "fb",
  ],

  spotify: [
    "spotify",
  ],

  telegram: [
    "telegram",
    "telegram app",
  ],

  maps: [
    "maps",
    "google maps",
  ],

  camera: [
    "camera",
  ],
};

// ============================================================
// NORMALIZE COMMAND
// ============================================================

function normalizeCommand(command) {
  return String(command || "")
    .toLowerCase()
    .trim()
    .replace(/[?!.,]/g, "")
    .replace(/\s+/g, " ");
}

// ============================================================
// FIND APP
// ============================================================

function detectApp(command) {
  const text = normalizeCommand(command);

  for (const [app, aliases] of Object.entries(APP_ALIASES)) {
    const found = aliases.some((alias) =>
      text.includes(alias)
    );

    if (found) {
      return app;
    }
  }

  return null;
}

// ============================================================
// DETECT INTENT
// ============================================================

function detectIntent(command) {
  const text = normalizeCommand(command);

  // -------------------------
  // OPEN
  // -------------------------

  if (
    /\b(open|launch|start|run)\b/.test(text)
  ) {
    return "open_app";
  }

  // -------------------------
  // CALL
  // -------------------------

  if (
    /\b(call|phone|dial|ring)\b/.test(text)
  ) {
    return "call";
  }

  // -------------------------
  // MESSAGE
  // -------------------------

  if (
    /\b(message|msg|text|send)\b/.test(text)
  ) {
    return "send_message";
  }

  // -------------------------
  // SEARCH
  // -------------------------

  if (
    /\b(search|find|look for|look up)\b/.test(text)
  ) {
    return "search";
  }

  // -------------------------
  // PLAY
  // -------------------------

  if (
    /\b(play|listen to)\b/.test(text)
  ) {
    return "play";
  }

  // -------------------------
  // CAMERA
  // -------------------------

  if (
    /\bcamera\b/.test(text)
  ) {
    return "camera";
  }

  return "chat";
}

// ============================================================
// EXTRACT SEARCH QUERY
// ============================================================

function extractSearchQuery(command) {
  const text = normalizeCommand(command);

  return text
    .replace(
      /^(search|find|look for|look up)\s*/i,
      ""
    )
    .replace(
      /\s+(on|in|inside)\s+(google|youtube|whatsapp|instagram)$/i,
      ""
    )
    .trim();
}

// ============================================================
// EXTRACT PERSON
// ============================================================

function extractPerson(command) {
  const text = normalizeCommand(command);

  const patterns = [
    /call\s+(.+)/i,
    /phone\s+(.+)/i,
    /dial\s+(.+)/i,
    /ring\s+(.+)/i,
    /message\s+(.+)/i,
    /text\s+(.+)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);

    if (match?.[1]) {
      return match[1].trim();
    }
  }

  return null;
}

// ============================================================
// BUILD COMMAND
// ============================================================

export function parseCommand(command) {
  const text = normalizeCommand(command);

  const intent = detectIntent(text);
  const app = detectApp(text);

  return {
    raw: command,
    text,
    intent,
    app,
    query: extractSearchQuery(text),
    person: extractPerson(text),
  };
}

// ============================================================
// EXECUTE SAFE WEB ACTION
// ============================================================

export function executeCommand(command) {
  const parsed = parseCommand(command);

  console.log(
    "ZENVIQ COMMAND:",
    parsed
  );

  // ----------------------------------------------------------
  // OPEN APP / WEBSITE
  // ----------------------------------------------------------

  if (
    parsed.intent === "open_app" &&
    parsed.app
  ) {
    const urls = {
      whatsapp: "https://web.whatsapp.com/",
      instagram: "https://www.instagram.com/",
      youtube: "https://www.youtube.com/",
      chrome: "https://www.google.com/",
      google: "https://www.google.com/",
      facebook: "https://www.facebook.com/",
      spotify: "https://open.spotify.com/",
      telegram: "https://web.telegram.org/",
      maps: "https://maps.google.com/",
    };

    const url = urls[parsed.app];

    if (url) {
      window.open(
        url,
        "_blank",
        "noopener,noreferrer"
      );

      return {
        success: true,
        type: "open_app",
        app: parsed.app,
        message: `Opening ${parsed.app}.`,
      };
    }
  }

  // ----------------------------------------------------------
  // SEARCH WEB
  // ----------------------------------------------------------

  if (parsed.intent === "search") {
    const query = parsed.query;

    if (query) {
      const url =
        `https://www.google.com/search?q=` +
        encodeURIComponent(query);

      window.open(
        url,
        "_blank",
        "noopener,noreferrer"
      );

      return {
        success: true,
        type: "search",
        query,
        message: `Searching for ${query}.`,
      };
    }
  }

  // ----------------------------------------------------------
  // CAMERA
  // ----------------------------------------------------------

  if (parsed.intent === "camera") {
    return {
      success: false,
      type: "camera",
      requiresNativeApp: true,
      message:
        "Camera control will be available in the Zenviq device app.",
    };
  }

  // ----------------------------------------------------------
  // CALL
  // ----------------------------------------------------------

  if (parsed.intent === "call") {
    return {
      success: false,
      type: "call",
      person: parsed.person,
      requiresNativeApp: true,
      message:
        parsed.person
          ? `I can call ${parsed.person} once device calling is connected.`
          : "Tell me who you want me to call.",
    };
  }

  // ----------------------------------------------------------
  // MESSAGE
  // ----------------------------------------------------------

  if (parsed.intent === "send_message") {
    return {
      success: false,
      type: "send_message",
      person: parsed.person,
      requiresNativeApp: true,
      message:
        "Messaging control will be connected through the Zenviq device app.",
    };
  }

  // ----------------------------------------------------------
  // NO ACTION
  // ----------------------------------------------------------

  return {
    success: false,
    type: "chat",
    message: null,
  };
}

export default {
  parseCommand,
  executeCommand,
};