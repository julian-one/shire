<script lang="ts">
	import Arrow from './Arrow.svelte';

	// A picture of static: 784 pixels, row by row, each as bright as a number that looks random
	// but comes out the same every time.
	const pixels: number[] = [];
	let seed = 5;
	for (let i = 0; i < 784; i++) {
		seed = (seed * 1664525 + 1013904223) % 4294967296;
		pixels.push(Math.round((seed / 4294967296) * 10) / 10);
	}
</script>

<div class="nf nf--static">
	<svg
		class="nf__svg"
		viewBox="0 0 176 98"
		role="img"
		aria-label="A square of random static goes in. The network answers 5."
	>
		<!-- The picture is 28 pixels each way. Here a pixel is 3.2 wide. -->
		<g transform="translate(4 4) scale(3.2)">
			<path class="nf__grid" d="M0 0H28V28H0Z" />
			<g transform="translate(0.07 0.07)">
				{#each pixels as brightness, index (index)}
					<rect
						class="nf__rect"
						x={index % 28}
						y={Math.floor(index / 28)}
						width="0.86"
						height="0.86"
						opacity={brightness}
					/>
				{/each}
			</g>
		</g>
		<Arrow x1={104} y1={48.8} x2={136} y2={48.8} tone="muted" />
		<circle class="nf__node nf__node--on" cx="160" cy="48.8" r="11" />
		<text class="nf__text nf__text--dark" x="160" y="48.8" font-size="10">5</text>
	</svg>
</div>
