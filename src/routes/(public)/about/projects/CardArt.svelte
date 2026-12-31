<script lang="ts">
	import { hexBounds } from '#lib/types/hex.js';
	import BoardFigure from './life/BoardFigure.svelte';

	type Props = {
		// The project whose art is drawn. It goes inside the project's hexagon, in the hexagon's units.
		name:
			| 'life'
			| 'data-structures'
			| 'algorithms'
			| 'neural'
			| 'convolution'
			| 'decisions'
			| 'mlb'
			| 'lahman'
			| 'statcast'
			| 'retrosheet'
			| 'fangraphs'
			| 'baseball-reference'
			| 'rockies-jobs';
	};

	let { name }: Props = $props();

	// Give the Game of Life canvas enough CSS pixels for the package to draw within the SVG.
	const pixelsPerUnit = 10;

	// The neural network: four layers of neurons, from left to right.
	const layers = [
		{ x: -12, ys: [-18.9, -14.5, -10.1] },
		{ x: -4, ys: [-21.1, -16.7, -12.3, -7.9] },
		{ x: 4, ys: [-21.1, -16.7, -12.3, -7.9] },
		{ x: 12, ys: [-16.7, -12.3] }
	];

	// The strength of every link between one layer and the next: all those of the first neuron, then
	// all those of the second, and so on.
	const weights = [
		[0.3, 0.9, 0.55, 0.55, 0.3, 0.9, 0.9, 0.55, 0.3, 0.55, 0.9, 0.3],
		[0.55, 0.3, 0.9, 0.3, 0.9, 0.55, 0.3, 0.55, 0.3, 0.9, 0.55, 0.9, 0.55, 0.3, 0.3, 0.9],
		[0.9, 0.3, 0.55, 0.9, 0.3, 0.55, 0.9, 0.3]
	];

	// Each link runs from the edge of one neuron to the edge of the other, with a small gap.
	const gap = 1.65;
	const links = weights.map((strengths, index) => {
		const from = layers[index];
		const to = layers[index + 1];
		return strengths.map((strength, link) => {
			const fromY = from.ys[Math.floor(link / to.ys.length)];
			const toY = to.ys[link % to.ys.length];
			const length = Math.hypot(to.x - from.x, toY - fromY);
			const gapX = ((to.x - from.x) / length) * gap;
			const gapY = ((toY - fromY) / length) * gap;
			return {
				strength,
				x1: from.x + gapX,
				y1: fromY + gapY,
				x2: to.x - gapX,
				y2: toY - gapY
			};
		});
	});
</script>

