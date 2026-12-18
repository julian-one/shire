<script lang="ts">
	import '#lib/styles/tokens.css';
	import '#lib/styles/base.css';
	import '#lib/styles/bundle.css';
	import type { LayoutProps } from './$types';
	import Footer from '#lib/components/Footer.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import Toasts from '#lib/components/Toasts.svelte';

	let { children }: LayoutProps = $props();
</script>

<a class="skip-link" href="#main">Skip to content</a>

<div class="shell">
	<Navbar />
	<main id="main">
		{@render children()}
	</main>
	<Footer />
</div>

<Toasts />

<style>
	/* One full-height column: the Nav on top, the Footer at the bottom, the page between. */
	.shell {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
		box-sizing: border-box;
		overflow: hidden;
	}
	main {
		position: relative;
		display: flex;
		flex: 1 0 auto;
		flex-direction: column;
	}
	/* A page placed straight in this column would shrink to the width of its content, because its
	   side margins are auto. Give it the full width, less its gutters. */
	main > :global(.page) {
		width: calc(100% - 2 * var(--space-6));
	}
	@media (max-width: 40rem) {
		main > :global(.page) {
			width: calc(100% - 2 * var(--space-4));
		}
	}
</style>
