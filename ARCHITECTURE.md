# DreamArchitect - Architecture & Design

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│  ┌────────────┐              ┌─────────────────┐            │
│  │ RoomInput  │─────────────▶│  ModelViewer    │            │
│  │ Component  │              │  (Three.js)     │            │
│  └────────────┘              └─────────────────┘            │
└────────────────────┬────────────────────▲───────────────────┘
                     │                    │
                  HTTP POST            Scene Data
                  /generate-room         (JSON)
                     │                    │
┌────────────────────▼────────────────────┴───────────────────┐
│                    Backend (FastAPI)                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ LLM Service  │─▶│   Keyword    │─▶│   Scene      │      │
│  │ (HuggingFace)│  │   Parser     │  │   Data       │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│               Three.js Procedural 3D Rendering               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │Room Geometry │─▶│  Furniture   │─▶│   Lighting   │      │
│  │   Creation   │  │   Creation   │  │    Setup     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### Frontend Layer

**RoomInput Component**
- Purpose: Collect user input (room description)
- Features:
  - Text area with validation (min 10 chars)
  - Example prompts
  - Loading states
  - Error handling

**ModelViewer Component**
- Purpose: Display 3D models in browser
- Technologies:
  - React Three Fiber (React wrapper for Three.js)
  - @react-three/drei (helpers for R3F)
  - OrbitControls for camera manipulation
- Features:
  - Interactive 3D viewer
  - Camera controls (rotate, pan, zoom)
  - Scene information display
  - Loading states
  - Procedural geometry from scene data

### Backend Layer

**FastAPI Server (`main.py`)**
- Endpoints:
  - `GET /` - API info
  - `GET /health` - Health check
  - `POST /generate-room` - Main generation endpoint

**LLM Service (`llm_service.py`)**
- Purpose: Parse natural language to structured data
- Provider: Hugging Face Transformers
- Process:
  1. Load Hugging Face model
  2. Apply keyword-based parsing for reliability
  3. Extract furniture, lighting, room dimensions
  4. Return structured scene data

### Rendering Layer

**Three.js Procedural Generation (Frontend)**
- Purpose: Create 3D geometry from scene data
- Process:
  1. Receive scene data from backend
  2. Create room geometry (floor, walls)
  3. Add furniture meshes procedurally
  4. Setup lighting based on scene config
  5. Apply materials and colors
  6. Render interactive 3D scene

## Data Flow

### 1. User Input → LLM
```
Input: "cozy modern living room with gray sofa"
↓
Keyword Parsing: Extract furniture, lighting, style
↓
Output: Structured JSON scene data
```

### 2. Scene Data Structure
```json
{
  "room": {
    "width": 5.0,
    "length": 6.0,
    "height": 3.0,
    "style": "modern"
  },
  "furniture": [
    {
      "type": "sofa",
      "position": [0, 0, 0],
      "rotation": 0,
      "scale": [2.5, 1, 0.8]
    }
  ],
  "lighting": {
    "type": "warm",
    "intensity": 1.2,
    "color": [1.0, 0.85, 0.6]
  },
  "windows": []
}
```

### 3. Scene Data → Three.js Rendering
```
Scene data → Three.js geometry → WebGL render
↓
Interactive 3D scene in browser
```

## Design Decisions

### Why Hugging Face?
- Free model hosting
- No API keys required for local inference
- Large model selection
- Easy integration with transformers library

### Why FastAPI?
- Modern Python web framework
- Automatic API documentation
- Type hints and validation
- Async support
- Easy CORS handling

### Why Three.js Procedural Rendering?
- No external dependencies (no Blender needed)
- Real-time preview
- Easy to customize geometry
- Works entirely in browser
- Faster iteration cycle

### Why Keyword Parsing?
- More reliable than LLM JSON generation
- Consistent output format
- Faster processing
- Predictable results

## Extensibility

### Adding New Furniture
1. Add keyword mapping in `llm_service.py`:
```python
furniture_keywords = {
    "dresser": {"type": "dresser", "position": [...], ...}
}
```

2. Add Three.js geometry in frontend:
```javascript
case 'dresser':
    geometry = new THREE.BoxGeometry(...);
    break;
```

### Adding New Lighting Presets
1. Add keyword in `llm_service.py`:
```python
if "dramatic" in description_lower:
    lighting_type = "dramatic"
    intensity = 1.5
```

2. Handle in frontend lighting setup

### Custom LLM Prompts
1. Edit `SYSTEM_PROMPT` in `config.py`
2. Adjust keyword parsing logic
3. Update frontend to handle new fields

## Performance Considerations

### LLM Inference
- First load: Model download (~350MB)
- Subsequent: ~2-5 seconds on CPU
- Keyword parsing: Near-instant

### Frontend Rendering
- Scene generation: < 1 second
- Three.js render: 60 FPS on modern hardware
- Camera controls: Real-time response

### Optimization Tips
1. Reduce furniture count for simpler scenes
2. Use simpler geometry for performance
3. Cache model weights (automatic)
4. Use GPU for LLM inference if available
