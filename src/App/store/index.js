import resouces from '../Resources';
import time from '../Time';
import mouse from '../Mouse';

export default {
  resouces,
  time,
  mouse,

  gl: undefined,
  scene: undefined,
  camera: undefined,

  size: {
    width: 1,
    height: 1,
    dpr: 1,
  },

  helpers: {
    scroll: {
      static: 0,
      smooth: 0,
      smoothDelta: 0,
    },
  },

  uniforms: {
    time: { value: 0 },
    smoothDelta: {value: 0}
  },
};
