import { Clock } from 'three';
import store from '../store';

class Time {
  constructor() {
    this.clock = new Clock();
    this.elapsed = 0;
    this.delta = 0;
    this.frames = 0;

    this.clock.start();
  }

  update() {
    this.frames += 1;
    this.delta = this.clock.getDelta();
    //this.clock.getElapsedTime();

    this.elapsed += this.delta;
    store.uniforms.time.value = this.elapsed;
  }
}

const time = new Time();
export default time;
