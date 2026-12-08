/**
 * The two materials the Map draws its documents with (ported from core's pages/Map.tsx, shader text unchanged):
 * sphere instances (a MeshStandardMaterial patched with instanced attributes) and a GPU point cloud. Both take the
 * same inputs and run jitter and dock-magnify on the vertex shader, so the animate loop only pokes uniforms.
 *
 * Instanced attributes: aInstColor (vec3) tint + glow, aEmissive (float) unscaled, aEmissiveScaled (float) times
 * uEmissiveScale (zoom), aAlpha (float) search fade, aSeed (float) jitter phase; points mode adds aScale.
 * Uniforms (updated per frame): uTime, uMouse (NDC), uAspect, uEmissiveScale, uJitterAmp, uMagnifyRadius/Strength.
 */
import * as THREE from 'three';

export interface DocUniforms {
  uTime: { value: number };
  uMouse: { value: THREE.Vector2 };
  uAspect: { value: number };
  uEmissiveScale: { value: number };
}

export interface DocMaterials {
  docUniforms: DocUniforms[];
  pointsMaterials: THREE.ShaderMaterial[];
  makeInstancedDocMaterial(): THREE.MeshStandardMaterial;
  makeDocPointsMaterial(): THREE.ShaderMaterial;
}

export function createDocMaterials(aspect0: number, height: number, prefersReduced: boolean): DocMaterials {
  const docUniforms: DocUniforms[] = [];
  const pointsMaterials: THREE.ShaderMaterial[] = [];

  function makeInstancedDocMaterial(): THREE.MeshStandardMaterial {
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.3,
      roughness: 0.2,
      transparent: true,
      opacity: 1.0,
    });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = { value: 0 };
      shader.uniforms.uMouse = { value: new THREE.Vector2(10, 10) };
      shader.uniforms.uAspect = { value: aspect0 };
      shader.uniforms.uEmissiveScale = { value: 1.0 };
      shader.uniforms.uJitterAmp = { value: prefersReduced ? 0 : 1 };
      shader.uniforms.uMagnifyRadius = { value: 0.5 };
      shader.uniforms.uMagnifyStrength = { value: 0.6 };
      docUniforms.push(shader.uniforms as unknown as DocUniforms);

      shader.vertexShader =
        'uniform float uTime;\nuniform vec2 uMouse;\nuniform float uAspect;\n' +
        'uniform float uJitterAmp;\nuniform float uMagnifyRadius;\nuniform float uMagnifyStrength;\n' +
        'attribute vec3 aInstColor;\nattribute float aEmissive;\nattribute float aEmissiveScaled;\nattribute float aAlpha;\nattribute float aSeed;\n' +
        'varying vec3 vInstColor;\nvarying float vEmissive;\nvarying float vEmissiveScaled;\nvarying float vAlpha;\nvarying float vMagnify;\n' +
        shader.vertexShader
          .replace(
            '#include <begin_vertex>',
            '#include <begin_vertex>\n' +
            '\tvInstColor = aInstColor;\n\tvEmissive = aEmissive;\n\tvEmissiveScaled = aEmissiveScaled;\n\tvAlpha = aAlpha;\n' +
            // Dock-magnify: project the instance CENTRE to NDC and measure the
            // aspect-corrected screen distance to the cursor, then grow the
            // local vertex outward in place (before instanceMatrix is applied
            // in <project_vertex>).
            '\tvec4 centerClip = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);\n' +
            '\tvec2 centerNdc = centerClip.xy / centerClip.w;\n' +
            '\tfloat dxm = (centerNdc.x - uMouse.x) * uAspect;\n' +
            '\tfloat dym = (centerNdc.y - uMouse.y);\n' +
            '\tfloat sdist = sqrt(dxm * dxm + dym * dym);\n' +
            '\tfloat magnify = sdist < uMagnifyRadius ? 1.0 + uMagnifyStrength * pow(1.0 - sdist / uMagnifyRadius, 2.0) : 1.0;\n' +
            '\tvMagnify = magnify;\n' +
            '\ttransformed *= magnify;\n' +
            // Per-instance floating jitter (cheap hash + sin, ±0.12 x/y, ±0.06 z).
            '\tfloat s1 = fract(sin(aSeed * 12.9898) * 43758.5453);\n' +
            '\tfloat s2 = fract(sin(aSeed * 78.2330) * 43758.5453);\n' +
            '\tfloat s3 = fract(sin(aSeed * 37.7190) * 43758.5453);\n' +
            '\tvec3 jitterOffset = uJitterAmp * vec3(\n' +
            '\t\tsin(uTime * 0.9 + s1 * 6.2831) * 0.12,\n' +
            '\t\tsin(uTime * 1.1 + s2 * 6.2831) * 0.12,\n' +
            '\t\tsin(uTime * 0.7 + s3 * 6.2831) * 0.06);',
          )
          .replace(
            '#include <project_vertex>',
            'vec4 mvPosition = vec4( transformed, 1.0 );\n' +
            '#ifdef USE_INSTANCING\n\tmvPosition = instanceMatrix * mvPosition;\n#endif\n' +
            '\tmvPosition.xyz += jitterOffset;\n' +
            '\tmvPosition = modelViewMatrix * mvPosition;\n' +
            '\tgl_Position = projectionMatrix * mvPosition;',
          );
      shader.fragmentShader =
        'uniform float uEmissiveScale;\n' +
        'varying vec3 vInstColor;\nvarying float vEmissive;\nvarying float vEmissiveScaled;\nvarying float vAlpha;\nvarying float vMagnify;\n' +
        shader.fragmentShader
          .replace(
            '#include <color_fragment>',
            '#include <color_fragment>\n\tdiffuseColor.rgb *= vInstColor;\n\tdiffuseColor.a *= vAlpha;',
          )
          .replace(
            '#include <emissivemap_fragment>',
            '#include <emissivemap_fragment>\n' +
            '\ttotalEmissiveRadiance += vInstColor * (vEmissive + vEmissiveScaled * uEmissiveScale + (vMagnify - 1.0) * 0.6);',
          );
    };
    return material;
  }

  function makeDocPointsMaterial(): THREE.ShaderMaterial {
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(10, 10) },
        uAspect: { value: aspect0 },
        uEmissiveScale: { value: 1.0 },
        uJitterAmp: { value: prefersReduced ? 0 : 1 },
        uMagnifyRadius: { value: 0.5 },
        uMagnifyStrength: { value: 0.6 },
        uViewportHeight: { value: height },
      },
      vertexShader: `
uniform float uTime;
uniform vec2 uMouse;
uniform float uAspect;
uniform float uEmissiveScale;
uniform float uJitterAmp;
uniform float uMagnifyRadius;
uniform float uMagnifyStrength;
uniform float uViewportHeight;

attribute vec3 aInstColor;
attribute float aEmissive;
attribute float aEmissiveScaled;
attribute float aAlpha;
attribute float aSeed;
attribute float aScale;

varying vec3 vDotColor;
varying float vDotAlpha;
varying float vBright;

void main() {
// Per-point floating jitter — same hash + amplitudes as the sphere shader.
float s1 = fract(sin(aSeed * 12.9898) * 43758.5453);
float s2 = fract(sin(aSeed * 78.2330) * 43758.5453);
float s3 = fract(sin(aSeed * 37.7190) * 43758.5453);
vec3 pos = position + uJitterAmp * vec3(
  sin(uTime * 0.9 + s1 * 6.2831) * 0.12,
  sin(uTime * 1.1 + s2 * 6.2831) * 0.12,
  sin(uTime * 0.7 + s3 * 6.2831) * 0.06);

vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
vec4 clip = projectionMatrix * mvPosition;

// Dock-magnify: aspect-corrected screen distance from the cursor.
vec2 ndc = clip.xy / clip.w;
float dxm = (ndc.x - uMouse.x) * uAspect;
float dym = ndc.y - uMouse.y;
float sdist = sqrt(dxm * dxm + dym * dym);
float magnify = sdist < uMagnifyRadius
  ? 1.0 + uMagnifyStrength * pow(1.0 - sdist / uMagnifyRadius, 2.0)
  : 1.0;

vDotColor = aInstColor;
vDotAlpha = aAlpha;
vBright = aEmissive + aEmissiveScaled * uEmissiveScale + (magnify - 1.0) * 0.6;

gl_Position = clip;
// Match the sphere's world radius (0.05) under perspective: project the
// diameter to pixels. aScale == 0 (hidden) yields size 0 → never rasterised.
float worldSize = 0.05 * 2.0 * aScale * magnify;
float px = worldSize * uViewportHeight * 0.5 * projectionMatrix[1][1] / max(0.0001, -mvPosition.z);
gl_PointSize = clamp(px, 0.0, 64.0);
}`,
      fragmentShader: `
varying vec3 vDotColor;
varying float vDotAlpha;
varying float vBright;

void main() {
// Round, soft-edged dot.
float d = length(gl_PointCoord - vec2(0.5));
if (d > 0.5) discard;
float edge = smoothstep(0.5, 0.34, d);
vec3 col = vDotColor * (0.35 + vBright);
gl_FragColor = vec4(col, vDotAlpha * edge);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
    });
    docUniforms.push(material.uniforms as unknown as DocUniforms);
    pointsMaterials.push(material);
    return material;
  }

  return { docUniforms, pointsMaterials, makeInstancedDocMaterial, makeDocPointsMaterial };
}
