<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	// Cells are placed by x, which counts half cells, and y, which counts rows. The portrait is
	// at 0,1.
	const links = [
		{
			x: 1,
			y: 0,
			href: resolve('/(public)/about/projects'),
			label: 'Projects',
			note: "See what's keeping me busy"
		},
		{
			x: 2,
			y: 1,
			href: resolve('/(public)/about/experience'),
			label: 'Experience',
			note: 'Trace my flight path'
		},
		{
			x: 1,
			y: 2,
			href: resolve('/(public)/about/technologies'),
			label: 'Technologies',
			note: 'Comb through my toolbelt'
		}
	];

	// The empty cells around them. Those above the first row are left out on narrow screens.
	const quietCells = [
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
</script>

<svelte:head>
	<title>About · julian-one</title>
	<meta name="description" content="Curious by nature, builder by trade." />
</svelte:head>

<div class="site__main site__main--center">
	<div class="page">
		<div class="hello">
			<div class="hello__words">
				<p class="hello__small">Hello</p>
				<h1 class="hello__name">I'm Julian</h1>
				<p class="hello__line">
					<strong>Curious</strong> by nature, <strong>builder</strong> by trade.
				</p>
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
				<figure class="portrait comb__cell" style:--x={0} style:--y={1}>
					<img
						class="portrait__photo"
						src={asset('portrait.jpg')}
						alt="Portrait of Julian, smiling"
						width="640"
						height="640"
					/>
					<svg class="portrait__edge" viewBox={hexViewBox} aria-hidden="true">
						<path d={hexPath} />
					</svg>
				</figure>
				<nav aria-label="More about me">
					{#each links as link (link.label)}
						<a
							class="hex hex--link comb__cell"
							style:--x={link.x}
							style:--y={link.y}
							href={link.href}
						>
							<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
								<path class="hex__shape" d={hexPath} />
							</svg>
							<span class="hex__in">
								<span class="hex__label">{link.label}</span>
								<span class="hex__note">{link.note}</span>
							</span>
						</a>
					{/each}
				</nav>
			</div>
		</div>
	</div>
</div>
