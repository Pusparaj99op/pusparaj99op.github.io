'use client';

import { useEffect, useRef } from 'react';
import { SKY_PALETTES, type SkyMode } from './types';

export interface SkyTransitionState {
  id: number;
  from: SkyMode;
  to: SkyMode;
  pointerY: number;
}

interface LiquidSkyTransitionProps {
  transition: SkyTransitionState | null;
  onComplete: (id: number) => void;
  duration?: number;
  distortion?: number;
  dispersion?: number;
  shine?: number;
}

const MODE_INDEX: Record<SkyMode, number> = {
  sunrise: 0,
  day: 1,
  sunset: 2,
  night: 3,
};

// Exact color stops matching SKY_PALETTES gradients in types.ts
const SKY_GRADIENT_STOPS: Record<SkyMode, Array<[number, string]>> = {
  sunrise: [
    [0, '#21345c'],
    [0.34, '#52598a'],
    [0.68, '#b67a84'],
    [1, '#e8b594'],
  ],
  day: [
    [0, '#0b5ec9'],
    [0.38, '#1b83e0'],
    [0.72, '#48a7f0'],
    [1, '#8cd0fc'],
  ],
  sunset: [
    [0, '#141c42'],
    [0.36, '#482e63'],
    [0.7, '#a64f62'],
    [1, '#e08354'],
  ],
  night: [
    [0, '#02050c'],
    [0.18, '#050c1d'],
    [0.42, '#0b1e3f'],
    [0.74, '#143a6d'],
    [1, '#1f497a'],
  ],
};

const VERTEX_SHADER = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// Adapted directly from React Bits <LiquidDrag /> fragment shader
const SKY_FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform sampler2D skyA, skyB;
uniform vec3 effects;
uniform float progress, velocity, pointerY;

float bell(float x) { return exp(-x * x); }

vec3 sampleSky(sampler2D tex, vec2 p, float split) {
  vec2 q = clamp(p, vec2(0.002), vec2(0.998));
  if (split < 0.00005) return texture(tex, q).rgb;
  float r = texture(tex, clamp(q - vec2(split, 0.0), vec2(0.002), vec2(0.998))).r;
  float g = texture(tex, q).g;
  float b = texture(tex, clamp(q + vec2(split, 0.0), vec2(0.002), vec2(0.998))).b;
  return vec3(r, g, b);
}

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);
  vec2 p = uv;
  p.x += (x * 1.22 * lens - 0.004 * sin(x * 48.0) * band + 0.012 * speed * band) * amount * effects.x;
  p.y += (y * 0.023 * lens + 0.013 * sin(uv.y * 7.5 + x * 21.0) * band) * amount * effects.x;
  float split = (0.006 * lens + 0.0018 * band) * effects.y * amount;
  float mixEdge = smoothstep(-0.014, 0.014, d);

  vec3 color = vec3(0.0);
  if (mixEdge < 1.0) color = sampleSky(skyA, p, split);
  if (mixEdge > 0.0) {
    vec3 other = sampleSky(skyB, p, split);
    color = mixEdge == 1.0 ? other : mix(color, other, mixEdge);
  }

  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);
  color += amount * effects.z * (gleam * (1.0 - color * 0.62) + 0.13 * band * (0.53 - color));
  fragColor = vec4(color, 1.0);
}`;

// Transparent specular liquid-wave & prism edge pass rendered above page layers
const WAVE_FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform vec3 effects;
uniform float progress, velocity, pointerY;

float bell(float x) { return exp(-x * x); }

void main() {
  float amount = smoothstep(0.0, 0.18, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);
  float y = uv.y - pointerY;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = 1.125 - 1.25 * progress + amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;
  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 6.2);

  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.19 * bell(ridge * 63.0) + 0.095 * bell(ridge * 34.0);
  float rBand = mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 90.0);
  float bBand = mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 92.0);
  gleam += rBand + bBand;
  gleam += 0.075 * bell((ridge - 0.207) * 52.0) + 0.061 * bell((ridge + 0.174) * 44.0);

  vec3 prism = vec3(
    gleam + rBand * 0.65 * effects.y,
    gleam * 0.96,
    gleam + bBand * 0.75 * effects.y
  );
  vec3 glow = amount * effects.z * (prism * 0.75 + vec3(0.18, 0.22, 0.30) * band * 0.35 + vec3(0.14) * lens * 0.3);
  fragColor = vec4(glow, 1.0);
}`;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function makeProgram(gl: WebGL2RenderingContext, fragmentSource: string) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return program;
}

