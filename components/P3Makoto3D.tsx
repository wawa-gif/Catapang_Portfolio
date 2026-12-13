'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { P3_BASE_PATH } from '@/lib/p3-sfx';

const VELVET_TOP = new THREE.Color('#0c3ef2');
const VELVET_BOTTOM = new THREE.Color('#04158a');
const DARK_HOUR_TOP = new THREE.Color('#032614');
const DARK_HOUR_BOTTOM = new THREE.Color('#02120a');

export default function P3Makoto3D({
  activeView,
  isDarkHour,
}: {
  activeView: string;
  isDarkHour: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeViewRef = useRef(activeView);
  const uniformsRef = useRef<{
    uResolution: { value: THREE.Vector2 };
    uBgTop: { value: THREE.Color };
    uBgBottom: { value: THREE.Color };
    uDarkHour: { value: number };
  }>({
    uResolution: { value: new THREE.Vector2(1280, 800) },
    uBgTop: { value: VELVET_TOP.clone() },
    uBgBottom: { value: VELVET_BOTTOM.clone() },
    uDarkHour: { value: 0 },
  });
  const prefersReducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    activeViewRef.current = activeView;
  }, [activeView]);

  useEffect(() => {
    const uniforms = uniformsRef.current;
    uniforms.uDarkHour.value = isDarkHour ? 1 : 0;
    uniforms.uBgTop.value.copy(isDarkHour ? DARK_HOUR_TOP : VELVET_TOP);
    uniforms.uBgBottom.value.copy(isDarkHour ? DARK_HOUR_BOTTOM : VELVET_BOTTOM);
  }, [isDarkHour]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    let camera: THREE.PerspectiveCamera = new THREE.PerspectiveCamera(
      50.5,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      1000
    );
    camera.position.set(0, 0, 0.71);

    const drawingBufferSize = new THREE.Vector2();
    const updateSize = () => {
      if (!renderer || !container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h, false);
      renderer.getDrawingBufferSize(drawingBufferSize);
      uniformsRef.current.uResolution.value.copy(drawingBufferSize);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let disposed = false;
    let rafId = 0;
    let mixer: THREE.AnimationMixer | null = null;
    let makotoRoot: THREE.Object3D | null = null;
    let uiMaterial: THREE.MeshBasicMaterial | null = null;
    let uiTexture: THREE.Texture | null = null;

    // Pulled back slightly and shifted right of the far-left MAIN bar so face/hair never overlap text
    const basePosition = new THREE.Vector3(-0.02, 0.03, -0.09);
    const baseRotationY = 0.22;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let curOffsetX = 0;
    let curOffsetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.02;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * -0.015;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const textureLoader = new THREE.TextureLoader();
    uiTexture = textureLoader.load(`${P3_BASE_PATH}/p3/textures/makoto_ui_texture.png`);
    uiTexture.flipY = false;
    uiTexture.colorSpace = THREE.SRGBColorSpace;

    uiMaterial = new THREE.MeshBasicMaterial({
      map: uiTexture,
      transparent: true,
      side: THREE.FrontSide,
      depthWrite: true,
      alphaTest: 0.02,
    });

    // Smooth ocean-matched Fresnel blend + stray cuff clip + clean Dark Hour tint
    uiMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uResolution = uniformsRef.current.uResolution;
      shader.uniforms.uBgTop = uniformsRef.current.uBgTop;
      shader.uniforms.uBgBottom = uniformsRef.current.uBgBottom;
      shader.uniforms.uDarkHour = uniformsRef.current.uDarkHour;

      shader.vertexShader = `varying vec3 vP3Normal;\nvarying vec3 vP3ViewPos;\n${shader.vertexShader}`.replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        #if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
          vP3Normal = normalize( transformedNormal );
        #else
          vP3Normal = normalize( normalMatrix * normal );
        #endif
        vP3ViewPos = mvPosition.xyz;`
      );

      shader.fragmentShader = `uniform vec2 uResolution;\nuniform vec3 uBgTop;\nuniform vec3 uBgBottom;\nuniform float uDarkHour;\nvarying vec3 vP3Normal;\nvarying vec3 vP3ViewPos;\n${shader.fragmentShader}`.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
        vec3 oceanColor = mix(uBgBottom, uBgTop, clamp(screenUv.y, 0.0, 1.0));
        float p3Fresnel = pow(1.0 - clamp(dot(normalize(vP3Normal), normalize(-vP3ViewPos)), 0.0, 1.0), 2.6);
        float mixVal = diffuseColor.a * (1.0 - diffuseColor.b * p3Fresnel);

        vec3 tintedRgb = mix(
          diffuseColor.rgb,
          vec3(diffuseColor.r * 0.78, min(1.0, diffuseColor.g * 1.06), diffuseColor.b * 0.78),
          uDarkHour * 0.45
        );
        diffuseColor.rgb = mix(oceanColor, tintedRgb, smoothstep(0.06, 0.78, mixVal));

        float cuffMask = 1.0 - smoothstep(0.36, 0.42, screenUv.x) * smoothstep(0.68, 0.76, screenUv.y);
        diffuseColor.a = smoothstep(0.04, 0.35, mixVal) * cuffMask;`
      );
    };
    uiMaterial.customProgramCacheKey = () => 'p3-character-mask-fresnel-v2';

    const loader = new GLTFLoader();
    loader.load(
      `${P3_BASE_PATH}/p3/models/makoto.gltf`,
      (gltf) => {
        if (disposed) return;

        scene.add(gltf.scene);

        if (
          gltf.cameras &&
          gltf.cameras.length > 0 &&
          gltf.cameras[0] instanceof THREE.PerspectiveCamera
        ) {
          camera = gltf.cameras[0];
          updateSize();
        }

        makotoRoot = gltf.scene.getObjectByName('Makoto') ?? gltf.scene;
        makotoRoot.position.copy(basePosition);
        makotoRoot.rotation.y = baseRotationY;

        gltf.scene.traverse((obj) => {
          if (obj instanceof THREE.Mesh && uiMaterial) {
            obj.material = uiMaterial;
            obj.frustumCulled = false;
          }
        });

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(gltf.scene);
          const fallClip = THREE.AnimationClip.findByName(gltf.animations, 'UI_MAIN_fall');
          const swingClip =
            THREE.AnimationClip.findByName(gltf.animations, 'UI_MAIN_swing-loop') ??
            gltf.animations[0];

          if (prefersReducedMotion && swingClip) {
            const swingAction = mixer.clipAction(swingClip);
            swingAction.play();
            mixer.update(0.8);
            swingAction.paused = true;
          } else if (fallClip && swingClip) {
            const fallAction = mixer.clipAction(fallClip);
            const swingAction = mixer.clipAction(swingClip);
            fallAction.setLoop(THREE.LoopOnce, 1);
            fallAction.clampWhenFinished = true;
            swingAction.setLoop(THREE.LoopRepeat, Infinity);

            fallAction.play();
            const onFinished = (ev: { action: THREE.AnimationAction }) => {
              if (ev.action === fallAction && !disposed) {
                swingAction.reset().play();
                fallAction.crossFadeTo(swingAction, 0.35, true);
              }
            };
            mixer.addEventListener('finished', onFinished);
          } else if (swingClip) {
            const swingAction = mixer.clipAction(swingClip);
            swingAction.setLoop(THREE.LoopRepeat, Infinity);
            swingAction.play();
          }
        }
      },
      undefined,
      () => {
        if (!disposed) setWebglFailed(true);
      }
    );

    const clock = new THREE.Clock();
    const renderLoop = () => {
      if (disposed || !renderer) return;
      rafId = window.requestAnimationFrame(renderLoop);
      if (document.hidden) {
        clock.getDelta();
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      if (mixer && !prefersReducedMotion) {
        mixer.update(delta);
      }

      if (makotoRoot) {
        const isMenu = activeViewRef.current === 'menu';
        const viewShiftX = isMenu ? 0 : -0.1;
        curOffsetX += (viewShiftX + targetMouseX - curOffsetX) * 0.08;
        curOffsetY += (targetMouseY - curOffsetY) * 0.08;
        makotoRoot.position.x = basePosition.x + curOffsetX;
        makotoRoot.position.y = basePosition.y + curOffsetY;
      }

      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      if (mixer) mixer.stopAllAction();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
        }
      });
      uiMaterial?.dispose();
      uiTexture?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [prefersReducedMotion]);

  if (webglFailed) return null;

  const isMenu = activeView === 'menu';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-10 transition-opacity duration-500 ${
        isMenu ? 'opacity-40 sm:opacity-85 md:opacity-100' : 'opacity-20 sm:opacity-45 md:opacity-55'
      }`}
    />
  );
}
