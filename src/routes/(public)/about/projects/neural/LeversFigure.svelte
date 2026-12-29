<script lang="ts">
	import Arrow from './Arrow.svelte';

	type Props = {
		// Which of the three levers the picture shows.
		lever: 'bias' | 'weights' | 'activations';
	};

	let { lever }: Props = $props();

	// Eight neurons of the layer before, top to bottom: how far down each is drawn, how brightly
	// it is lit, and the weight on its link to the neuron for 5.
	const neurons = [
		{ y: 12, glow: 0.9, weight: 2.1 },
		{ y: 26.3, glow: 0.1, weight: -1.3 },
		{ y: 40.6, glow: 0.55, weight: 0.8 },
		{ y: 54.9, glow: 0.95, weight: 1.9 },
		{ y: 69.2, glow: 0.05, weight: -0.6 },
		{ y: 83.5, glow: 0.5, weight: -1.8 },
		{ y: 97.8, glow: 0.2, weight: 0.4 },
		{ y: 112.1, glow: 0.85, weight: -2.4 }
	];

	const label = $derived.by(() => {
		if (lever === 'bias') {
			return 'Eight neurons joined to the neuron for 5. An amber arrow beside it points up: raise its bias.';
		}
		if (lever === 'weights') {
			return 'Eight neurons joined to the neuron for 5. The lines from the brightest neurons are thick and amber: those weights are worth changing most.';
		}
		return 'Eight neurons joined to the neuron for 5, with an arrow beside each of the eight. Neurons on solid lines, which have positive weights, should get brighter. Neurons on dashed lines should get dimmer. Longer arrows go with larger weights.';
	});
</script>

<div class="nf nf--levers">
	<svg class="nf__svg" viewBox="0 0 204 124" role="img" aria-label={label}>
		{#each neurons as neuron (neuron.y)}
			{#if lever === 'weights'}
				<!-- Thick and bright for a neuron that is lit: its weight is worth changing. -->
				<line
					class="nf__path nf__path--on"
					x1="48"
					y1={neuron.y}
					x2="164"
					y2="62"
					stroke-width={(0.6 + neuron.glow * 3.4).toFixed(1)}
					opacity={(0.3 + neuron.glow * 0.7).toFixed(1)}
				/>
			{:else}
				<line
					class="nf__path"
					class:nf__path--muted={neuron.weight < 0}
					class:nf__path--dash={neuron.weight < 0}
					x1="48"
					y1={neuron.y}
					x2="164"
					y2="62"
					stroke-width={(0.75 + Math.abs(neuron.weight) * 0.9).toFixed(1)}
				/>
			{/if}
		{/each}
		{#each neurons as neuron (neuron.y)}
			<circle class="nf__node" cx="48" cy={neuron.y} r="4.6" style:--activation={neuron.glow} />
			{#if lever === 'activations'}
				<!-- Up for a positive weight and down for a negative one, longer for a larger weight. -->
				{@const half = (2.5 + Math.abs(neuron.weight) * 3) / 2}
				{#if neuron.weight > 0}
					<Arrow x1={30} y1={neuron.y + half} x2={30} y2={neuron.y - half} tone="on" />
				{:else}
					<Arrow x1={30} y1={neuron.y - half} x2={30} y2={neuron.y + half} />
				{/if}
			{/if}
		{/each}
		<circle
			class="nf__node"
			class:nf__node--ring={lever === 'bias'}
			cx="164"
			cy="62"
			r="10.4"
			style:--activation={0.02}
		/>
		<text class="nf__text nf__text--ink nf__text--bold" x="164" y="62" font-size="9">5</text>
		{#if lever === 'bias'}
			<Arrow x1={184} y1={70} x2={184} y2={54} tone="on" />
			<text class="nf__text nf__text--on" x="194" y="62" font-size="9">b</text>
		{/if}
	</svg>
</div>
