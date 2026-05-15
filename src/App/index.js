import {
  BoxGeometry,
  MeshBasicMaterial,
  Scene,
  WebGLRenderer,
  Mesh,
  PlaneGeometry,
  TorusKnotGeometry,
  BufferGeometry,
  BufferAttribute,
  MathUtils,
  Color,
  TextureLoader,
  SRGBColorSpace,
  LinearSRGBColorSpace,
  MeshNormalMaterial,
  MeshLambertMaterial,
  DirectionalLight,
  MeshPhongMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  AmbientLight,
  HemisphereLight,
  HemisphereLightHelper,
  DirectionalLightHelper,
  SpotLight,
  SpotLightHelper,
  PointLight,
  PointLightHelper,
  EquirectangularReflectionMapping,
  PCFShadowMap,
  CameraHelper,
  Clock,
  Group,
  Vector2,
  Vector3,
} from 'three';
import { gsap } from 'gsap';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import Stats from 'stats.js';

import store from './store';
import Camera from './Camera';
import Monolith from './Monolith';
import resources from './Resources';
import Postprocessing from './Postprocessing';

let prevScroll = 0;

export default class App {
  #gl;
  #camera;
  #scene;
  #stats;
  #monolith;
  #postprocessing;

  constructor() {
    this.#init();
  }

  async #init() {
    await resources.load();

    // RENDERER
    const dpr = MathUtils.clamp(window.devicePixelRatio, 1.1, 1.6);

    this.#gl = new WebGLRenderer({
      canvas: document.querySelector('#canvas'),
    });

    this.#gl.setSize(window.innerWidth, window.innerHeight);
    this.#gl.setPixelRatio(dpr);

    // CAMERA
    const aspect = window.innerWidth / window.innerHeight;
    this.#camera = new Camera(8, aspect, 0.1, 100);
    this.#camera.position.z = 40;

    //const constrols = new OrbitControls(this.#camera, this.#gl.domElement);

    // SCENE
    this.#scene = new Scene();
    this.#scene.background = new Color(0xffffff);

    // STORE
    store.gl = this.#gl;
    store.scene = this.#scene;
    store.camera = this.#camera;

    // STATS
    this.#stats = new Stats();
    document.body.appendChild(this.#stats.dom);

    this.#postprocessing = new Postprocessing();

    this.#initScene();
    this.#resize();

    // ANIMATE
    this.#animate();
    this.#initEvents();
  }

  #initScene() {
    const monolith = new Monolith();
    this.#scene.add(monolith);
    this.#monolith = monolith;
  }

  #resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const aspect = w / h;

    store.size.width = w;
    store.size.height = h;
    store.size.dpr = this.#gl.getPixelRatio();

    this.#gl.setSize(w, h);
    this.#camera.resize(w, h);
  };

  onMouseMove(v) {
    store.mouse.onMouseMove(v);
  }

  onWheel(state) {
    store.helpers.scroll.static += state.delta[1];
  }

  #initEvents() {
    window.addEventListener('resize', this.#resize);
  }

  #animate() {
    this.#stats.begin();

    // STORE
    store.time.update();

    //SCROLL
    prevScroll = store.helpers.scroll.smooth;
    store.helpers.scroll.smooth = MathUtils.lerp(
      store.helpers.scroll.static,
      store.helpers.scroll.smooth,
      0.9
    );
    store.helpers.scroll.smoothDelta = store.helpers.scroll.smooth - prevScroll;

    store.uniforms.smoothDelta.value = store.helpers.scroll.smoothDelta;

    // SCENE
    this.#monolith.update();

    store.mouse.update();
    this.#camera.update();
    //this.#gl.render(this.#scene, this.#camera);
    this.#postprocessing.render();

    this.#stats.end();

    window.requestAnimationFrame(this.#animate.bind(this));
  }
}
