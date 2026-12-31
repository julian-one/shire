<script lang="ts">
	import { resolve } from '$app/paths';
	import '../lessons.css';
	import { five } from './five';
	let shift = $state(3);
	let column = $state(10);
	const scores = [
		{ name: 'Dense', values: [92.2, 85.6, 66.1, 46.2, 25.7, 13] },
		{ name: 'Convolution', values: [89.8, 85, 66, 45.6, 26.1, 14.4] },
		{ name: 'Dense + shifts', values: [89.8, 92.2, 92, 89.6, 79.5, 57.5] },
		{ name: 'CNN + shifts', values: [86.4, 89.3, 89.4, 86.5, 74.5, 51.7] }
	];
	const clipped = [0, 16, 141, 594, 1649, 2996];
	function edge(x: number, y: number) {
		let sum = 0;
		for (let row = y - 1; row <= y + 1; row++)
			sum += (five[row * 28 + x + 1] - five[row * 28 + x - 1]) / 255;
		return sum;
	}

	// Verbatim excerpts from knobs/convolution/shifted-digits.ipynb
	const example = `def shift(images, dx):
    if dx == 0:
        return images
    moved = np.zeros_like(images)
    moved[:, :, dx:] = images[:, :, :-dx]
    return moved`;
	const followUp = `edge = np.array([[-1, 0, 1],
                 [-1, 0, 1],
                 [-1, 0, 1]])
patches = sliding_window_view(digits[102], (3, 3))
response = (patches * edge).sum(axis=(-2, -1))`;
</script>

<svelte:head>
	<title>How machines see · julian-one</title><meta
		name="description"
		content="Move a handwritten 5 across a grid and see what convolution and practice do for digit recognition."
	/>
