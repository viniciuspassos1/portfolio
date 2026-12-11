import { useEffect, useRef } from "react";

/**
 * Efeito de "rastro queimado" sobre o retrato: o cursor deixa um caminho que revela
 * uma segunda versão da imagem (a armadura), com uma borda amarela brilhando nas bordas.
 * WebGL puro (sem dependências). A imagem alternativa precisa ter o mesmo enquadramento da foto.
 */

const VERTEX = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uAlt;
uniform sampler2D uTrail;
uniform vec3 uGlow;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
  return v;
}

void main() {
  vec4 alt = texture2D(uAlt, vUv);

  // borda irregular do rastro do cursor
  float n = fbm(vUv * vec2(4.2, 4.0) + 1.7);
  float trail = texture2D(uTrail, vUv).a + (n - 0.5) * 0.35;
  float mask = smoothstep(0.28, 0.55, trail);
  float rim = pow(4.0 * mask * (1.0 - mask), 4.0) * 0.8;

  // só desenha onde a imagem alternativa tem pixels; o resto fica transparente (o SVG aparece por baixo)
  float shown = clamp(mask, 0.0, 1.0) * alt.a;
  float glow = clamp(rim, 0.0, 1.0) * alt.a;
  vec3 rgb = alt.rgb * shown + uGlow * glow;
  float alpha = clamp(max(shown, glow), 0.0, 1.0);
  gl_FragColor = vec4(rgb, alpha);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

export function PortraitTrail({ altSrc, glow = "#ffd43b" }: { altSrc: string; glow?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });
    if (!gl) return;

    let disposed = false;
    let raf = 0;
    let running = false;
    let idleFrames = 0;
    let pointer: { x: number; y: number } | null = null;
    let last: { x: number; y: number } | null = null;

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    gl.uniform1i(gl.getUniformLocation(program, "uAlt"), 0);
    gl.uniform1i(gl.getUniformLocation(program, "uTrail"), 1);
    gl.uniform3fv(gl.getUniformLocation(program, "uGlow"), hexToRgb(glow));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const makeTexture = (unit: number) => {
      const texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return texture;
    };
    const altTexture = makeTexture(0);
    const trailTexture = makeTexture(1);

    // canvas 2D onde o rastro do cursor é pintado e vai desaparecendo
    const trail = document.createElement("canvas");
    const trailCtx = trail.getContext("2d");
    if (!trailCtx) return;

    const image = new Image();
    image.decoding = "async";

    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, trailTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, trail);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const paintTrail = (rectWidth: number) => {
      const w = trail.width;
      const h = trail.height;
      trailCtx.globalCompositeOperation = "destination-out";
      trailCtx.fillStyle = "rgba(0,0,0,0.045)";
      trailCtx.fillRect(0, 0, w, h);
      if (!pointer) return;
      trailCtx.globalCompositeOperation = "lighter";
      const radius = (90 / rectWidth) * w;
      const from = last ?? pointer;
      const steps = Math.max(
        1,
        Math.ceil(Math.hypot((pointer.x - from.x) * w, (pointer.y - from.y) * h) / (radius * 0.35)),
      );
      for (let i = 1; i <= steps; i++) {
        const x = (from.x + ((pointer.x - from.x) * i) / steps) * w;
        const y = (from.y + ((pointer.y - from.y) * i) / steps) * h;
        const gradient = trailCtx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, "rgba(255,255,255,0.35)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        trailCtx.fillStyle = gradient;
        trailCtx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      }
      last = pointer;
      pointer = null;
    };

    // área onde a imagem realmente aparece (o canvas usa object-fit: contain)
    const displayedRect = () => {
      const box = canvas.getBoundingClientRect();
      const scale = Math.min(box.width / canvas.width, box.height / canvas.height);
      const width = canvas.width * scale;
      const height = canvas.height * scale;
      return {
        left: box.left + (box.width - width) / 2,
        top: box.top + (box.height - height) / 2,
        width,
        height,
      };
    };

    const frame = () => {
      raf = 0;
      if (disposed) return;
      const rect = displayedRect();
      const moving = pointer !== null;
      paintTrail(rect.width);
      draw();
      idleFrames = moving ? 150 : idleFrames - 1;
      if (idleFrames > 0 && !document.hidden) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
        last = null;
      }
    };

    const start = () => {
      if (running || disposed || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      const rect = displayedRect();
      if (!rect.width || !rect.height) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      if (x < -0.1 || x > 1.1 || y < -0.1 || y > 1.1) {
        last = null;
        return;
      }
      pointer = { x, y };
      start();
    };

    image.onload = () => {
      if (disposed) return;
      const width = 960;
      const height = Math.round((width * image.naturalHeight) / image.naturalWidth);
      canvas.width = width;
      canvas.height = height;
      trail.width = 192;
      trail.height = Math.round((192 * height) / width);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, altTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      draw();
      window.addEventListener("pointermove", onMove, { passive: true });
    };
    image.src = altSrc;

    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteTexture(altTexture);
      gl.deleteTexture(trailTexture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [altSrc, glow]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full object-contain"
    />
  );
}
