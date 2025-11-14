import { useMemo } from 'react';
import { Block as BlockType } from '@/types';
import { createGhostMaterial, createCellGeometry } from '@/lib/three';
import { getAbsoluteCells } from '@/lib/gameLogic/collision';

type GhostBlockProps = {
  block: BlockType;
};

/**
 * Renders a semi-transparent ghost block showing where the current block will land
 */
export function GhostBlock({ block }: GhostBlockProps) {
  const geometry = useMemo(() => createCellGeometry(), []);
  const material = useMemo(() => createGhostMaterial(block.type), [block.type]);

  const absoluteCells = useMemo(() => getAbsoluteCells(block), [block]);

  return (
    <group>
      {absoluteCells.map((cell, index) => (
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
