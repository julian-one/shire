<script lang="ts">
	import { Canvas, Simulation } from '@julianone/gol';
	import { prefersReducedMotion } from 'svelte/motion';
	import FigureControls from '#lib/components/FigureControls.svelte';

	let { preview = false }: { preview?: boolean } = $props();
	let running = $state(!prefersReducedMotion.current);
	let visible = $state(typeof document !== 'undefined' && !document.hidden);
	let width = $state(0);
	let element: HTMLCanvasElement | undefined = $state();

	const simulation = $derived(
		element && width ? new Simulation(new Canvas(element, 12)) : undefined
	);

	function reset() {
		// Generation zero is empty. Show the first populated generation even when paused.
		simulation?.reset();
		simulation?.step();
	}

	$effect(reset);

	$effect(() => {
		const game = simulation;
		if (game && (preview ? !prefersReducedMotion.current : running) && visible) {
			game.start(500);
			return () => game.stop();
		}
	});
</script>

<svelte:document onvisibilitychange={() => (visible = !document.hidden)} />

<div class:lf={!preview} class:preview>
	<canvas bind:this={element} bind:clientWidth={width} aria-label="Conway’s Game of Life"></canvas>
	{#if !preview}
		<FigureControls bind:running onreset={reset}>
			<span>{running ? 'Playing' : 'Paused'}</span>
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
