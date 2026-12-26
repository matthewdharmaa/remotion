import * as THREE from 'three';
import {Builder, joint} from './build';

const SKIN = '#c98a5e';
const TEE = '#1fa59a';
const YELLOW = '#ffcb3d';

const circle = new THREE.CircleGeometry(1, 28);

export const makeKid = () => {
	const root = new THREE.Group();
	const hips = joint(root, [0, 1.95, 0], null);

	const leg = () =>
		new Builder()
			.soft([0.98, 1.0, 1.04], '#7b2d43', [0, -0.42, 0])
			.soft([1.02, 0.14, 1.08], '#a8435c', [0, -0.9, 0], [0, 0, 0], 0.05)
			.soft([0.84, 0.95, 0.88], SKIN, [0, -1.28, 0])
			.soft([0.98, 0.2, 1.35], '#f7f1e3', [0, -1.85, 0.12], [0, 0, 0], 0.08)
			.soft([1, 0.1, 1.38], '#2f9e4f', [0, -1.92, 0.12], [0, 0, 0], 0.05)
			.soft([0.94, 0.16, 0.2], '#2f9e4f', [0, -1.68, 0.36], [0.2, 0, 0], 0.06);
	const legL = joint(hips, [0.53, 0, 0], leg());
	const legR = joint(hips, [-0.53, 0, 0], leg());

	const torso = joint(
		hips,
		[0, 0, 0],
		new Builder()
			.soft([2.1, 2.05, 1.12], TEE, [0, 1, 0], [0, 0, 0], 0.16)
			.soft([2.14, 0.34, 1.16], YELLOW, [0, 0.95, 0], [0, 0, 0], 0.06)
			.soft([2.13, 0.16, 1.15], '#12756f', [0, 0.06, 0], [0, 0, 0], 0.06)
			.soft([1, 0.2, 0.9], '#12756f', [0, 2.02, 0], [0, 0, 0], 0.08),
	);
	// Plaid sarong worn as a sash, with a loose tail that trails behind
	const sash = new Builder().soft(
		[0.62, 2.85, 1.3],
		'#c93a45',
		[0, 1.02, 0],
		[0, 0, 0.72],
		0.1,
	);
	for (let i = 0; i < 5; i++) {
		const d = -1.05 + i * 0.52;
		sash.box(
			[0.64, 0.1, 1.33],
			i % 2 ? '#fff1d6' : '#28324f',
			[-Math.sin(0.72) * d, 1.02 + Math.cos(0.72) * d, 0],
			[0, 0, 0.72],
		);
	}

	joint(torso, [0, 0, 0], sash);
	const tail = joint(
		torso,
		[0.85, 0.35, -0.6],
		new Builder()
			.soft([0.75, 1.5, 0.16], '#c93a45', [0, -0.7, 0], [0, 0, 0], 0.06)
			.box([0.77, 0.1, 0.18], '#fff1d6', [0, -0.6, 0])
			.box([0.77, 0.1, 0.18], '#28324f', [0, -1.1, 0]),
	);

	const arm = () =>
		new Builder()
			.soft([0.92, 0.95, 0.98], TEE, [0, -0.3, 0], [0, 0, 0], 0.15)
			.soft([0.96, 0.15, 1.02], YELLOW, [0, -0.72, 0], [0, 0, 0], 0.06)
			.soft([0.8, 1.25, 0.84], SKIN, [0, -1.25, 0], [0, 0, 0], 0.15);
	const armL = joint(torso, [1.52, 1.72, 0], arm());
	const armR = joint(torso, [-1.52, 1.72, 0], arm());
	const egg = joint(
		armR,
		[0, -2.3, 0],
		new Builder().add(
			new THREE.SphereGeometry(1, 20, 16),
			'#fff3dc',
			[0, 0, 0],
			[0, 0, 0],
			[0.42, 0.55, 0.42],
		),
	);

	const head = joint(
		torso,
		[0, 2.12, 0],
		new Builder()
			.soft([1.75, 1.6, 1.55], SKIN, [0, 0.82, 0], [0, 0, 0], 0.22)
			.soft([0.2, 0.42, 0.42], '#b5774e', [0.92, 0.72, 0])
			.soft([0.2, 0.42, 0.42], '#b5774e', [-0.92, 0.72, 0])
			.soft([1.92, 0.62, 1.72], '#241a22', [0, 1.62, -0.06], [0, 0, 0], 0.25)
			.soft([1.9, 1.3, 0.5], '#241a22', [0, 1.15, -0.72], [0, 0, 0], 0.2)
			.soft([0.34, 0.6, 0.8], '#241a22', [0.86, 1.32, 0.1])
			.soft([0.34, 0.6, 0.8], '#241a22', [-0.86, 1.32, 0.1])
			.soft(
				[0.72, 0.42, 0.5],
				'#33242f',
				[-0.5, 1.55, 0.72],
				[0, 0, 0.25],
				0.18,
			)
			.soft([0.72, 0.42, 0.5], '#33242f', [0.12, 1.6, 0.76], [0, 0, 0.1], 0.18)
			.soft(
				[0.6, 0.38, 0.46],
				'#33242f',
				[0.62, 1.56, 0.7],
				[0, 0, -0.3],
				0.18,
			),
	);
	const tuft = joint(
		head,
		[0, 1.85, -0.1],
		new Builder()
			.soft([0.42, 0.75, 0.42], '#33242f', [0, 0.25, 0], [0.25, 0, 0.1], 0.18)
			.soft(
				[0.36, 0.6, 0.36],
				'#241a22',
				[0.32, 0.18, -0.1],
				[0, 0, -0.5],
				0.16,
			)
			.soft(
				[0.36, 0.6, 0.36],
				'#241a22',
				[-0.32, 0.18, -0.1],
				[0, 0, 0.5],
				0.16,
			),
	);

	const face = joint(head, [0, 0.82, 0.785], null);
	const eye = (x: number) => {
		const lid = joint(
			face,
			[x, 0.08, 0],
			new Builder()
				.add(circle, '#1d1219', [0, 0, 0], [0, 0, 0], [0.305, 0.365, 1])
				.add(circle, '#ffffff', [0, 0, 0.006], [0, 0, 0], [0.265, 0.325, 1]),
		);
		const pupil = joint(
			lid,
			[0, 0, 0.012],
			new Builder()
				.add(circle, '#5b2f18', [0, 0, 0], [0, 0, 0], [0.15, 0.19, 1])
				.add(circle, '#160c10', [0, 0, 0.004], [0, 0, 0], [0.09, 0.12, 1])
				.add(
					circle,
					'#ffffff',
					[0.05, 0.08, 0.008],
					[0, 0, 0],
					[0.045, 0.05, 1],
				),
		);
		return {lid, pupil};
	};

	const eyeL = eye(0.4);
	const eyeR = eye(-0.4);
	const brow = () =>
		new Builder().soft(
			[0.44, 0.12, 0.08],
			'#241a22',
			[0, 0, 0],
			[0, 0, 0],
			0.03,
		);
	const browL = joint(face, [0.4, 0.5, 0.02], brow());
	const browR = joint(face, [-0.4, 0.5, 0.02], brow());
	const mouth = joint(
		face,
		[0, -0.46, 0.004],
		new Builder()
			.add(circle, '#4a1420', [0, 0, 0], [0, 0, 0], [0.27, 0.2, 1])
			.add(circle, '#ee6b76', [0, -0.09, 0.004], [0, 0, 0], [0.16, 0.08, 1])
			.box([0.34, 0.07, 0.01], '#ffffff', [0, 0.12, 0.004]),
	);

	return {
		root,
		hips,
		legL,
		legR,
		torso,
		tail,
		armL,
		armR,
		egg,
		head,
		tuft,
		eyeL,
		eyeR,
		browL,
		browR,
		mouth,
	};
};

