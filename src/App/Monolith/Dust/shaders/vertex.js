export default `
  attribute float aRandom;

  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uBounds;

  varying float vRandom;

  float wrap(float _value, float _min, float _max){
    float range = _max - _min;

    return mod(_value - _min, range) + _min;
  }

  void main(){
    vec3 newPos = position;
    float time = (uTime * 0.3) + aRandom * 40.0;

    float x = sin(time*3.14 + cos(time*3.0)) + cos(time);
    float y = sin(time*2.14 + cos(time*3.8)) + cos(time * 2.0);
    float z = sin(time*4.14 + cos(time*2.3)) + cos(time * 3.0);

    newPos.x += x * 0.4; 
    newPos.y += y * 0.4; 
    newPos.z += z * 0.4; 

    newPos.y += uScroll * 0.01 * (1.0 + (aRandom - 0.5) * 2.0);
    newPos.y = wrap(newPos.y, uBounds.x, uBounds.y);


    gl_PointSize = 3.0 + aRandom * 8.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);

    vRandom = aRandom;
  }
`;
