// WebGL2 (GLSL ES 3.00) shader sources for the kissd separator treatment.
//
// All arithmetic is done in raw sRGB 0..1 space (no gamma decode) so it matches
// the Python reference byte-for-byte. The vertex stage emits a top-left-origin
// UV; the texture is uploaded un-flipped, so UV(0,0) reads the top-left texel.

export const VERTEX_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  // aPos covers clip space; vUV is [0,1] with (0,0) at the TOP-LEFT.
  vUV = vec2(0.5 * aPos.x + 0.5, 0.5 - 0.5 * aPos.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`

export const FRAGMENT_SRC = `#version 300 es
precision highp float;

uniform sampler2D uImage;
uniform vec2  uImageSize;   // source texture px (w,h)
uniform vec2  uCanvasSize;  // output px (w,h)
uniform vec3  uAccent;      // brand color, 0..1
uniform float uLo;          // L 2nd percentile, 0..1
uniform float uHi;          // L 98th percentile, 0..1
uniform float uGMean;       // mean of normalized g over cover region
uniform float uGhostAmp;    // ghost strength (0 = flat field)
uniform float uGrain;       // grain sigma, 0..1 space
uniform float uSeed;        // grain seed
uniform float uClamp;       // 0/1 legibility clamp
uniform float uTargetLum;   // target field luminance for clamp
uniform float uAccentLum;   // luminance(accent), precomputed

in vec2 vUV;
out vec4 fragColor;

float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  // ---- cover-fit (crop-to-cover, centered, full-bleed) ----
  float canvasAspect = uCanvasSize.x / uCanvasSize.y;
  float imageAspect  = uImageSize.x / uImageSize.y;
  vec2 scale = vec2(1.0);
  if (imageAspect > canvasAspect) scale.x = canvasAspect / imageAspect;
  else                            scale.y = imageAspect / canvasAspect;
  vec2 uv = (vUV - 0.5) * scale + 0.5;

  vec3 base = texture(uImage, uv).rgb;

  // ---- normalize + center the photo signal ----
  float L = lum(base);
  float g = clamp((L - uLo) / max(uHi - uLo, 1e-6), 0.0, 1.0);
  float dev = g - uGMean;

  // ---- field = brand color, photo as deviation ----
  vec3 outc = uAccent * (1.0 + dev * uGhostAmp);

  // ---- optional legibility clamp (shifts off true brand value) ----
  float factor = mix(1.0, uTargetLum / max(uAccentLum, 1e-6), uClamp);
  outc *= factor;

  // ---- deterministic film grain (single-channel, zero-mean) ----
  float n = hash21(gl_FragCoord.xy + vec2(uSeed, uSeed * 1.37)) * 2.0 - 1.0;
  outc += n * uGrain;

  fragColor = vec4(clamp(outc, 0.0, 1.0), 1.0);
}
`

export const UNIFORM_NAMES = [
  'uImage',
  'uImageSize',
  'uCanvasSize',
  'uAccent',
  'uLo',
  'uHi',
  'uGMean',
  'uGhostAmp',
  'uGrain',
  'uSeed',
  'uClamp',
  'uTargetLum',
  'uAccentLum',
] as const
