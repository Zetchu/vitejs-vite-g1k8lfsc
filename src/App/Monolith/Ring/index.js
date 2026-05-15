import {
  Group,
  PlaneGeometry,
  MeshBasicMaterial,
  Mesh,
  DoubleSide,
  MathUtils,
  SRGBColorSpace,
  ShaderMaterial,
  Vector2,
  LinearMipmapLinearFilter,
} from 'three';
import { filter, shuffle } from 'lodash-es';
import resources from '../../Resources';

import vertexShader from './shaders/vertex.js';
import fragmentShader from './shaders/frag.js';
import store from '../../store';

const COUNT = 10;
const RADIUS = 3;
const ARC = (Math.PI * 2) / COUNT;
const ARC_LENGTH = ARC * RADIUS;
const RATIO = 1.5;
const HEIGHT = ARC_LENGTH / RATIO;

const fitTexure = (texture, planeRatio) => {
  const imageRatio = texture.width / texture.height;
  const relativeAspect = imageRatio / planeRatio;

  if (relativeAspect >= 1) {
    texture.repeat.set(1 / relativeAspect, 1); // scale
    texture.offset.set((1 - 1 / relativeAspect) / 2, 0); // shift
  } else {
    texture.repeat.set(1, relativeAspect);
    texture.offset.set(0, (1 - relativeAspect) / 2);
  }
};

export default class Ring extends Group {
  #planes;
  #sharedUniforms;

  constructor() {
    super();

    this.rotateSpeed = 0;
    this.#sharedUniforms = {
      bend: { value: 0 },
    };
    this.#planes = [];

    this.#init();
  }

  #init() {
    const geometry = new PlaneGeometry(ARC_LENGTH, HEIGHT, 10, 30);

    // TEXTURES
    const res = resources.getAll().keys();
    const filtered = filter([...res], (key) => key.includes('t-'));
    const shuffled = shuffle(filtered);

    for (let i = 0; i < COUNT; i++) {
      const texture = resources.get(shuffled[i]);
      texture.minFilter = LinearMipmapLinearFilter;
      texture.colorSpace = SRGBColorSpace;
      fitTexure(texture, RATIO);

      const angle = ARC * i;
      /*const material = new MeshBasicMaterial({
        map: texture,
        side: DoubleSide,
      });*/
      const material = new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTexture: { value: texture },
          uPlaneSize: { value: [ARC_LENGTH, HEIGHT] },
          uRadius: { value: RADIUS },
          uArcLength: { value: 0.99 },
          uBend: this.#sharedUniforms.bend,
        },
        side: DoubleSide,
        wireframe: false,
      });
      const mesh = new Mesh(geometry, material);

      mesh.position.x = Math.sin(angle) * RADIUS;
      mesh.position.z = Math.cos(angle) * RADIUS;
      mesh.rotation.y = angle;

      this.add(mesh);
      this.#planes.push(mesh);

      // ROTATE
      this.rotation.y = MathUtils.randFloat(1, 40);

      // ROTATION SPEED
      this.rotateSpeed =
        MathUtils.randFloat(1, 3) * Math.random() > 0.5 ? 1 : -1;
    }
  }

  update() {
    this.#sharedUniforms.bend.value = store.helpers.scroll.smoothDelta * 0.01;
  }
}
