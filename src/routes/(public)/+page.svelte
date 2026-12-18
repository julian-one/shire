<script lang="ts">
	import LifeControls from './LifeControls.svelte';
	import { life } from '#lib/stores/life.svelte.js';
</script>

<svelte:head>
	<title>julian-one</title>
</svelte:head>

<canvas {@attach life.attach} aria-hidden="true"></canvas>
<LifeControls />
