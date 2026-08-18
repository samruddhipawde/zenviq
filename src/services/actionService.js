import api from "./api";

// =========================================================
// ZENVIQ ACTION SERVICE
// Understands and executes assistant commands.
// =========================================================

// =========================================================
// BACKEND INTENT DETECTION
// =========================================================

export async function detectIntent(message) {
  const text = String(message || "").trim();

  if (!text) {
    return {
      intent: "UNKNOWN",
      confidence: 0,
      parameters: {},
    };
  }

  try {
    const response = await api.post(
      "/assistant/intent",
      {
        message: text,
      }
    );

    return (
      response.data || {
        intent: "GENERAL_CHAT",
        confidence: 1,
        parameters: {},
      }
    );
  } catch (error) {
    console.warn(
      "ZENVIQ backend intent unavailable. Using local detection."
    );

    return detectLocalIntent(text);
  }
}

// =========================================================
// LOCAL INTENT DETECTION
// =========================================================

export function detectLocalIntent(message) {
  const text = String(message || "")
    .toLowerCase()
    .trim();

  if (!text) {
    return {
      intent: "UNKNOWN",
      confidence: 0,
      parameters: {},
    };
  }

  // =======================================================
  // OPEN APP
  // Examples:
  // open whatsapp
  // launch instagram
  // start youtube
  // open maps
  // =======================================================

  const openAppMatch = text.match(
    /^(?:open|launch|start|run)\s+(.+)$/i
  );

  if (openAppMatch) {
    return {
      intent: "OPEN_APP",
      confidence: 0.96,
      parameters: {
        app: openAppMatch[1].trim(),
      },
    };
  }

  // =======================================================
  // CALL
  // Examples:
  // call mom
  // call dad
  // phone rahul
  // dial 9876543210
  // =======================================================

  const callMatch = text.match(
    /^(?:call|phone|dial)\s+(.+)$/i
  );

  if (callMatch) {
    return {
      intent: "CALL_CONTACT",
      confidence: 0.96,
      parameters: {
        contact: callMatch[1].trim(),
      },
    };
  }

  // =======================================================
  // SEARCH WEB
  // =======================================================

  const searchMatch = text.match(
    /^(?:search|google|look up|find)\s+(?:the\s+web\s+for\s+)?(.+)$/i
  );

  if (searchMatch) {
    return {
      intent: "SEARCH_WEB",
      confidence: 0.93,
      parameters: {
        query: searchMatch[1].trim(),
      },
    };
  }

  // =======================================================
  // SAVE MEMORY
  // =======================================================

  const rememberMatch = text.match(
    /^(?:remember|remember that|save this|save that)\s*:?\s*(.+)$/i
  );

  if (rememberMatch) {
    return {
      intent: "SAVE_MEMORY",
      confidence: 0.98,
      parameters: {
        content: rememberMatch[1].trim(),
      },
    };
  }

  // =======================================================
  // CREATE TASK
  // =======================================================

  const taskMatch = text.match(
    /^(?:create|add|make)\s+(?:a\s+)?task\s*:?\s*(.+)$/i
  );

  if (taskMatch) {
    return {
      intent: "CREATE_TASK",
      confidence: 0.96,
      parameters: {
        title: taskMatch[1].trim(),
      },
    };
  }

  // =======================================================
  // WEATHER
  // =======================================================

  if (
    text.includes("weather") ||
    text.includes("temperature") ||
    text.includes("forecast")
  ) {
    return {
      intent: "GET_WEATHER",
      confidence: 0.92,
      parameters: {},
    };
  }

  // =======================================================
  // CAMERA
  // =======================================================

  if (
    text.includes("open camera") ||
    text.includes("launch camera") ||
    text.includes("start camera")
  ) {
    return {
      intent: "OPEN_CAMERA",
      confidence: 0.96,
      parameters: {},
    };
  }

  // =======================================================
  // FLASHLIGHT
  // =======================================================

  if (
    text.includes("turn on flashlight") ||
    text.includes("turn on torch") ||
    text.includes("switch on flashlight") ||
    text === "flashlight on"
  ) {
    return {
      intent: "FLASHLIGHT_ON",
      confidence: 0.96,
      parameters: {},
    };
  }

  if (
    text.includes("turn off flashlight") ||
    text.includes("turn off torch") ||
    text.includes("switch off flashlight") ||
    text === "flashlight off"
  ) {
    return {
      intent: "FLASHLIGHT_OFF",
      confidence: 0.96,
      parameters: {},
    };
  }

  // =======================================================
  // MAPS / NAVIGATION
  // Examples:
  // navigate to Pune
  // open maps
  // directions to Mumbai
  // =======================================================

  const navigationMatch = text.match(
    /^(?:navigate|take me|directions|route)\s+(?:to\s+)?(.+)$/i
  );

  if (navigationMatch) {
    return {
      intent: "NAVIGATE",
      confidence: 0.94,
      parameters: {
        destination:
          navigationMatch[1].trim(),
      },
    };
  }

  // =======================================================
  // OPEN COMMON WEBSITE
  // =======================================================

  if (
    text === "youtube" ||
    text === "open youtube"
  ) {
    return {
      intent: "OPEN_WEBSITE",
      confidence: 0.95,
      parameters: {
        website: "youtube",
      },
    };
  }

  if (
    text === "google" ||
    text === "open google"
  ) {
    return {
      intent: "OPEN_WEBSITE",
      confidence: 0.95,
      parameters: {
        website: "google",
      },
    };
  }

  // =======================================================
  // GENERAL CHAT
  // =======================================================

  return {
    intent: "GENERAL_CHAT",
    confidence: 0.7,
    parameters: {},
  };
}

