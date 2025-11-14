import { PerspectiveCamera } from '@react-three/drei';
import { FIELD_SIZE } from '@/lib/utils/constants';

/**
 * Camera component that positions the view to see the entire game field
 */
export function Camera() {
  const centerX = FIELD_SIZE.X / 2;
  const centerY = FIELD_SIZE.Y / 2;
  const centerZ = FIELD_SIZE.Z / 2;

  return (
    <PerspectiveCamera
      makeDefault
      position={[centerX + 15, centerY + 15, centerZ + 10]}
      fov={75}
      near={0.1}
      far={1000}
    />
  );
}
