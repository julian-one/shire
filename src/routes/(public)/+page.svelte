<script lang="ts">
	import { resolve } from '$app/paths';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';
</script>

<svelte:head>
	<title>julian-one</title>
	<meta name="description" content="Julian's playground and portfolio." />
</svelte:head>

<div class="site__main site__main--center">
	<h1 class="visually-hidden">julian-one</h1>
	<a class="hex hex--link hex--line start" href={resolve('/(public)/about')} aria-label="About">
		<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
			<!-- pathLength counts the outline as 1 long, so that the line can draw itself. -->
			<path class="hex__shape" pathLength="1" d={hexPath} />
		</svg>
	</a>
</div>

<style>
	.start {
		width: 9rem;
		margin-inline: auto;
	}
</style>
