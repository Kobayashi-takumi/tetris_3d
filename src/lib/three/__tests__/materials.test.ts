import * as THREE from 'three';
import { createBlockMaterial, createGhostMaterial } from '../materials';
import { BLOCK_COLORS } from '@/lib/utils/constants';

describe('materials', () => {
  describe('createBlockMaterial', () => {
    it('should create a MeshStandardMaterial', () => {
      const material = createBlockMaterial('I');
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial);
    });

    it('should use the correct color from BLOCK_COLORS', () => {
      const material = createBlockMaterial('I');
      expect(material.color.getStyle()).toBe(new THREE.Color(BLOCK_COLORS.I).getStyle());
    });

    it('should set metalness to 0.3', () => {
      const material = createBlockMaterial('I');
      expect(material.metalness).toBe(0.3);
    });

    it('should set roughness to 0.4', () => {
      const material = createBlockMaterial('I');
      expect(material.roughness).toBe(0.4);
    });

    it('should create materials for all block types', () => {
      const blockTypes: Array<'I' | 'L' | 'T' | 'O' | 'Z'> = ['I', 'L', 'T', 'O', 'Z'];
      blockTypes.forEach((type) => {
        const material = createBlockMaterial(type);
        expect(material).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(material.color.getStyle()).toBe(new THREE.Color(BLOCK_COLORS[type]).getStyle());
      });
    });
  });

  describe('createGhostMaterial', () => {
    it('should create a MeshStandardMaterial', () => {
      const material = createGhostMaterial('I');
      expect(material).toBeInstanceOf(THREE.MeshStandardMaterial);
    });

    it('should use the correct color from BLOCK_COLORS', () => {
      const material = createGhostMaterial('I');
      expect(material.color.getStyle()).toBe(new THREE.Color(BLOCK_COLORS.I).getStyle());
    });

    it('should be transparent', () => {
      const material = createGhostMaterial('I');
      expect(material.transparent).toBe(true);
    });

    it('should have opacity of 0.3', () => {
      const material = createGhostMaterial('I');
      expect(material.opacity).toBe(0.3);
    });

    it('should set metalness to 0.1', () => {
      const material = createGhostMaterial('I');
      expect(material.metalness).toBe(0.1);
    });

    it('should set roughness to 0.8', () => {
      const material = createGhostMaterial('I');
      expect(material.roughness).toBe(0.8);
    });

    it('should create ghost materials for all block types', () => {
      const blockTypes: Array<'I' | 'L' | 'T' | 'O' | 'Z'> = ['I', 'L', 'T', 'O', 'Z'];
      blockTypes.forEach((type) => {
        const material = createGhostMaterial(type);
        expect(material).toBeInstanceOf(THREE.MeshStandardMaterial);
        expect(material.color.getStyle()).toBe(new THREE.Color(BLOCK_COLORS[type]).getStyle());
        expect(material.transparent).toBe(true);
        expect(material.opacity).toBe(0.3);
      });
    });
  });
});
