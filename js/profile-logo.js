import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export function initProfileLogo() {
  const host = document.querySelector('[data-logo-3d]');
  const canvas = document.querySelector('[data-logo-canvas]');
  if (!host || !canvas) return;

  let renderer;
  let model;
  let frame;
  let visible = true;
  let targetX = 0;
  let targetY = -0.18;
  let spinY = 0;
  let angle = 0;

  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 4.4);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0xffffff, 0x244b36, 2));
    const key = new THREE.DirectionalLight(0xffedc1, 4);
    key.position.set(-3, 4, 5);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xcee49f, 3.2);
    rim.position.set(3, 1, -2);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    const render = () => {
      if (model) {
        spinY += 0.014;
        angle += 0.012;
        group.rotation.x += (targetX - group.rotation.x) * 0.06;
        group.rotation.y = spinY + targetY;
        group.rotation.z = Math.sin(angle * 0.45) * 0.025;
        group.position.y = Math.sin(angle) * 0.035;
      }
      renderer.render(scene, camera);
    };

    let last = 0;
    const loop = (time) => {
      if (visible && !document.hidden) {
        if (time - last > 16) {
          render();
          last = time;
        }
        frame = requestAnimationFrame(loop);
      }
    };

    const resume = () => {
      cancelAnimationFrame(frame);
      render();
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      render();
    };

    new ResizeObserver(resize).observe(host);
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        resume();
      },
      { rootMargin: '100px' },
    ).observe(host);
    document.addEventListener('visibilitychange', resume);

    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(
      './media/stratonally/hero-sculpture.glb',
      (gltf) => {
        model = gltf.scene;
        const logoMaterial = new THREE.MeshStandardMaterial({
          color: 0xcee49f,
          roughness: 0.32,
          metalness: 0.35,
        });
        model.traverse((child) => {
          if (child.isMesh) {
            child.material = logoMaterial;
          }
        });
        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        const size = bounds.getSize(new THREE.Vector3());
        model.position.sub(center);
        const scale = 2.05 / Math.max(size.x, size.y, size.z);
        group.scale.setScalar(scale);
        group.add(model);
        group.rotation.set(0, -0.18, -0.025);
        host.classList.add('is-loaded');
        resize();
        resume();
      },
      undefined,
      () => {
        canvas.hidden = true;
      },
    );

    canvas.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      targetY = -0.18 + ((event.clientX - rect.left) / rect.width - 0.5) * 0.9;
      targetX = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
    });

    canvas.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = -0.18;
    });

    window.addEventListener('pagehide', (event) => {
      cancelAnimationFrame(frame);
      if (!event.persisted) {
        renderer.dispose();
        environment.dispose();
      }
    });
    window.addEventListener('pageshow', resume);
  } catch (err) {
    console.warn('3D logo unavailable:', err);
  }
}
