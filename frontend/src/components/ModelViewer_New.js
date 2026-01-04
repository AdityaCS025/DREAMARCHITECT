/**
 * ModelViewer Component
 * Three.js viewer with procedural room generation
 */
import React, { Suspense, useRef, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { Furniture } from './FurnitureLibrary';
import './ModelViewer.css';

// Room Component - creates floor, walls, ceiling
function Room({ width = 5, length = 6, height = 3, style = 'modern' }) {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[width, length]} />
        <meshStandardMaterial color={0x8b6f47} roughness={0.9} />
      </mesh>
      
      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height, 0]} receiveShadow>
        <planeGeometry args={[width, length]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      
      {/* Back wall */}
      <mesh position={[0, height / 2, -length / 2]} receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={0xe8e8ea} roughness={0.8} />
      </mesh>
      
      {/* Front wall (transparent for viewing) */}
      <mesh position={[0, height / 2, length / 2]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#e8e8ea" transparent opacity={0.3} />
      </mesh>
      
      {/* Left wall */}
      <mesh position={[-width / 2, height / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[length, height]} />
        <meshStandardMaterial color={0xe8e8ea} roughness={0.8} />
      </mesh>
      
      {/* Right wall */}
      <mesh position={[width / 2, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[length, height]} />
        <meshStandardMaterial color={0xe8e8ea} roughness={0.8} />
      </mesh>
    </group>
  );
}

// Furniture Component - renders furniture from scene data
function FurnitureItems({ furniture = [] }) {
  console.log('FurnitureItems rendering with furniture:', furniture);
  
  return (
    <>
      {furniture.map((item, index) => {
        const type = item.type.toLowerCase();
        const FurnitureComponent = Furniture[type.charAt(0).toUpperCase() + type.slice(1)];
        
        if (!FurnitureComponent) {
          console.warn(`Unknown furniture type: ${type}`);
          return null;
        }
        
        console.log(`Rendering ${type} at position:`, item.position);
        
        return (
          <FurnitureComponent
            key={index}
            position={item.position || [0, 0, 0]}
            scale={item.scale || [1, 1, 1]}
          />
        );
      })}
    </>
  );
}

// Enhanced Lighting Component
function SceneLighting({ intensity = 1.0, color = [1, 0.95, 0.8] }) {
  const lightColor = new THREE.Color().setRGB(...color);
  
  return (
    <>
      {/* Ambient light */}
      <ambientLight intensity={intensity * 0.6} color={lightColor} />
      
      {/* Main sun light */}
      <directionalLight
        position={[10, 15, 5]}
        intensity={intensity * 1.5}
        color={lightColor}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Fill lights */}
      <pointLight position={[-5, 5, 5]} intensity={intensity * 0.8} color={lightColor} />
      <pointLight position={[5, 3, -5]} intensity={intensity * 0.6} color={lightColor} />
      <pointLight position={[0, 6, 0]} intensity={intensity * 0.5} color={lightColor} />
    </>
  );
}

// Main 3D Scene
function Scene({ sceneData }) {
  const room = sceneData?.room || {};
  const furniture = sceneData?.furniture || [];
  const lighting = sceneData?.lighting || {};
  
  return (
    <>
      <SceneLighting 
        intensity={lighting.intensity || 1.0}
        color={lighting.color || [1, 0.95, 0.8]}
      />
      <Room 
        width={room.width || 5}
        length={room.length || 6}
        height={room.height || 3}
        style={room.style || 'modern'}
      />
      <FurnitureItems furniture={furniture} />
    </>
  );
}

function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="spinner-3d"></div>
      <p>Building your room...</p>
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
        <Canvas 
          shadows 
          dpr={[1, 1.5]}
          gl={{ 
            antialias: true,
            alpha: true,
            preserveDrawingBuffer: false
          }}
        >
          <PerspectiveCamera makeDefault position={[8, 6, 8]} fov={50} />
          
          {/* Environment for realistic lighting */}
          <Environment preset="apartment" background={false} />

          {/* 3D Scene */}
          <Suspense fallback={<LoadingSpinner />}>
            <Scene sceneData={sceneData} />
          </Suspense>

          {/* Camera controls */}
          <OrbitControls
            ref={controlsRef}
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={25}
            maxPolarAngle={Math.PI / 2 - 0.1}
            target={[0, 1, 0]}
          />
        </Canvas>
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
