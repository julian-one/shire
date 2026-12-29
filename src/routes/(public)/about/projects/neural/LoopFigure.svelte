<script lang="ts">
	import FigureControls from '#lib/components/FigureControls.svelte';
	import Arrow from './Arrow.svelte';

	// The five steps of training, in a ring. Each is a box: where its middle is, and half its
	// width.
	const steps = [
		{ name: 'Mini-batch', x: 108, y: 14, half: 31 },
		{ name: 'Forward pass', x: 171, y: 52, half: 35 },
		{ name: 'Cost', x: 150, y: 112, half: 20 },
		{ name: 'Backprop', x: 66, y: 112, half: 26 },
		{ name: 'Step downhill', x: 45, y: 52, half: 37 }
	];

	// The arrow from each step to the next, and from the last back to the first. Each runs from
	// the edge of one box to the edge of the other.
	const arrows = [
		{ x1: 126.2, y1: 25, x2: 152.8, y2: 41 },
		{ x1: 167.2, y1: 63, x2: 153.8, y2: 101 },
		{ x1: 128, y1: 112, x2: 94, y2: 112 },
		{ x1: 62.1, y1: 101, x2: 48.9, y2: 63 },
		{ x1: 63.2, y1: 41, x2: 89.8, y2: 25 }
	];

	let running = $state(true);
	// Which step is lit.
	let now = $state(0);

	// Plays for as long as the figure is on the page. It waits while the tab is hidden, and with
	// reduced motion it starts paused.
	function play() {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			running = false;
		}
		const timer = setInterval(() => {
			if (!running || document.hidden) {
				return;
			}
			now = (now + 1) % steps.length;
		}, 1200);
		return () => {
			clearInterval(timer);
		};
	}
</script>

<div class="nf nf--loop" {@attach play}>
	<svg
		class="nf__svg"
		viewBox="0 0 216 126"
		role="img"
		aria-label="Five steps in a ring, each pointing to the next: mini-batch, forward pass, cost, backprop, step downhill, and back to mini-batch. In the middle: repeat thousands of times."
	>
		{#each arrows as arrow (arrow.x1)}
			<Arrow x1={arrow.x1} y1={arrow.y1} x2={arrow.x2} y2={arrow.y2} tone="muted" />
		{/each}
		{#each steps as step, index (step.name)}
			<rect
				class="nf__rect nf__rect--box"
				class:nf__rect--on={index === now}
				x={step.x - step.half}
				y={step.y - 9}
				width={step.half * 2}
				height="18"
				rx="4"
			/>
			<text
				class="nf__text nf__text--ink"
				class:nf__text--on={index === now}
				x={step.x}
				y={step.y}
				font-size="7.6"
			>
				{index + 1}
				{step.name}
			</text>
		{/each}
		<text class="nf__text" x="108" y="62" font-size="7.5">repeat</text>
		<text class="nf__text" x="108" y="72" font-size="7.5">thousands</text>
		<text class="nf__text" x="108" y="82" font-size="7.5">of times</text>
	</svg>
	<FigureControls bind:running>
		<span>Step {now + 1} of 5</span>
		<span>{steps[now].name}</span>
	</FigureControls>
</div>
