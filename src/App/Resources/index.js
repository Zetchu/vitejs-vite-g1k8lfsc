import { EquirectangularReflectionMapping, TextureLoader } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

const BASE_URL = 'https://pub-c295cf8704164d52b5582264a7bb9ff2.r2.dev/2026';

const ASSETS = [
  { key: 't-1', type: 'texture', path: `${BASE_URL}/tiles/t-1.jpg` },
  { key: 't-2', type: 'texture', path: `${BASE_URL}/tiles/t-2.jpg` },
  { key: 't-3', type: 'texture', path: `${BASE_URL}/tiles/t-3.jpg` },
  { key: 't-4', type: 'texture', path: `${BASE_URL}/tiles/t-4.jpg` },
  { key: 't-5', type: 'texture', path: `${BASE_URL}/tiles/t-5.jpg` },
  { key: 't-6', type: 'texture', path: `${BASE_URL}/tiles/t-6.jpg` },
  { key: 't-6', type: 'texture', path: `${BASE_URL}/tiles/t-6.jpg` },
  { key: 't-7', type: 'texture', path: `${BASE_URL}/tiles/t-7.jpg` },
  { key: 't-8', type: 'texture', path: `${BASE_URL}/tiles/t-8.jpg` },
  { key: 't-9', type: 'texture', path: `${BASE_URL}/tiles/t-9.jpg` },
  { key: 't-10', type: 'texture', path: `${BASE_URL}/tiles/t-10.jpg` },
  { key: 't-11', type: 'texture', path: `${BASE_URL}/tiles/t-11.jpg` },
  { key: 't-12', type: 'texture', path: `${BASE_URL}/tiles/t-12.jpg` },
  { key: 't-13', type: 'texture', path: `${BASE_URL}/tiles/t-13.jpg` },
  { key: 't-14', type: 'texture', path: `${BASE_URL}/tiles/t-14.jpg` },
  { key: 't-15', type: 'texture', path: `${BASE_URL}/tiles/t-15.jpg` },
  { key: 't-16', type: 'texture', path: `${BASE_URL}/tiles/t-16.jpg` },
  { key: 't-17', type: 'texture', path: `${BASE_URL}/tiles/t-17.jpg` },
  { key: 'ringText', type: 'texture', path: `${BASE_URL}/misc/ring-text.jpg` },
  { key: 'noise1', type: 'texture', path: `${BASE_URL}/noise/noise3.jpg` },
  { key: 'noise2', type: 'texture', path: `${BASE_URL}/noise/Noise_053.png` },
  { key: 'noise3', type: 'texture', path: `${BASE_URL}/noise/Noise_065.png` },
];

class Resources {
  #resources;
  #loaders;

  constructor() {
    this.#resources = new Map();
    this.#loaders = {
      tl: new TextureLoader(),
      gltf: new GLTFLoader(),
      hdrLoader: new HDRLoader(),
    };
  }

  getAll() {
    return this.#resources;
  }

  get(v) {
    return this.#resources.get(v);
  }

  async load() {
    const promises = ASSETS.map((asset) => {
      let promise = undefined;

      // GLTF
      if (asset.type === 'gltf') {
        promise = new Promise((res) => {
          this.#loaders.gltf.load(asset.path, (model) => {
            this.#resources.set(asset.key, model);
            res();
          });
        });
      } else if (asset.type === 'texture') {
        promise = new Promise((res) => {
          this.#loaders.tl.load(asset.path, (model) => {
            this.#resources.set(asset.key, model);
            res();
          });
        });
      }

      // ENVMAP // HDR
      else if (asset.type === 'envmap') {
        promise = new Promise((res) => {
          this.#loaders.hdrLoader.load(asset.path, (texture) => {
            this.#resources.set(asset.key, texture);
            texture.mapping = EquirectangularReflectionMapping;
            res();
          });
        });
      }

      // return promise
      return promise;
    });

    await Promise.all(promises);
  }
}

const resources = new Resources();
export default resources;