// =========================================================
// ACTION EXECUTOR
// =========================================================

export async function executeAction(action) {
  if (!action?.intent) {
    return {
      success: false,
      message: "I couldn't understand that command.",
    };
  }

  switch (action.intent) {
    case "OPEN_APP":
      return openApp(
        action.parameters?.app
      );

    case "CALL_CONTACT":
      return callContact(
        action.parameters?.contact
      );

    case "SEARCH_WEB":
      return searchWeb(
        action.parameters?.query
      );

    case "CREATE_TASK":
      return createTask(
        action.parameters?.title
      );

    case "SAVE_MEMORY":
      return saveMemoryAction(
        action.parameters?.content
      );

    case "GET_WEATHER":
      return getWeather();

    case "OPEN_CAMERA":
      return openCamera();

    case "FLASHLIGHT_ON":
      return flashlight(true);

    case "FLASHLIGHT_OFF":
      return flashlight(false);

    case "NAVIGATE":
      return navigate(
        action.parameters?.destination
      );

    case "OPEN_WEBSITE":
      return openWebsite(
        action.parameters?.website
      );

    default:
      return {
        success: false,
        intent: action.intent,
        message:
          "I understand the command, but this feature is not connected yet.",
      };
  }
}

// =========================================================
// APP ALIASES
// =========================================================

const APP_URLS = {
  whatsapp: "https://web.whatsapp.com/",
  instagram: "https://www.instagram.com/",
  youtube: "https://www.youtube.com/",
  facebook: "https://www.facebook.com/",
  messenger: "https://www.messenger.com/",
  gmail: "https://mail.google.com/",
  google: "https://www.google.com/",
  maps: "https://www.google.com/maps/",
  spotify: "https://open.spotify.com/",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  telegram: "https://web.telegram.org/",
  chatgpt: "https://chatgpt.com/",
};

// =========================================================
// OPEN APP
// =========================================================

async function openApp(app) {
  const appName = String(app || "")
    .trim()
    .toLowerCase();

  if (!appName) {
    return {
      success: false,
      intent: "OPEN_APP",
      message: "Which app should I open?",
    };
  }

  console.log(
    "ZENVIQ OPEN APP:",
    appName
  );

  const url = APP_URLS[appName];

  // -------------------------------------------------------
  // WEBSITE FALLBACK
  // -------------------------------------------------------

  if (url) {
    try {
      window.open(
        url,
        "_blank",
        "noopener,noreferrer"
      );

      return {
        success: true,
        intent: "OPEN_APP",
        app: appName,
        message:
          `Opening ${appName} for you.`,
      };
    } catch (error) {
      console.error(
        "ZENVIQ APP OPEN ERROR:",
        error
      );
    }
  }

  // -------------------------------------------------------
  // ANDROID BRIDGE PLACEHOLDER
  // -------------------------------------------------------

  return {
    success: false,
    intent: "OPEN_APP",
    app: appName,
    message:
      `I know you want to open ${appName}. Native app opening will work when Zenviq is connected to the Android device bridge.`,
    requiresDeviceBridge: true,
  };
}

