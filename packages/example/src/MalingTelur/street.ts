import {random} from 'remotion';
import * as THREE from 'three';
import {Builder} from './build';

const WALLS = [
	'#f3dcae',
	'#7cc9bd',
	'#f2a07b',
	'#f6efe0',
	'#9fc6e8',
	'#f3c65f',
];
const TRIMS = [
	'#8b4a35',
	'#2f6f78',
	'#8f3b3b',
	'#3f7c62',
	'#355c8c',
	'#a34f2c',
];
const LEAVES = ['#5dbb3f', '#8ed14a', '#3c9a48', '#a9dc55'];

export const makeStreet = () => {
	const b = new Builder();
	const plane = new THREE.PlaneGeometry(1, 1);
	b.box([90, 1, 260], '#79c24a', [0, -0.62, 40]);
	b.box([14.4, 1, 260], '#b08f6d', [0, -0.52, 40]);
	for (let row = 0; row < 105; row++) {
		for (let col = -4; col <= 4; col++) {
			const shade = random(`tile-${row}-${col}`);
			b.add(
				plane,
				shade > 0.8 ? '#dcbf96' : shade > 0.35 ? '#e7cda4' : '#eed8b4',
				[col * 1.6 + (row % 2 ? 0.4 : -0.4), 0, row * 1.6 - 40],
				[-Math.PI / 2, 0, 0],
				[1.52, 1.52, 1],
			);
		}
	}

	for (const side of [-1, 1]) {
		b.soft([0.7, 0.45, 260], '#f4ead6', [side * 7.5, 0.05, 40], [0, 0, 0], 0.1);
		for (let i = 0; i < 15; i++) {
			const key = `${side}-${i}`;
			const z = i * 11.5 - 38;
			const x = side * 15.5;
			const face = side * 11.45;
			const pick = Math.floor(random(`house-${key}`) * 6);
			const wall = WALLS[pick];
			const trim = TRIMS[pick];
			const h = 6 + random(`height-${key}`) * 2.6;
			b.box([8, h, 9], wall, [x, h / 2, z]);
			b.box([8.3, 0.9, 9.3], trim, [x, 0.4, z]);
			// Gable: triangular prism plus two overhanging roof slabs
			b.add(
				new THREE.CylinderGeometry(1, 1, 1, 3),
				wall,
				[x, h + 0.9, z],
				[0, 0, Math.PI / 2],
				[1.8, 8, 5.2],
				true,
			);
			const roof =
				i % 3 === 0 ? '#c4452f' : i % 3 === 1 ? '#d9663b' : '#a83a3a';
			for (const s of [-1, 1]) {
				b.soft(
					[9.6, 0.45, 6.4],
					roof,
					[x, h + 1.42, z + s * 2.55],
					[s * 0.56, 0, 0],
					0.15,
				);
				for (let k = 0; k < 4; k++) {
					b.box(
						[9.7, 0.12, 0.16],
						'#8a2f28',
						[x, h + 2.72 - k * 0.8, z + s * (0.95 + k * 1.28)],
						[s * 0.56, 0, 0],
					);
				}
			}

			b.soft([0.35, 3.7, 2], trim, [face, 1.85, z - 2.2]);
			b.soft([0.45, 3.2, 1.5], '#6b3b2a', [face, 1.6, z - 2.2]);
			b.ball('#f4c542', [face - side * 0.3, 1.6, z - 1.7], [0.13, 0.13, 0.13]);
			for (const wz of [1.9]) {
				b.soft([0.35, 2.4, 2.9], '#fff6e2', [face, 3.1, z + wz]);
				b.box([0.42, 1.9, 2.4], '#4d86a8', [face, 3.1, z + wz]);
				b.box([0.5, 1.95, 0.14], '#fff6e2', [face, 3.1, z + wz]);
				b.box([0.5, 0.14, 2.45], '#fff6e2', [face, 3.1, z + wz]);
				b.soft([0.9, 0.5, 2.8], '#a35a36', [face - side * 0.4, 1.7, z + wz]);
				for (let k = 0; k < 5; k++) {
					b.ball(
						k % 2 ? '#ef5b6e' : '#ffd34d',
						[face - side * 0.5, 2.05, z + wz - 1.1 + k * 0.55],
						[0.26, 0.26, 0.26],
					);
				}
			}

			if (random(`awning-${key}`) > 0.4) {
				for (let k = 0; k < 8; k++) {
					b.box(
						[2.3, 0.14, 0.95],
						k % 2 ? '#fff6e6' : trim,
						[face - side * 0.9, 4.95, z - 3.35 + k * 0.95],
						[0, 0, side * 0.32],
					);
				}
			}

			// Trees and bushes on the verge, kept clear of the road
			const tz = z + 5.7;
			b.add(
				new THREE.CylinderGeometry(0.28, 0.42, 4, 6),
				'#8a5a3a',
				[side * 9.4, 2, tz],
				[0, 0, 0],
				[1, 1, 1],
				true,
			);
			for (let k = 0; k < 5; k++) {
				const r = 1.25 + random(`leaf-r-${key}-${k}`) * 0.75;
				b.ball(
					LEAVES[k % 4],
					[
						side * 9.6 + (random(`leaf-x-${key}-${k}`) - 0.5) * 2.2,
						4.4 + k * 0.6,
						tz + (random(`leaf-z-${key}-${k}`) - 0.5) * 2.8,
					],
					[r, r * 0.92, r],
				);
			}

			for (let k = 0; k < 3; k++) {
				b.ball(
					LEAVES[(k + i) % 4],
					[side * 9.2, 0.45, z - 1 + k * 1.2],
					[0.8, 0.75, 0.75],
				);
			}
		}
	}

	// Red and white bunting, as on every street in August
	for (let i = 0; i < 9; i++) {
		const z = i * 17 - 20;
		for (let k = 0; k <= 16; k++) {
			const u = k / 8 - 1;
			const y = 9 + u * u * 2.6;
			b.box([1.4, 0.05, 0.05], '#5a4a48', [u * 10.5, y, z], [0, 0, u * 0.48]);
			b.add(
				new THREE.ConeGeometry(0.5, 1, 3),
				k % 2 ? '#fff8ee' : '#e23b3b',
				[u * 10.5, y - 0.5, z],
				[Math.PI, 0, 0],
				[1, 1, 0.12],
				true,
			);
		}
	}

	return b.mesh();
};

