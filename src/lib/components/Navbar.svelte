<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';

	const projectsHref = resolve('/(public)/projects');
	const aboutHref = resolve('/(public)/about');

	const onProjects = $derived(page.url.pathname.startsWith(projectsHref));
	const onAbout = $derived(page.url.pathname.startsWith(aboutHref));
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
	</nav>
</header>

<style>
	.bar {
		padding-inline: var(--space-6);
	}
	.nav {
		padding-block: var(--space-6);
	}
	@media (max-width: 40rem) {
		.bar {
			padding-inline: var(--space-4);
		}
	}
</style>
