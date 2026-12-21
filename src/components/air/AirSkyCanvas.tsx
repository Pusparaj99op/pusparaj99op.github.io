'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SKY_PALETTES, type SkyMode } from './types';

interface AirSkyCanvasProps {
  skyMode: SkyMode;
}

export default function AirSkyCanvas({ skyMode }: AirSkyCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const lightsRef = useRef<{
    ambient: THREE.AmbientLight;
    key: THREE.DirectionalLight;
    rim: THREE.PointLight;
    material: THREE.MeshPhysicalMaterial;
  } | null>(null);

  const palette = SKY_PALETTES[skyMode];

  // Update Three.js lights & glass tint smoothly whenever skyMode changes
  useEffect(() => {
    const refs = lightsRef.current;
    if (!refs) return;
    refs.ambient.color.set(palette.ambientLight);
    refs.key.color.set(palette.keyLight);
    refs.rim.color.set(palette.rimLight);
    refs.material.color.set(palette.glassTint);
  }, [palette]);

  // Mount Three.js refractive 3D liquid-glass ribbon sculpture with scroll choreography
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    // Refractive sculptural ribbon (inspired by air.inc's tumbling glass sculpture)
    const geometry = new THREE.TorusKnotGeometry(1.65, 0.34, 220, 42, 2, 3);
    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(SKY_PALETTES[skyMode].glassTint),
      roughness: 0.08,
      metalness: 0.06,
      transmission: 0.88,
      thickness: 1.4,
      ior: 1.45,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
      transparent: true,
      opacity: 0.9,
    });

    const sculpture = new THREE.Mesh(geometry, material);
    scene.add(sculpture);

    // Subtle specular wireframe halo for architectural crispness
    const haloGeo = new THREE.TorusKnotGeometry(1.67, 0.355, 110, 12, 2, 3);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.045,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    sculpture.add(halo);

    // Lighting rig
    const ambient = new THREE.AmbientLight(SKY_PALETTES[skyMode].ambientLight, 1.4);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(SKY_PALETTES[skyMode].keyLight, 2.6);
    key.position.set(5, 6, 6);
    scene.add(key);

    const rim = new THREE.PointLight(SKY_PALETTES[skyMode].rimLight, 18, 20);
    rim.position.set(-5, -3, 3);
    scene.add(rim);

    const topSpot = new THREE.DirectionalLight('#ffffff', 1.6);
    topSpot.position.set(-3, 8, -2);
    scene.add(topSpot);

    lightsRef.current = { ambient, key, rim, material };
    container.style.opacity = '0.92';

    let scrollProgress = 0;
    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      targetPointerY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    onScroll();

    const startTime = performance.now();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) * 0.001;

      currentPointerX += (targetPointerX - currentPointerX) * 0.04;
      currentPointerY += (targetPointerY - currentPointerY) * 0.04;

      // Scroll-choreographed orbital path across sections
      const scrollAngle = scrollProgress * Math.PI * 3.2;
      sculpture.rotation.x = t * 0.16 + scrollProgress * 2.8 + currentPointerY * 0.5;
      sculpture.rotation.y = t * 0.22 + scrollAngle + currentPointerX * 0.6;
      sculpture.rotation.z = Math.sin(t * 0.25) * 0.18 + scrollProgress * 1.1;

      const xOffset = Math.sin(scrollProgress * Math.PI * 2.5) * 1.35 + currentPointerX * 0.5;
      const yOffset = Math.cos(t * 0.5) * 0.18 - scrollProgress * 0.45 - currentPointerY * 0.35;
      sculpture.position.set(xOffset, yOffset, 0);

      const scalePulse = 1 + Math.sin(scrollProgress * Math.PI * 2) * 0.16;
      const mobileScale = window.innerWidth < 768 ? 0.68 : 1;
      sculpture.scale.setScalar(scalePulse * mobileScale);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      lightsRef.current = null;
      geometry.dispose();
      material.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        background: palette.gradient,
        transition: 'background 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Subtle atmospheric starfield (visible in night/sunset modes) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: palette.starOpacity,
          transition: 'opacity 0.9s ease',
          backgroundImage:
            'radial-gradient(1.5px 1.5px at 14% 18%, rgba(255,255,255,0.85), transparent),' +
            'radial-gradient(1px 1px at 32% 12%, rgba(255,255,255,0.7), transparent),' +
            'radial-gradient(1.5px 1.5px at 58% 22%, rgba(255,255,255,0.8), transparent),' +
            'radial-gradient(1px 1px at 78% 15%, rgba(255,255,255,0.75), transparent),' +
            'radial-gradient(1.5px 1.5px at 88% 34%, rgba(255,255,255,0.65), transparent),' +
            'radial-gradient(1px 1px at 22% 44%, rgba(255,255,255,0.6), transparent),' +
            'radial-gradient(1.5px 1.5px at 68% 42%, rgba(255,255,255,0.55), transparent)',
        }}
      />

      {/* Volumetric drifting cloud banks */}
      <div
        className="air-cloud-layer"
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-15%',
          width: '130%',
          height: '65%',
          background: `radial-gradient(ellipse 46% 36% at 24% 42%, ${palette.cloudPrimary}, transparent 72%), radial-gradient(ellipse 40% 30% at 76% 30%, ${palette.cloudSecondary}, transparent 70%)`,
          filter: 'blur(42px)',
          transition: 'background 0.9s ease',
        }}
      />
      <div
        className="air-cloud-layer-slow"
        style={{
          position: 'absolute',
          bottom: '-12%',
          left: '-12%',
          width: '124%',
          height: '60%',
          background: `radial-gradient(ellipse 52% 38% at 68% 65%, ${palette.cloudPrimary}, transparent 74%), radial-gradient(ellipse 44% 34% at 22% 72%, ${palette.cloudSecondary}, transparent 70%)`,
          filter: 'blur(48px)',
          transition: 'background 0.9s ease',
        }}
      />

      {/* Three.js refractive liquid-glass sculpture layer */}
      <div
        ref={mountRef}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
          transition: 'opacity 1s ease',
        }}
      />

      {/* Subtle legibility vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 40%, transparent 30%, rgba(5, 16, 36, 0.24) 100%)',
        }}
      />
    </div>
  );
}
