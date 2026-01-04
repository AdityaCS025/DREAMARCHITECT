"""
Configuration settings for DreamArchitect backend
"""
import os
from pathlib import Path

# ============================================================================
# Directory Configuration
# ============================================================================

BASE_DIR = Path(__file__).parent.parent

# Output directory for generated 3D models
OUTPUT_DIR = Path(__file__).parent / "outputs"
OUTPUT_DIR.mkdir(exist_ok=True)

# Hugging Face Configuration (Alternative - no API key needed for local)
HF_MODEL = "distilgpt2"  # Lightweight GPT-2 model (~350MB) - better for text generation
# For GPU acceleration, set device to "cuda"
HF_DEVICE = "cpu"  # or "cuda" if you have NVIDIA GPU

# ============================================================================
# Stable Diffusion Configuration (Optional - for texture generation)
# ============================================================================

USE_STABLE_DIFFUSION = False  # Set to True to generate textures
SD_MODEL = "runwayml/stable-diffusion-v1-5"
SD_DEVICE = "cpu"  # or "cuda" for GPU acceleration

# ============================================================================
# Scene Generation Settings
# ============================================================================

# Maximum objects to generate in a scene (prevents memory issues)
MAX_OBJECTS = 15

# Default room dimensions (meters)
DEFAULT_ROOM_WIDTH = 5.0
DEFAULT_ROOM_LENGTH = 6.0
DEFAULT_ROOM_HEIGHT = 3.0

# ============================================================================
# API Settings
# ============================================================================

# CORS origins (for frontend)
CORS_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
]

# Server settings
HOST = "0.0.0.0"
PORT = 8000

# ============================================================================
# System Prompt for LLM
# ============================================================================

SYSTEM_PROMPT = """You are an expert 3D scene designer. Given a room description, extract structured information about:
1. Furniture items and their approximate positions
2. Lighting type and intensity
3. Room dimensions and style
4. Windows and doors

Output ONLY valid JSON with this exact structure:
{
    "room": {
        "width": 5.0,
        "length": 6.0,
        "height": 3.0,
        "style": "modern"
    },
    "furniture": [
        {"type": "bed", "position": [0, 0, 0], "rotation": 0, "scale": [2, 1.8, 0.5]},
        {"type": "table", "position": [2, 2, 0], "rotation": 0, "scale": [1, 1, 0.8]}
    ],
    "lighting": {
        "type": "ambient",
        "intensity": 0.7,
        "color": [1.0, 0.95, 0.8]
    },
    "windows": [
        {"position": [0, 3, 1.5], "size": [1.5, 2.0]}
    ]
}

Furniture types: bed, sofa, chair, table, desk, bookshelf, cabinet, lamp
Lighting types: ambient, directional, spot, warm, cool
Keep positions within room bounds. Use metric units."""
