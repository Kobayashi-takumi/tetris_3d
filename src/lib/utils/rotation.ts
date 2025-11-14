import { Position3D } from '@/types';

/**
 * Rotates a 3D point around the X-axis by 90 degrees
 * @param point - The point to rotate
 * @param clockwise - If true, rotates clockwise; otherwise counter-clockwise
 * @returns The rotated point
 */
export function rotateAroundX(point: Position3D, clockwise: boolean): Position3D {
  const angle = clockwise ? Math.PI / 2 : -Math.PI / 2;
  const cos = Math.round(Math.cos(angle));
  const sin = Math.round(Math.sin(angle));

  return {
    x: point.x,
    y: point.y * cos - point.z * sin || 0,
    z: point.y * sin + point.z * cos || 0,
  };
}

/**
 * Rotates a 3D point around the Y-axis by 90 degrees
 * @param point - The point to rotate
 * @param clockwise - If true, rotates clockwise; otherwise counter-clockwise
 * @returns The rotated point
 */
export function rotateAroundY(point: Position3D, clockwise: boolean): Position3D {
  const angle = clockwise ? Math.PI / 2 : -Math.PI / 2;
  const cos = Math.round(Math.cos(angle));
  const sin = Math.round(Math.sin(angle));

  return {
    x: point.x * cos + point.z * sin || 0,
    y: point.y,
    z: -point.x * sin + point.z * cos || 0,
  };
}

/**
 * Rotates a 3D point around the Z-axis by 90 degrees
 * @param point - The point to rotate
 * @param clockwise - If true, rotates clockwise; otherwise counter-clockwise
 * @returns The rotated point
 */
export function rotateAroundZ(point: Position3D, clockwise: boolean): Position3D {
  const angle = clockwise ? Math.PI / 2 : -Math.PI / 2;
  const cos = Math.round(Math.cos(angle));
  const sin = Math.round(Math.sin(angle));

  return {
    x: point.x * cos - point.y * sin || 0,
    y: point.x * sin + point.y * cos || 0,
    z: point.z,
  };
}
