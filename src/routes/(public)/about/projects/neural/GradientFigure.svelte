<script lang="ts">
	// Six entries of the list, out of 13,002: how far down each is drawn, the weight or bias it is
	// for, and the nudge that weight or bias should get. The first two are the ones the text
	// compares.
	const entries = [
		{ y: 9, name: 'w0', nudge: 3.2, label: '3.20', compared: true },
		{ y: 21.6, name: 'w1', nudge: -0.1, label: '−0.10', compared: true },
		{ y: 34.2, name: 'w2', nudge: 0.47, label: '0.47', compared: false },
		{ y: 46.8, name: 'w3', nudge: -1.21, label: '−1.21', compared: false },
		{ y: 72, name: 'b0', nudge: 0.62, label: '0.62', compared: false },
		{ y: 97.2, name: 'b41', nudge: -0.05, label: '−0.05', compared: false }
	];
</script>

<div class="nf nf--gradient">
	<svg
		class="nf__svg"
		viewBox="0 0 200 116"
		role="img"
		aria-label="Part of the negative gradient as bars. w0 is 3.20, a long bar pointing up. w1 is −0.10, a very short bar pointing down. Then w2 at 0.47, w3 at −1.21, b0 at 0.62 and b41 at −0.05."
	>
		<line class="nf__path nf__path--muted" x1="104" y1="2" x2="104" y2="104" stroke-width="1" />
		{#each entries as entry (entry.name)}
			<g transform="translate(0 {entry.y})">
				<text
					class="nf__text nf__text--start"
					class:nf__text--ink={entry.compared}
					class:nf__text--bold={entry.compared}
					x="4"
					y="0"
					font-size="8"
				>
					{entry.name}
				</text>
				<text
					class="nf__text nf__text--end nf__text--ink"
					class:nf__text--bold={entry.compared}
					x="62"
					y="0"
					font-size="8"
				>
					{entry.label}
				</text>
				<!-- A bar is 28 long for a nudge of 1. Up is filled with amber, down is an outline. -->
				{#if entry.nudge > 0}
					<rect
						class="nf__rect nf__rect--on"
						x="104"
						y="-3.5"
						width={(entry.nudge * 28).toFixed(1)}
						height="7"
						rx="1"
					/>
				{:else}
					<rect
						class="nf__rect nf__rect--open"
						x={(104 + entry.nudge * 28).toFixed(1)}
						y="-3.5"
						width={(-entry.nudge * 28).toFixed(1)}
						height="7"
						rx="1"
					/>
				{/if}
			</g>
		{/each}
		<!-- The dots stand for the weights and biases left out. -->
		<text class="nf__text" x="12" y="59.4" font-size="8">⋮</text>
		<text class="nf__text" x="12" y="84.6" font-size="8">⋮</text>
		<text class="nf__text nf__text--end" x="98" y="111" font-size="7.5">down</text>
		<text class="nf__text nf__text--start" x="110" y="111" font-size="7.5">up</text>
	</svg>
</div>