{#if name === 'life'}
	<foreignObject
		class="work__art"
		x={hexBounds.x * pixelsPerUnit}
		y={hexBounds.y * pixelsPerUnit}
		width={hexBounds.width * pixelsPerUnit}
		height={hexBounds.height * pixelsPerUnit}
		transform="scale({1 / pixelsPerUnit})"
	>
		<BoardFigure preview />
	</foreignObject>
{:else if name === 'data-structures'}
	<!-- A small binary tree. The nodes are numbered in the order of a depth-first walk. -->
	<g class="art tree-art">
		<path
			d="M-1.21 -19.38L-5.29 -15.62M-7.29 -13.05L-8.96 -9.95M-5.71 -13.05L-4.04 -9.95M1.21 -19.38L5.29 -15.62M5.71 -13.05L4.04 -9.95M7.29 -13.05L8.96 -9.95"
		/>
		<circle style="--i: 0" cx="0" cy="-20.5" r="1.3" />
		<circle style="--i: 1" cx="-6.5" cy="-14.5" r="1.3" />
		<circle style="--i: 2" cx="-9.75" cy="-8.5" r="1.3" />
		<circle style="--i: 3" cx="-3.25" cy="-8.5" r="1.3" />
		<circle style="--i: 4" cx="6.5" cy="-14.5" r="1.3" />
		<circle style="--i: 5" cx="3.25" cy="-8.5" r="1.3" />
		<circle style="--i: 6" cx="9.75" cy="-8.5" r="1.3" />
	</g>
{:else if name === 'algorithms'}
	<!-- What four algorithms cost as their input grows: constant, logarithmic, linear, quadratic. -->
	<g class="art grow-art">
		<path class="faint" d="M-11 -21.5V-8H12" />
		<path class="step" style="--i: 0" d="M-11 -9.6H12" />
		<path
			class="step"
			style="--i: 1"
			d="M-11 -9.6L-10.5 -9.88L-10 -10.12L-9 -10.5L-8 -10.81L-7 -11.07L-6 -11.29L-5 -11.49L-4 -11.66L-3 -11.82L-2 -11.96L-1 -12.09L0 -12.21L1 -12.32L2 -12.42L3 -12.52L4 -12.61L5 -12.7L6 -12.78L7 -12.86L8 -12.93L9 -13L10 -13.07L11 -13.14L12 -13.2"
		/>
		<path class="step" style="--i: 2" d="M-11 -9.6L12 -18.2" />
		<path class="step" style="--i: 3" d="M-11 -9.6Q-4.25 -9.6 2.5 -20.51" />
	</g>
{:else if name === 'neural'}
	<!-- The groups are numbered from left to right, so that a signal passes through them in turn. -->
	<g class="art net-art">
		{#each layers as layer, index (layer.x)}
			<g class="net-art__part" style:--i={index * 2}>
				{#each layer.ys as y (y)}
					<circle cx={layer.x} cy={y} r="1.3" />
				{/each}
			</g>
		{/each}
		{#each links as group, index (index)}
			<g class="net-art__part" style:--i={index * 2 + 1}>
				{#each group as link (`${link.y1},${link.y2}`)}
					<path d="M{link.x1} {link.y1}L{link.x2} {link.y2}" opacity={link.strength} />
				{/each}
			</g>
		{/each}
	</g>
{:else if name === 'convolution'}
	<!-- A small window reads the digit patch by patch, and each patch is one cell of the map. -->
	<g class="art see-art">
		<path
			class="see-art__ink"
			d="M-11.25 -20.25h1.5v1.5h-1.5zM-9.45 -20.25h1.5v1.5h-1.5zM-7.65 -20.25h1.5v1.5h-1.5zM-5.85 -20.25h1.5v1.5h-1.5zM-4.05 -20.25h1.5v1.5h-1.5zM-4.05 -18.45h1.5v1.5h-1.5zM-5.85 -16.65h1.5v1.5h-1.5zM-7.65 -14.85h1.5v1.5h-1.5zM-7.65 -13.05h1.5v1.5h-1.5zM-9.45 -11.25h1.5v1.5h-1.5zM-9.45 -9.45h1.5v1.5h-1.5z"
		/>
		<path d="M-13.2 -20.4h12.6v12.6h-12.6z" />
		<path
			class="see-art__grid"
			d="M6.1 -18.6v9M4.3 -16.8h9M7.9 -18.6v9M4.3 -15h9M9.7 -18.6v9M4.3 -13.2h9M11.5 -18.6v9M4.3 -11.4h9"
		/>
		<path d="M4.3 -18.6h9v9h-9z" />
		<g class="see-art__scan">
			<path class="faint" d="M-7.8 -20.4L4.3 -18.6M-7.8 -15L4.3 -16.8" />
			<path d="M-13.2 -20.4h5.4v5.4h-5.4z" />
			<path class="see-art__hit" d="M4.3 -18.6h1.8v1.8h-1.8z" />
		</g>
	</g>
{:else if name === 'decisions'}
	<!-- Customers who left are on the top row and those who stayed are on the bottom one. The curve
	     is the predicted chance of leaving. Everyone right of the line is predicted to leave. -->
	<g class="art dec-art">
		<path
			class="faint"
			d="M-12.5 -10.62L-11 -10.65L-10 -10.68L-9 -10.72L-8 -10.79L-7 -10.89L-6 -11.05L-5 -11.28L-4 -11.62L-3 -12.09L-2 -12.7L-1.5 -13.05L-1 -13.43L-0.5 -13.84L0 -14.25L0.5 -14.66L1 -15.07L1.5 -15.45L2 -15.8L3 -16.41L4 -16.88L5 -17.22L6 -17.45L7 -17.61L8 -17.71L9 -17.78L10 -17.82L11 -17.85L12.5 -17.88"
		/>
		<circle class="dec-art__flip" style="--flip: flip-1" cx="-3" cy="-20" r="1.1" />
		<circle class="dec-art__on dec-art__flip" style="--flip: flip-2" cx="1" cy="-20" r="1.1" />
		<circle class="dec-art__on dec-art__flip" style="--flip: flip-3" cx="3.5" cy="-20" r="1.1" />
		<circle class="dec-art__on dec-art__flip" style="--flip: flip-4" cx="6" cy="-20" r="1.1" />
		<circle class="dec-art__on" cx="8.5" cy="-20" r="1.1" />
		<circle class="dec-art__on" cx="11.5" cy="-20" r="1.1" />
		<circle cx="-11.5" cy="-8.5" r="1.1" />
		<circle cx="-9" cy="-8.5" r="1.1" />
		<circle class="dec-art__flip" style="--flip: flip-5" cx="-6.5" cy="-8.5" r="1.1" />
		<circle class="dec-art__flip" style="--flip: flip-6" cx="-4" cy="-8.5" r="1.1" />
		<circle class="dec-art__flip" style="--flip: flip-7" cx="-1.5" cy="-8.5" r="1.1" />
		<circle class="dec-art__on dec-art__flip" style="--flip: flip-8" cx="2" cy="-8.5" r="1.1" />
		<path class="dec-art__line" d="M0 -22.2V-6.6" />
	</g>
{:else if name === 'mlb'}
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
{:else if name === 'lahman'}
	<!-- A table, read row by row. -->
	<g class="art">
		<path d="M-11 -21.5H11V-7.5H-11Z" />
		<path class="faint" d="M-4 -21.5V-7.5M3.5 -21.5V-7.5" />
		<path class="step" style="--i: 0" d="M-11 -18H11" />
		<path class="step" style="--i: 1" d="M-11 -14.5H11" />
		<path class="step" style="--i: 2" d="M-11 -11H11" />
	</g>
{:else if name === 'statcast'}
	<!-- Pitches in and around the strike zone. -->
	<g class="art">
		<path d="M-6 -22H6V-7H-6Z" />
		<path class="faint" d="M-2 -22V-7M2 -22V-7M-6 -17H6M-6 -12H6" />
		<circle style="--i: 0" cx="-9.5" cy="-19.5" r="1.1" />
		<circle style="--i: 1" cx="-4" cy="-19.5" r="1.1" />
		<circle style="--i: 2" cx="0" cy="-14.5" r="1.1" />
		<circle style="--i: 3" cx="4" cy="-9.5" r="1.1" />
		<circle style="--i: 4" cx="9.5" cy="-10.5" r="1.1" />
		<circle style="--i: 5" cx="-4" cy="-9.5" r="1.1" />
		<circle style="--i: 6" cx="4" cy="-19.5" r="1.1" />
	</g>
{:else if name === 'retrosheet'}
	<!-- The field, and a runner who goes around the bases. -->
	<g class="art">
		<path d="M-9.19 -17.19L0 -8L9.19 -17.19A13 13 0 0 0 -9.19 -17.19" />
		<path class="faint" d="M4.6 -12.6L0 -17.2L-4.6 -12.6" />
		<circle style="--i: 0" cx="0" cy="-8" r="1.2" />
		<circle style="--i: 1" cx="4.6" cy="-12.6" r="1.2" />
		<circle style="--i: 2" cx="0" cy="-17.2" r="1.2" />
		<circle style="--i: 3" cx="-4.6" cy="-12.6" r="1.2" />
	</g>
{:else if name === 'fangraphs'}
	<!-- A leaderboard, from the longest bar to the shortest. -->
	<g class="art">
		<path class="faint" d="M-10.5 -22V-7" />
		<path class="step" style="--i: 0" d="M-10.5 -21H10.5V-18.6H-10.5" />
		<path class="step" style="--i: 1" d="M-10.5 -17.2H5.5V-14.8H-10.5" />
		<path class="step" style="--i: 2" d="M-10.5 -13.4H1.5V-11H-10.5" />
		<path class="step" style="--i: 3" d="M-10.5 -9.6H-4V-7.2H-10.5" />
	</g>
{:else if name === 'rockies-jobs'}
	<!-- A list of job openings, looked over one by one. -->
	<g class="art">
		<path class="faint" d="M-5.5 -20H6M-5.5 -14.5H-1M-5.5 -9H1.5" />
		<path class="step" style="--i: 0" d="M-10.5 -21.25h2.5v2.5h-2.5Z" />
		<path class="step" style="--i: 1" d="M-10.5 -15.75h2.5v2.5h-2.5Z" />
		<path class="step" style="--i: 2" d="M-10.5 -10.25h2.5v2.5h-2.5Z" />
		<path
			class="step"
			style="--i: 3"
			d="M8.5 -13.5a4 4 0 1 1-8 0a4 4 0 1 1 8 0M7.33 -10.67L11 -7"
		/>
	</g>
{:else}
	<!-- Baseball-Reference: a list of facts, checked one by one. -->
	<g class="art">
		<path class="faint" d="M-3.5 -19.5H10.5M-3.5 -14.5H7M-3.5 -9.5H10.5" />
		<path class="step" style="--i: 0" d="M-10.5 -19.5L-8.8 -17.8L-6 -21.4" />
		<path class="step" style="--i: 1" d="M-10.5 -14.5L-8.8 -12.8L-6 -16.4" />
		<path class="step" style="--i: 2" d="M-10.5 -9.5L-8.8 -7.8L-6 -11.4" />
	</g>
{/if}

<style>
	/* Line drawings, quiet at rest. Hovering the project brightens them, and while it is hovered or
	   focused they move. The baseball is styled with the rest of the design system. */
	.art {
		fill: none;
		stroke: color-mix(in srgb, var(--ink) 45%, transparent);
		stroke-width: var(--stroke);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.art circle {
		fill: transparent;
	}
	.faint {
		opacity: 0.55;
	}
	.see-art__ink {
		fill: color-mix(in srgb, var(--ink) 38%, transparent);
		stroke: none;
	}
	.see-art__grid {
		opacity: 0.35;
	}
	.see-art__scan {
		translate: 3.6px 1.8px;
	}
	.art .dec-art__on {
		fill: color-mix(in srgb, var(--ink) 38%, transparent);
	}

	@media (hover: hover) {
		:global(.work:hover) .art {
			stroke: var(--ink);
		}
		:global(.work:hover) .see-art__ink {
			fill: var(--ink);
		}
		:global(.work:hover) .see-art__scan {
			stroke: var(--accent);
		}
		:global(.work:hover) .see-art__hit {
			fill: var(--accent);
		}
		:global(.work:hover) .dec-art__on {
			fill: var(--accent);
		}
		:global(.work:hover) .dec-art__line {
			stroke: var(--accent);
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.art,
		.see-art__ink,
		.see-art__scan,
		.see-art__hit,
		.dec-art circle,
		.dec-art__line {
			transition:
				stroke var(--time-fade) ease-out,
				fill var(--time-fade) ease-out;
		}
		/* Lines light up one after the other. */
		:global(.work:is(:hover, :focus-visible)) .step {
			animation: pass 2800ms ease-out calc(var(--i) * 400ms) infinite;
		}
		/* Circles fill one after the other. */
		:global(.work:is(:hover, :focus-visible)) .art:not(.dec-art) circle {
			animation: fire 2800ms ease-out calc(var(--i) * 280ms) infinite;
		}
		/* A signal passes through the network, one layer after the other. */
		:global(.work:is(:hover, :focus-visible)) .net-art__part {
			animation: pass 2100ms ease-out calc(var(--i) * 150ms) infinite;
		}
		:global(.work:is(:hover, :focus-visible)) .net-art .net-art__part circle {
			animation: fire 2100ms ease-out calc(var(--i) * 150ms) infinite;
		}
		/* The window scans the whole digit. */
		:global(.work:is(:hover, :focus-visible)) .see-art__scan {
			animation: scan 5000ms step-end infinite;
		}
		/* The line slides, and the predictions change with it. */
		:global(.work:is(:hover, :focus-visible)) .dec-art__line {
			animation: slide 6000ms linear infinite;
		}
		:global(.work:is(:hover, :focus-visible)) .dec-art__flip {
			animation: var(--flip) 6000ms step-end infinite;
		}
	}

	@keyframes pass {
		0%,
		45%,
		100% {
			stroke: var(--ink);
		}
		14% {
			stroke: var(--accent);
		}
	}
	@keyframes fire {
		0%,
		45%,
		100% {
			fill: transparent;
		}
		14% {
			fill: var(--accent);
		}
	}
	/* Five positions across, and five rows of them. */
	@keyframes scan {
		0% {
			translate: 0 0;
		}
		4% {
			translate: 1.8px 0;
		}
		8% {
			translate: 3.6px 0;
		}
		12% {
			translate: 5.4px 0;
		}
		16% {
			translate: 7.2px 0;
		}
		20% {
			translate: 0 1.8px;
		}
		24% {
			translate: 1.8px 1.8px;
		}
		28% {
			translate: 3.6px 1.8px;
		}
		32% {
			translate: 5.4px 1.8px;
		}
		36% {
			translate: 7.2px 1.8px;
		}
		40% {
			translate: 0 3.6px;
		}
		44% {
			translate: 1.8px 3.6px;
		}
		48% {
			translate: 3.6px 3.6px;
		}
		52% {
			translate: 5.4px 3.6px;
		}
		56% {
			translate: 7.2px 3.6px;
		}
		60% {
			translate: 0 5.4px;
		}
		64% {
			translate: 1.8px 5.4px;
		}
		68% {
			translate: 3.6px 5.4px;
		}
		72% {
			translate: 5.4px 5.4px;
		}
		76% {
			translate: 7.2px 5.4px;
		}
		80% {
			translate: 0 7.2px;
		}
		84% {
			translate: 1.8px 7.2px;
		}
		88% {
			translate: 3.6px 7.2px;
		}
		92% {
			translate: 5.4px 7.2px;
		}
		96% {
			translate: 7.2px 7.2px;
		}
	}
	@keyframes slide {
		0%,
		100% {
			translate: 0 0;
		}
		25% {
			translate: -8px 0;
		}
		75% {
			translate: 8px 0;
		}
	}
	/* Each customer's prediction flips when the line passes them. These names are global because a
	   circle picks its own through --flip. */
	@keyframes -global-flip-1 {
		0%,
		40.62% {
			fill: transparent;
		}
		9.38% {
			fill: var(--accent);
		}
	}
	@keyframes -global-flip-2 {
		0%,
		96.88% {
			fill: var(--accent);
		}
		53.12% {
			fill: transparent;
		}
	}
	@keyframes -global-flip-3 {
		0%,
		89.06% {
			fill: var(--accent);
		}
		60.94% {
			fill: transparent;
		}
	}
	@keyframes -global-flip-4 {
		0%,
		81.25% {
			fill: var(--accent);
		}
		68.75% {
			fill: transparent;
		}
	}
	@keyframes -global-flip-5 {
		0%,
		29.69% {
			fill: transparent;
		}
		20.31% {
			fill: var(--accent);
		}
	}
	@keyframes -global-flip-6 {
		0%,
		37.5% {
			fill: transparent;
		}
		12.5% {
			fill: var(--accent);
		}
	}
	@keyframes -global-flip-7 {
		0%,
		45.31% {
			fill: transparent;
		}
		4.69% {
			fill: var(--accent);
		}
	}
	@keyframes -global-flip-8 {
		0%,
		93.75% {
			fill: var(--accent);
		}
		56.25% {
			fill: transparent;
		}
	}

	/* On a phone the whole cell is free for the art, so it is drawn larger and lower. */
	@media (max-width: 48rem) {
		.art {
			translate: 0 9.5px;
			scale: 1.15;
			transform-origin: 0 -14.5px;
		}
		.net-art {
			scale: 1.2;
		}
	}
</style>
