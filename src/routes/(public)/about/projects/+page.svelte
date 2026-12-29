<script lang="ts">
	import { resolve } from '$app/paths';
	import { Grid } from '@julianone/gol';
	import SectionNav from '#lib/components/SectionNav.svelte';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	// The empty cells behind the two projects.
	const quietCells = [
		{ left: '-50%', top: '0%', opacity: 0.5 },
		{ left: '100%', top: '0%', opacity: 0.5 },
		{ left: '25%', top: '-74.71%', opacity: 0.3 },
		{ left: '75%', top: '-74.71%', opacity: 0.35 },
		{ left: '75%', top: '74.71%', opacity: 0.45 }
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
				<p class="work__text">Conway's Game of Life, animated in the terminal or on a canvas.</p>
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
	</div>

	<SectionNav current="projects" />
</div>
