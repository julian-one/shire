<script lang="ts">
	import { goto } from '$app/navigation';
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	import AuthController from '#lib/controllers/auth.js';
	import { ToastStore } from '#lib/stores/toasts.svelte.js';

	const auth = new AuthController();

	const projectsHref = resolve('/(public)/projects');
	const aboutHref = resolve('/(public)/about');

	const onProjects = $derived(page.url.pathname.startsWith(projectsHref));
	const onAbout = $derived(page.url.pathname.startsWith(aboutHref));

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

<header class="bar">
	<nav class="nav" aria-label="Main">
		<a class="nav__site" href={resolve('/(public)')} aria-label="julian-one, home">
			julian-<img class="nav__mark" src={asset('mark.svg')} alt="" width="24" height="24" />ne
		</a>
		<a class="nav__link" href={projectsHref} aria-current={onProjects ? 'page' : undefined}>
			Projects
		</a>
		<a class="nav__link" href={aboutHref} aria-current={onAbout ? 'page' : undefined}>About</a>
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
	.bar {
		padding-inline: var(--space-6);
	}
	.nav {
		padding-block: var(--space-6);
	}
	/* Signing out is an action, so it is a button; it is drawn as one more nav link. */
	.signout {
		margin: 0;
		padding-inline: 0;
		border: 0;
		background: none;
		font: inherit;
		cursor: pointer;
	}
	@media (max-width: 40rem) {
		.bar {
			padding-inline: var(--space-4);
		}
	}
</style>
