export default `
  uniform float uRandom;
  uniform sampler2D uTexture;

  varying vec2 vUv;

  vec3 palette( in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d ){
      return a + b*cos( 6.283185*(c*t+d) );
  }

  void main(){
    vec3 color = palette(vUv.x, vec3(0.5, 0.5, 0.5), vec3(0.5, 0.5, 0.5), vec3(1.0, 1.0, 1.0), vec3(0.00, 0.10, 0.20));

    vec2 nUv = vUv * vec2(5, 1.0);
    vec4 map = texture2D(uTexture, nUv);
    vec3 textColor = vec3(1.0);

    
    vec3 final = map.rgb;
    //final = mix(final, textColor, 1.0  - step(0.3, map.r));

    float mixFactor = 1.0 - map.r;

    if(gl_FrontFacing){
      final = 1.0 - texture2D(uTexture, nUv).rgb * color;
      final = mix(final, (1.0 - color) * 6.0, mixFactor);
      //final *= uRandom;
    }else {
      final = color;
      color *= 0.2;
    }

    gl_FragColor = vec4(final, 1.0);
  }
`;
