import {
  TorusKnotGeometry,
  ShaderMaterial,
  Points,
  Mesh,
  BufferGeometry,
  MathUtils,
  BufferAttribute,
  PointsMaterial,
  MeshBasicMaterial,
  MeshNormalMaterial,
} from 'three';
import vertex from './shaders/vertex';
import frag from './shaders/frag';
import store from '../../store';

const Y_BOUNDS = 6;

export default class Dust extends Points {
  #amount;
  constructor({ amount = 1000 } = {}) {
    super();

    this.#amount = amount;

    this.#init();
  }

  #init() {
    const geometry = new BufferGeometry();
    this.geometry = geometry;

    const posArr = [];
    const randArr = [];

    for (let i = 0; i < this.#amount; i++) {
      const x = MathUtils.randFloat(-6, 6);
      const y = MathUtils.randFloat(-Y_BOUNDS, Y_BOUNDS);
      const z = MathUtils.randFloat(-6, 6);

      posArr.push(x, y, z);

      const r = Math.random();
      randArr.push(r);
    }

    const posAttr = new BufferAttribute(new Float32Array(posArr), 3);
    const randAttr = new BufferAttribute(new Float32Array(randArr), 1);

    geometry.setAttribute('position', posAttr);
    geometry.setAttribute('aRandom', randAttr);

    // MATERIAL
    this.material = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: frag,
      uniforms: {
        uTime: store.uniforms.time,
        uScroll: { value: 0 },
        uBounds: { value: [-Y_BOUNDS, Y_BOUNDS] },
      },
      transparent: true,
      //depthTest: false
    });
  }

  update() {
    this.material.uniforms.uScroll.value += store.helpers.scroll.smoothDelta;
  }
}
