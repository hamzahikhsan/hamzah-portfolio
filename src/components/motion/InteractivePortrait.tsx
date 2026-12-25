"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface InteractivePortraitProps {
  baseImageUrl?: string;
  revealImageUrl?: string;
  blobRadius?: number;
  blobFadeSpeed?: number;
  /** "brush" = 1:1 organic liquid brush following pointer (default); "hover-bloom" = full silhouette bloom on hover */
  revealMode?: "brush" | "hover-bloom";
  alt?: string;
  className?: string;
}

const MAX_DPR = 2;
const MAX_RT_DIMENSION = 1024;

const BLOB_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BLOB_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform float time, dTime, aspect, pointerDown, pointerRadius, pointerDuration;
  uniform vec2 pointer;
  uniform sampler2D prevFrame;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    float rVal = texture2D(prevFrame, vUv).r;
    rVal -= clamp(dTime / max(pointerDuration, 0.2), 0.0, 0.05);
    rVal = clamp(rVal, 0.0, 1.0);

    float f = 0.0;
    if (pointerDown > 0.5) {
      vec2 uv = (vUv - 0.5) * 2.0 * vec2(aspect, 1.0);
      vec2 mouse = pointer * vec2(aspect, 1.0);
      vec2 toMouse = uv - mouse;
      float angle = atan(toMouse.y, toMouse.x);
      float dist = length(toMouse);

      float noiseVal = noise(vec2(angle * 3.0 + time * 0.5, dist * 5.0));
      float noiseVal2 = noise(vec2(angle * 5.0 - time * 0.3, dist * 3.0 + time));
      float radiusVariation = 0.7 + noiseVal * 0.5 + noiseVal2 * 0.3;
      float organicRadius = pointerRadius * radiusVariation;

      f = 1.0 - smoothstep(organicRadius * 0.05, organicRadius * 1.2, dist);
      f *= 0.8 + noiseVal * 0.2;
    }

    float frameScale = clamp(dTime * 60.0, 0.4, 2.0);
    rVal += f * 0.25 * frameScale;
    rVal = clamp(rVal, 0.0, 1.0);

    gl_FragColor = vec4(vec3(rVal), 1.0);
  }
`;

const COMPOSITE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec4 vPosProj;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vPosProj = gl_Position;
  }
`;

/**
 * Single-pass premultiplied-safe composite shader:
 * Prevents alpha inflation and dark-edge fringing on transparent RGBA cutouts
 * across both Dark (#000000) and Light (#FFFFFF) themes.
 */
const COMPOSITE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform sampler2D uBaseMap;
  uniform sampler2D uRevealMap;
  uniform sampler2D uTexBlob;
  uniform float uRevealReady;
  uniform float uHoverBloom;
  varying vec2 vUv;
  varying vec4 vPosProj;

  void main() {
    vec4 baseTex = texture2D(uBaseMap, vUv);
    vec2 blobUV = ((vPosProj.xy / vPosProj.w) + 1.0) * 0.5;
    float blobMask = smoothstep(0.02, 0.38, texture2D(uTexBlob, blobUV).r);
    float mask = clamp(max(blobMask, uHoverBloom), 0.0, 1.0) * uRevealReady;

    vec4 revealTex = texture2D(uRevealMap, vUv);

    // Blend in premultiplied alpha space then un-premultiply for crisp straight-alpha edges
    vec3 basePremul = baseTex.rgb * baseTex.a;
    vec3 revealPremul = revealTex.rgb * revealTex.a;
    vec3 mixedPremul = mix(basePremul, revealPremul, mask);
    float outAlpha = mix(baseTex.a, revealTex.a, mask);

    if (outAlpha < 0.004) discard;
    vec3 outRgb = mixedPremul / outAlpha;

    gl_FragColor = vec4(outRgb, outAlpha);
    #include <colorspace_fragment>
  }
