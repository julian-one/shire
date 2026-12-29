<svelte:options namespace="svg" />

<script lang="ts" module>
	// A handwritten 5 is three pen strokes on a grid of 28 by 28: the bar across the top, the stem
	// down from it, and the bowl. Each stroke is the points the pen passes through.
	const strokes = [
		[
			[19, 6],
			[11.2, 6.4]
		],
		[
			[11.2, 6.4],
			[10.6, 13]
		],
		[
			[10.6, 13],
			[12.6, 12.1],
			[15, 12.2],
			[17.2, 13.5],
			[18.5, 15.9],
			[18.4, 18.6],
			[16.8, 20.8],
			[14.2, 22],
			[11.6, 21.9],
			[9.4, 20.8]
		]
	];

	// Three hands write it differently: wider or taller, slanted, with a thinner or a thicker pen.
	const hands = [
		{ wide: 1, tall: 1, slant: 0, pen: 1 },
		{ wide: 0.9, tall: 1.05, slant: 0.3, pen: 0.8 },
		{ wide: 1.25, tall: 0.82, slant: -0.12, pen: 1.25 }
	];

	// One lit pixel: where it is on the grid, and how bright it is, from 0 to 1.
	type Pixel = {
		col: number;
		row: number;
		brightness: number;
	};

	// The lit pixels of the 5 each hand writes. A pixel is brighter the closer it is to the pen.
	const fives: Pixel[][] = [];
	for (const hand of hands) {
		// The strokes as this hand writes them, in straight pieces from one point to the next.
		const pieces: number[][] = [];
		for (const stroke of strokes) {
			for (let i = 1; i < stroke.length; i++) {
				const from = stroke[i - 1];
				const to = stroke[i];
				pieces.push([
					14 + (from[0] - 14) * hand.wide + (14 - from[1]) * hand.slant,
					14 + (from[1] - 14) * hand.tall,
					14 + (to[0] - 14) * hand.wide + (14 - to[1]) * hand.slant,
					14 + (to[1] - 14) * hand.tall
				]);
			}
		}

		const pixels: Pixel[] = [];
		for (let row = 0; row < 28; row++) {
			for (let col = 0; col < 28; col++) {
				// The middle of this pixel, and how far it is from the nearest piece.
				const x = col + 0.5;
				const y = row + 0.5;
				let nearest = 99;
				for (const [fromX, fromY, toX, toY] of pieces) {
					const dx = toX - fromX;
					const dy = toY - fromY;
					// How far along the piece its nearest point is: 0 at one end and 1 at the other.
					const along = ((x - fromX) * dx + (y - fromY) * dy) / (dx * dx + dy * dy);
					const t = Math.max(0, Math.min(1, along));
					const gapX = x - fromX - t * dx;
					const gapY = y - fromY - t * dy;
					nearest = Math.min(nearest, Math.sqrt(gapX * gapX + gapY * gapY));
				}
				const ink = Math.max(0, Math.min(1, hand.pen + 0.9 - nearest));
				const brightness = Math.round(ink * 100) / 100;
				if (brightness > 0) {
					pixels.push({ col, row, brightness });
				}
			}
		}
		fives.push(pixels);
	}

	// The lines between the pixels, as one path: at each step one line down and one line across.
	const gridSteps: string[] = [];
	for (let n = 0; n <= 28; n++) {
		gridSteps.push(`M${n} 0V28M0 ${n}H28`);
	}
	const gridLines = gridSteps.join('');
</script>

<script lang="ts">
	type Props = {
		// The top left corner of the picture and the size of one pixel, in the units of the drawing.
		x: number;
		y: number;
		size: number;
		// Which of the three hands wrote it: 0, 1 or 2.
		hand: number;
		// Draws the lines between the pixels. Left out, only the edge of the picture is drawn.
		lines?: boolean;
	};

	let { x, y, size, hand, lines = false }: Props = $props();
</script>

<g transform="translate({x} {y}) scale({size})">
	{#if lines}
		<path class="nf__grid" d={gridLines} />
	{:else}
		<path class="nf__grid" d="M0 0H28V28H0Z" />
	{/if}
	<!-- A pixel is a little smaller than its square, so the lines between the pixels show. -->
	<g transform="translate(0.07 0.07)">
		{#each fives[hand] as pixel (`${pixel.col},${pixel.row}`)}
			<rect
				class="nf__rect"
				x={pixel.col}
				y={pixel.row}
				width="0.86"
				height="0.86"
				opacity={pixel.brightness}
			/>
		{/each}
	</g>
</g>
