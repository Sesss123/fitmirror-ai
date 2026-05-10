import { ThreeElements } from '@react-three/fiber'

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {
        // Adding a member to satisfy the 'no-empty-object-type' rule
        // while preserving the ThreeElements extension.
        threeElement?: never;
      }
    }
  }
}
