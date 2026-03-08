from fastapi import FastAPI
from fastapi.responses import JSONResponse
import os

app = FastAPI(
    title="MemeDB API",
    description="Semantic image search API",
    version="0.1.0"
)

@app.get("/health")
async def health():
    """Health check endpoint"""
    return JSONResponse({"status": "ok"})

@app.get("/api/images")
async def list_images(skip: int = 0, limit: int = 20):
    """List all images with pagination"""
    # TODO: Implement
    return {"images": [], "total": 0, "skip": skip, "limit": limit}

@app.post("/api/search")
async def search_images(query: str):
    """Semantic text search for images"""
    # TODO: Implement CLIP search
    return {"query": query, "results": []}

@app.post("/api/ingest")
async def ingest_images():
    """Trigger image folder scan and processing"""
    # TODO: Implement image ingestion
    return {"status": "ingestion started"}

@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "MemeDB API v0.1"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
