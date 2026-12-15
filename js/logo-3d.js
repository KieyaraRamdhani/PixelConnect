// Interactive 3D presentation of the original Pixel Connect logo.
// The supplied PNG is mapped directly to the front face; it is not redrawn.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const stage = document.querySelector(".logo-3d-stage");
const canvas = document.querySelector(".logo-3d-canvas");

if (stage && canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    try {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(0, 0, 9);

        const group = new THREE.Group();
        scene.add(group);

        const logoWidth = 6.2;
        const logoHeight = logoWidth * (293 / 652);

        // A softly lit 3D backing gives the flat, exact logo texture physical depth.
        const backingGeometry = new THREE.BoxGeometry(logoWidth + 0.16, logoHeight + 0.16, 0.22);
        const backingMaterial = new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 } },
            vertexShader: `
                varying vec2 vUv;
                varying vec3 vPosition;
                void main() {
                    vUv = uv;
                    vPosition = position;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform float uTime;
                varying vec2 vUv;
                varying vec3 vPosition;
                void main() {
                    vec2 p = vUv - 0.5;
                    float sweep = sin((p.x * 3.2 + p.y * 1.8) - uTime * 0.65);
                    float glow = smoothstep(0.25, 0.98, sweep) * 0.16;
                    vec3 navy = vec3(0.078, 0.129, 0.239);
                    vec3 blue = vec3(0.48, 0.64, 0.76);
                    vec3 coral = vec3(1.0, 0.42, 0.36);
                    vec3 base = mix(navy, blue, clamp(vUv.y * 0.72 + 0.12, 0.0, 1.0));
                    base = mix(base, coral, glow * 0.55);
                    float edge = smoothstep(0.0, 0.12, min(min(vUv.x, 1.0-vUv.x), min(vUv.y, 1.0-vUv.y)));
                    gl_FragColor = vec4(mix(navy, base, edge), 1.0);
                }
            `
        });
        const backing = new THREE.Mesh(backingGeometry, backingMaterial);
        group.add(backing);

        // The logo face uses the original repository image without shader distortion.
        const textureLoader = new THREE.TextureLoader();
        textureLoader.load(
            new URL("../assets/logos/pixelconnectlogo.png", import.meta.url).href,
            (texture) => {
                texture.colorSpace = THREE.SRGBColorSpace;
                texture.minFilter = THREE.LinearMipmapLinearFilter;
                texture.magFilter = THREE.LinearFilter;
                const logoMaterial = new THREE.ShaderMaterial({
                    uniforms: { uLogo: { value: texture } },
                    vertexShader: `
                        varying vec2 vUv;
                        void main() {
                            vUv = uv;
                            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                        }
                    `,
                    fragmentShader: `
                        uniform sampler2D uLogo;
                        varying vec2 vUv;
                        void main() {
                            gl_FragColor = texture2D(uLogo, vUv);
                        }
                    `
                });
                const face = new THREE.Mesh(new THREE.PlaneGeometry(logoWidth, logoHeight), logoMaterial);
                face.position.z = 0.125;
                group.add(face);
                stage.classList.add("is-ready");
            },
            undefined,
            () => { renderer.dispose(); }
        );

        const pointer = { x: 0, y: 0 };
        stage.addEventListener("pointermove", (event) => {
            const bounds = stage.getBoundingClientRect();
            pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
            pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
        });
        stage.addEventListener("pointerleave", () => { pointer.x = 0; pointer.y = 0; });

        const resize = () => {
            const bounds = stage.getBoundingClientRect();
            const width = Math.max(1, bounds.width);
            const height = Math.max(1, bounds.height);
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.position.z = width < 600 ? 10.5 : 9;
            camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(stage);
        resize();

        const clock = new THREE.Clock();
        let frame = 0;
        const render = () => {
            frame = requestAnimationFrame(render);
            const time = clock.getElapsedTime();
            backingMaterial.uniforms.uTime.value = time;
            group.rotation.y += (pointer.x * 0.16 - group.rotation.y) * 0.035;
            group.rotation.x += (-pointer.y * 0.12 - group.rotation.x) * 0.035;
            group.position.y = Math.sin(time * 0.8) * 0.07;
            renderer.render(scene, camera);
        };
        render();

        window.addEventListener("pagehide", () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            renderer.dispose();
        }, { once: true });
    } catch (error) {
        console.warn("Pixel Connect 3D logo could not start; showing the original logo instead.", error);
    }
}
