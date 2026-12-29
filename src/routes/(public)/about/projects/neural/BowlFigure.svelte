<script lang="ts">
	import { untrack } from 'svelte';
	import FigureControls from '#lib/components/FigureControls.svelte';

	type Props = {
		// A race between two walks from the same start: a careful one and a quick, unsteady one.
		// Left out, there is one walk, straight downhill.
		race?: boolean;
	};

	let { race = false }: Props = $props();

	type Point = {
		x: number;
		y: number;
	};

	// Where a walk starts. Each time it has ended, it starts again from the next one.
	const starts: Point[] = [
		{ x: 40, y: 20 },
		{ x: 198, y: 26 },
		{ x: 58, y: 120 }
	];

	// The cost seen from above: rings of equal height around the lowest point, at 120 across and
	// 66 down. The ground is steeper from top to bottom than from side to side.
	const rings = [
		{ rx: 84, ry: 52 },
		{ rx: 67.2, ry: 41.6 },
		{ rx: 50.4, ry: 31.2 },
		{ rx: 33.6, ry: 20.8 },
		{ rx: 16.8, ry: 10.4 }
	];

	let running = $state(true);
	// Every point the careful walk has stood on, and the same for the quick walk of the race.
	let careful: Point[] = $state([starts[0]]);
	let quick: Point[] = $state([starts[0]]);
	// How many ticks the walk has taken, and once it has ended, how many it has rested.
	let ticks = $state(0);
	let rest = $state(0);
	// How many times it has started again.
	let round = 0;

	const carefulEnd = $derived(careful[careful.length - 1]);
	const quickEnd = $derived(quick[quick.length - 1]);

	// The two walks as lines through their points.
	const carefulLine = $derived.by(() => {
		let points = '';
		for (const point of careful) {
			points += `${point.x.toFixed(1)},${point.y.toFixed(1)} `;
		}
		return points;
	});
	const quickLine = $derived.by(() => {
		let points = '';
		for (const point of quick) {
			points += `${point.x.toFixed(1)},${point.y.toFixed(1)} `;
		}
		return points;
	});

	// How high the careful walk still stands: 1 on the outer ring and 0 at the lowest point.
	const cost = $derived.by(() => {
		const across = (carefulEnd.x - 120) / 84;
		const down = (carefulEnd.y - 66) / 52;
		return (across * across + down * down).toFixed(2);
	});

	const label = $derived.by(() => {
		if (race) {
			return 'Rings around a lowest point, with two paths from the same start. The dashed path takes a few straight, careful steps. The amber path zigzags in many quick steps and gets close to the middle first.';
		}
		return 'Rings of equal height around a lowest point, like a hiking map. A ball steps from the outside towards the middle, always straight downhill.';
	});

	// Puts both walks at this point, with no steps taken.
	function start(point: Point) {
		careful = [point];
		quick = [point];
		ticks = 0;
		rest = 0;
	}

	// One tick of the clock: a step, or a rest once the walk has ended.
	function tick() {
		if (rest > 0) {
			rest += 1;
			if (rest > 9) {
				round += 1;
				start(starts[round % starts.length]);
			}
			return;
		}

		// One exact step downhill for the careful walk: a part of the way to the lowest point,
		// and a larger part in the steeper direction.
		const next = {
			x: carefulEnd.x - 0.1 * (carefulEnd.x - 120),
			y: carefulEnd.y - 0.26 * (carefulEnd.y - 66)
		};

		if (!race) {
			const length = Math.hypot(next.x - carefulEnd.x, next.y - carefulEnd.y);
			if (length < 0.5 || ticks >= 40) {
				rest = 1;
				return;
			}
			careful.push(next);
			ticks += 1;
			return;
		}

		// The race: the quick walk steps on every tick, each step knocked off course by its small
		// batch. The careful walk steps on every sixth.
		quick.push({
			x: quickEnd.x - 0.1 * (quickEnd.x - 120) + (Math.random() - 0.5) * 14,
			y: quickEnd.y - 0.26 * (quickEnd.y - 66) + (Math.random() - 0.5) * 14
		});
		ticks += 1;
		if (ticks % 6 === 0) {
			careful.push(next);
		}
		if (ticks >= 30) {
			rest = 1;
		}
	}

	function reset() {
		round = 0;
		start(starts[0]);
	}

	// A click or a tap starts the walk there. The keyboard has no place to point at, so from the
	// keyboard the walk goes to the next start.
	function drop(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		if (event.detail === 0) {
			round += 1;
			start(starts[round % starts.length]);
			return;
		}
		const box = event.currentTarget.getBoundingClientRect();
		// The drawing is as large as fits in its box, and sits in the middle of it.
		const scale = Math.min(box.width / 216, box.height / 132);
		const x = (event.clientX - box.left - (box.width - 216 * scale) / 2) / scale;
		const y = (event.clientY - box.top - (box.height - 132 * scale) / 2) / scale;
		start({ x: Math.max(6, Math.min(210, x)), y: Math.max(6, Math.min(126, y)) });
	}

	// Plays for as long as the figure is on the page. It waits while the tab is hidden, and with
	// reduced motion it starts paused, with the walk already ended.
	function play() {
		// The race steps faster, because it is the quick walk that sets the pace.
		let every = 380;
		if (race) {
			every = 220;
		}
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			// Untracked, so that the steps of the walk do not start this again.
			untrack(() => {
				running = false;
				while (rest === 0) {
					tick();
				}
			});
		}
		const timer = setInterval(() => {
			if (!running || document.hidden) {
				return;
			}
			tick();
		}, every);
		return () => {
			clearInterval(timer);
		};
	}
