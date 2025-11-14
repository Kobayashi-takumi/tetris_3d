import { GameField } from '@/types';
import { FIELD_SIZE } from '@/lib/utils/constants';

/**
 * Checks if a layer (XY plane at given Z) is completely filled
 * @param field - The game field
 * @param z - The Z coordinate of the layer to check
 * @returns true if the layer is completely filled
 */
export function isLayerComplete(field: GameField, z: number): boolean {
  for (let x = 0; x < FIELD_SIZE.X; x++) {
    for (let y = 0; y < FIELD_SIZE.Y; y++) {
      if (!field[x][y][z]) {
        return false; // Found an empty cell
      }
    }
  }
  return true; // All cells are filled
}

/**
 * Finds all complete layers in the field
 * @param field - The game field
 * @returns Array of Z coordinates for complete layers
 */
export function findCompleteLayers(field: GameField): number[] {
  const completeLayers: number[] = [];

  for (let z = 0; z < FIELD_SIZE.Z; z++) {
    if (isLayerComplete(field, z)) {
      completeLayers.push(z);
    }
  }

  return completeLayers;
}

/**
 * Clears a specific layer by setting all its cells to false
 * @param field - The game field
 * @param z - The Z coordinate of the layer to clear
 * @returns A new field with the layer cleared
 */
export function clearLayer(field: GameField, z: number): GameField {
  const newField = structuredClone(field);

  for (let x = 0; x < FIELD_SIZE.X; x++) {
    for (let y = 0; y < FIELD_SIZE.Y; y++) {
      newField[x][y][z] = false;
    }
  }

  return newField;
}

/**
 * Drops all blocks above a cleared layer down by one
 * @param field - The game field
 * @param clearedZ - The Z coordinate of the cleared layer
 * @returns A new field with blocks dropped
 */
export function dropBlocksAbove(field: GameField, clearedZ: number): GameField {
  const newField = structuredClone(field);

  // Start from the cleared layer and move upward
  for (let z = clearedZ + 1; z < FIELD_SIZE.Z; z++) {
    for (let x = 0; x < FIELD_SIZE.X; x++) {
      for (let y = 0; y < FIELD_SIZE.Y; y++) {
        newField[x][y][z - 1] = newField[x][y][z];
        newField[x][y][z] = false;
      }
    }
  }

  return newField;
}

/**
 * Clears all complete lines and drops blocks above them
 * @param field - The game field
 * @returns Object containing the new field and number of lines cleared
 */
export function clearLines(field: GameField): { field: GameField; linesCleared: number } {
  let newField = structuredClone(field);
  const completeLayers = findCompleteLayers(newField);

  // Process from bottom to top (lowest Z first)
  completeLayers.sort((a, b) => a - b);

  for (const z of completeLayers) {
    newField = clearLayer(newField, z);
    newField = dropBlocksAbove(newField, z);
  }

  return {
    field: newField,
    linesCleared: completeLayers.length,
  };
}
