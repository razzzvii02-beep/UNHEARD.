import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { geoEquirectangular, geoOrthographic, geoPath, type GeoPermissibleObjects } from 'd3-geo';
import * as topojson from 'topojson-client';
import countriesAtlas from 'world-atlas/countries-110m.json';
import type { CommunityRecord } from '../types/atlas';
import { latLngToVector3Tuple, vector3ToLatLng } from '../utils/atlasLogic';

const GLOBE_RADIUS = 1.45;

export interface GlobeCameraTarget {
  lat: number;
  lng: number;
  distance: number;
  nonce: number;
}

interface Globe3DProps {
  variant: 'hero' | 'explorer';
  communities: CommunityRecord[];
  visibleCommunityIds?: Set<string>;
  selectedCommunityId?: string | null;
  flyToTarget?: GlobeCameraTarget | null;
  autoRotate: boolean;
  showBorders: boolean;
  zoomDeltaSignal?: { delta: number; nonce: number } | null;
  onSelectCommunity: (communityId: string) => void;
  onSelectAntarctica?: () => void;
  onCameraCoordsChange?: (coords: { lat: number; lng: number }) => void;
}

interface MarkerMeta {
  id: string;
  pos: THREE.Vector3;
  normal: THREE.Vector3;
  quat: THREE.Quaternion;
  verified: boolean;
  label: string;
  location: string;
  isAntarctica: boolean;
  visible: boolean;
}

const _scratchDir = new THREE.Vector3();
const _scratchTargetPos = new THREE.Vector3();
const _scratchPos = new THREE.Vector3();
const _scratchScale = new THREE.Vector3();
const _scratchMat4 = new THREE.Matrix4();
const _scratchUp = new THREE.Vector3(0, 1, 0);
const _mouseVec = new THREE.Vector2();

const _colPin = new THREE.Color(0xffffff); // Uniform crisp white for every pin on the globe

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

let cachedEarthTextures: {
  albedoCanvas: HTMLCanvasElement;
  cloudCanvas: HTMLCanvasElement;
} | null = null;

