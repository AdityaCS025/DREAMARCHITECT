# DreamArchitect - Changelog

## Version 1.1.0 (January 2026)

### 🔧 Architecture Simplification

**Changes:**
- ✅ Removed Ollama integration (simplified to Hugging Face only)
- ✅ Removed Blender dependency (switched to Three.js procedural generation)
- ✅ Keyword-based parsing for more reliable room generation
- ✅ All 3D rendering now happens in the browser via Three.js

**Benefits:**
- Fewer dependencies to install
- No need for Blender or Ollama
- Faster setup process
- Works entirely in browser for 3D rendering

---

## Version 1.0.0 (November 2025)

### 🎉 Initial Release

**Major Features:**
- ✅ Text-to-3D room generation using free AI models
- ✅ FastAPI backend with REST API
- ✅ Hugging Face LLM integration
- ✅ Three.js procedural 3D generation
- ✅ React + Three.js interactive viewer

**Supported Furniture (8 types):**
- Bed (with mattress, frame, headboard)
- Sofa (with backrest, armrests)
- Chair
- Table/Desk
- Bookshelf
- Cabinet
- Lamp (floor lamp)

**Lighting Presets (5 types):**
- Ambient
- Warm
- Cool
- Directional
- Spot

**Room Styles:**
- Modern
- Industrial
- Cozy
- Minimalist

**Documentation:**
- Comprehensive README
- Quick Start Guide
- Architecture Documentation
- Project Overview
- Getting Started Guide
- Setup scripts for Windows/Linux/Mac

**Tech Stack:**
- Backend: Python 3.10, FastAPI, Uvicorn
- AI: Hugging Face Transformers (distilgpt2)
- 3D: Three.js, React Three Fiber
- Frontend: React 18, Three.js

---

## Planned Features (Future Versions)

### Version 1.2.0 (Planned)
- [ ] More furniture types (curtains, rugs, plants)
- [ ] Custom textures via Stable Diffusion
- [ ] Export to GLB/GLTF format
- [ ] Room templates and presets
- [ ] Advanced material system

### Version 1.3.0 (Planned)
- [ ] Multi-room support
- [ ] Door connections between rooms
- [ ] Outdoor scenes (gardens, patios)
- [ ] Animation support
- [ ] VR preview mode

### Version 2.0.0 (Planned)
- [ ] Web-based editor (modify generated rooms)
- [ ] Save/load room designs
- [ ] Community room sharing
- [ ] Real-time collaboration
- [ ] Cloud deployment option

---

## Bug Fixes & Improvements

### Known Issues (v1.1.0)
- Limited furniture variety
- Basic materials (solid colors only)
- No texture support by default
- Single room only

### Workarounds
- Enable GPU acceleration for faster LLM inference
- Reduce MAX_OBJECTS for quicker generation

---

## Contributing

See main README.md for contribution guidelines.

---

## License

MIT License - See LICENSE file for details.

---

**Built with ❤️ using 100% free and open-source tools**
