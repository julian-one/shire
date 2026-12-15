<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import Footer from '#lib/components/Footer.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import Toasts from '#lib/components/Toasts.svelte';

	let { data, children }: LayoutProps = $props();
</script>

<svelte:head>
	<link href={favicon} rel="icon" />
	<script>
		try {
			if (localStorage.getItem('theme') === 'light') {
				document.documentElement.dataset.theme = 'light';
			}
		} catch {}
	</script>
</svelte:head>

<div class="flex min-h-dvh flex-col">
	<Navbar user={data.user} />
	<main id="content" class="mx-auto flex w-full grow flex-col p-8">
		{@render children()}
	</main>
	<Footer />
</div>

<Toasts />
