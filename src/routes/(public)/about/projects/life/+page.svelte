<script lang="ts">
	import { resolve } from '$app/paths';
	import LifeControls from '#lib/components/LifeControls.svelte';
	import { life } from '#lib/stores/life.svelte.js';

	const boardLabel = $derived(
		`Game of Life board, generation ${life.generation}, ${life.population} live cells`
	);

	// The figures of the walkthrough are small grids drawn like the board: cells of 12 units, each
	// a square of 10 set in by 1. These are the lines between the cells, for each size of grid.
	const lines5by5 =
		'M0 0V60M12 0V60M24 0V60M36 0V60M48 0V60M60 0V60M0 0H60M0 12H60M0 24H60M0 36H60M0 48H60M0 60H60';
	const lines6by4 =
		'M0 0V48M12 0V48M24 0V48M36 0V48M48 0V48M60 0V48M72 0V48M0 0H72M0 12H72M0 24H72M0 36H72M0 48H72';
	const lines8by6 =
		'M0 0V72M12 0V72M24 0V72M36 0V72M48 0V72M60 0V72M72 0V72M84 0V72M96 0V72M0 0H96M0 12H96M0 24H96M0 36H96M0 48H96M0 60H96M0 72H96';

	// Step 2: how many live neighbors each cell has, row by row, when three cells in a row are
	// alive on a grid of 5 by 5.
	const neighborCounts = [
		[0, 0, 0, 0, 0],
		[1, 2, 3, 2, 1],
		[1, 1, 2, 1, 1],
		[1, 2, 3, 2, 1],
		[0, 0, 0, 0, 0]
	];

	// Step 3: the numbers written along the top and the left of a grid of 6 by 4.
	const gliderCols = [0, 1, 2, 3, 4, 5];
	const gliderRows = [0, 1, 2, 3];

	// The example under "Use it yourself", one line of code per entry.
	const exampleLines = [
		"import { Canvas, Simulation } from '@julianone/gol';",
		'',
		'const canvas = new Canvas(element, 12);',
		'const simulation = new Simulation(canvas);',
		'',
		'simulation.start(100);'
	];
	const example = exampleLines.join('\n');
</script>

