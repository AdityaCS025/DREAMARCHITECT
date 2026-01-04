# DreamArchitect – Text to 3D Room Generator

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.10-blue.svg)

Transform room descriptions into interactive 3D models using AI and Three.js.

## 🎯 Overview

DreamArchitect converts natural language room descriptions into fully-rendered 3D scenes that you can explore in your browser. Simply describe your dream room (e.g., "cozy modern living room with sofa and warm lighting"), and watch as AI generates a complete 3D model.

### Key Features
- 🤖 **AI-Powered**: Uses Hugging Face models for natural language understanding
- 🌐 **Web Viewer**: Interactive Three.js viewer with procedural 3D generation
- 🎨 **Stable Diffusion**: Optional texture generation via local Stable Diffusion 1.5
- 💰 **100% Free**: No paid APIs or subscriptions

## 🛠️ Tech Stack

- **Backend**: Python 3.10 + FastAPI
- **AI LLM**: Hugging Face Transformers (distilgpt2)
- **Image AI**: Stable Diffusion 1.5 (Hugging Face Diffusers)
- **Frontend**: React + Three.js + React Three Fiber
- **3D Rendering**: Procedural Three.js geometry

## 📋 Prerequisites

- Python 3.10+
- Node.js 16+
- 8GB+ RAM recommended
- **Optional**: NVIDIA GPU for faster Stable Diffusion inference

## 🚀 Installation

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd DREAMARCHITECT
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

## ⚙️ Configuration

### AI Model Options

Configure Hugging Face model in `backend/config.py`:
```python
HF_MODEL = "distilgpt2"  # Lightweight GPT-2 model
HF_DEVICE = "cpu"  # or "cuda" for GPU acceleration
```

### Stable Diffusion (Optional)
```python
# backend/config.py
USE_STABLE_DIFFUSION = False  # Set to True for texture generation
SD_MODEL = "runwayml/stable-diffusion-v1-5"
SD_DEVICE = "cpu"  # or "cuda" for GPU
```

## 🎮 Usage

### Start Backend Server

```bash
cd backend
# Activate venv first
python -m uvicorn main:app --reload
```

Server runs at `http://localhost:8000`

### Start Frontend

```bash
cd frontend
npm start
```

Frontend runs at `http://localhost:3000`

### API Endpoint

**POST** `/generate-room`

**Request Body**:
```json
{
  "description": "cozy modern living room with a gray sofa, wooden coffee table, and warm ambient lighting"
}
```

**Response**:
```json
{
  "success": true,
  "model_path": "",
  "scene_data": {
    "room": {"width": 5.0, "length": 6.0, "height": 3.0, "style": "cozy"},
    "furniture": [
      {"type": "sofa", "position": [0, 0, 0], "rotation": 0, "scale": [2.5, 1, 0.8]},
      {"type": "table", "position": [0, 0, 1.5], "rotation": 0, "scale": [1.2, 0.8, 0.4]}
    ],
    "lighting": {"type": "ambient", "intensity": 1.2, "color": [1.0, 0.85, 0.6]},
    "windows": []
  },
  "message": "Room data generated successfully"
}
```

### Example Descriptions

Try these prompts:
- "minimalist bedroom with a queen bed, nightstand, and large window"
- "industrial office with metal desk, bookshelf, and overhead lighting"
- "cozy reading nook with armchair, small table, and floor lamp"
- "modern kitchen with island, cabinets, and pendant lights"

## 📁 Project Structure

```
DREAMARCHITECT/
├── backend/
│   ├── main.py                 # FastAPI server
│   ├── config.py               # Configuration settings
│   ├── llm_service.py          # LLM integration (Hugging Face)
│   ├── requirements.txt        # Python dependencies
│   └── outputs/                # Generated assets
├── frontend/
│   ├── src/
│   │   ├── App.js              # Main React component
│   │   ├── components/
│   │   │   ├── RoomInput.js    # Text input form
│   │   │   └── ModelViewer.js  # Three.js viewer
│   │   └── index.js
│   ├── package.json
│   └── public/
└── README.md
```

## 🔧 How It Works

1. **User Input**: Enter room description in React frontend
2. **LLM Parsing**: FastAPI sends description to Hugging Face LLM
3. **Scene Planning**: LLM extracts furniture, lighting, layout via keyword parsing
4. **3D Generation**: Three.js procedurally creates 3D geometry
5. **Visualization**: Interactive 3D scene displayed in browser

## 🐛 Troubleshooting

### Out of Memory
- Reduce `MAX_OBJECTS` in config.py
- Disable Stable Diffusion texture generation
- Use lighter LLM model (distilgpt2 recommended)

### CORS Issues
Backend CORS is configured for `http://localhost:3000`. Update `config.py` if using different port.

### Model Loading Slow
First-time model loading may take a few minutes as Hugging Face downloads the model weights.

## 🚀 Performance Tips

- **GPU Acceleration**: Use CUDA for Stable Diffusion (10x faster)
- **Model Size**: distilgpt2 is recommended for balance of speed/quality
- **Caching**: Models are cached after first download

## 📝 License

MIT License - Feel free to use for personal or commercial projects

## 🤝 Contributing

Contributions welcome! Please open an issue or PR for:
- Additional furniture types
- Material/texture improvements
- UI enhancements
- Performance optimizations

## 🙏 Credits

- **Hugging Face**: Free model hosting
- **Three.js**: WebGL 3D rendering
- **React Three Fiber**: React renderer for Three.js

---

**Built with ❤️ using 100% free and open-source tools**
