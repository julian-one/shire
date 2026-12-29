<script lang="ts">
	import CellGrid from './CellGrid.svelte';

	type Props = {
		// Which of the first three frames to show.
		frame: 'first' | 'second' | 'third';
	};

	let { frame }: Props = $props();

	// What each frame shows on a grid 24 cells wide and 14 tall: the cells that were alive before,
	// and those just born.
	const frames = {
		first: {
			live: [],
			fresh: [],
			label: 'An empty grid.'
		},
		second: {
			live: [68, 69, 70, 96, 98, 118, 119, 122, 218, 219, 244, 259, 260, 267, 283],
			fresh: [45, 46, 72, 73, 92, 99, 123, 147, 166, 188, 189, 191, 192, 220, 237, 268],
			label: 'The same grid with 31 live cells near its left and right edges.'
		},
		third: {
			live: [
				46, 49, 68, 70, 92, 96, 99, 119, 146, 147, 166, 189, 191, 219, 220, 259, 260, 267, 268, 283
			],
			fresh: [44, 48, 71, 124, 142, 165, 190, 195, 212, 213, 214, 236, 242, 245, 284],
			label: 'The same grid with 35 live cells.'
		}
	};

	const shown = $derived(frames[frame]);
</script>

<div class="lf">
	<svg class="lf__svg" viewBox="0 0 288 168" role="img" aria-label={shown.label}>
		<CellGrid cols={24} rows={14} live={shown.live} fresh={shown.fresh} />
	</svg>
</div>