// =========================================================
// CALL CONTACT
// =========================================================

async function callContact(contact) {
  const name = String(contact || "").trim();

  if (!name) {
    return {
      success: false,
      intent: "CALL_CONTACT",
      message: "Who should I call?",
    };
  }

  console.log(
    "ZENVIQ CALL:",
    name
  );

  // -------------------------------------------------------
  // PHONE NUMBER
  // -------------------------------------------------------

  const phoneNumber = name.replace(
    /[\s()-]/g,
    ""
  );

  if (
    /^\+?\d{7,15}$/.test(phoneNumber)
  ) {
    try {
      window.location.href =
        `tel:${phoneNumber}`;

      return {
        success: true,
        intent: "CALL_CONTACT",
        contact: name,
        message:
          `Calling ${name}.`,
      };
    } catch (error) {
      console.error(
        "ZENVIQ PHONE ERROR:",
        error
      );
    }
  }

  // -------------------------------------------------------
  // CONTACT NAME
  // -------------------------------------------------------

  return {
    success: false,
    intent: "CALL_CONTACT",
    contact: name,
    message:
      `I understood that you want to call ${name}. Contact lookup and native calling will be connected through the Android device bridge.`,
    requiresDeviceBridge: true,
  };
}

// =========================================================
// WEB SEARCH
// =========================================================

async function searchWeb(query) {
  const searchQuery =
    String(query || "").trim();

  if (!searchQuery) {
    return {
      success: false,
      intent: "SEARCH_WEB",
      message:
        "What should I search for?",
    };
  }

  try {
    const response = await api.get(
      "/search",
      {
        params: {
          q: searchQuery,
        },
      }
    );

    return {
      success: true,
      intent: "SEARCH_WEB",
      query: searchQuery,
      results:
        response.data?.results || [],
      message:
        `I searched the web for "${searchQuery}".`,
    };
  } catch (error) {
    console.error(
      "ZENVIQ SEARCH ERROR:",
      error
    );

    // Browser fallback
    try {
      const googleUrl =
        `https://www.google.com/search?q=${encodeURIComponent(
          searchQuery
        )}`;

      window.open(
        googleUrl,
        "_blank",
        "noopener,noreferrer"
      );

      return {
        success: true,
        intent: "SEARCH_WEB",
        query: searchQuery,
        results: [],
        message:
          `I opened a web search for "${searchQuery}".`,
      };
    } catch {
      return {
        success: false,
        intent: "SEARCH_WEB",
        query: searchQuery,
        message:
          "I couldn't complete the web search.",
      };
    }
  }
}

// =========================================================
// CREATE TASK
// =========================================================

async function createTask(title) {
  const taskTitle =
    String(title || "").trim();

  if (!taskTitle) {
    return {
      success: false,
      intent: "CREATE_TASK",
      message:
        "What task should I create?",
    };
  }

  try {
    const response = await api.post(
      "/tasks/",
      {
        title: taskTitle,
      }
    );

    return {
      success: true,
      intent: "CREATE_TASK",
      title: taskTitle,
      task:
        response.data?.task ||
        response.data,
      message:
        `I've created the task "${taskTitle}".`,
    };
  } catch (error) {
    console.warn(
      "ZENVIQ TASK API unavailable:",
      error
    );

    // Temporary frontend fallback
    const existingTasks = JSON.parse(
      localStorage.getItem(
        "zenviq_tasks"
      ) || "[]"
    );

    const task = {
      id: `${Date.now()}`,
      title: taskTitle,
      completed: false,
      created_at:
        new Date().toISOString(),
    };

    existingTasks.unshift(task);

    localStorage.setItem(
      "zenviq_tasks",
      JSON.stringify(existingTasks)
    );

    return {
      success: true,
      intent: "CREATE_TASK",
      title: taskTitle,
      task,
      message:
        `I've created the task "${taskTitle}".`,
    };
  }
}

