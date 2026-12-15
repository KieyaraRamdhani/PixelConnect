// Interactive 3D reaching hands inspired by Michelangelo's Creation of Adam.
// The hands are built from custom Three.js geometry and shaded as carved marble.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

const stage = document.querySelector(".hands-stage");
const canvas = document.querySelector(".logo-3d-canvas");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (stage && canvas && !reducedMotion.matches) {
    try {
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.set(0, 0, 11);

        const marble = new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 } },
            vertexShader: `
                varying vec3 vWorld;
                varying vec3 vNormal;
                void main() {
                    vec4 world = modelMatrix * vec4(position, 1.0);
                    vWorld = world.xyz;
                    vNormal = normalize(mat3(modelMatrix) * normal);
                    gl_Position = projectionMatrix * viewMatrix * world;
                }
            `,
            fragmentShader: `
                uniform float uTime;
                varying vec3 vWorld;
                varying vec3 vNormal;
                float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
                float noise(vec3 p) {
                    vec3 i = floor(p), f = fract(p);
                    f = f*f*(3.0-2.0*f);
                    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),
                                   mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),
                                   mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
                }
                void main() {
                    vec3 n = normalize(vNormal);
                    float veins = noise(vWorld * 5.0 + vec3(0.0, uTime * 0.025, 0.0));
                    float fine = noise(vWorld * 17.0);
                    float marbleVein = smoothstep(0.57, 0.72, veins * 0.72 + fine * 0.28);
                    vec3 stone = mix(vec3(0.91,0.89,0.83), vec3(0.69,0.72,0.73), marbleVein * 0.42);
                    vec3 lightDir = normalize(vec3(-0.35, 0.65, 1.0));
                    float diffuse = max(dot(n, lightDir), 0.0);
                    float rim = pow(1.0 - max(dot(n, vec3(0.0,0.0,1.0)), 0.0), 2.0);
                    vec3 color = stone * (0.56 + diffuse * 0.55) + vec3(0.16,0.22,0.30) * rim * 0.18;
                    gl_FragColor = vec4(color, 1.0);
                }
            `
        });

        const sculpture = new THREE.Group();
        scene.add(sculpture);

        // Join two points with a tapered marble segment and rounded joints.
        function segment(parent, start, end, radiusStart, radiusEnd = radiusStart) {
            const a = new THREE.Vector3(...start);
            const b = new THREE.Vector3(...end);
            const direction = new THREE.Vector3().subVectors(b, a);
            const geometry = new THREE.CylinderGeometry(radiusEnd, radiusStart, direction.length(), 12, 1);
            const mesh = new THREE.Mesh(geometry, marble);
            mesh.position.copy(a).add(b).multiplyScalar(0.5);
            mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
            parent.add(mesh);
            const joint = new THREE.Mesh(new THREE.SphereGeometry(radiusStart, 12, 10), marble);
            joint.position.copy(a);
            parent.add(joint);
        }

        function makeReachingHand() {
            const hand = new THREE.Group();
            // Forearm and wrist taper into the palm.
            segment(hand, [-5.15, -0.12, -0.12], [-2.35, 0.08, 0], 0.43, 0.34);
            segment(hand, [-2.35, 0.08, 0], [-1.95, 0.12, 0], 0.34, 0.31);

            const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), marble);
            palm.position.set(-1.73, 0.12, 0);
            palm.scale.set(0.66, 0.48, 0.27);
            hand.add(palm);

            // Four gently separated fingers reach toward the opposite hand.
            const fingers = [
                { y: 0.48, tip: -0.93, r: 0.105 },
                { y: 0.22, tip: -0.78, r: 0.11 },
                { y: -0.04, tip: -0.88, r: 0.10 },
                { y: -0.27, tip: -1.08, r: 0.085 }
            ];
            fingers.forEach((finger, index) => {
                const baseX = -1.28;
                const baseY = finger.y * 0.72;
                const midX = -0.93;
                const midY = finger.y;
                const tipX = finger.tip;
                const tipY = finger.y + (index === 0 ? 0.025 : 0);
                segment(hand, [baseX, baseY, 0.02], [midX, midY, 0.035], finger.r, finger.r * 0.82);
                segment(hand, [midX, midY, 0.035], [tipX, tipY, 0.04], finger.r * 0.82, finger.r * 0.56);
                const fingertip = new THREE.Mesh(new THREE.SphereGeometry(finger.r * 0.58, 12, 10), marble);
                fingertip.position.set(tipX, tipY, 0.04);
                hand.add(fingertip);
            });

            // The thumb angles down and inward, giving the silhouette a human gesture.
            segment(hand, [-1.62, -0.12, 0.12], [-1.28, -0.48, 0.13], 0.15, 0.12);
            segment(hand, [-1.28, -0.48, 0.13], [-0.99, -0.53, 0.13], 0.12, 0.075);
            return hand;
        }

        const leftHand = makeReachingHand();
        leftHand.position.x = -0.15;
        sculpture.add(leftHand);

        const rightHand = makeReachingHand();
        rightHand.scale.x = -1;
        rightHand.position.x = 0.15;
        sculpture.add(rightHand);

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
            camera.position.z = width < 650 ? 14 : 11;
            camera.updateProjectionMatrix();
            sculpture.scale.setScalar(width < 520 ? 0.78 : width < 800 ? 0.9 : 1);
        };
        const observer = new ResizeObserver(resize);
        observer.observe(stage);
        resize();

        const clock = new THREE.Clock();
        let frame = 0;
        const render = () => {
            frame = requestAnimationFrame(render);
            const time = clock.getElapsedTime();
            marble.uniforms.uTime.value = time;
            sculpture.rotation.y += (pointer.x * 0.10 - sculpture.rotation.y) * 0.025;
            sculpture.rotation.x += (-pointer.y * 0.06 - sculpture.rotation.x) * 0.025;
            sculpture.position.y = Math.sin(time * 0.65) * 0.045;
            renderer.render(scene, camera);
        };
        render();

        window.addEventListener("pagehide", () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            renderer.dispose();
        }, { once: true });
        stage.classList.add("is-ready");
    } catch (error) {
        console.warn("The 3D marble hands could not start.", error);
    }
}
