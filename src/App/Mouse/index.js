import { Vector2 } from 'three';
import store from '../store';

const V2 = new Vector2();

class Mouse {
  constructor() {
    this.static = V2.clone();
    this.smooth = V2.clone();

    this.#init();
  }

  #init() {}

  onMouseMove(v) {
    const [x, y] = v.xy;

    this.static.x = (x / store.size.width) * 2 - 1;
    this.static.y = -(y / store.size.height) * 2 + 1;
  }

  update() {
    this.smooth.lerp(this.static, 0.09);
  }
}

const mouse = new Mouse();
export default mouse;
