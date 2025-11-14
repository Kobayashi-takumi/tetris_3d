import * as THREE from 'three';
import { createAmbientLight, createDirectionalLight, createHemisphereLight } from '../lights';

describe('lights', () => {
  describe('createAmbientLight', () => {
    it('should create an AmbientLight', () => {
      const light = createAmbientLight();
      expect(light).toBeInstanceOf(THREE.AmbientLight);
    });

    it('should have white color (0xffffff)', () => {
      const light = createAmbientLight();
      expect(light.color.getHex()).toBe(0xffffff);
    });

    it('should have intensity of 0.4', () => {
      const light = createAmbientLight();
      expect(light.intensity).toBe(0.4);
    });
  });

  describe('createDirectionalLight', () => {
    it('should create a DirectionalLight', () => {
      const light = createDirectionalLight();
      expect(light).toBeInstanceOf(THREE.DirectionalLight);
    });

    it('should have white color (0xffffff)', () => {
      const light = createDirectionalLight();
      expect(light.color.getHex()).toBe(0xffffff);
    });

    it('should have intensity of 0.8', () => {
      const light = createDirectionalLight();
      expect(light.intensity).toBe(0.8);
    });

    it('should be positioned at (10, 20, 15)', () => {
      const light = createDirectionalLight();
      expect(light.position.x).toBe(10);
      expect(light.position.y).toBe(20);
      expect(light.position.z).toBe(15);
    });

    it('should cast shadows', () => {
      const light = createDirectionalLight();
      expect(light.castShadow).toBe(true);
    });
  });

  describe('createHemisphereLight', () => {
    it('should create a HemisphereLight', () => {
      const light = createHemisphereLight();
      expect(light).toBeInstanceOf(THREE.HemisphereLight);
    });

    it('should have white sky color (0xffffff)', () => {
      const light = createHemisphereLight();
      expect(light.color.getHex()).toBe(0xffffff);
    });

    it('should have dark ground color (0x444444)', () => {
      const light = createHemisphereLight();
      expect(light.groundColor.getHex()).toBe(0x444444);
    });

    it('should have intensity of 0.3', () => {
      const light = createHemisphereLight();
      expect(light.intensity).toBe(0.3);
    });
  });

  describe('light combination', () => {
    it('should create all three light types without errors', () => {
      expect(() => {
        createAmbientLight();
        createDirectionalLight();
        createHemisphereLight();
      }).not.toThrow();
    });

    it('should create lights with combined intensity less than 2', () => {
      const ambient = createAmbientLight();
      const directional = createDirectionalLight();
      const hemisphere = createHemisphereLight();

      const totalIntensity = ambient.intensity + directional.intensity + hemisphere.intensity;
      expect(totalIntensity).toBeLessThan(2);
      expect(totalIntensity).toBeGreaterThan(0);
    });
  });
});
