/**
 * DreamArchitect - Main App Component
 */
import React, { useState } from 'react';
import RoomInput from './components/RoomInput';
import ModelViewer from './components/ModelViewer_New';
import './App.css';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [modelUrl, setModelUrl] = useState(null);
  const [sceneData, setSceneData] = useState(null);
  const [error, setError] = useState(null);

  const handleGenerate = async (description) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/generate-room`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to generate room');
      }

      const data = await response.json();
      console.log('Received data from backend:', data);

      if (data.success) {
        // Use scene data for Three.js procedural rendering
        console.log('Scene data:', data.scene_data);
        setSceneData(data.scene_data);
        setModelUrl("generated"); // Just a flag to show we have data
      } else {
        throw new Error('Generation failed');
      }
    } catch (err) {
      console.error('Error generating room:', err);
      setError(err.message || 'Failed to generate room. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setModelUrl(null);
    setSceneData(null);
    setError(null);
  };

  return (
    <div className="app">
      <div className="app-container">
        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
            <button onClick={() => setError(null)} className="close-error">×</button>
          </div>
        )}

        {!modelUrl ? (
          <RoomInput onGenerate={handleGenerate} isLoading={isLoading} />
        ) : (
          <ModelViewer
            modelUrl={modelUrl}
            sceneData={sceneData}
            onReset={handleReset}
          />
        )}

        <footer className="app-footer">
          <p>
            Built with ❤️ using free and open-source tools: 
            <strong> Hugging Face</strong>, <strong>Three.js</strong>, <strong>React</strong>
          </p>
          <p className="tech-stack">
            FastAPI • React • React Three Fiber • Transformers
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
