<script lang="ts">
	// Where the neurons are, top to bottom. Only 15 of the 784 inputs are drawn, with a gap in the
	// middle for the dots that stand for the rest.
	const inputYs = [
		10, 17.6, 25.2, 32.8, 40.4, 48, 55.6, 63.2, 78.4, 86, 93.6, 101.2, 108.8, 116.4, 124
	];
	const hiddenYs = [
		10, 17.6, 25.2, 32.8, 40.4, 48, 55.6, 63.2, 70.8, 78.4, 86, 93.6, 101.2, 108.8, 116.4, 124
	];
	const outputYs = [13, 25.2, 37.4, 49.6, 61.8, 74, 86.2, 98.4, 110.6, 122.8];

	// Every neuron is linked to every neuron of the next layer. The links between two layers are
	// drawn as three paths: weak, medium and strong. Which one a link goes in looks random, but
	// comes out the same every time.
	const gaps = [
		{ fromX: 30, fromYs: inputYs, toX: 100, toYs: hiddenYs, seed: 11 },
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
</script>

<div class="nf nf--layers">
	<svg
		class="nf__svg"
		viewBox="0 0 216 146"
		role="img"
		aria-label="A network in four layers: 784 input neurons, two hidden layers of 16, and 10 output neurons labeled 0 to 9. Every neuron is linked to every neuron in the next layer."
	>
		{#each links as strengths, gap (gap)}
			<path class="nf__path" d={strengths[0]} stroke-width="1" opacity="0.12" />
			<path class="nf__path" d={strengths[1]} stroke-width="1" opacity="0.26" />
			<path class="nf__path" d={strengths[2]} stroke-width="1" opacity="0.5" />
		{/each}
		{#each inputYs as y (y)}
			<circle class="nf__node" cx="30" cy={y} r="2.6" />
		{/each}
		<text class="nf__text" x="30" y="70.8" font-size="8">⋮</text>
		{#each hiddenYs as y (y)}
			<circle class="nf__node" cx="100" cy={y} r="2.6" />
			<circle class="nf__node" cx="150" cy={y} r="2.6" />
		{/each}
		{#each outputYs as y, digit (digit)}
			<circle class="nf__node" cx="196" cy={y} r="4.4" />
			<text class="nf__text" x="209" {y} font-size="8.5">{digit}</text>
		{/each}
		<text class="nf__text nf__text--ink" x="30" y="139" font-size="8">784</text>
		<text class="nf__text nf__text--ink" x="100" y="139" font-size="8">16</text>
		<text class="nf__text nf__text--ink" x="150" y="139" font-size="8">16</text>
		<text class="nf__text nf__text--ink" x="196" y="139" font-size="8">10</text>
	</svg>
</div>
