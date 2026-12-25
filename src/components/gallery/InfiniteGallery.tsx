"use client";

/**
 * InfiniteGallery — endless 3D image field (drag / wheel / pinch / click-to-focus).
 * Clean-room rebuild from observed behaviour: deterministic 3D cell hashing,
 * rounded-box SDF fragment shader with fog, inertial camera, focus lerp,
 * capped DPR <= 2, WebGL fallback, and full GPU resource disposal on unmount.
 */
import React, {
  Component,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export type GalleryMedia = {
  url: string;
  width: number;
  height: number;
  label?: string;
  meta?: string;
  href?: string;
};

type FocusInfo = {
  px: number;
  py: number;
  pz: number;
  scaleX: number;
  scaleY: number;
  media: GalleryMedia;
};

type CellInfo = {
  id: string;
  px: number;
  py: number;
  pz: number;
  size: number;
  imgIdx: number;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rand = (n: number) => {
  const x = Math.sin(n * 9999) * 10000;
  return x - Math.floor(x);
};

// Shared module caches with reference-counted disposal when all galleries unmount
const textureCache = new Map<string, THREE.Texture>();
const pendingTextureCallbacks = new Map<string, Array<() => void>>();
const cellCache = new Map<string, CellInfo[]>();
const loader = new THREE.TextureLoader();
let sharedGeometry: THREE.PlaneGeometry | null = null;
let activeGalleryMounts = 0;

const focusedRef: { current: { px: number; py: number; pz: number } | null } = {
  current: null,
};

function getSharedGeometry(): THREE.PlaneGeometry {
  if (!sharedGeometry) {
    sharedGeometry = new THREE.PlaneGeometry(1, 1);
  }
  return sharedGeometry;
}

function disposeSharedWebGLResources(): void {
  textureCache.forEach((tex) => tex.dispose());
  textureCache.clear();
  pendingTextureCallbacks.clear();
  cellCache.clear();
  if (sharedGeometry) {
    sharedGeometry.dispose();
    sharedGeometry = null;
  }
  focusedRef.current = null;
}

const VERT = /* glsl */ `
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`;

const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uMap;
uniform float uOpacity;
uniform float uRadius;
uniform vec2 uSize;
varying vec2 vUv;

#ifdef USE_FOG
  uniform vec3 fogColor;
  uniform float fogNear;
  uniform float fogFar;
  varying float vFogDepth;
#endif

float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  vec4 tex = texture2D(uMap, vUv);
  float shortEdge = min(uSize.x, uSize.y);
  float r = uRadius * shortEdge * 0.5;
  vec2 p = (vUv - 0.5) * uSize;
  vec2 halfSize = uSize * 0.5;
  float d = roundedBox(p, halfSize, r);
  float aa = fwidth(d);
  float mask = 1.0 - smoothstep(-aa, aa, d);
  float alpha = mask * uOpacity;
  #ifdef USE_FOG
    float fogFactor = smoothstep(fogNear, fogFar, vFogDepth);
    alpha *= 1.0 - fogFactor;
  #endif
  if (alpha < 0.001) discard;
  gl_FragColor = vec4(tex.rgb, alpha);
  #include <colorspace_fragment>
}
`;

function loadTexture(url: string, done: () => void) {
  if (textureCache.has(url)) {
    done();
    return;
  }

  const waiting = pendingTextureCallbacks.get(url);
  if (waiting) {
    waiting.push(done);
    return;
  }

  pendingTextureCallbacks.set(url, [done]);
  loader.setCrossOrigin("anonymous");
  loader.load(
    url,
    (t) => {
      if (activeGalleryMounts <= 0) {
        t.dispose();
        pendingTextureCallbacks.delete(url);
        return;
      }
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.generateMipmaps = true;
      t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
      textureCache.set(url, t);

      const callbacks = pendingTextureCallbacks.get(url) ?? [];
      pendingTextureCallbacks.delete(url);
      callbacks.forEach((cb) => cb());
    },
    undefined,
    () => {
      pendingTextureCallbacks.delete(url);
      console.warn("InfiniteGallery: failed to load", url);
    }
  );
}

function cellItems(
  cx: number,
  cy: number,
  cz: number,
  cell: number,
  density: number,
  imageSize: number
): CellInfo[] {
  const key = `${cx},${cy},${cz}|${cell}|${density}|${imageSize}`;
  const hit = cellCache.get(key);
  if (hit) return hit;

  let seed = 0;
  for (let i = 0; i < key.length; i++) {
    seed = ((seed << 5) - seed + key.charCodeAt(i)) | 0;
  }
  seed = Math.abs(seed);

  const out: CellInfo[] = [];
  for (let n = 0; n < density; n++) {
    const s = seed + 7919 * n;
    out.push({
      id: `${key}-${n}`,
      px: cx * cell + rand(s + 0) * cell,
      py: cy * cell + rand(s + 1) * cell,
      pz: cz * cell + rand(s + 2) * cell,
      size: imageSize * (0.65 + 0.7 * rand(s + 4)),
      imgIdx: Math.floor(rand(s + 5) * 1e6),
    });
  }
  cellCache.set(key, out);
  if (cellCache.size > 512) {
    const first = cellCache.keys().next().value;
    if (first !== undefined) cellCache.delete(first);
  }
  return out;
}

type Cam = { x: number; y: number; z: number };

function ImagePlane({
  info,
  media,
  camRef,
  cellSize,
  viewRange,
  imageRadius,
  onFocus,
}: {
  info: CellInfo;
  media: GalleryMedia;
  camRef: React.MutableRefObject<Cam>;
  cellSize: number;
  viewRange: number;
  imageRadius: number;
  onFocus: ((f: FocusInfo) => void) | null;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const isFocused = () => {
    const f = focusedRef.current;
    return !!f && f.px === info.px && f.py === info.py && f.pz === info.pz;
  };
  const opacity = useRef(isFocused() ? 1 : 0);
  const ready = useRef(false);

  const geometry = useMemo(() => getSharedGeometry(), []);

  const scale = useMemo(() => {
    const ar = media.width / media.height;
    return new THREE.Vector3(info.size * ar, info.size, 1);
  }, [media, info.size]);

  const uniforms = useMemo(
    () =>
      THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uMap: { value: null },
          uOpacity: { value: 0 },
          uRadius: { value: imageRadius },
          uSize: { value: new THREE.Vector2(1, 1) },
        },
      ]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    let active = true;
    loadTexture(media.url, () => {
      if (active) ready.current = true;
    });
    return () => {
      active = false;
    };
  }, [media.url]);

  // Explicit material disposal on unmount
  useEffect(() => {
    const mat = matRef.current;
    return () => {
      mat?.dispose();
    };
  }, []);

  const fadeDist = cellSize * (viewRange + 1);

  useFrame(() => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    const cam = camRef.current;
    if (!mesh || !mat || !cam) return;
    if (!mat.uniforms.uMap.value && ready.current) {
      const tex = textureCache.get(media.url);
      if (tex) {
        mat.uniforms.uMap.value = tex;
        mat.needsUpdate = true;
      }
    }
    if (!mat.uniforms.uMap.value) {
      mesh.visible = false;
      return;
    }
    const dx = info.px - cam.x;
    const dy = info.py - cam.y;
    const dz = info.pz - cam.z;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const focused = isFocused();
    opacity.current = focused
      ? 1
      : lerp(opacity.current, dist < fadeDist ? 1 : 0, 0.12);
    mat.uniforms.uOpacity.value = opacity.current;
    mat.uniforms.uRadius.value = imageRadius;
    mat.uniforms.uSize.value.set(scale.x, scale.y);
    mesh.visible = opacity.current > 0.01;
    mesh.renderOrder = focused ? 999 : 0;
    mat.depthTest = !focused;
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[info.px, info.py, info.pz]}
      scale={scale}
      visible={false}
      onClick={(e) => {
        if (!onFocus) return;
        e.stopPropagation();
        onFocus({
          px: info.px,
          py: info.py,
          pz: info.pz,
          scaleX: scale.x,
          scaleY: scale.y,
          media,
        });
      }}
    >
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        transparent
        depthWrite={false}
        fog
        side={THREE.DoubleSide}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function Cell({
  cx,
  cy,
  cz,
  images,
  cellSize,
  density,
  imageSize,
  camRef,
  viewRange,
  imageRadius,
  onFocus,
}: {
  cx: number;
  cy: number;
  cz: number;
  images: GalleryMedia[];
  cellSize: number;
  density: number;
  imageSize: number;
  camRef: React.MutableRefObject<Cam>;
  viewRange: number;
  imageRadius: number;
  onFocus: ((f: FocusInfo) => void) | null;
}) {
  const items = useMemo(
    () => cellItems(cx, cy, cz, cellSize, density, imageSize),
    [cx, cy, cz, cellSize, density, imageSize]
  );
  return (
    <>
      {items.map((it) => {
        const media = images[it.imgIdx % images.length];
        return media ? (
          <ImagePlane
            key={it.id}
            info={it}
            media={media}
            camRef={camRef}
            cellSize={cellSize}
            viewRange={viewRange}
            imageRadius={imageRadius}
            onFocus={onFocus}
          />
        ) : null;
      })}
    </>
  );
}

type SceneProps = {
  images: GalleryMedia[];
  cellSize: number;
  density: number;
  imageSize: number;
  viewRange: number;
  dragSpeed: number;
  driftAmount: number;
  friction: number;
  autoZoom: boolean;
  autoZoomSpeed: number;
  imageRadius: number;
  allowFocus: boolean;
  interactive: boolean;
  onFocusChange?: (m: GalleryMedia | null) => void;
};

function Scene(p: SceneProps) {
  const { camera, gl } = useThree();
  const backdropGeomRef = useRef<THREE.PlaneGeometry>(null);
  const backdropMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const offsets = useMemo(() => {
    const r = p.viewRange + 1;
    const out: { dx: number; dy: number; dz: number }[] = [];
    for (let a = -r; a <= r; a++) {
      for (let b = -r; b <= r; b++) {
        for (let c = -r; c <= r; c++) {
          out.push({ dx: a, dy: b, dz: c });
        }
      }
    }
    return out;
  }, [p.viewRange]);

  const st = useRef({
    vel: { x: 0, y: 0, z: 0 },
    tgt: { x: 0, y: 0, z: 0 },
    pos: { x: 0, y: 0, z: 50 },
    drift: { x: 0, y: 0 },
    mouse: { x: 0, y: 0 },
    lastMouse: { x: 0, y: 0 },
    dragging: false,
    scrollAccum: 0,
    lastKey: "",
    lastTouches: [] as { clientX: number; clientY: number }[],
    lastTouchDist: 0,
    focused: false,
    focusTarget: null as FocusInfo | null,
    dragDistSq: 0,
  });

  const camRef = useRef<Cam>({ x: 0, y: 0, z: 50 });
  const [cells, setCells] = useState<
    { key: string; cx: number; cy: number; cz: number }[]
  >([]);

  const interactiveRef = useRef(p.interactive);
  const notifyRef = useRef(p.onFocusChange);

  useEffect(() => {
    interactiveRef.current = p.interactive;
  }, [p.interactive]);

  useEffect(() => {
    notifyRef.current = p.onFocusChange;
  }, [p.onFocusChange]);

  const setFocus = useCallback((f: FocusInfo | null) => {
    const s = st.current;
    s.focused = !!f;
    s.focusTarget = f;
    focusedRef.current = f ? { px: f.px, py: f.py, pz: f.pz } : null;
    notifyRef.current?.(f ? f.media : null);
    if (f) {
      s.vel = { x: 0, y: 0, z: 0 };
      s.tgt = { x: 0, y: 0, z: 0 };
      s.scrollAccum = 0;
    }
  }, []);

  const rebuild = useCallback(
    (x: number, y: number, z: number) => {
      const a = Math.floor(x / p.cellSize);
      const b = Math.floor(y / p.cellSize);
      const c = Math.floor(z / p.cellSize);
      setCells(
        offsets.map((o) => ({
          key: `${a + o.dx},${b + o.dy},${c + o.dz}`,
          cx: a + o.dx,
          cy: b + o.dy,
          cz: c + o.dz,
        }))
      );
    },
    [offsets, p.cellSize]
  );

  const onFocus = useCallback(
    (f: FocusInfo) => {
      const s = st.current;
      if (s.dragDistSq > 16 || !interactiveRef.current) return;
      if (
        s.focused &&
        s.focusTarget &&
        s.focusTarget.px === f.px &&
        s.focusTarget.py === f.py &&
        s.focusTarget.pz === f.pz
      ) {
        setFocus(null);
        return;
      }
      setFocus(f);
    },
    [setFocus]
  );

  useEffect(() => {
    const s = st.current;
    s.pos = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    rebuild(s.pos.x, s.pos.y, s.pos.z);
  }, [camera, rebuild]);

  // Clear focus when interaction disengages
  useEffect(() => {
    if (!p.interactive && st.current.focused) setFocus(null);
  }, [p.interactive, setFocus]);

  useEffect(() => {
    const el = gl.domElement;
    const s = st.current;
    const on = () => interactiveRef.current;

    const down = (e: MouseEvent) => {
      if (!on()) return;
      s.dragging = true;
      s.lastMouse = { x: e.clientX, y: e.clientY };
      s.dragDistSq = 0;
    };
    const up = () => {
      s.dragging = false;
    };
    const move = (e: MouseEvent) => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      const r = el.getBoundingClientRect();
      s.mouse = {
        x: ((e.clientX - r.left) / w) * 2 - 1,
        y: -(((e.clientY - r.top) / h) * 2) + 1,
      };
      if (s.dragging && on()) {
        const dx = e.clientX - s.lastMouse.x;
        const dy = e.clientY - s.lastMouse.y;
        s.dragDistSq += dx * dx + dy * dy;
        if (s.focused) {
          if (s.dragDistSq > 16) setFocus(null);
        } else {
          s.tgt.x -= dx * p.dragSpeed * 0.025;
          s.tgt.y += dy * p.dragSpeed * 0.025;
        }
        s.lastMouse = { x: e.clientX, y: e.clientY };
      }
    };
    const wheel = (e: WheelEvent) => {
      if (!on()) return;
      e.preventDefault();
      if (s.focused) setFocus(null);
      s.scrollAccum += e.deltaY * 0.006;
    };
    const dist = (t: { clientX: number; clientY: number }[]) =>
      t.length < 2
        ? 0
        : Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const ts = (e: TouchEvent) => {
      if (!on()) return;
      e.preventDefault();
      s.lastTouches = Array.from(e.touches);
      s.lastTouchDist = dist(s.lastTouches);
      s.dragDistSq = 0;
    };
    const tm = (e: TouchEvent) => {
      if (!on()) return;
      e.preventDefault();
      const t = Array.from(e.touches);
      if (t.length === 1 && s.lastTouches.length >= 1) {
        const dx = t[0].clientX - s.lastTouches[0].clientX;
        const dy = t[0].clientY - s.lastTouches[0].clientY;
        s.dragDistSq += dx * dx + dy * dy;
        if (s.focused) setFocus(null);
        s.tgt.x -= dx * p.dragSpeed * 0.02;
        s.tgt.y += dy * p.dragSpeed * 0.02;
      } else if (t.length === 2 && s.lastTouchDist > 0) {
        const d = dist(t);
        if (s.focused) setFocus(null);
        s.scrollAccum += (s.lastTouchDist - d) * 0.006;
        s.lastTouchDist = d;
      }
      s.lastTouches = t;
    };
    const te = (e: TouchEvent) => {
      s.lastTouches = Array.from(e.touches);
      s.lastTouchDist = dist(s.lastTouches);
    };
    const leave = () => {
      s.mouse = { x: 0, y: 0 };
      s.dragging = false;
    };

    el.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    window.addEventListener("mousemove", move, { passive: true });
    el.addEventListener("mouseleave", leave);
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("touchstart", ts, { passive: false });
    el.addEventListener("touchmove", tm, { passive: false });
    el.addEventListener("touchend", te, { passive: false });

    return () => {
      el.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchmove", tm);
      el.removeEventListener("touchend", te);
    };
  }, [gl, p.dragSpeed, setFocus]);

  // Explicit disposal of invisible backdrop geometry & material
  useEffect(() => {
    const bgGeom = backdropGeomRef.current;
    const bgMat = backdropMatRef.current;
    return () => {
      focusedRef.current = null;
      bgGeom?.dispose();
      bgMat?.dispose();
    };
  }, []);

  useFrame(() => {
    const s = st.current;
    if (s.focused && s.focusTarget) {
      const f = s.focusTarget;
      const off = 1.2 * Math.max(f.scaleX, f.scaleY);
      s.pos.x = lerp(s.pos.x, f.px, 0.08);
      s.pos.y = lerp(s.pos.y, f.py, 0.08);
      s.pos.z = lerp(s.pos.z, f.pz + off, 0.08);
      s.drift.x = lerp(s.drift.x, 0, 0.15);
      s.drift.y = lerp(s.drift.y, 0, 0.15);
      camera.position.set(s.pos.x + s.drift.x, s.pos.y + s.drift.y, s.pos.z);
      s.vel = { x: 0, y: 0, z: 0 };
      s.tgt = { x: 0, y: 0, z: 0 };
      s.scrollAccum = 0;
    } else {
      const k = clamp(s.pos.z / 50, 0.3, 2);
      if (!s.dragging) {
        s.drift.x = lerp(s.drift.x, s.mouse.x * p.driftAmount * k, 0.12);
        s.drift.y = lerp(s.drift.y, s.mouse.y * p.driftAmount * k, 0.12);
      }
      s.tgt.z += s.scrollAccum;
      s.scrollAccum *= 0.8;
      if (p.autoZoom) s.pos.z -= p.autoZoomSpeed;
      s.tgt.x = clamp(s.tgt.x, -3.2, 3.2);
      s.tgt.y = clamp(s.tgt.y, -3.2, 3.2);
      s.tgt.z = clamp(s.tgt.z, -3.2, 3.2);
      s.vel.x = lerp(s.vel.x, s.tgt.x, 0.16);
      s.vel.y = lerp(s.vel.y, s.tgt.y, 0.16);
      s.vel.z = lerp(s.vel.z, s.tgt.z, 0.16);
      s.pos.x += s.vel.x;
      s.pos.y += s.vel.y;
      s.pos.z += s.vel.z;
      camera.position.set(s.pos.x + s.drift.x, s.pos.y + s.drift.y, s.pos.z);
      s.tgt.x *= p.friction;
      s.tgt.y *= p.friction;
      s.tgt.z *= p.friction;
    }
    camRef.current = { x: s.pos.x, y: s.pos.y, z: s.pos.z };
    const key = `${Math.floor(s.pos.x / p.cellSize)},${Math.floor(
      s.pos.y / p.cellSize
    )},${Math.floor(s.pos.z / p.cellSize)}`;
    if (key !== s.lastKey) {
      s.lastKey = key;
      rebuild(s.pos.x, s.pos.y, s.pos.z);
    }
  });

  return (
    <>
      {p.allowFocus && (
        <mesh
          position={[0, 0, -400]}
          onClick={() => setFocus(null)}
        >
          <planeGeometry ref={backdropGeomRef} args={[10000, 10000]} />
          <meshBasicMaterial ref={backdropMatRef} visible={false} />
        </mesh>
      )}
      {cells.map((c) => (
        <Cell
          key={c.key}
          cx={c.cx}
          cy={c.cy}
          cz={c.cz}
          images={p.images}
          cellSize={p.cellSize}
          density={p.density}
          imageSize={p.imageSize}
          camRef={camRef}
          viewRange={p.viewRange}
          imageRadius={p.imageRadius}
          onFocus={p.allowFocus ? onFocus : null}
        />
      ))}
    </>
  );
}

// Lightweight error boundary so WebGL context errors degrade cleanly to 2D grid
interface ErrorBoundaryState {
  hasError: boolean;
}

class GalleryErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function emptySubscribe(): () => void {
  return () => {};
}

let cachedWebGLSupport: boolean | null = null;
function getWebGLSupportSnapshot(): boolean {
  if (typeof window === "undefined") return true;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(ctx);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function getWebGLSupportServerSnapshot(): boolean {
  return true;
}

function FallbackArtifactGrid({
  images,
  onFocusChange,
}: {
  images: GalleryMedia[];
  onFocusChange?: (m: GalleryMedia | null) => void;
}) {
  return (
    <div className="w-full h-full overflow-y-auto p-6 sm:p-8 bg-[#080808]">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((item) => (
          <button
            key={item.url}
            type="button"
            onClick={() => onFocusChange?.(item)}
            className="group text-left border border-white/15 bg-black/60 hover:border-[#F10000] transition-colors overflow-hidden"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#111111]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.url}
                alt={item.label || "Portfolio artifact"}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-300"
              />
            </div>
            {(item.label || item.meta) && (
              <div className="p-2.5 font-mono text-[10px] tracking-wider">
                <div className="text-white font-bold truncate">
                  {item.label}
                </div>
                {item.meta && (
                  <div className="text-white/50 truncate">{item.meta}</div>
                )}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export type InfiniteGalleryProps = {
  images: GalleryMedia[];
  className?: string;
  density?: number;
  imageSize?: number;
  cellSize?: number;
  viewRange?: number;
  fogNear?: number;
  fogFar?: number;
  dragSpeed?: number;
  driftAmount?: number;
  friction?: number;
  autoZoom?: boolean;
  autoZoomSpeed?: number;
  imageRadius?: number;
  allowImageFocusOnClick?: boolean;
  backgroundColor?: string;
  fogColor?: string;
  /** when false, canvas ignores pointer/wheel/touch (page scrolls normally) */
  interactive?: boolean;
  /** pause rendering (e.g. offscreen) */
  paused?: boolean;
  onFocusChange?: (m: GalleryMedia | null) => void;
};

export default function InfiniteGallery({
  images,
  className = "",
  density = 5,
  imageSize = 14,
  cellSize = 110,
  viewRange = 2,
  fogNear = 120,
  fogFar = 320,
  dragSpeed = 1,
  driftAmount = 8,
  friction = 0.9,
  autoZoom = false,
  autoZoomSpeed = 0.5,
  imageRadius = 0.06,
  allowImageFocusOnClick = true,
  backgroundColor = "#000000",
  fogColor = "#000000",
  interactive = true,
  paused = false,
  onFocusChange,
}: InfiniteGalleryProps) {
  const bg = useMemo(() => new THREE.Color(backgroundColor), [backgroundColor]);
  const fog = useMemo(() => new THREE.Color(fogColor), [fogColor]);
  const hasWebGL = useSyncExternalStore(
    emptySubscribe,
    getWebGLSupportSnapshot,
    getWebGLSupportServerSnapshot
  );

  useEffect(() => {
    activeGalleryMounts += 1;
    return () => {
      activeGalleryMounts = Math.max(0, activeGalleryMounts - 1);
      if (activeGalleryMounts === 0) {
        disposeSharedWebGLResources();
      }
    };
  }, []);

  const fallback = (
    <FallbackArtifactGrid images={images} onFocusChange={onFocusChange} />
  );

  if (!hasWebGL) {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ width: "100%", height: "100%" }}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div
      data-lenis-prevent={interactive ? "" : undefined}
      className={`relative overflow-hidden ${
        interactive ? "touch-none" : "touch-pan-y"
      } ${className}`}
      style={{ width: "100%", height: "100%" }}
    >
      <GalleryErrorBoundary fallback={fallback}>
        <Canvas
          className="absolute inset-0 h-full w-full"
          camera={{ position: [0, 0, 50], fov: 60, near: 1, far: 500 }}
          dpr={[1, 2]}
          flat
          frameloop={paused ? "demand" : "always"}
          gl={{ antialias: false, powerPreference: "high-performance" }}
        >
          <color attach="background" args={[bg]} />
          <fog attach="fog" args={[fog, fogNear, fogFar]} />
          <Scene
            images={images}
            cellSize={cellSize}
            density={density}
            imageSize={imageSize}
            viewRange={viewRange}
            dragSpeed={dragSpeed}
            driftAmount={driftAmount}
            friction={friction}
            autoZoom={autoZoom}
            autoZoomSpeed={autoZoomSpeed}
            imageRadius={imageRadius}
            allowFocus={allowImageFocusOnClick}
            interactive={interactive}
            onFocusChange={onFocusChange}
          />
        </Canvas>
      </GalleryErrorBoundary>
    </div>
  );
}
