<script lang="ts">
	import { resolve } from '$app/paths';
	import { Grid } from '@julianone/gol';
	import SectionNav from '#lib/components/SectionNav.svelte';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	// Decorative cells follow the spacing of the three rows.
	const quietCells = [
		{ left: '-50%', top: '0%', opacity: 0.5 },
		{ left: '100%', top: '0%', opacity: 0.5 },
		{ left: '25%', top: '-29.95%', opacity: 0.3 },
		{ left: '75%', top: '-29.95%', opacity: 0.35 },
		{ left: '75%', top: '29.95%', opacity: 0.45 }
	];

	// The Game of Life drawn inside its project's hexagon: the board's size in cells, the size of
	// one cell in the hexagon's own units, and where the board's top left corner sits.
	const cols = 26;
	const rows = 30;
	const cellSize = 1.7;
	const boardX = -22.1;
	const boardY = -30.5;

	// The live cells it starts from, counted along each row in turn.
	const startingCells = [
		1, 2, 3, 7, 18, 22, 23, 24, 26, 33, 35, 42, 44, 51, 52, 53, 58, 71, 76, 77, 84, 87, 94, 97, 104,
		105, 111, 115, 116, 117, 118, 122, 128, 129, 130, 131, 135, 136, 137, 139, 140, 141, 144, 145,
		146, 148, 149, 150, 154, 155, 156, 159, 160, 162, 165, 172, 175, 177, 178, 181, 185, 192, 194,
		195, 197, 204, 211, 218, 219, 222, 223, 230, 238, 242, 251, 255, 268, 277, 290, 307, 317, 321,
		328, 332, 347, 348, 353, 354, 369, 373, 374, 379, 380, 384, 394, 399, 406, 411, 446, 447, 451,
		458, 462, 463, 471, 477, 484, 490, 497, 503, 506, 507, 510, 516, 524, 531, 534, 541, 551, 552,
		554, 557, 558, 559, 560, 563, 565, 566, 584, 585, 605, 606, 607, 614, 615, 616, 632, 641, 686,
		691, 705, 713, 716, 724, 730, 732, 737, 739, 742, 744, 749, 751, 755, 758, 775, 778
	];

	const grid = new Grid(cols, rows);
	for (const index of startingCells) {
		grid.setAlive(index % cols, Math.floor(index / cols), true);
	}

	// The cells that were already alive, and those born in this generation, each as one path.
	let livePath = $state('');
	let newPath = $state('');

	// Draws the grid. A cell that was not alive before this generation is new.
	function draw(aliveBefore: boolean[]) {
		let live = '';
		let born = '';
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				if (grid.isAlive(col, row)) {
					const x = (boardX + (col + 0.12) * cellSize).toFixed(2);
					const y = (boardY + (row + 0.12) * cellSize).toFixed(2);
					const square = `M${x} ${y}h1.29v1.29h-1.29z`;
					if (aliveBefore[row * cols + col]) {
						live += square;
					} else {
						born += square;
					}
				}
			}
		}
		livePath = live;
		newPath = born;
	}

	function readCells(): boolean[] {
		const cells: boolean[] = [];
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				cells.push(grid.isAlive(col, row));
			}
		}
		return cells;
	}

	draw(readCells());

	let timer: ReturnType<typeof setInterval> | undefined;
	let generationsLeft = 0;

	function stop() {
		clearInterval(timer);
		timer = undefined;
	}

	// Plays this many generations. It waits while the tab is hidden, and with reduced motion it
	// does not play.
	function play(generations: number) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}
		generationsLeft = generations;
		if (timer !== undefined) {
			return;
		}
		timer = setInterval(() => {
			if (document.hidden) {
				return;
			}
			const aliveBefore = readCells();
			grid.nextGeneration();
			draw(aliveBefore);
			generationsLeft -= 1;
			if (generationsLeft <= 0) {
				stop();
			}
		}, 400);
	}

	// The game plays for a few generations when the page opens, then whenever its project is
	// hovered or focused.
	function playOnArrival() {
		play(10);
		return stop;
	}
</script>

<svelte:head>
	<title>Projects · julian-one</title>
	<meta name="description" content="What I've made." />
</svelte:head>

