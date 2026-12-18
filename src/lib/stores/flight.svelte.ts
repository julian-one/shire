import { asset } from '$app/paths';
import type { Group, Mesh, OrthographicCamera, Scene, Texture, WebGLRenderer } from 'three';

// waiting: the logo is drawn whole while three.js and the bee's layers load.
// flying: the bee is drawn on the canvas, and the comb shows only inside the spotlight.
// done: the logo is drawn whole again, over the whole comb.
type Stage = 'waiting' | 'flying' | 'done';

// Everything three.js draws with during one flight.
type Rig = {
	renderer: WebGLRenderer;
	scene: Scene;
	camera: OrthographicCamera;
	world: Group;
	bee: Group;
	wingBack: Group;
	wingFront: Group;
	straw: Mesh;
	textures: Texture[];
};

// The logo has this many cells around its honey cell.
const ringCount = 6;

// The flight's clock, in seconds: the bee lands, starts to sip, rests, and the flight ends.
const landAt = 4.4;
const sipAt = 4.8;
const restAt = 7.0;
const endAt = 7.6;

// Once the bee sips, one more ring cell is drawn every this many seconds.
const ringEvery = 0.14;

// The logo drawing is this many units wide. Its cells are centered on (logoX, logoY) and are
// drawn logoScale times their own size.
const drawingWidth = 337.7;
const logoX = 240;
const logoY = 120;
const logoScale = 1.3333;

// Where the bee comes to rest, in the cells' units, with its tilt in radians and its size.
const restX = -39.8;
const restY = -21.0;
const restTilt = 0.2793;
const beeScale = 0.4576;

// The comb field's center is this many drawing units from its own left and top edges.
const fieldCenter = 450;

class FlightStore {
	stage: Stage = $state('waiting');
	// How many of the logo's ring cells are drawn.
	ring = $state(ringCount);
	// The mask that shows the comb only around the bee.
	spotlight = $state('none');

	private picture: HTMLElement | undefined;
	private canvas: HTMLCanvasElement | undefined;
	private rig: Rig | undefined;
	private finished = true;
	private frameId: number | undefined;
	private clock = 0;
	private lastFrame: number | undefined;
	private width = 0;
	private height = 0;
	// Where the flight starts: just past the canvas's left edge, in the cells' units.
	private startX = 0;

	// The logo drawing. The flight is placed and sized from its box.
	attachPicture = (element: HTMLElement) => {
		this.picture = element;
		return () => {
			this.picture = undefined;
		};
	};

	// Flies the bee in once for as long as the canvas is on the page.
	// With reduced motion there is no flight, and turning it on mid-flight ends the flight.
	attach = (canvas: HTMLCanvasElement) => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const onReducedMotion = () => {
			if (reducedMotion.matches) {
				this.finish();
			}
		};
		reducedMotion.addEventListener('change', onReducedMotion);

		this.canvas = canvas;
		this.finished = false;
		this.stage = 'waiting';
		this.ring = ringCount;
		this.spotlight = 'none';

		if (reducedMotion.matches) {
			this.finish();
		} else {
			this.takeOff(canvas);
		}

