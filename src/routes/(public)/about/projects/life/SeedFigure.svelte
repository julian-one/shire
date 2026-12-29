<script lang="ts">
	import CellGrid from './CellGrid.svelte';

	// The 37 cells that came alive in 40 tries, on a grid 24 cells wide and 14 tall.
	const live = [
		50, 52, 68, 69, 70, 71, 93, 96, 98, 100, 118, 119, 121, 122, 139, 143, 144, 145, 165, 168, 169,
		170, 171, 190, 193, 211, 212, 218, 219, 243, 244, 259, 260, 261, 264, 267, 283
	];
</script>

<div class="lf">
	<svg
		class="lf__svg"
		viewBox="0 0 288 168"
		role="img"
		aria-label="A grid of 24 by 14 cells. 37 live cells lie in a shaded region that is split between the left and right edges."
	>
		<!-- The region they can land in: 10 by 10 cells, half at each edge. -->
		<rect class="lf__cell lf__cell--region" x="0" y="24" width="60" height="120" />
		<rect class="lf__cell lf__cell--region" x="228" y="24" width="60" height="120" />
		<CellGrid cols={24} rows={14} {live} />
	</svg>
</div>
