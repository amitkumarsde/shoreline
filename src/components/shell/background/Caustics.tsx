"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}`;

// Dual-layer sine-interference caustics evoking sunlight on shallow water.
const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

float caustic(vec2 uv, float t) {
  vec2 p = uv * 4.2;
  float v = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i + 1);
    p += vec2(
      sin(p.y * 1.4 + t * 0.55 * fi) * 0.38,
      cos(p.x * 1.3 - t * 0.45 * fi) * 0.38
    );
    v += 1.0 - abs(sin(p.x + p.y + t * 0.25));
  }
  return pow(clamp(v / 3.0, 0.0, 1.0), 3.2);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  float c1 = caustic(uv, u_time);
  float c2 = caustic(uv * 1.15 + 0.35, -u_time * 0.8);
  float c = mix(c1, c2, 0.45);
  vec3 warm = vec3(1.0, 0.97, 0.90);
  vec3 cool = vec3(0.84, 0.94, 0.99);
  vec3 col = mix(cool, warm, c);
  float a = c * 0.32;
  gl_FragColor = vec4(col * a, a);
}
`;

/** Lightweight WebGL water-light caustics overlay, throttled and paused off-tab. */
export function Caustics() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const locP = gl.getAttribLocation(prog, "p");
    const locRes = gl.getUniformLocation(prog, "u_res");
    const locTime = gl.getUniformLocation(prog, "u_time");

    // biome-ignore lint/correctness/useHookAtTopLevel: a WebGL call, not a React hook
    gl.useProgram(prog);
    gl.enableVertexAttribArray(locP);
    gl.vertexAttribPointer(locP, 2, gl.FLOAT, false, 0, 0);

    const resize = () => {
      const dpr = 0.5;
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(locRes, w, h);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const shut = document.documentElement.classList;
    let raf = 0;
    let last = 0;
    const start = performance.now();

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // nothing to draw while the tab is hidden or the Opening covers the screen (the light is invisible then)
      if (document.hidden || shut.contains("is-shut") || now - last < 45)
        return;
      last = now;
      gl.uniform1f(locTime, (now - start) * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(loop);
    const lost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
    };
    canvas.addEventListener("webglcontextlost", lost);

    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas is never focusable; this one is decoration only
  return <canvas ref={canvasRef} className="fx-caustics" aria-hidden="true" />;
}