		return () => {
			reducedMotion.removeEventListener('change', onReducedMotion);
			this.finish();
			this.canvas = undefined;
		};
	};

	// Loads three.js and the bee's layers, builds the scene and starts the clock.
	// If anything fails, the logo stays as it is drawn.
	private async takeOff(canvas: HTMLCanvasElement): Promise<void> {
		try {
			const three = await import('three');
			const loader = new three.TextureLoader();
			const [antennaeArt, wingBackArt, wingFrontArt, bodyArt, strawArt] = await Promise.all([
				loader.loadAsync(asset('flight/antennae.png')),
				loader.loadAsync(asset('flight/wing-back.png')),
				loader.loadAsync(asset('flight/wing-front.png')),
				loader.loadAsync(asset('flight/body.png')),
				loader.loadAsync(asset('flight/straw.png'))
			]);
			const textures = [antennaeArt, wingBackArt, wingFrontArt, bodyArt, strawArt];

			// The page was left, or the flight was ended, while these loaded.
			if (this.finished || this.canvas !== canvas) {
				for (const texture of textures) {
					texture.dispose();
				}
				return;
			}

			const renderer = new three.WebGLRenderer({ canvas, alpha: true, antialias: true });
			renderer.setClearColor(0x000000, 0);

			// One flat picture, drawn in the given order. The camera's y axis points down, like the
			// page's, so the pictures are not flipped and are drawn on both sides.
			const layer = (
				texture: Texture,
				width: number,
				height: number,
				x: number,
				y: number,
				order: number
			): Mesh => {
				texture.colorSpace = three.SRGBColorSpace;
				texture.flipY = false;
				texture.needsUpdate = true;
				const material = new three.MeshBasicMaterial({
					map: texture,
					transparent: true,
					depthTest: false,
					depthWrite: false,
					side: three.DoubleSide
				});
				const mesh = new three.Mesh(new three.PlaneGeometry(width, height), material);
				mesh.position.set(x, y, 0);
				mesh.renderOrder = order;
				return mesh;
			};

			// Each wing turns about its root, so its picture is moved back by the root's place.
			const wingBack = new three.Group();
			wingBack.position.set(-11, -25, 0);
			wingBack.add(layer(wingBackArt, 240, 240, 11, 15, 1));
			const wingFront = new three.Group();
			wingFront.position.set(-1, -30, 0);
			wingFront.add(layer(wingFrontArt, 240, 240, 1, 20, 2));

			const bee = new three.Group();
			bee.add(layer(antennaeArt, 240, 240, 0, -10, 0));
			bee.add(layer(bodyArt, 240, 240, 0, -10, 3));
			bee.add(wingBack);
			bee.add(wingFront);

			const straw = layer(strawArt, 60, 36, -24, -12, 4);

			const logo = new three.Group();
			logo.position.set(logoX, logoY, 0);
			logo.scale.set(logoScale, logoScale, 1);
			logo.add(bee);
			logo.add(straw);

			// The world is moved and sized every frame to lie exactly over the logo drawing.
			const world = new three.Group();
			world.add(logo);
			const scene = new three.Scene();
			scene.add(world);
			const camera = new three.OrthographicCamera(0, 1, 0, 1, -10, 10);

			this.rig = { renderer, scene, camera, world, bee, wingBack, wingFront, straw, textures };
			this.width = 0;
			this.height = 0;
			this.clock = 0;
			this.lastFrame = undefined;
			this.draw();
			this.stage = 'flying';
			this.ring = 0;
			this.frameId = requestAnimationFrame(this.onFrame);
		} catch {
			if (this.canvas === canvas) {
				this.finish();
			}
		}
	}

	private onFrame = (now: number) => {
		if (this.finished) {
			return;
		}
		if (this.lastFrame !== undefined) {
			// A long gap, as after a hidden tab, moves the clock by one short step only.
			const elapsed = (now - this.lastFrame) / 1000;
			this.clock += Math.min(elapsed, 0.05);
		}
		this.lastFrame = now;
		if (this.clock >= endAt) {
			this.finish();
			return;
		}
		this.draw();

		let ring = 0;
		if (this.clock >= sipAt) {
			const sinceSip = this.clock - sipAt;
			ring = Math.min(ringCount, 1 + Math.floor(sinceSip / ringEvery));
		}
		if (ring !== this.ring) {
			this.ring = ring;
		}
		this.frameId = requestAnimationFrame(this.onFrame);
	};

	// Draws the flight as it is at this moment on the clock.
	private draw(): void {
		const rig = this.rig;
		const canvas = this.canvas;
		const picture = this.picture;
		if (!rig || !canvas || !picture) {
			return;
		}
		const width = canvas.clientWidth;
		const height = canvas.clientHeight;
		const pictureBox = picture.getBoundingClientRect();
		if (!width || !height || !pictureBox.width) {
			return;
		}

		// Size the drawing surface to the canvas, one camera unit to one CSS pixel.
		if (width !== this.width || height !== this.height) {
			this.width = width;
			this.height = height;
			rig.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			rig.renderer.setSize(width, height, false);
			rig.camera.right = width;
			rig.camera.bottom = height;
			rig.camera.updateProjectionMatrix();
		}

		// Lay the world over the logo drawing, wherever the page has put it.
		const canvasBox = canvas.getBoundingClientRect();
		const pictureX = pictureBox.left - canvasBox.left;
		const pictureY = pictureBox.top - canvasBox.top;
		const scale = pictureBox.width / drawingWidth;
		rig.world.position.set(pictureX, pictureY, 0);
		rig.world.scale.set(scale, scale, 1);
		const canvasLeft = -pictureX / scale;
		this.startX = (canvasLeft - logoX) / logoScale - 50;

		// The path is one curve from the start, up over a hump, down through a dip, to the rest
		// place. The bee moves along it fast at first and slows as it lands.
		const clock = this.clock;
		const flown = Math.min(clock / landAt, 1);
		const eased = 1 - Math.pow(1 - flown, 2.2);
		const left = 1 - eased;
		const distance = restX - this.startX;
		const ax = this.startX;
		const ay = restY + 36;
		const bx = this.startX + distance * 0.35;
		const by = restY - 84;
		const cx = this.startX + distance * 0.8;
		const cy = restY + 64;
		const x =
			left * left * left * ax +
			3 * left * left * eased * bx +
			3 * left * eased * eased * cx +
			eased * eased * eased * restX;
		const y =
			left * left * left * ay +
			3 * left * left * eased * by +
			3 * left * eased * eased * cy +
			eased * eased * eased * restY;
		const slopeX =
			3 * left * left * (bx - ax) + 6 * left * eased * (cx - bx) + 3 * eased * eased * (restX - cx);
		const slopeY =
			3 * left * left * (by - ay) + 6 * left * eased * (cy - by) + 3 * eased * eased * (restY - cy);

		// Over the last part of the flight the bee stops bobbing and turns from the way it is
		// heading to the tilt it rests at.
		const settling = Math.min(Math.max((flown - 0.7) / 0.3, 0), 1);
		const settled = settling * settling * (3 - 2 * settling);
		const direction = Math.atan2(slopeY, slopeX);
		const heading = Math.max(-0.6, Math.min(0.6, direction)) * 0.8;
		const bob = Math.sin(clock * 9) * 1.5 * (1 - settled);
		rig.bee.position.set(x, y + bob, 0);
		rig.bee.rotation.z = heading * (1 - settled) + restTilt * settled;

		// The wings beat hard in flight and gently while the bee sips, then come to a stop.
		// While it sips, the bee swells a little with each of three gulps.
		const turn = Math.PI * 2;
		let wingSwing = 0.42;
		let wingBeats = 12;
		let gulp = 0;
		if (clock >= sipAt) {
			wingSwing = 0.16;
			wingBeats = 6;
			if (clock < restAt) {
				const sipped = (clock - sipAt) / (restAt - sipAt);
				gulp = Math.max(0, Math.sin(sipped * 3 * turn - 0.4));
			} else {
				const rested = Math.min((clock - restAt) / (endAt - restAt - 0.1), 1);
				wingSwing = 0.16 * (1 - rested) * (1 - rested);
			}
		}
		const size = beeScale * (1 + 0.03 * gulp);
		rig.bee.scale.set(size, size, 1);
		rig.wingBack.rotation.z = wingSwing * Math.sin(clock * wingBeats * turn);
		rig.wingFront.rotation.z = wingSwing * Math.sin(clock * wingBeats * turn + 0.9);
		rig.straw.visible = clock >= sipAt;

		// The spotlight follows the bee and widens as it flies. Once the bee has landed it grows
		// until the whole comb shows.
		const growing = Math.min(Math.max((clock - landAt) / 2.2, 0), 1);
		const grown = growing * growing * (3 - 2 * growing);
		const radius = (150 + 110 * eased + 640 * grown) * scale;
		const soft = 200 * scale;
		const inner = Math.max(0, radius - soft);
		const spotX = (fieldCenter + logoScale * rig.bee.position.x) * scale;
		const spotY = (fieldCenter + logoScale * rig.bee.position.y) * scale;
		const at = `${spotX.toFixed(1)}px ${spotY.toFixed(1)}px`;
		const stops = [
			`#000 ${inner.toFixed(1)}px`,
			`rgba(0,0,0,0.55) ${(inner + soft * 0.45).toFixed(1)}px`,
			`rgba(0,0,0,0.15) ${(inner + soft * 0.8).toFixed(1)}px`,
			`transparent ${radius.toFixed(1)}px`
		];
		this.spotlight = `radial-gradient(circle ${radius.toFixed(1)}px at ${at}, ${stops.join(', ')})`;

		rig.renderer.render(rig.scene, rig.camera);
	}

	// Ends the flight, wherever it is, and leaves the logo drawn whole.
	private finish(): void {
		if (this.finished) {
			return;
		}
		this.finished = true;
		if (this.frameId !== undefined) {
			cancelAnimationFrame(this.frameId);
			this.frameId = undefined;
		}
		if (this.rig) {
			this.rig.renderer.clear();
			for (const texture of this.rig.textures) {
				texture.dispose();
			}
			this.rig.renderer.dispose();
			this.rig = undefined;
		}
		this.stage = 'done';
		this.ring = ringCount;
		this.spotlight = 'none';
	}
}

export const flight = new FlightStore();
