"""
DreamArchitect - FastAPI Backend
Text to 3D Room Generator using Hugging Face + Three.js
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Dict, Any, Optional

import config
from llm_service import LLMService


# ============================================================================
# FastAPI App Setup
# ============================================================================

app = FastAPI(
    title="DreamArchitect API",
    description="Generate 3D rooms from text descriptions using Hugging Face + Three.js",
    version="1.0.0"
)

# CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize LLM service
llm_service = LLMService()


# ============================================================================
# Request/Response Models
# ============================================================================

class RoomRequest(BaseModel):
    """Request model for room generation"""
    description: str = Field(
        ...,
        min_length=10,
        max_length=500,
        description="Natural language description of the room",
        example="cozy modern living room with gray sofa, wooden coffee table, and warm ambient lighting"
    )


class RoomResponse(BaseModel):
    """Response model for room generation"""
    success: bool
    model_path: str
    scene_data: Dict[str, Any]
    message: Optional[str] = None


class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    llm_model: str
    version: str


# ============================================================================
# API Endpoints
# ============================================================================

@app.get("/", response_model=Dict[str, str])
async def root():
    """Root endpoint"""
    return {
        "message": "DreamArchitect API - Text to 3D Room Generator",
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        llm_model=config.HF_MODEL,
        version="1.0.0"
    )


@app.post("/generate-room", response_model=RoomResponse)
async def generate_room(request: RoomRequest):
    """
    Generate 3D room from text description
    
    This endpoint:
    1. Sends description to LLM (Hugging Face)
    2. Parses scene elements (furniture, lighting, etc.)
    3. Returns scene data for Three.js procedural rendering
    
    Args:
        request: RoomRequest with description field
        
    Returns:
        RoomResponse with scene data
        
    Raises:
        HTTPException: If generation fails
    """
    try:
        print(f"\n{'='*60}")
        print(f"Generating room: {request.description}")
        print(f"{'='*60}\n")
        
        # Step 1: Parse description with LLM
        print("Step 1: Parsing description with LLM...")
        scene_data = llm_service.parse_room_description(request.description)
        print(f"Scene data: {scene_data}")
        
        # Return scene data for Three.js rendering (no Blender needed)
        print(f"\n✓ Scene data generated successfully")
        print(f"{'='*60}\n")
        
        return RoomResponse(
            success=True,
            model_path="",  # Empty since we're using procedural Three.js rendering
            scene_data=scene_data,
            message="Room data generated successfully"
        )
        
    except Exception as e:
        print(f"\n✗ Error generating room: {str(e)}\n")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate room: {str(e)}"
        )

