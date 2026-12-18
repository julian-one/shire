<script lang="ts">
	import { asset } from '$app/paths';
</script>

<svelte:head>
	<title>About · julian-one</title>
	<meta name="description" content="Curious by nature, builder by trade." />
</svelte:head>

<div class="fill">
	<div class="page">
		<div class="middle">
			<figure class="portrait pic">
				<div class="pic__comb">
					<img class="comb" src={asset('honeycomb.svg')} alt="" />
				</div>
				<img
					class="portrait__photo"
					src={asset('portrait.jpg')}
					alt="Julian, smiling"
					width="640"
					height="640"
				/>
			</figure>
			<div class="words">
				<h1 class="heading-lg">Welcome back to the hive mind.<br />We're Julian.</h1>
				<p class="heading-sm">
					<strong>Curious</strong> by nature, <strong>builder</strong> by trade.
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	/* The page fills the space between the Nav and the Footer, with its content in the middle.
	   The top and bottom edges fade, so the comb behind the portrait has no hard edge. */
	.fill {
		position: relative;
		display: flex;
		flex: 1 0 auto;
		flex-direction: column;
		overflow: hidden;
		mask-image: linear-gradient(
			to bottom,
			transparent 0,
			#000 5rem,
			#000 calc(100% - 4rem),
			transparent 100%
		);
	}
	.fill > .page {
		display: flex;
		flex: 1 0 auto;
		flex-direction: column;
	}
	.middle {
		display: flex;
		flex: 1 0 auto;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-6);
		padding-block: var(--space-8);
		text-align: center;
	}
	.portrait.pic {
		position: relative;
		width: 12rem;
	}
	.pic .portrait__photo {
		position: relative;
		z-index: 1;
	}
	.pic__comb {
		position: absolute;
		z-index: -1;
		left: -100%;
		top: -100%;
		width: 300%;
		pointer-events: none;
	}
	.words {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-4);
		min-width: 0;
	}
	.words > * {
		margin: 0;
	}
	.words strong {
		color: var(--accent);
		font-weight: 700;
	}
</style>
