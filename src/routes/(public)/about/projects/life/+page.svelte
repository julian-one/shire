<script lang="ts">
	import { resolve } from '$app/paths';
	import HexLink from '#lib/components/HexLink.svelte';
	import './figures.css';
	import BoardFigure from './BoardFigure.svelte';
	import Code from './Code.svelte';
	import EdgesFigure from './EdgesFigure.svelte';
	import FramesFigure from './FramesFigure.svelte';
	import GridsFigure from './GridsFigure.svelte';
	import HandFigure from './HandFigure.svelte';
	import PassesFigure from './PassesFigure.svelte';
	import RowFigure from './RowFigure.svelte';
	import RulesFigure from './RulesFigure.svelte';
	import SeedFigure from './SeedFigure.svelte';

	type Step = {
		n: number;
		id: string;
		title: string;
	};

	type Chapter = {
		id: string;
		title: string;
		steps: Step[];
	};

	// The page in order: its chapters, and the numbered steps in two of them. The list of contents
	// under the opening is drawn from this.
	const chapters: Chapter[] = [
		{ id: 'origins', title: 'Where it came from', steps: [] },
		{
			id: 'how-it-works',
			title: 'How it works',
			steps: [
				{ n: 1, id: 'four-rules', title: 'Four rules' },
				{ n: 2, id: 'by-hand', title: 'One generation, by hand' },
				{ n: 3, id: 'no-edges', title: 'No edges' }
			]
		},
		{ id: 'why-it-matters', title: 'Why it matters', steps: [] },
		{
			id: 'inside-the-package',
			title: 'Inside the package',
			steps: [
				{ n: 4, id: 'three-parts', title: 'Three parts' },
				{ n: 5, id: 'where-it-starts', title: 'Where it starts' },
				{ n: 6, id: 'grid-size', title: 'How big is the grid?' },
				{ n: 7, id: 'one-long-row', title: 'One long row' },
				{ n: 8, id: 'first-cells', title: 'The first cells' },
				{ n: 9, id: 'first-frames', title: 'The first three frames' },
				{ n: 10, id: 'two-grids', title: 'Two grids' },
				{ n: 11, id: 'rules-as-code', title: 'The rules as code' },
				{ n: 12, id: 'drawing', title: 'Drawing the cells' },
				{ n: 13, id: 'never-settling', title: 'Never settling' },
				{ n: 14, id: 'tested', title: 'Tested without a screen' }
			]
		},
		{ id: 'use-it', title: 'Use it yourself', steps: [] }
	];

	// Step 5: the whole program.
	const startCode = `import { Canvas, Simulation } from '@julianone/gol';

const element = document.querySelector('canvas');
if (element) {
  // Cells are 12x12 pixels
  const canvas = new Canvas(element, 12);
  const simulation = new Simulation(canvas);

  // Show a new generation every 100 ms.
  simulation.start(100);
}`;

	// Step 11: two of the four rules, as the package writes them.
	const rulesCode = `let lives = alive;

// Rule 1: a live cell with fewer than two live
// neighbors dies, as if by underpopulation.
if (alive && liveNeighbors < 2) {
  lives = false;
}

// Rules 2 and 3 are written the same way.

// Rule 4: a dead cell with exactly three live neighbors
// becomes a live cell, as if by reproduction.
if (!alive && liveNeighbors === 3) {
  lives = true;
}`;

	// Step 13: a board that starts from cells of your own.
	const setUpCode = `const simulation = new Simulation(canvas, {
  setUp: (grid) => {
    // a glider
    grid.setAlive(1, 0, true);
    grid.setAlive(2, 1, true);
    grid.setAlive(0, 2, true);
    grid.setAlive(1, 2, true);
    grid.setAlive(2, 2, true);
  }
});
simulation.start(100);

// later: back to the starting cells
simulation.reset();`;

	// Step 14: a test with its own display, its own random numbers and a fake clock.
	const testCode = `const display = {
  gridSize: () => {
    return { cols: 20, rows: 20 };
  },
  draw: (grid: Grid) => {
    populations.push(grid.population());
  }
};

const simulation = new Simulation(display, { random: random });
simulation.start(100);
vi.advanceTimersByTime(350);

expect(populations.length).toBe(4);`;
</script>

