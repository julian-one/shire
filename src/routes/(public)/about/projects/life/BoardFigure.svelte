<script lang="ts">
	import { Canvas, Simulation } from '@julianone/gol';
	import { prefersReducedMotion } from 'svelte/motion';
	import FigureControls from '#lib/components/FigureControls.svelte';

	let { preview = false }: { preview?: boolean } = $props();
	let running = $state(!prefersReducedMotion.current);
	let visible = $state(typeof document !== 'undefined' && !document.hidden);
	let width = $state(0);
	let element: HTMLCanvasElement | undefined = $state();
	let generation = $state(0);
	let population = $state(0);

	const simulation = $derived.by(() => {
		if (!element || !width) {
			return undefined;
		}
		const canvas = new Canvas(element, 12);
		// Draws on the canvas, and reads the counts of the generation it draws.
		const game: Simulation = new Simulation({
			gridSize: () => {
				return canvas.gridSize();
			},
			draw: (grid) => {
				canvas.draw(grid);
				generation = game.generation;
				population = grid.population();
			}
		});
		return game;
	});

	function reset() {
		// Generation zero is empty. Show the first populated generation even when paused.
		simulation?.reset();
		simulation?.step();
	}

	// Plays while the tab is visible. The preview has no controls, so only reduced motion stops it.
	function play() {
		const game = simulation;
		let playing = running;
		if (preview) {
			playing = !prefersReducedMotion.current;
		}
		if (!game || !playing || !visible) {
			return;
		}
		game.start(500);
		return () => {
			game.stop();
		};
	}
</script>

<svelte:document onvisibilitychange={() => (visible = !document.hidden)} />

<div class:lf={!preview} class:preview>
	<canvas
		bind:this={element}
		bind:clientWidth={width}
		aria-label="Conway’s Game of Life"
		{@attach reset}
		{@attach play}
	></canvas>
	{#if !preview}
		<FigureControls bind:running onreset={reset}>
			<span>Generation {generation}</span>
			<span>Population {population}</span>
		</FigureControls>
	{/if}
</div>

<style>
	canvas {
		display: block;
		width: 100%;
		aspect-ratio: 5 / 3;
		color: var(--accent);
	}
	.preview,
	.preview canvas {
		height: 100%;
	}
</style>
