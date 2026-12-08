<script lang="ts">
	import { resolve } from '$app/paths';
	import AccountMenu from '#lib/components/AccountMenu.svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import type { User } from '#lib/types/user.js';
	import { ListIcon } from 'phosphor-svelte';

	let { user }: { user?: User } = $props();

	const homeHref = $derived(user ? resolve('/(authenticated)/home') : resolve('/(public)'));
</script>

<header class="navbar bg-base-100 shadow-sm">
	<div class="navbar-start">
		<nav class="dropdown" aria-label="Site">
			<div tabindex="0" role="button" class="btn btn-circle btn-ghost" aria-label="Site menu">
				<ListIcon class="size-5" aria-hidden="true" />
			</div>
			<ul
				tabindex="-1"
				class="dropdown-content menu z-1 mt-3 w-52 rounded-box bg-base-100 p-2 shadow"
			>
				<li>
					<a
						href={resolve('/(public)/about')}
						onclick={(event) => {
							event.currentTarget.blur();
						}}
					>
						About me
					</a>
				</li>
				<li>
					<a
						href="{resolve('/(public)/about')}?tab=contact"
						onclick={(event) => {
							event.currentTarget.blur();
						}}
					>
						Contact
					</a>
				</li>
			</ul>
		</nav>
	</div>
	<div class="navbar-center">
		<a class="btn btn-ghost text-xl" href={homeHref}>julian-one</a>
	</div>
	<div class="navbar-end">
		{#if user}
			<AccountMenu {user} />
		{:else}
			<ThemeToggle />
		{/if}
	</div>
</header>
