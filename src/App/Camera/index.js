import { PerspectiveCamera } from 'three';
import store from '../store';

export default class Camera extends PerspectiveCamera {
  constructor(props) {
    super(props);
  }

  resize(w, h) {
    const aspect = w / h;
    this.aspect = aspect;
    this.updateProjectionMatrix();
  }

  update() {
    this.position.x = store.mouse.smooth.x * 10;
    this.position.y = store.mouse.smooth.y * 10;

    this.lookAt(this.position.x * 0.02, this.position.y * 0.02, 0);
  }
}
