import * as THREE from 'three';
import { BlockType } from '@/types';
import { BLOCK_COLORS } from '@/lib/utils/constants';

/**
 * Creates a standard material for a block
 * @param type - The block type
 * @returns MeshStandardMaterial with appropriate color and properties
 */
export function createBlockMaterial(type: BlockType): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: BLOCK_COLORS[type],
    metalness: 0.3,
    roughness: 0.4,
  });
}

/**
 * Creates a semi-transparent ghost material for a block
 * @param type - The block type
 * @returns MeshStandardMaterial with transparency for ghost blocks
 */
export function createGhostMaterial(type: BlockType): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: BLOCK_COLORS[type],
    transparent: true,
    opacity: 0.3,
    metalness: 0.1,
    roughness: 0.8,
  });
}
