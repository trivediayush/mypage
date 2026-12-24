import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  detectSoftwareGl,
  disposeObjectTree,
  prefersReducedMotion,
  scheduleAfterDraw,
} from './webglUtils';

export type SectionMeshMode = 'platforms' | 'work' | 'contact';

interface SectionMeshCanvasProps {
  mode: SectionMeshMode;
  className?: string;
}

/**
 * Stack-relevant DevOps & Cloud Engineering Three.js ambient backgrounds:
 * - platforms: Kubernetes rolling deployment lanes + service routing arcs + live traffic pulses
 * - work:      Terraform / IaC declarative blueprint coordinate grid + convergence anchor dots
 * - contact:   Multi-region HA/DR curved routing arcs + failover signal packets
 * Strictly warm Coral / Crimson / Amber / Champagne / Terracotta palette — NO blue, green, or black.
 */
export function SectionMeshCanvas({ mode, className = '' }: SectionMeshCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reduced = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 80);

    let tickUpdate: (elapsed: number, dt: number) => void = () => {};

    if (mode === 'platforms') {
      // Kubernetes / CI-CD rolling deployment lanes + curved service routing traces
      camera.position.set(0, 0.6, 9.2);
      camera.lookAt(0, 0, 0);

      const laneCount = 7;
      const laneVerts: number[] = [];
      const laneCurves: THREE.CatmullRomCurve3[] = [];
      for (let i = 0; i < laneCount; i++) {
        const y = (i - (laneCount - 1) / 2) * 1.15;
        const z = -1.8 + (i % 2) * 0.45;
        laneVerts.push(-11, y, z, 11, y, z);

        // Vertical subnet / environment stage markers (dev -> staging -> prod)
        if (i === 0) {
          for (const stageX of [-7, -2.5, 2.5, 7]) {
            laneVerts.push(stageX, -4.2, -1.9, stageX, 4.2, -1.9);
          }
        }

        // Cross-lane canary/blue-green shift curve
        if (i < laneCount - 1) {
          const xStart = -6.5 + (i * 2.1) % 7.0;
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(xStart, y, z),
            new THREE.Vector3(xStart + 2.2, y + 0.57, z + 0.65),
            new THREE.Vector3(xStart + 4.4, y + 1.15, z),
          ]);
          laneCurves.push(curve);
          const pts = curve.getPoints(20);
          for (let s = 0; s < pts.length - 1; s++) {
            laneVerts.push(pts[s].x, pts[s].y, pts[s].z, pts[s + 1].x, pts[s + 1].y, pts[s + 1].z);
          }
        }
      }

      const laneGeo = new THREE.BufferGeometry();
      laneGeo.setAttribute('position', new THREE.Float32BufferAttribute(laneVerts, 3));
      const laneMat = new THREE.LineBasicMaterial({
        color: 0xffc675,
        transparent: true,
        opacity: 0.14,
      });
      scene.add(new THREE.LineSegments(laneGeo, laneMat));

      // Rolling deployment signal packets gliding left-to-right across lanes & curves
      const count = 42;
      const positions = new Float32Array(count * 3);
      const tints = new Float32Array(count);
      const meta = Array.from({ length: count }, (_, i) => {
        tints[i] = (i % 3) * 0.5;
        return {
          laneY: ((i % laneCount) - (laneCount - 1) / 2) * 1.15,
          z: -1.6 + (i % 2) * 0.45,
          speed: 0.65 + (i % 5) * 0.22,
          offset: ((i * 0.61803398875) % 1) * 22 - 11,
        };
      });

      const ptGeo = new THREE.BufferGeometry();
      ptGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      ptGeo.setAttribute('aTint', new THREE.BufferAttribute(tints, 1));
      const ptMat = new THREE.ShaderMaterial({
        uniforms: { uPixelRatio: { value: dpr } },
        vertexShader: /* glsl */ `
          attribute float aTint;
          uniform float uPixelRatio;
          varying float vTint;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp(10.0 * uPixelRatio * (8.5 / -mv.z), 4.0, 14.0);
            vTint = aTint;
          }
        `,
        fragmentShader: /* glsl */ `
          varying float vTint;
          void main() {
            vec2 c = gl_PointCoord - vec2(0.5);
            float d = length(c);
            if (d > 0.5) discard;
            float glow = smoothstep(0.5, 0.05, d);
            vec3 coral = vec3(1.0, 0.36, 0.22);
            vec3 amber = vec3(1.0, 0.78, 0.44);
            vec3 rose = vec3(0.92, 0.28, 0.50);
            vec3 col = vTint < 0.3 ? coral : (vTint < 0.7 ? amber : rose);
            gl_FragColor = vec4(col, glow * 0.78);
          }
        `,
        transparent: true,
        depthWrite: false,
      });
      scene.add(new THREE.Points(ptGeo, ptMat));

      tickUpdate = (elapsed) => {
        const attr = ptGeo.attributes.position as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        for (let i = 0; i < count; i++) {
          const m = meta[i];
          const x = (((m.offset + elapsed * m.speed + 11) % 22) + 22) % 22 - 11;
          arr[i * 3 + 0] = x;
          arr[i * 3 + 1] = m.laneY;
          arr[i * 3 + 2] = m.z;
        }
        attr.needsUpdate = true;
      };
    } else if (mode === 'work') {
      // Terraform / IaC declarative blueprint coordinate grid + convergence anchor dots
      camera.position.set(0, 3.8, 8.6);
      camera.lookAt(0, -0.35, 0);

      const gridW = 18;
      const gridD = 12;
      const divX = 22;
      const divZ = 16;
      const verts: number[] = [];

      for (let i = 0; i <= divX; i++) {
        const x = -gridW / 2 + (i / divX) * gridW;
        verts.push(x, 0, -gridD / 2, x, 0, gridD / 2);
      }
      for (let j = 0; j <= divZ; j++) {
        const z = -gridD / 2 + (j / divZ) * gridD;
        verts.push(-gridW / 2, 0, z, gridW / 2, 0, z);
      }

      const gridGeo = new THREE.BufferGeometry();
      gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      const gridMat = new THREE.LineBasicMaterial({
        color: 0xd94832,
        transparent: true,
        opacity: 0.13,
      });
      const grid = new THREE.LineSegments(gridGeo, gridMat);
      grid.position.y = -0.8;
      scene.add(grid);

      // Subtle anchor crosshairs & convergence dots at module boundaries
      const dotPos: number[] = [];
      const dotPhases: number[] = [];
      for (let x = -6; x <= 6; x += 3) {
        for (let z = -4; z <= 4; z += 2) {
          dotPos.push(x, -0.78, z);
          dotPhases.push((x + 6) * 0.35 + (z + 4) * 0.45);
        }
      }
      const dotGeo = new THREE.BufferGeometry();
      dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPos, 3));
      dotGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(dotPhases, 1));
      const dotUniforms = {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      };
      const dotMat = new THREE.ShaderMaterial({
        uniforms: dotUniforms,
        vertexShader: /* glsl */ `
          attribute float aPhase;
          uniform float uPixelRatio;
          varying float vPhase;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp(18.0 * uPixelRatio * (8.0 / -mv.z), 10.0, 26.0);
            vPhase = aPhase;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          varying float vPhase;
          void main() {
            vec2 c = gl_PointCoord - vec2(0.5);
            float d = length(c);
            if (d > 0.5) discard;
            float dotCore = smoothstep(0.14, 0.06, d);
            float pulse = fract(uTime * 0.28 + vPhase * 0.22);
            float ring = smoothstep(0.05, 0.01, abs(d - (0.14 + pulse * 0.3))) * (1.0 - pulse);
            vec3 col = vec3(0.85, 0.24, 0.20);
            gl_FragColor = vec4(col, max(dotCore * 0.55, ring * 0.42));
          }
        `,
        transparent: true,
        depthWrite: false,
      });
      scene.add(new THREE.Points(dotGeo, dotMat));

      tickUpdate = (elapsed) => {
        dotUniforms.uTime.value = elapsed;
        grid.rotation.y = Math.sin(elapsed * 0.14) * 0.05;
      };
    } else {
      // Contact section: Multi-region HA/DR curved routing arcs + failover signal pulses
      camera.position.set(0, 0.5, 8.6);
      camera.lookAt(0, 0, 0);

      const regionPts = [
        new THREE.Vector3(-5.8, -0.8, -1.2),
        new THREE.Vector3(-2.6, 1.25, -0.6),
        new THREE.Vector3(-0.2, -0.6, 0.4),
        new THREE.Vector3(2.8, 1.45, -0.8),
        new THREE.Vector3(5.6, -0.5, -1.1),
      ];

      const arcPairs: Array<[number, number]> = [
        [0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [0, 3], [1, 4],
      ];

      const curves: THREE.CatmullRomCurve3[] = [];
      const lineVerts: number[] = [];
      arcPairs.forEach(([aIdx, bIdx], idx) => {
        const a = regionPts[aIdx];
        const b = regionPts[bIdx];
        const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
        mid.y += 1.2 + (idx % 3) * 0.45;
        mid.z += 0.5;
        const c = new THREE.CatmullRomCurve3([a, mid, b]);
        curves.push(c);
        const pts = c.getPoints(32);
        for (let i = 0; i < pts.length - 1; i++) {
          lineVerts.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
        }
      });

      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xffe4b8,
        transparent: true,
        opacity: 0.28,
      });
      scene.add(new THREE.LineSegments(lineGeo, lineMat));

      // Region anchor pulse rings
      const rArr = new Float32Array(regionPts.length * 3);
      const rPhase = new Float32Array(regionPts.length);
      regionPts.forEach((p, i) => {
        rArr[i * 3 + 0] = p.x;
        rArr[i * 3 + 1] = p.y;
        rArr[i * 3 + 2] = p.z;
        rPhase[i] = i * 0.72;
      });
      const rGeo = new THREE.BufferGeometry();
      rGeo.setAttribute('position', new THREE.BufferAttribute(rArr, 3));
      rGeo.setAttribute('aPhase', new THREE.BufferAttribute(rPhase, 1));
      const rUniforms = { uTime: { value: 0 }, uPixelRatio: { value: dpr } };
      const rMat = new THREE.ShaderMaterial({
        uniforms: rUniforms,
        vertexShader: /* glsl */ `
          attribute float aPhase;
          uniform float uPixelRatio;
          varying float vPhase;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp(34.0 * uPixelRatio * (8.0 / -mv.z), 18.0, 52.0);
            vPhase = aPhase;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          varying float vPhase;
          void main() {
            vec2 c = gl_PointCoord - vec2(0.5);
            float d = length(c);
            if (d > 0.5) discard;
            float core = smoothstep(0.11, 0.05, d);
            float pulse = fract(uTime * 0.35 + vPhase * 0.25);
            float ring = smoothstep(0.035, 0.006, abs(d - (0.14 + pulse * 0.32))) * (1.0 - pulse);
            gl_FragColor = vec4(1.0, 0.89, 0.68, max(core * 0.9, ring * 0.65));
          }
        `,
        transparent: true,
        depthWrite: false,
      });
      scene.add(new THREE.Points(rGeo, rMat));

      // Signal packets flying across failover arcs
      const pktCount = curves.length * 2;
      const pktArr = new Float32Array(pktCount * 3);
      const pktGeo = new THREE.BufferGeometry();
      pktGeo.setAttribute('position', new THREE.BufferAttribute(pktArr, 3));
      const pktMat = new THREE.ShaderMaterial({
        uniforms: { uPixelRatio: { value: dpr } },
        vertexShader: /* glsl */ `
          uniform float uPixelRatio;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = clamp(11.0 * uPixelRatio * (8.0 / -mv.z), 5.0, 15.0);
          }
        `,
        fragmentShader: /* glsl */ `
          void main() {
            vec2 c = gl_PointCoord - vec2(0.5);
            float d = length(c);
            if (d > 0.5) discard;
            float glow = smoothstep(0.5, 0.05, d);
            gl_FragColor = vec4(1.0, 0.92, 0.74, glow * 0.92);
          }
        `,
        transparent: true,
        depthWrite: false,
      });
      scene.add(new THREE.Points(pktGeo, pktMat));

      const tmp = new THREE.Vector3();
      tickUpdate = (elapsed) => {
        rUniforms.uTime.value = elapsed;
        const attr = pktGeo.attributes.position as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;
        for (let i = 0; i < pktCount; i++) {
          const curveIdx = i % curves.length;
          const speed = 0.16 + (i % 4) * 0.03;
          const t = (elapsed * speed + i * 0.31) % 1;
          curves[curveIdx].getPointAt(t, tmp);
          arr[i * 3 + 0] = tmp.x;
          arr[i * 3 + 1] = tmp.y;
          arr[i * 3 + 2] = tmp.z;
        }
        attr.needsUpdate = true;
      };
    }

    const handleResize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = false;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.02 }
    );
    visObserver.observe(container);

    let frameId = 0;
    let cancelled = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = () => {
      if (cancelled) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (isVisible) {
        elapsed += dt;
        tickUpdate(elapsed, dt);
        renderer.render(scene, camera);
      }
      if (reduced) return;
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => { frameId = id; }, () => cancelled);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tickUpdate(0.4, 0.016);
    renderer.render(scene, camera);
    if (!reduced) {
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => { frameId = id; }, () => cancelled);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      visObserver.disconnect();
      disposeObjectTree(scene);
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [mode]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