function buildEarthTextures(): {
  albedoCanvas: HTMLCanvasElement;
  cloudCanvas: HTMLCanvasElement;
} {
  if (cachedEarthTextures) return cachedEarthTextures;

  const width = 2048;
  const height = 1024;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const ctx = albedoCanvas.getContext('2d')!;

  // Deep natural ocean blue gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0.0, '#173652');
  oceanGrad.addColorStop(0.2, '#0f2740');
  oceanGrad.addColorStop(0.5, '#133554');
  oceanGrad.addColorStop(0.8, '#0f2740');
  oceanGrad.addColorStop(1.0, '#183854');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  const topo = countriesAtlas as unknown as Parameters<typeof topojson.feature>[0];
  const countriesObj = (countriesAtlas as unknown as {
    objects: { countries: Parameters<typeof topojson.feature>[1] };
  }).objects.countries;
  const countriesGeo = topojson.feature(topo, countriesObj);

  const projection = geoEquirectangular()
    .scale(width / (2 * Math.PI))
    .translate([width / 2, height / 2]);
  const pathGen = geoPath(projection, ctx);

  // Coastal turquoise shelf glow
  ctx.save();
  ctx.beginPath();
  pathGen(countriesGeo as unknown as GeoPermissibleObjects);
  ctx.lineWidth = 10;
  ctx.strokeStyle = 'rgba(56, 130, 175, 0.35)';
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(92, 178, 212, 0.25)';
  ctx.stroke();
  ctx.restore();

  // Natural green / forest / arid / polar landmass terrain
  const landGrad = ctx.createLinearGradient(0, 0, 0, height);
  landGrad.addColorStop(0.0, '#e8f1f2');   // Arctic ice
  landGrad.addColorStop(0.14, '#506f58');  // Subarctic boreal
  landGrad.addColorStop(0.28, '#3b5c43');  // Temperate green forest
  landGrad.addColorStop(0.42, '#7d7552');  // Subtropical desert/steppe
  landGrad.addColorStop(0.52, '#2d5339');  // Equatorial lush rainforest
  landGrad.addColorStop(0.66, '#6e6d4d');  // Southern savanna
  landGrad.addColorStop(0.80, '#44634c');  // Southern temperate green
  landGrad.addColorStop(0.90, '#dde8ea');  // Antarctic ice
  landGrad.addColorStop(1.0, '#edf4f5');

  ctx.save();
  ctx.beginPath();
  pathGen(countriesGeo as unknown as GeoPermissibleObjects);
  ctx.fillStyle = landGrad;
  ctx.fill();

  // Organic botanical & topographic variation
  ctx.clip();
  for (let i = 0; i < 64; i++) {
    const rx = (i * 7919) % width;
    const ry = (i * 3571) % height;
    const rad = 45 + (i % 80);
    const g = ctx.createRadialGradient(rx, ry, 4, rx, ry, rad);
    g.addColorStop(0, i % 2 === 0 ? 'rgba(138, 176, 128, 0.16)' : 'rgba(26, 48, 32, 0.18)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(rx - rad, ry - rad, rad * 2, rad * 2);
  }
  ctx.restore();

  // Crisp natural coastline
  ctx.save();
  ctx.beginPath();
  pathGen(countriesGeo as unknown as GeoPermissibleObjects);
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = 'rgba(210, 232, 238, 0.45)';
  ctx.stroke();
  ctx.restore();

  // Faint ocean graticule lines
  ctx.save();
  ctx.strokeStyle = 'rgba(148, 206, 235, 0.08)';
  ctx.lineWidth = 0.7;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  ctx.restore();

  // Translucent atmospheric cloud layer
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = 1024;
  cloudCanvas.height = 512;
  const cCtx = cloudCanvas.getContext('2d')!;
  cCtx.clearRect(0, 0, 1024, 512);
  for (let i = 0; i < 80; i++) {
    const cx = (i * 4999) % 1024;
    const cy = 40 + ((i * 2311) % 432);
    const rx = 38 + (i % 75);
    const ry = 10 + (i % 20);
    const cg = cCtx.createRadialGradient(cx, cy, 2, cx, cy, rx);
    cg.addColorStop(0, 'rgba(240, 248, 255, 0.2)');
    cg.addColorStop(1, 'rgba(240, 248, 255, 0)');
    cCtx.save();
    cCtx.translate(cx, cy);
    cCtx.scale(1, ry / rx);
    cCtx.fillStyle = cg;
    cCtx.beginPath();
    cCtx.arc(0, 0, rx, 0, Math.PI * 2);
    cCtx.fill();
    cCtx.restore();
  }

  cachedEarthTextures = { albedoCanvas, cloudCanvas };
  return cachedEarthTextures;
}

function buildBorderLineSegments(radius: number): THREE.LineSegments {
  const topo = countriesAtlas as unknown as Parameters<typeof topojson.mesh>[0];
  const countriesObj = (countriesAtlas as unknown as {
    objects: { countries: Parameters<typeof topojson.mesh>[1] };
  }).objects.countries;
  const mesh = topojson.mesh(topo, countriesObj);

  const vertices: number[] = [];
  for (const line of mesh.coordinates) {
    for (let i = 0; i < line.length - 1; i++) {
      const [lng1, lat1] = line[i];
      const [lng2, lat2] = line[i + 1];
      const [x1, y1, z1] = latLngToVector3Tuple(lat1, lng1, radius);
      const [x2, y2, z2] = latLngToVector3Tuple(lat2, lng2, radius);
      vertices.push(x1, y1, z1, x2, y2, z2);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  const mat = new THREE.LineBasicMaterial({
    color: 0xcbe2ea,
    transparent: true,
    opacity: 0.36,
  });
  return new THREE.LineSegments(geom, mat);
}

export const Globe3D: React.FC<Globe3DProps> = ({
  variant,
  communities,
  visibleCommunityIds,
  selectedCommunityId,
  flyToTarget,
  autoRotate,
  showBorders,
  zoomDeltaSignal,
  onSelectCommunity,
  onSelectAntarctica,
  onCameraCoordsChange,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const [hoverInfo, setHoverInfo] = useState<{
    x: number;
    y: number;
    label: string;
    location: string;
  } | null>(null);

  const callbacksRef = useRef({
    onSelectCommunity,
    onSelectAntarctica,
    onCameraCoordsChange,
  });
  callbacksRef.current = {
    onSelectCommunity,
    onSelectAntarctica,
    onCameraCoordsChange,
  };

  const stateRef = useRef({
    autoRotate,
    showBorders,
    selectedCommunityId: selectedCommunityId ?? null,
    visibleIds: visibleCommunityIds ?? null,
  });
  stateRef.current = {
    autoRotate,
    showBorders,
    selectedCommunityId: selectedCommunityId ?? null,
    visibleIds: visibleCommunityIds ?? null,
  };

  const sceneRefs = useRef<{
    bordersLine: THREE.LineSegments | null;
    flyGoal: THREE.Vector3 | null;
    requestRender: (() => void) | null;
    camera: THREE.PerspectiveCamera | null;
    controls: OrbitControls | null;
  }>({
    bordersLine: null,
    flyGoal: null,
    requestRender: null,
    camera: null,
    controls: null,
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.shadowMap.enabled = false;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    const isNarrow = width < 640;
    const initialLat = variant === 'hero' ? 18 : 20;
    const initialLng = variant === 'hero' ? 35 : 22;
    const initialDist = variant === 'hero' ? (isNarrow ? 4.65 : 3.55) : isNarrow ? 4.5 : 3.65;
    const [cx, cy, cz] = latLngToVector3Tuple(initialLat, initialLng, initialDist);
    camera.position.set(cx, cy, cz);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.05;
    controls.maxDistance = 6.2;
    controls.rotateSpeed = 0.65;
    controls.zoomSpeed = 0.8;
    if (variant === 'hero') {
      controls.target.set(isNarrow ? 0 : -0.54, 0, 0);
    }

    // Clean, even matte natural illumination (no studio RoomEnvironment or specular glare)
    const ambientLight = new THREE.AmbientLight(0xfffeec, 1.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xfffeec, 0.75);
    dirLight.position.set(5, 3, 4);
    scene.add(dirLight);

    // Subtle matte starfield
    const starCount = 700;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const u = ((i * 9301 + 49297) % 233280) / 233280;
      const v = ((i * 7919 + 12347) % 233280) / 233280;
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = 18 + (i % 20);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.cos(phi);
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0xfffeec,
      transparent: true,
      opacity: 0.38,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeom, starMat);
    scene.add(stars);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const { albedoCanvas, cloudCanvas } = buildEarthTextures();
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const albedoTex = new THREE.CanvasTexture(albedoCanvas);
    albedoTex.colorSpace = THREE.SRGBColorSpace;
    albedoTex.anisotropy = maxAniso;

    const cloudTex = new THREE.CanvasTexture(cloudCanvas);
    cloudTex.colorSpace = THREE.SRGBColorSpace;

    const earthGeom = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 64);
    const earthMat = new THREE.MeshLambertMaterial({
      map: albedoTex,
    });
    const earthMesh = new THREE.Mesh(earthGeom, earthMat);
    globeGroup.add(earthMesh);

    const bordersLine = buildBorderLineSegments(GLOBE_RADIUS + 0.004);
    bordersLine.visible = stateRef.current.showBorders;
    globeGroup.add(bordersLine);
    sceneRefs.current.bordersLine = bordersLine;

    const cloudGeom = new THREE.SphereGeometry(GLOBE_RADIUS + 0.022, 48, 48);
    const cloudMat = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      map: cloudTex,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeom, cloudMat);
    globeGroup.add(cloudMesh);

    // Blue ozone / atmospheric rim layer
    const atmoGeom = new THREE.SphereGeometry(GLOBE_RADIUS + 0.1, 48, 48);
    const atmoMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        glowColor: { value: new THREE.Color(0x4ba3e3) },
        ozoneRim: { value: new THREE.Color(0x88d4ff) },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        uniform vec3 ozoneRim;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float rim = pow(0.68 - dot(vNormal, viewDir), 3.1);
          vec3 col = mix(glowColor, ozoneRim, 0.4);
          gl_FragColor = vec4(col, clamp(rim * 0.8, 0.0, 0.8));
        }
      `,
    });
    const atmosphere = new THREE.Mesh(atmoGeom, atmoMat);
    scene.add(atmosphere);

    // Matte instanced community beacons
    const baseRingGeom = new THREE.RingGeometry(0.011, 0.022, 18);
    baseRingGeom.rotateX(-Math.PI / 2);
    const spireGeom = new THREE.CylinderGeometry(0.003, 0.005, 0.036, 8);
    spireGeom.translate(0, 0.02, 0);
    const orbGeom = new THREE.SphereGeometry(0.014, 12, 12);
    const hitGeom = new THREE.SphereGeometry(0.052, 8, 8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    const beaconRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });
    const beaconOrbMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });
    const spireMat = new THREE.MeshBasicMaterial({
      color: 0x222222,
    });

    const totalBeacons = communities.length + 1;
    const ringInstanced = new THREE.InstancedMesh(baseRingGeom, beaconRingMat, totalBeacons);
    const spireInstanced = new THREE.InstancedMesh(spireGeom, spireMat, totalBeacons);
    const orbInstanced = new THREE.InstancedMesh(orbGeom, beaconOrbMat, totalBeacons);
    ringInstanced.frustumCulled = false;
    spireInstanced.frustumCulled = false;
    orbInstanced.frustumCulled = false;

    const markers: MarkerMeta[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    const registerBeacon = (
      id: string,
      lat: number,
      lng: number,
      verified: boolean,
      label: string,
      location: string,
      isAntarctica = false
    ) => {
      const [bx, by, bz] = latLngToVector3Tuple(lat, lng, GLOBE_RADIUS + 0.004);
      const pos = new THREE.Vector3(bx, by, bz);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(_scratchUp, normal);

      const hitMesh = new THREE.Mesh(hitGeom, hitMat);
      hitMesh.position.copy(pos).addScaledVector(normal, 0.028);
      hitMesh.layers.set(1);
      hitMesh.userData = { markerId: id, isAntarctica };
      globeGroup.add(hitMesh);
      hitMeshes.push(hitMesh);

      markers.push({
        id,
        pos,
        normal,
        quat,
        verified,
        label,
        location,
        isAntarctica,
        visible: true,
      });
    };

    for (const c of communities) {
      registerBeacon(c.id, c.lat, c.lng, c.verified, c.name, c.locationLabel, false);
    }
    registerBeacon(
      'antarctica',
      -78,
      15,
      false,
      'Antarctica',
      'No permanent Indigenous population',
      true
    );

    globeGroup.add(ringInstanced, spireInstanced, orbInstanced);
    sceneRefs.current.camera = camera;
    sceneRefs.current.controls = controls;

    let lastVisRef: Set<string> | null = null;
    let lastSelRef: string | null = '__init__';
    const syncMarkerVisuals = (force = false) => {
      const { visibleIds, selectedCommunityId: selId } = stateRef.current;
      if (!force && visibleIds === lastVisRef && selId === lastSelRef) return;
      lastVisRef = visibleIds;
      lastSelRef = selId;

      for (let i = 0; i < markers.length; i++) {
        const m = markers[i];
        const isVisible = m.isAntarctica || !visibleIds || visibleIds.has(m.id);
        m.visible = isVisible;

        if (!isVisible) {
          _scratchScale.set(0, 0, 0);
          _scratchMat4.compose(m.pos, m.quat, _scratchScale);
          ringInstanced.setMatrixAt(i, _scratchMat4);
          spireInstanced.setMatrixAt(i, _scratchMat4);
          orbInstanced.setMatrixAt(i, _scratchMat4);
          continue;
        }

        const isSel = m.id === selId;
        const col = _colPin;

        _scratchPos.copy(m.pos).addScaledVector(m.normal, 0.002);
        _scratchScale.setScalar(isSel ? 1.45 : 1);
        _scratchMat4.compose(_scratchPos, m.quat, _scratchScale);
        ringInstanced.setMatrixAt(i, _scratchMat4);
        ringInstanced.setColorAt(i, col);

        _scratchScale.setScalar(1);
        _scratchMat4.compose(m.pos, m.quat, _scratchScale);
        spireInstanced.setMatrixAt(i, _scratchMat4);

        _scratchPos.copy(m.pos).addScaledVector(m.normal, 0.042);
        _scratchScale.setScalar(isSel ? 1.6 : 1.1);
        _scratchMat4.compose(_scratchPos, m.quat, _scratchScale);
        orbInstanced.setMatrixAt(i, _scratchMat4);
        orbInstanced.setColorAt(i, col);
      }

      ringInstanced.instanceMatrix.needsUpdate = true;
      spireInstanced.instanceMatrix.needsUpdate = true;
      orbInstanced.instanceMatrix.needsUpdate = true;
      if (ringInstanced.instanceColor) ringInstanced.instanceColor.needsUpdate = true;
      if (orbInstanced.instanceColor) orbInstanced.instanceColor.needsUpdate = true;
    };
    syncMarkerVisuals(true);

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let lastHoverCheck = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const getHitMarker = (clientX: number, clientY: number): MarkerMeta | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      _mouseVec.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _mouseVec.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_mouseVec, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length === 0) return null;
      const hitWorldPos = hits[0].point;
      if (hitWorldPos.distanceTo(camera.position) > camera.position.length() + 0.15) {
        return null;
      }
      const markerId = hits[0].object.userData.markerId as string;
      const found = markers.find((m) => m.id === markerId);
      if (found && found.visible) return found;
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;

      const hit = getHitMarker(e.clientX, e.clientY);
      if (hit) {
        renderer.domElement.style.cursor = 'pointer';
        const rect = container.getBoundingClientRect();
        setHoverInfo({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          label: hit.label,
          location: hit.location,
        });
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoverInfo(null);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return;

      const hit = getHitMarker(e.clientX, e.clientY);
      if (hit) {
        if (hit.isAntarctica) {
          callbacksRef.current.onSelectAntarctica?.();
        } else {
          callbacksRef.current.onSelectCommunity(hit.id);
        }
      }
    };

    const onPointerLeave = () => {
      setHoverInfo(null);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let renderBusy = false;
    let renderDirty = false;
    let lastCoordEmit = 0;

    const emitCameraCoords = () => {
      const now = performance.now();
      if (now - lastCoordEmit < 140) return;
      lastCoordEmit = now;
      _scratchDir.copy(camera.position).applyAxisAngle(_scratchUp, -globeGroup.rotation.y);
      const coords = vector3ToLatLng(_scratchDir.x, _scratchDir.y, _scratchDir.z);
      callbacksRef.current.onCameraCoordsChange?.(coords);
    };

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const stepScene = (delta: number): boolean => {
      syncMarkerVisuals();
      let keepAnimating = false;

      if (!isSoftwareGl && stateRef.current.autoRotate && !sceneRefs.current.flyGoal) {
        const speed = variant === 'hero' ? 0.065 : 0.045;
        globeGroup.rotation.y += delta * speed;
        cloudMesh.rotation.y += delta * 0.012;
        keepAnimating = true;
      }

      if (sceneRefs.current.flyGoal) {
        _scratchTargetPos
          .copy(sceneRefs.current.flyGoal)
          .applyAxisAngle(_scratchUp, globeGroup.rotation.y);

        const curDist = camera.position.length();
        const goalDist = _scratchTargetPos.length();
        _scratchDir.copy(camera.position).normalize();
        _scratchPos.copy(_scratchTargetPos).normalize();

        const dampAlpha = isSoftwareGl ? 0.72 : 1 - Math.exp(-5.5 * delta);
        _scratchDir.lerp(_scratchPos, dampAlpha).normalize();
        const nextDist = curDist + (goalDist - curDist) * dampAlpha;
        camera.position.copy(_scratchDir).multiplyScalar(nextDist);

        if (_scratchDir.distanceTo(_scratchPos) < 0.015 && Math.abs(nextDist - goalDist) < 0.03) {
          camera.position.copy(_scratchTargetPos);
          sceneRefs.current.flyGoal = null;
        } else {
          keepAnimating = true;
        }
      }

      controls.update();
      emitCameraCoords();
      return keepAnimating;
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.1, (now - lastTime) / 1000);
        lastTime = now;

        const keepGoing = stepScene(delta);
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          if (renderDirty || keepGoing) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    };

    sceneRefs.current.requestRender = requestRender;

    controls.addEventListener('start', () => {
      sceneRefs.current.flyGoal = null;
    });
    controls.addEventListener('change', () => {
      requestRender();
    });

    requestRender();

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      controls.dispose();
      albedoTex.dispose();
      cloudTex.dispose();
      earthGeom.dispose();
      earthMat.dispose();
      cloudGeom.dispose();
      cloudMat.dispose();
      atmoGeom.dispose();
      atmoMat.dispose();
      starGeom.dispose();
      starMat.dispose();
      bordersLine.geometry.dispose();
      (bordersLine.material as THREE.Material).dispose();
      baseRingGeom.dispose();
      spireGeom.dispose();
      orbGeom.dispose();
      hitGeom.dispose();
      hitMat.dispose();
      beaconRingMat.dispose();
      beaconOrbMat.dispose();
      spireMat.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant]);

  useEffect(() => {
    if (sceneRefs.current.bordersLine) {
      sceneRefs.current.bordersLine.visible = showBorders;
    }
    sceneRefs.current.requestRender?.();
  }, [showBorders, selectedCommunityId, visibleCommunityIds, autoRotate]);

  useEffect(() => {
    if (!flyToTarget) return;
    const [tx, ty, tz] = latLngToVector3Tuple(
      flyToTarget.lat,
      flyToTarget.lng,
      flyToTarget.distance
    );
    sceneRefs.current.flyGoal = new THREE.Vector3(tx, ty, tz);
    sceneRefs.current.requestRender?.();
  }, [flyToTarget]);

  useEffect(() => {
    if (!zoomDeltaSignal || !sceneRefs.current.camera) return;
    const cam = sceneRefs.current.camera;
    const currentDist = cam.position.length();
    const nextDist = THREE.MathUtils.clamp(currentDist + zoomDeltaSignal.delta, 2.05, 6.2);
    cam.position.setLength(nextDist);
    sceneRefs.current.requestRender?.();
  }, [zoomDeltaSignal]);

  if (webglFailed) {
    return (
      <FallbackOrthographicGlobe
        communities={communities}
        visibleCommunityIds={visibleCommunityIds}
        selectedCommunityId={selectedCommunityId}
        onSelectCommunity={onSelectCommunity}
      />
    );
  }

  return (
    <div className="relative h-full w-full">
      <div
        ref={mountRef}
        data-testid={variant === 'hero' ? 'hero-globe-canvas' : 'explorer-globe-canvas'}
        className="h-full w-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Earth showing Indigenous communities"
      />
      {hoverInfo && (
        <div
          className="pointer-events-none absolute z-30 max-w-[220px] rounded-md border-2 border-[#CAC426] bg-[#222222] px-3 py-2 text-xs text-[#FFFEEC] shadow-xl"
          style={{
            left: Math.min(hoverInfo.x + 14, 340),
            top: Math.max(hoverInfo.y - 12, 12),
          }}
        >
          <div className="text-sm font-bold text-[#CAC426]">{hoverInfo.label}</div>
          <div className="mt-0.5 text-[11px] text-[#FFFEEC]/80">{hoverInfo.location}</div>
        </div>
      )}
    </div>
  );
};

// Matte Obsidian Ash Orthographic fallback if WebGL is unavailable
const FallbackOrthographicGlobe: React.FC<{
  communities: CommunityRecord[];
  visibleCommunityIds?: Set<string>;
  selectedCommunityId?: string | null;
  onSelectCommunity: (id: string) => void;
}> = ({ communities, visibleCommunityIds, selectedCommunityId, onSelectCommunity }) => {
  const [rotLng, setRotLng] = useState(-25);
  const [rotLat, setRotLat] = useState(-18);

  const projection = geoOrthographic()
    .scale(215)
    .translate([260, 260])
    .rotate([rotLng, rotLat])
    .clipAngle(90);
  const pathGen = geoPath(projection);
  const topo = countriesAtlas as unknown as Parameters<typeof topojson.feature>[0];
  const countriesObj = (countriesAtlas as unknown as {
    objects: { countries: Parameters<typeof topojson.feature>[1] };
  }).objects.countries;
  const countriesGeo = topojson.feature(topo, countriesObj);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#222222] p-4">
      <svg viewBox="0 0 520 520" className="max-h-[480px] w-full max-w-[480px]">
        <circle cx="260" cy="260" r="215" fill="#122b44" stroke="#4ba3e3" strokeOpacity="0.65" strokeWidth="2.5" />
        <path
          d={pathGen(countriesGeo as unknown as GeoPermissibleObjects) || ''}
          fill="#3d6148"
          stroke="#cbe2ea"
          strokeOpacity="0.5"
          strokeWidth="0.7"
        />
        {communities
          .filter((c) => !visibleCommunityIds || visibleCommunityIds.has(c.id))
          .map((c) => {
            const pt = projection([c.lng, c.lat]);
            if (!pt) return null;
            const isSel = c.id === selectedCommunityId;
            return (
              <circle
                key={c.id}
                cx={pt[0]}
                cy={pt[1]}
                r={isSel ? 5.5 : 3.5}
                fill="#FFFFFF"
                stroke="#222222"
                strokeWidth="1.2"
                className="cursor-pointer"
                onClick={() => onSelectCommunity(c.id)}
              >
                <title>{c.name}</title>
              </circle>
            );
          })}
      </svg>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          className="rounded-md bg-[#CAC426] px-3 py-1 text-xs font-bold text-[#222222]"
          onClick={() => setRotLng((r) => r + 25)}
        >
          Rotate West
        </button>
        <button
          type="button"
          className="rounded-md bg-[#CAC426] px-3 py-1 text-xs font-bold text-[#222222]"
          onClick={() => setRotLng((r) => r - 25)}
        >
          Rotate East
        </button>
        <button
          type="button"
          className="rounded-md bg-[#CAC426] px-3 py-1 text-xs font-bold text-[#222222]"
          onClick={() => setRotLat((r) => Math.max(-60, Math.min(60, r + 15)))}
        >
          Tilt
        </button>
      </div>
    </div>
  );
};