// =========================================================
// SAVE MEMORY
// =========================================================

async function saveMemoryAction(content) {
  const memoryContent =
    String(content || "").trim();

  if (!memoryContent) {
    return {
      success: false,
      intent: "SAVE_MEMORY",
      message:
        "What should I remember?",
    };
  }

  try {
    const response = await api.post(
      "/memory/",
      {
        content: memoryContent,
      }
    );

    return {
      success: true,
      intent: "SAVE_MEMORY",
      memory:
        response.data?.memory ||
        response.data,
      message:
        "I'll remember that.",
    };
  } catch (error) {
    console.error(
      "ZENVIQ MEMORY ACTION ERROR:",
      error
    );

    return {
      success: false,
      intent: "SAVE_MEMORY",
      message:
        "I couldn't save that memory.",
    };
  }
}

// =========================================================
// WEATHER
// =========================================================

async function getWeather() {
  try {
    const response = await api.get(
      "/weather"
    );

    return {
      success: true,
      intent: "GET_WEATHER",
      weather: response.data,
      message:
        response.data?.message ||
        "I found the current weather.",
    };
  } catch (error) {
    console.warn(
      "ZENVIQ WEATHER API unavailable:",
      error
    );

    return {
      success: false,
      intent: "GET_WEATHER",
      message:
        "Weather service is not connected yet.",
    };
  }
}

// =========================================================
// OPEN CAMERA
// =========================================================

async function openCamera() {
  return {
    success: false,
    intent: "OPEN_CAMERA",
    message:
      "Camera control will be connected through the Android device bridge.",
    requiresDeviceBridge: true,
  };
}

// =========================================================
// FLASHLIGHT
// =========================================================

async function flashlight(enabled) {
  return {
    success: false,
    intent: enabled
      ? "FLASHLIGHT_ON"
      : "FLASHLIGHT_OFF",
    message: enabled
      ? "Flashlight control will be connected through the Android device bridge."
      : "Flashlight control will be connected through the Android device bridge.",
    requiresDeviceBridge: true,
  };
}

// =========================================================
// NAVIGATION
// =========================================================

async function navigate(destination) {
  const place =
    String(destination || "").trim();

  if (!place) {
    return {
      success: false,
      intent: "NAVIGATE",
      message:
        "Where would you like me to navigate?",
    };
  }

  try {
    const mapsUrl =
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        place
      )}`;

    window.open(
      mapsUrl,
      "_blank",
      "noopener,noreferrer"
    );

    return {
      success: true,
      intent: "NAVIGATE",
      destination: place,
      message:
        `Opening directions to ${place}.`,
    };
  } catch (error) {
    console.error(
      "ZENVIQ NAVIGATION ERROR:",
      error
    );

    return {
      success: false,
      intent: "NAVIGATE",
      destination: place,
      message:
        "I couldn't open navigation.",
    };
  }
}

// =========================================================
// OPEN WEBSITE
// =========================================================

async function openWebsite(website) {
  const name =
    String(website || "")
      .trim()
      .toLowerCase();

  const url = APP_URLS[name];

  if (!url) {
    return {
      success: false,
      intent: "OPEN_WEBSITE",
      message:
        `I don't have a website shortcut for ${name}.`,
    };
  }

  try {
    window.open(
      url,
      "_blank",
      "noopener,noreferrer"
    );

    return {
      success: true,
      intent: "OPEN_WEBSITE",
      website: name,
      message:
        `Opening ${name}.`,
    };
  } catch (error) {
    console.error(
      "ZENVIQ WEBSITE ERROR:",
      error
    );

    return {
      success: false,
      intent: "OPEN_WEBSITE",
      website: name,
      message:
        `I couldn't open ${name}.`,
    };
  }
}