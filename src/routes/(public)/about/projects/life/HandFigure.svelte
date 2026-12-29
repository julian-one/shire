<script lang="ts">
	import CellGrid from './CellGrid.svelte';

	type Props = {
		// Three cells in a row, how many live neighbors every cell has, or one generation later.
		view: 'now' | 'count' | 'next';
	};

	let { view }: Props = $props();

	// The live neighbors of every cell, row by row, when the middle three of the grid are alive.
	const neighborCounts = [
		0, 0, 0, 0, 0, 1, 2, 3, 2, 1, 1, 1, 2, 1, 1, 1, 2, 3, 2, 1, 0, 0, 0, 0, 0
	];
</script>

<div class="lf">
	{#if view === 'now'}
		<svg
			class="lf__svg"
			viewBox="0 0 60 60"
			role="img"
			aria-label="Three live cells in a row, on a grid of five by five."
		>
			<CellGrid cols={5} rows={5} live={[11, 12, 13]} />
		</svg>
	{:else if view === 'count'}
		<svg
			class="lf__svg"
			viewBox="0 0 60 60"
			role="img"
			aria-label="The same grid with the number of live neighbors written in every cell. The cells above and below the middle of the row have three."
		>
			<CellGrid cols={5} rows={5} ghosts={[11, 12, 13]} />
			{#each neighborCounts as count, index (index)}
				<text
					class="lf__text"
					class:lf__text--on={count === 3}
					x={(index % 5) * 12 + 6}
					y={Math.floor(index / 5) * 12 + 6}
					font-size="4.6"
				>
					{count}
				</text>
			{/each}
		</svg>
	{:else}
		<svg
			class="lf__svg"
			viewBox="0 0 60 60"
			role="img"
			aria-label="Three live cells in a column. The top and bottom ones are new."
		>
			<CellGrid cols={5} rows={5} live={[12]} fresh={[7, 17]} />
		</svg>
	{/if}
</div>
