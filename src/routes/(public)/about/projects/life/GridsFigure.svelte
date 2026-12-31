<script lang="ts">
	import CellGrid from './CellGrid.svelte';

	type Props = {
		// Counting in the current grid, writing the other one, or after the two are swapped.
		stage: 'read' | 'write' | 'swap';
	};

	let { stage }: Props = $props();

	const labels = {
		read: 'Two grids. The current one holds three cells in a row, and the next one is empty.',
		write: 'The next grid now holds three cells in a column. The current one has not changed.',
		swap: 'The two grids have swapped names. The column is current, and the row is what was there before.'
	};
</script>

<div class="lf">
	<svg class="lf__svg" viewBox="0 0 136 73" role="img" aria-label={labels[stage]}>
		{#if stage === 'swap'}
			<text class="lf__text" x="30" y="4" font-size="5.4">Before</text>
			<text class="lf__text lf__text--on" x="106" y="4" font-size="5.4">Current</text>
		{:else}
			<text class="lf__text" x="30" y="4" font-size="5.4">Current</text>
			<text class="lf__text" x="106" y="4" font-size="5.4">Next</text>
		{/if}
		<CellGrid cols={5} rows={5} y={12} live={[11, 12, 13]} />
		{#if stage === 'read'}
			<CellGrid cols={5} rows={5} x={76} y={12} />
		{:else}
			<CellGrid cols={5} rows={5} x={76} y={12} live={[12]} fresh={[7, 17]} />
		{/if}
	</svg>
</div>
