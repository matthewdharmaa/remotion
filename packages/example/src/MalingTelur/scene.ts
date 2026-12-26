import {Easing, interpolate, random} from 'remotion';
import * as THREE from 'three';
import {material} from './build';
import {makeHen, makeKid} from './characters';
import {makeSky, makeStreet} from './street';

const TAU = Math.PI * 2;
const SPEED = 11;
const STRIDE = 2.5;
const LAND = 2.8;
const SKID = 6.05;
const STOP = 6.6;
const HOP = 1.9;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = (t: number, input: number[], output: number[]) =>
	interpolate(t, input, output, {...clamp, easing: Easing.inOut(Easing.cubic)});
const pop = (t: number, input: number[], output: number[]) =>
	interpolate(t, input, output, {
		...clamp,
		easing: Easing.out(Easing.back(1.7)),
	});

const kidZ = (t: number) => {
	if (t <= SKID) {
		return t * SPEED;
	}

	// Constant deceleration that starts at running speed
	const d = STOP - SKID;
	const u = Math.min(1, (t - SKID) / d);
	return SKID * SPEED + SPEED * d * (u - (u * u) / 2);
};

const henZ = (t: number) =>
	kidZ(t) -
	interpolate(t, [2.1, LAND, 4.4, 6, 6.9], [30, 15, 12.5, 12, 8.4], clamp);

const SHOTS = [0, 66, 132, 156, 181];

