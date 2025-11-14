import { Grid } from '@react-three/drei';
import { FIELD_SIZE } from '@/lib/utils/constants';
import { useMemo } from 'react';

/**
 * Component that renders field boundaries as line segments
 */
function FieldBoundaries() {
  const points = useMemo(() => {
    return [
      // Bottom face - 4 edges
      [0, 0, 0], [FIELD_SIZE.X, 0, 0],
      [FIELD_SIZE.X, 0, 0], [FIELD_SIZE.X, FIELD_SIZE.Y, 0],
      [FIELD_SIZE.X, FIELD_SIZE.Y, 0], [0, FIELD_SIZE.Y, 0],
      [0, FIELD_SIZE.Y, 0], [0, 0, 0],

      // Top face - 4 edges
      [0, 0, FIELD_SIZE.Z], [FIELD_SIZE.X, 0, FIELD_SIZE.Z],
      [FIELD_SIZE.X, 0, FIELD_SIZE.Z], [FIELD_SIZE.X, FIELD_SIZE.Y, FIELD_SIZE.Z],
      [FIELD_SIZE.X, FIELD_SIZE.Y, FIELD_SIZE.Z], [0, FIELD_SIZE.Y, FIELD_SIZE.Z],
      [0, FIELD_SIZE.Y, FIELD_SIZE.Z], [0, 0, FIELD_SIZE.Z],

      // Vertical edges - 4 edges connecting bottom to top
      [0, 0, 0], [0, 0, FIELD_SIZE.Z],
      [FIELD_SIZE.X, 0, 0], [FIELD_SIZE.X, 0, FIELD_SIZE.Z],
      [FIELD_SIZE.X, FIELD_SIZE.Y, 0], [FIELD_SIZE.X, FIELD_SIZE.Y, FIELD_SIZE.Z],
      [0, FIELD_SIZE.Y, 0], [0, FIELD_SIZE.Y, FIELD_SIZE.Z],
    ];
  }, []);

  const positionArray = useMemo(() => new Float32Array(points.flat()), [points]);

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          array={positionArray}
          itemSize={3}
          args={[positionArray, 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#444444" />
    </lineSegments>
  );
}

/**
 * Main GameField component that renders the grid and boundaries
 */
export function GameField() {
  return (
    <>
      {/* Floor grid */}
      <Grid
        position={[FIELD_SIZE.X / 2 - 0.5, FIELD_SIZE.Y / 2 - 0.5, 0]}
        args={[FIELD_SIZE.X, FIELD_SIZE.Y]}
        cellSize={1}
        cellThickness={0.5}
        cellColor="#6f6f6f"
        sectionSize={5}
        sectionThickness={1}
        sectionColor="#9d4b4b"
        fadeDistance={100}
        fadeStrength={1}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {/* Field boundaries */}
      <FieldBoundaries />
    </>
  );
}
