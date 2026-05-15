export default `
  uniform float uArcLength;
  uniform float uRadius;
  uniform float uBend;

  varying vec2 vUv;

  void main(){
    vec3 pos = position;
    pos.x += sin(uv.y * 3.14) * uBend;
    float angle = (pos.x * uArcLength) / uRadius;
    
    vec3 bent;
    bent.x = sin(angle) * uRadius;
    bent.y = pos.y;
    bent.z = cos(angle) * uRadius - uRadius; 

    vec4 wp = modelMatrix * vec4(bent, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;

    vUv = uv;
  }
`;