function paintSkyTexture(
  gl: WebGL2RenderingContext,
  mode: SkyMode,
  buffer: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
) {
  const palette = SKY_PALETTES[mode];
  const stops = SKY_GRADIENT_STOPS[mode];
  const w = 512;
  const h = 512;
  buffer.width = w;
  buffer.height = h;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizon glow + upper atmospheric bloom for richer liquid refraction
  const horizonGlow = ctx.createRadialGradient(w * 0.5, h * 0.88, 10, w * 0.5, h * 0.88, w * 0.68);
  horizonGlow.addColorStop(0, palette.horizonGlow);
  horizonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = horizonGlow;
  ctx.fillRect(0, 0, w, h);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buffer);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return texture;
}

export default function LiquidSkyTransition({
  transition,
  onComplete,
  duration = 0.85,
  distortion = 1,
  dispersion = 1.15,
  shine = 1.1,
}: LiquidSkyTransitionProps) {
  const skyCanvasRef = useRef<HTMLCanvasElement>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const engineRef = useRef<{
    startTransition: (t: SkyTransitionState) => void;
    dispose: () => void;
  } | null>(null);

  useEffect(() => {
    const skyCanvas = skyCanvasRef.current;
    const waveCanvas = waveCanvasRef.current;
    if (!skyCanvas || !waveCanvas) return;

    const skyGl = skyCanvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
    const waveGl = waveCanvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
    if (!skyGl || !waveGl) return;

    const skyProgram = makeProgram(skyGl, SKY_FRAGMENT_SHADER);
    const waveProgram = makeProgram(waveGl, WAVE_FRAGMENT_SHADER);
    if (!skyProgram || !waveProgram) {
      if (skyProgram) skyGl.deleteProgram(skyProgram);
      if (waveProgram) waveGl.deleteProgram(waveProgram);
      return;
    }

    skyGl.uniform1i(skyGl.getUniformLocation(skyProgram, 'skyA'), 0);
    skyGl.uniform1i(skyGl.getUniformLocation(skyProgram, 'skyB'), 1);

    const skyUniforms = {
      effects: skyGl.getUniformLocation(skyProgram, 'effects'),
      progress: skyGl.getUniformLocation(skyProgram, 'progress'),
      velocity: skyGl.getUniformLocation(skyProgram, 'velocity'),
      pointerY: skyGl.getUniformLocation(skyProgram, 'pointerY'),
    };
    const waveUniforms = {
      effects: waveGl.getUniformLocation(waveProgram, 'effects'),
      progress: waveGl.getUniformLocation(waveProgram, 'progress'),
      velocity: waveGl.getUniformLocation(waveProgram, 'velocity'),
      pointerY: waveGl.getUniformLocation(waveProgram, 'pointerY'),
    };

    const buffer = document.createElement('canvas');
    const ctx = buffer.getContext('2d');
    const textures = new Map<SkyMode, WebGLTexture>();
    if (ctx) {
      (['sunrise', 'day', 'sunset', 'night'] as SkyMode[]).forEach((mode) => {
        const tex = paintSkyTexture(skyGl, mode, buffer, ctx);
        if (tex) textures.set(mode, tex);
      });
    }

    let rafId = 0;
    let activeTween: {
      id: number;
      texA: WebGLTexture;
      texB: WebGLTexture;
      fromProgress: number;
      toProgress: number;
      startTime: number;
      lengthMs: number;
      pointerY: number;
      lastTime: number;
      prevProgress: number;
      velocity: number;
    } | null = null;

    const setVisible = (visible: boolean) => {
      const val = visible ? 'visible' : 'hidden';
      skyCanvas.style.visibility = val;
      waveCanvas.style.visibility = val;
    };
    setVisible(false);

    const syncSize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2400000 / (width * height)));
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (skyCanvas.width !== w || skyCanvas.height !== h) {
        skyCanvas.width = w;
        skyCanvas.height = h;
      }
      if (waveCanvas.width !== w || waveCanvas.height !== h) {
        waveCanvas.width = w;
        waveCanvas.height = h;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!activeTween) return;

      const dt = clamp((now - activeTween.lastTime) / 1000, 0.001, 0.05);
      activeTween.lastTime = now;

      const t =
        activeTween.lengthMs <= 0
          ? 1
          : clamp((now - activeTween.startTime) / activeTween.lengthMs, 0, 1);
      // Smoothstep easing matching LiquidDrag arrow/click transition
      const ease = t * t * (3 - 2 * t);
      const progress =
        activeTween.fromProgress + (activeTween.toProgress - activeTween.fromProgress) * ease;
      const instantVel = (progress - activeTween.prevProgress) / dt;
      activeTween.velocity += (instantVel - activeTween.velocity) * (1 - Math.exp(-dt / 0.035));
      activeTween.prevProgress = progress;

      syncSize();

      // 1) Draw opaque sky wipe
      skyGl.useProgram(skyProgram);
      skyGl.activeTexture(skyGl.TEXTURE0);
      skyGl.bindTexture(skyGl.TEXTURE_2D, activeTween.texA);
      skyGl.activeTexture(skyGl.TEXTURE1);
      skyGl.bindTexture(skyGl.TEXTURE_2D, activeTween.texB);
      skyGl.uniform3f(skyUniforms.effects, distortion, dispersion, shine);
      skyGl.uniform1f(skyUniforms.progress, progress);
      skyGl.uniform1f(skyUniforms.velocity, activeTween.velocity);
      skyGl.uniform1f(skyUniforms.pointerY, activeTween.pointerY);
      skyGl.viewport(0, 0, skyCanvas.width, skyCanvas.height);
      skyGl.drawArrays(skyGl.TRIANGLES, 0, 3);

      // 2) Draw screen-blended specular liquid-wave prism overlay
      waveGl.useProgram(waveProgram);
      waveGl.uniform3f(waveUniforms.effects, distortion, dispersion, shine);
      waveGl.uniform1f(waveUniforms.progress, progress);
      waveGl.uniform1f(waveUniforms.velocity, activeTween.velocity);
      waveGl.uniform1f(waveUniforms.pointerY, activeTween.pointerY);
      waveGl.viewport(0, 0, waveCanvas.width, waveCanvas.height);
      waveGl.drawArrays(waveGl.TRIANGLES, 0, 3);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        const completedId = activeTween.id;
        activeTween = null;
        setVisible(false);
        onCompleteRef.current(completedId);
      }
    };

    const startTransition = (state: SkyTransitionState) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onCompleteRef.current(state.id);
        return;
      }

      const fromIdx = MODE_INDEX[state.from];
      const toIdx = MODE_INDEX[state.to];
      const forwardSteps = (toIdx - fromIdx + 4) % 4;
      const forward = forwardSteps === 1 || forwardSteps === 2;

      const texA = textures.get(forward ? state.from : state.to);
      const texB = textures.get(forward ? state.to : state.from);
      if (!texA || !texB) {
        onCompleteRef.current(state.id);
        return;
      }

      const now = performance.now();
      activeTween = {
        id: state.id,
        texA,
        texB,
        fromProgress: forward ? 0 : 1,
        toProgress: forward ? 1 : 0,
        startTime: now,
        lengthMs: Math.max(150, duration * 1000),
        pointerY: clamp(state.pointerY, 0.1, 0.9),
        lastTime: now,
        prevProgress: forward ? 0 : 1,
        velocity: 0,
      };

      setVisible(true);
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    engineRef.current = {
      startTransition,
      dispose: () => {
        if (rafId) cancelAnimationFrame(rafId);
        textures.forEach((tex) => skyGl.deleteTexture(tex));
        textures.clear();
        skyGl.deleteProgram(skyProgram);
        waveGl.deleteProgram(waveProgram);
      },
    };

    return () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [duration, distortion, dispersion, shine]);

  useEffect(() => {
    if (!transition) return;
    engineRef.current?.startTransition(transition);
  }, [transition]);

  return (
    <>
      <canvas
        ref={skyCanvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
          visibility: 'hidden',
        }}
      />
      <canvas
        ref={waveCanvasRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 45,
          pointerEvents: 'none',
          mixBlendMode: 'screen',
          visibility: 'hidden',
        }}
      />
    </>
  );
}
