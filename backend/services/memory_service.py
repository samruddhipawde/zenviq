# =========================================================
# ZENVIQ MEMORY SERVICE
# =========================================================

from typing import Dict, List


# Temporary in-memory conversation storage
# Later we will replace this with MySQL.
conversation_memory: Dict[str, List[dict]] = {}


# =========================================================
# GET CONVERSATION
# =========================================================

def get_conversation(user_id: str = "default") -> List[dict]:
    """
    Return the conversation history for a user.
    """

    return conversation_memory.get(user_id, [])


# =========================================================
# ADD MESSAGE
# =========================================================

def add_message(
    role: str,
    content: str,
    user_id: str = "default"
):
    """
    Store a user or assistant message.
    """

    if user_id not in conversation_memory:
        conversation_memory[user_id] = []

    conversation_memory[user_id].append({
        "role": role,
        "content": content
    })


# =========================================================
# CLEAR CONVERSATION
# =========================================================

def clear_conversation(user_id: str = "default"):
    """
    Clear conversation history for a user.
    """

    conversation_memory[user_id] = []


# =========================================================
# LIMIT MEMORY
# =========================================================

def limit_memory(
    user_id: str = "default",
    max_messages: int = 20
):
    """
    Keep only the most recent messages.
    """

    if user_id not in conversation_memory:
        return

    conversation_memory[user_id] = (
        conversation_memory[user_id][-max_messages:]
    )