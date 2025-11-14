/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      lineSegments: any;
      bufferGeometry: any;
      bufferAttribute: any;
      lineBasicMaterial: any;
      primitive: any;
      [key: string]: any;
    }
  }
}

export {};
