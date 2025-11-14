import * as THREE from 'three';

/**
 * Creates a box geometry for a single cell
 * Slightly smaller than 1x1x1 to create visible gaps between cells
 * @returns BoxGeometry with dimensions 0.9x0.9x0.9
 */
export function createCellGeometry(): THREE.BoxGeometry {
  return new THREE.BoxGeometry(0.9, 0.9, 0.9);
}