export const makeSky = () => {
	const sky = new THREE.Mesh(
		new THREE.SphereGeometry(230, 24, 16),
		new THREE.ShaderMaterial({
			side: THREE.BackSide,
			depthWrite: false,
			vertexShader:
				'varying float h; void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
			fragmentShader:
				'varying float h; void main(){gl_FragColor=vec4(mix(vec3(.50,.79,.95),vec3(.035,.25,.76),smoothstep(-.02,.55,h)),1.);}',
		}),
	);
	const clouds = new THREE.Group();
	const white = new THREE.MeshLambertMaterial({
		color: '#ffffff',
		emissive: '#c9d8ea',
		emissiveIntensity: 0.75,
		fog: false,
	});
	for (let i = 0; i < 26; i++) {
		const angle = random(`cloud-a-${i}`) * Math.PI * 2;
		const y = 45 + random(`cloud-y-${i}`) * 75;
		for (let k = 0; k < 4; k++) {
			const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), white);
			const size = 7 + random(`cloud-s-${i}-${k}`) * 7;
			puff.position.set(
				Math.cos(angle) * 175 + (k - 1.5) * 9 * Math.sin(angle),
				y + (k % 2) * 3,
				Math.sin(angle) * 175 - (k - 1.5) * 9 * Math.cos(angle),
			);
			puff.scale.set(size, size * 0.55, size);
			clouds.add(puff);
		}
	}

	const group = new THREE.Group();
	group.add(sky, clouds);
	return group;
};
