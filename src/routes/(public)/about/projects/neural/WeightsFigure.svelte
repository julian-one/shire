<script lang="ts">
	// Six neurons of the layer before, top to bottom: how far down each is drawn, how brightly it
	// is lit, and the weight on its link to the one neuron of the next layer.
	const inputs = [
		{ y: 12, glow: 0.8, weight: 2.07, label: '2.07' },
		{ y: 27, glow: 0.2, weight: 1.27, label: '1.27' },
		{ y: 42, glow: 0.6, weight: -1.48, label: '−1.48' },
		{ y: 57, glow: 0.9, weight: 3.64, label: '3.64' },
		{ y: 72, glow: 0.4, weight: -2.83, label: '−2.83' },
		{ y: 87, glow: 0.1, weight: -0.12, label: '−0.12' }
	];
</script>

<div class="nf nf--weights">
	<svg
		class="nf__svg"
		viewBox="0 0 176 108"
		role="img"
		aria-label="Six neurons, a0 to a5, each joined to one neuron in the next layer. The weights on the lines are 2.07, 1.27, −1.48, 3.64, −2.83 and −0.12. Thicker lines are larger weights and dashed lines are negative."
	>
		<!-- A line is thicker the larger its weight, whichever way the weight points. -->
		{#each inputs as input (input.y)}
			<line
				class="nf__path"
				class:nf__path--muted={input.weight < 0}
				class:nf__path--dash={input.weight < 0}
				x1="36"
				y1={input.y}
				x2="156"
				y2="49.5"
				stroke-width={(0.75 + Math.abs(input.weight) * 0.9).toFixed(1)}
			/>
		{/each}
		{#each inputs as input, index (input.y)}
			<circle class="nf__node" cx="36" cy={input.y} r="4.4" style:--activation={input.glow} />
			<text class="nf__text nf__text--end" x="22" y={input.y} font-size="8">a{index}</text>
			<!-- The weight is written on its line, a fifth of the way along. -->
			<text
				class="nf__text nf__text--ink nf__text--halo"
				x="61.2"
				y={(input.y + (49.5 - input.y) * 0.21).toFixed(1)}
				font-size="7.5"
			>
				{input.label}
			</text>
		{/each}
		<text class="nf__text" x="36" y="101" font-size="8">⋮</text>
		<circle class="nf__node" cx="156" cy="49.5" r="10" />
	</svg>
</div>
