<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import AuthController from '#lib/controllers/auth.js';
	import { ToastStore } from '#lib/stores/toasts.svelte.js';

	const auth = new AuthController();

	const aboutHref = resolve('/(public)/about');
	const projectsHref = resolve('/(public)/projects');

	// The About link is lit on the About page itself, and on the pages it leads to.
	const aboutCurrent = $derived.by(() => {
		const path = page.url.pathname;
		if (path === aboutHref) {
			return 'page';
		}
		if (path.startsWith(`${aboutHref}/`)) {
			return 'true';
		}
		if (path === projectsHref || path.startsWith(`${projectsHref}/`)) {
			return 'true';
		}
		return undefined;
	});

	let signingOut = $state(false);

	async function logout() {
		if (signingOut) {
			return;
		}
		signingOut = true;
		try {
			await auth.logout();
		} catch {
			ToastStore.error('Could not sign out.', 'Check your connection and try again.');
			signingOut = false;
			return;
		}
		await goto(resolve('/(unauthenticated)/login'), { invalidateAll: true });
		signingOut = false;
	}
</script>

<header class="site__bar">
	<nav class="nav" aria-label="Main">
		<a class="nav__site" href={resolve('/(public)')} aria-label="julian-one, home">
			julian-<svg class="nav__mark" viewBox="-25.45 -28.6 50.9 57.2" aria-hidden="true">
				<path
					d="M-6.2 -20.4Q0.0 -24.0 6.2 -20.4L14.5 -15.6Q20.8 -12.0 20.8 -4.8L20.8 4.8Q20.8 12.0 14.5 15.6L6.2 20.4Q0.0 24.0 -6.2 20.4L-14.5 15.6Q-20.8 12.0 -20.8 4.8L-20.8 -4.8Q-20.8 -12.0 -14.5 -15.6Z"
				/>
			</svg>ne
		</a>
		<a class="nav__link" href={aboutHref} aria-current={aboutCurrent}>About</a>
		{#if page.data.user}
			<button class="nav__link signout" type="button" aria-busy={signingOut} onclick={logout}>
				{#if signingOut}
					Signing out
				{:else}
					Sign out
				{/if}
			</button>
		{/if}
	</nav>
</header>

<style>
	/* Signing out is an action, so it is a button; it is drawn as one more nav link. */
	.signout {
		margin: 0;
		padding-inline: 0;
		border: 0;
		background: none;
		font: inherit;
		cursor: pointer;
	}
	/* On phones the gutters match the page's own. */
	@media (max-width: 40rem) {
		.site__bar {
			padding-inline: var(--space-4);
		}
	}
</style>