<svelte:head>
	<title>Game of Life · julian-one</title>
	<meta
		name="description"
		content="Conway's Game of Life, one step at a time: four rules, a grid, and the small TypeScript package that runs them."
	/>
</svelte:head>

<div class="wide">
	<div class="pair pair--first">
		<div class="pair__words">
			<h1 class="display">Game of Life</h1>
			<p class="heading-sm">Four rules, a grid, and the small TypeScript package that runs them.</p>
			<p>
				There is no video here and no animation script. Every frame is worked out from the one
				before it. You choose a starting pattern and then watch. This one is the Gosper glider gun.
			</p>
			<p class="note">
				Click or tap the board to send in a glider of your own. Reset brings the gun back.
			</p>
		</div>
		<BoardFigure start="gun" />
	</div>

	<nav class="toc" aria-label="On this page">
		<p class="toc__label">On this page</p>
		<ol class="toc__list">
			{#each chapters as chapter (chapter.id)}
				<li class="toc__row">
					<a class="toc__chapter" href="#{chapter.id}">{chapter.title}</a>
					{#if chapter.steps.length > 0}
						<ol class="toc__steps">
							{#each chapter.steps as step (step.id)}
								<li>
									<a href="#{step.id}">
										<span class="toc__n" aria-hidden="true">{step.n}</span>
										{step.title}
									</a>
								</li>
							{/each}
						</ol>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>

	<section class="end">
		<h2 class="title" id="origins"><a class="anchor" href="#origins">Where it came from</a></h2>
		<div class="trio trio--time">
			<div>
				<p class="trio__when">1940s</p>
				<h3>John von Neumann</h3>
				<p>
					He asks whether a machine can copy itself. His answer lives on a grid, where each cell can
					be in any of 29 states.
				</p>
			</div>
			<div>
				<p class="trio__when">October 1970</p>
				<h3>John Conway</h3>
				<p>
					He wants something far simpler that is still unpredictable, and gets it down to two
					states: alive and dead. Martin Gardner writes about it in <em>Scientific American</em>,
					and it becomes famous.
				</p>
			</div>
			<div>
				<p class="trio__when">November 1970</p>
				<h3>Bill Gosper’s team at MIT</h3>
				<p>
					Conway suspects that no pattern can grow forever, and offers $50 to anyone who can settle
					it. The team wins with the glider gun, which fires a new glider every 30 generations.
				</p>
			</div>
		</div>
	</section>

	<header class="chapter">
		<h2 class="title" id="how-it-works">
			<a class="anchor" href="#how-it-works">How it works</a>
		</h2>
		<p>
			This is the entire game. There are no players, only cells changing from one generation to the
			next.
		</p>
	</header>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">1</p>
				<h3 class="heading-lg" id="four-rules">
					<a class="anchor" href="#four-rules">Four rules</a>
				</h3>
				<p>
					Every cell is alive or dead and has eight neighbors. How many of them are alive decides
					what happens next. In each picture, look at the cell in the middle.
				</p>
				<p>
					<strong>Too few.</strong> One live neighbor. The cell in the middle dies, as if by underpopulation.
				</p>
			</div>
			<RulesFigure rule="few" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p><strong>Just right.</strong> Two or three live neighbors. The cell lives on.</p>
			</div>
			<RulesFigure rule="right" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Too many.</strong> Four live neighbors. The cell dies, as if by overpopulation.
				</p>
			</div>
			<RulesFigure rule="many" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Birth.</strong> An empty cell with exactly three live neighbors comes to life. It is
					amber for one generation.
				</p>
			</div>
			<RulesFigure rule="birth" />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">2</p>
				<h3 class="heading-lg" id="by-hand">
					<a class="anchor" href="#by-hand">One generation, by hand</a>
				</h3>
				<p>If you follow this one, you understand the Game of Life.</p>
				<p><strong>Now.</strong> Three live cells in a row.</p>
			</div>
			<HandFigure view="now" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Count.</strong> Write the number of live neighbors in every cell. Every number is counted
					on the old grid, before anything changes.
				</p>
			</div>
			<HandFigure view="count" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Next.</strong> The ends have one neighbor, so they die. The middle has two, so it lives
					on. The cells above and below it have exactly three, so they are born.
				</p>
				<p>
					The row is now a column. One generation later it is a row again, so this is called a
					blinker.
				</p>
			</div>
			<HandFigure view="next" />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">3</p>
				<h3 class="heading-lg" id="no-edges"><a class="anchor" href="#no-edges">No edges</a></h3>
				<p>
					What about a cell in the corner? This grid has no edge. Walk off the left side and you
					come back on the right, as in an old arcade game.
				</p>
				<p>
					<strong>Middle.</strong> All eight neighbors are right beside the amber cell.
				</p>
			</div>
			<EdgesFigure place="middle" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p><strong>Edge.</strong> At the left edge, three of the eight are on the far right.</p>
				<p>
					It takes one line of arithmetic: <code>(col + offset + cols) % cols</code>. One step left
					of column 0 is <span class="sum">(0 − 1 + 8) % 8 = 7</span>, the last column.
				</p>
			</div>
			<EdgesFigure place="edge" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p><strong>Corner.</strong> Three are beside it, and five are on the far edges.</p>
			</div>
			<EdgesFigure place="corner" />
		</div>
	</section>

	<section class="end">
		<h2 class="title" id="why-it-matters">
			<a class="anchor" href="#why-it-matters">Why it matters</a>
		</h2>
		<p class="end__lead">
			A puzzle from 1970 still turns up in computer science courses, for three reasons.
		</p>
		<div class="trio">
			<div>
				<h3>Emergence</h3>
				<p>
					The rules only talk about a cell and its eight neighbors. Yet five cells in the right
					shape make a glider, which walks diagonally across the grid. Movement is something we see.
					It is not in the rules.
				</p>
			</div>
			<div>
				<h3>Universal computation</h3>
				<p>
					A glider can stand for a one, and a missing glider for a zero. Where streams of them
					collide you can build AND, OR and NOT, and from those a computer. Paul Rendell built a
					working Turing machine this way.
				</p>
			</div>
			<div>
				<h3>Undecidability</h3>
				<p>
					Life can run any program, so questions about Life are as hard as questions about programs.
					Nothing can tell, for every starting pattern, whether it will die out. In general, the
					only way to find out is to run it.
				</p>
			</div>
		</div>
		<p class="note">
			Further reading: Berlekamp, Conway and Guy, <em>Winning Ways</em> (1982). Paul Rendell,
			<em>Turing Machine Universality of the Game of Life</em>.
		</p>
	</section>

	<header class="chapter">
		<h2 class="title" id="inside-the-package">
			<a class="anchor" href="#inside-the-package">Inside the package</a>
		</h2>
		<p>
			<code>@julianone/gol</code> plays the game on a canvas in a web page. This is how it works, from
			the first line to the last cell.
		</p>
	</header>

	<section class="part">
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p class="part__n">4</p>
				<h3 class="heading-lg" id="three-parts">
					<a class="anchor" href="#three-parts">Three parts</a>
				</h3>
				<p>
					Three small source files, and each has one job. The simulation does not know what it is
					drawing on. It asks for a display, and a display is anything with two methods: how many
					cells fit, and draw this grid.
				</p>
				<p>So if you want Life on an LED panel, you write those two methods and you are done.</p>
			</div>
			<div class="map">
				<div class="map__box">
					<strong>Your page</strong>
					<span>Makes a Canvas, hands it to a Simulation, and calls start().</span>
				</div>
				<div class="map__go">
					<span>starts</span>
					<b aria-hidden="true">→</b>
					<b aria-hidden="true">↓</b>
				</div>
				<div class="map__box">
					<strong>Simulation</strong>
					<span>Keeps time. Starts from random cells, or from the ones you place.</span>
				</div>
				<div class="map__go">
					<span>advances</span>
					<b aria-hidden="true">→</b>
					<b aria-hidden="true">↓</b>
				</div>
				<div class="map__box">
					<strong>Grid</strong>
					<span>The game itself. Knows the four rules, and nothing about drawing.</span>
				</div>
				<div class="map__go map__down">
					<span>Simulation draws on</span>
					<b aria-hidden="true">↓</b>
					<b aria-hidden="true">↓</b>
				</div>
				<div class="map__box map__own">
					<strong>Your own display</strong>
					<span>Any object with the same two methods. The tests use a fake one.</span>
				</div>
				<div class="map__go map__own-go">
					<span>is a</span>
					<b aria-hidden="true">→</b>
					<b aria-hidden="true">↑</b>
				</div>
				<div class="map__box map__box--open map__display">
					<strong>Display</strong>
					<span>Two methods: gridSize() and draw(grid).</span>
				</div>
				<div class="map__go map__canvas-go">
					<span>is a</span>
					<b aria-hidden="true">←</b>
					<b aria-hidden="true">↑</b>
				</div>
				<div class="map__box map__canvas">
					<strong>Canvas</strong>
					<span>Draws the cells as squares on a canvas element.</span>
				</div>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="pair pair--code">
			<div class="pair__words">
				<p class="part__n">5</p>
				<h3 class="heading-lg" id="where-it-starts">
					<a class="anchor" href="#where-it-starts">Where it starts</a>
				</h3>
				<p>It is a library, so the program starts in your page.</p>
				<p><strong>Find the canvas.</strong> Any canvas on your page.</p>
				<p>
					<strong>Pick a screen.</strong> Canvas knows how to draw. The 12 is the size of a cell in pixels.
				</p>
				<p>
					<strong>Build the simulation.</strong> It asks the canvas for its size and makes a grid that
					fits.
				</p>
				<p>
					<strong>Start the clock.</strong> The first generation shows right away, then a new one every
					100 milliseconds.
				</p>
			</div>
			<Code code={startCode} />
		</div>
	</section>

	<section class="part">
		<div class="pair pair--code">
			<div class="pair__words">
				<p class="part__n">6</p>
				<h3 class="heading-lg" id="grid-size">
					<a class="anchor" href="#grid-size">How big is the grid?</a>
				</h3>
				<p>
					The canvas divides its width and height by the size of a cell, and rounds up. The last
					column may not quite fit, and the edge cuts it off. That looks better than a bare strip
					down the side.
				</p>
			</div>
			<div class="prose">
				<pre><code
						><span class="comment">// a canvas of 1280 × 720 pixels, with cells of 12</span>
cols = Math.ceil(1280 / 12) = 107  <span class="comment">// 106.67, rounded up</span>
rows = Math.ceil( 720 / 12) = 60   <span class="comment">// exactly 60</span></code
					></pre>
			</div>
		</div>
		<div class="trio">
			<div>
				<p class="num">6,420 cells</p>
				<small>107 across and 60 down, each one alive or dead.</small>
			</div>
			<div>
				<p class="num">6,420 bytes</p>
				<small>One byte per cell, kept twice: once for each generation.</small>
			</div>
			<div>
				<p class="num">51,360 lookups</p>
				<small>Eight neighbors for every cell, in every generation.</small>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">7</p>
				<h3 class="heading-lg" id="one-long-row">
					<a class="anchor" href="#one-long-row">One long row</a>
				</h3>
				<p>
					The computer does not store a square. It stores one long row of bytes, 1 for alive and 0
					for dead. A cell is at <code>row * cols + col</code>: skip the full rows above it, then
					count along.
				</p>
				<p>
					On this grid, 6 cells wide, <code>grid.isAlive(2, 1)</code> asks about column 2, row 1.
					That is at <span class="sum">1 × 6 + 2 = 8.</span>
				</p>
			</div>
			<RowFigure />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">8</p>
				<h3 class="heading-lg" id="first-cells">
					<a class="anchor" href="#first-cells">The first cells</a>
				</h3>
				<p>
					The grid starts out empty. The simulation then picks 40 random positions inside a region
					of 10 by 10 cells.
				</p>
				<p>
					It looks like two regions, but it is one. It runs off the right edge and carries on from
					the left.
				</p>
				<p>
					There were 40 tries here, and 37 cells are alive. Sometimes two random positions are the
					same cell.
				</p>
			</div>
			<SeedFigure />
		</div>
	</section>

	<section class="part">
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p class="part__n">9</p>
				<h3 class="heading-lg" id="first-frames">
					<a class="anchor" href="#first-frames">The first three frames</a>
				</h3>
				<p>
					Every step does three things, in this order: draw the grid, add a few random cells, move
					on one generation. Drawing comes first, so the first frame is empty.
				</p>
			</div>
			<div class="trio">
				<div>
					<FramesFigure frame="first" />
					<h4>0 ms</h4>
					<p>Nothing is alive yet. Then 40 random cells are added, and the grid moves on.</p>
				</div>
				<div>
					<FramesFigure frame="second" />
					<h4>100 ms</h4>
					<p>
						31 cells are alive. The crowded ones have died and new ones were born. Then 3 more are
						added.
					</p>
				</div>
				<div>
					<FramesFigure frame="third" />
					<h4>200 ms</h4>
					<p>35 cells are alive. The same three things happen again, ten times a second.</p>
				</div>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">10</p>
				<h3 class="heading-lg" id="two-grids"><a class="anchor" href="#two-grids">Two grids</a></h3>
				<p>
					If cells changed in place, the cells still to come would count neighbors that had already
					changed. So the grid keeps two arrays: it reads one, writes the other, then swaps them.
				</p>
				<p>
					<strong>Read.</strong> Count neighbors in the current grid. Nothing in it changes.
				</p>
			</div>
			<GridsFigure stage="read" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p><strong>Write.</strong> Put the result in the other grid.</p>
			</div>
			<GridsFigure stage="write" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Swap.</strong> The new grid becomes the current one, and nothing is copied. The old
					grid still shows what was there before, which is how the package knows that a cell is newborn.
				</p>
			</div>
			<GridsFigure stage="swap" />
		</div>
	</section>

	<section class="part">
		<div class="pair pair--code">
			<div class="pair__words">
				<p class="part__n">11</p>
				<h3 class="heading-lg" id="rules-as-code">
					<a class="anchor" href="#rules-as-code">The rules as code</a>
				</h3>
				<p>
					Each rule is one check, right under the sentence it comes from, so you can compare the
					two. The rules never overlap, so their order does not matter.
				</p>
				<p>
					People who study these systems write Conway’s rules as <code>B3/S23</code>: born with 3
					neighbors, survives with 2 or 3. Other numbers give other worlds. HighLife is
					<code>B36/S23</code>, and it has a small pattern that copies itself.
				</p>
			</div>
			<Code code={rulesCode} />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">12</p>
				<h3 class="heading-lg" id="drawing">
					<a class="anchor" href="#drawing">Drawing the cells</a>
				</h3>
				<p>
					The canvas adds every live cell to one path and fills it once, instead of filling cells
					one by one. It does that twice: whole cells drawn faintly, then slightly smaller squares
					at full strength. What shows around the edge looks like a thin border.
				</p>
				<p>
					It draws in the real pixels of the screen, so the squares stay sharp. The border is
					thicker here than in the package, so that you can see it.
				</p>
			</div>
			<PassesFigure />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">13</p>
				<h3 class="heading-lg" id="never-settling">
					<a class="anchor" href="#never-settling">Never settling</a>
				</h3>
				<p>
					On its own, the simulation adds 3 random cells before every generation, so something is
					always happening. This board does the same, a little slower.
				</p>
			</div>
			<BoardFigure start="random" />
		</div>
		<div class="pair pair--code">
			<div class="pair__words">
				<p>
					<strong>Choose your own cells.</strong> Pass <code>setUp</code> and nothing random is added.
					From then on, only the four rules change the board. Here it is a glider.
				</p>
				<p>
					<strong>Start over.</strong> <code>reset()</code> runs <code>setUp</code> again and shows the
					first generation right away.
				</p>
				<p>
					<strong>Spot the newborn.</strong> When you draw, <code>grid.isNewborn(col, row)</code> tells
					you which cells were just born. This site shows them in amber.
				</p>
			</div>
			<Code code={setUpCode} />
		</div>
	</section>

	<section class="part">
		<div class="pair pair--code">
			<div class="pair__words">
				<p class="part__n">14</p>
				<h3 class="heading-lg" id="tested">
					<a class="anchor" href="#tested">Tested without a screen</a>
				</h3>
				<p>Three things usually make animation hard to test. Here all three can be replaced.</p>
				<p>
					<strong>The screen.</strong> A test passes in its own display, which only records what was drawn.
				</p>
				<p>
					<strong>Chance.</strong> The random numbers are an option, so a test knows where the cells land.
				</p>
				<p>
					<strong>Time.</strong> A fake clock moves 350 milliseconds in an instant. That is one drawing
					at the start, then three more.
				</p>
			</div>
			<Code code={testCode} />
		</div>
	</section>

	<section class="end">
		<div class="use">
			<div>
				<h2 class="title" id="use-it"><a class="anchor" href="#use-it">Use it yourself</a></h2>
				<p>
					It is one small package with no dependencies of its own. The cells take the CSS color of
					the canvas, so they follow the page's theme.
				</p>
				<p>
					If you want pure Conway with nothing added, use <code>Grid</code> by itself or pass
					<code>setUp</code>.
				</p>
				<p class="row">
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
				</p>
			</div>
			<Code code="npm install @julianone/gol" />
		</div>
	</section>

	<nav class="more" aria-label="More projects">
		<p class="more__label">More projects</p>
		<div class="more__links">
			<HexLink href={resolve('/(public)/about/projects')} label="Projects" />
		</div>
	</nav>
</div>

<style>
	/* The same layout as the How machines learn page: a wider column than the other pages have,
	   because most steps set words beside a picture. */
	.wide {
		box-sizing: border-box;
		width: 100%;
		max-width: calc(68rem + 2 * var(--space-6));
		margin-inline: auto;
		padding-inline: var(--space-6);
		font: var(--type-body);
	}
	p {
		margin: 0;
	}

	/* A short piece of code in a sentence, and a sum that stays on one line. */
	p code {
		padding: 0 0.25ch;
		border: 1px solid var(--muted);
		border-radius: var(--radius-sm);
		font: inherit;
		font-size: 0.9375em;
		white-space: nowrap;
	}
	.sum {
		white-space: nowrap;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}
	.note {
		font: var(--type-small);
		color: var(--muted);
	}

	/* A pair: words on the left and a picture on the right. */
	.pair {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: var(--space-6) 5rem;
		align-items: center;
	}
	.pair__words {
		display: grid;
		gap: var(--space-4);
	}
	.pair--first {
		padding-block: 4rem 6rem;
	}
	/* Beside code, the words start at the top. */
	.pair--code {
		align-items: start;
	}
	.pair .prose {
		min-width: 0;
	}
	.prose code {
		font-family: inherit;
	}

	/* The list of contents: a row for each chapter, with its numbered steps beside it. */
	.toc {
		display: grid;
		gap: var(--space-3);
		padding-bottom: 4rem;
	}
	.toc__label {
		font: var(--type-caption);
		color: var(--muted);
	}
	.toc__list,
	.toc__steps {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.toc__row {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 0 5rem;
		align-items: start;
		padding-block: var(--space-2);
		border-top: 1px solid var(--line);
	}
	.toc__steps {
		columns: 2;
		column-gap: var(--space-6);
	}
	.toc__steps li {
		break-inside: avoid;
	}
	.toc a {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 2.25rem;
		color: var(--ink);
		text-decoration: none;
		border-radius: var(--radius-sm);
	}
	.toc__chapter {
		font: var(--type-heading-sm);
		font-weight: 700;
	}
	.toc__n {
		flex: none;
		min-width: 2ch;
		text-align: right;
		font: var(--type-caption);
		color: var(--accent);
	}

	/* A heading links to itself, so that its address can be copied. The # after it shows when the
	   heading is pointed at. It is joined to the last word, so it never wraps onto a line alone,
	   and it is not read out. */
	.anchor {
		color: inherit;
		text-decoration: none;
		border-radius: var(--radius-sm);
	}
	.anchor::after {
		content: '\00a0#';
		content: '\00a0#' / '';
		color: var(--muted);
		font-weight: 400;
		opacity: 0;
		transition: opacity var(--time-fast) linear;
	}
	h2:hover .anchor::after,
	h3:hover .anchor::after,
	.anchor:focus-visible::after {
		opacity: 1;
	}
	.toc a:focus-visible,
	.anchor:focus-visible {
		outline: var(--focus-width) solid var(--accent);
		outline-offset: var(--focus-offset);
	}
	h2[id] {
		scroll-margin-top: var(--space-8);
	}
	h3[id] {
		scroll-margin-top: 5rem;
	}

	/* A chapter opens with its title and a few lines. */
	.chapter {
		display: grid;
		gap: var(--space-3);
		padding-block: 7rem 3rem;
		border-top: 1px solid var(--line);
	}
	.chapter > p {
		max-width: var(--measure-text);
	}

	/* A part is one numbered step. */
	.part {
		display: grid;
		gap: 3.5rem;
		padding-block: 5rem;
		border-top: 1px solid var(--line);
	}
	.chapter + .part {
		border-top: 0;
		padding-top: 2rem;
	}
	.part__n {
		justify-self: start;
		box-sizing: border-box;
		display: grid;
		place-items: center;
		min-width: 2rem;
		height: 2rem;
		padding-inline: var(--space-1);
		border: var(--stroke) solid var(--accent);
		border-radius: var(--radius-sm);
		font: var(--type-label);
		color: var(--accent);
	}

	/* A trio: three facts side by side. */
	.trio {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-8);
	}
	.trio > div {
		display: grid;
		gap: var(--space-2);
		align-content: start;
	}
	.trio h3,
	.trio h4 {
		margin: 0;
		font: var(--type-heading-sm);
		font-weight: 700;
	}
	.trio__when {
		font: var(--type-small);
		color: var(--accent);
	}
	.trio .num {
		font-size: 1.75rem;
		line-height: 2.25rem;
		font-weight: 700;
	}
	.trio small {
		font: var(--type-small);
		color: var(--muted);
	}
	/* The three dates are joined by a line, with a mark at each one. */
	.trio--time > div {
		position: relative;
		padding-top: var(--space-6);
	}
	.trio--time > div::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: calc(-1 * var(--space-8));
		border-top: 1px solid var(--line);
	}
	.trio--time > div:last-child::before {
		right: 0;
	}
	.trio--time > div::after {
		content: '';
		position: absolute;
		top: -4px;
		left: 0;
		width: 9px;
		height: 9px;
		border-radius: 2px;
		background: var(--accent);
	}

	/* A step with no picture beside it: words, then something as wide as the page. */
	.wide-pic {
		display: grid;
		gap: var(--space-8);
	}
	.wide-pic__words {
		display: grid;
		gap: var(--space-4);
		max-width: var(--measure-text);
	}

	/* The parts of the package as boxes. The top row is what runs, and under it are the things a
	   simulation can draw on. */
	.map {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 5.5rem minmax(0, 1fr) 5.5rem minmax(0, 1fr);
		align-items: stretch;
		font: var(--type-small);
	}
	.map__box {
		display: grid;
		align-content: start;
		gap: var(--space-1);
		padding: var(--space-4);
		border: var(--stroke) solid var(--ink);
		border-radius: var(--radius);
	}
	.map__box strong {
		font: var(--type-heading-sm);
		font-weight: 700;
	}
	/* The display is not a file of its own, only a shape the others have. */
	.map__box--open {
		border-style: dashed;
		border-color: var(--muted);
	}
	.map__go {
		display: grid;
		align-content: center;
		justify-items: center;
		color: var(--muted);
		text-align: center;
	}
	/* Two arrows: the first shows here, the second when the boxes are stacked. */
	.map__go b {
		font-size: 1.25rem;
		font-weight: 500;
		color: var(--ink);
	}
	.map__go b + b {
		display: none;
	}
	.map__down {
		grid-column: 3;
		padding-block: var(--space-2);
	}
	@media (min-width: 48.01rem) {
		.map__own {
			grid-area: 3 / 1;
		}
		.map__own-go {
			grid-area: 3 / 2;
		}
		.map__display {
			grid-area: 3 / 3;
		}
		.map__canvas-go {
			grid-area: 3 / 4;
		}
		.map__canvas {
			grid-area: 3 / 5;
		}
	}

	/* The sections that are not steps. */
	.end {
		display: grid;
		gap: var(--space-6);
		padding-block: 5rem;
		border-top: 1px solid var(--line);
	}
	.end__lead {
		max-width: var(--measure-text);
	}
	.use {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: var(--space-8) 5rem;
		align-items: start;
	}
	.use > div {
		display: grid;
		gap: var(--space-4);
	}
	.use > :global(.prose) {
		margin-bottom: var(--space-3);
	}

	@media (hover: hover) {
		.toc a:hover,
		.anchor:hover::after {
			color: var(--accent);
		}
	}
	/* With no pointer to hover with, the # always shows. */
	@media (hover: none) {
		.anchor::after {
			opacity: 1;
		}
	}
	@media (pointer: coarse) {
		.toc a {
			min-height: 2.75rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.anchor::after {
			transition: none;
		}
	}

	/* Tablet and phone: one column, with each picture under its words. */
	@media (max-width: 48rem) {
		.trio {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-6);
		}
		.trio--time > div::before {
			right: 0;
		}
		.chapter {
			padding-block: 4rem 2rem;
		}
		/* Stacked, the display comes right after the simulation's row, then what can stand in it. */
		.map {
			grid-template-columns: minmax(0, 1fr);
		}
		.map__go {
			display: flex;
			justify-content: center;
			gap: var(--space-2);
			padding-block: var(--space-2);
		}
		.map__go b {
			display: none;
		}
		.map__go b + b {
			display: inline;
		}
		.map__down {
			grid-column: 1;
		}
		.map__canvas-go {
			order: 1;
		}
		.map__canvas {
			order: 2;
		}
		.map__own-go {
			order: 3;
		}
		.map__own {
			order: 4;
		}
		.toc__row {
			grid-template-columns: minmax(0, 1fr);
		}
		.toc__steps {
			padding-bottom: var(--space-2);
		}
		.pair,
		.use {
			grid-template-columns: minmax(0, 1fr);
		}
		.part,
		.end {
			padding-block: 4rem;
		}
		.pair--first {
			padding-block: var(--space-6) 4rem;
		}
	}
	@media (max-width: 40rem) {
		.wide {
			padding-inline: var(--space-4);
		}
		.toc__steps {
			columns: 1;
		}
		.part h3 {
			font-size: 1.125rem;
			line-height: 1.75rem;
		}
		.pair .display {
			font-size: 1.75rem;
			line-height: 2.25rem;
		}
	}
</style>
