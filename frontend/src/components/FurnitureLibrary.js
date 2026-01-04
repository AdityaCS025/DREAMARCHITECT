/**
 * Three.js Furniture Library - React Three Fiber Components
 * Creates realistic 3D furniture with proper materials and details
 */
import React from 'react';

// Furniture Creation Functions - Now as React components
export const Furniture = {
  
  /**
   * Create a detailed sofa
   */
  Sofa: ({ position = [0, 0, 0], scale = [2, 0.9, 0.8] }) => (
    <group position={position}>
      {/* Seat */}
      <mesh position={[0, scale[2] * 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[scale[0], scale[2] * 0.5, scale[1]]} />
        <meshStandardMaterial color={0x606878} roughness={0.9} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, scale[2] * 0.7, -scale[1] / 2 + 0.1]} castShadow>
        <boxGeometry args={[scale[0], scale[2] * 0.9, scale[1] * 0.2]} />
        <meshStandardMaterial color={0x606878} roughness={0.9} />
      </mesh>
      {/* Armrests */}
      <mesh position={[-scale[0] / 2 + 0.1, scale[2] * 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, scale[2] * 0.7, scale[1]]} />
        <meshStandardMaterial color={0x606878} roughness={0.9} />
      </mesh>
      <mesh position={[scale[0] / 2 - 0.1, scale[2] * 0.5, 0]} castShadow>
        <boxGeometry args={[0.2, scale[2] * 0.7, scale[1]]} />
        <meshStandardMaterial color={0x606878} roughness={0.9} />
      </mesh>
    </group>
  ),
  
  /**
   * Create a bed
   */
  Bed: ({ position = [0, 0, 0], scale = [2, 1.8, 0.5] }) => (
    <group position={position}>
      {/* Mattress */}
      <mesh position={[0, scale[2] * 0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[scale[0], scale[2] * 0.4, scale[1]]} />
        <meshStandardMaterial color={0xf5e6d3} roughness={0.95} />
      </mesh>
      {/* Frame */}
      <mesh position={[0, scale[2] * 0.125, 0]} castShadow>
        <boxGeometry args={[scale[0] + 0.15, scale[2] * 0.15, scale[1] + 0.15]} />
        <meshStandardMaterial color={0x3d2817} roughness={0.8} />
      </mesh>
      {/* Headboard */}
      <mesh position={[0, scale[2] * 0.8, -scale[1] / 2 - 0.05]} castShadow>
        <boxGeometry args={[scale[0] + 0.2, scale[2] * 1.2, 0.1]} />
        <meshStandardMaterial color={0x3d2817} roughness={0.8} />
      </mesh>
    </group>
  ),
  
  /**
   * Create a table
   */
  Table: ({ position = [0, 0, 0], scale = [1.2, 1.2, 0.8] }) => (
    <group position={position}>
      {/* Top */}
      <mesh position={[0, scale[2], 0]} castShadow receiveShadow>
        <boxGeometry args={[scale[0], scale[2] * 0.08, scale[1]]} />
        <meshStandardMaterial color={0x8b5a2b} roughness={0.7} />
      </mesh>
      {/* Legs */}
      {[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z], i) => (
        <mesh 
          key={i}
          position={[
            x * (scale[0] / 2 - 0.1),
            scale[2] * 0.475,
            z * (scale[1] / 2 - 0.1)
          ]}
          castShadow
        >
          <cylinderGeometry args={[0.04, 0.04, scale[2] * 0.95]} />
          <meshStandardMaterial color={0x8b5a2b} roughness={0.7} />
        </mesh>
      ))}
    </group>
  ),
  
  /**
   * Create a chair
   */
  Chair: ({ position = [0, 0, 0], scale = [0.5, 0.5, 0.9] }) => (
    <group position={position}>
      {/* Seat */}
      <mesh position={[0, scale[2] * 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[scale[0], scale[2] * 0.08, scale[1] * 0.5]} />
        <meshStandardMaterial color={0x606878} roughness={0.9} />
      </mesh>
      {/* Backrest */}
      <mesh position={[0, scale[2] * 0.75, -scale[1] * 0.25]} castShadow>
        <boxGeometry args={[scale[0], scale[2] * 0.5, 0.05]} />
        <meshStandardMaterial color={0x8b5a2b} roughness={0.7} />
      </mesh>
      {/* Legs */}
      {[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([x, z], i) => (
        <mesh 
          key={i}
          position={[
            x * (scale[0] / 2 - 0.08),
            scale[2] * 0.25,
            z * (scale[1] * 0.2)
          ]}
          castShadow
        >
          <cylinderGeometry args={[0.025, 0.025, scale[2] * 0.5]} />
          <meshStandardMaterial color={0x8b5a2b} roughness={0.7} />
        </mesh>
      ))}
    </group>
  ),
  
  /**
   * Create a lamp
   */
  Lamp: ({ position = [0, 0, 0], scale = [0.3, 0.3, 1.2] }) => (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.025, 0]} castShadow>
        <cylinderGeometry args={[scale[0] * 0.8, scale[0] * 0.8, 0.05]} />
        <meshStandardMaterial color={0xaaaaaa} roughness={0.4} metalness={0.8} />
      </mesh>
      {/* Pole */}
      <mesh position={[0, scale[2] * 0.35 + 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, scale[2] * 0.7]} />
        <meshStandardMaterial color={0xaaaaaa} roughness={0.4} metalness={0.8} />
      </mesh>
      {/* Shade */}
      <mesh position={[0, scale[2] * 0.85, 0]} castShadow>
        <coneGeometry args={[scale[0] * 0.6, scale[2] * 0.3, 32]} />
        <meshStandardMaterial color={0xf5e6d3} roughness={0.7} emissive={0xffdd88} emissiveIntensity={0.3} />
      </mesh>
      {/* Light */}
      <pointLight position={[0, scale[2] * 0.75, 0]} intensity={0.5} distance={5} color={0xffdd88} />
    </group>
  ),
  
  /**
   * Create a desk
   */
  Desk: ({ position = [0, 0, 0], scale = [1.5, 0.7, 0.75] }) => (
    <group position={position}>
      {/* Desktop */}
      <mesh position={[0, scale[2], 0]} castShadow receiveShadow>
        <boxGeometry args={[scale[0], scale[2] * 0.05, scale[1]]} />
        <meshStandardMaterial color={0x8b5a2b} roughness={0.7} />
      </mesh>
      {/* Drawer unit */}
      <mesh position={[-scale[0] / 2 + scale[0] * 0.175, scale[2] * 0.5, 0]} castShadow>
        <boxGeometry args={[scale[0] * 0.35, scale[2] * 0.9, scale[1] * 0.9]} />
        <meshStandardMaterial color={0x8b5a2b} roughness={0.7} />
      </mesh>
      {/* Legs */}
      {[[1, 1], [1, -1]].map(([x, z], i) => (
        <mesh 
          key={i}
          position={[
            (scale[0] / 2 - 0.1),
            scale[2] * 0.475,
            z * (scale[1] / 2 - 0.1)
          ]}
          castShadow
        >
          <cylinderGeometry args={[0.04, 0.04, scale[2] * 0.95]} />
          <meshStandardMaterial color={0x8b5a2b} roughness={0.7} />
        </mesh>
      ))}
    </group>
  ),
  
  /**
   * Create a bookshelf
   */
  Bookshelf: ({ position = [0, 0, 0], scale = [1, 0.3, 2] }) => (
    <group position={position}>
      {/* Sides */}
      {[-1, 1].map((x, i) => (
        <mesh key={i} position={[x * (scale[0] / 2 - 0.025), scale[2] / 2, 0]} castShadow>
          <boxGeometry args={[0.05, scale[2], scale[1]]} />
          <meshStandardMaterial color={0x3d2817} roughness={0.8} />
        </mesh>
      ))}
      {/* Shelves */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
        <mesh key={i} position={[0, ratio * scale[2], 0]} castShadow receiveShadow>
          <boxGeometry args={[scale[0], 0.03, scale[1]]} />
          <meshStandardMaterial color={0x3d2817} roughness={0.8} />
        </mesh>
      ))}
    </group>
  ),
  
  /**
   * Create a cabinet
   */
  Cabinet: ({ position = [0, 0, 0], scale = [1.5, 0.5, 1.5] }) => (
    <group position={position}>
      {/* Body */}
      <mesh position={[0, scale[2] / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[scale[0], scale[2], scale[1]]} />
        <meshStandardMaterial color={0x3d2817} roughness={0.8} />
      </mesh>
      {/* Doors */}
      {[-1, 1].map((x, i) => (
        <mesh 
          key={i}
          position={[x * (scale[0] / 4), scale[2] / 2, scale[1] / 2 + 0.025]} 
          castShadow
        >
          <boxGeometry args={[scale[0] / 2 - 0.05, scale[2] * 0.9, 0.05]} />
          <meshStandardMaterial color={0x3d2817} roughness={0.8} />
        </mesh>
      ))}
    </group>
  ),
};
