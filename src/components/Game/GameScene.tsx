import '@/lib/three/extend';
import { Canvas } from '@react-three/fiber';
import { useAtomValue } from 'jotai';
import { currentBlockAtom, fieldAtom } from '@/store';
import { GameField } from './GameField';
import { Block } from './Block';
import { GhostBlock } from './GhostBlock';
import { Camera } from './Camera';
import { useCameraControls } from '@/hooks/useCameraControls';
import { createAmbientLight, createDirectionalLight, createHemisphereLight, createCellGeometry } from '@/lib/three';
import { useMemo } from 'react';
import { calculateGhostPosition } from '@/lib/gameLogic/ghost';
import { FIELD_SIZE } from '@/lib/utils/constants';
import * as THREE from 'three';
import type { GameField as GameFieldType } from '@/types';

/**
 * Renders all occupied cells in the field as static blocks
 */
function FieldBlocks({ field }: { field: GameFieldType }) {
  const geometry = useMemo(() => createCellGeometry(), []);

  // Collect all occupied cells
  const occupiedCells = useMemo(() => {
    const cells: Array<{ x: number; y: number; z: number }> = [];
    for (let x = 0; x < FIELD_SIZE.X; x++) {
      for (let y = 0; y < FIELD_SIZE.Y; y++) {
        for (let z = 0; z < FIELD_SIZE.Z; z++) {
          if (field[x][y][z]) {
            cells.push({ x, y, z });
          }
        }
      }
    }
    return cells;
  }, [field]);

  // Default material for fixed blocks
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#888888',
        metalness: 0.3,
        roughness: 0.4,
      }),
    []
  );

  return (
    <group>
      {occupiedCells.map((cell, index) => (
        <mesh
          key={index}
          position={[cell.x + 0.5, cell.y + 0.5, cell.z + 0.5]}
          geometry={geometry}
          material={material}
        />
      ))}
    </group>
  );
}

/**
 * Main scene component containing all 3D objects
 */
function Scene() {
  useCameraControls();

  const currentBlock = useAtomValue(currentBlockAtom);
  const field = useAtomValue(fieldAtom);

  const ambientLight = useMemo(() => createAmbientLight(), []);
  const directionalLight = useMemo(() => createDirectionalLight(), []);
  const hemisphereLight = useMemo(() => createHemisphereLight(), []);

  const ghostBlock = useMemo(() => {
    if (!currentBlock) return null;
    return calculateGhostPosition(currentBlock, field);
  }, [currentBlock, field]);

  return (
    <>
      <Camera />
      <primitive object={ambientLight} />
      <primitive object={directionalLight} />
      <primitive object={hemisphereLight} />

      <GameField />

      {/* Ghost block (semi-transparent preview) */}
      {ghostBlock && <GhostBlock block={ghostBlock} />}

      {/* Current block */}
      {currentBlock && <Block block={currentBlock} />}

      {/* Fixed blocks in the field */}
      <FieldBlocks field={field} />
    </>
  );
}

/**
 * Main GameScene component that wraps the Canvas
 */
export function GameScene() {
  return (
    <div className="w-full h-screen">
      <Canvas>
        <Scene />
      </Canvas>
    </div>
  );
}