<svelte:head>
	<title>Game of Life · julian-one</title>
	<meta name="description" content="Conway's Game of Life, animated on a canvas." />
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
				Conway's Game of Life, animated on a canvas. This board is already running.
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
		<h3><span class="step">1</span>Four rules</h3>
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
		<p>Every cell is decided at the same moment, from the same old grid.</p>
		<h3><span class="step">2</span>One generation, by hand</h3>
		<figure class="panels">
			<div class="panel">
				<svg
					class="grid"
					viewBox="0 0 60 60"
					role="img"
					aria-label="Three live cells in a row, on a grid of five by five"
				>
					<path class="board__grid" d={lines5by5} />
					<rect class="board__cell" x="13" y="25" width="10" height="10" />
					<rect class="board__cell" x="25" y="25" width="10" height="10" />
					<rect class="board__cell" x="37" y="25" width="10" height="10" />
				</svg>
				<p><strong>Now.</strong> Three live cells in a row.</p>
			</div>
			<div class="panel">
				<svg
					class="grid"
					viewBox="0 0 60 60"
					role="img"
					aria-label="The same grid with the number of live neighbors written in every cell. The cells above and below the middle of the row have three."
				>
					<path class="board__grid" d={lines5by5} />
					<rect class="ghost" x="13.5" y="25.5" width="9" height="9" />
					<rect class="ghost" x="25.5" y="25.5" width="9" height="9" />
					<rect class="ghost" x="37.5" y="25.5" width="9" height="9" />
					{#each neighborCounts as counts, row (row)}
						{#each counts as count, col (col)}
							<text
								class="count"
								class:count--three={count === 3}
								x={col * 12 + 6}
								y={row * 12 + 6}
							>
								{count}
							</text>
						{/each}
					{/each}
				</svg>
				<p><strong>Count.</strong> The live neighbors of every cell.</p>
			</div>
			<div class="panel">
				<svg
					class="grid"
					viewBox="0 0 60 60"
					role="img"
					aria-label="Three live cells in a column. The top and bottom ones are new."
				>
					<path class="board__grid" d={lines5by5} />
					<rect class="board__cell board__cell--new" x="25" y="13" width="10" height="10" />
					<rect class="board__cell" x="25" y="25" width="10" height="10" />
					<rect class="board__cell board__cell--new" x="25" y="37" width="10" height="10" />
				</svg>
				<p><strong>Next.</strong> The ends die, the middle lives on, and two are born.</p>
			</div>
		</figure>
		<p>
			The row has become a column. One generation later it is a row again, so this pattern is called
			a blinker.
		</p>
		<h3><span class="step">3</span>One long row</h3>
		<p>
			In memory the grid is not a square. It is one long row of bytes, 1 for alive and 0 for dead,
			with the rows of the grid one after another.
		</p>
		<figure>
			<svg
				class="grid grid--glider"
				viewBox="-12 -12 84 60"
				role="img"
				aria-label="A glider on a grid six cells wide and four tall, with its columns and rows numbered from zero. The cell at column 2, row 1 is marked."
			>
				<path class="board__grid" d={lines6by4} />
				<rect class="board__cell" x="13" y="1" width="10" height="10" />
				<rect class="board__cell board__cell--new" x="25" y="13" width="10" height="10" />
				<rect class="board__cell" x="1" y="25" width="10" height="10" />
				<rect class="board__cell" x="13" y="25" width="10" height="10" />
				<rect class="board__cell" x="25" y="25" width="10" height="10" />
				{#each gliderCols as col (col)}
					<text class="count" x={col * 12 + 6} y="-6">{col}</text>
				{/each}
				{#each gliderRows as row (row)}
					<text class="count" x="-6" y={row * 12 + 6}>{row}</text>
				{/each}
			</svg>
			<figcaption>
				A glider on a grid 6 cells wide. The amber cell is at column 2, row 1.
			</figcaption>
		</figure>
		<pre><code
				><span class="comment">row 0   row 1   row 2   row 3</span>
010000  00<span class="mark">1</span>000  111000  000000</code
			></pre>
		<p>
			A cell is at <code>row * cols + col</code>: skip the full rows above it, then count along. For
			the amber cell that is 1 × 6 + 2 = 8.
		</p>
		<h3><span class="step">4</span>No edges</h3>
		<p>
			The grid wraps around: cells on one edge are neighbors of the cells on the opposite edge. So
			every cell has eight neighbors, even one in a corner.
		</p>
		<figure>
			<svg
				class="grid grid--corner"
				viewBox="0 0 96 72"
				role="img"
				aria-label="A grid eight cells wide and six tall. The top left cell is marked, and its eight neighbors are spread over all four corners."
			>
				<path class="board__grid" d={lines8by6} />
				<rect class="board__cell board__cell--new" x="1" y="1" width="10" height="10" />
				<rect class="board__cell" x="13" y="1" width="10" height="10" />
				<rect class="board__cell" x="85" y="1" width="10" height="10" />
				<rect class="board__cell" x="1" y="13" width="10" height="10" />
				<rect class="board__cell" x="13" y="13" width="10" height="10" />
				<rect class="board__cell" x="85" y="13" width="10" height="10" />
				<rect class="board__cell" x="1" y="61" width="10" height="10" />
				<rect class="board__cell" x="13" y="61" width="10" height="10" />
				<rect class="board__cell" x="85" y="61" width="10" height="10" />
			</svg>
			<figcaption>
				The amber cell and its eight neighbors: three beside it, five on the far edges.
			</figcaption>
		</figure>
		<p>
			It takes one line of arithmetic: <code>(col + offset + cols) % cols</code>. One step left of
			column 0 on this grid is (0 − 1 + 8) % 8 = 7, the last column.
		</p>
		<h3><span class="step">5</span>Two grids</h3>
		<p>
			If cells changed in place, the cells still to come would count neighbors that had already
			changed. So the grid keeps two arrays. It reads the current generation from one, writes the
			next into the other, then swaps them. The array it writes over still holds the generation
			before, which is how it can tell that a cell is newborn.
		</p>
		<h3><span class="step">6</span>Three parts</h3>
		<p>The game is a package, <code>@julianone/gol</code>, with three parts and no dependencies:</p>
		<ul>
			<li>
				<strong>Grid</strong> is the game itself: the four rules, with nothing drawn and no timer.
			</li>
			<li>
				<strong>Simulation</strong> keeps time. On every step it draws the grid, then advances one generation.
			</li>
			<li><strong>Canvas</strong> draws the cells as squares on a canvas element.</li>
		</ul>
		<p>
			A simulation can draw on anything that has two methods, <code>gridSize()</code> and
			<code>draw(grid)</code>. The board on this page uses <code>Grid</code> on its own and draws the
			cells as SVG.
		</p>
		<h3><span class="step">7</span>Never settling</h3>
		<p>
			On its own a simulation starts empty. Its first step brings up to 40 random cells to life in a
			small region, and every later step up to 3 more, so the pattern never settles down. To play a
			pattern of your own, place its cells in <code>setUp</code>, and nothing random is added.
		</p>
		<h2>Why it matters</h2>
		<p>
			Martin Gardner's column in <em>Scientific American</em> made the game famous in October 1970. It
			is still studied, because four simple rules turn out to do a lot:
		</p>
		<ul>
			<li>
				<strong>Emergence.</strong> Nothing in the rules mentions movement, yet a five-cell glider travels
				across the grid.
			</li>
			<li>
				<strong>Universal computation.</strong> Streams of gliders can carry signals and act as logic
				gates, so the game can run any algorithm.
			</li>
			<li>
				<strong>Undecidability.</strong> No program can tell, for every starting pattern, whether it will
				die out.
			</li>
		</ul>
		<blockquote>Most boards settle down into blocks and blinkers. A few never do.</blockquote>
		<h2>Use it yourself</h2>
		<p>Install it and give it a canvas:</p>
		<pre><code>npm install @julianone/gol</code></pre>
		<pre><code>{example}</code></pre>
		<p>
			That is 12-pixel cells and a new generation every 100 milliseconds. The cells take the CSS
			color of the canvas, so they follow the page's theme.
		</p>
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

	/* The number of a step in the walkthrough. */
	.step {
		margin-right: 1ch;
		color: var(--accent);
	}

	/* The figures: small grids drawn like the board. The lines along their edges are not cut off. */
	.grid {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}
	.grid--glider {
		max-width: 14rem;
	}
	.grid--corner {
		max-width: 16rem;
	}

	/* One generation in three panels, side by side. */
	.panels {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-6);
		max-width: 36rem;
	}
	.panel p {
		margin: var(--space-2) 0 0;
		font: var(--type-small);
	}

	/* A number written in a cell, or beside a row or a column, in the units of the drawing. */
	.count {
		font: 500 6px var(--font-mono);
		fill: var(--muted);
		text-anchor: middle;
		dominant-baseline: central;
	}
	.count--three {
		font-weight: 700;
		fill: var(--accent);
	}

	/* A live cell drawn as an outline, so the number in it can be read. */
	.ghost {
		fill: none;
		stroke: var(--ink);
		stroke-width: 1;
		rx: 2px;
	}

	/* The byte of the cell the text looks up. */
	.mark {
		font-weight: 700;
		color: var(--accent);
	}

	/* On a phone the panels stack, each with its words beside it. */
	@media (max-width: 40rem) {
		.panels {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-4);
		}
		.panel {
			display: grid;
			grid-template-columns: 7rem minmax(0, 1fr);
			gap: var(--space-4);
			align-items: center;
		}
		.panel p {
			margin-top: 0;
		}
	}
</style>
