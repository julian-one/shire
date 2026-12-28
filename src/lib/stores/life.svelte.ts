import { untrack } from 'svelte';
import { Grid } from '@julianone/gol';

// The board's size in cells, and the size of one cell in the drawing's own units.
const cols = 60;
const rows = 24;
const cellSize = 12;

// While running, the board shows one generation every this many milliseconds.
const intervalMs = 500;

// One live cell as it is drawn. A new cell came alive in the generation on the board.
type LiveCell = {
	x: number;
	y: number;
	isNew: boolean;
};

type Offset = [col: number, row: number];

type Pattern = {
	col: number;
	row: number;
	offsets: Offset[];
};

const glider: Offset[] = [
	[1, 0],
	[2, 1],
	[0, 2],
	[1, 2],
	[2, 2]
];
const rPentomino: Offset[] = [
	[1, 0],
	[2, 0],
	[0, 1],
	[1, 1],
	[1, 2]
];
const spaceship: Offset[] = [
	[1, 0],
	[4, 0],
	[0, 1],
	[0, 2],
	[4, 2],
	[0, 3],
	[1, 3],
	[2, 3],
	[3, 3]
];
const blinker: Offset[] = [
	[0, 0],
	[1, 0],
	[2, 0]
];
const block: Offset[] = [
	[0, 0],
	[1, 0],
	[0, 1],
	[1, 1]
];

// The patterns every board starts from, each placed by its top left corner.
const startingPatterns: Pattern[] = [
	{ col: 2, row: 2, offsets: glider },
	{ col: 14, row: 15, offsets: glider },
	{ col: 30, row: 10, offsets: rPentomino },
	{ col: 44, row: 3, offsets: spaceship },
	{ col: 8, row: 10, offsets: blinker },
	{ col: 52, row: 18, offsets: block },
	{ col: 40, row: 17, offsets: glider }
];

class LifeStore {
	running = $state(true);
	generation = $state(0);
	cells: LiveCell[] = $state.raw([]);
	readonly population = $derived(this.cells.length);

	// The size of the drawing, and the lines between its cells as one path.
	readonly width = cols * cellSize;
	readonly height = rows * cellSize;
	readonly gridLines: string;

	private grid = new Grid(cols, rows);
	private attached = false;
	private timer: ReturnType<typeof setInterval> | undefined;

	constructor() {
		let lines = '';
		for (let col = 0; col <= cols; col++) {
			lines += `M${col * cellSize} 0V${this.height}`;
		}
		for (let row = 0; row <= rows; row++) {
			lines += `M0 ${row * cellSize}H${this.width}`;
		}
		this.gridLines = lines;
		this.reset();
	}

	// Starts a fresh board for as long as it is on the page. It waits while the tab is hidden,
	// and with reduced motion it starts paused.
	attach = () => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const onReducedMotion = () => {
			this.running = !reducedMotion.matches;
			this.updateTimer();
		};
		const onVisibility = () => {
			this.updateTimer();
		};
		reducedMotion.addEventListener('change', onReducedMotion);
		document.addEventListener('visibilitychange', onVisibility);

		// Untracked, so that pausing the board does not attach it again.
		untrack(() => {
			this.attached = true;
			this.running = !reducedMotion.matches;
			this.reset();
			this.updateTimer();
		});

		return () => {
			reducedMotion.removeEventListener('change', onReducedMotion);
			document.removeEventListener('visibilitychange', onVisibility);
			this.attached = false;
			this.updateTimer();
		};
	};

	toggle(): void {
		this.running = !this.running;
		this.updateTimer();
	}

	// Shows the next generation, pausing the board first.
	step(): void {
		this.running = false;
		this.updateTimer();
		this.advance();
	}

	// Puts the starting patterns back. A running board keeps running.
	reset(): void {
		const grid = new Grid(cols, rows);
		const cells: LiveCell[] = [];
		for (const pattern of startingPatterns) {
			for (const [offsetCol, offsetRow] of pattern.offsets) {
				const col = pattern.col + offsetCol;
				const row = pattern.row + offsetRow;
				grid.setAlive(col, row, true);
				cells.push({ x: col * cellSize, y: row * cellSize, isNew: false });
			}
		}
		this.grid = grid;
		this.cells = cells;
		this.generation = 0;
	}

	private advance(): void {
		const aliveBefore: boolean[] = [];
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				aliveBefore.push(this.grid.isAlive(col, row));
			}
		}

		this.grid.nextGeneration();

		const cells: LiveCell[] = [];
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				if (this.grid.isAlive(col, row)) {
					const wasAlive = aliveBefore[row * cols + col];
					cells.push({ x: col * cellSize, y: row * cellSize, isNew: !wasAlive });
				}
			}
		}
		this.cells = cells;
		this.generation += 1;
	}

	// Runs the timer only while the board is running, on the page and in a visible tab.
	private updateTimer(): void {
		const shouldRun = this.running && this.attached && !document.hidden;
		if (shouldRun && this.timer === undefined) {
			this.timer = setInterval(() => {
				this.advance();
			}, intervalMs);
		}
		if (!shouldRun && this.timer !== undefined) {
			clearInterval(this.timer);
			this.timer = undefined;
		}
	}
}

export const life = new LifeStore();
