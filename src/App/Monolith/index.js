import { Group, PlaneGeometry, MeshBasicMaterial, Mesh } from 'three';
import { gsap } from 'gsap';

import Ring from './Ring';
import store from '../store';
import TextRing from './TextRing';
import Dust from './Dust';

export default class Monolith extends Group {
  #rings;
  #bounds;
  #dust

  constructor() {
    super();

    this.#rings = [];
    this.#bounds = [];
    this.#init();
  }

  #init() {
    const amount = 14;
    const gaps = [1.01, 1.01];
    let prog = 0;

    let totalHeight = 0;
    for (let i = 0; i < amount; i++) {
      totalHeight += gaps[i % 2];
    }

    const offset = totalHeight / 2;

    // RINGS
    for (let i = 0; i < amount; i++) {
      const isEven = i % 2 === 0;
      const instance = isEven ? new Ring() : new TextRing();

      instance.position.y = prog - offset;
      instance.rotation.y = i;
      instance.rotation.order = 'ZYX';

      this.#rings.push(instance);
      this.add(instance);

      prog += gaps[i % 2];
    }

    // DUST
    const dust = new Dust();
    this.#dust = dust
    this.add(dust);

    // PROPS
    this.rotation.set(-0.15, 0, -0.2);
    this.#updadateBounds();
  }

  #updadateBounds() {
    const max = Math.max(...this.#rings.map((el) => el.position.y)) * 1.01;
    const min = Math.min(...this.#rings.map((el) => el.position.y)) * 1.01;

    this.#bounds = [min, max];
  }

  #clampBounds() {
    this.#rings.forEach((el) => {
      el.position.y = gsap.utils.wrap(...this.#bounds, el.position.y);
    });
  }

  update() {
    this.#rings.forEach((el) => {
      el.position.y += store.time.delta * 0.2;
      el.rotation.y += store.time.delta * 0.2 * el.rotateSpeed;

      // SCROLL
      el.position.y += store.helpers.scroll.smoothDelta * 0.01;
      el.rotation.y += store.helpers.scroll.smoothDelta * 0.001;
      el.update();
    });

    this.#dust.update()

    this.#clampBounds();
  }
}
