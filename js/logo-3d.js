// Pixel Connect mascot — render the repository's GLB model with Three.js.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const stage = document.querySelector(".mascot-stage");
const canvas = document.querySelector(".mascot-canvas");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (stage && canvas) {
    let renderer;
    let observer;
    let frame = 0;
    let disposed = false;

    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.01, 1000);

        scene.add(new THREE.HemisphereLight(0xfff8eb, 0x24324a, 2.1));

        const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
        keyLight.position.set(-3, 5, 6);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xdbe8f1, 2);
        fillLight.position.set(4, 1, 3);
        scene.add(fillLight);

        const rimLight = new THREE.PointLight(0xff6b5b, 18, 30);
        rimLight.position.set(0, 2.5, -2);
        scene.add(rimLight);

        const mascotRoot = new THREE.Group();
        scene.add(mascotRoot);

        const loader = new GLTFLoader();
        // Resolve from this script so the model works on both a custom domain
        // and GitHub Pages' /PixelConnect/ project path.
        const modelUrl = new URL("../assets/model/mascotmodel.glb", import.meta.url).href;

        loader.load(
            modelUrl,
            (gltf) => {
                if (disposed) return;

                const mascot = gltf.scene;
                mascotRoot.add(mascot);
                mascot.updateMatrixWorld(true);

                // Centre and normalise the model regardless of its authoring units.
                const bounds = new THREE.Box3().setFromObject(mascot);
                const size = bounds.getSize(new THREE.Vector3());
                const center = bounds.getCenter(new THREE.Vector3());
                const largestDimension = Math.max(size.x, size.y, size.z);

                if (!Number.isFinite(largestDimension) || largestDimension <= 0) {
                    throw new Error("The mascot model has no measurable geometry.");
                }

                mascot.position.sub(center);
                mascot.scale.setScalar(3.7 / largestDimension);
                mascot.updateMatrixWorld(true);

                mascot.traverse((object) => {
                    if (!object.isMesh) return;
                    object.castShadow = true;
                    object.receiveShadow = true;

                    const materials = Array.isArray(object.material)
                        ? object.material
                        : [object.material];

                    materials.filter(Boolean).forEach((material) => {
                        if (material.map) material.map.colorSpace = THREE.SRGBColorSpace;
                        material.needsUpdate = true;
                    });
                });

                // Fit the camera to the actual model bounds instead of relying
                // on a fixed camera distance that can crop differently sized GLBs.
                const fittedBounds = new THREE.Box3().setFromObject(mascot);
                const sphere = fittedBounds.getBoundingSphere(new THREE.Sphere());
                const modelRadius = Math.max(sphere.radius, 0.1);
                const baseDistance = modelRadius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2));

                const resize = () => {
                    const rect = stage.getBoundingClientRect();
                    const width = Math.max(1, Math.round(rect.width));
                    const height = Math.max(1, Math.round(rect.height));

                    renderer.setSize(width, height, false);
                    camera.aspect = width / height;

                    // Add breathing room on narrow screens and keep the full
                    // character visible above the copy panel.
                    const mobilePadding = width < 600 ? 1.5 : 1.28;
                    camera.position.set(0, 0, baseDistance * mobilePadding);
                    camera.lookAt(0, 0, 0);
                    camera.near = Math.max(0.01, baseDistance / 100);
                    camera.far = baseDistance * 20;
                    camera.updateProjectionMatrix();
                };

                observer = new ResizeObserver(resize);
                observer.observe(stage);
                resize();

                const pointer = { x: 0, y: 0 };
                stage.addEventListener("pointermove", (event) => {
                    const rect = stage.getBoundingClientRect();
                    pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
                    pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
                });
                stage.addEventListener("pointerleave", () => {
                    pointer.x = 0;
                    pointer.y = 0;
                });

                const clock = new THREE.Clock();
                const render = () => {
                    if (disposed) return;

                    const time = clock.getElapsedTime();
                    mascotRoot.rotation.y += (pointer.x * 0.16 - mascotRoot.rotation.y) * 0.035;
                    mascotRoot.rotation.x += (-pointer.y * 0.08 - mascotRoot.rotation.x) * 0.035;
                    mascotRoot.position.y = reducedMotion.matches ? 0 : Math.sin(time * 1.05) * 0.075;
                    rimLight.intensity = reducedMotion.matches ? 16 : 16 + Math.sin(time * 1.4) * 2;

                    renderer.render(scene, camera);
                    if (!reducedMotion.matches) frame = requestAnimationFrame(render);
                };

                stage.classList.remove("has-model-error");
                stage.classList.add("is-ready");
                render();
            },
            undefined,
            (error) => {
                console.error("Pixel Connect mascot model could not be loaded:", modelUrl, error);
                stage.classList.add("has-model-error");
            }
        );

        window.addEventListener("pagehide", () => {
            disposed = true;
            cancelAnimationFrame(frame);
            if (observer) observer.disconnect();
            renderer.dispose();
        }, { once: true });
    } catch (error) {
        console.error("The Pixel Connect 3D mascot scene could not start.", error);
        stage.classList.add("has-model-error");
    }
}
