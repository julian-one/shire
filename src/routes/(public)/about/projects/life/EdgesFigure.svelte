<script lang="ts">
	import CellGrid from './CellGrid.svelte';

	type Props = {
		// Where the amber cell is.
		place: 'middle' | 'edge' | 'corner';
	};

	let { place }: Props = $props();

	// The amber cell and its eight neighbors on a grid 8 cells wide and 6 tall.
	const places = {
		middle: {
			cell: 19,
			neighbors: [10, 11, 12, 18, 20, 26, 27, 28],
			label: 'In the middle, all eight neighbors are beside the amber cell.'
		},
		edge: {
			cell: 24,
			neighbors: [16, 17, 23, 25, 31, 32, 33, 39],
			label: 'At the left edge, three of the eight neighbors are on the far right.'
		},
		corner: {
			cell: 0,
			neighbors: [1, 7, 8, 9, 15, 40, 41, 47],
			label: 'In a corner, three neighbors are beside the amber cell and five are on the far edges.'
		}
	};

	const shown = $derived(places[place]);
</script>

<div class="lf">
	<svg class="lf__svg" viewBox="0 0 96 72" role="img" aria-label={shown.label}>
		<CellGrid cols={8} rows={6} live={shown.neighbors} fresh={[shown.cell]} />
	</svg>
</div>
