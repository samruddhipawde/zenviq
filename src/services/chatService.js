import api from "./api";

export async function sendMessage(message) {
  const response = await api.post("/chat", {
    message,
  });

  return (
    response.data?.response ||
    response.data?.message ||
    response.data?.reply ||
    "I received your message."
  );
}