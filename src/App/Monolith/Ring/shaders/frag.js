export default `
  uniform float uBend;
  uniform vec2 uPlaneSize;
  uniform sampler2D uTexture;

  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 size, vec2 resolution){
    vec2 ratio = vec2(
      min((resolution.x / resolution.y) / (size.x / size.y), 1.0),
      min((resolution.y / resolution.x) / (size.y / size.x), 1.0)
    );

    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );
  }

  void main(){
    // COVER
    vec2 newUv = coverUv(
      vUv, 
      vec2(textureSize(uTexture, 0).xy),
      uPlaneSize      
    );

    // PIXELATION
    float size = mix(3.0, 16.0, abs(uBend) * 3.0);
    vec2 pUv = floor(newUv * size) / size;

    // COLORS
    vec4 final = texture2D(uTexture, newUv);
    vec4 pixelatedFinal = texture2D(uTexture, pUv);

    final.rgb = mix(final.rgb, pixelatedFinal.rgb, abs(uBend));
      
    //vec3 color = texture2D(uTexture, pUv).rgb;
    
    if(!gl_FrontFacing){
      final.rgb *= 0.2;
    }
  
    gl_FragColor = vec4(final.rgb, 1.0);
    //gl_FragColor = vec4(pUv, 0.0, 1.0);



    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
