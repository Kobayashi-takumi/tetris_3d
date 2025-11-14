import * as THREE from 'three';

/**
 * Creates an ambient light for general scene illumination
 * @returns AmbientLight with white color and moderate intensity
 */
export function createAmbientLight(): THREE.AmbientLight {
  return new THREE.AmbientLight(0xffffff, 0.4);
}

/**
 * Creates a directional light with shadows
 * @returns DirectionalLight positioned to illuminate the game field
 */
export function createDirectionalLight(): THREE.DirectionalLight {
  const light = new THREE.DirectionalLight(0xffffff, 0.8);
  light.position.set(10, 20, 15);
  light.castShadow = true;
  return light;
}

/**
 * Creates a hemisphere light for natural-looking ambient lighting
 * @returns HemisphereLight with sky and ground colors
 */
export function createHemisphereLight(): THREE.HemisphereLight {
  return new THREE.HemisphereLight(0xffffff, 0x444444, 0.3);
}
