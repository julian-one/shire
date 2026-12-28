<script lang="ts">
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	// The empty cells around the missing one. x counts half cells and y counts rows. The cells
	// above the first row are left out on narrow screens.
	const quietCells = [
		{ x: 1, y: 0, opacity: 0.8 },
		{ x: 1, y: 2, opacity: 0.8 },
		{ x: -1, y: 0, opacity: 0.8 },
		{ x: 3, y: 0, opacity: 0.55 },
		{ x: -1, y: 2, opacity: 0.8 },
		{ x: 3, y: 2, opacity: 0.55 },
		{ x: 4, y: 1, opacity: 0.4 },
		{ x: 0, y: -1, opacity: 0.3 },
		{ x: 2, y: -1, opacity: 0.4 },
		{ x: 0, y: 3, opacity: 0.4 },
		{ x: 2, y: 3, opacity: 0.3 },
		{ x: 4, y: -1, opacity: 0.18 },
		{ x: 5, y: 0, opacity: 0.18 },
		{ x: 5, y: 2, opacity: 0.2 },
		{ x: 4, y: 3, opacity: 0.18 }
	];

	const notFound = $derived(page.status === 404);
	const title = $derived(notFound ? 'No such page' : 'Something went wrong');
	const tabTitle = $derived(notFound ? 'Page not found' : 'Something went wrong · julian-one');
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
	<title>{tabTitle}</title>
</svelte:head>

<div class="site__main site__main--center">
	<div class="page">
		<div class="hello">
			<div class="hello__words">
				<p class="notfound__number">{page.status}</p>
				<h1 class="title">{title}</h1>
				<p>{message}</p>
			</div>
			<div class="comb">
				<div aria-hidden="true">
					{#each quietCells as cell (`${cell.x},${cell.y}`)}
						<div
							class="hex hex--quiet comb__cell"
							class:comb__cell--top={cell.y < 0}
							style:--x={cell.x}
							style:--y={cell.y}
							style:opacity={cell.opacity}
						>
							<svg class="hex__svg" viewBox={hexViewBox}>
								<path class="hex__shape" d={hexPath} />
							</svg>
						</div>
					{/each}
				</div>
				<div
					class="hex hex--missing comb__cell"
					style:--x={0}
					style:--y={1}
					role="img"
					aria-label="A honeycomb with one cell missing, and a bee in a hard hat checking the plan"
				>
					<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
						<path class="hex__shape" d={hexPath} />
					</svg>
					<span class="hex__in">
						<img
							class="notfound__bee"
							src={asset('bee-builder.svg')}
							alt=""
							width="128"
							height="122"
						/>
					</span>
				</div>
				<a class="hex hex--link comb__cell" style:--x={2} style:--y={1} href={homeHref}>
					<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
						<path class="hex__shape" d={hexPath} />
					</svg>
					<span class="hex__in"><span class="hex__label">Go home</span></span>
				</a>
			</div>
		</div>
	</div>
</div>
