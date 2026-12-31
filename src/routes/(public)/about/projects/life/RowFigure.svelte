<script lang="ts">
	import CellGrid from './CellGrid.svelte';

	// A glider on a grid 6 cells wide and 3 tall. Under it are the same 18 cells as they are
	// stored, in one row. Cell 8 is the one the text looks up.
	const bytes = [0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0];
</script>

<div class="lf">
	<svg
		class="lf__svg"
		viewBox="0 0 216 92"
		role="img"
		aria-label="A glider on a grid six cells wide and three tall, and the same grid as one row of 18 bytes. The cell at column 2, row 1 is byte 8."
	>
		<CellGrid cols={6} rows={3} x={54} size={18} live={[1, 12, 13, 14]} fresh={[8]} />
		<CellGrid cols={18} rows={1} y={74} fresh={[8]} />
		<!-- Where one row of the grid ends and the next begins. -->
		<path class="lf__grid" d="M72 70v20M144 70v20" />
		{#each bytes as byte, index (index)}
			<text
				class="lf__text"
				class:lf__text--dark={index === 8}
				x={index * 12 + 6}
				y="80.4"
				font-size="8"
			>
				{byte}
			</text>
		{/each}
	</svg>
</div>
