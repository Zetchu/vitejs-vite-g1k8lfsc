import { MoveGesture, WheelGesture } from '@use-gesture/vanilla';
import './style.css';
import App from './App';

const app = new App();
const canvas = document.querySelector('#canvas');

const wheelGesture = new WheelGesture(canvas, (state) => {
  app.onWheel(state);
});

const moveGesture = new MoveGesture(canvas, state => {
  app.onMouseMove(state)
})