<div class="page sections">
	<header class="page-head">
		<div>
			<h1 class="title">Projects</h1>
			<p class="page-head__sub">What I've made.</p>
		</div>
	</header>
	<div class="works">
		<div class="works__back" aria-hidden="true">
			{#each quietCells as cell (`${cell.left},${cell.top}`)}
				<div
					class="hex hex--quiet works__quiet"
					style:left={cell.left}
					style:top={cell.top}
					style:opacity={cell.opacity}
				>
					<svg class="hex__svg" viewBox={hexViewBox}>
						<path class="hex__shape" d={hexPath} />
					</svg>
				</div>
			{/each}
		</div>
		<a
			class="hex hex--link work"
			href={resolve('/(public)/about/projects/life')}
			onmouseenter={() => {
				play(Infinity);
			}}
			onmouseleave={stop}
			onfocus={() => {
				play(Infinity);
			}}
			onblur={stop}
			{@attach playOnArrival}
		>
			<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
				<defs>
					<clipPath id="work-life">
						<path d={hexPath} />
					</clipPath>
				</defs>
				<path class="hex__shape" d={hexPath} />
				<g clip-path="url(#work-life)">
					<g class="work__art">
						<path class="life-art__live" d={livePath} />
						<path class="life-art__new" d={newPath} />
					</g>
				</g>
				<path class="work__edge" d={hexPath} />
			</svg>
			<div class="work__words">
				<p class="statusline">
					<span>Featured</span><span>2026</span><span>TypeScript</span><span>npm package</span>
				</p>
				<h2 class="work__title">Game of Life</h2>
				<p class="work__text">Conway's Game of Life, animated on a canvas.</p>
			</div>
		</a>
		<a class="hex hex--link work" href={resolve('/(public)/about/projects/mlb')}>
			<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
				<defs>
					<clipPath id="work-mlb">
						<path d={hexPath} />
					</clipPath>
				</defs>
				<path class="hex__shape" d={hexPath} />
				<g clip-path="url(#work-mlb)">
					<g class="work__art work__art--low">
						<g class="ball-art">
							<circle cx="0" cy="-13.5" r="11.5" />
							<path d="M-8.57 -21.17A10.12 10.12 0 0 1 -8.57 -5.83" />
							<path d="M8.57 -21.17A10.12 10.12 0 0 0 8.57 -5.83" />
							<path
								class="ball-art__stitch"
								d="M-8.64 -19.89L-7.27 -19.81L-7.24 -21.25M-7.72 -18.79L-6.38 -18.50L-6.13 -19.92M-6.99 -17.56L-5.71 -17.07L-5.24 -18.43M-6.46 -16.24L-5.27 -15.55L-4.59 -16.83M-6.14 -14.85L-5.07 -13.99L-4.20 -15.14M-6.04 -13.43L-5.12 -12.41L-4.08 -13.41M-6.16 -12.00L-5.41 -10.86L-4.23 -11.68M-6.50 -10.62L-5.94 -9.37L-4.65 -10.00M-7.06 -9.30L-6.70 -7.98L-5.32 -8.41M-7.81 -8.09L-7.66 -6.73L-6.23 -6.93M8.64 -19.89L7.27 -19.81L7.24 -21.25M7.72 -18.79L6.38 -18.50L6.13 -19.92M6.99 -17.56L5.71 -17.07L5.24 -18.43M6.46 -16.24L5.27 -15.55L4.59 -16.83M6.14 -14.85L5.07 -13.99L4.20 -15.14M6.04 -13.43L5.12 -12.41L4.08 -13.41M6.16 -12.00L5.41 -10.86L4.23 -11.68M6.50 -10.62L5.94 -9.37L4.65 -10.00M7.06 -9.30L6.70 -7.98L5.32 -8.41M7.81 -8.09L7.66 -6.73L6.23 -6.93"
							/>
						</g>
					</g>
				</g>
				<path class="work__edge" d={hexPath} />
			</svg>
			<div class="work__words">
				<p class="statusline">
					<span>2026</span><span>Bash</span><span>MLB Stats API</span>
				</p>
				<h2 class="work__title">MLB data explorations</h2>
				<p class="work__text">
					Baseball background, 5 sources of baseball numbers, and the 30 major league clubs pulled
					from the MLB Stats API.
				</p>
			</div>
		</a>
		<a class="hex hex--link work work--below" href={resolve('/(public)/about/projects/neural')}>
			<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
				<defs>
					<clipPath id="work-neural">
						<path d={hexPath} />
					</clipPath>
				</defs>
				<path class="hex__shape" d={hexPath} />
				<g clip-path="url(#work-neural)">
					<!-- A small network: four layers of neurons, and between them their links. The groups
					     are numbered from left to right, so that a signal can pass through them in turn. -->
					<g class="net-art">
						<g class="net-art__nodes" style="--i: 0">
							<circle cx="-12" cy="-18.9" r="1.3" />
							<circle cx="-12" cy="-14.5" r="1.3" />
							<circle cx="-12" cy="-10.1" r="1.3" />
						</g>
						<g class="net-art__links" style="--i: 1">
							<path opacity="0.3" d="M-10.41 -19.34L-5.59 -20.66" />
							<path opacity="0.9" d="M-10.41 -18.46L-5.59 -17.14" />
							<path opacity="0.55" d="M-10.73 -17.85L-5.27 -13.35" />
							<path opacity="0.55" d="M-11.03 -17.57L-4.97 -9.23" />
							<path opacity="0.3" d="M-10.73 -15.55L-5.27 -20.05" />
							<path opacity="0.9" d="M-10.41 -14.94L-5.59 -16.26" />
							<path opacity="0.9" d="M-10.41 -14.06L-5.59 -12.74" />
							<path opacity="0.55" d="M-10.73 -13.45L-5.27 -8.95" />
							<path opacity="0.3" d="M-11.03 -11.43L-4.97 -19.77" />
							<path opacity="0.55" d="M-10.73 -11.15L-5.27 -15.65" />
							<path opacity="0.9" d="M-10.41 -10.54L-5.59 -11.86" />
							<path opacity="0.3" d="M-10.41 -9.66L-5.59 -8.34" />
						</g>
						<g class="net-art__nodes" style="--i: 2">
							<circle cx="-4" cy="-21.1" r="1.3" />
							<circle cx="-4" cy="-16.7" r="1.3" />
							<circle cx="-4" cy="-12.3" r="1.3" />
							<circle cx="-4" cy="-7.9" r="1.3" />
						</g>
						<g class="net-art__links" style="--i: 3">
							<path opacity="0.55" d="M-2.35 -21.10L2.35 -21.10" />
							<path opacity="0.3" d="M-2.55 -20.30L2.55 -17.50" />
							<path opacity="0.9" d="M-2.89 -19.88L2.89 -13.52" />
							<path opacity="0.3" d="M-3.14 -19.69L3.14 -9.31" />
							<path opacity="0.9" d="M-2.55 -17.50L2.55 -20.30" />
							<path opacity="0.55" d="M-2.35 -16.70L2.35 -16.70" />
							<path opacity="0.3" d="M-2.55 -15.90L2.55 -13.10" />
							<path opacity="0.55" d="M-2.89 -15.48L2.89 -9.12" />
							<path opacity="0.3" d="M-2.89 -13.52L2.89 -19.88" />
							<path opacity="0.9" d="M-2.55 -13.10L2.55 -15.90" />
							<path opacity="0.55" d="M-2.35 -12.30L2.35 -12.30" />
							<path opacity="0.9" d="M-2.55 -11.50L2.55 -8.70" />
							<path opacity="0.55" d="M-3.14 -9.31L3.14 -19.69" />
							<path opacity="0.3" d="M-2.89 -9.12L2.89 -15.48" />
							<path opacity="0.3" d="M-2.55 -8.70L2.55 -11.50" />
							<path opacity="0.9" d="M-2.35 -7.90L2.35 -7.90" />
						</g>
						<g class="net-art__nodes" style="--i: 4">
							<circle cx="4" cy="-21.1" r="1.3" />
							<circle cx="4" cy="-16.7" r="1.3" />
							<circle cx="4" cy="-12.3" r="1.3" />
							<circle cx="4" cy="-7.9" r="1.3" />
						</g>
						<g class="net-art__links" style="--i: 5">
							<path opacity="0.9" d="M5.45 -20.30L10.55 -17.50" />
							<path opacity="0.3" d="M5.11 -19.88L10.89 -13.52" />
							<path opacity="0.55" d="M5.65 -16.70L10.35 -16.70" />
							<path opacity="0.9" d="M5.45 -15.90L10.55 -13.10" />
							<path opacity="0.3" d="M5.45 -13.10L10.55 -15.90" />
							<path opacity="0.55" d="M5.65 -12.30L10.35 -12.30" />
							<path opacity="0.9" d="M5.11 -9.12L10.89 -15.48" />
							<path opacity="0.3" d="M5.45 -8.70L10.55 -11.50" />
						</g>
						<g class="net-art__nodes" style="--i: 6">
							<circle cx="12" cy="-16.7" r="1.3" />
							<circle cx="12" cy="-12.3" r="1.3" />
						</g>
					</g>
				</g>
				<path class="work__edge" d={hexPath} />
			</svg>
			<div class="work__words">
				<p class="statusline"><span>2026</span><span>Neural networks</span></p>
				<h2 class="work__title">How machines learn</h2>
				<p class="work__text">Neural networks, from a single neuron to a network that learns.</p>
			</div>
		</a>
		<a class="hex hex--link work work--last" href={resolve('/(public)/about/projects/convolution')}>
			<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
				<path
					class="hex__shape"
					d={hexPath}
				/>{#each ['11111', '10000', '10000', '11110', '00001', '00001', '11110'] as row, y (y)}
					{#each row.split('') as pixel, x (x)}
						{#if pixel === '1'}<rect
								x={-5 + x * 2}
								y={-21 + y * 2}
								width="1.8"
								height="1.8"
								fill="var(--ink)"
							/>{/if}
					{/each}{/each}
				<rect
					x="-6"
					y="-18"
					width="6"
					height="6"
					fill="none"
					stroke="var(--accent)"
					stroke-width=".45"
				/><path class="work__edge" d={hexPath} />
			</svg>
			<div class="work__words">
				<p class="statusline"><span>2026</span><span>Convolution</span></p>
				<h2 class="work__title">How machines see</h2>
				<p class="work__text">Move a handwritten digit and watch a filter find its edges.</p>
			</div>
		</a><a
			class="hex hex--link work work--last"
			href={resolve('/(public)/about/projects/decisions')}
		>
			<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
				<path class="hex__shape" d={hexPath} />{#each [3, 5, 7, 6, 9, 5, 8, 4, 6] as height, i (i)}
					<rect
						x={-10 + i * 2.3}
						y={-9 - height}
						width="1.6"
						{height}
						fill={i < 5 ? 'var(--ink)' : 'var(--accent)'}
					/>
				{/each}
				<path
					d="M1.15 -21V-7"
					stroke="var(--accent)"
					stroke-width=".35"
					stroke-dasharray="1 .6"
				/><path class="work__edge" d={hexPath} />
			</svg>
			<div class="work__words">
				<p class="statusline"><span>2026</span><span>Classification</span></p>
				<h2 class="work__title">How machines decide</h2>
				<p class="work__text">Choose a cutoff and count the cost of a wrong call.</p>
			</div>
		</a>
	</div>

	<SectionNav current="projects" />
</div>

<style>
	/* The third project sits in the second row of the comb, between the two above it. */
	@media (min-width: 48.01rem) {
		.work--last {
			margin-top: -29.32%;
		}
		.work--below {
			grid-column: 1 / -1;
			justify-self: center;
			width: 50%;
			margin-top: -14.66%;
		}
	}

	/* The network in its hexagon. The strength of each line is a weight. While the project is
	   hovered or focused, a signal passes through it, one layer after the other. */
	.net-art {
		fill: none;
		stroke: color-mix(in srgb, var(--ink) 45%, transparent);
		stroke-width: var(--stroke);
		stroke-linecap: round;
	}
	.net-art circle {
		fill: transparent;
	}
	@media (hover: hover) {
		.work:hover .net-art {
			stroke: var(--ink);
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.net-art {
			transition: stroke var(--time-fade) ease-out;
		}
		.work:hover .net-art__links,
		.work:focus-visible .net-art__links,
		.work:hover .net-art__nodes,
		.work:focus-visible .net-art__nodes {
			animation: net-pass 2100ms ease-out calc(var(--i) * 150ms) infinite;
		}
		.work:hover .net-art__nodes circle,
		.work:focus-visible .net-art__nodes circle {
			animation: net-fire 2100ms ease-out calc(var(--i) * 150ms) infinite;
		}
	}
	@keyframes net-pass {
		0%,
		45%,
		100% {
			stroke: var(--ink);
		}
		14% {
			stroke: var(--accent);
		}
	}
	@keyframes net-fire {
		0%,
		45%,
		100% {
			fill: transparent;
		}
		14% {
			fill: var(--accent);
		}
	}
	/* On a phone the whole cell is free for the art, so it is drawn larger and lower. */
	@media (max-width: 48rem) {
		.work .net-art {
			translate: 0 9.5px;
			scale: 1.2;
			transform-origin: 0 -14.5px;
		}
	}
</style>
