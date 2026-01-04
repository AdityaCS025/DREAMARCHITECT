/**
 * ModelViewer Component
 * Three.js viewer for GLB 3D models
 */
import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, useGLTF } from '@react-three/drei';
import './ModelViewer.css';

function Model({ url }) {
  const { scene } = useGLTF(url);
  
  return <primitive object={scene} />;
}

function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="spinner-3d"></div>
      <p>Loading 3D model...</p>
    </div>
  );
}

function ModelViewer({ modelUrl, sceneData, onReset }) {
  const controlsRef = useRef();

  const roomInfo = sceneData?.room || {};
  const furniture = sceneData?.furniture || [];

  return (
    <div className="model-viewer-container">
      <div className="viewer-header">
        <h2>✨ Your Generated Room</h2>
        <button onClick={onReset} className="reset-btn">
          Create New Room
        </button>
      </div>

      <div className="viewer-canvas">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[8, 8, 6]} fov={50} />
          
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-10, -10, -5]} intensity={0.3} />

          {/* Environment for reflections */}
          <Environment preset="city" />

          {/* 3D Model */}
          <Suspense fallback={null}>
            <Model url={modelUrl} />
          </Suspense>

          {/* Camera controls */}
          <OrbitControls
            ref={controlsRef}
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={30}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>

        <div className="loading-overlay">
          <Suspense fallback={<LoadingSpinner />}>
            <div></div>
          </Suspense>
        </div>
      </div>

      <div className="scene-info">
        <div className="info-section">
          <h3>Room Details</h3>
          <ul>
            <li><strong>Dimensions:</strong> {roomInfo.width}m × {roomInfo.length}m × {roomInfo.height}m</li>
            <li><strong>Style:</strong> {roomInfo.style || 'Modern'}</li>
            <li><strong>Furniture:</strong> {furniture.length} items</li>
          </ul>
        </div>

        {furniture.length > 0 && (
          <div className="info-section">
            <h3>Furniture List</h3>
            <ul>
              {furniture.map((item, index) => (
                <li key={index}>
                  {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="controls-info">
          <p><strong>Controls:</strong></p>
          <ul>
            <li>🖱️ Left click + drag: Rotate</li>
            <li>🖱️ Right click + drag: Pan</li>
            <li>🖱️ Scroll: Zoom</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ModelViewer;
