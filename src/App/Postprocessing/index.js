import { EffectComposer, RenderPass, ShaderPass } from 'postprocessing';
import store from '../store';
import { MirroredRepeatWrapping, RepeatWrapping, ShaderMaterial } from 'three';

import vertexNoise from './shaders/noise/vertex';
import fragmentNoise from './shaders/noise/frag';

export default class Postprocessing {
  #composer;

  constructor() {
    this.#init();
  }

  #init() {
    const noiseTxt = store.resouces.get('noise3');
    noiseTxt.wrapS = noiseTxt.wrapT = MirroredRepeatWrapping;

    const composer = new EffectComposer(store.gl);
    this.#composer = composer;

    // RENDER PASS
    const rp = new RenderPass(store.scene, store.camera);
    composer.addPass(rp);

    // SHADERPASS
    const sm = new ShaderMaterial({
      vertexShader: vertexNoise,
      fragmentShader: fragmentNoise,
      uniforms: {
        uInput: { value: null },
        uNoiseTxt: { value: noiseTxt },
        uTime: store.uniforms.time,
        uStrengthBoost: store.uniforms.smoothDelta,
      },
    });

    const sp = new ShaderPass(sm, 'uInput');
    composer.addPass(sp);
  }

  render() {
    this.#composer.render();
  }
}