</svelte:head>
<article class="lesson">
	<section>
		<div>
			<p class="statusline">02 / Neural networks</p>
			<h1 class="display">How machines see</h1>
			<p class="heading-sm">How far can you move a 5 before it stops looking like a 5?</p>
			<p>
				In <a href={resolve('/(public)/about/projects/neural')}>How machines learn</a>, each pixel
				had its own connections. Move a stroke and it lands on a different set of weights. Three
				pixels to the right took that network from 95.23% correct to 51.56%.
			</p>
			<p>
				Slide the digit. The outline marks the original frame. Anything that crosses the edge
				disappears.
			</p>
		</div>
		<figure>
			<svg
				viewBox="0 0 28 28"
				role="img"
				aria-label="A handwritten five shifted {shift} pixels right"
			>
				<path d="M0 0H28V28H0Z" fill="none" stroke="var(--line)" stroke-width=".25" />
				{#each five as value, i (i)}
					{#if value && (i % 28) + shift < 28}<rect
							x={(i % 28) + shift}
							y={Math.floor(i / 28)}
							width=".95"
							height=".95"
							fill="currentColor"
							opacity={value / 255}
						/>{/if}
				{/each}
			</svg>
			<label>
				Move right · <output>{shift} px</output><input
					type="range"
					min="0"
					max="5"
					bind:value={shift}
				/>
			</label>
			<figcaption>
				At this distance, {clipped[shift].toLocaleString('en-US')} of 10,000 test images lose ink.
			</figcaption>
		</figure>
	</section>
	<section>
		<div>
			<h2>One filter, 676 positions</h2>
			<p>
				Take a square three pixels wide. Add the brightness of the three pixels on the right and
				subtract the three on the left. A large positive number means we found a vertical edge with
				ink on the right.
			</p>
			<p>
				Slide that square across all 26 rows and 26 columns where it fits. The amber image shows the
				positive answers. This is a convolution followed by a step called ReLU, which turns every
				negative answer into zero.
			</p>
			<p>
				Try moving the square across the stem. The rule stays the same wherever we put it. A trained
				filter learns its nine weights from examples.
			</p>
		</div>
		<figure>
			<svg
				viewBox="0 0 60 28"
				role="img"
				aria-label="Original digit and positive edge responses with the selected patch marked"
			>
				{#each five as value, i (i)}
					{@const x = i % 28}
					{@const y = Math.floor(i / 28)}
					{#if value}<rect
							{x}
							{y}
							width="1"
							height="1"
							fill="currentColor"
							opacity={value / 255}
						/>{/if}
					{#if x > 0 && x < 27 && y > 0 && y < 27}<rect
							x={32 + x}
							{y}
							width="1"
							height="1"
							fill="var(--accent)"
							opacity={Math.max(0, edge(x, y)) / 3}
						/>{/if}
				{/each}
				<rect
					x={column - 1}
					y="9"
					width="3"
					height="3"
					stroke="var(--accent)"
					fill="none"
					stroke-width=".25"
				/>
				<rect
					x={32 + column}
					y="10"
					width="1"
					height="1"
					stroke="currentColor"
					fill="none"
					stroke-width=".18"
				/>
			</svg>
			<label>
				Filter column {column} · response <output>{edge(column, 10).toFixed(2)}</output><input
					type="range"
					min="1"
					max="26"
					bind:value={column}
				/>
			</label>
			<figcaption>
				Original 5 on the left. Positive responses on the right. This example uses the centered
				image.
			</figcaption>
		</figure>
	</section>
	<section>
		<div>
			<h2>What made the difference?</h2>
			<p>
				I trained two smaller models on the same batches for three passes. The dense network had
				12,730 weights and biases. The convolutional network (CNN) had 2,010. It averaged each
				four-by-four block of responses, a trick called pooling.
			</p>
			<p>
				A stroke can move inside a block and leave the average unchanged. Cross a boundary and the
				final layer sees that stroke in a different place. At three pixels, both models fell to
				about 46%.
			</p>
			<p>
				So I repeated training with a random shift of zero to three pixels. Both models recovered
				more than 40 percentage points at three pixels. In this run, practicing the movement helped
				more than switching architectures.
			</p>
		</div>
		<figure>
			<label>
				Test shift · <output>{shift} px</output><input
					type="range"
					min="0"
					max="5"
					bind:value={shift}
				/>
			</label>
			{#each scores as model (model.name)}
				{@const score = model.values[shift]}
				<div class="numbers">
					{model.name} · {score.toFixed(1)}%
					<div class="track">
						<div style:width={score + '%'} class:practice={model.name.includes('+')}></div>
					</div>
				</div>
			{/each}
			<figcaption>
				Accuracy across 10,000 MNIST digits. Amber bars show models trained with shifts. Four and
				five pixels go beyond their practice range.
			</figcaption>
		</figure>
	</section>
	<section>
		<div>
			<h2>From pixels to Python</h2>
			<p>
				The first function shifts a batch of images into a blank array. The last columns fall
				outside the frame. The second excerpt slides the same nine weights over test image 102, the
				5 above.
			</p>
			<p>
				Run the examples in <a
					href="https://github.com/julian-one/knobs/blob/main/convolution/shifted-digits.ipynb"
				>
					convolution/shifted-digits.ipynb
				</a>
				in the <a href="https://github.com/julian-one/knobs">knobs repository</a>.
			</p>
		</div>
		<figure class="prose">
			<pre><code>{example}</code></pre>
			<pre><code>{followUp}</code></pre>
			<figcaption>
				Each patch produces one number. The figure above shows only the positive responses.
			</figcaption>
		</figure>
	</section>
	<nav>
		<a href={resolve('/(public)/about/projects')}>All projects</a><a
			href={resolve('/(public)/about/projects/decisions')}
		>
			Next · How machines decide →
		</a>
	</nav>
</article>

<style>
	.track {
		margin-top: 0.5rem;
		background: var(--line);
	}
	.track div {
		height: 0.75rem;
		background: var(--ink);
	}
	.track .practice {
		background: var(--accent);
	}
</style>
