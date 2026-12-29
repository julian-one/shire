<svelte:options namespace="svg" />

<script lang="ts">
	type Props = {
		cols: number;
		rows: number;
		// Where the top left corner is, and how wide a cell is, in the units of the drawing.
		x?: number;
		y?: number;
		size?: number;
		// Which cells to draw. Each is a number, counted along every row in turn from 0 at the top
		// left, the way the package stores them. Fresh cells are amber and ghosts are outlines.
		live?: number[];
		fresh?: number[];
		ghosts?: number[];
	};

	let { cols, rows, x = 0, y = 0, size = 12, live = [], fresh = [], ghosts = [] }: Props = $props();

	const lines = $derived.by(() => {
		let path = '';
		for (let col = 0; col <= cols; col++) {
			path += `M${x + col * size} ${y}v${rows * size}`;
		}
		for (let row = 0; row <= rows; row++) {
			path += `M${x} ${y + row * size}h${cols * size}`;
		}
		return path;
	});

	// A cell is a square set in from the lines around it, with corners only a hair round.
	const inset = $derived(size / 12);
	const side = $derived(size - inset * 2);
</script>

<path class="lf__grid" d={lines} />
{#each ghosts as cell (cell)}
	<rect
		class="lf__cell lf__cell--ghost"
		x={x + (cell % cols) * size + inset}
		y={y + Math.floor(cell / cols) * size + inset}
		width={side}
		height={side}
		rx={inset}
	/>
{/each}
{#each live as cell (cell)}
	<rect
		class="lf__cell"
		x={x + (cell % cols) * size + inset}
		y={y + Math.floor(cell / cols) * size + inset}
		width={side}
		height={side}
		rx={inset}
	/>
{/each}
{#each fresh as cell (cell)}
	<rect
		class="lf__cell lf__cell--new"
		x={x + (cell % cols) * size + inset}
		y={y + Math.floor(cell / cols) * size + inset}
		width={side}
		height={side}
		rx={inset}
	/>
{/each}
