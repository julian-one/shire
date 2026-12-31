<script lang="ts">
	import CellGrid from './CellGrid.svelte';

	type Props = {
		// Which of the four rules to show.
		rule: 'few' | 'right' | 'many' | 'birth';
	};

	let { rule }: Props = $props();

	// Both grids are 3 by 3, and the rule is about the cell in the middle, number 4. For each rule:
	// its live neighbors, and whether the middle is alive now and next.
	const rules = {
		few: {
			neighbors: [3],
			aliveNow: true,
			aliveNext: false,
			label: 'One live neighbor. The cell in the middle dies.'
		},
		right: {
			neighbors: [0, 5],
			aliveNow: true,
			aliveNext: true,
			label: 'Two live neighbors. The cell in the middle lives on.'
		},
		many: {
			neighbors: [0, 2, 6, 8],
			aliveNow: true,
			aliveNext: false,
			label: 'Four live neighbors. The cell in the middle dies.'
		},
		birth: {
			neighbors: [0, 2, 7],
			aliveNow: false,
			aliveNext: true,
			label: 'Three live neighbors. The empty cell in the middle comes to life.'
		}
	};

	const shown = $derived(rules[rule]);
	const liveNow = $derived(shown.aliveNow ? [...shown.neighbors, 4] : shown.neighbors);
	const middleNext = $derived(shown.aliveNext ? [4] : []);
</script>

<div class="lf">
	<svg class="lf__svg" viewBox="0 0 92 45" role="img" aria-label={shown.label}>
		<text class="lf__text" x="18" y="2.5" font-size="3.6">Now</text>
		<text class="lf__text" x="74" y="2.5" font-size="3.6">Next</text>
		<CellGrid cols={3} rows={3} y={8} live={liveNow} />
		<text
			class="lf__text"
			class:lf__text--dark={shown.aliveNow}
			class:lf__text--on={!shown.aliveNow}
			x="18"
			y="26"
			font-size="5"
		>
			{shown.neighbors.length}
		</text>
		<text class="lf__text" x="46" y="26" font-size="7">→</text>
		<!-- The neighbors are only outlines here, because the picture does not say what they do. -->
		{#if shown.aliveNow}
			<CellGrid cols={3} rows={3} x={56} y={8} ghosts={shown.neighbors} live={middleNext} />
		{:else}
			<CellGrid cols={3} rows={3} x={56} y={8} ghosts={shown.neighbors} fresh={middleNext} />
		{/if}
	</svg>
</div>
