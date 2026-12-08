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

<section class="hero grow py-12 md:py-24">
	<div class="hero-content w-full max-w-md flex-col gap-8 p-0 text-center">
		<div class="flex flex-col items-center gap-3">
			<p class="text-7xl font-light tracking-tighter md:text-8xl lg:text-9xl">{page.status}</p>
			<h1 class="text-2xl font-semibold md:text-3xl">{title}</h1>
			<p class="text-balance md:text-lg">{message}</p>
		</div>
		<div class="flex w-full flex-col gap-3 md:w-auto md:flex-row">
			<a class="btn btn-primary" href={homeHref}>
				<HouseIcon class="size-5" aria-hidden="true" />
				Take me home
			</a>
			<button
				class="btn btn-ghost"
				type="button"
				onclick={() => {
					history.back();
				}}
			>
				<ArrowLeftIcon class="size-5" aria-hidden="true" />
				Go back
			</button>
		</div>
	</div>
</section>
