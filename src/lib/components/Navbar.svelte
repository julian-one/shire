<script lang="ts">
	import { resolve } from '$app/paths';
	import AccountMenu from '#lib/components/AccountMenu.svelte';
	import type { User } from '#lib/types/user.js';
	import { ListIcon } from 'phosphor-svelte';

	let { user }: { user?: User } = $props();

	const homeHref = $derived(user ? resolve('/(authenticated)/home') : resolve('/(public)'));
</script>

<header>
	<div>
		<nav aria-label="Site">
			<div tabindex="0" role="button" aria-label="Site menu">
				<ListIcon aria-hidden="true" />
			</div>
			<ul tabindex="-1">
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
	<div>
		<a href={homeHref}>julian-one</a>
	</div>
	<div>
		{#if user}
			<AccountMenu {user} />
		{/if}
	</div>
</header>
