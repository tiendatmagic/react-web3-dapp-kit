import { useEffect, useRef, useState } from 'react';

export interface AmbientShaderCanvasProps {
  theme: 'light' | 'dark';
  className?: string;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform float u_dark;

  float wave(vec2 p, float t, float freq, float speed) {
    return sin(p.x * freq + t * speed + cos(p.y * freq * 0.7 - t * speed * 0.6)) * 0.5 + 0.5;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.65;

    float t = u_time * 0.32;
    float w1 = wave(p + vec2(0.4, -0.2), t, 2.3, 0.9);
    float w2 = wave(p * 1.35 + vec2(-0.5, 0.35), t * 1.15, 2.8, -0.7);
    float w3 = wave(vec2(p.x * 0.9 - p.y * 0.6, p.x * 0.6 + p.y * 0.9), t * 0.9, 3.6, 0.6);

    float caustic = pow(clamp(w1 * 0.45 + w2 * 0.35 + w3 * 0.25, 0.0, 1.0), 2.1);
    float ribbon = smoothstep(0.15, 0.95, w1 * 0.6 + w2 * 0.4);
    float vignette = smoothstep(1.35, 0.15, length((uv - vec2(0.68, 0.42)) * vec2(aspect * 0.75, 1.05)));

    vec3 teal = vec3(0.051, 0.580, 0.533);
    vec3 sky = vec3(0.008, 0.518, 0.780);
    vec3 aquaGlow = vec3(0.176, 0.831, 0.749);

    vec3 lightBase = vec3(0.992, 0.996, 1.0);
    vec3 lightMix = mix(teal, sky, uv.x * 0.7 + w2 * 0.3);
    vec3 lightColor = mix(lightBase, lightMix, 0.025 + ribbon * 0.038 * vignette);
    lightColor += aquaGlow * caustic * 0.028 * vignette;

    vec3 darkBase = vec3(0.008, 0.024, 0.090);
    vec3 darkMix = mix(teal * 0.42, sky * 0.48, uv.x * 0.65 + w1 * 0.35);
    vec3 darkColor = darkBase + darkMix * (0.08 + ribbon * 0.11) * (0.4 + vignette * 0.65);
    darkColor += aquaGlow * caustic * 0.045 * vignette;

    vec3 color = mix(lightColor, darkColor, u_dark);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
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

export function AmbientShaderCanvas({ theme, className = '' }: AmbientShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme === 'dark' ? 1 : 0);
  const [useFallback, setUseFallback] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    themeRef.current = theme === 'dark' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setUseFallback(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      }) ?? null;

    if (!gl) {
      setUseFallback(true);
      return;
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setUseFallback(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setUseFallback(true);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setUseFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const darkLoc = gl.getUniformLocation(program, 'u_dark');

    let width = 1;
    let height = 1;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = document.visibilityState === 'visible';
    let contextLost = false;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const drawFrame = (now: number) => {
      if (contextLost) return;
      gl.uniform1f(timeLoc, (now - startTime) * 0.001);
      gl.uniform2f(resLoc, width, height);
      gl.uniform1f(darkLoc, themeRef.current);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || !isTabVisible || contextLost) return;
      drawFrame(now);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && isTabVisible && !contextLost) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    drawFrame(performance.now());
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (isVisible && isTabVisible) {
        drawFrame(performance.now());
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
      setUseFallback(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      if (!contextLost) {
        if (buffer) gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
      }
    };
  }, []);

  if (useFallback) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_78%_30%,rgba(2,132,199,0.06),transparent_65%),radial-gradient(ellipse_60%_55%_at_18%_80%,rgba(13,148,136,0.05),transparent_65%)] dark:bg-[radial-gradient(ellipse_75%_65%_at_78%_30%,rgba(2,132,199,0.10),transparent_65%),radial-gradient(ellipse_60%_55%_at_18%_80%,rgba(13,148,136,0.09),transparent_65%)] ${className}`.trim()}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`.trim()}
    />
  );
}
