<script lang="ts" module>
	// Where the neurons are, top to bottom: two hidden layers of eight, at 36 and 116 across, and
	// the ten outputs at 188.
	const hiddenYs = [20, 33.4, 46.8, 60.2, 73.6, 87, 100.4, 113.8];
	const outputYs = [16, 27.6, 39.2, 50.8, 62.4, 74, 85.6, 97.2, 108.8, 120.4];

	// 160 numbers from 0 to 1 that look random, but come out the same every time. The weights of
	// the links and the glow of the hidden neurons are made from them.
	const random: number[] = [];
	let seed = 23;
	for (let i = 0; i < 160; i++) {
		seed = (seed * 1664525 + 1013904223) % 4294967296;
		random.push(seed / 4294967296);
	}

	// The weight of every link from the second hidden layer to the outputs, from −1 to 1: one row
	// for each output. Then the same from the first hidden layer to the second.
	const toOutputs: number[][] = [];
	for (let output = 0; output < 10; output++) {
		const row: number[] = [];
		for (let second = 0; second < 8; second++) {
			row.push(random[output * 8 + second] * 2 - 1);
		}
		toOutputs.push(row);
	}
	const toSecond: number[][] = [];
	for (let second = 0; second < 8; second++) {
		const row: number[] = [];
		for (let first = 0; first < 8; first++) {
			row.push(random[80 + second * 8 + first] * 2 - 1);
		}
		toSecond.push(row);
	}

	// One of the small arrows beside a neuron: where it is, and from where to where it points.
	type WishArrow = {
		x: number;
		from: number;
		to: number;
		tone?: 'on' | 'muted';
	};
</script>

<script lang="ts">
	import Arrow from './Arrow.svelte';

	type Props = {
		// What the untrained network says about a picture of a 5, one number for each digit.
		outputs: number[];
		// How far back the wishes have come: 'five' is what the 5 alone asks of the layer before
		// it, 'all' adds the other nine outputs, and 'back' carries the sum one layer further.
		stage: 'five' | 'all' | 'back';
	};

	let { outputs, stage }: Props = $props();

	// How far each output should move: up to 1 for the 5, and down to 0 for the others.
	const wants = $derived.by(() => {
		const list: number[] = [];
		for (let digit = 0; digit < 10; digit++) {
			if (digit === 5) {
				list.push(1 - outputs[digit]);
			} else {
				list.push(-outputs[digit]);
			}
		}
		return list;
	});

	// What that asks of each neuron in the second hidden layer: the wish of every output that has
	// a say, counted by the weight on the link between them. At first only the 5 has a say.
	const secondWishes = $derived.by(() => {
		const list: number[] = [];
		for (let second = 0; second < 8; second++) {
			let wish = 0;
			for (let digit = 0; digit < 10; digit++) {
				if (stage !== 'five' || digit === 5) {
					wish += toOutputs[digit][second] * wants[digit];
				}
			}
			list.push(wish);
		}
		return list;
	});

	// And what the wishes of the second hidden layer ask of the first, in the same way.
	const firstWishes = $derived.by(() => {
		const list: number[] = [];
		for (let first = 0; first < 8; first++) {
			let wish = 0;
			for (let second = 0; second < 8; second++) {
				wish += toSecond[second][first] * secondWishes[second];
			}
			list.push(wish);
		}
		return list;
	});

	// The arrows beside the neurons: up for one that should get brighter, down for one that
	// should get dimmer, and longer for a stronger wish. The first hidden layer gets its arrows
	// once the wishes have reached it, and those of the second layer turn gray.
	const arrows = $derived.by(() => {
		const layers = [{ x: 107, wishes: secondWishes, gray: stage === 'back' }];
		if (stage === 'back') {
			layers.push({ x: 27, wishes: firstWishes, gray: false });
		}

		const list: WishArrow[] = [];
		for (const layer of layers) {
			let strongest = 0;
			for (const wish of layer.wishes) {
				strongest = Math.max(strongest, Math.abs(wish));
			}
			for (let neuron = 0; neuron < 8; neuron++) {
				const wish = layer.wishes[neuron];
				const half = (3.5 + (Math.abs(wish) / strongest) * 6.5) / 2;
				const y = hiddenYs[neuron];
				const arrow: WishArrow = { x: layer.x, from: y + half, to: y - half, tone: 'on' };
				if (wish <= 0) {
					arrow.from = y - half;
					arrow.to = y + half;
					arrow.tone = undefined;
				}
				if (layer.gray) {
					arrow.tone = 'muted';
				}
				list.push(arrow);
			}
		}
		return list;
	});

	const label = $derived.by(() => {
		if (stage === 'five') {
			return 'Three layers of a network. Amber lines run from the output neuron for 5 back to the layer before it, and a small arrow beside each neuron there shows whether the 5 wants it brighter or dimmer.';
		}
		if (stage === 'all') {
			return 'Three layers of a network. Lines run back from all ten output neurons to the layer before them, and the arrows beside that layer show the sum of what they all want.';
		}
		return 'Three layers of a network. The amber lines have moved one layer back, the first layer has arrows of its own, and a long arrow across the top points from the output towards the input.';
	});
