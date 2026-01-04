# DreamArchitect - Project Overview

## 🎯 What is DreamArchitect?

DreamArchitect is a **free, open-source** text-to-3D room generator that transforms natural language descriptions into fully-rendered 3D scenes you can explore in your browser. Simply describe a room (e.g., "cozy modern living room with sofa and warm lighting"), and watch as AI generates a complete 3D model.

## ✨ Key Features

### 100% Free & Open Source
- **No API Keys Required**: Uses local Hugging Face models
- **No Subscriptions**: All tools are free and open-source
- **Runs Locally**: Your data stays on your machine
- **MIT License**: Free for personal and commercial use

### Intelligent Room Generation
- **Natural Language Input**: Describe rooms in plain English
- **AI-Powered Parsing**: Keyword extraction for reliable parsing
- **Automatic 3D Modeling**: Three.js generates geometry procedurally
- **Interactive Viewing**: Explore rooms with camera controls

### Flexible Architecture
- **Hugging Face Integration**: Free model hosting
- **Modular Design**: Easy to extend with new furniture types
- **Customizable Styles**: Modern, industrial, cozy, and more
- **Lightweight**: Runs on normal PC hardware

## 🛠️ Technology Stack

### Backend
- **Python 3.10+** - Core language
- **FastAPI** - Web framework
- **Hugging Face Transformers** - LLM provider (free)

### Frontend
- **React 18** - UI framework
- **Three.js** - WebGL rendering
- **React Three Fiber** - React wrapper for Three.js
- **@react-three/drei** - Three.js helpers

### AI/ML
- **distilgpt2** (via Hugging Face) - Text understanding
- **Stable Diffusion 1.5** (optional) - Texture generation

### 3D
- **Three.js** - Procedural scene generation
- **WebGL** - Browser-based rendering
- **PBR Materials** - Realistic rendering

## 📁 Project Structure

```
DREAMARCHITECT/
├── backend/                    # FastAPI server
│   ├── main.py                # API endpoints
│   ├── config.py              # Configuration
│   ├── llm_service.py         # LLM integration
│   ├── requirements.txt       # Python deps
│   ├── setup.ps1              # Windows setup
│   ├── setup.sh               # Linux/Mac setup
│   └── outputs/               # Generated assets
│
├── frontend/                  # React application
│   ├── src/
│   │   ├── App.js            # Main component
│   │   ├── components/
│   │   │   ├── RoomInput.js  # Text input
│   │   │   └── ModelViewer.js # 3D viewer
│   │   └── index.js
│   ├── package.json
│   └── public/
│
├── README.md                  # Main documentation
├── QUICKSTART.md             # Quick setup guide
├── ARCHITECTURE.md           # Technical details
├── .gitignore                # Git ignore rules
└── .env.example              # Environment template
```

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone <your-repo-url>
cd DREAMARCHITECT
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 4. Generate Your First Room
1. Open `http://localhost:3000`
2. Enter: "cozy bedroom with a bed and nightstand"
3. Click "Generate 3D Room"
4. Explore the result!

## 🎨 Example Prompts

Try these descriptions:

- "cozy modern living room with gray sofa, wooden coffee table, and warm ambient lighting"
- "minimalist bedroom with a queen bed, nightstand, and large window"
- "industrial office with metal desk, bookshelf, and overhead lighting"
- "cozy reading nook with armchair, small table, and floor lamp"
- "modern kitchen with island, cabinets, and pendant lights"

## 📊 Supported Features

### Furniture Types
- ✅ Bed (with mattress, frame, headboard)
- ✅ Sofa (with backrest, armrests)
- ✅ Chair (with legs)
- ✅ Table / Desk (with 4 legs)
- ✅ Bookshelf (multi-level)
- ✅ Cabinet (with doors)
- ✅ Lamp (floor lamp)

### Lighting Presets
- ✅ Ambient (general illumination)
- ✅ Warm (cozy, orange tones)
- ✅ Cool (modern, blue tones)
- ✅ Directional (sunlight-like)
- ✅ Spot (focused)

### Room Styles
- ✅ Modern
- ✅ Industrial
- ✅ Cozy
- ✅ Minimalist

## 🔧 Customization

### Add New Furniture
Edit `backend/llm_service.py`:
```python
furniture_keywords = {
    "dresser": {"type": "dresser", "position": [0, 0, 0], ...}
}
```

Then update the frontend `ModelViewer.js` to render the new furniture type.

### Customize LLM Prompt
Edit `backend/config.py`:
```python
SYSTEM_PROMPT = """Your custom instructions..."""
```

## 📈 Performance

### Generation Time
- **LLM Parsing**: 2-5 seconds (keyword-based)
- **Three.js Rendering**: < 1 second
- **Total**: ~3-6 seconds per room

### Hardware Requirements
- **Minimum**: 8GB RAM, 4-core CPU
- **Recommended**: 16GB RAM, 6-core CPU
- **Optional**: NVIDIA GPU for faster LLM inference

### Optimization Tips
1. Reduce furniture count in config
2. Use lighter LLM model (distilgpt2)
3. Simplify geometry on frontend
4. Cache model weights (automatic)
5. Disable Stable Diffusion (if enabled)

## 🐛 Common Issues

### "Model loading slow"
First run downloads model weights (~350MB). Subsequent runs use cached weights.

### "CORS error"
Check backend is on port 8000, or update `API_BASE_URL` in `frontend/src/App.js`

### "Out of memory"
Reduce `MAX_OBJECTS` in `backend/config.py`

## 🤝 Contributing

Contributions welcome! Areas for improvement:

- **More Furniture**: Add curtains, rugs, plants, etc.
- **Materials**: PBR textures and materials
- **Lighting**: More presets and effects
- **UI**: Enhanced frontend features
- **Performance**: Optimization and caching
- **Export**: Support for GLB/GLTF export

## 📝 License

MIT License - Free for personal and commercial use.

## 🙏 Credits

- **Hugging Face** - Free model hosting
- **Three.js** - WebGL rendering
- **FastAPI** - Modern Python web framework
- **React** - UI library

## 📚 Documentation

- **README.md** - Main documentation
- **QUICKSTART.md** - Step-by-step setup guide
- **ARCHITECTURE.md** - Technical architecture details

## 🔗 Links

- GitHub: (add your repo URL)
- Issues: (add issues URL)
- Discussions: (add discussions URL)

---

**Built with ❤️ using 100% free and open-source tools**
