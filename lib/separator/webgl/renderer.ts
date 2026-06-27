// SeparatorRenderer — compiles the treatment shader once and renders the field
// to any canvas (on-screen preview or offscreen export) at arbitrary resolution.
// Preview and export share the exact same shader + uniforms + seed, so the
// export is pixel-identical to what the preview shows (at the chosen size).

import { FRAGMENT_SRC, VERTEX_SRC } from './shaders'

export interface RenderParams {
  accent: [number, number, number] // 0..1
  lo: number
  hi: number
  gMean: number
  ghostAmp: number
  grain: number // sigma in 0..1 space (e.g. 7/255)
  seed: number
  clamp: boolean
  targetLum: number
}

type GL = WebGL2RenderingContext

export class SeparatorRenderer {
  readonly gl: GL
  private program: WebGLProgram
  private vao: WebGLVertexArrayObject
  private tex: WebGLTexture | null = null
  private imageSize: [number, number] = [1, 1]
  private uloc: Record<string, WebGLUniformLocation | null> = {}
  private disposed = false

  constructor(canvas: HTMLCanvasElement | OffscreenCanvas) {
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      premultipliedAlpha: false,
      antialias: false,
      preserveDrawingBuffer: true, // lets us toBlob / readPixels after render
      desynchronized: false,
    }) as GL | null
    if (!gl) throw new Error('WebGL2 is not available in this browser.')
    this.gl = gl

    this.program = linkProgram(gl, VERTEX_SRC, FRAGMENT_SRC)
    gl.useProgram(this.program)

    // Fullscreen triangle.
    const buf = gl.createBuffer()!
    const vao = gl.createVertexArray()!
    gl.bindVertexArray(vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    )
    const aPos = gl.getAttribLocation(this.program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    this.vao = vao

    for (const name of [
      'uImage', 'uImageSize', 'uCanvasSize', 'uAccent', 'uLo', 'uHi',
      'uGMean', 'uGhostAmp', 'uGrain', 'uSeed', 'uClamp', 'uTargetLum', 'uAccentLum',
    ]) {
      this.uloc[name] = gl.getUniformLocation(this.program, name)
    }
  }

  setImage(src: TexImageSource, width: number, height: number) {
    const gl = this.gl
    if (!this.tex) this.tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, this.tex)
    // No FLIP_Y: texel (0,0) = top-left, matching the shader's top-left UV.
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    this.imageSize = [width, height]
  }

  hasImage(): boolean {
    return this.tex !== null
  }

  render(params: RenderParams, width: number, height: number) {
    const gl = this.gl
    const canvas = gl.canvas
    if (canvas.width !== width) canvas.width = width
    if (canvas.height !== height) canvas.height = height

    gl.viewport(0, 0, width, height)
    gl.useProgram(this.program)
    gl.bindVertexArray(this.vao)

    if (this.tex) {
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, this.tex)
      gl.uniform1i(this.uloc.uImage, 0)
    }

    const accentLum =
      0.299 * params.accent[0] + 0.587 * params.accent[1] + 0.114 * params.accent[2]

    gl.uniform2f(this.uloc.uImageSize, this.imageSize[0], this.imageSize[1])
    gl.uniform2f(this.uloc.uCanvasSize, width, height)
    gl.uniform3f(this.uloc.uAccent, params.accent[0], params.accent[1], params.accent[2])
    gl.uniform1f(this.uloc.uLo, params.lo)
    gl.uniform1f(this.uloc.uHi, params.hi)
    gl.uniform1f(this.uloc.uGMean, params.gMean)
    gl.uniform1f(this.uloc.uGhostAmp, params.ghostAmp)
    gl.uniform1f(this.uloc.uGrain, params.grain)
    gl.uniform1f(this.uloc.uSeed, params.seed)
    gl.uniform1f(this.uloc.uClamp, params.clamp ? 1 : 0)
    gl.uniform1f(this.uloc.uTargetLum, params.targetLum)
    gl.uniform1f(this.uloc.uAccentLum, accentLum)

    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  /** Mean RGB (0..255) of the current framebuffer — used for the acceptance check. */
  readMeanRGB(width: number, height: number): [number, number, number] {
    const gl = this.gl
    const px = new Uint8Array(width * height * 4)
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, px)
    let r = 0
    let g = 0
    let b = 0
    const n = width * height
    for (let i = 0; i < px.length; i += 4) {
      r += px[i]
      g += px[i + 1]
      b += px[i + 2]
    }
    return [r / n, g / n, b / n]
  }

  dispose() {
    if (this.disposed) return
    const gl = this.gl
    if (this.tex) gl.deleteTexture(this.tex)
    gl.deleteVertexArray(this.vao)
    gl.deleteProgram(this.program)
    this.disposed = true
  }
}

/**
 * One-shot full-resolution render to a Blob. Builds its own offscreen renderer
 * (GL contexts can't be shared), uploads the bitmap, renders, encodes.
 */
export async function renderToBlob(
  bitmap: TexImageSource,
  imageW: number,
  imageH: number,
  params: RenderParams,
  width: number,
  height: number,
  type: 'image/png' | 'image/jpeg',
  quality = 0.95,
): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const renderer = new SeparatorRenderer(canvas)
  try {
    renderer.setImage(bitmap, imageW, imageH)
    renderer.render(params, width, height)
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, quality),
    )
    if (!blob) throw new Error('Failed to encode export image')
    return blob
  } finally {
    renderer.dispose()
  }
}

function linkProgram(gl: GL, vsSrc: string, fsSrc: string): WebGLProgram {
  const vs = compile(gl, gl.VERTEX_SHADER, vsSrc)
  const fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc)
  const program = gl.createProgram()!
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program)
    throw new Error('Shader link failed: ' + log)
  }
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  return program
}

function compile(gl: GL, kind: number, src: string): WebGLShader {
  const sh = gl.createShader(kind)!
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh)
    gl.deleteShader(sh)
    throw new Error('Shader compile failed: ' + log)
  }
  return sh
}
