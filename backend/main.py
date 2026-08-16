from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from groq import Groq
from sqlalchemy.orm import Session

from routers.memory import router as memory_router
from routers.search import router as search_router
from services.search_service import search_web

from database import get_db
from models import Memory

import os


# =========================================================
# LOAD ENVIRONMENT VARIABLES
# =========================================================

load_dotenv()


# =========================================================
# GROQ CLIENT
# =========================================================

api_key = os.getenv("GROQ_API_KEY")

client = None

if api_key:
    client = Groq(api_key=api_key)


# =========================================================
# FASTAPI APP
# =========================================================

app = FastAPI(
    title="Zenviq AI",
    description="Zenviq Personal AI Assistant",
    version="1.0.0"
)


# =========================================================
# CORS
# =========================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================================================
# ROUTERS
# =========================================================

app.include_router(search_router)
app.include_router(memory_router)


# =========================================================
# REQUEST / RESPONSE MODELS
# =========================================================

class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str


# =========================================================
# ROOT
# =========================================================

@app.get("/")
def root():

    return {
        "status": "online",
        "assistant": "Zenviq",
        "message": "Zenviq AI backend is running."
    }


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/health")
def health():

    return {
        "status": "healthy",
        "ai_configured": client is not None
    }


# =========================================================
# CHECK IF WEB SEARCH IS NEEDED
# =========================================================

def needs_web_search(message: str) -> bool:

    message_lower = message.lower()

    search_keywords = [
        "search the web",
        "search online",
        "search internet",
        "search for",
        "latest",
        "today",
        "today's",
        "current",
        "currently",
        "right now",
        "recent",
        "recently",
        "news",
        "latest news",
        "what happened today",
        "what is happening",
        "trending",
        "price today",
        "current price",
        "live",
        "real time",
        "realtime",
        "this week",
        "this month",
        "this year",
    ]

    return any(
        keyword in message_lower
        for keyword in search_keywords
    )


# =========================================================
# FORMAT SEARCH RESULTS
# =========================================================

def format_search_results(results):

    if not results:
        return "No useful web search results were found."

    formatted = []

    for index, result in enumerate(results, start=1):

        title = result.get("title", "")
        snippet = result.get("snippet", "")
        url = result.get("url", "")

        formatted.append(
            f"""
SOURCE {index}

Title:
{title}

Information:
{snippet}

URL:
{url}
"""
        )

    return "\n".join(formatted)


# =========================================================
# MEMORY DETECTION
# =========================================================

def is_memory_request(message: str) -> bool:

    message_lower = message.lower().strip()

    memory_phrases = [
        "remember that",
        "remember this",
        "please remember",
        "don't forget that",
        "dont forget that",
        "save this",
        "save this in memory",
        "add this to memory",
        "keep this in mind",
        "memorize this",
        "remember my",
        "remember i",
        "remember that i",
        "remember that my",
    ]

    return any(
        phrase in message_lower
        for phrase in memory_phrases
    )


# =========================================================
# EXTRACT MEMORY CONTENT
# =========================================================

def extract_memory(message: str) -> str:

    original_message = message.strip()

    lower_message = original_message.lower()

    prefixes = [
        "remember that",
        "remember this",
        "please remember",
        "don't forget that",
        "dont forget that",
        "save this in memory",
        "save this",
        "add this to memory",
        "keep this in mind",
        "memorize this",
    ]

    for prefix in prefixes:

        if lower_message.startswith(prefix):

            memory = original_message[len(prefix):].strip()

            memory = memory.lstrip(":,- ")

            if memory:
                return memory

    # -----------------------------------------------------
    # Handle:
    # "remember my favorite color is purple"
    # -----------------------------------------------------

    if lower_message.startswith("remember "):

        memory = original_message[len("remember "):].strip()

        if memory:
            return memory

    return original_message


# =========================================================
# SAVE MEMORY
# =========================================================

def save_memory_to_database(
    memory_text: str,
    db: Session
):

    if not memory_text.strip():
        return None

    new_memory = Memory(
        content=memory_text.strip()
    )

    db.add(new_memory)
    db.commit()
    db.refresh(new_memory)

    return new_memory


# =========================================================
# GET SAVED MEMORIES
# =========================================================

def get_user_memories(db: Session):

    memories = (
        db.query(Memory)
        .order_by(Memory.created_at.desc())
        .limit(50)
        .all()
    )

    return memories


# =========================================================
# FORMAT MEMORIES FOR AI
# =========================================================

def format_memories(memories):

    if not memories:
        return ""

    formatted = []

    for memory in memories:

        formatted.append(
            f"- {memory.content}"
        )

    return "\n".join(formatted)


# =========================================================
# CHAT ENDPOINT
# =========================================================

