<script lang="ts">
	import { resolve } from '$app/paths';
	import HexLink from '#lib/components/HexLink.svelte';
	import './figures.css';
	import BackFigure from './BackFigure.svelte';
	import BowlFigure from './BowlFigure.svelte';
	import DigitFigure from './DigitFigure.svelte';
	import ForwardFigure from './ForwardFigure.svelte';
	import GradientFigure from './GradientFigure.svelte';
	import HillFigure from './HillFigure.svelte';
	import LayersFigure from './LayersFigure.svelte';
	import LeversFigure from './LeversFigure.svelte';
	import LoopFigure from './LoopFigure.svelte';
	import MatrixFigure from './MatrixFigure.svelte';
	import OutputsFigure from './OutputsFigure.svelte';
	import SquishFigure from './SquishFigure.svelte';
	import StaticFigure from './StaticFigure.svelte';
	import WeightsFigure from './WeightsFigure.svelte';

	type Step = {
		n: number;
		id: string;
		title: string;
	};

	type Chapter = {
		id: string;
		title: string;
		steps: Step[];
	};

	// The page in order: its chapters, and the numbered steps in three of them. The list of
	// contents under the opening is drawn from this.
	const chapters: Chapter[] = [
		{ id: 'origins', title: 'Where it came from', steps: [] },
		{
			id: 'the-network',
			title: 'What a network is',
			steps: [
				{ n: 1, id: 'pixels', title: 'A grid of numbers' },
				{ n: 2, id: 'layers', title: 'Neurons in layers' },
				{ n: 3, id: 'forward', title: 'Activations flow forward' },
				{ n: 4, id: 'weights', title: 'Weights' },
				{ n: 5, id: 'squishing', title: 'Squishing' },
				{ n: 6, id: 'bias', title: 'Bias' },
				{ n: 7, id: 'one-line', title: 'A whole layer in one line' },
				{ n: 8, id: 'a-function', title: 'Just a function' }
			]
		},
		{
			id: 'how-it-learns',
			title: 'How it learns',
			steps: [
				{ n: 9, id: 'examples', title: 'Examples first' },
				{ n: 10, id: 'cost', title: 'A number for how bad' },
				{ n: 11, id: 'cost-function', title: 'The cost is a function too' },
				{ n: 12, id: 'downhill', title: 'Rolling downhill' },
				{ n: 13, id: 'gradient', title: 'Which way is down' },
				{ n: 14, id: 'reading-the-gradient', title: 'Reading the gradient' }
			]
		},
		{
			id: 'backpropagation',
			title: 'Backpropagation',
			steps: [
				{ n: 15, id: 'one-example', title: 'What one example wants' },
				{ n: 16, id: 'three-levers', title: 'Three levers' },
				{ n: 17, id: 'one-layer-back', title: 'One layer back' },
				{ n: 18, id: 'every-example', title: 'Every example gets a say' },
				{ n: 19, id: 'mini-batches', title: 'Mini-batches' },
				{ n: 20, id: 'the-loop', title: 'The whole loop' }
			]
		},
		{ id: 'results', title: 'How well it does', steps: [] },
		{ id: 'takeaways', title: 'Five things to remember', steps: [] },
		{ id: 'go-deeper', title: 'Go deeper', steps: [] }
	];

	// What the network says about a picture of a 5 before any training, one number for each digit
	// from 0 to 9. Steps 9, 10, 15 and 17 all work with these.
	const untrained = [0.43, 0.28, 0.19, 0.88, 0.72, 0.01, 0.64, 0.86, 0.99, 0.63];

	type CostRow = {
		digit: number;
		output: string;
		wanted: number;
		squared: string;
	};

	// Step 10: the cost of that one answer. Each output should have been 0, except the 5, which
	// should have been 1. The cost is the sum of the squared differences.
	const costRows: CostRow[] = [];
	let costSum = 0;
	for (let digit = 0; digit < 10; digit++) {
		let wanted = 0;
		if (digit === 5) {
			wanted = 1;
		}
		const difference = untrained[digit] - wanted;
		const squared = difference * difference;
		costSum += squared;
		costRows.push({
			digit,
			output: untrained[digit].toFixed(2),
			wanted,
			squared: squared.toFixed(2)
		});
	}
	const cost = costSum.toFixed(2);

	// Step 18: how five training examples would each like three weights and one bias nudged, and
	// the average of the five.
	const votes = [
		{ name: 'w0', nudges: ['−0.08', '+0.02', '−0.02', '+0.11', '−0.05'], average: '−0.004' },
		{ name: 'w1', nudges: ['+0.12', '+0.06', '+0.01', '+0.09', '+0.04'], average: '+0.064' },
		{ name: 'w2', nudges: ['−0.01', '+0.03', '−0.07', '0.00', '−0.02'], average: '−0.014' },
		{ name: 'b0', nudges: ['+0.05', '−0.11', '+0.02', '−0.03', '+0.06'], average: '−0.002' }
	];

	// The code under steps 7, 11, 18 and 20 is copied from the notebook in the knobs repository.
	// Python reads its spaces, so every line of it starts at the left edge of this file.

	// Step 7: the squish, and one layer after another.
	const forwardCode = `def sigmoid(z):
    return 1 / (1 + np.exp(-z))


def forward(x, weights, biases):
    """Feed images through the network. Returns every layer's activations, input first."""
    activations = [x]
    for W, b in zip(weights, biases):
        activations.append(sigmoid(W @ activations[-1] + b))
    return activations`;

	// Step 11: the cost of every answer at once.
	const costCode = `def cost(outputs, targets):
    """Add up (output - target)² for each image, then average over the images."""
    return np.sum((outputs - targets) ** 2, axis=0).mean()`;

	// Step 18: backpropagation, from the last layer to the first.
	const backpropCode = `def backprop(x, y, weights, biases):
    """Gradient of the cost for a batch of images x (one per column) with targets y."""
    m = x.shape[1]
    activations = forward(x, weights, biases)
    grad_W = [None] * len(weights)
    grad_b = [None] * len(biases)

    # How the cost changes with each output: the slope of (output - target)².
    dC_da = 2 * (activations[-1] - y)

    for l in reversed(range(len(weights))):  # last layer first
        a_prev, a = activations[l], activations[l + 1]
        delta = dC_da * a * (1 - a)  # back through the sigmoid, whose slope is a(1 - a)
        grad_b[l] = delta.sum(axis=1, keepdims=True) / m  # lever 1: the bias
        grad_W[l] = delta @ a_prev.T / m  # lever 2: the weights
        dC_da = weights[l].T @ delta  # lever 3: the previous layer's activations

    return grad_W, grad_b`;

	// Step 20: one pass through the training pictures, and the thirty passes that train the network.
	const trainCode = `def train_epoch(x, y, weights, biases, batch_size, step_size, rng):
    """One pass through the training images, with one step downhill per mini-batch."""
    order = rng.permutation(x.shape[1])  # shuffle
    for start in range(0, len(order), batch_size):
        batch = order[start:start + batch_size]
        grad_W, grad_b = backprop(x[:, batch], y[:, batch], weights, biases)
        for l in range(len(weights)):
            weights[l] -= step_size * grad_W[l]
            biases[l] -= step_size * grad_b[l]


for epoch in range(1, 31):
    train_epoch(x_train, y_train, weights, biases, batch_size=100, step_size=1.5, rng=rng)`;
