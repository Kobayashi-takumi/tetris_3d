import { useMemo } from 'react';
import { Block as BlockType } from '@/types';
import { createBlockMaterial, createCellGeometry } from '@/lib/three';
import { getAbsoluteCells } from '@/lib/gameLogic/collision';

type BlockProps = {
  block: BlockType;
};

/**
 * Renders a 3D block in the game field
 * Each cell of the block is rendered as a separate mesh
 */
export function Block({ block }: BlockProps) {
  const geometry = useMemo(() => createCellGeometry(), []);
  const material = useMemo(() => createBlockMaterial(block.type), [block.type]);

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
