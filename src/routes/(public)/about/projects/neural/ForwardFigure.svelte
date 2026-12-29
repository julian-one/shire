<script lang="ts" module>
	// Where the neurons are, top to bottom. The picture stands in for the 784 inputs, and its
	// links fan out from 16 points down its right edge.
	const inputYs = [41, 44.5, 48, 51.5, 55, 58.5, 62, 65.5, 69, 72.5, 76, 79.5, 83, 86.5, 90, 93.5];
	const hiddenYs = [
		10, 17.6, 25.2, 32.8, 40.4, 48, 55.6, 63.2, 70.8, 78.4, 86, 93.6, 101.2, 108.8, 116.4, 124
	];
	const outputYs = [13, 25.2, 37.4, 49.6, 61.8, 74, 86.2, 98.4, 110.6, 122.8];

	// Every neuron is linked to every neuron of the next layer. The links between two layers are
	// drawn as three paths: weak, medium and strong. Which one a link goes in looks random, but
	// comes out the same every time.
	const gaps = [
		{ fromX: 60, fromYs: inputYs, toX: 100, toYs: hiddenYs, seed: 11 },
		{ fromX: 100, fromYs: hiddenYs, toX: 150, toYs: hiddenYs, seed: 12 },
		{ fromX: 150, fromYs: hiddenYs, toX: 196, toYs: outputYs, seed: 13 }
	];
	const links: string[][] = [];
	for (const gap of gaps) {
		const strengths = ['', '', ''];
		let seed = gap.seed;
		for (const fromY of gap.fromYs) {
			for (const toY of gap.toYs) {
				seed = (seed * 1664525 + 1013904223) % 4294967296;
				const strength = Math.floor((seed / 4294967296) * 3);
				strengths[strength] += `M${gap.fromX} ${fromY}L${gap.toX} ${toY}`;
			}
		}
		links.push(strengths);
	}

	// How brightly each hidden neuron lights up for each of the three pictures: the first hidden
	// layer, then the second. Made up, like the strengths of the links.
	const glows: number[][][] = [];
	for (let picture = 0; picture < 3; picture++) {
		const layers: number[][] = [];
		for (let layer = 0; layer < 2; layer++) {
			const neurons: number[] = [];
			let seed = 50 + layer * 10 + picture;
			for (let neuron = 0; neuron < 16; neuron++) {
				seed = (seed * 1664525 + 1013904223) % 4294967296;
				const glow = seed / 4294967296;
				// Squared, so that most neurons stay dim and a few light up.
				neurons.push(Math.round(glow * glow * 10) / 10);
			}
			layers.push(neurons);
		}
		glows.push(layers);
	}

	// What a trained network might answer for each of the three pictures, one number for each
	// digit. The first row is the one in the text.
	const answers = [
		[0.02, 0.01, 0.43, 0.05, 0.25, 0.91, 0.03, 0.01, 0.08, 0.02],
		[0.04, 0.02, 0.11, 0.31, 0.06, 0.87, 0.12, 0.01, 0.09, 0.03],
		[0.03, 0.01, 0.09, 0.07, 0.02, 0.78, 0.18, 0.02, 0.36, 0.05]
	];
</script>

<script lang="ts">
	import FigureControls from '#lib/components/FigureControls.svelte';
	import Five from './Five.svelte';

	type Props = {
		// A still picture of the first 5, with every layer lit and three of the answers written
		// out. Left out, the figure plays: one picture after another lights the layers in turn.
		still?: boolean;
	};

	let { still = false }: Props = $props();

	let running = $state(true);
	// Which of the three pictures is going in, and how far it has got: at 0 only the picture is
	// lit, 1 to 3 light a layer each, and 4 and 5 hold the answer.
	let picture = $state(0);
	let step = $state(0);

	// How many layers are lit.
	const lit = $derived.by(() => {
		if (still) {
			return 3;
		}
		return Math.min(step, 3);
	});

	// Which gap between two layers the signal is crossing: 0, 1 or 2. Any other number is none.
	const crossing = $derived.by(() => {
		if (still) {
			return -1;
		}
		return step - 1;
	});

	// The still picture is wider, to make room for the answers written beside the outputs.
	const width = $derived.by(() => {
		if (still) {
			return 240;
		}
		return 216;
	});

	// Plays for as long as the figure is on the page. It waits while the tab is hidden, and with
	// reduced motion it starts paused, holding an answer.
	function play() {
		if (still) {
			return;
		}
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			running = false;
			step = 4;
		}
		const timer = setInterval(() => {
			if (!running || document.hidden) {
				return;
			}
			step += 1;
			if (step > 5) {
				step = 0;
				picture = (picture + 1) % 3;
			}
		}, 800);
		return () => {
			clearInterval(timer);
		};
	}
</script>

<div class="nf nf--forward" {@attach play}>
	<svg
		class="nf__svg"
		viewBox="0 0 {width} 134"
		role="img"
		aria-label="A handwritten 5 on the left feeds a network of two hidden layers. Of the ten output neurons, the one for 5 lights up brightest."
	>
		{#each links as strengths, gap (gap)}
			{#if gap === crossing}
				<path class="nf__path nf__path--on" d={strengths[0]} stroke-width="1" opacity="0.25" />
				<path class="nf__path nf__path--on" d={strengths[1]} stroke-width="1" opacity="0.5" />
				<path class="nf__path nf__path--on" d={strengths[2]} stroke-width="1" opacity="0.85" />
			{:else}
				<path class="nf__path" d={strengths[0]} stroke-width="1" opacity="0.12" />
				<path class="nf__path" d={strengths[1]} stroke-width="1" opacity="0.26" />
				<path class="nf__path" d={strengths[2]} stroke-width="1" opacity="0.5" />
			{/if}
		{/each}
		<Five x={4} y={39} size={2} hand={picture} />
		{#each hiddenYs as y, neuron (neuron)}
			{#if lit >= 1}
				<circle
					class="nf__node"
					cx="100"
					cy={y}
					r="2.6"
					style:--activation={glows[picture][0][neuron]}
				/>
			{:else}
				<circle class="nf__node" cx="100" cy={y} r="2.6" />
			{/if}
			{#if lit >= 2}
				<circle
					class="nf__node"
					cx="150"
					cy={y}
					r="2.6"
					style:--activation={glows[picture][1][neuron]}
				/>
			{:else}
				<circle class="nf__node" cx="150" cy={y} r="2.6" />
			{/if}
		{/each}
		{#each outputYs as y, digit (digit)}
			{#if lit >= 3}
				<circle
					class="nf__node"
					class:nf__node--on={digit === 5}
					cx="196"
					cy={y}
					r="4.4"
					style:--activation={answers[picture][digit]}
				/>
				<text class="nf__text" class:nf__text--on={digit === 5} x="209" {y} font-size="8.5">
					{digit}
				</text>
			{:else}
				<circle class="nf__node" cx="196" cy={y} r="4.4" />
				<text class="nf__text" x="209" {y} font-size="8.5">{digit}</text>
			{/if}
			{#if still && (digit === 2 || digit === 4 || digit === 5)}
				<text
					class="nf__text nf__text--start nf__text--ink"
					class:nf__text--on={digit === 5}
					x="217"
					{y}
					font-size="8.5"
				>
					{answers[0][digit].toFixed(2)}
				</text>
			{/if}
		{/each}
	</svg>
	{#if !still}
		<FigureControls bind:running>
			<span>Picture {picture + 1} of 3</span>
			{#if step >= 3}
				<span>Answer: 5</span>
			{:else}
				<span>Layer {step + 1} of 4</span>
			{/if}
		</FigureControls>
	{/if}
</div>