</script>

<div class="nf nf--back">
	<svg class="nf__svg" viewBox="0 0 208 130" role="img" aria-label={label}>
		{#each hiddenYs as firstY, first (first)}
			{#each hiddenYs as secondY, second (second)}
				{#if stage === 'back'}
					<!-- Brighter for a heavier link: more of the wish travels back along it. -->
					<line
						class="nf__path nf__path--on"
						x1="36"
						y1={firstY}
						x2="116"
						y2={secondY}
						stroke-width="1"
						opacity={(0.15 + Math.abs(toSecond[second][first]) * 0.6).toFixed(2)}
					/>
				{:else}
					<line
						class="nf__path"
						x1="36"
						y1={firstY}
						x2="116"
						y2={secondY}
						stroke-width="1"
						opacity="0.12"
					/>
				{/if}
			{/each}
		{/each}
		{#each hiddenYs as secondY, second (second)}
			{#each outputYs as outputY, digit (digit)}
				{#if stage === 'five' && digit === 5}
					<!-- Only the links to the 5, thicker for a heavier one. -->
					<line
						class="nf__path nf__path--on"
						x1="116"
						y1={secondY}
						x2="188"
						y2={outputY}
						stroke-width={(0.6 + Math.abs(toOutputs[5][second]) * 2.4).toFixed(1)}
						opacity="0.9"
					/>
				{:else if stage === 'all'}
					<!-- Every link, brighter the more its output's wish weighs on it. -->
					<line
						class="nf__path"
						class:nf__path--on={digit === 5}
						x1="116"
						y1={secondY}
						x2="188"
						y2={outputY}
						stroke-width="1"
						opacity={(0.12 + Math.abs(toOutputs[digit][second] * wants[digit]) * 0.6).toFixed(2)}
					/>
				{:else}
					<line
						class="nf__path"
						x1="116"
						y1={secondY}
						x2="188"
						y2={outputY}
						stroke-width="1"
						opacity="0.12"
					/>
				{/if}
			{/each}
		{/each}
		{#each arrows as arrow (`${arrow.x},${arrow.from}`)}
			<Arrow x1={arrow.x} y1={arrow.from} x2={arrow.x} y2={arrow.to} tone={arrow.tone} />
		{/each}
		{#if stage === 'back'}
			<Arrow x1={188} y1={6} x2={36} y2={6} tone="on" />
		{/if}
		{#each hiddenYs as y, neuron (neuron)}
			<circle
				class="nf__node"
				cx="36"
				cy={y}
				r="3.6"
				style:--activation={(random[144 + neuron] * 0.8).toFixed(1)}
			/>
			<circle
				class="nf__node"
				cx="116"
				cy={y}
				r="3.6"
				style:--activation={(random[152 + neuron] * 0.8).toFixed(1)}
			/>
		{/each}
		{#each outputYs as y, digit (digit)}
			<circle
				class="nf__node"
				class:nf__node--ring={digit === 5}
				cx="188"
				cy={y}
				r="3.6"
				style:--activation={outputs[digit]}
			/>
			<text class="nf__text" class:nf__text--on={digit === 5} x="200" {y} font-size="7.5">
				{digit}
			</text>
		{/each}
	</svg>
</div>
