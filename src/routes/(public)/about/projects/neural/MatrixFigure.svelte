<script lang="ts">
	// The rows that are written out: which neuron of the next layer each belongs to, and the
	// activation beside it. The row in amber is the one the text follows.
	const rows = [
		{ y: 18, neuron: '0', activation: 'a0', lit: false },
		{ y: 38, neuron: '1', activation: 'a1', lit: true },
		{ y: 78, neuron: 'k', activation: 'an', lit: false }
	];

	// The dots that stand for the rows left out, one under each column.
	const dots = [22, 48, 100, 140, 184];
</script>

<div class="nf nf--matrix">
	<svg
		class="nf__svg"
		viewBox="0 0 200 96"
		role="img"
		aria-label="A grid of weights multiplied by a column of activations, plus a column of biases. One row of weights and its bias are marked in amber: they belong to one neuron."
	>
		<!-- Three pairs of brackets: around the weights, the activations and the biases. -->
		<path
			class="nf__path"
			d="M8 6H4V90H8M112 6H116V90H112M132 6H128V90H132M148 6H152V90H148M176 6H172V90H176M192 6H196V90H192"
			stroke-width="1.5"
		/>
		<text class="nf__text nf__text--ink" x="162" y="48" font-size="9">+</text>
		{#each rows as row (row.neuron)}
			<text
				class="nf__text nf__text--ink"
				class:nf__text--on={row.lit}
				x="22"
				y={row.y}
				font-size="7.5"
			>
				w{row.neuron},0
			</text>
			<text
				class="nf__text nf__text--ink"
				class:nf__text--on={row.lit}
				x="48"
				y={row.y}
				font-size="7.5"
			>
				w{row.neuron},1
			</text>
			<text class="nf__text" class:nf__text--on={row.lit} x="74" y={row.y} font-size="8">…</text>
			<text
				class="nf__text nf__text--ink"
				class:nf__text--on={row.lit}
				x="100"
				y={row.y}
				font-size="7.5"
			>
				w{row.neuron},n
			</text>
			<text class="nf__text nf__text--ink" x="140" y={row.y} font-size="7.5">{row.activation}</text>
			<text
				class="nf__text nf__text--ink"
				class:nf__text--on={row.lit}
				x="184"
				y={row.y}
				font-size="7.5"
			>
				b{row.neuron}
			</text>
		{/each}
		{#each dots as x (x)}
			<text class="nf__text" {x} y="58" font-size="8">⋮</text>
		{/each}
		<text class="nf__text" x="74" y="58" font-size="8">⋱</text>
	</svg>
</div>