`;

export const InteractivePortrait: React.FC<InteractivePortraitProps> = ({
  baseImageUrl = "/assets/hamzah-formal-crop.webp",
  revealImageUrl = "/assets/hamzah-casual-crop.webp",
  blobRadius = 0.35,
  blobFadeSpeed = 2.4,
  revealMode = "brush",
  alt = "Hamzah Ikhsan Portrait",
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        premultipliedAlpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      // Graceful fallback to dual-layer CSS hover B&W -> Color images
      return;
    }

    let isDisposed = false;
    let animationId = 0;
    let isVisible = true;
    let isHovered = false;
    let hoverBloomValue = 0;
    let lastTime = performance.now();

    const initialWidth = Math.max(1, container.clientWidth || 480);
    const initialHeight = Math.max(1, container.clientHeight || 640);
    const initialDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(initialDpr);
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(
      initialWidth / -2,
      initialWidth / 2,
      initialHeight / 2,
      initialHeight / -2,
      0.1,
      1000
    );
    camera.position.z = 1;

    const gu = {
      time: { value: 0 },
      dTime: { value: 0 },
      aspect: { value: initialWidth / initialHeight },
    };

    const getRenderTargetSize = (w: number, h: number) => {
      const scale = Math.min(1, MAX_RT_DIMENSION / Math.max(w, h));
      return {
        rtW: Math.max(64, Math.round(w * scale)),
        rtH: Math.max(64, Math.round(h * scale)),
      };
    };

    const { rtW, rtH } = getRenderTargetSize(initialWidth, initialHeight);
    let rtOutput = new THREE.WebGLRenderTarget(rtW, rtH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
    });
    let prevRenderTarget = new THREE.WebGLRenderTarget(rtW, rtH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      depthBuffer: false,
      stencilBuffer: false,
    });

    const blobUniforms = {
      pointer: { value: new THREE.Vector2(10, 10) },
      pointerDown: { value: 1.0 },
      pointerRadius: { value: blobRadius },
      pointerDuration: { value: blobFadeSpeed },
      prevFrame: { value: prevRenderTarget.texture },
      time: gu.time,
      dTime: gu.dTime,
      aspect: gu.aspect,
    };

    const updatePointerFromClient = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      blobUniforms.pointer.value.x =
        ((clientX - rect.left) / rect.width) * 2 - 1;
      blobUniforms.pointer.value.y =
        -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const clearPointer = () => {
      isHovered = false;
      blobUniforms.pointer.value.set(10, 10);
    };

    const handlePointerEnter = () => {
      isHovered = true;
    };

    const handlePointerMove = (event: PointerEvent) => {
      isHovered = true;
      updatePointerFromClient(event.clientX, event.clientY);
    };

    const handlePointerDown = (event: PointerEvent) => {
      isHovered = true;
      updatePointerFromClient(event.clientX, event.clientY);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        isHovered = true;
        const touch = event.touches[0];
        updatePointerFromClient(touch.clientX, touch.clientY);
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        isHovered = true;
        const touch = event.touches[0];
        updatePointerFromClient(touch.clientX, touch.clientY);
      }
    };

    container.addEventListener("pointerenter", handlePointerEnter, {
      passive: true,
    });
    container.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    container.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    container.addEventListener("pointerleave", clearPointer, { passive: true });
    container.addEventListener("pointercancel", clearPointer, {
      passive: true,
    });
    container.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    container.addEventListener("touchmove", handleTouchMove, { passive: true });
    container.addEventListener("touchend", clearPointer, { passive: true });
    container.addEventListener("touchcancel", clearPointer, { passive: true });

    const blobMaterial = new THREE.ShaderMaterial({
      uniforms: blobUniforms,
      vertexShader: BLOB_VERTEX_SHADER,
      fragmentShader: BLOB_FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
    });
    const rtGeometry = new THREE.PlaneGeometry(2, 2);
    const rtScene = new THREE.Mesh(rtGeometry, blobMaterial);
    const rtCamera = new THREE.Camera();

    const renderBlob = () => {
      renderer.setRenderTarget(rtOutput);
      renderer.render(rtScene, rtCamera);
      renderer.setRenderTarget(null);
      const temp = prevRenderTarget;
      prevRenderTarget = rtOutput;
      rtOutput = temp;
      blobUniforms.prevFrame.value = prevRenderTarget.texture;
    };

    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous");

    const compositeUniforms = {
      uBaseMap: { value: null as THREE.Texture | null },
      uRevealMap: { value: null as THREE.Texture | null },
      uTexBlob: { value: rtOutput.texture },
      uRevealReady: { value: 0.0 },
      uHoverBloom: { value: 0.0 },
    };

    let baseLoaded = false;

    const configureTexture = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.premultiplyAlpha = false;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
    };

    const baseTexture = textureLoader.load(baseImageUrl, (tex) => {
      if (isDisposed) {
        tex.dispose();
        return;
      }
      configureTexture(tex);
      baseLoaded = true;
      fitTextures();
      setIsReady(true);
    });
    configureTexture(baseTexture);
    compositeUniforms.uBaseMap.value = baseTexture;

    const revealTexture = textureLoader.load(revealImageUrl, (tex) => {
      if (isDisposed) {
        tex.dispose();
        return;
      }
      configureTexture(tex);
      compositeUniforms.uRevealReady.value = 1.0;
      if (baseLoaded) fitTextures();
    });
    configureTexture(revealTexture);
    compositeUniforms.uRevealMap.value = revealTexture;

    const compositeMaterial = new THREE.ShaderMaterial({
      uniforms: compositeUniforms,
      vertexShader: COMPOSITE_VERTEX_SHADER,
      fragmentShader: COMPOSITE_FRAGMENT_SHADER,
      transparent: true,
      premultipliedAlpha: false,
      depthWrite: false,
    });

    const portraitMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(initialWidth, initialHeight),
      compositeMaterial
    );
    portraitMesh.position.z = 0;
    scene.add(portraitMesh);

    const fitTextures = () => {
      const currentWidth = container.clientWidth;
      const currentHeight = container.clientHeight;
      if (!currentWidth || !currentHeight) return;

      const img = baseTexture.image as
        | { width?: number; height?: number }
        | undefined;
      if (!img?.width || !img?.height) return;

      // Fit contain inside container with bottom alignment (1:1 Hero framing)
      const scale = Math.min(
        currentWidth / img.width,
        currentHeight / img.height
      );
      const planeWidth = img.width * scale;
      const planeHeight = img.height * scale;
      const yPos = -(currentHeight - planeHeight) / 2;

      portraitMesh.geometry.dispose();
      portraitMesh.geometry = new THREE.PlaneGeometry(planeWidth, planeHeight);
      portraitMesh.position.set(0, yPos, 0);
    };

    const animate = (now: number) => {
      if (isDisposed || !isVisible || document.hidden) {
        animationId = 0;
        return;
      }

      const dt = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05);
      lastTime = now;

      gu.time.value += dt;
      gu.dTime.value = dt;

      if (revealMode === "hover-bloom") {
        const targetBloom = isHovered ? 1 : 0;
        const speed = isHovered ? 4.5 : 3.0;
        hoverBloomValue +=
          (targetBloom - hoverBloomValue) * Math.min(1, dt * speed);
        compositeUniforms.uHoverBloom.value = hoverBloomValue;
      } else {
        compositeUniforms.uHoverBloom.value = 0;
      }

      renderBlob();
      compositeUniforms.uTexBlob.value = prevRenderTarget.texture;
      renderer.render(scene, camera);

      animationId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (isDisposed || animationId !== 0 || !isVisible || document.hidden) {
        return;
      }
      lastTime = performance.now();
      animationId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (animationId !== 0) {
        cancelAnimationFrame(animationId);
        animationId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "150px" }
    );
    intersectionObserver.observe(container);

    const handleResize = () => {
      if (isDisposed) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (!newWidth || !newHeight) return;

      camera.left = newWidth / -2;
      camera.right = newWidth / 2;
      camera.top = newHeight / 2;
      camera.bottom = newHeight / -2;
      camera.updateProjectionMatrix();

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
      renderer.setSize(newWidth, newHeight);
      gu.aspect.value = newWidth / newHeight;

      const nextRt = getRenderTargetSize(newWidth, newHeight);
      rtOutput.setSize(nextRt.rtW, nextRt.rtH);
      prevRenderTarget.setSize(nextRt.rtW, nextRt.rtH);

      fitTextures();
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    startLoop();

    return () => {
      isDisposed = true;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerleave", clearPointer);
      container.removeEventListener("pointercancel", clearPointer);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", clearPointer);
      container.removeEventListener("touchcancel", clearPointer);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Full WebGL disposal: geometries, materials, textures, render targets, renderer
      rtGeometry.dispose();
      blobMaterial.dispose();
      rtOutput.dispose();
      prevRenderTarget.dispose();

      portraitMesh.geometry.dispose();
      compositeMaterial.dispose();
      baseTexture.dispose();
      revealTexture.dispose();

      scene.clear();
      renderer.dispose();
    };
  }, [baseImageUrl, revealImageUrl, blobRadius, blobFadeSpeed, revealMode]);

  return (
    <div
      ref={containerRef}
      className={`group relative w-full h-full select-none overflow-hidden ${className}`}
      style={{ touchAction: "pan-y" }}
    >
      {/* Dual-Layer CSS Hover Fallback (Active for non-WebGL, prefers-reduced-motion, and pre-load) */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 flex items-end justify-center ${
          isReady ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={baseImageUrl}
          alt={alt}
          className="w-full h-full object-contain object-bottom"
        />
        {revealImageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={revealImageUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-contain object-bottom opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}
      </div>
    </div>
  );
};
