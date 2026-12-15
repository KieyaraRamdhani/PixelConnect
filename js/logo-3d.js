// Pixel Connect mascot — loaded from the repository's GLB model asset.
// Three.js handles the scene and GLTFLoader loads the reusable 3D model.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js";

const stage = document.querySelector(".mascot-stage");
const canvas = document.querySelector(".mascot-canvas");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (stage && canvas) {
    let renderer;
    let observer;
    let frame = 0;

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
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0, 7);

        // Soft studio lighting complements the site's cream, navy and coral palette.
        scene.add(new THREE.HemisphereLight(0xfff8eb, 0x24324a, 2.1));

        const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
        keyLight.position.set(-3, 5, 6);
        scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xdbe8f1, 2.0);
        fillLight.position.set(4, 1, 3);
        scene.add(fillLight);

        const rimLight = new THREE.PointLight(0xff6b5b, 18, 18);
        rimLight.position.set(0, 2.5, -2);
        scene.add(rimLight);

        const mascotRoot = new THREE.Group();
        scene.add(mascotRoot);

        const loader = new GLTFLoader();
        loader.load(
            "assets/model/mascotmodel.glb",
            (gltf) => {
                const mascot = gltf.scene;
                mascotRoot.add(mascot);

                // Centre the model and size it consistently, whatever its source units.
                const bounds = new THREE.Box3().setFromObject(mascot);
                const size = bounds.getSize(new THREE.Vector3());
                const center = bounds.getCenter(new THREE.Vector3());
                mascot.position.sub(center);

                const largestDimension = Math.max(size.x, size.y, size.z) || 1;
                const targetSize = 3.7;
                mascot.scale.setScalar(targetSize / largestDimension);

                // Preserve authored materials and textures; enable correct colour handling.
                mascot.traverse((object) => {
                    if (!object.isMesh) return;
                    object.castShadow = true;
                    object.receiveShadow = true;
                    if (object.material) {
                        const materials = Array.isArray(object.material)
                            ? object.material
                            : [object.material];
                        materials.forEach((material) => {
                            if (material.map) material.map.colorSpace = THREE.SRGBColorSpace;
                            material.needsUpdate = true;
                        });
                    }
                });

                const resized = () => {
                    const rect = stage.getBoundingClientRect();
                    const width = Math.max(1, rect.width);
                    const height = Math.max(1, rect.height);
                    renderer.setSize(width, height, false);
                    camera.aspect = width / height;
                    camera.position.z = width < 600 ? 9 : 7;
                    camera.updateProjectionMatrix();

                    const fitScale = width < 520 ? 0.84 : width < 800 ? 0.94 : 1;
                    mascotRoot.scale.setScalar(fitScale);
                };

                observer = new ResizeObserver(resized);
                observer.observe(stage);
                resized();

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
                    renderer.render(scene, camera);
                    if (reducedMotion.matches) return;

                    frame = requestAnimationFrame(render);
                    const time = clock.getElapsedTime();
                    mascotRoot.rotation.y += (pointer.x * 0.16 - mascotRoot.rotation.y) * 0.035;
                    mascotRoot.rotation.x += (-pointer.y * 0.08 - mascotRoot.rotation.x) * 0.035;
                    mascotRoot.position.y = Math.sin(time * 1.05) * 0.075;
                    rimLight.intensity = 16 + Math.sin(time * 1.4) * 2;
                };

                stage.classList.add("is-ready");
                render();
            },
            undefined,
            (error) => {
                console.error("Pixel Connect mascot model could not be loaded.", error);
                stage.classList.add("has-model-error");
            }
        );

        window.addEventListener("pagehide", () => {
            cancelAnimationFrame(frame);
            if (observer) observer.disconnect();
            renderer.dispose();
        }, { once: true });
    } catch (error) {
        console.error("The Pixel Connect 3D scene could not start.", error);
    }
}
