<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Footer from '#lib/components/Footer.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import Toasts from '#lib/components/Toasts.svelte';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link href={favicon} rel="icon" />
</svelte:head>

<div>
	<Navbar user={data.user} />
	<main id="content">
		{@render children()}
	</main>
	<Footer />
</div>

<Toasts />
