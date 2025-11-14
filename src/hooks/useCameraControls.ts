import { useThree } from '@react-three/fiber';
import { useEffect, useCallback } from 'react';
import { OrbitControls } from 'three-stdlib';
import { FIELD_SIZE } from '@/lib/utils/constants';

/**
 * Hook that sets up camera controls for the 3D scene
 * - Mouse drag to rotate camera
 * - Mouse wheel to zoom
 * - C key to reset camera
 */
export function useCameraControls() {
  const { camera, gl } = useThree();

  const resetCamera = useCallback(() => {
    camera.position.set(
      FIELD_SIZE.X / 2 + 15,
      FIELD_SIZE.Y / 2 + 15,
      FIELD_SIZE.Z / 2 + 10
    );
    camera.lookAt(FIELD_SIZE.X / 2, FIELD_SIZE.Y / 2, FIELD_SIZE.Z / 2);
  }, [camera]);

  useEffect(() => {
    const controls = new OrbitControls(camera, gl.domElement);

    // Set target to center of field
    controls.target.set(
      FIELD_SIZE.X / 2,
      FIELD_SIZE.Y / 2,
      FIELD_SIZE.Z / 2
    );

    // Enable smooth controls
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 10;
    controls.maxDistance = 100;

    // Handle keyboard reset
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'c') {
        resetCamera();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      controls.dispose();
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [camera, gl, resetCamera]);
}
