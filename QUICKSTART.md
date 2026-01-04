# DreamArchitect - Quick Start Guide

## Prerequisites Check

Before you begin, make sure you have:

- [ ] Python 3.10 or higher installed
- [ ] Node.js 16 or higher installed
- [ ] At least 8GB RAM

## Step-by-Step Setup

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install
```

## Running the Application

### Terminal 1 - Backend Server

```bash
cd backend
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Mac/Linux
python -m uvicorn main:app --reload
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Terminal 2 - Frontend

```bash
cd frontend
npm start
```

Browser should automatically open at `http://localhost:3000`

## Testing the Setup

1. Open browser to `http://localhost:3000`
2. Enter a room description: "cozy bedroom with a bed and nightstand"
3. Click "Generate 3D Room"
4. Wait for the AI to process (first run may take longer as models download)
5. Explore the 3D model with mouse controls

## Troubleshooting

### Model Loading Slow
First-time loading downloads Hugging Face model weights (~350MB). This is a one-time download.

### Import Errors
```
ModuleNotFoundError: No module named 'fastapi'
```
**Solution:** Make sure you activated the virtual environment and ran `pip install -r requirements.txt`

### Port Already in Use
```
Address already in use: Port 8000
```
**Solution:** Change `PORT` in `backend/config.py` to 8001 or another free port

### CORS Error in Browser
**Solution:** Make sure backend is running on port 8000 or update `API_BASE_URL` in `frontend/src/App.js`

## Next Steps

- Try different room descriptions
- Customize furniture keywords in `llm_service.py`
- Adjust lighting settings in the frontend viewer
- Check out `ARCHITECTURE.md` for technical details

## Getting Help

Check the main README.md for detailed documentation and advanced configuration options.
