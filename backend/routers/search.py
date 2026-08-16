from fastapi import APIRouter, HTTPException

from services.search_service import search_web


router = APIRouter(
    prefix="/search",
    tags=["Search"]
)


@router.get("/")
def web_search(q: str):

    if not q.strip():
        raise HTTPException(
            status_code=400,
            detail="Search query cannot be empty."
        )

    results = search_web(q)

    return {
        "query": q,
        "results": results
    }