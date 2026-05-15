import barrell from '../../../shaders/barrel.js';

export default `
  uniform float uTime;
  uniform float uStrengthBoost;
  uniform sampler2D uInput;
  uniform sampler2D uNoiseTxt;

  varying vec2 vUv;

  ${barrell}

  void main(){
    vec2 nUv = vUv;
    float time = uTime * 0.4;
    float direction = sign(vUv.y - 0.5) * -1.0;

    float absStrength = abs(uStrengthBoost * 0.04);
    float baseStrength = 0.1 + absStrength;
    baseStrength = clamp(baseStrength, 0.0, 1.0);
    float scrollFactor = smoothstep(0.0, 50.0, absStrength);

    float strenght = pow(1.0 - sin(vUv.y * 3.14), 3.0 - scrollFactor);
    strenght *= baseStrength;

    float noise = texture2D(uNoiseTxt, vUv * 4.0 + vec2(0.0,time * direction)).r;
    noise = (noise * 2.0) - 1.0;

    nUv += noise * 0.08 * strenght;

    // ABERRATION
    vec4 final = barrel(uInput, nUv, -baseStrength * 0.6);
    //final.rgb = mix(final.rgb, 1.0 - final.rgb, baseStrength - 0.1);



    gl_FragColor = final;
    //gl_FragColor = vec4(strenght, 0.0, 0.0, 1.0);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
