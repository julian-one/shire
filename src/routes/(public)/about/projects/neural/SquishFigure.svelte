<script lang="ts">
	import Arrow from './Arrow.svelte';

	type Props = {
		// What to show: the number line a weighted sum can land on, the sigmoid that squishes it,
		// or the same curve moved by a bias.
		view: 'line' | 'sigmoid' | 'bias';
	};

	let { view }: Props = $props();

	// What the picture of the curve shows, in words.
	const curveLabel = $derived.by(() => {
		if (view === 'bias') {
			return 'Two sigmoid curves. The dashed one rises through 0. With a bias of −3 the solid one is the same curve moved three steps to the right, so it rises through 3.';
		}
		return 'The sigmoid curve, from −6 to 6. It turns −4 into 0.02, 0 into 0.50 and 3 into 0.95.';
	});

	// The marks along the number line, 23 apart, from −4 to 4.
	const ticks = ['−4', '−3', '−2', '−1', '0', '1', '2', '3', '4'];

	// The sigmoid from −6 to 6, as a line through 121 points. The second one has a bias of −3,
	// which moves it three steps to the right. One step across is 15.3 wide, and the curve rises
	// from 88 at the bottom to 20 at the top.
	const curves: string[] = [];
	for (const shift of [0, 3]) {
		let points = '';
		for (let n = -60; n <= 60; n++) {
			const x = 108 + n * 1.53;
			const y = 88 - 68 / (1 + Math.exp(shift - n / 10));
			points += `${x.toFixed(1)},${y.toFixed(1)} `;
		}
		curves.push(points);
	}

	// The numbers under the curve.
	const steps = [
		{ x: 16.2, label: '−6' },
		{ x: 62.1, label: '−3' },
		{ x: 108, label: '0' },
		{ x: 153.9, label: '3' },
		{ x: 199.8, label: '6' }
	];

	// Three sums, at −4, 0 and 3, and what the sigmoid makes of them.
	const marks = [
		{ x: 46.8, y: 86.8, label: '0.02', labelX: 46.8, labelY: 78.8, beside: false },
		{ x: 108, y: 54, label: '0.50', labelX: 115, labelY: 57, beside: true },
		{ x: 153.9, y: 23.2, label: '0.95', labelX: 158.9, labelY: 32.2, beside: true }
	];
</script>

<div class="nf nf--squish">
	{#if view === 'line'}
		<svg
			class="nf__svg"
			viewBox="0 0 216 64"
			role="img"
			aria-label="A number line from −4 to 4. Only the short stretch from 0 to 1 is marked in amber."
		>
			<line
				class="nf__path nf__path--muted"
				x1="9.1"
				y1="40"
				x2="206.9"
				y2="40"
				stroke-width="1.5"
			/>
			{#each ticks as tick, index (tick)}
				<line
					class="nf__path nf__path--muted"
					x1={16 + index * 23}
					y1="36"
					x2={16 + index * 23}
					y2="44"
					stroke-width="1.5"
				/>
				<text class="nf__text" x={16 + index * 23} y="54" font-size="8">{tick}</text>
			{/each}
			<line class="nf__path nf__path--on" x1="108" y1="40" x2="131" y2="40" stroke-width="5" />
			<text class="nf__text nf__text--on" x="119.5" y="24" font-size="8">0 to 1</text>
		</svg>
	{:else}
		<svg class="nf__svg" viewBox="0 0 216 104" role="img" aria-label={curveLabel}>
			<line
				class="nf__path nf__path--muted"
				x1="16.2"
				y1="88"
				x2="199.8"
				y2="88"
				stroke-width="1"
			/>
			<line
				class="nf__path nf__path--muted nf__path--dash"
				x1="16.2"
				y1="20"
				x2="199.8"
				y2="20"
				stroke-width="1"
			/>
			<line class="nf__path nf__path--muted" x1="108" y1="91" x2="108" y2="14" stroke-width="1" />
			{#each steps as step (step.label)}
				<text class="nf__text" x={step.x} y="98" font-size="8">{step.label}</text>
			{/each}
			<text class="nf__text" x="9.2" y="20" font-size="8">1</text>
			<text class="nf__text" x="9.2" y="88" font-size="8">0</text>
			{#if view === 'bias'}
				<polyline
					class="nf__path nf__path--muted nf__path--dash"
					points={curves[0]}
					stroke-width="1.5"
				/>
				<polyline class="nf__path" points={curves[1]} stroke-width="2" />
				<Arrow x1={114.1} y1={54} x2={146.3} y2={54} tone="on" />
				<circle class="nf__node nf__node--on" cx="153.9" cy="54" r="3.2" />
			{:else}
				<polyline class="nf__path" points={curves[0]} stroke-width="2" />
				{#each marks as mark (mark.label)}
					<circle class="nf__node nf__node--on" cx={mark.x} cy={mark.y} r="3.2" />
					<text
						class="nf__text nf__text--on"
						class:nf__text--start={mark.beside}
						x={mark.labelX}
						y={mark.labelY}
						font-size="8"
					>
						{mark.label}
					</text>
				{/each}
			{/if}
		</svg>
	{/if}
</div>
