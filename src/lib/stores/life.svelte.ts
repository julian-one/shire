import { untrack } from 'svelte';
import { prefersReducedMotion } from 'svelte/motion';
import { Canvas, Simulation } from '@julianone/gol';

// The width and height of one cell in CSS pixels.
const cellSize = 10;

// While running, the simulation shows one generation every this many milliseconds.
const intervalMs = 100;

class LifeStore {
	running = $state(true);
	generation = $state(0);
	population = $state(0);
	private simulation: Simulation | undefined;
	private mounted = false;

	// Makes one simulation for as long as the canvas is on the page.
	// Its grid is as large as the canvas fits at this moment, and stays that size.
	attach = (element: HTMLCanvasElement) => {
		const canvas = new Canvas(element, cellSize);

		// The simulation draws through this display instead of straight on the canvas,
		// so the counts on the page are updated every time a generation is shown.
		const simulation = new Simulation({
			gridSize: () => {
				return canvas.gridSize();
			},
			draw: (grid) => {
				canvas.draw(grid);
				this.generation = simulation.generation;
				this.population = grid.population();
			}
		});
		this.simulation = simulation;

		untrack(() => {
			if (!this.mounted) {
				this.running = !prefersReducedMotion.current;
			}
			this.mounted = true;

			// A paused simulation draws nothing yet, so clear the counts the last one left.
			this.generation = 0;
			this.population = 0;
			if (this.running) {
				simulation.start(intervalMs);
			}
		});

		return () => {
			simulation.stop();
			this.simulation = undefined;
		};
	};

	toggle(): void {
		if (!this.simulation) {
			return;
		}
		if (this.running) {
			this.running = false;
			this.simulation.stop();
		} else {
			this.running = true;
			this.simulation.start(intervalMs);
		}
	}

	step(): void {
		if (!this.simulation || this.running) {
			return;
		}
		this.simulation.step();
	}
}

export const life = new LifeStore();
