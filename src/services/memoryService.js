import api from "./api";

// =========================================================
// GET ALL MEMORIES
// =========================================================

export async function getMemories() {
  try {
    const response = await api.get("/memory/");

    return response.data.memories || [];
  } catch (error) {
    console.error("GET MEMORIES ERROR:", error);
    throw new Error("Unable to load memories.");
  }
}


// =========================================================
// SAVE MEMORY
// =========================================================

export async function saveMemory(content) {
  try {
    const response = await api.post("/memory/", {
      content: content,
    });

    return response.data.memory;
  } catch (error) {
    console.error("SAVE MEMORY ERROR:", error);
    throw new Error("Unable to save memory.");
  }
}


// =========================================================
// SEARCH MEMORIES
// =========================================================

export async function searchMemories(query) {
  try {
    const response = await api.get("/memory/search", {
      params: {
        q: query,
      },
    });

    return response.data.memories || [];
  } catch (error) {
    console.error("SEARCH MEMORIES ERROR:", error);
    throw new Error("Unable to search memories.");
  }
}


// =========================================================
// DELETE MEMORY
// =========================================================

export async function deleteMemory(memoryId) {
  try {
    const response = await api.delete(
      `/memory/${memoryId}`
    );

    return response.data;
  } catch (error) {
    console.error("DELETE MEMORY ERROR:", error);
    throw new Error("Unable to delete memory.");
  }
}