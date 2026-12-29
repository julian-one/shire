<script lang="ts">
	import Arrow from './Arrow.svelte';

	type Props = {
		// What the network says about a picture of a 5, one number for each digit.
		outputs: number[];
		// Draws each output as a dot with an arrow to where it should be. Left out, they are bars.
		wishes?: boolean;
	};

	let { outputs, wishes = false }: Props = $props();

	// How far down each digit's row is drawn.
	const rowYs = [8, 20.6, 33.2, 45.8, 58.4, 71, 83.6, 96.2, 108.8, 121.4];

	// The network's answer: the digit with the highest output.
	const answer = $derived(outputs.indexOf(Math.max(...outputs)));

	// The outputs written out, for the description of the bars.
	const written = $derived.by(() => {
		const numbers: string[] = [];
		for (const output of outputs) {
			numbers.push(output.toFixed(2));
		}
		return numbers.join(', ');
	});
</script>

<!-- An output of 0 is drawn at 26 across and an output of 1 at 156, so 130 apart. -->
<div class="nf nf--outputs">
	{#if wishes}
		<svg
			class="nf__svg"
			viewBox="0 0 190 140"
			role="img"
			aria-label="The ten outputs as dots between 0 and 1, each with an arrow to where it should be: up to 1 for the 5, and down to 0 for every other digit. The further off an output is, the longer its arrow."
		>
			<text class="nf__text" x="26" y="5" font-size="8">0</text>
			<text class="nf__text" x="156" y="5" font-size="8">1</text>
			{#each outputs as output, digit (digit)}
				<g transform="translate(0 {rowYs[digit] + 10})">
					<text
						class="nf__text nf__text--ink"
						class:nf__text--on={digit === 5}
						x="10"
						y="0"
						font-size="8"
					>
						{digit}
					</text>
					<text
						class="nf__text nf__text--start nf__text--ink"
						class:nf__text--on={digit === 5}
						x="164"
						y="0"
						font-size="8"
					>
						{output.toFixed(2)}
					</text>
					<line
						class="nf__path nf__path--muted"
						x1="26"
						y1="0"
						x2="156"
						y2="0"
						stroke-width="1"
						opacity="0.4"
					/>
					{#if digit === 5}
						<Arrow x1={26 + output * 130} y1={0} x2={156} y2={0} tone="on" />
					{:else}
						<Arrow x1={26 + output * 130} y1={0} x2={26} y2={0} />
					{/if}
					<circle
						class="nf__node"
						class:nf__node--on={digit === 5}
						cx={(26 + output * 130).toFixed(1)}
						cy="0"
						r="2.6"
						style:--activation={1}
					/>
				</g>
			{/each}
		</svg>
	{:else}
		<svg
			class="nf__svg"
			viewBox="0 0 190 130"
			role="img"
			aria-label="The ten outputs of the untrained network as bars, for the digits 0 to 9: {written}. The largest is the {answer}."
		>
			{#each outputs as output, digit (digit)}
				<g transform="translate(0 {rowYs[digit]})">
					<text
						class="nf__text nf__text--ink"
						class:nf__text--on={digit === answer}
						x="10"
						y="0"
						font-size="8"
					>
						{digit}
					</text>
					<text
						class="nf__text nf__text--start nf__text--ink"
						class:nf__text--on={digit === answer}
						x="164"
						y="0"
						font-size="8"
					>
						{output.toFixed(2)}
					</text>
					<rect class="nf__rect nf__rect--track" x="26" y="-3.5" width="130" height="7" rx="1" />
					<rect
						class="nf__rect"
						class:nf__rect--on={digit === answer}
						x="26"
						y="-3.5"
						width={Math.max(1, output * 130).toFixed(1)}
						height="7"
						rx="1"
					/>
				</g>
			{/each}
		</svg>
	{/if}
</div>