</script>

<div class="nf nf--bowl" {@attach play}>
	<div class="nf__stage">
		<svg class="nf__svg" viewBox="0 0 216 132" role="img" aria-label={label}>
			{#each rings as ring (ring.rx)}
				<ellipse
					class="nf__path nf__path--muted"
					cx="120"
					cy="66"
					rx={ring.rx}
					ry={ring.ry}
					stroke-width="1"
					opacity="0.5"
				/>
			{/each}
			<circle class="nf__node nf__node--dot" cx="120" cy="66" r="1.4" />
			<polyline
				class="nf__path"
				class:nf__path--muted={race}
				class:nf__path--dash={race}
				points={carefulLine}
				stroke-width="1.5"
			/>
			{#each careful as point, index (index)}
				<circle
					class="nf__node nf__node--dot"
					cx={point.x.toFixed(1)}
					cy={point.y.toFixed(1)}
					r="1.3"
				/>
			{/each}
			{#if race}
				<polyline class="nf__path nf__path--on" points={quickLine} stroke-width="1.5" />
				<circle
					class="nf__node"
					cx={carefulEnd.x.toFixed(1)}
					cy={carefulEnd.y.toFixed(1)}
					r="3.6"
				/>
				<circle
					class="nf__node nf__node--ball"
					cx={quickEnd.x.toFixed(1)}
					cy={quickEnd.y.toFixed(1)}
					r="3.6"
				/>
			{:else}
				<circle
					class="nf__node nf__node--ball"
					cx={carefulEnd.x.toFixed(1)}
					cy={carefulEnd.y.toFixed(1)}
					r="4"
				/>
			{/if}
		</svg>
		<button class="nf__drop" type="button" aria-label="Start the walk somewhere else" onclick={drop}
		></button>
	</div>
	<FigureControls bind:running onreset={reset}>
		{#if race}
			<span>
				Careful: {careful.length - 1}
				{#if careful.length === 2}step{:else}steps{/if}
			</span>
			<span>
				Mini-batch: {quick.length - 1}
				{#if quick.length === 2}step{:else}steps{/if}
			</span>
		{:else}
			<span>Step {ticks}</span>
			<span>Cost {cost}</span>
		{/if}
	</FigureControls>
</div>
