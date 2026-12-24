import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  detectSoftwareGl,
  disposeObjectTree,
  prefersReducedMotion,
  scheduleAfterDraw,
} from './webglUtils';

interface HeroOrbitalSceneProps {
  activeStageIndex: number;
  isDark: boolean;
}

// Warm architectural palette per delivery stage — strictly NO blue, NO green, NO pure black
const STAGE_COLOR_TARGETS = [
  { primary: '#FF4D2E', secondary: '#F59E0B', accent: '#B81D52' }, // Commit: Coral / Amber / Crimson
  { primary: '#D97706', secondary: '#FF6A3D', accent: '#9E1B47' }, // Build: Amber / Tangerine / Wine
  { primary: '#D91B5C', secondary: '#FF5A36', accent: '#F59E0B' }, // Scan: Crimson / Coral / Amber
  { primary: '#C94426', secondary: '#F59E0B', accent: '#8E1A43' }, // Provision: Terracotta / Gold / Plum
  { primary: '#FF5A33', secondary: '#FBBF24', accent: '#C91E56' }, // Deploy: Tangerine / Honey / Crimson
  { primary: '#D93B6B', secondary: '#FF9A3C', accent: '#9E2A48' }, // Observe: Rose / Amber / Burgundy
];

interface CloudNode {
  pos: THREE.Vector3;
  tier: number; // 0 = Edge/Ingress, 1 = K8s/CI-CD Mesh, 2 = State/AMI/DR
  phase: number;
}

const _targetPrimary = new THREE.Color();
const _targetSecondary = new THREE.Color();
const _targetAccent = new THREE.Color();

/**
 * DevOps & Multi-Cloud Infrastructure Topology built in Three.js:
 * - Sweeping tilted VPC/AZ perspective coordinate grid
 * - Layered 3-tier distributed routing graph (Ingress -> K8s/CI-CD Mesh -> State/AMI/DR)
 * - Live telemetry packets traveling along curved Catmull-Rom service-mesh arcs
 * - Flat GLSL readiness-probe pulse rings at cluster junction anchors
 * ZERO spinning geometric solids (no cubes, octahedra, or metallic torus rings).
 */
