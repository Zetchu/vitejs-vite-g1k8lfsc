import {
  CylinderGeometry,
  Mesh,
  MathUtils,
  ShaderMaterial,
  RepeatWrapping,
} from 'three';

import vertex from './shaders/vertex.js';
import frag from './shaders/frag.js';
import store from '../../store/index.js';

export default class TextRing extends Mesh {
  constructor() {
    super();

    this.rotateSpeed = 0;
    this.#init();
  }

  #init() {
    const radius = 3.02;
    const texture = store.resouces.get('ringText');
    texture.wrapS = texture.wrapT = RepeatWrapping;

    this.geometry = new CylinderGeometry(radius, radius, 0.2, 40, 2, true);
    this.material = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: frag,
      uniforms: {
        uTexture: { value: texture },
        uRandom: { value: MathUtils.randFloat(0, 5.0) },
      },
      side: 2,
    });

    this.rotation.z = 0.08;

    // ROTATE SPEED
    this.rotateSpeed = MathUtils.randFloat(1, 3) * Math.random() > 0.5 ? 1 : -1;
  }

  update() {}
}
