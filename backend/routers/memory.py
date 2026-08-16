from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from pydantic import BaseModel

from database import get_db
from models import Memory


# =========================================================
# ROUTER
# =========================================================

router = APIRouter(
    prefix="/memory",
    tags=["Memory"]
)


# =========================================================
# REQUEST MODEL
# =========================================================

class MemoryRequest(BaseModel):
    content: str


# =========================================================
# SAVE MEMORY
# POST /memory/
# =========================================================

@router.post("/")
def save_memory(
    request: MemoryRequest,
    db: Session = Depends(get_db)
):

    content = request.content.strip()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Memory content cannot be empty."
        )

    memory = Memory(
        content=content
    )

    db.add(memory)
    db.commit()
    db.refresh(memory)

    return {
        "message": "Memory saved successfully.",
        "memory": {
            "id": memory.id,
            "content": memory.content,
            "created_at": memory.created_at
        }
    }


# =========================================================
# GET ALL MEMORIES
# GET /memory/
# =========================================================

@router.get("/")
def get_memories(
    db: Session = Depends(get_db)
):

    memories = (
        db.query(Memory)
        .order_by(Memory.created_at.desc())
        .all()
    )

    return {
        "count": len(memories),
        "memories": [
            {
                "id": memory.id,
                "content": memory.content,
                "created_at": memory.created_at
            }
            for memory in memories
        ]
    }


# =========================================================
# SEARCH MEMORIES
# GET /memory/search?q=...
# =========================================================

@router.get("/search")
def search_memories(
    q: str = Query(..., min_length=1),
    db: Session = Depends(get_db)
):

    search_text = q.strip()

    if not search_text:
        return {
            "query": "",
            "count": 0,
            "memories": []
        }

    memories = (
        db.query(Memory)
        .filter(
            Memory.content.ilike(
                f"%{search_text}%"
            )
        )
        .order_by(
            Memory.created_at.desc()
        )
        .limit(10)
        .all()
    )

    return {
        "query": search_text,
        "count": len(memories),
        "memories": [
            {
                "id": memory.id,
                "content": memory.content,
                "created_at": memory.created_at
            }
            for memory in memories
        ]
    }


# =========================================================
# GET SINGLE MEMORY
# GET /memory/{memory_id}
# =========================================================

@router.get("/{memory_id}")
def get_memory(
    memory_id: int,
    db: Session = Depends(get_db)
):

    memory = (
        db.query(Memory)
        .filter(
            Memory.id == memory_id
        )
        .first()
    )

    if not memory:
        raise HTTPException(
            status_code=404,
            detail="Memory not found."
        )

    return {
        "id": memory.id,
        "content": memory.content,
        "created_at": memory.created_at
    }


# =========================================================
# DELETE MEMORY
# DELETE /memory/{memory_id}
# =========================================================

@router.delete("/{memory_id}")
def delete_memory(
    memory_id: int,
    db: Session = Depends(get_db)
):

    memory = (
        db.query(Memory)
        .filter(
            Memory.id == memory_id
        )
        .first()
    )

    if not memory:
        raise HTTPException(
            status_code=404,
            detail="Memory not found."
        )

    db.delete(memory)
    db.commit()

    return {
        "message": "Memory deleted successfully.",
        "memory_id": memory_id
    }