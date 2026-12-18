<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { ArrowLeftIcon, HouseIcon } from 'phosphor-svelte';

	const notFound = $derived(page.status === 404);
	const title = $derived(notFound ? 'Page not found' : 'Something went wrong');
	const message = $derived(
		notFound
			? 'The page you’re looking for doesn’t exist or has moved.'
			: 'An unexpected error occurred. Please try again in a moment.'
	);
	const homeHref = $derived(
		page.data.user ? resolve('/(authenticated)/home') : resolve('/(public)')
	);
</script>

<svelte:head>
	<title>{title} · julian-one</title>
</svelte:head>

<section>
	<div>
		<div>
			<p>{page.status}</p>
			<h1>{title}</h1>
			<p>{message}</p>
		</div>
		<div>
			<a href={homeHref}>
				<HouseIcon aria-hidden="true" />
				Take me home
			</a>
			<button
				type="button"
				onclick={() => {
					history.back();
				}}
			>
				<ArrowLeftIcon aria-hidden="true" />
				Go back
			</button>
		</div>
	</div>
</section>