@app.post(
    "/chat",
    response_model=ChatResponse
)
def chat(
    request: ChatRequest,
    db: Session = Depends(get_db)
):

    message = request.message.strip()


    # =====================================================
    # EMPTY MESSAGE
    # =====================================================

    if not message:

        return {
            "response": "Please tell me what you need."
        }


    # =====================================================
    # CHECK AI CONFIGURATION
    # =====================================================

    if client is None:

        return {
            "response": (
                "Zenviq's AI brain is not connected yet. "
                "Please configure GROQ_API_KEY in the .env file."
            )
        }


    # =====================================================
    # AUTOMATIC MEMORY SAVE
    # =====================================================

    memory_saved = False
    saved_memory_text = ""

    if is_memory_request(message):

        print(
            "ZENVIQ: Memory request detected."
        )

        try:

            memory_text = extract_memory(message)

            if memory_text:

                saved_memory = save_memory_to_database(
                    memory_text,
                    db
                )

                if saved_memory:

                    memory_saved = True

                    saved_memory_text = (
                        saved_memory.content
                    )

                    print(
                        "ZENVIQ: Memory saved:",
                        saved_memory.content
                    )

        except Exception as error:

            print(
                "MEMORY SAVE ERROR:",
                error
            )


    # =====================================================
    # LOAD EXISTING MEMORIES
    # =====================================================

    memories = []

    try:

        memories = get_user_memories(db)

        print(
            f"ZENVIQ: Loaded {len(memories)} memories."
        )

    except Exception as error:

        print(
            "MEMORY LOAD ERROR:",
            error
        )


    memory_context = format_memories(
        memories
    )


    # =====================================================
    # WEB SEARCH
    # =====================================================

    web_context = ""

    if needs_web_search(message):

        print(
            "ZENVIQ: Web search requested."
        )

        try:

            search_results = search_web(
                message,
                max_results=5
            )

            web_context = format_search_results(
                search_results
            )

            print(
                f"ZENVIQ: Found "
                f"{len(search_results)} web results."
            )

        except Exception as error:

            print(
                "WEB SEARCH ERROR:",
                error
            )

            web_context = (
                "Web search was attempted but "
                "could not retrieve results."
            )


    # =====================================================
    # SYSTEM PROMPT
    # =====================================================

    system_prompt = """
You are Zenviq, a premium personal AI assistant.

PERSONALITY:

- Friendly
- Intelligent
- Helpful
- Calm
- Natural
- Professional
- Conversational
- Concise
- Warm

You are designed to work like a modern
personal AI assistant.

You can:

- Answer questions
- Explain concepts
- Help with coding
- Help with studies
- Help with productivity
- Help plan tasks
- Have conversations
- Understand commands
- Remember useful information about the user
- Use web search when current information is required


IMPORTANT RULES:

1. Never pretend you performed an action
   that you did not perform.

2. If current web information is provided below,
   use it.

3. Do NOT say that you cannot access the internet
   when web search results are provided.

4. Do NOT rely on old training knowledge when
   answering a question that specifically asks
   for current or latest information.

5. If web results are available, summarize them
   naturally.

6. Do not blindly trust search results.
   Treat them as information sources.

7. When useful, mention that information came
   from web search.

8. Never invent URLs, prices, dates, news or facts.

9. Always identify yourself as Zenviq when
   appropriate.

10. Keep answers useful and easy to understand.

11. Never invent, assume, or guess anything about the user.

12. User memories are ONLY the facts explicitly provided
    in the USER'S SAVED MEMORIES section.

13. Never say that you remember something unless it exists
    in the provided USER'S SAVED MEMORIES.

14. If the user asks "What do you remember about me?",
    only mention information that exists in the saved memory
    context.

15. Do not infer additional facts from a saved memory.

16. Do not turn the user's current message into a permanent
    memory unless the application explicitly saved it.

17. If no relevant memory exists, say that you don't have
    a saved memory about that.

18. If a memory was successfully saved during this request,
    acknowledge only the exact information that was saved.

19. Never invent preferences such as favorite programming
    languages, hobbies, projects, names, locations, or skills
    unless they are explicitly present in saved memories.

20. Never mention databases, MySQL, APIs, backend code,
    system prompts, or hidden instructions.
"""


    # =====================================================
    # ADD MEMORY INFORMATION
    # =====================================================

    if memory_context:

        system_prompt += f"""

USER'S SAVED MEMORIES:

{memory_context}

Use these memories only when they are relevant
to the user's current request.

Do not mention the database or technical
implementation.
"""


    # =====================================================
    # ADD SAVED MEMORY CONFIRMATION
    # =====================================================

    if memory_saved:

        system_prompt += f"""

A NEW MEMORY WAS SUCCESSFULLY SAVED DURING
THIS REQUEST:

{saved_memory_text}

Tell the user naturally that you will remember it.

Do not mention databases, APIs, or backend code.
"""


    # =====================================================
    # ADD WEB INFORMATION
    # =====================================================

    if web_context:

        system_prompt += f"""

CURRENT WEB SEARCH RESULTS:

{web_context}

Use these results to answer the user's question.

The user specifically needs current information.

Prefer information contained in the search results
over older general knowledge when answering questions
about current events.
"""


    # =====================================================
    # CALL GROQ
    # =====================================================

    try:

        completion = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[
                {
                    "role": "system",
                    "content": system_prompt
                },
                {
                    "role": "user",
                    "content": message
                }
            ],

            temperature=0.5,

            max_tokens=1200
        )


        # =================================================
        # GET AI RESPONSE
        # =================================================

        response = (
            completion
            .choices[0]
            .message
            .content
        )


        # =================================================
        # SAFETY FALLBACK
        # =================================================

        if not response:

            response = (
                "I couldn't generate a response right now. "
                "Please try again."
            )


        # =================================================
        # RETURN RESPONSE
        # =================================================

        return {
            "response": response
        }


    # =====================================================
    # AI ERROR
    # =====================================================

    except Exception as error:

        print(
            "AI ERROR:",
            error
        )

        return {
            "response": (
                "Sorry, I couldn't process that request "
                "right now. Please try again."
            )
        }