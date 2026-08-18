import api from "./api";

// =========================================================
// GET ALL MEMORIES
// =========================================================

export async function getMemories() {
  try {
    const response = await api.get("/memory/");

    return response.data?.memories || [];
  } catch (error) {
    console.error(
      "ZENVIQ GET MEMORIES ERROR:",
      error
    );

    throw new Error(
      error?.response?.data?.detail ||
        "Unable to load memories."
    );
  }
}

// =========================================================
// SAVE MEMORY
// =========================================================

export async function saveMemory(content) {
  const text = String(content || "").trim();

  if (!text) {
    throw new Error(
      "Memory content cannot be empty."
    );
  }

  try {
    const response = await api.post(
      "/memory/",
      {
        content: text,
      }
    );

    return (
      response.data?.memory ||
      response.data
    );
  } catch (error) {
    console.error(
      "ZENVIQ SAVE MEMORY ERROR:",
      error
    );

    throw new Error(
      error?.response?.data?.detail ||
        "Unable to save memory."
    );
  }
}

// =========================================================
// SEARCH MEMORIES
// =========================================================

export async function searchMemories(query) {
  const text = String(query || "").trim();

  if (!text) {
    return getMemories();
  }

  try {
    const response = await api.get(
      "/memory/search",
      {
        params: {
          q: text,
        },
      }
    );

    return response.data?.memories || [];
  } catch (error) {
    console.error(
      "ZENVIQ SEARCH MEMORIES ERROR:",
      error
    );

    throw new Error(
      error?.response?.data?.detail ||
        "Unable to search memories."
    );
  }
}

// =========================================================
// DELETE MEMORY
// =========================================================

export async function deleteMemory(memoryId) {
  if (!memoryId) {
    throw new Error(
      "Memory ID is required."
    );
  }

  try {
    const response = await api.delete(
      `/memory/${memoryId}`
    );

    return response.data;
  } catch (error) {
    console.error(
      "ZENVIQ DELETE MEMORY ERROR:",
      error
    );

    throw new Error(
      error?.response?.data?.detail ||
        "Unable to delete memory."
    );
  }
}