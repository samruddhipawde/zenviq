const API_URL = "http://127.0.0.1:8000";

/**
 * Send a message to Zenviq's AI backend.
 */
export async function sendMessage(message) {
  try {
    const response = await fetch(`${API_URL}/chat`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        message: message,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Zenviq server returned ${response.status}`
      );
    }

    const data = await response.json();

    return data.response;
  } catch (error) {
    console.error("Zenviq AI Error:", error);

    throw new Error(
      "I couldn't connect to Zenviq's AI brain."
    );
  }
}