<script lang="ts">
	import { untrack } from 'svelte';
	import FigureControls from '#lib/components/FigureControls.svelte';

	// Where the ball starts, from 0 at the left end of the hill to 10 at the right. Each time it
	// has settled, it starts again from the next one.
	const starts = [0.7, 9.5, 4.6, 5.4, 1.6, 8.7];

	// How far down the drawing the ground is at x. The hill is a wave on a wide bowl, which gives
	// it a shallow valley on the left and a deeper one on the right.
	function groundY(x: number): number {
		const height = Math.cos((2 * Math.PI * (x - 0.2)) / 4.8) + 0.025 * (x - 7.5) * (x - 7.5);
		return 96 - (height + 1.1) * 23;
	}

	// The slope of the hill at x. It is above zero where the ground rises to the right.
	function slopeAt(x: number): number {
		const wave = -((2 * Math.PI) / 4.8) * Math.sin((2 * Math.PI * (x - 0.2)) / 4.8);
		return wave + 0.05 * (x - 7.5);
	}

	// The hill as a line through 101 points. One step along it is 20 wide in the drawing.
	const hillPoints: string[] = [];
	for (let i = 0; i <= 100; i++) {
		hillPoints.push(`${8 + i * 2},${groundY(i / 10).toFixed(1)}`);
	}
	const hill = hillPoints.join(' ');

	let running = $state(true);
	// Where the ball is, where it has been, and how many steps it has taken.
	let ball = $state(starts[0]);
	let trail: number[] = $state([]);
	let steps = $state(0);
	// Once the ball has settled, this counts the ticks it rests before it starts again.
	let rest = $state(0);
	// How many times it has started again.
	let round = 0;

	// The slope under the ball, written with a real minus sign.
	const slope = $derived(slopeAt(ball).toFixed(2).replace('-', '−'));

	// Puts the ball on the hill at x, with no steps taken.
	function start(x: number) {
		ball = x;
		trail = [];
		steps = 0;
		rest = 0;
	}

	// One tick of the clock: a step downhill, or a rest once the ball has settled.
	function tick() {
		if (rest > 0) {
			rest += 1;
			if (rest > 6) {
				round += 1;
				start(starts[round % starts.length]);
			}
			return;
		}
		// Gradient descent: the step is the slope times a small number, taken downhill.
		const move = -0.25 * slopeAt(ball);
		if (Math.abs(move) < 0.012 || steps >= 60) {
			rest = 1;
			return;
		}
		trail.push(ball);
		ball += move;
		steps += 1;
	}

	function reset() {
		round = 0;
		start(starts[0]);
	}

	// A click or a tap puts the ball on the hill there. The keyboard has no place to point at, so
	// from the keyboard the ball goes to the next start.
	function drop(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
		if (event.detail === 0) {
			round += 1;
			start(starts[round % starts.length]);
			return;
		}
		const box = event.currentTarget.getBoundingClientRect();
		// The drawing is as large as fits in its box, and sits in the middle of it.
		const scale = Math.min(box.width / 216, box.height / 112);
		const left = box.left + (box.width - 216 * scale) / 2;
		const x = (event.clientX - left) / scale;
		start(Math.max(0.2, Math.min(9.8, (x - 8) / 20)));
	}

	// Plays for as long as the figure is on the page. It waits while the tab is hidden, and with
	// reduced motion it starts paused, with the ball already settled.
	function play() {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			// Untracked, so that the ball's steps do not start this again.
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
		}, 450);
		return () => {
			clearInterval(timer);
		};
	}
</script>

<div class="nf nf--hill" {@attach play}>
	<div class="nf__stage">
		<svg
			class="nf__svg"
			viewBox="0 0 216 112"
			role="img"
			aria-label="A curve with two valleys, the right one deeper than the left. A ball rolls downhill in steps that shrink as the ground flattens, and settles in the valley nearest to where it started."
		>
			<polyline class="nf__path" points={hill} stroke-width="2" />
			<text class="nf__text" x="63" y="90.3" font-size="7.5">local minimum</text>
			<text class="nf__text" x="156" y="103.7" font-size="7.5">lowest point</text>
			{#each trail as x, index (index)}
				<circle
					class="nf__node nf__node--dot"
					cx={(8 + x * 20).toFixed(1)}
					cy={groundY(x).toFixed(1)}
					r="1.3"
				/>
			{/each}
			<!-- The ball sits on the ground, so its middle is its own radius above it. -->
			<circle
				class="nf__node nf__node--ball"
				cx={(8 + ball * 20).toFixed(1)}
				cy={(groundY(ball) - 4.2).toFixed(1)}
				r="4.2"
			/>
		</svg>
		<button class="nf__drop" type="button" aria-label="Start the ball somewhere else" onclick={drop}
		></button>
	</div>
	<FigureControls bind:running onreset={reset}>
		<span>Step {steps}</span>
		{#if rest === 0}
			<span>Slope {slope}</span>
		{:else if ball > 5}
			<span>Settled at the lowest point</span>
		{:else}
			<span>Settled in a local minimum</span>
		{/if}
	</FigureControls>
</div>
