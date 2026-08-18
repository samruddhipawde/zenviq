import api from "./api";

export async function sendMessage(message) {
  const text = String(message || "").trim();

  if (!text) {
    throw new Error("Please enter a message.");
  }

  try {
    const response = await api.post("/chat", {
      message: text,
    });

    return (
      response.data?.response ||
      response.data?.message ||
      response.data?.reply ||
      response.data?.content ||
      "I received your message."
    );
  } catch (error) {
    console.error(
      "ZENVIQ CHAT SERVICE ERROR:",
      error
    );

    throw error;
  }
}