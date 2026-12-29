<script lang="ts">
	import { Grid } from '@julianone/gol';
	import FigureControls from '#lib/components/FigureControls.svelte';
	import CellGrid from './CellGrid.svelte';

	type Props = {
		// What the board starts from: the glider gun, or random cells with 3 more before every
		// generation, which is what the package does by itself.
		start: 'gun' | 'random';
	};

	let { start }: Props = $props();

	// The size of the board in cells. The gun's grid is larger than what shows, by this many cells
	// on every side, so that its gliders fly out of sight.
	const cols = $derived(start === 'gun' ? 40 : 24);
	const rows = $derived(start === 'gun' ? 24 : 14);
	const margin = $derived(start === 'gun' ? 8 : 0);

	// The Gosper glider gun: the columns of its live cells, row by row.
	const gunPattern = [
		[24],
		[22, 24],
		[12, 13, 20, 21, 34, 35],
		[11, 15, 20, 21, 34, 35],
		[0, 1, 10, 16, 20, 21],
		[0, 1, 10, 14, 16, 17, 22, 24],
		[10, 16, 24],
		[11, 15],
		[12, 13]
	];

	// A glider that heads down and to the right, around the cell in its middle.
	const glider = [
		{ col: 0, row: -1 },
		{ col: 1, row: 0 },
		{ col: -1, row: 1 },
		{ col: 0, row: 1 },
		{ col: 1, row: 1 }
	];

	let running = $state(true);
	let generation = $state(0);
	// The cells that show, numbered along every row in turn: those that were alive before, and
	// those just born.
	let live: number[] = $state.raw([]);
	let fresh: number[] = $state.raw([]);
	const population = $derived(live.length + fresh.length);

	let grid = new Grid(0, 0);

	// Numbers that look random but come out the same every time, so that the page the server sends
	// and the one the browser draws agree.
	let seed = 5;
	function randomBelow(limit: number): number {
		seed = (seed * 1664525 + 1013904223) % 4294967296;
		return Math.floor((seed / 4294967296) * limit);
	}

	// Adds cells the way the package does: in a region of 10 by 10, centered on the line where the
	// left and right edges of the grid meet.
	function scatter(count: number) {
		for (let i = 0; i < count; i++) {
			const col = (cols - 5 + randomBelow(10)) % cols;
			const row = Math.floor((rows - 10) / 2) + randomBelow(10);
			grid.setAlive(col, row, true);
		}
	}

	// Reads the part of the grid that shows.
	function draw() {
		const nextLive: number[] = [];
		const nextFresh: number[] = [];
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				const index = row * cols + col;
				if (grid.isNewborn(col + margin, row + margin)) {
					nextFresh.push(index);
				} else if (grid.isAlive(col + margin, row + margin)) {
					nextLive.push(index);
				}
			}
		}
		live = nextLive;
		fresh = nextFresh;
	}

	function advance() {
		if (start === 'random' && generation > 0) {
			scatter(3);
		}
		grid.nextGeneration();
		if (start === 'gun') {
			// The package's grid has no edges, so a glider that left would come back and hit the gun.
			// Nothing lives past the rim of this one.
			for (let col = 0; col < grid.cols; col++) {
				grid.setAlive(col, 0, false);
				grid.setAlive(col, grid.rows - 1, false);
			}
			for (let row = 0; row < grid.rows; row++) {
				grid.setAlive(0, row, false);
				grid.setAlive(grid.cols - 1, row, false);
			}
		}
		generation += 1;
		draw();
	}

	function reset() {
		grid = new Grid(cols + margin * 2, rows + margin * 2);
		generation = 0;
		if (start === 'gun') {
			for (const [row, patternCols] of gunPattern.entries()) {
				for (const col of patternCols) {
					grid.setAlive(col + 2 + margin, row + 2 + margin, true);
				}
			}
			draw();
		} else {
			scatter(40);
			advance();
		}
	}

	reset();

	// A click or a tap sends in a glider there. The keyboard has no place to point at, so from the
	// keyboard it comes in low on the left.
	function drop(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		let dropCol = Math.floor(cols / 4);
		let dropRow = Math.floor(rows * 0.7);
		if (event.detail > 0) {
			const box = event.currentTarget.getBoundingClientRect();
			// The drawing is as large as fits in its box, and sits in the middle of it.
			const cellSize = Math.min(box.width / cols, box.height / rows);
			const left = box.left + (box.width - cols * cellSize) / 2;
			const top = box.top + (box.height - rows * cellSize) / 2;
			dropCol = Math.floor((event.clientX - left) / cellSize);
			dropRow = Math.floor((event.clientY - top) / cellSize);
		}
		if (dropCol < 0 || dropRow < 0 || dropCol >= cols || dropRow >= rows) {
			return;
		}
		for (const cell of glider) {
			let col = dropCol + cell.col;
			let row = dropRow + cell.row;
			if (start === 'random') {
				// This board has no edges, so a glider at one edge continues at the other.
				col = (col + cols) % cols;
				row = (row + rows) % rows;
			}
			grid.setAlive(col + margin, row + margin, true);
		}
		draw();
	}

	// Plays for as long as the figure is on the page. It waits while the tab is hidden, and with
	// reduced motion it starts paused.
	function play() {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			running = false;
		}
		const timer = setInterval(() => {
			if (!running || document.hidden) {
				return;
			}
			advance();
		}, 500);
		return () => {
			clearInterval(timer);
		};
	}
</script>

<div class="lf lf--board" {@attach play}>
	<div class="stage">
		<svg
			class="lf__svg"
			viewBox="0 0 {cols * 12} {rows * 12}"
			role="img"
			aria-label="Game of Life board, generation {generation}, {population} live cells"
		>
			<CellGrid {cols} {rows} {live} {fresh} />
		</svg>
		<button class="drop" type="button" aria-label="Send in a glider" onclick={drop}></button>
	</div>
	<FigureControls bind:running onreset={reset}>
		<span>Generation {generation}</span>
		<span>Population {population}</span>
	</FigureControls>
</div>

<style>
	/* The board can be clicked: a clear button lies over all of it. */
	.stage {
		position: relative;
	}
	.drop {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: none;
		cursor: crosshair;
	}
	.drop:focus-visible {
		outline: var(--focus-width) solid var(--accent);
		outline-offset: var(--focus-offset);
	}
</style>