</script>

<svelte:head>
	<title>How machines learn · julian-one</title>
	<meta
		name="description"
		content="How a neural network learns to read handwritten digits: weights, biases, gradient descent and backpropagation, one step at a time."
	/>
</svelte:head>

<div class="wide">
	<div class="pair pair--first">
		<div class="pair__words">
			<h1 class="display">How machines learn</h1>
			<p class="heading-sm">
				A handwritten 5, 13,002 numbers, and backpropagation, the method that tunes them.
			</p>
			<p>
				What digit is this? You knew before you finished reading the question, and you would still
				know if it were written three other ways. Writing a program that can do the same is
				surprisingly hard. This page builds one, the classic first example of deep learning: a
				neural network that learns to read handwritten digits.
			</p>
			<p class="note">
				The picture shows the idea. It is not a trained network. A 5 goes in on the left, each layer
				lights up in turn, and the answer comes out on the right.
			</p>
		</div>
		<ForwardFigure />
	</div>

	<nav class="toc" aria-label="On this page">
		<p class="toc__label">On this page</p>
		<ol class="toc__list">
			{#each chapters as chapter (chapter.id)}
				<li class="toc__row">
					<a class="toc__chapter" href="#{chapter.id}">{chapter.title}</a>
					{#if chapter.steps.length > 0}
						<ol class="toc__steps">
							{#each chapter.steps as step (step.id)}
								<li>
									<a href="#{step.id}">
										<span class="toc__n" aria-hidden="true">{step.n}</span>
										{step.title}
									</a>
								</li>
							{/each}
						</ol>
					{/if}
				</li>
			{/each}
		</ol>
	</nav>

	<section class="end">
		<h2 class="title" id="origins"><a class="anchor" href="#origins">Where it came from</a></h2>
		<div class="trio trio--time">
			<div>
				<p class="trio__when">1974</p>
				<h3>Paul Werbos</h3>
				<p>
					His PhD thesis describes how to work out, for every knob in a system, how much it added to
					the error, by passing the error backwards. Almost nobody notices.
				</p>
			</div>
			<div>
				<p class="trio__when">1986</p>
				<h3>Rumelhart, Hinton and Williams</h3>
				<p>
					Their paper in <em>Nature</em> shows the method teaching the hidden layers of a network something
					useful. The name backpropagation sticks.
				</p>
			</div>
			<div>
				<p class="trio__when">2012</p>
				<h3>Krizhevsky, Sutskever and Hinton</h3>
				<p>
					Their network, trained on two graphics cards, wins the ImageNet contest by a wide margin.
					The idea had been waiting for the hardware, and the boom begins.
				</p>
			</div>
		</div>
	</section>

	<header class="chapter">
		<h2 class="title" id="the-network">
			<a class="anchor" href="#the-network">What a network is</a>
		</h2>
		<p>
			Machine learning means a program gets good at something by looking at data, without being
			handed the rules. Deep learning is the branch that does it with layers of simple units, an
			idea borrowed loosely from the brain. That raises two questions: what are the neurons, and how
			are they linked?
		</p>
	</header>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">1</p>
				<h3 class="heading-lg" id="pixels">
					<a class="anchor" href="#pixels">A grid of numbers</a>
				</h3>
				<p>
					The picture is small, only 28 pixels wide and 28 tall. It is still easy to tell what it
					is.
				</p>
				<p><strong>One 5.</strong> You do not have to think about it.</p>
			</div>
			<DigitFigure view="one" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Three more.</strong> These are all 5s too, yet the pixels are very different from one
					picture to the next. Your brain has no trouble with that. A program that lists where the ink
					should be falls apart.
				</p>
			</div>
			<DigitFigure view="three" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Just numbers.</strong> To a computer each pixel is a number, from 0 for black to 1 for
					white. So the job is this: take in 784 numbers, and answer with one digit from 0 to 9.
				</p>
			</div>
			<DigitFigure view="numbers" />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">2</p>
				<h3 class="heading-lg" id="layers">
					<a class="anchor" href="#layers">Neurons in layers</a>
				</h3>
				<p>
					For now, a neuron is a thing that holds a number between 0 and 1. That number is called
					its activation.
				</p>
				<p>
					<strong>Input.</strong> The network starts with one neuron for every pixel, 784 in all. Each
					holds the brightness of its pixel.
				</p>
				<p>
					<strong>Output.</strong> The last layer has 10 neurons, one for each digit. Its activations
					say how much the network thinks the picture is that digit.
				</p>
				<p>
					<strong>Hidden.</strong> In between are the hidden layers. Here there are two, with 16 neurons
					each. That choice is free, and there is a lot of room to experiment.
				</p>
			</div>
			<LayersFigure />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">3</p>
				<h3 class="heading-lg" id="forward">
					<a class="anchor" href="#forward">Activations flow forward</a>
				</h3>
				<p>
					The activations in one layer decide the activations in the next. Feed in a picture and the
					784 input neurons light up with its pixels. That causes a pattern in the second layer,
					which causes one in the third, which causes one in the output.
				</p>
				<p>
					The brightest output neuron is the network’s answer. Here the 2 and the 4 glow a little,
					but the 5 is at 0.91. The answer is five.
				</p>
				<p>
					So the real question is how one layer turns into the next. What are the knobs and dials?
				</p>
			</div>
			<ForwardFigure still />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">4</p>
				<h3 class="heading-lg" id="weights"><a class="anchor" href="#weights">Weights</a></h3>
				<p>
					Look at one neuron in the second layer. It is connected to every neuron in the first, and
					each connection has a weight. A weight is only a number: 2.07, 1.27, −1.48. If you have
					met weighted graphs, this is one.
				</p>
				<p>
					Multiply every activation by the weight on its connection, and add it all up. That is the
					weighted sum.
				</p>
				<div class="prose">
					<pre><code>a0 × w0 + a1 × w1 + … + an × wn</code></pre>
				</div>
				<p class="note">
					In the picture, a thicker line is a larger weight and a dashed line is a negative one.
				</p>
			</div>
			<WeightsFigure />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">5</p>
				<h3 class="heading-lg" id="squishing"><a class="anchor" href="#squishing">Squishing</a></h3>
				<p>
					A weighted sum can come out as any number at all. A neuron holds a number between 0 and 1.
				</p>
				<p>
					<strong>The problem.</strong> The sum can land anywhere on this line. An activation has to land
					in the short amber stretch.
				</p>
			</div>
			<SquishFigure view="line" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>The sigmoid.</strong> So the sum goes through a function that squishes it into that
					range. A common one is the sigmoid, also called the logistic curve. Very negative sums come
					out close to 0 and very positive ones close to 1.
				</p>
				<p>The activation is then a measure of how positive the weighted sum is.</p>
				<p>
					<strong>A second job.</strong> Without the squishing, every layer would be nothing more than
					a weighted sum of the layer before, and a weighted sum of weighted sums is still just a weighted
					sum. However many layers were stacked, the network could do no more than one layer can. The
					bend in the curve is what makes the extra layers worth having.
				</p>
				<p class="note">
					Most modern networks use a simpler function called ReLU, <code>max(0, x)</code>. This page
					stays with the sigmoid.
				</p>
			</div>
			<SquishFigure view="sigmoid" />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">6</p>
				<h3 class="heading-lg" id="bias"><a class="anchor" href="#bias">Bias</a></h3>
				<p>
					You may not want a neuron to light up the moment its sum passes 0. That gives noisy
					answers. It is better if it waits until the sum passes some threshold, so one more number
					is added before the squishing: the bias.
				</p>
				<div class="prose">
					<pre><code>sigmoid(a0 × w0 + … + an × wn + b)</code></pre>
				</div>
				<p>
					The bias says how high the weighted sum has to get before the neuron starts to light up.
					With a bias of −3, the whole curve moves three steps to the right.
				</p>
			</div>
			<SquishFigure view="bias" />
		</div>
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p>
					That was one neuron. Every neuron is connected to every neuron in the layer before it,
					each connection has its own weight, and each neuron has its own bias. Count them up.
				</p>
			</div>
			<div class="trio">
				<div>
					<p class="num">12,960 weights</p>
					<small>784 × 16, then 16 × 16, then 16 × 10. One for every connection.</small>
				</div>
				<div>
					<p class="num">42 biases</p>
					<small>16 + 16 + 10. One for every neuron after the input layer.</small>
				</div>
				<div>
					<p class="num">13,002 parameters</p>
					<small>Knobs and dials. Turn any one and the network behaves a little differently.</small>
				</div>
			</div>
			<div class="wide-pic__words">
				<p>
					When people say a network learns, this is all they mean: the computer finds good settings
					for those 13,002 numbers. Nobody could tune them by hand.
				</p>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">7</p>
				<h3 class="heading-lg" id="one-line">
					<a class="anchor" href="#one-line">A whole layer in one line</a>
				</h3>
				<p>Writing that sum out for every neuron gets long. There is a shorter way.</p>
				<p>
					Put the activations of one layer in a column. Put the weights in a grid, with one row for
					each neuron of the next layer. Multiply the grid by the column and every row gives one
					neuron’s weighted sum. Add the column of biases, squish, and you have the next layer.
				</p>
				<div class="prose">
					<pre><code>next = sigmoid(W × a + b)</code></pre>
				</div>
				<p class="note">The amber row holds the weights and the bias of one neuron.</p>
			</div>
			<MatrixFigure />
		</div>
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p>
					<strong>In code.</strong> That one line is nearly the whole network. Here it is in Python,
					with NumPy doing the arithmetic: the squish, then a loop that feeds the pictures through
					one layer after another. <code>W @ a</code> is the grid times the column.
				</p>
				<p class="note">
					The code on this page comes from
					<a
						class="link"
						href="https://github.com/julian-one/knobs"
						target="_blank"
						rel="noopener noreferrer"
					>
						a notebook
					</a> that builds and trains this network from scratch.
				</p>
			</div>
			<div class="prose code-box">
				<pre><code>{forwardCode}</code></pre>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p class="part__n">8</p>
				<h3 class="heading-lg" id="a-function">
					<a class="anchor" href="#a-function">Just a function</a>
				</h3>
				<p>
					A neuron was a thing that holds a number. But the number depends on the picture you feed
					in, so a neuron is really a function. It takes the activations of the layer before and
					returns a number between 0 and 1.
				</p>
				<p>
					Zoom out, and the whole network is a function too. It is a complicated one, but it is only
					a function.
				</p>
			</div>
			<div class="map">
				<div class="map__box">
					<strong>784 numbers</strong>
					<span>The pixels of one picture.</span>
				</div>
				<div class="map__go">
					<span>go into</span>
					<b aria-hidden="true">→</b>
					<b aria-hidden="true">↓</b>
				</div>
				<div class="map__box map__box--on">
					<strong>Network</strong>
					<span>A function with 13,002 knobs.</span>
				</div>
				<div class="map__go">
					<span>returns</span>
					<b aria-hidden="true">→</b>
					<b aria-hidden="true">↓</b>
				</div>
				<div class="map__box">
					<strong>10 numbers</strong>
					<span>One for each digit.</span>
				</div>
			</div>
			<div class="wide-pic__words">
				<p>
					That leaves the real question. How does it find the right 13,002 numbers, just by looking
					at data?
				</p>
			</div>
		</div>
	</section>

	<header class="chapter">
		<h2 class="title" id="how-it-learns">
			<a class="anchor" href="#how-it-learns">How it learns</a>
		</h2>
		<p>
			Nobody sets the 13,002 numbers. The network is shown examples, it is told how wrong it was,
			and the numbers are adjusted. Then again, and again.
		</p>
	</header>

	<section class="part">
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p class="part__n">9</p>
				<h3 class="heading-lg" id="examples">
					<a class="anchor" href="#examples">Examples first</a>
				</h3>
				<p>
					First, examples. The MNIST dataset is a collection of handwritten digits, each one labeled
					by a person with the right answer.
				</p>
			</div>
			<div class="trio">
				<div>
					<p class="num">70,000 digits</p>
					<small>Each one a picture of 28 by 28 pixels, with its label.</small>
				</div>
				<div>
					<p class="num">60,000 to train</p>
					<small>The network learns from these.</small>
				</div>
				<div>
					<p class="num">10,000 to test</p>
					<small>
						Pictures it has never seen, to show that it learned something and did not just memorize.
					</small>
				</div>
			</div>
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					To start, all 13,002 weights and biases are set at random. Feed in the 5 now, and what
					comes out is garbage.
				</p>
				<p>The brightest neuron is the 8, at 0.99. The 5 is at 0.01.</p>
			</div>
			<OutputsFigure outputs={untrained} />
		</div>
	</section>

	<section class="part">
		<div class="pair pair--code">
			<div class="pair__words">
				<p class="part__n">10</p>
				<h3 class="heading-lg" id="cost">
					<a class="anchor" href="#cost">A number for how bad</a>
				</h3>
				<p>
					The computer needs to be told that it did a bad job, and how bad. The output should have
					been 0 for every neuron except the 5, which should have been 1.
				</p>
				<p>
					Take each output, subtract what it should have been, and square the difference. Add the
					ten results up. That sum is the cost of this one training example.
				</p>
				<p>
					The cost is small when the network is confident and right. It is large when the network
					has no idea what it is doing.
				</p>
				<p class="note">
					Most networks that sort things into classes use a different cost, called cross-entropy,
					which punishes a confident wrong answer far more heavily. This page stays with squared
					differences.
				</p>
			</div>
			<div class="prose">
				<table class="sums">
					<thead>
						<tr>
							<th scope="col" style="width: 16%">Digit</th>
							<th scope="col" class="num" style="width: 22%">Output</th>
							<th scope="col" class="num" style="width: 22%">Wanted</th>
							<th scope="col" class="num" style="width: 40%">Difference, squared</th>
						</tr>
					</thead>
					<tbody>
						{#each costRows as row (row.digit)}
							<tr class:hot={row.digit === 5}>
								<th scope="row">{row.digit}</th>
								<td class="num">{row.output}</td>
								<td class="num">{row.wanted}</td>
								<td class="num">{row.squared}</td>
							</tr>
						{/each}
					</tbody>
					<tfoot>
						<tr>
							<th scope="row">Cost</th>
							<td></td>
							<td></td>
							<td class="num">{cost}</td>
						</tr>
					</tfoot>
				</table>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p class="part__n">11</p>
				<h3 class="heading-lg" id="cost-function">
					<a class="anchor" href="#cost-function">The cost is a function too</a>
				</h3>
				<p>
					Do that for all 60,000 training pictures and take the average. That average is the cost:
					one number for how bad the network is.
				</p>
				<p>
					<strong>In code.</strong> Square the differences, add them up for each picture, and average
					over the pictures.
				</p>
			</div>
			<div class="prose code-box">
				<pre><code>{costCode}</code></pre>
			</div>
			<div class="wide-pic__words">
				<p>
					The network is a function from pixels to answers. The cost is a function as well, and what
					goes into it is the weights and biases.
				</p>
			</div>
			<div class="maps">
				<p class="maps__label">The network</p>
				<div class="map">
					<div class="map__box">
						<strong>784 pixels</strong>
						<span>One picture.</span>
					</div>
					<div class="map__go">
						<span>go into</span>
						<b aria-hidden="true">→</b>
						<b aria-hidden="true">↓</b>
					</div>
					<div class="map__box">
						<strong>Network</strong>
						<span>Its weights and biases stay as they are.</span>
					</div>
					<div class="map__go">
						<span>returns</span>
						<b aria-hidden="true">→</b>
						<b aria-hidden="true">↓</b>
					</div>
					<div class="map__box">
						<strong>10 numbers</strong>
						<span>How much it looks like each digit.</span>
					</div>
				</div>
				<p class="maps__label">The cost</p>
				<div class="map">
					<div class="map__box">
						<strong>13,002 numbers</strong>
						<span>Every weight and bias.</span>
					</div>
					<div class="map__go">
						<span>go into</span>
						<b aria-hidden="true">→</b>
						<b aria-hidden="true">↓</b>
					</div>
					<div class="map__box map__box--on">
						<strong>Cost function</strong>
						<span>Tries those settings on all 60,000 pictures.</span>
					</div>
					<div class="map__go">
						<span>returns</span>
						<b aria-hidden="true">→</b>
						<b aria-hidden="true">↓</b>
					</div>
					<div class="map__box">
						<strong>1 number</strong>
						<span>How bad those settings are.</span>
					</div>
				</div>
			</div>
			<div class="wide-pic__words">
				<p>
					So learning means finding the 13,002 numbers that make the cost as small as possible.
					Learning is minimizing a function. That sounds less like science fiction and more like a
					calculus exercise.
				</p>
				<p>
					Why not try every setting and keep the best? With one knob that would work. With 13,002 it
					is hopeless: even with only two values to try for each knob, the number of combinations
					has almost four thousand digits. There has to be a way to find good settings without
					trying them all.
				</p>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">12</p>
				<h3 class="heading-lg" id="downhill">
					<a class="anchor" href="#downhill">Rolling downhill</a>
				</h3>
				<p>
					Forget 13,002 inputs for a moment. Picture a function with one input and one output. How
					do you find the input that makes the output smallest?
				</p>
				<p>
					Start anywhere, and check the slope where you are standing. If the ground rises to the
					right, step left. If it falls, step right. Repeat, like a ball rolling downhill.
				</p>
				<p>
					<strong>Valleys.</strong> Where you end up depends on where you start. Nothing promises that
					you find the lowest valley. The one you land in is called a local minimum.
				</p>
				<p>
					<strong>Step size.</strong> Each step is as long as the slope is steep. The steps get shorter
					as the ground flattens out, so the ball does not overshoot.
				</p>
				<p class="note">Click or tap the curve to start the ball somewhere else.</p>
			</div>
			<HillFigure />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">13</p>
				<h3 class="heading-lg" id="gradient">
					<a class="anchor" href="#gradient">Which way is down</a>
				</h3>
				<p>
					Now two inputs. Picture the cost as a landscape, seen from above. The rings are lines of
					equal height, as on a hiking map, and the lowest point is in the middle.
				</p>
				<p>
					There is no single slope any more. The question becomes: which direction is steepest
					downhill? Calculus has an answer, called the gradient. The gradient points straight
					uphill, so the negative gradient points straight downhill.
				</p>
				<p>
					This page leaves the calculus out. It is enough to know that the direction can be
					computed.
				</p>
				<p class="note">Click or tap the map to drop the ball somewhere else.</p>
			</div>
			<BowlFigure />
		</div>
		<div class="pair pair--code">
			<div class="pair__words">
				<p>
					<strong>Gradient descent.</strong> Start at random, work out the downhill direction, take a
					small step, and repeat.
				</p>
				<p>With 13,002 inputs nobody can picture the landscape, but the arithmetic is the same.</p>
				<p>
					This is also why neurons have smooth activations between 0 and 1, and are not simply on or
					off. You need a smooth hill to roll down.
				</p>
			</div>
			<div class="prose">
				<pre><code
						>weights = random()

repeat:
  <span class="comment">// which way is uphill from here?</span>
  grad = gradient(cost, weights)

  <span class="comment">// take a small step the other way</span>
  weights -= step * grad</code
					></pre>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">14</p>
				<h3 class="heading-lg" id="reading-the-gradient">
					<a class="anchor" href="#reading-the-gradient">Reading the gradient</a>
				</h3>
				<p>
					There is another way to think about the negative gradient, and it is the one to remember.
					It is a list of 13,002 numbers, one for every weight and bias.
				</p>
				<p><strong>The sign</strong> says whether that weight or bias should go up or down.</p>
				<p><strong>The size</strong> says how much it matters.</p>
				<p>
					Say <code>w0</code> comes out at 3.20 and <code>w1</code> at −0.10. The cost is 32 times
					more sensitive to <code>w0</code>. Nudge <code>w0</code> a little and the cost moves a
					lot. Nudge <code>w1</code> and hardly anything happens.
				</p>
				<p>
					So the gradient tells you which changes give the most for the least effort. What is left
					is how to compute that list. That is backpropagation.
				</p>
			</div>
			<GradientFigure />
		</div>
	</section>

	<header class="chapter">
		<h2 class="title" id="backpropagation">
			<a class="anchor" href="#backpropagation">Backpropagation</a>
		</h2>
		<p>
			A walk through it with one training example and no formulas, from the output back towards the
			input.
		</p>
	</header>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">15</p>
				<h3 class="heading-lg" id="one-example">
					<a class="anchor" href="#one-example">What one example wants</a>
				</h3>
				<p>
					Take one training example, the 5. The network is not trained yet, so its output is close
					to random.
				</p>
				<p>
					You cannot change the outputs directly. You can only change weights and biases. But you
					can write down what you want to happen: the 5 should go up, and every other neuron should
					go down.
				</p>
				<p>
					Each nudge should be as large as the neuron is wrong. The 5 is at 0.01 and should be 1, so
					it needs a big nudge up. The 8 is at 0.99 and should be 0, so it needs a big nudge down.
					The 2 is at 0.19, so a small one will do.
				</p>
			</div>
			<OutputsFigure outputs={untrained} wishes />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">16</p>
				<h3 class="heading-lg" id="three-levers">
					<a class="anchor" href="#three-levers">Three levers</a>
				</h3>
				<p>
					Zoom in on the 5 neuron. It should be brighter. Its activation is the sigmoid of the
					weighted sum plus the bias, and that leaves three things to pull on.
				</p>
				<p>
					<strong>Raise the bias.</strong> The simplest lever. It lifts the neuron whatever the layer
					before it is doing.
				</p>
			</div>
			<LeversFigure lever="bias" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Change the weights.</strong> But not all by the same amount. The weights on the brightest
					neurons in the layer before matter most, because they are multiplied by the biggest numbers.
					The thick amber lines are where a change pays off.
				</p>
				<p>
					It lines up with an old idea from neuroscience: neurons that fire together wire together.
				</p>
			</div>
			<LeversFigure lever="weights" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Change the activations before it.</strong> Brighten the neurons that have positive weights
					and dim the ones that have negative weights, each in proportion to its weight.
				</p>
				<p>This is the interesting lever. Those activations cannot be changed directly either.</p>
			</div>
			<LeversFigure lever="activations" />
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">17</p>
				<h3 class="heading-lg" id="one-layer-back">
					<a class="anchor" href="#one-layer-back">One layer back</a>
				</h3>
				<p>But you can write down what you would like to happen to them.</p>
				<p>
					<strong>One wish list.</strong> The small arrows beside the middle layer are what the 5 neuron
					wants: this one brighter, that one dimmer.
				</p>
			</div>
			<BackFigure outputs={untrained} stage="five" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>All ten.</strong> Every other output neuron has its own opinion about that layer, because
					all of them should be dimmer. Add the wishes up, each counted by how far its output neuron has
					to move and by the weight on the connection.
				</p>
			</div>
			<BackFigure outputs={untrained} stage="all" />
		</div>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>And again.</strong> Now there is a list of nudges for the second-to-last layer, and
					that is a problem already solved: the same three levers, one layer back.
				</p>
				<p>
					Repeat, layer by layer, moving backwards through the network. The error flows from the
					output to the input. That is the back in backpropagation.
				</p>
			</div>
			<BackFigure outputs={untrained} stage="back" />
		</div>
	</section>

	<section class="part">
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p class="part__n">18</p>
				<h3 class="heading-lg" id="every-example">
					<a class="anchor" href="#every-example">Every example gets a say</a>
				</h3>
				<p>
					All of that is what one picture of a 5 wants. Listen only to the 5 and the network learns
					to call everything a 5.
				</p>
				<p>
					So the same routine runs for every training example. Each one says how it would like every
					weight and bias nudged, and the nudges are averaged.
				</p>
			</div>
			<div class="table-box prose">
				<table class="sums votes">
					<thead>
						<tr>
							<th scope="col" style="width: 16%">Nudge to</th>
							<th scope="col" class="num" style="width: 13%">a 5</th>
							<th scope="col" class="num" style="width: 13%">a 0</th>
							<th scope="col" class="num" style="width: 13%">a 4</th>
							<th scope="col" class="num" style="width: 13%">a 1</th>
							<th scope="col" class="num" style="width: 13%">a 9</th>
							<th scope="col" class="num" style="width: 19%">Average</th>
						</tr>
					</thead>
					<tbody>
						{#each votes as vote (vote.name)}
							<tr>
								<th scope="row">{vote.name}</th>
								{#each vote.nudges as nudge, example (example)}
									<td class="num">{nudge}</td>
								{/each}
								<td class="num hot">{vote.average}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<div class="wide-pic__words">
				<p>
					These are four of the 13,002 rows and five of the 60,000 columns. Carried through for all
					of them, the amber column is, more or less, the negative gradient.
				</p>
				<p>
					If you followed why some nudges are bigger than others, and how they all add up, you
					understand what backpropagation is doing. The rest is calculus and bookkeeping.
				</p>
				<p>
					<strong>In code.</strong> Here is that bookkeeping. The loop runs from the last layer back
					to the first. Its last three lines are the three levers, and dividing by <code>m</code>,
					the number of examples, is the averaging. The line that sets <code>delta</code> is the one piece
					of calculus: it takes each wish back through the squish. The code works with slopes, which point
					uphill, so the nudges are their negatives.
				</p>
			</div>
			<div class="prose code-box">
				<pre><code>{backpropCode}</code></pre>
			</div>
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">19</p>
				<h3 class="heading-lg" id="mini-batches">
					<a class="anchor" href="#mini-batches">Mini-batches</a>
				</h3>
				<p>
					One practical problem remains. Running backpropagation on all 60,000 pictures for every
					single step is slow.
				</p>
				<p>
					So the training data is shuffled and split into mini-batches. Work out a step from one
					batch, take it, and move on to the next. It is not the exact downhill direction, but it is
					close, and it is far quicker.
				</p>
				<p>
					<strong>Dashed.</strong> The careful walker checks the exact slope, then takes one slow step.
				</p>
				<p>
					<strong>Amber.</strong> The mini-batch walker stumbles down the hill like someone after a few
					drinks. It is not a straight line, but the steps are quick, and it gets to the bottom first.
				</p>
				<p>This is called stochastic gradient descent.</p>
			</div>
			<BowlFigure race />
		</div>
		<div class="trio">
			<div>
				<p class="num">60,000 pictures</p>
				<small>All of the training data, shuffled.</small>
			</div>
			<div>
				<p class="num">100 in a batch</p>
				<small>Enough for a rough idea of the slope.</small>
			</div>
			<div>
				<p class="num">600 steps</p>
				<small>
					One for each batch, in the time one careful step takes. The picture is slowed down to 6.
				</small>
			</div>
		</div>
		<div class="wide-pic__words">
			<p>
				<strong>It adds up.</strong> Train this network for 30 passes through the pictures. The mini-batch
				walker takes 18,000 steps, and the network ends up reading about 95% of new pictures correctly.
				The careful walker takes 30 steps from the same start, and the network ends up barely better than
				guessing.
			</p>
			<p>
				<strong>A second gain.</strong> The careful walker follows the exact slope, so it settles into
				the first valley it reaches and stays there. Every mini-batch points in a slightly different direction,
				and that jostling can knock the walker out of a shallow valley and on towards a deeper one.
			</p>
			<p class="note">
				Strictly, stochastic gradient descent takes a step after every single picture, and steps
				from small batches are the mini-batch kind. In practice the name covers both.
			</p>
		</div>
	</section>

	<section class="part">
		<div class="pair">
			<div class="pair__words">
				<p class="part__n">20</p>
				<h3 class="heading-lg" id="the-loop">
					<a class="anchor" href="#the-loop">The whole loop</a>
				</h3>
				<p>Put together, this is all of training.</p>
				<p><strong>Mini-batch.</strong> Grab the next hundred pictures.</p>
				<p><strong>Forward pass.</strong> Feed them through and collect the outputs.</p>
				<p><strong>Cost.</strong> How wrong were they?</p>
				<p>
					<strong>Backprop.</strong> Work out how each example wants to nudge every weight and bias, from
					the output backwards.
				</p>
				<p><strong>Step downhill.</strong> Average those nudges and take the step.</p>
				<p>Then do it again, thousands of times.</p>
			</div>
			<LoopFigure />
		</div>
		<div class="wide-pic">
			<div class="wide-pic__words">
				<p>
					<strong>In code.</strong> One pass through the 60,000 pictures: shuffle them, take them a hundred
					at a time, and after each batch move every weight and bias a small step against its slope. Thirty
					passes like that take a few seconds.
				</p>
			</div>
			<div class="prose code-box">
				<pre><code>{trainCode}</code></pre>
			</div>
		</div>
	</section>

	<section class="end">
		<h2 class="title" id="results"><a class="anchor" href="#results">How well it does</a></h2>
		<p class="end__lead">
			On the 10,000 pictures it has never seen, this small network gets about 95% right. Tweak the
			hidden layers a little and it reaches 98%. Nobody ever told it what a 5 looks like. It worked
			that out from examples.
		</p>
		<div class="pair">
			<div class="pair__words">
				<p>
					<strong>Not as smart as it looks.</strong> You might hope that the first hidden layer learns
					edges and the second learns loops. Look at the weights and they are mostly noise.
				</p>
				<p>
					<strong>Always an answer.</strong> Feed it random static and it still picks a digit. It has
					only ever seen digits, so it has no way to say that a picture is not one.
				</p>
				<p>
					<strong>Easily thrown.</strong> Slide every test picture three pixels to the right, which a
					person would hardly notice, and it gets only about half of them right. Its whole world is centered
					digits on a small grid. Each neuron in the first hidden layer is wired to fixed pixels, so a
					stroke in a new place is a new pattern to it. Convolutional networks were built to fix that,
					and one of the first, LeNet-5, was reading these same digits in 1998.
				</p>
			</div>
			<StaticFigure />
		</div>
		<p class="end__lead">
			This is old technology, but the core idea has not changed. The models behind ChatGPT and
			Claude are trained with gradient descent and backpropagation too. They have billions of
			parameters where this one has 13,002, and they run the same loop: compute the cost, propagate
			it backwards, nudge the knobs, repeat.
		</p>
	</section>

	<section class="end">
		<h2 class="title" id="takeaways">
			<a class="anchor" href="#takeaways">Five things to remember</a>
		</h2>
		<div class="prose">
			<ol>
				<li>A neural network is a function with a lot of knobs.</li>
				<li>Learning is minimizing a cost function.</li>
				<li>The gradient says which knobs to turn, and how much each one matters.</li>
				<li>
					Backpropagation is how the gradient is computed, one layer at a time, from the back.
				</li>
				<li>
					None of it works without a lot of labeled data. In real life that is usually the hard
					part.
				</li>
			</ol>
		</div>
	</section>

	<section class="end">
		<div class="use">
			<div>
				<h2 class="title" id="go-deeper"><a class="anchor" href="#go-deeper">Go deeper</a></h2>
				<p>
					Many of the pictures and explanations on this page follow 3Blue1Brown’s series on neural
					networks. It also goes into the calculus behind backpropagation, which this page left out.
				</p>
				<p>
					The code on this page comes from a notebook that builds and trains this network in plain
					NumPy, with no machine-learning library. The whole notebook is on GitHub.
				</p>
			</div>
			<div>
				<p>
					Michael Nielsen’s free book, <em>Neural Networks and Deep Learning</em>, has the code and
					the data for this exact example, if you want to play with it. MNIST itself is on Kaggle.
				</p>
				<p class="row">
					<a
						class="btn"
						href="https://github.com/julian-one/knobs"
						target="_blank"
						rel="noopener noreferrer"
					>
						Code on GitHub
						<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
							<path
								d="M228,104a12,12,0,0,1-24,0V69l-59.51,59.51a12,12,0,0,1-17-17L187,52H152a12,12,0,0,1,0-24h64a12,12,0,0,1,12,12Zm-44,24a12,12,0,0,0-12,12v64H52V84h64a12,12,0,0,0,0-24H48A20,20,0,0,0,28,80V208a20,20,0,0,0,20,20H176a20,20,0,0,0,20-20V140A12,12,0,0,0,184,128Z"
							/>
						</svg>
					</a>
					<a
						class="btn"
						href="https://www.3blue1brown.com/topics/neural-networks"
						target="_blank"
						rel="noopener noreferrer"
					>
						3Blue1Brown
						<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
							<path
								d="M228,104a12,12,0,0,1-24,0V69l-59.51,59.51a12,12,0,0,1-17-17L187,52H152a12,12,0,0,1,0-24h64a12,12,0,0,1,12,12Zm-44,24a12,12,0,0,0-12,12v64H52V84h64a12,12,0,0,0,0-24H48A20,20,0,0,0,28,80V208a20,20,0,0,0,20,20H176a20,20,0,0,0,20-20V140A12,12,0,0,0,184,128Z"
							/>
						</svg>
					</a>
					<a
						class="btn"
						href="http://neuralnetworksanddeeplearning.com/"
						target="_blank"
						rel="noopener noreferrer"
					>
						Nielsen’s book
						<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
							<path
								d="M228,104a12,12,0,0,1-24,0V69l-59.51,59.51a12,12,0,0,1-17-17L187,52H152a12,12,0,0,1,0-24h64a12,12,0,0,1,12,12Zm-44,24a12,12,0,0,0-12,12v64H52V84h64a12,12,0,0,0,0-24H48A20,20,0,0,0,28,80V208a20,20,0,0,0,20,20H176a20,20,0,0,0,20-20V140A12,12,0,0,0,184,128Z"
							/>
						</svg>
					</a>
					<a
						class="btn"
						href="https://www.kaggle.com/datasets/hojjatk/mnist-dataset/data"
						target="_blank"
						rel="noopener noreferrer"
					>
						MNIST on Kaggle
						<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
							<path
								d="M228,104a12,12,0,0,1-24,0V69l-59.51,59.51a12,12,0,0,1-17-17L187,52H152a12,12,0,0,1,0-24h64a12,12,0,0,1,12,12Zm-44,24a12,12,0,0,0-12,12v64H52V84h64a12,12,0,0,0,0-24H48A20,20,0,0,0,28,80V208a20,20,0,0,0,20,20H176a20,20,0,0,0,20-20V140A12,12,0,0,0,184,128Z"
							/>
						</svg>
					</a>
				</p>
			</div>
		</div>
	</section>

	<nav class="more" aria-label="More projects">
		<p class="more__label">More projects</p>
		<div class="more__links">
			<HexLink href={resolve('/(public)/about/projects')} label="Projects" />
		</div>
	</nav>
</div>

<style>
	/* A wider column than the other pages have, because most steps set words beside a picture. */
	.wide {
		box-sizing: border-box;
		width: 100%;
		max-width: calc(68rem + 2 * var(--space-6));
		margin-inline: auto;
		padding-inline: var(--space-6);
		font: var(--type-body);
	}
	p {
		margin: 0;
	}

	/* A short piece of code in a sentence. */
	.prose code {
		font-family: inherit;
	}
	p code {
		padding: 0 0.25ch;
		border: 1px solid var(--muted);
		border-radius: var(--radius-sm);
		font: inherit;
		font-size: 0.9375em;
		white-space: nowrap;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}
	.note {
		font: var(--type-small);
		color: var(--muted);
	}

	/* A pair: words on the left and a picture on the right. */
	.pair {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: var(--space-6) 5rem;
		align-items: center;
	}
	.pair__words {
		display: grid;
		gap: var(--space-4);
	}
	.pair--first {
		padding-block: 4rem 6rem;
	}
	/* Beside code or a table, the words start at the top. */
	.pair--code {
		align-items: start;
	}
	.pair .prose {
		min-width: 0;
	}
	.pair .prose pre {
		margin: 0;
	}
	/* Code from the notebook goes under the words, in a box as wide as its longest line. Where the
	   page is narrower than that, the code scrolls sideways in its box. */
	.code-box {
		max-width: none;
		min-width: 0;
	}
	.code-box pre {
		box-sizing: border-box;
		width: fit-content;
		max-width: 100%;
	}

	/* The list of contents: a row for each chapter, with its numbered steps beside it. */
	.toc {
		display: grid;
		gap: var(--space-3);
		padding-bottom: 4rem;
	}
	.toc__label {
		font: var(--type-caption);
		color: var(--muted);
	}
	.toc__list,
	.toc__steps {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.toc__row {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 0 5rem;
		align-items: start;
		padding-block: var(--space-2);
		border-top: 1px solid var(--line);
	}
	.toc__steps {
		columns: 2;
		column-gap: var(--space-6);
	}
	.toc__steps li {
		break-inside: avoid;
	}
	.toc a {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 2.25rem;
		color: var(--ink);
		text-decoration: none;
		border-radius: var(--radius-sm);
	}
	.toc__chapter {
		font: var(--type-heading-sm);
		font-weight: 700;
	}
	.toc__n {
		flex: none;
		min-width: 2ch;
		text-align: right;
		font: var(--type-caption);
		color: var(--accent);
	}

	/* A heading links to itself, so that its address can be copied. The # after it shows when the
	   heading is pointed at. It is joined to the last word, so it never wraps onto a line alone,
	   and it is not read out. */
	.anchor {
		color: inherit;
		text-decoration: none;
		border-radius: var(--radius-sm);
	}
	.anchor::after {
		content: '\00a0#';
		content: '\00a0#' / '';
		color: var(--muted);
		font-weight: 400;
		opacity: 0;
		transition: opacity var(--time-fast) linear;
	}
	h2:hover .anchor::after,
	h3:hover .anchor::after,
	.anchor:focus-visible::after {
		opacity: 1;
	}
	.toc a:focus-visible,
	.anchor:focus-visible {
		outline: var(--focus-width) solid var(--accent);
		outline-offset: var(--focus-offset);
	}
	h2[id] {
		scroll-margin-top: var(--space-8);
	}
	h3[id] {
		scroll-margin-top: 5rem;
	}

	/* A chapter opens with its title and a few lines. */
	.chapter {
		display: grid;
		gap: var(--space-3);
		padding-block: 7rem 3rem;
		border-top: 1px solid var(--line);
	}
	.chapter > p {
		max-width: var(--measure-text);
	}

	/* A part is one numbered step. */
	.part {
		display: grid;
		gap: 3.5rem;
		padding-block: 5rem;
		border-top: 1px solid var(--line);
	}
	.chapter + .part {
		border-top: 0;
		padding-top: 2rem;
	}
	.part__n {
		justify-self: start;
		box-sizing: border-box;
		display: grid;
		place-items: center;
		min-width: 2rem;
		height: 2rem;
		padding-inline: var(--space-1);
		border: var(--stroke) solid var(--accent);
		border-radius: var(--radius-sm);
		font: var(--type-label);
		color: var(--accent);
	}

	/* A trio: three facts side by side. */
	.trio {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-8);
	}
	.trio > div {
		display: grid;
		gap: var(--space-2);
		align-content: start;
	}
	.trio h3 {
		font: var(--type-heading-sm);
		font-weight: 700;
	}
	.trio__when {
		font: var(--type-small);
		color: var(--accent);
	}
	.trio .num {
		font-size: 1.75rem;
		line-height: 2.25rem;
		font-weight: 700;
	}
	.trio small {
		font: var(--type-small);
		color: var(--muted);
	}
	/* The three dates are joined by a line, with a mark at each one. */
	.trio--time > div {
		position: relative;
		padding-top: var(--space-6);
	}
	.trio--time > div::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: calc(-1 * var(--space-8));
		border-top: 1px solid var(--line);
	}
	.trio--time > div:last-child::before {
		right: 0;
	}
	.trio--time > div::after {
		content: '';
		position: absolute;
		top: -4px;
		left: 0;
		width: 9px;
		height: 9px;
		border-radius: 2px;
		background: var(--accent);
	}

	/* A step with no picture beside it: words, then something as wide as the page. */
	.wide-pic {
		display: grid;
		gap: var(--space-8);
	}
	.wide-pic__words {
		display: grid;
		gap: var(--space-4);
		max-width: var(--measure-text);
	}

	/* A function as three boxes: what goes in, the function, and what comes out. */
	.map {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 5.5rem minmax(0, 1fr) 5.5rem minmax(0, 1fr);
		align-items: stretch;
		font: var(--type-small);
	}
	.map__box {
		display: grid;
		align-content: start;
		gap: var(--space-1);
		padding: var(--space-4);
		border: var(--stroke) solid var(--ink);
		border-radius: var(--radius);
	}
	.map__box strong {
		font: var(--type-heading-sm);
		font-weight: 700;
	}
	.map__box--on {
		border-color: var(--accent);
	}
	.map__go {
		display: grid;
		align-content: center;
		justify-items: center;
		color: var(--muted);
		text-align: center;
	}
	/* Two arrows: the one across shows here, the one down when the boxes are stacked. */
	.map__go b {
		font-size: 1.25rem;
		font-weight: 500;
		color: var(--ink);
	}
	.map__go b + b {
		display: none;
	}
	.maps {
		display: grid;
		gap: var(--space-6);
	}
	.maps__label {
		font: var(--type-caption);
		color: var(--muted);
		margin-bottom: calc(-1 * var(--space-3));
	}

	/* The sections after the steps. */
	.end {
		display: grid;
		gap: var(--space-6);
		padding-block: 5rem;
		border-top: 1px solid var(--line);
	}
	.end__lead {
		max-width: var(--measure-text);
	}
	.use {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: var(--space-8) 5rem;
		align-items: start;
	}
	.use > div {
		display: grid;
		gap: var(--space-4);
	}

	/* Tables: the sums worked out in the text. */
	.sums {
		width: 100%;
	}
	.prose tbody th {
		font-weight: 400;
		border-bottom-color: var(--line);
	}
	.sums tfoot th,
	.sums tfoot td {
		font-weight: 700;
		border-bottom: 0;
	}
	.sums .hot {
		color: var(--accent);
	}
	/* The table of nudges keeps its width on a phone, and scrolls sideways in its box. */
	.table-box {
		overflow-x: auto;
	}
	.votes {
		min-width: 32rem;
	}

	@media (hover: hover) {
		.toc a:hover,
		.anchor:hover::after {
			color: var(--accent);
		}
	}
	/* With no pointer to hover with, the # always shows. */
	@media (hover: none) {
		.anchor::after {
			opacity: 1;
		}
	}
	@media (pointer: coarse) {
		.toc a {
			min-height: 2.75rem;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.anchor::after {
			transition: none;
		}
	}

	/* Tablet and phone: one column, with each picture under its words. */
	@media (max-width: 48rem) {
		.trio {
			grid-template-columns: minmax(0, 1fr);
			gap: var(--space-6);
		}
		.trio--time > div::before {
			right: 0;
		}
		.chapter {
			padding-block: 4rem 2rem;
		}
		.map {
			grid-template-columns: minmax(0, 1fr);
		}
		.map__go {
			display: flex;
			justify-content: center;
			gap: var(--space-2);
			padding-block: var(--space-2);
		}
		.map__go b {
			display: none;
		}
		.map__go b + b {
			display: inline;
		}
		.toc__row {
			grid-template-columns: minmax(0, 1fr);
		}
		.toc__steps {
			padding-bottom: var(--space-2);
		}
		.pair,
		.use {
			grid-template-columns: minmax(0, 1fr);
		}
		.part,
		.end {
			padding-block: 4rem;
		}
		.pair--first {
			padding-block: var(--space-6) 4rem;
		}
	}
	@media (max-width: 40rem) {
		.wide {
			padding-inline: var(--space-4);
		}
		.toc__steps {
			columns: 1;
		}
		.part h3 {
			font-size: 1.125rem;
			line-height: 1.75rem;
		}
		.pair .display {
			font-size: 1.75rem;
			line-height: 2.25rem;
		}
	}
</style>
