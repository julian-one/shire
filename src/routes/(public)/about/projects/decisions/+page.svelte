<script lang="ts">
	import { resolve } from '$app/paths';
	import '../lessons.css';
	import results from './results.json';
	let threshold = $state(50);
	let penalty = $state(4);
	const bins = results.Network.test;
	const peak = Math.max(...bins.map(([left, stayed]) => left + stayed));
	function evaluate(cut: number, missCost: number, data = bins) {
		let hits = 0,
			alarms = 0,
			missed = 0,
			quiet = 0;
		data.forEach(([left, stayed], score) => {
			if (score >= cut) {
				hits += left;
				alarms += stayed;
			} else {
				missed += left;
				quiet += stayed;
			}
		});
		return { hits, alarms, missed, quiet, cost: alarms + missed * missCost };
	}
	function choose(data: number[][], cost: number) {
		let best = 0;
		for (let t = 1; t <= 100; t++) {
			if (evaluate(t, cost, data).cost < evaluate(best, cost, data).cost) best = t;
		}
		return best;
	}
	const counts = $derived(evaluate(threshold, penalty));
	const best = $derived(choose(results.Network.validation, penalty));
	const comparison = Object.entries(results).map(([name, model]) => {
		const cut = choose(model.validation, 4);
		return { name, cut, ...evaluate(cut, 4, model.test) };
	});
	function percent(n: number, d: number) {
		return d ? Math.round((100 * n) / d) + '%' : '—';
	}

	// Verbatim excerpts from knobs/churn/thresholds.ipynb
	const example = `def evaluate(scores, left, cutoff, miss_cost):
    flagged = scores >= cutoff
    hits = np.sum(flagged & left)
    alarms = np.sum(flagged & ~left)
    missed = np.sum(~flagged & left)
    cost = alarms + missed * miss_cost
    return hits, alarms, missed, cost`;
	const followUp = `def choose(scores, left, miss_cost):
    costs = [evaluate(scores, left, t, miss_cost)[-1]
             for t in range(101)]
    return int(np.argmin(costs))`;
</script>

<svelte:head>
	<title>How machines decide · julian-one</title><meta
		name="description"
		content="Change a bank’s churn threshold and count the customers it misses, the false alarms and the cost of each decision."
	/>