export function HeroOrbitalScene({ activeStageIndex, isDark }: HeroOrbitalSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef(activeStageIndex);
  const darkRef = useRef(isDark);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  stageRef.current = activeStageIndex;
  darkRef.current = isDark;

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
    renderer.toneMappingExposure = 1.02;
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(1.2, 2.35, 7.6);
    camera.lookAt(1.6, -0.1, 0);

    const root = new THREE.Group();
    root.position.set(1.85, -0.05, 0);
    root.rotation.y = -0.24;
    root.rotation.x = 0.08;
    scene.add(root);

    // 1. Perspective Multi-AZ Infrastructure Blueprint Grid (faded cleanly at edges via vertex alpha shader)
    const gridW = 14;
    const gridD = 10;
    const divX = 24;
    const divZ = 18;
    const gridVerts: number[] = [];

    for (let i = 0; i <= divX; i++) {
      const x = -gridW / 2 + (i / divX) * gridW;
      for (let j = 0; j < divZ; j++) {
        const z0 = -gridD / 2 + (j / divZ) * gridD;
        const z1 = -gridD / 2 + ((j + 1) / divZ) * gridD;
        gridVerts.push(x, -1.7, z0, x, -1.7, z1);
      }
    }
    for (let j = 0; j <= divZ; j++) {
      const z = -gridD / 2 + (j / divZ) * gridD;
      for (let i = 0; i < divX; i++) {
        const x0 = -gridW / 2 + (i / divX) * gridW;
        const x1 = -gridW / 2 + ((i + 1) / divX) * gridW;
        gridVerts.push(x0, -1.7, z, x1, -1.7, z);
      }
    }

    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridVerts, 3));
    const gridUniforms = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(STAGE_COLOR_TARGETS[0].accent) },
      uDark: { value: darkRef.current ? 1 : 0 },
    };
    const gridMat = new THREE.ShaderMaterial({
      uniforms: gridUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vPos;
        varying float vWave;
        void main() {
          vec3 p = position;
          float w = sin(p.x * 0.42 + uTime * 0.55) * 0.16 + cos(p.z * 0.48 - uTime * 0.42) * 0.14;
          p.y += w;
          vPos = p;
          vWave = w;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uDark;
        varying vec3 vPos;
        varying float vWave;
        void main() {
          float fadeX = smoothstep(-6.8, -2.5, vPos.x) * smoothstep(7.2, 3.2, vPos.x);
          float fadeZ = smoothstep(-5.0, -1.8, vPos.z) * smoothstep(5.0, 2.2, vPos.z);
          float alphaBase = mix(0.2, 0.28, uDark);
          float alpha = fadeX * fadeZ * (alphaBase + vWave * 0.12);
          gl_FragColor = vec4(uColor, clamp(alpha, 0.0, 0.45));
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    root.add(new THREE.LineSegments(gridGeo, gridMat));

    // Subtle elevation crosshair ticks at major subnet intersections
    const tickVerts: number[] = [];
    for (let x = -4; x <= 4; x += 2) {
      for (let z = -3; z <= 3; z += 2) {
        const s = 0.14;
        tickVerts.push(x - s, -1.68, z, x + s, -1.68, z, x, -1.68, z - s, x, -1.68, z + s);
      }
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickVerts, 3));
    const tickMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(STAGE_COLOR_TARGETS[0].primary),
      transparent: true,
      opacity: darkRef.current ? 0.42 : 0.34,
    });
    root.add(new THREE.LineSegments(tickGeo, tickMat));

    // 2. Three-tier Multi-Cloud / Kubernetes / DR Architecture Node Graph
    const nodes: CloudNode[] = [
      // Tier 0: Cloud Ingress / Edge Gateways (AWS, Azure, GCP)
      { pos: new THREE.Vector3(-2.6, 1.35, -0.4), tier: 0, phase: 0.2 },
      { pos: new THREE.Vector3(-1.3, 1.75, 1.1), tier: 0, phase: 1.4 },
      { pos: new THREE.Vector3(-2.1, 1.15, -2.0), tier: 0, phase: 2.6 },
      // Tier 1: Kubernetes Cluster & CI/CD Orchestration Plane
      { pos: new THREE.Vector3(-0.3, 0.35, -1.6), tier: 1, phase: 0.7 },
      { pos: new THREE.Vector3(0.45, 0.72, 0.0), tier: 1, phase: 1.8 },
      { pos: new THREE.Vector3(0.85, 0.25, 1.55), tier: 1, phase: 2.9 },
      { pos: new THREE.Vector3(1.9, 0.85, -1.05), tier: 1, phase: 3.7 },
      { pos: new THREE.Vector3(2.2, 0.42, 0.65), tier: 1, phase: 4.5 },
      { pos: new THREE.Vector3(0.15, 0.05, 2.35), tier: 1, phase: 5.2 },
      // Tier 2: Terraform State, Golden AMIs, Multi-Region DR Targets
      { pos: new THREE.Vector3(3.3, -0.6, -1.45), tier: 2, phase: 0.9 },
      { pos: new THREE.Vector3(3.65, -0.42, 0.25), tier: 2, phase: 2.1 },
      { pos: new THREE.Vector3(2.75, -0.82, 1.95), tier: 2, phase: 3.4 },
      { pos: new THREE.Vector3(1.35, -1.02, -2.15), tier: 2, phase: 4.8 },
    ];

    // Faint vertical drop-lines anchoring every cluster node cleanly down onto the VPC grid
    const dropVerts: number[] = [];
    nodes.forEach((n) => {
      dropVerts.push(n.pos.x, n.pos.y, n.pos.z, n.pos.x, -1.68, n.pos.z);
    });
    const dropGeo = new THREE.BufferGeometry();
    dropGeo.setAttribute('position', new THREE.Float32BufferAttribute(dropVerts, 3));
    const dropMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(STAGE_COLOR_TARGETS[0].accent),
      transparent: true,
      opacity: darkRef.current ? 0.26 : 0.22,
    });
    root.add(new THREE.LineSegments(dropGeo, dropMat));

    // Directed service-mesh & pipeline routing edges (curved arcs connecting tiers)
    const edgePairs: Array<[number, number]> = [
      [0, 3], [0, 4], [1, 4], [1, 5], [1, 8], [2, 3], [2, 6],
      [3, 4], [3, 6], [4, 5], [4, 6], [4, 7], [5, 7], [5, 8], [6, 7],
      [3, 12], [6, 9], [6, 10], [7, 10], [7, 11], [5, 11], [8, 11],
      [9, 10], [10, 11], [12, 9],
    ];

    const curves: THREE.CatmullRomCurve3[] = [];
    const arcVerts: number[] = [];
    const curveSegs = 28;

    edgePairs.forEach(([aIdx, bIdx], idx) => {
      const a = nodes[aIdx].pos;
      const b = nodes[bIdx].pos;
      const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
      mid.y += 0.36 + (idx % 3) * 0.18;
      const curve = new THREE.CatmullRomCurve3([a, mid, b]);
      curves.push(curve);

      const pts = curve.getPoints(curveSegs);
      for (let i = 0; i < pts.length - 1; i++) {
        arcVerts.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
      }
    });

    const arcGeo = new THREE.BufferGeometry();
    arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(arcVerts, 3));
    const arcMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(STAGE_COLOR_TARGETS[0].primary),
      transparent: true,
      opacity: darkRef.current ? 0.5 : 0.42,
    });
    root.add(new THREE.LineSegments(arcGeo, arcMat));

    // 3. Flat GLSL Readiness-Probe Pulse Rings & Crisp Junction Nodes (NO solid 3D meshes!)
    const nodePositions = new Float32Array(nodes.length * 3);
    const nodeTiers = new Float32Array(nodes.length);
    const nodePhases = new Float32Array(nodes.length);
    nodes.forEach((n, i) => {
      nodePositions[i * 3 + 0] = n.pos.x;
      nodePositions[i * 3 + 1] = n.pos.y;
      nodePositions[i * 3 + 2] = n.pos.z;
      nodeTiers[i] = n.tier;
      nodePhases[i] = n.phase;
    });

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodeGeo.setAttribute('aTier', new THREE.BufferAttribute(nodeTiers, 1));
    nodeGeo.setAttribute('aPhase', new THREE.BufferAttribute(nodePhases, 1));

    const nodeUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uPrimary: { value: new THREE.Color(STAGE_COLOR_TARGETS[0].primary) },
      uSecondary: { value: new THREE.Color(STAGE_COLOR_TARGETS[0].secondary) },
      uAccent: { value: new THREE.Color(STAGE_COLOR_TARGETS[0].accent) },
      uDark: { value: darkRef.current ? 1 : 0 },
    };

    const nodeMat = new THREE.ShaderMaterial({
      uniforms: nodeUniforms,
      vertexShader: /* glsl */ `
        attribute float aTier;
        attribute float aPhase;
        uniform float uPixelRatio;
        varying float vTier;
        varying float vPhase;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          float baseSize = aTier < 0.5 ? 26.0 : (aTier < 1.5 ? 30.0 : 24.0);
          gl_PointSize = clamp(baseSize * uPixelRatio * (7.5 / -mv.z), 16.0, 48.0);
          vTier = aTier;
          vPhase = aPhase;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        uniform vec3 uAccent;
        uniform float uDark;
        varying float vTier;
        varying float vPhase;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;

          vec3 col = vTier < 0.5 ? uSecondary : (vTier < 1.5 ? uPrimary : uAccent);
          if (uDark > 0.5) col = mix(col, vec3(1.0, 0.88, 0.68), 0.25);

          // Crisp central node dot + crisp architectural perimeter ring + radar pulse
          float centerDot = smoothstep(0.11, 0.065, d);
          float staticRing = smoothstep(0.03, 0.008, abs(d - 0.22));
          float pulseT = fract(uTime * 0.42 + vPhase * 0.19);
          float pulseRing = smoothstep(0.035, 0.005, abs(d - (0.16 + pulseT * 0.32))) * (1.0 - pulseT);

          float alpha = max(centerDot, max(staticRing * 0.62, pulseRing * 0.72));
          gl_FragColor = vec4(col, alpha * mix(0.88, 0.96, uDark));
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    root.add(new THREE.Points(nodeGeo, nodeMat));

    // 4. Live Telemetry / CI-CD Packets traveling smoothly along every exact curve
    const packetsPerEdge = 2;
    const packetCount = curves.length * packetsPerEdge;
    const packetPositions = new Float32Array(packetCount * 3);
    const packetTints = new Float32Array(packetCount);
    const packetMeta = Array.from({ length: packetCount }, (_, idx) => ({
      curveIdx: idx % curves.length,
      speed: 0.14 + ((idx * 17) % 7) * 0.028,
      offset: (idx * 0.37) % 1,
    }));
    packetMeta.forEach((_, idx) => {
      packetTints[idx] = (idx % 3) * 0.5;
    });

    const packetGeo = new THREE.BufferGeometry();
    packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3));
    packetGeo.setAttribute('aTint', new THREE.BufferAttribute(packetTints, 1));

    const packetUniforms = {
      uPixelRatio: { value: dpr },
      uPrimary: { value: new THREE.Color(STAGE_COLOR_TARGETS[0].primary) },
      uSecondary: { value: new THREE.Color(STAGE_COLOR_TARGETS[0].secondary) },
      uDark: { value: darkRef.current ? 1 : 0 },
    };

    const packetMat = new THREE.ShaderMaterial({
      uniforms: packetUniforms,
      vertexShader: /* glsl */ `
        attribute float aTint;
        uniform float uPixelRatio;
        varying float vTint;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(10.5 * uPixelRatio * (7.5 / -mv.z), 5.0, 16.0);
          vTint = aTint;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        uniform float uDark;
        varying float vTint;
        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float glow = smoothstep(0.5, 0.05, d);
          vec3 col = mix(uPrimary, uSecondary, vTint);
          if (uDark > 0.5) col = mix(col, vec3(1.0, 0.92, 0.78), 0.35);
          gl_FragColor = vec4(col, glow * mix(0.86, 0.96, uDark));
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    root.add(new THREE.Points(packetGeo, packetMat));

    const _tempVec = new THREE.Vector3();

    const handleResize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      const aspect = w / h;
      camera.aspect = aspect;
      if (aspect < 0.85) {
        camera.position.set(0.15, 2.35, 9.6);
        root.position.set(0.25, -0.35, 0);
        root.scale.setScalar(0.8);
      } else {
        camera.position.set(1.05, 2.25, 7.6);
        root.position.set(1.85, 0.05, 0);
        root.scale.setScalar(1.04);
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerRef.current.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.targetY = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);

    let frameId = 0;
    let cancelled = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const updateScene = (dt: number) => {
      elapsed += dt;
      const ptr = pointerRef.current;
      ptr.x = THREE.MathUtils.damp(ptr.x, ptr.targetX, 2.6, dt);
      ptr.y = THREE.MathUtils.damp(ptr.y, ptr.targetY, 2.6, dt);

      const palette = STAGE_COLOR_TARGETS[stageRef.current % STAGE_COLOR_TARGETS.length];
      _targetPrimary.set(palette.primary);
      _targetSecondary.set(palette.secondary);
      _targetAccent.set(palette.accent);

      const lerpRate = Math.min(1, dt * 3.0);
      const darkVal = THREE.MathUtils.damp(nodeUniforms.uDark.value, darkRef.current ? 1 : 0, 4.0, dt);

      gridUniforms.uTime.value = elapsed;
      gridUniforms.uColor.value.lerp(_targetAccent, lerpRate);
      gridUniforms.uDark.value = darkVal;

      tickMat.color.lerp(_targetPrimary, lerpRate);
      tickMat.opacity = darkRef.current ? 0.42 : 0.34;
      dropMat.color.lerp(_targetAccent, lerpRate);
      dropMat.opacity = darkRef.current ? 0.28 : 0.22;
      arcMat.color.lerp(_targetPrimary, lerpRate);
      arcMat.opacity = darkRef.current ? 0.54 : 0.42;

      nodeUniforms.uTime.value = elapsed;
      nodeUniforms.uPrimary.value.lerp(_targetPrimary, lerpRate);
      nodeUniforms.uSecondary.value.lerp(_targetSecondary, lerpRate);
      nodeUniforms.uAccent.value.lerp(_targetAccent, lerpRate);
      nodeUniforms.uDark.value = darkVal;

      packetUniforms.uPrimary.value.lerp(_targetPrimary, lerpRate);
      packetUniforms.uSecondary.value.lerp(_targetSecondary, lerpRate);
      packetUniforms.uDark.value = darkVal;

      // Subtle architectural blueprint parallax tilt from pointer + stage angle
      const stageAngle = -0.24 + (stageRef.current - 2.5) * 0.025;
      root.rotation.y = THREE.MathUtils.damp(root.rotation.y, stageAngle + ptr.x * 0.14, 2.4, dt);
      root.rotation.x = THREE.MathUtils.damp(root.rotation.x, 0.08 - ptr.y * 0.07, 2.4, dt);

      // Update live telemetry packets gliding along each curve
      const posAttr = packetGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < packetMeta.length; i++) {
        const meta = packetMeta[i];
        const t = (meta.offset + elapsed * meta.speed) % 1;
        curves[meta.curveIdx].getPointAt(t, _tempVec);
        arr[i * 3 + 0] = _tempVec.x;
        arr[i * 3 + 1] = _tempVec.y;
        arr[i * 3 + 2] = _tempVec.z;
      }
      posAttr.needsUpdate = true;
    };

    const tick = () => {
      if (cancelled) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (isVisible) {
        updateScene(dt);
        renderer.render(scene, camera);
      }
      if (reduced) return;
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => { frameId = id; }, () => cancelled);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    updateScene(0.016);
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
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      disposeObjectTree(scene);
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