export const makeHen = () => {
	const root = new THREE.Group();
	const FEATHER = '#fff4df';
	const SHADE = '#eed3a8';
	const body = joint(
		root,
		[0, 4.6, 0],
		new Builder()
			.soft([4.7, 4.2, 5.6], FEATHER, [0, 0, 0], [0, 0, 0], 0.8)
			.soft([3.9, 2.9, 1.6], SHADE, [0, -0.35, 2.4], [0, 0, 0], 0.7)
			.soft([4, 1.2, 4.6], SHADE, [0, -1.8, -0.1], [0, 0, 0], 0.5),
	);
	const tail = new Builder();
	for (let i = -2; i <= 2; i++) {
		tail.soft(
			[0.85, 3.4 - Math.abs(i) * 0.45, 0.5],
			i % 2 ? '#c75a32' : '#7e2f2c',
			[i * 0.72, 1.3, -0.3],
			[-0.55, 0, -i * 0.24],
			0.22,
		);
	}

	const tailJoint = joint(body, [0, 1.3, -2.6], tail);
	const wing = (side: number) =>
		joint(
			body,
			[side * 2.35, 1.1, 0.4],
			new Builder()
				.soft(
					[0.55, 2.3, 3.3],
					'#d9793f',
					[side * 0.2, -1, -0.3],
					[0, 0, 0],
					0.25,
				)
				.soft(
					[0.6, 1.5, 1],
					'#a84a2e',
					[side * 0.24, -1.5, -1.7],
					[0.3, 0, 0],
					0.25,
				)
				.soft(
					[0.6, 1.7, 1],
					'#c0592f',
					[side * 0.26, -1.7, -0.7],
					[0.15, 0, 0],
					0.25,
				),
		);
	const wingL = wing(1);
	const wingR = wing(-1);

	const neck = joint(
		body,
		[0, 1.4, 1.9],
		new Builder()
			.soft([2.5, 3.6, 2.4], FEATHER, [0, 1.2, 0], [0, 0, 0], 0.55)
			.soft([2.9, 0.9, 2.8], '#d9793f', [0, 0.1, 0], [0, 0, 0], 0.4),
	);
	const head = joint(
		neck,
		[0, 3, 0.1],
		new Builder()
			.soft([2.9, 2.4, 2.6], FEATHER, [0, 0.7, 0], [0, 0, 0], 0.5)
			.soft([0.6, 1.1, 0.95], '#e2333a', [0, 2.1, 0.8], [0.15, 0, 0], 0.28)
			.soft([0.6, 1.5, 1], '#e2333a', [0, 2.3, 0], [0, 0, 0], 0.28)
			.soft([0.6, 1.1, 0.95], '#c4242f', [0, 2, -0.8], [-0.2, 0, 0], 0.28)
			.soft([1.2, 0.55, 1.35], '#ffae2b', [0, 0.62, 1.75], [0.12, 0, 0], 0.2),
	);
	const beak = joint(
		head,
		[0, 0.38, 1.3],
		new Builder()
			.soft([1, 0.35, 1], '#e58a1b', [0, -0.12, 0.35], [0, 0, 0], 0.15)
			.soft([0.55, 1, 0.45], '#e2333a', [0.32, -0.75, 0.1], [0, 0, 0], 0.2)
			.soft([0.55, 1, 0.45], '#e2333a', [-0.32, -0.75, 0.1], [0, 0, 0], 0.2),
	);
	for (const side of [-1, 1]) {
		joint(
			head,
			[side * 0.86, 1.05, 1.315],
			new Builder()
				.add(circle, '#1d1219', [0, 0, 0], [0, 0, 0], [0.5, 0.52, 1])
				.add(circle, '#ffffff', [0, 0, 0.01], [0, 0, 0], [0.43, 0.45, 1])
				.add(
					circle,
					'#160c10',
					[-side * 0.12, -0.1, 0.02],
					[0, 0, 0],
					[0.17, 0.2, 1],
				)
				.soft(
					[1.15, 0.34, 0.2],
					'#7e2f2c',
					[0, 0.42, 0.06],
					[0, 0, side * 0.42],
					0.08,
				),
		);
	}

	const leg = () =>
		new Builder()
			.soft([1.2, 1.1, 1.3], SHADE, [0, -0.3, 0], [0, 0, 0], 0.4)
			.soft([0.5, 2.2, 0.5], '#ffae2b', [0, -1.4, 0], [0, 0, 0], 0.15)
			.soft([0.45, 0.36, 1.9], '#ffae2b', [0, -2.5, 0.6], [0, 0, 0], 0.15)
			.soft([0.45, 0.36, 1.6], '#ffae2b', [0.5, -2.5, 0.45], [0, 0.55, 0], 0.15)
			.soft(
				[0.45, 0.36, 1.6],
				'#ffae2b',
				[-0.5, -2.5, 0.45],
				[0, -0.55, 0],
				0.15,
			);
	const legL = joint(root, [1.1, 2.7, 0], leg());
	const legR = joint(root, [-1.1, 2.7, 0], leg());

	return {
		root,
		body,
		tail: tailJoint,
		wingL,
		wingR,
		neck,
		head,
		beak,
		legL,
		legR,
	};
};
