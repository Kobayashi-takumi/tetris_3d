import { extend } from '@react-three/fiber';
import {
  Mesh,
  BoxGeometry,
  MeshStandardMaterial,
  AmbientLight,
  DirectionalLight,
  HemisphereLight,
  PerspectiveCamera,
  BufferGeometry,
  LineBasicMaterial,
  LineSegments,
  BufferAttribute
} from 'three';

// Extend React Three Fiber with specific Three.js types
extend({
  Mesh,
  BoxGeometry,
  MeshStandardMaterial,
  AmbientLight,
  DirectionalLight,
  HemisphereLight,
  PerspectiveCamera,
  BufferGeometry,
  LineBasicMaterial,
  LineSegments,
  BufferAttribute,
});
