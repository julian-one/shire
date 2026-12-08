<script lang="ts">
	import LifeControls from './LifeControls.svelte';
	import { life } from '#lib/stores/life.svelte.js';
</script>

<svelte:head>
	<title>julian-one</title>
</svelte:head>

<canvas
	{@attach life.attach}
	class="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full text-base-content"
	aria-hidden="true"
></canvas>
<LifeControls />
