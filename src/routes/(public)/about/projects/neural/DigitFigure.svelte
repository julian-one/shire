<script lang="ts">
	import Five from './Five.svelte';

	type Props = {
		// What to show: one 5 with the size of its grid, three 5s by three hands, or the numbers
		// that three pixels of the first 5 hold.
		view: 'one' | 'three' | 'numbers';
	};

	let { view }: Props = $props();

	// Three pixels of the first 5 and the number each holds: bare paper, ink, and the edge of the
	// pen stroke. Each has a neuron beside the picture, this far down the drawing.
	const picked = [
		{ col: 23, row: 5, neuronY: 22, value: 0, label: '0.0' },
		{ col: 18, row: 15, neuronY: 55, value: 1, label: '1.0' },
		{ col: 19, row: 19, neuronY: 88, value: 0.48, label: '0.5' }
	];
</script>

<div class="nf nf--digit">
	{#if view === 'one'}
		<svg
			class="nf__svg"
			viewBox="0 0 128 128"
			role="img"
			aria-label="A handwritten 5 on a grid of 28 by 28 pixels."
		>
			<Five x={14} y={14} size={4} hand={0} lines />
			<text class="nf__text" x="70" y="5" font-size="8">28</text>
			<text class="nf__text" x="5" y="70" font-size="8">28</text>
		</svg>
	{:else if view === 'three'}
		<svg
			class="nf__svg"
			viewBox="0 0 216 64.4"
			role="img"
			aria-label="Three handwritten 5s on grids of 28 by 28 pixels. Each is written differently."
		>
			<Five x={0} y={0} size={2.3} hand={0} lines />
			<Five x={75.8} y={0} size={2.3} hand={1} lines />
			<Five x={151.6} y={0} size={2.3} hand={2} lines />
		</svg>
	{:else}
		<svg
			class="nf__svg"
			viewBox="0 0 166 110"
			role="img"
			aria-label="The same 5, with three pixels picked out. Each holds a number: 0.0 for empty paper, 1.0 for ink, and about 0.5 at the edge of the stroke."
		>
			<!-- Here a pixel is 3.5 wide, and the picture starts 6 down. -->
			<Five x={0} y={6} size={3.5} hand={0} lines />
			{#each picked as pixel (pixel.label)}
				<rect
					class="nf__rect nf__rect--mark"
					x={pixel.col * 3.5}
					y={6 + pixel.row * 3.5}
					width="3.5"
					height="3.5"
				/>
				<line
					class="nf__path nf__path--muted"
					x1={(pixel.col + 1) * 3.5 + 0.5}
					y1={6 + (pixel.row + 0.5) * 3.5}
					x2="121"
					y2={pixel.neuronY}
					stroke-width="1"
				/>
				<circle
					class="nf__node"
					cx="130"
					cy={pixel.neuronY}
					r="8"
					style:--activation={pixel.value}
				/>
				<text
					class="nf__text nf__text--start nf__text--ink"
					x="144"
					y={pixel.neuronY}
					font-size="9"
				>
					{pixel.label}
				</text>
			{/each}
		</svg>
	{/if}
</div>
