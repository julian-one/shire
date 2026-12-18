<script lang="ts">
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';

	const notFound = $derived(page.status === 404);
	const title = $derived(notFound ? 'No such page' : 'Something went wrong');
	const message = $derived(
		notFound
			? "The page you were looking for isn't here. It may have moved, or it may never have existed. Either way, home is one click away."
			: 'Error: that page failed to load. Wait a moment and try again, or go home.'
	);
	const homeHref = $derived(
		page.data.user ? resolve('/(authenticated)/home') : resolve('/(public)')
	);
</script>

<svelte:head>
	<title>{title} · julian-one</title>
</svelte:head>

<div class="comb-stage">
	<div class="comb-fade" aria-hidden="true"></div>
	<div class="page">
		<div class="stage">
			<div class="notfound">
				<div class="notfound__words">
					<p class="notfound__number">{page.status}</p>
					<h1 class="title">{title}</h1>
					<p>{message}</p>
					<div class="actions">
						<a class="btn btn--primary" href={homeHref}>
							Go home
							<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
								<path
									d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"
								/>
							</svg>
						</a>
						<button
							class="btn"
							type="button"
							onclick={() => {
								history.back();
							}}
						>
							<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
								<path
									d="M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z"
								/>
							</svg>
							Go back
						</button>
					</div>
				</div>
				<div class="notfound__picture">
					<div class="comb-field">
						<img class="comb" src={asset('honeycomb-honey.svg')} alt="" />
					</div>
					<svg
						class="honeycomb"
						viewBox="0 0 337.7 240.0"
						role="img"
						aria-label="A honeycomb with one cell missing, and a bee in a hard hat checking the plan"
					>
						<path
							class="honeycomb__ring ring"
							d="M225.1 89.8Q228.0 88.1 230.9 89.8L234.7 92.0Q237.6 93.7 237.6 97.0L237.6 101.4Q237.6 104.8 234.7 106.4L230.9 108.6Q228.0 110.3 225.1 108.6L221.3 106.4Q218.4 104.8 218.4 101.4L218.4 97.0Q218.4 93.7 221.3 92.0ZM249.1 89.8Q252.0 88.1 254.9 89.8L258.7 92.0Q261.6 93.7 261.6 97.0L261.6 101.4Q261.6 104.8 258.7 106.4L254.9 108.6Q252.0 110.3 249.1 108.6L245.3 106.4Q242.4 104.8 242.4 101.4L242.4 97.0Q242.4 93.7 245.3 92.0ZM261.1 110.6Q264.0 108.9 266.9 110.6L270.7 112.8Q273.6 114.5 273.6 117.8L273.6 122.2Q273.6 125.5 270.7 127.2L266.9 129.4Q264.0 131.1 261.1 129.4L257.3 127.2Q254.4 125.5 254.4 122.2L254.4 117.8Q254.4 114.5 257.3 112.8ZM225.1 131.4Q228.0 129.7 230.9 131.4L234.7 133.6Q237.6 135.2 237.6 138.6L237.6 143.0Q237.6 146.3 234.7 148.0L230.9 150.2Q228.0 151.9 225.1 150.2L221.3 148.0Q218.4 146.3 218.4 143.0L218.4 138.6Q218.4 135.2 221.3 133.6ZM249.1 131.4Q252.0 129.7 254.9 131.4L258.7 133.6Q261.6 135.2 261.6 138.6L261.6 143.0Q261.6 146.3 258.7 148.0L254.9 150.2Q252.0 151.9 249.1 150.2L245.3 148.0Q242.4 146.3 242.4 143.0L242.4 138.6Q242.4 135.2 245.3 133.6Z"
						/>
						<path
							class="patch"
							d="M212.8 109.5Q216.0 107.6 219.2 109.5L223.5 112.0Q226.7 113.8 226.7 117.5L226.7 122.5Q226.7 126.2 223.5 128.0L219.2 130.5Q216.0 132.4 212.8 130.5L208.5 128.0Q205.3 126.2 205.3 122.5L205.3 117.5Q205.3 113.8 208.5 112.0Z"
						/>
						<path
							class="honeycomb__gone"
							d="M212.8 109.5Q216.0 107.6 219.2 109.5L223.5 112.0Q226.7 113.8 226.7 117.5L226.7 122.5Q226.7 126.2 223.5 128.0L219.2 130.5Q216.0 132.4 212.8 130.5L208.5 128.0Q205.3 126.2 205.3 122.5L205.3 117.5Q205.3 113.8 208.5 112.0Z"
						/>
						<path
							class="honeycomb__lit"
							d="M236.7 109.4Q240.0 107.5 243.3 109.4L247.6 111.9Q250.8 113.7 250.8 117.5L250.8 122.5Q250.8 126.3 247.6 128.1L243.3 130.6Q240.0 132.5 236.7 130.6L232.4 128.1Q229.2 126.3 229.2 122.5L229.2 117.5Q229.2 113.7 232.4 111.9Z"
						/>
						<path
							class="honeycomb__lit"
							d="M238.93 131.24L241.07 131.24C241.07 135.68 243.56 138.35 243.56 143.68A3.56 3.56 0 0 1 236.44 143.68C236.44 138.35 238.93 135.68 238.93 131.24Z"
						/>
					</svg>
					<img
						class="notfound__bee"
						src={asset('bee-builder.svg')}
						alt=""
						width="128"
						height="122"
					/>
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.stage {
		padding-block: var(--space-8);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
	}
	/* The ring takes the logo's heavy outline. */
	.ring {
		stroke-width: 3.84px;
	}
	/* A patch of the ground color under the missing cell, so the comb behind does not show through. */
	.patch {
		fill: var(--bg);
		stroke: var(--bg);
		stroke-width: 3px;
	}
</style>
