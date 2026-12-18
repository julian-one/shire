<script lang="ts">
	import LifeControls from '#lib/components/LifeControls.svelte';
	import { life } from '#lib/stores/life.svelte.js';

	const boardLabel = $derived(
		`Game of Life board, generation ${life.generation}, ${life.population} live cells`
	);
</script>

<svelte:head>
	<title>Game of Life · julian-one</title>
	<meta
		name="description"
		content="A board of cells that live and die by 3 rules. It's already running."
	/>
</svelte:head>

<div class="page">
	<div class="blocks">
		<div>
			<h1 class="title">Game of Life</h1>
			<p class="heading-sm lead">
				A board of cells that live and die by 3 rules. It's already running.
			</p>
		</div>
		<div>
			<div class="board" role="img" aria-label={boardLabel}>
				<canvas class="board__canvas" {@attach life.attach}></canvas>
			</div>
			<LifeControls />
		</div>
	</div>
	<article class="prose how">
		<h2>How it works</h2>
		<p>
			Every square is a cell, and every cell is alive or dead. Once per generation, each one counts
			its 8 neighbors and follows 3 rules.
		</p>
		<ul>
			<li>A live cell with 2 or 3 live neighbors stays alive.</li>
			<li>A dead cell with exactly 3 live neighbors comes alive.</li>
			<li>Every other cell dies, or stays dead.</li>
		</ul>
		<p>The board wraps: a glider that leaves the right edge comes back on the left.</p>
		<blockquote>New cells keep arriving at the edges, so this board never settles down.</blockquote>
	</article>
</div>

<style>
	.blocks {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}
	.lead {
		margin: var(--space-3) 0 0;
	}
	/* The cells take the canvas's text color. */
	.board__canvas {
		display: block;
		width: 100%;
		aspect-ratio: 5 / 2;
		color: var(--ink);
	}
	.how {
		margin-top: var(--space-8);
	}
</style>