export const createScene = (
	canvas: HTMLCanvasElement,
	width: number,
	height: number,
) => {
	const renderer = new THREE.WebGLRenderer({
		canvas,
		preserveDrawingBuffer: true,
		powerPreference: 'high-performance',
	});
	renderer.setPixelRatio(1);
	renderer.setSize(width, height, false);
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = THREE.PCFShadowMap;
	renderer.autoClear = false;

	const scene = new THREE.Scene();
	scene.fog = new THREE.Fog('#a8d4ec', 55, 190);
	const sky = makeSky();
	const kid = makeKid();
	const hen = makeHen();
	hen.root.scale.setScalar(1.22);
	scene.add(sky, makeStreet(), kid.root, hen.root);
	scene.add(new THREE.HemisphereLight('#cfe6ff', '#c79a68', 1.75));
	const sun = new THREE.DirectionalLight('#fff0cf', 3);
	sun.castShadow = true;
	sun.shadow.mapSize.set(2048, 2048);
	Object.assign(sun.shadow.camera, {
		left: -26,
		right: 26,
		top: 30,
		bottom: -30,
		near: 1,
		far: 110,
	});
	sun.shadow.bias = -0.0006;
	sun.shadow.normalBias = 0.04;
	scene.add(sun, sun.target);

	const puffs = new Array(26).fill(true).map(() => {
		const mesh = new THREE.Mesh(
			new THREE.IcosahedronGeometry(1, 2),
			new THREE.MeshLambertMaterial({
				color: '#d9bd90',
				emissive: '#c9a878',
				emissiveIntensity: 0.35,
			}),
		);
		scene.add(mesh);
		return mesh;
	});
	const feathers = new Array(22).fill(true).map((_, i) => {
		const mesh = new THREE.Mesh(
			new THREE.BoxGeometry(0.3, 0.9, 0.06),
			new THREE.MeshLambertMaterial({color: i % 3 ? '#fff4df' : '#d9793f'}),
		);
		mesh.castShadow = true;
		scene.add(mesh);
		return mesh;
	});

	const poseKid = (t: number) => {
		const stopped = ease(t, [SKID, STOP], [0, 1]);
		const run = 1 - stopped;
		const phase = Math.min(t, SKID + 0.2) * STRIDE * TAU;
		const swing = Math.sin(phase);
		const settle =
			Math.exp(-Math.max(0, t - STOP) * 5) *
			Math.sin((t - STOP) * 17) *
			(t > STOP ? 1 : 0);
		const skid = interpolate(
			t,
			[SKID, SKID + 0.12, STOP, STOP + 0.22],
			[0, 1, 1, 0],
			clamp,
		);
		const tremble = t > 6.9 ? Math.sin(t * 95) * 0.018 : 0;
		const offer = pop(t, [7.35, 7.7], [0, 1]);
		const breathe = Math.sin(t * 7) * stopped;

		kid.root.position.set(
			Math.sin(t * 1.9) * 0.7 * run + tremble,
			(0.5 + 0.5 * Math.cos(phase * 2)) * 0.42 * run,
			kidZ(t),
		);
		kid.root.rotation.y = Math.cos(t * 1.9) * 0.1 * run;
		kid.hips.rotation.set(
			0.24 * run - 0.42 * skid + settle * 0.1,
			swing * 0.16 * run,
			Math.cos(phase) * 0.05 * run,
		);
		kid.legL.rotation.x = -swing * 1.08 * run - 0.3 * skid;
		kid.legR.rotation.x = swing * 1.08 * run - 0.75 * skid;
		kid.torso.rotation.set(settle * 0.08, -swing * 0.3 * run, 0);
		kid.torso.scale.y = 1 + breathe * 0.012 + settle * 0.03;
		kid.armL.rotation.set(
			swing * 1.25 * run - 0.7 * skid - offer * 1.35,
			0,
			0.14 + skid * 0.7 + breathe * 0.02 - offer * 0.32,
		);
		// The egg arm stays up while running and comes forward as an offering
		kid.armR.rotation.set(
			interpolate(
				offer,
				[0, 1],
				[-2.75 + Math.sin(phase * 2) * 0.1 * run + settle * 0.15, -1.5],
			),
			0,
			interpolate(offer, [0, 1], [-0.18, 0.32]),
		);
		kid.tail.rotation.x =
			1.05 * run +
			Math.sin(phase * 2 - 1) * 0.25 * run -
			skid * 0.8 +
			settle * 0.5;
		kid.tuft.rotation.x =
			-0.4 * run +
			Math.sin(phase * 2 - 0.8) * 0.2 * run +
			skid * 0.5 +
			settle * 0.4;

		const glance =
			interpolate(t, [1.15, 1.35, 1.75, 1.95], [0, 1, 1, 0], {
				...clamp,
				easing: Easing.inOut(Easing.quad),
			}) +
			interpolate(t, [3.15, 3.3, 3.9, 4.1], [0, 1, 1, 0], {
				...clamp,
				easing: Easing.inOut(Easing.quad),
			});
		const lookUp = ease(t, [6.95, 7.2], [0, 1]);
		kid.head.rotation.set(
			-0.18 * run +
				Math.sin(phase * 2 - 0.5) * 0.06 * run +
				skid * 0.2 -
				lookUp * 0.26 +
				settle * 0.1,
			glance * 0.85 + swing * 0.1 * run,
			glance * 0.08 + lookUp * 0.1,
		);
		const panic = pop(t, [LAND, LAND + 0.15], [0, 1]);
		const blink = Math.min(
			...[0.55, 1.2, 2.3, 5.2, 6.75].map((b) =>
				interpolate(t, [b, b + 0.06, b + 0.13], [1, 0.08, 1], clamp),
			),
		);
		for (const [e, side] of [
			[kid.eyeL, 1],
			[kid.eyeR, -1],
		] as const) {
			e.lid.scale.set(1 + panic * 0.12, (1 + panic * 0.2) * blink, 1);
			e.pupil.position.set(glance * 0.09 + lookUp * 0.06, lookUp * 0.13, 0.012);
			e.pupil.scale.setScalar(1 - panic * 0.22);
			const brow = side === 1 ? kid.browL : kid.browR;
			brow.position.y = 0.5 + panic * 0.1;
			brow.rotation.z = side * interpolate(panic, [0, 1], [0.08, -0.38]);
		}

		const talk =
			Math.abs(Math.sin(t * 13)) *
			interpolate(t, [0.1, 0.2, 1.7, 1.8], [0, 1, 1, 0], clamp);
		kid.mouth.scale.set(
			1 - panic * 0.12,
			Math.max(0.35 + talk * 0.9, panic * (1.35 + Math.sin(t * 40) * 0.12)) *
				(1 - lookUp * 0.55),
			1,
		);
	};

	const poseHen = (t: number) => {
		hen.root.visible = t > 2.05;
		const stopped = ease(t, [6, 6.9], [0, 1]);
		const after = Math.max(0, t - LAND);
		const cycle = after * HOP;
		const hop =
			Math.abs(Math.sin(cycle * Math.PI)) * (t > LAND ? 1 : 0) * (1 - stopped);
		const fall =
			t < LAND
				? 22 * (1 - Math.pow(interpolate(t, [2.05, LAND], [0, 1], clamp), 2))
				: 0;
		const impact = t > LAND ? Math.exp(-after * 7) * Math.cos(after * 21) : 0;
		const step = Math.sin(cycle * Math.PI);
		const loom = ease(t, [6.75, 7.25], [0, 1]);
		hen.root.position.set(
			Math.sin(t * 1.4) * 0.5 * (1 - stopped),
			fall + hop * 2.1,
			henZ(t),
		);
		hen.root.scale.set(
			1.22 * (1 + impact * 0.16),
			1.22 * (1 - impact * 0.26 + hop * 0.05),
			1.22 * (1 + impact * 0.16),
		);
		hen.body.rotation.set(
			0.16 * (1 - stopped) - hop * 0.18 + loom * 0.24,
			0,
			step * 0.1 * (1 - stopped),
		);
		hen.body.position.y = 4.6 + Math.sin(t * 5) * 0.07;
		const falling = t < LAND ? 1 : 0;
		const flap = falling
			? 1.45 + Math.sin(t * 42) * 0.55
			: hop * 1.35 +
				Math.max(0, impact) +
				pop(t, [7.1, 7.4], [0, 1]) * (1.05 + Math.sin(t * 24) * 0.12);
		hen.wingL.rotation.z = 0.12 + flap;
		hen.wingR.rotation.z = -0.12 - flap;
		hen.neck.rotation.x = 0.16 - hop * 0.3 + loom * 0.42 + impact * 0.2;
		hen.head.rotation.set(
			-0.12 + hop * 0.28 + loom * 0.12,
			0,
			Math.sin(t * 3.1) * 0.05 + loom * 0.12,
		);
		hen.beak.rotation.x =
			0.1 + Math.max(0, Math.sin(t * 17)) * 0.42 * (t > 7.05 ? 0.6 : 1);
		hen.tail.rotation.x = Math.sin(cycle * TAU - 0.7) * 0.2 * (1 - stopped);
		hen.legL.rotation.x = falling ? -0.5 : -step * 0.85 * (1 - stopped);
		hen.legR.rotation.x = falling ? -0.5 : step * 0.85 * (1 - stopped);
	};

	const poseParticles = (t: number) => {
		puffs.forEach((mesh, i) => {
			let age = -1;
			let size = 0;
			if (i < 10) {
				// One puff per footfall, recycled
				const last = Math.floor(Math.min(t, SKID) * STRIDE * 2) - i;
				const born = last / (STRIDE * 2);
				age = last >= 0 ? (t - born) / 0.6 : -1;
				size = 0.5;
				mesh.position.set(
					(last % 2 ? 0.6 : -0.6) + random(`puff-${last}`) * 0.4,
					0.25 + age * 0.9,
					kidZ(born) - 0.6,
				);
			} else if (i < 20) {
				const angle = ((i - 10) / 10) * TAU;
				age = (t - LAND) / 0.75;
				size = 1.7;
				const r = 3 + 6 * (1 - Math.pow(1 - Math.min(1, Math.max(0, age)), 3));
				mesh.position.set(
					Math.cos(angle) * r,
					0.7 + age,
					henZ(LAND) + Math.sin(angle) * r,
				);
			} else {
				const born = SKID + (i - 20) * 0.08;
				age = (t - born) / 0.7;
				size = 0.75;
				mesh.position.set(
					(i % 2 ? 1 : -1) * (0.7 + age),
					0.3 + age * 0.8,
					kidZ(born) + 0.8,
				);
			}

			const alive = age > 0 && age < 1;
			mesh.visible = alive;
			const radius = alive
				? size * Math.sin(Math.PI * Math.pow(age, 0.45)) + 0.001
				: 0.001;
			mesh.scale.set(radius, radius * 0.7, radius);
		});
		feathers.forEach((mesh, i) => {
			const born = i < 14 ? LAND : 3.2 + (i - 14) * 0.38;
			const age = t - born;
			mesh.visible = age > 0 && age < 2.4;
			const angle = random(`feather-a-${i}`) * TAU;
			const v = 3 + random(`feather-v-${i}`) * 5;
			const drag = 1 - Math.exp(-Math.max(0, age) * 2);
			mesh.position.set(
				Math.cos(angle) * v * drag,
				Math.max(0.1, 6 + drag * 6 * random(`feather-y-${i}`) - age * 2.6),
				henZ(born) + Math.sin(angle) * v * drag + age * 4,
			);
			mesh.rotation.set(age * 5 + i, age * 3 + i, Math.sin(age * 6 + i));
		});
	};

	const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 500);
	const target = new THREE.Vector3();
	const poseCamera = (t: number, shot: number) => {
		const z = kidZ(t);
		const s = (t * 30 - SHOTS[shot]) / 30;
		let focus = 14;
		let aperture = 0.05;
		if (shot === 0) {
			camera.position.set(
				2.1 - s * 0.9,
				3.5,
				z + 13.2 - ease(s, [0, 2.2], [0, 2.2]),
			);
			target.set(-0.45, 3.15, z);
			camera.fov = 40;
			focus = camera.position.distanceTo(target) - 0.6;
			aperture = 0.075;
		} else if (shot === 1) {
			const back = ease(s, [0.35, 1], [0, 1]);
			camera.position.set(-2.6 + s * 0.8, 1.7, z + 13.5 + back * 2.5);
			target.set(0, 4.2 + back * 1.2, z - 3);
			camera.fov = 48;
			focus = 17;
			aperture = 0.05;
		} else if (shot === 2) {
			camera.position.set(6.8, 2.4, z + 11 - s * 3);
			target.set(-0.9, 4.6, z - 3.4);
			camera.fov = 62;
			focus = 13;
			aperture = 0.03;
		} else if (shot === 3) {
			camera.position.set(0, 37 - s * 5, z - 11);
			target.set(0, 0, z - 5.5);
			camera.fov = 46;
			focus = 31;
			aperture = 0.03;
		} else {
			const out = ease(t, [6.8, 7.4], [0, 1]);
			camera.position.set(
				1.2 - out * 1.9,
				5 - out * 3,
				z + 8.6 + out * 5.6 - s * 0.25,
			);
			target.set(0, 4.4 + out * 1.9, z);
			camera.fov = 42 + out * 8;
			focus = 8.4 + out * 6;
			aperture = 0.12 - out * 0.07;
		}

		const impact = t > LAND ? Math.exp(-(t - LAND) * 5) : 0;
		const steps =
			t > LAND && t < 6 ? Math.exp(-(((t - LAND) * HOP) % 1) * 6) * 0.13 : 0;
		const shake = impact * 0.42 + steps;
		target.x +=
			Math.sin(t * 2.3) * (shot === 3 ? 0 : 0.08) +
			Math.sin(t * 47) * shake * 0.5;
		target.y += Math.sin(t * 3.1 + 1) * 0.07 + Math.sin(t * 55 + 2) * shake;
		camera.updateProjectionMatrix();
		return {focus, aperture, z};
	};

	// Accumulation: every sample moves time, lens, sun and subpixel offset a little
	const options = {
		type: THREE.HalfFloatType,
		minFilter: THREE.LinearFilter,
		magFilter: THREE.LinearFilter,
	} as const;
	const sampleTarget = new THREE.WebGLRenderTarget(width, height, options);
	const sumTarget = new THREE.WebGLRenderTarget(width, height, {
		...options,
		depthBuffer: false,
	});
	const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
	const vertexShader =
		'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
	const addMaterial = new THREE.ShaderMaterial({
		uniforms: {map: {value: sampleTarget.texture}, weight: {value: 1}},
		vertexShader,
		fragmentShader:
			'uniform sampler2D map; uniform float weight; varying vec2 u; void main(){gl_FragColor=vec4(texture2D(map,u).rgb*weight,1.);}',
		blending: THREE.CustomBlending,
		blendSrc: THREE.OneFactor,
		blendDst: THREE.OneFactor,
		depthTest: false,
		depthWrite: false,
	});
	const outputMaterial = new THREE.ShaderMaterial({
		uniforms: {map: {value: sumTarget.texture}},
		vertexShader,
		fragmentShader: `uniform sampler2D map; varying vec2 u;
			void main(){
				vec3 c=texture2D(map,u).rgb;
				c=c/(1.+max(vec3(0.),c-.75)*.45);
				c=mix(vec3(dot(c,vec3(.21,.72,.07))),c,1.14);
				c*=1.-.32*smoothstep(.45,.95,length((u-.5)*vec2(.85,1.)));
				c=clamp(c,0.,1.);
				gl_FragColor=vec4(mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)),1.);
			}`,
		depthTest: false,
		depthWrite: false,
	});
	const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), addMaterial);
	quad.frustumCulled = false;
	const quadScene = new THREE.Scene();
	quadScene.add(quad);
	const right = new THREE.Vector3();
	const up = new THREE.Vector3();
	const forward = new THREE.Vector3();

	return {
		render: (frame: number, fps: number, samples: number) => {
			let shot = SHOTS.length - 1;
			while (frame < SHOTS[shot]) {
				shot--;
			}

			renderer.setRenderTarget(sumTarget);
			renderer.setClearColor('#000000', 1);
			renderer.clear();
			for (let i = 0; i < samples; i++) {
				const t = (frame + ((i + 0.5) / samples) * 0.5) / fps;
				poseKid(t);
				poseHen(t);
				poseParticles(t);
				const {focus, aperture, z} = poseCamera(t, shot);

				sky.position.z = z;
				const lens = i * 2.399963;
				const radius = Math.sqrt((i + 0.5) / samples);
				sun.target.position.set(0, 0, z - 2);
				sun.position.set(
					-20 + Math.cos(lens) * radius * 0.9,
					29,
					z + 25 + Math.sin(lens) * radius * 0.9,
				);

				camera.lookAt(target);
				camera.updateMatrixWorld();
				camera.matrixWorld.extractBasis(right, up, forward);
				const focal = camera.position.clone().addScaledVector(forward, -focus);
				camera.position
					.addScaledVector(right, Math.cos(lens) * radius * aperture)
					.addScaledVector(up, Math.sin(lens) * radius * aperture);
				camera.up.copy(up);
				camera.lookAt(focal);
				camera.up.set(0, 1, 0);
				camera.setViewOffset(
					width,
					height,
					((i * 0.7549) % 1) - 0.5,
					((i * 0.5698) % 1) - 0.5,
					width,
					height,
				);

				renderer.setRenderTarget(sampleTarget);
				renderer.clear();
				renderer.render(scene, camera);
				quad.material = addMaterial;
				addMaterial.uniforms.weight.value = 1 / samples;
				renderer.setRenderTarget(sumTarget);
				renderer.render(quadScene, quadCamera);
			}

			quad.material = outputMaterial;
			renderer.setRenderTarget(null);
			renderer.render(quadScene, quadCamera);
		},
		dispose: () => {
			scene.traverse((object) => {
				if (object instanceof THREE.Mesh) {
					object.geometry.dispose();
				}
			});
			material.dispose();
			sampleTarget.dispose();
			sumTarget.dispose();
			renderer.dispose();
		},
	};
};
