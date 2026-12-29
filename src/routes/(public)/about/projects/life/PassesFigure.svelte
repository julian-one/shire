<script lang="ts">
	// The same three cells drawn three times: by the first pass, by the second, and by both.
	const drawings = [
		{ name: 'First pass', x: 0, whole: true, smaller: false },
		{ name: 'Second pass', x: 68, whole: false, smaller: true },
		{ name: 'Together', x: 136, whole: true, smaller: true }
	];

	// Where the three cells are in each drawing. A cell is 24 wide.
	const cells = [
		{ x: 0, y: 12 },
		{ x: 24, y: 12 },
		{ x: 24, y: 36 }
	];
</script>

<div class="lf">
	<svg
		class="lf__svg"
		viewBox="0 0 184 62"
		role="img"
		aria-label="Three cells as the canvas draws them: whole cells drawn faintly, smaller squares drawn solid, and the two together."
	>
		{#each drawings as drawing (drawing.name)}
			<text class="lf__text" x={drawing.x + 24} y="3" font-size="5.2">{drawing.name}</text>
			{#each cells as cell (`${cell.x},${cell.y}`)}
				{#if drawing.whole}
					<rect
						class="lf__cell lf__cell--faint"
						x={drawing.x + cell.x}
						y={cell.y}
						width="24"
						height="24"
					/>
				{/if}
				{#if drawing.smaller}
					<rect
						class="lf__cell"
						x={drawing.x + cell.x + 1.2}
						y={cell.y + 1.2}
						width="21.6"
						height="21.6"
					/>
				{/if}
			{/each}
		{/each}
	</svg>
</div>
