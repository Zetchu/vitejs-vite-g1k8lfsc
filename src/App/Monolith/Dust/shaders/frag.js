export default `
  varying float vRandom;

  vec3 palette( in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d ){
    return a + b*cos( 6.283185*(c*t+d) );
  }

  void main(){
    vec2 st = gl_PointCoord.xy;
    float d = distance(vec2(0.5),st);

    vec3 color = palette(vRandom, vec3(0.5, 0.5, 0.5), vec3(0.5, 0.5, 0.5), vec3(1.0, 1.0, 1.0), vec3(0.0, 0.10, 0.20));

    float alpha = smoothstep(0.5, 0.0, d);

    gl_FragColor = vec4(color, alpha);
  }
`;