</svelte:head>
<article class="lesson">
	<section>
		<div>
			<p class="statusline">03 / Neural networks</p>
			<h1 class="display">How machines decide</h1>
			<p class="heading-sm">What if a less accurate prediction makes a better call list?</p>
			<p>
				My first deep learning assignment asked which customers would leave a bank. Leaving is
				called churn. A model can give each customer a score, an estimate of how likely they are to
				leave. Someone still has to choose when to act.
			</p>
			<p>
				I rebuilt the assignment in NumPy. Of the 1,500 customers I kept aside for testing, 309
				left. At a 50% cutoff the network caught 136 of them. Slide down to 20% and watch both kinds
				of mistakes change.
			</p>
		</div>
		<figure>
			<svg
				viewBox="0 0 340 168"
				role="img"
				aria-label="Customer scores from zero to one hundred. The cutoff is {threshold} percent. {counts.hits +
					counts.alarms} customers flagged."
			>
				<rect
					x={20 + threshold * 3}
					y="16"
					width={300 - threshold * 3}
					height="120"
					fill="var(--accent)"
					opacity=".09"
				/>
				{#each [0, 25, 50, 75, 100] as tick (tick)}
					<path d={'M' + (20 + tick * 3) + ' 16v120'} stroke="var(--line)" stroke-dasharray="2 3" />
					<text x={20 + tick * 3} y="155" text-anchor="middle" fill="currentColor" font-size="10">
						{tick}%
					</text>
				{/each}
				{#each bins as [left, stayed], i (i)}
					{@const unit = 116 / peak}
					<rect
						x={20 + 3 * i}
						y={136 - stayed * unit}
						width="2.6"
						height={stayed * unit}
						fill={i >= threshold ? 'var(--accent)' : 'currentColor'}
						opacity=".35"
					/>
					<rect
						x={20 + 3 * i}
						y={136 - (left + stayed) * unit}
						width="2.6"
						height={left * unit}
						fill={i >= threshold ? 'var(--accent)' : 'currentColor'}
					/>
				{/each}
				<path
					d={'M' + (20 + threshold * 3) + ' 16v120'}
					stroke="var(--accent)"
					stroke-width="1.5"
				/>
			</svg>
			<label>
				Flag scores at or above <output>{threshold}%</output><input
					type="range"
					min="0"
					max="100"
					bind:value={threshold}
				/>
			</label>
			<figcaption>
				Each bar spans one percentage point. The solid portion counts departures and the faded
				portion counts customers who stayed. Amber marks the {counts.hits + counts.alarms} flagged for
				a call.
			</figcaption>
		</figure>
	</section>
	<section>
		<div>
			<h2>Two ways to be wrong</h2>
			<p>
				Flag someone who stays and you spend time on an unnecessary call. Miss someone who leaves
				and you lose the chance to ask what went wrong.
			</p>
			<p>
				<b>Precision</b> asks how many people on the list actually left. <b>Recall</b> asks how many of
				the people who left made it onto the list.
			</p>
			<p>
				Try 100%. Nobody gets a call. You still get 1,191 of 1,500 decisions right, while missing
				every departure.
			</p>
		</div>
		<figure>
			<label>
				Cutoff · <output>{threshold}%</output><input
					type="range"
					min="0"
					max="100"
					bind:value={threshold}
				/>
			</label>
			<table>
				<thead><tr><th>Decision</th><th>Left</th><th>Stayed</th></tr></thead>
				<tbody>
					<tr><th>Flagged</th><td>{counts.hits}</td><td><strong>{counts.alarms}</strong></td></tr>
					<tr>
						<th>Passed over</th><td><strong>{counts.missed}</strong></td><td>{counts.quiet}</td>
					</tr>
				</tbody>
			</table>
			<p class="numbers">
				Precision {percent(counts.hits, counts.hits + counts.alarms)} · Recall {percent(
					counts.hits,
					counts.hits + counts.missed
				)}
			</p>
			<figcaption>
				Amber counts are errors. Precision is undefined when the list is empty.
			</figcaption>
		</figure>
	</section>
	<section>
		<div>
			<h2>What is a miss worth?</h2>
			<p>
				Give each false alarm a cost of one point. Suppose a missed departure costs four. Lowering
				the cutoff can be worth it even if you make more mistakes overall.
			</p>
			<p>
				I used 1,500 separate validation rows to pick the cheapest cutoff. With a four-point
				penalty, that was 20%. On the test set, the network then caught 105 more departures and
				raised 237 more false alarms than at 50%.
			</p>
			<p>
				That saved 183 points even as accuracy fell from 85.6% to 76.8%. Change the penalty to see
				which cutoff the validation data suggests. The slider lets you explore other choices on the
				test set.
			</p>
		</div>
		<figure>
			<label>
				Cost per miss · <output>{penalty}</output><input
					type="range"
					min="1"
					max="10"
					bind:value={penalty}
				/>
			</label>
			<label>
				Cutoff · <output>{threshold}%</output><input
					type="range"
					min="0"
					max="100"
					bind:value={threshold}
				/>
			</label>
			<p class="numbers">
				{counts.alarms} × 1 + {counts.missed} × {penalty} = <strong>{counts.cost} points</strong>
			</p>
			<figcaption>
				Test cost at 50% is {evaluate(50, penalty).cost}. The validation choice of {best}% costs {evaluate(
					best,
					penalty
				).cost} on the test set.
			</figcaption>
		</figure>
	</section>
	<section>
		<div>
			<h2>Did the hidden layer help?</h2>
			<p>
				I trained logistic regression and a network with 16 hidden neurons on the same 7,000 rows
				from the <a href="https://github.com/sharmaroshan/Churn-Modelling-Dataset">
					Churn Modelling dataset
				</a>. Both learned from 13 inputs, including age, account balance and product count. I
				excluded names and identifiers.
			</p>
			<p>
				At four points per miss, both models chose 20% on validation. The network caught 30 more
				departures with 47 fewer false alarms. The data can tell us who left. Whether calling would
				have helped takes a separate experiment.
			</p>
		</div>
		<figure>
			<table>
				<thead><tr><th>Model</th><th>Misses</th><th>Alarms</th><th>Cost</th></tr></thead><tbody>
					<tr><th>Always stay</th><td>309</td><td>0</td><td>1236</td></tr>
					{#each comparison as row (row.name)}
						<tr>
							<th>{row.name} · {row.cut}%</th><td>{row.missed}</td><td>{row.alarms}</td><td>
								{row.cost}
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
			<figcaption>
				Fixed comparison on 1,500 test rows. A miss costs four points and a false alarm costs one.
				These are example costs.
			</figcaption>
		</figure>
	</section>
	<section>
		<div>
			<h2>From scores to a call list</h2>
			<p>
				The notebook trains both models from scratch. These functions count the mistakes and choose
				a cutoff on validation scores. The sliders use the same counts, grouped by whole percentage
				point. No customer records are sent to this page.
			</p>
			<p>
				Run the examples in <a
					href="https://github.com/julian-one/knobs/blob/main/churn/thresholds.ipynb"
				>
					churn/thresholds.ipynb
				</a>
				in the <a href="https://github.com/julian-one/knobs">knobs repository</a>.
			</p>
		</div>
		<figure class="prose">
			<pre><code>{example}</code></pre>
			<pre><code>{followUp}</code></pre>
			<figcaption>
				The sweep tries all 101 whole percentages. If several tie, NumPy returns the first minimum.
			</figcaption>
		</figure>
	</section>
	<nav>
		<a href={resolve('/(public)/about/projects/convolution')}>← How machines see</a><a
			href={resolve('/(public)/about/projects')}
		>
			All projects
		</a>
	</nav>
</article>
