<script lang="ts">
	import { resolve } from '$app/paths';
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
		content="Conway's Game of Life, animated in the terminal or on a canvas."
	/>
</svelte:head>

<div class="page stack">
	<p><a class="link" href={resolve('/(public)/about/projects')}>All projects</a></p>
	<header class="page-head">
		<div>
			<h1 class="title">Game of Life</h1>
			<p class="statusline">
				<span>2026</span><span>TypeScript</span><span>npm package</span>
			</p>
			<p class="page-head__sub">
				Conway's Game of Life, animated in the terminal or on a canvas. This board is already
				running.
			</p>
		</div>
	</header>
	<div>
		<div class="board" role="img" aria-label={boardLabel} {@attach life.attach}>
			<svg viewBox="0 0 {life.width} {life.height}">
				<path class="board__grid" d={life.gridLines} />
				{#each life.cells as cell (`${cell.x},${cell.y}`)}
					<rect
						class="board__cell"
						class:board__cell--new={cell.isNew}
						x={cell.x + 1}
						y={cell.y + 1}
						width="10"
						height="10"
					/>
				{/each}
			</svg>
		</div>
		<LifeControls />
	</div>
	<article class="prose how">
		<h2>How it works</h2>
		<p>
			The Game of Life was invented by the mathematician John Conway in 1970. It has no players. It
			is a grid of cells changing, one generation to the next. Watch as the patterns grow, move, and
			die out.
		</p>
		<p>
			Every cell is alive or dead and has eight neighbors. Each generation is determined from the
			state of the cells in the grid:
		</p>
		<ol>
			<li>A live cell with fewer than two live neighbors dies, as if by underpopulation.</li>
			<li>A live cell with two or three live neighbors lives on to the next generation.</li>
			<li>A live cell with more than three live neighbors dies, as if by overpopulation.</li>
			<li>
				A dead cell with exactly three live neighbors becomes a live cell, as if by reproduction. On
				this board it's amber for one generation.
			</li>
		</ol>
		<p>The grid wraps around: cells on one edge are neighbors of the cells on the opposite edge.</p>
		<blockquote>Most boards settle down into blocks and blinkers. A few never do.</blockquote>
		<h2>Run it yourself</h2>
		<p>
			The game is a package, <code>@julianone/gol</code>. In the terminal it fills the window. Press
			<code>Ctrl+C</code> to stop. It needs Node.js 26 or later.
		</p>
		<pre><code>npx @julianone/gol</code></pre>
		<p>
			In the browser, install it and give it a canvas. <code>Grid</code> is the game on its own, with
			nothing drawn and no timer.
		</p>
		<pre><code>npm install @julianone/gol</code></pre>
	</article>
	<div class="package">
		<a
			class="btn"
			href="https://www.npmjs.com/package/@julianone/gol"
			target="_blank"
			rel="noopener noreferrer"
		>
			npm
			<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
				<path
					d="M228,104a12,12,0,0,1-24,0V69l-59.51,59.51a12,12,0,0,1-17-17L187,52H152a12,12,0,0,1,0-24h64a12,12,0,0,1,12,12Zm-44,24a12,12,0,0,0-12,12v64H52V84h64a12,12,0,0,0,0-24H48A20,20,0,0,0,28,80V208a20,20,0,0,0,20,20H176a20,20,0,0,0,20-20V140A12,12,0,0,0,184,128Z"
				/>
			</svg>
		</a>
		<a
			class="btn"
			href="https://github.com/julian-one/gol"
			target="_blank"
			rel="noopener noreferrer"
		>
			GitHub
			<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
				<path
					d="M228,104a12,12,0,0,1-24,0V69l-59.51,59.51a12,12,0,0,1-17-17L187,52H152a12,12,0,0,1,0-24h64a12,12,0,0,1,12,12Zm-44,24a12,12,0,0,0-12,12v64H52V84h64a12,12,0,0,0,0-24H48A20,20,0,0,0,28,80V208a20,20,0,0,0,20,20H176a20,20,0,0,0,20-20V140A12,12,0,0,0,184,128Z"
				/>
			</svg>
		</a>
	</div>
</div>

<style>
	/* The links to the package. */
	.package {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}
	.how {
		margin-top: var(--space-8);
	}
</style>
