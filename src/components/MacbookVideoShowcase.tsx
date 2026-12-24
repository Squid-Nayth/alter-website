import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const FRAME_COUNT = 121;
const FRAME_WIDTH = 1096;
const FRAME_HEIGHT = 724;
// Tant que le MacBook est replié (début de la séquence), la vidéo reste en pause.
// Elle démarre uniquement une fois le capot suffisamment ouvert.
const VIDEO_PLAY_FRAME_THRESHOLD = 30;
const VIDEO_SRC = encodeURI('/VIDEO-2026-11-26-03-04-14 2.mp4');

const currentFrame = (i: number) =>
  `https://www.apple.com/105/media/us/macbook-pro-16/2019/fa0563a0-8534-4e01-a62a-081b87805fea/anim/hero/large/large_${i
    .toString()
    .padStart(4, '0')}.jpg`;

// Quadrilatère actif de l'écran (zone utile hors bordure noire), relevé
// par homographie sur chaque frame clé puis très légèrement débordé de 3 px
// pour masquer les liserés de l'ancien fond sans jamais les laisser dépasser :
// [frame, topY, topLeftX, topRightX, bottomLeftX, bottomRightX, bottomY]
const SCREEN_KEYFRAMES: [number, number, number, number, number, number, number][] = [
  [0, 516, 15, 1080, 101, 995, 616],
  [5, 511, 16, 1079, 101, 994, 616],
  [10, 493, 17, 1078, 100, 995, 615],
  [15, 467, 19, 1076, 100, 995, 614],
  [20, 433, 21, 1074, 100, 995, 613],
  [25, 395, 24, 1071, 100, 995, 612],
  [30, 353, 27, 1068, 100, 995, 611],
  [35, 309, 31, 1064, 100, 995, 609],
  [40, 266, 35, 1060, 100, 995, 608],
  [45, 224, 40, 1055, 100, 995, 606],
  [50, 184, 45, 1050, 100, 995, 605],
  [55, 148, 50, 1045, 101, 995, 603],
  [60, 116, 56, 1039, 101, 994, 602],
  [65, 89, 62, 1033, 101, 994, 601],
  [70, 68, 68, 1027, 101, 994, 600],
  [75, 52, 74, 1021, 101, 994, 599],
  [80, 40, 80, 1016, 102, 993, 598],
  [85, 32, 85, 1011, 102, 993, 598],
  [90, 27, 89, 1006, 102, 993, 598],
  [95, 26, 93, 1002, 102, 993, 597],
  [100, 25, 97, 998, 103, 993, 597],
  [105, 26, 100, 995, 103, 992, 597],
  [110, 27, 102, 993, 103, 992, 597],
  [115, 28, 103, 992, 103, 992, 597],
  [120, 28, 103, 992, 103, 992, 597],
  [121, 28, 103, 992, 103, 992, 597],
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function getScreenQuad(frame: number) {
  const clamped = Math.max(0, Math.min(FRAME_COUNT, frame));
  let a = SCREEN_KEYFRAMES[0];
  let b = SCREEN_KEYFRAMES[SCREEN_KEYFRAMES.length - 1];

  for (let i = 0; i < SCREEN_KEYFRAMES.length - 1; i++) {
    if (clamped >= SCREEN_KEYFRAMES[i][0] && clamped <= SCREEN_KEYFRAMES[i + 1][0]) {
      a = SCREEN_KEYFRAMES[i];
      b = SCREEN_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(1, b[0] - a[0]);
  const t = (clamped - a[0]) / span;
  const topY = lerp(a[1], b[1], t);
  const tlX = lerp(a[2], b[2], t);
  const trX = lerp(a[3], b[3], t);
  const blX = lerp(a[4], b[4], t);
  const brX = lerp(a[5], b[5], t);
  const bottomY = lerp(a[6], b[6], t);

  const point = (u: number, v: number) => {
    const topX = lerp(tlX, trX, u);
    const bottomX = lerp(blX, brX, u);
    return {
      x: lerp(topX, bottomX, v) / FRAME_WIDTH,
      y: 1 - lerp(topY, bottomY, v) / FRAME_HEIGHT,
    };
  };

  return {
    tl: point(0, 0),
    tr: point(1, 0),
    br: point(1, 1),
    bl: point(0, 1),
  };
}

export const MacbookVideoShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(1);
    renderer.setSize(FRAME_WIDTH, FRAME_HEIGHT, false);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    camera.position.z = 1;

    // Texture de la séquence MacBook
    const frameTexture = new THREE.Texture();
    frameTexture.colorSpace = THREE.NoColorSpace;
    frameTexture.minFilter = THREE.LinearFilter;
    frameTexture.magFilter = THREE.LinearFilter;
    frameTexture.generateMipmaps = false;

    // Vidéo MP4 affichée dans la fenêtre de l'écran du MacBook.
    // Elle est attachée au DOM (hors écran) pour que tous les navigateurs
    // continuent à la décoder même quand le MacBook est replié.
    const video = document.createElement('video');
    video.src = VIDEO_SRC;
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = 'auto';
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.setAttribute('muted', '');
    video.setAttribute('aria-hidden', 'true');
    video.tabIndex = -1;
    video.style.position = 'fixed';
    video.style.left = '0';
    video.style.bottom = '0';
    video.style.width = '2px';
    video.style.height = '2px';
    video.style.opacity = '0';
    video.style.pointerEvents = 'none';
    video.style.zIndex = '-1';
    document.body.appendChild(video);

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.colorSpace = THREE.NoColorSpace;
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;
    videoTexture.generateMipmaps = false;

    const initialQuad = getScreenQuad(0);

    const uniforms = {
      uFrame: { value: frameTexture },
      uVideo: { value: videoTexture },
      uVideoReady: { value: 0 },
      uVideoAspect: { value: 16 / 9 },
      uWindowReveal: { value: 0 },
      uTL: { value: new THREE.Vector2(initialQuad.tl.x, initialQuad.tl.y) },
      uTR: { value: new THREE.Vector2(initialQuad.tr.x, initialQuad.tr.y) },
      uBR: { value: new THREE.Vector2(initialQuad.br.x, initialQuad.br.y) },
      uBL: { value: new THREE.Vector2(initialQuad.bl.x, initialQuad.bl.y) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uFrame;
        uniform sampler2D uVideo;
        uniform float uVideoReady;
        uniform float uVideoAspect;
        uniform float uWindowReveal;
        uniform vec2 uTL;
        uniform vec2 uTR;
        uniform vec2 uBR;
        uniform vec2 uBL;
        varying vec2 vUv;

        void main() {
          vec4 frameColor = texture2D(uFrame, vUv);

          // Supprime le fond blanc des frames pour le fondre dans la page
          float whiteness = min(frameColor.r, min(frameColor.g, frameColor.b));
          float frameAlpha = 1.0 - smoothstep(0.93, 0.995, whiteness);

          // Coordonnées (s, t) dans le quadrilatère de l'écran
          float t = (uTL.y - vUv.y) / max(0.0001, uTL.y - uBL.y);
          float tc = clamp(t, 0.0, 1.0);
          vec2 leftEdge = mix(uTL, uBL, tc);
          vec2 rightEdge = mix(uTR, uBR, tc);
          float s = (vUv.x - leftEdge.x) / max(0.0001, rightEdge.x - leftEdge.x);

          // Fenêtre macOS centrée dans l'écran : le fond d'origine du
          // placeholder (wallpaper Apple) reste visible tout autour.
          vec2 pp = vec2(s * 889.0, t * 569.0);
          vec2 winMin = vec2(71.0, 62.0);
          vec2 winMax = vec2(818.0, 506.0);
          float titleH = 28.0;
          float radius = 11.0;
          vec2 center = (winMin + winMax) * 0.5;
          vec2 halfSize = (winMax - winMin) * 0.5;

          // SDF arrondi + ombre portée douce sur le wallpaper
          vec2 animHalfSize = halfSize * mix(0.88, 1.0, uWindowReveal);
          vec2 q = abs(pp - center) - animHalfSize + vec2(radius);
          float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
          float winMask = (1.0 - smoothstep(-0.6, 0.6, d)) * uWindowReveal;

          vec2 qs = abs(pp - center - vec2(0.0, 7.0)) - animHalfSize + vec2(radius);
          float dShadow = length(max(qs, 0.0)) + min(max(qs.x, qs.y), 0.0) - radius;
          float shadow = (1.0 - smoothstep(0.0, 22.0, dShadow)) * 0.45 * uWindowReveal;
          vec3 bg = frameColor.rgb * (1.0 - shadow);

          // Contenu de la fenêtre : la vidéo, recadrée en "cover"
          vec2 contentMin = vec2(winMin.x, winMin.y + titleH);
          vec2 contentUv = (pp - contentMin) / (winMax - contentMin);
          contentUv = clamp(contentUv, 0.0, 1.0);
          vec2 videoUv = vec2(contentUv.x, 1.0 - contentUv.y);
          float contentAspect = 747.0 / 416.0;
          if (uVideoAspect > contentAspect) {
            float k = contentAspect / uVideoAspect;
            videoUv.x = 0.5 + (videoUv.x - 0.5) * k;
          } else {
            float k = uVideoAspect / contentAspect;
            videoUv.y = 0.5 + (videoUv.y - 0.5) * k;
          }
          vec3 videoColor = texture2D(uVideo, videoUv).rgb;
          vec3 contentColor = mix(vec3(0.025, 0.03, 0.04), videoColor, uVideoReady);

          // Barre de titre macOS sombre + feux tricolores
          float titleGrad = clamp((pp.y - winMin.y) / titleH, 0.0, 1.0);
          vec3 titleColor = mix(vec3(0.16, 0.17, 0.19), vec3(0.115, 0.12, 0.135), titleGrad);
          float isContent = smoothstep(winMin.y + titleH - 0.6, winMin.y + titleH + 0.6, pp.y);
          vec3 winColor = mix(titleColor, contentColor, isContent);

          float sep = 1.0 - smoothstep(0.0, 1.2, abs(pp.y - (winMin.y + titleH)));
          winColor *= 1.0 - 0.35 * sep;

          float rLight = 5.2;
          float redLight = 1.0 - smoothstep(rLight - 0.8, rLight + 0.8, length(pp - vec2(winMin.x + 19.0, winMin.y + 14.0)));
          float yellowLight = 1.0 - smoothstep(rLight - 0.8, rLight + 0.8, length(pp - vec2(winMin.x + 38.0, winMin.y + 14.0)));
          float greenLight = 1.0 - smoothstep(rLight - 0.8, rLight + 0.8, length(pp - vec2(winMin.x + 57.0, winMin.y + 14.0)));
          winColor = mix(winColor, vec3(1.0, 0.37, 0.34), redLight);
          winColor = mix(winColor, vec3(0.99, 0.74, 0.18), yellowLight);
          winColor = mix(winColor, vec3(0.16, 0.78, 0.25), greenLight);

          float rim = smoothstep(-1.6, -0.4, d);
          winColor = mix(winColor, vec3(0.62, 0.66, 0.72), rim * 0.32);

          vec3 outColor = mix(bg, winColor, winMask);
          float outAlpha = max(frameAlpha * (1.0 - winMask), winMask);

          gl_FragColor = vec4(outColor, outAlpha);
        }
      `,
    });

    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(plane);

    // Préchargement des frames
    const images: HTMLImageElement[] = [];
    let targetFrame = 0;
    let renderedFrame = -1;
    let disposed = false;

    const drawFrame = (i: number) => {
      if (disposed) return;
      const image = images[i];
      if (!image || !image.complete || image.naturalWidth === 0) return;
      if (renderedFrame === i) return;

      frameTexture.image = image;
      frameTexture.needsUpdate = true;
      renderedFrame = i;

      const quad = getScreenQuad(i);
      uniforms.uTL.value.set(quad.tl.x, quad.tl.y);
      uniforms.uTR.value.set(quad.tr.x, quad.tr.y);
      uniforms.uBR.value.set(quad.br.x, quad.br.y);
      uniforms.uBL.value.set(quad.bl.x, quad.bl.y);
    };

    const updateImage = (i: number) => {
      targetFrame = i;
      if (images[i]?.complete) {
        drawFrame(i);
      }
    };

    images[0] = new Image();
    images[0].crossOrigin = 'anonymous';
    images[0].src = currentFrame(0);
    images[0].onload = () => {
      if (renderedFrame === -1 || targetFrame === 0) drawFrame(0);
    };

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = currentFrame(i);
      img.onload = () => {
        if (i === targetFrame) {
          drawFrame(i);
        }
      };
      images.push(img);
    }

    // Lecture de la vidéo sur l'écran du MacBook (déclenchée une seule fois à la première ouverture)
    let hasOpenedOnce = false;
    let revealStartTime = 0;

    const syncVideoPlayback = () => {
      if (disposed) return;
      if (!hasOpenedOnce) {
        if (!video.paused) video.pause();
        return;
      }
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay bloqué : on retentera à la prochaine interaction
          });
        }
      }
    };

    const onVideoReady = () => {
      uniforms.uVideoReady.value = 1;
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        uniforms.uVideoAspect.value = video.videoWidth / video.videoHeight;
      }
      syncVideoPlayback();
    };

    video.addEventListener('loadedmetadata', onVideoReady);
    video.addEventListener('loadeddata', onVideoReady);
    video.addEventListener('canplay', onVideoReady);
    video.addEventListener('canplaythrough', onVideoReady);
    video.addEventListener('playing', onVideoReady);
    window.addEventListener('pointerdown', syncVideoPlayback, { passive: true });
    window.addEventListener('touchstart', syncVideoPlayback, { passive: true });
    window.addEventListener('keydown', syncVideoPlayback);
    document.addEventListener('visibilitychange', syncVideoPlayback);

    // Si le navigateur met la vidéo en pause après l'ouverture initiale, on la relance.
    const playWatchdog = window.setInterval(() => {
      if (!document.hidden && hasOpenedOnce) syncVideoPlayback();
    }, 500);

    const updateScroll = () => {
      const rect = container.getBoundingClientRect();
      const scrollTop = Math.max(0, -rect.top) * 2;
      const maxScrollTop = Math.max(1, container.offsetHeight - window.innerHeight);
      const scrollFraction = scrollTop / maxScrollTop;
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.ceil(scrollFraction * FRAME_COUNT),
      );

      if (!hasOpenedOnce && frameIndex >= VIDEO_PLAY_FRAME_THRESHOLD) {
        hasOpenedOnce = true;
        revealStartTime = performance.now();
        syncVideoPlayback();
      }

      updateImage(frameIndex + 1);
    };

    let rafId = 0;
    const renderLoop = () => {
      if (disposed) return;
      if (hasOpenedOnce && uniforms.uWindowReveal.value < 1) {
        const elapsed = performance.now() - revealStartTime;
        const t = Math.min(1, elapsed / 420);
        uniforms.uWindowReveal.value = 1 - Math.pow(1 - t, 3);
      }
      if (!uniforms.uVideoReady.value && video.readyState >= 2) {
        onVideoReady();
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };

    updateScroll();
    renderLoop();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearInterval(playWatchdog);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.removeEventListener('pointerdown', syncVideoPlayback);
      window.removeEventListener('touchstart', syncVideoPlayback);
      window.removeEventListener('keydown', syncVideoPlayback);
      document.removeEventListener('visibilitychange', syncVideoPlayback);
      video.removeEventListener('loadedmetadata', onVideoReady);
      video.removeEventListener('loadeddata', onVideoReady);
      video.removeEventListener('canplay', onVideoReady);
      video.removeEventListener('canplaythrough', onVideoReady);
      video.removeEventListener('playing', onVideoReady);
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
      plane.geometry.dispose();
      material.dispose();
      frameTexture.dispose();
      videoTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div ref={containerRef} className="sticky-container">
      <div className="sticky-element">
        <div className="hero-container">
          <canvas
            ref={canvasRef}
            id="canvas"
            width={FRAME_WIDTH}
            height={FRAME_HEIGHT}
            aria-label="Séquence MacBook animée au scroll avec la vidéo ALTER sur l’écran"
          />
        </div>
      </div>
    </div>
  );
};
