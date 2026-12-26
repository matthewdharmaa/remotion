import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type Vec = readonly [number, number, number];

export const material = new THREE.MeshLambertMaterial({vertexColors: true});

// Collects colored primitives and merges them, so a whole street is one draw call
export class Builder {
	private readonly parts: THREE.BufferGeometry[] = [];

	add(
		source: THREE.BufferGeometry,
		color: string,
		position: Vec,
		rotation: Vec = [0, 0, 0],
		scale: Vec = [1, 1, 1],
		flat = false,
	) {
		const geometry = source.index ? source.toNonIndexed() : source.clone();
		geometry.deleteAttribute('uv');
		geometry.applyMatrix4(
			new THREE.Matrix4().compose(
				new THREE.Vector3(...position),
				new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
				new THREE.Vector3(...scale),
			),
		);
		if (flat) {
			geometry.computeVertexNormals();
		}

		const c = new THREE.Color(color);
		const {count} = geometry.attributes.position;
		const colors = new Float32Array(count * 3);
		for (let i = 0; i < count; i++) {
			colors.set([c.r, c.g, c.b], i * 3);
		}

		geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
		this.parts.push(geometry);
		return this;
	}

	box(size: Vec, color: string, position: Vec, rotation: Vec = [0, 0, 0]) {
		return this.add(new THREE.BoxGeometry(...size), color, position, rotation);
	}

	soft(
		size: Vec,
		color: string,
		position: Vec,
		rotation: Vec = [0, 0, 0],
		radius = 0.12,
	) {
		return this.add(
			new RoundedBoxGeometry(
				...size,
				3,
				Math.min(radius, ...size.map((s) => s / 2.01)),
			),
			color,
			position,
			rotation,
		);
	}

	ball(color: string, position: Vec, scale: Vec, detail = 1) {
		return this.add(
			new THREE.IcosahedronGeometry(1, detail),
			color,
			position,
			[0.3, position[2], 0.2],
			scale,
			true,
		);
	}

	mesh() {
		const mesh = new THREE.Mesh(mergeGeometries(this.parts), material);
		mesh.castShadow = true;
		mesh.receiveShadow = true;
		return mesh;
	}
}

export const joint = (
	parent: THREE.Object3D,
	position: Vec,
	builder: Builder | null,
) => {
	const group = new THREE.Group();
	group.position.set(...position);
	if (builder) {
		group.add(builder.mesh());
	}

	parent.add(group);
	return group;
};
