import { extend } from '@react-three/fiber'
import { Object3D } from 'three'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any
      boxGeometry: any
      meshStandardMaterial: any
      sphereGeometry: any
      planeGeometry: any
      cylinderGeometry: any
      ambientLight: any
      directionalLight: any
      pointLight: any
      spotLight: any
      group: any
      scene: any
      camera: any
      perspectiveCamera: any
      orthographicCamera: any
    }
  }
}
