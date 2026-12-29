<svelte:options namespace="svg" />

<script lang="ts">
	type Props = {
		// Where the arrow starts and where its tip is, in the units of the drawing.
		x1: number;
		y1: number;
		x2: number;
		y2: number;
		// Amber or gray. Left out, the arrow is drawn in ink.
		tone?: 'on' | 'muted';
	};

	let { x1, y1, x2, y2, tone }: Props = $props();

	// The arrow as two paths: its line, and its head, a small triangle at the tip.
	const paths = $derived.by(() => {
		const length = Math.hypot(x2 - x1, y2 - y1);
		// One unit along the arrow.
		const stepX = (x2 - x1) / length;
		const stepY = (y2 - y1) / length;
		// A short arrow gets a smaller head.
		const head = Math.min(4, length * 0.7);
		// The line stops inside the head, so that the tip stays sharp.
		const lineX = x2 - stepX * head * 0.6;
		const lineY = y2 - stepY * head * 0.6;
		// The back of the head, and how far its two corners stand out to the sides.
		const backX = x2 - stepX * head;
		const backY = y2 - stepY * head;
		const sideX = stepY * head * 0.45;
		const sideY = stepX * head * 0.45;

		const line = `M${x1.toFixed(1)} ${y1.toFixed(1)}L${lineX.toFixed(1)} ${lineY.toFixed(1)}`;
		const tip = `M${x2.toFixed(1)} ${y2.toFixed(1)}`;
		const left = `L${(backX - sideX).toFixed(1)} ${(backY + sideY).toFixed(1)}`;
		const right = `L${(backX + sideX).toFixed(1)} ${(backY - sideY).toFixed(1)}`;
		return { line, head: `${tip}${left}${right}Z` };
	});
</script>

<path
	class="nf__path"
	class:nf__path--on={tone === 'on'}
	class:nf__path--muted={tone === 'muted'}
	d={paths.line}
	stroke-width="1.5"
/>
<path
	class="nf__path nf__path--fill"
	class:nf__path--on={tone === 'on'}
	class:nf__path--muted={tone === 'muted'}
	d={paths.head}
/>
