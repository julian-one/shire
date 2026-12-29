<script lang="ts">
	import { resolve } from '$app/paths';
	import HexLink from '#lib/components/HexLink.svelte';

	type Props = {
		// The page this is on, which is left out of the links.
		current: 'experience' | 'projects' | 'technologies';
	};

	let { current }: Props = $props();
</script>

<nav class="more" aria-label="More about me">
	<p class="more__label">More about me</p>
	<div class="more__links">
		{#if current !== 'experience'}
			<HexLink href={resolve('/(public)/about/experience')} label="Experience" />
		{/if}
		{#if current !== 'projects'}
			<HexLink href={resolve('/(public)/about/projects')} label="Projects" />
		{/if}
		{#if current !== 'technologies'}
			<HexLink href={resolve('/(public)/about/technologies')} label="Technologies" />
		{/if}
	</div>
</nav>
