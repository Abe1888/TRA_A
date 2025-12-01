import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createInfoTexture } from '../textures/InfoTexture';
import type { InfoDisplayData } from '../textures/types';
import { useTransformStore } from '../stores/transformStore';

interface InfoDisplayProps {
  scene: THREE.Scene;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  initialData?: InfoDisplayData;
  onMaterialCreated?: (material: THREE.MeshBasicMaterial) => void;
  onMeshCreated?: (mesh: THREE.Mesh) => void;
  onGroupCreated?: (group: THREE.Group) => void;
}

/**
 * InfoDisplay Component
 * 
 * Creates a 3D display screen showing marketing/info content with:
 * - Configurable position, rotation, and scale
 * - Dynamic texture updates
 * - Proper material settings for display screens
 * - Material reference for external updates
 * 
 * @param scene - Three.js scene
 * @param position - Display position [x, y, z] (default: [-8, 3, -5])
 * @param rotation - Display rotation [x, y, z] (default: [0, 0, 0])
 * @param scale - Display scale (default: 1)
 * @param initialData - Initial info data to display
 * @param onMaterialCreated - Callback with material reference for updates
 * 
 * @example
 * ```typescript
 * <InfoDisplay
 *   scene={sceneRef.current}
 *   position={[-8, 3, -5]}
 *   initialData={{
 *     badge: 'TRANSLINK SOLUTIONS',
 *     heading: 'REAL-TIME',
 *     subheading: 'FUEL MONITORING'
 *   }}
 *   onMaterialCreated={(material) => {
 *     infoMatRef.current = material;
 *   }}
 * />
 * ```
 */
export const InfoDisplay = ({
  scene,
  position: propPosition,
  rotation: propRotation,
  scale: propScale,
  initialData,
  onMaterialCreated,
  onMeshCreated,
  onGroupCreated
}: InfoDisplayProps) => {
  const displayGroupRef = useRef<THREE.Group | null>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  
  // Get transforms from store
  const config = useTransformStore((state) => state.transforms.infoDisplay);
  
  // Use store values, fallback to props, then defaults
  const position = config.position || propPosition || [-8, 3, -5];
  const rotation = config.rotation || propRotation || [0, 0, 0];
  const scale = config.scale ?? propScale ?? 1;
  
  // Base size for info display (aspect ratio preserved)
  const baseWidth = 12;
  const baseHeight = 8;

  useEffect(() => {
    if (!scene) return;

    // Create display group
    const infoGroup = new THREE.Group();
    displayGroupRef.current = infoGroup;
    
    // Create initial texture
    const infoTex = createInfoTexture(initialData);
    
    // Create material with display-optimized settings
    const infoMat = new THREE.MeshBasicMaterial({ 
      map: infoTex,
      transparent: true,
      opacity: 1.0,
      side: THREE.DoubleSide,
      depthWrite: false, // Prevent z-fighting
      toneMapped: false // Ignore lighting, always full brightness
    });
    
    materialRef.current = infoMat;
    
    // Create display screen mesh
    const displayScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(baseWidth, baseHeight),
      infoMat
    );
    
    meshRef.current = displayScreen;
    
    // Add to group
    infoGroup.add(displayScreen);
    
    // Apply transformations to group
    infoGroup.position.set(...position);
    infoGroup.rotation.set(...rotation);
    infoGroup.scale.set(scale, scale, scale);
    
    // Add to scene (world-space object)
    scene.add(infoGroup);
    
    // Callback with material reference
    if (onMaterialCreated) {
      onMaterialCreated(infoMat);
    }
    
    // Callback with mesh reference
    if (onMeshCreated) {
      onMeshCreated(displayScreen);
    }
    
    // Callback with group reference (for position updates)
    if (onGroupCreated) {
      onGroupCreated(infoGroup);
    }

    // Cleanup
    return () => {
      if (displayGroupRef.current) {
        scene.remove(displayGroupRef.current);
        
        // Dispose geometries and materials
        displayGroupRef.current.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry?.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach(mat => mat.dispose());
            } else {
              child.material?.dispose();
            }
          }
        });
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);
  
  // Update position/rotation/scale when config changes
  useEffect(() => {
    if (!displayGroupRef.current) return;
    
    displayGroupRef.current.position.set(...position);
    displayGroupRef.current.rotation.set(...rotation);
    displayGroupRef.current.scale.set(scale, scale, scale);
  }, [position, rotation, scale]);

  return null; // This is a Three.js component, no DOM rendering
};

/**
 * Update info display with new content
 * Helper function to update the display material
 * 
 * @param material - The display material to update
 * @param data - New info display data
 * 
 * @example
 * ```typescript
 * // In animation loop
 * if (infoMatRef.current) {
 *   updateInfoDisplay(infoMatRef.current, {
 *     heading: 'NEW HEADING',
 *     description: 'Updated description...'
 *   });
 * }
 * ```
 */
export function updateInfoDisplay(
  material: THREE.MeshBasicMaterial,
  data: InfoDisplayData
): void {
  const newTexture = createInfoTexture(data);
  
  // Dispose old texture
  if (material.map) {
    material.map.dispose();
  }
  
  // Apply new texture
  material.map = newTexture;
  material.needsUpdate = true;
}
