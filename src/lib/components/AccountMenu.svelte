<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import AuthController from '#lib/controllers/auth.js';
	import { ToastStore } from '#lib/stores/toasts.svelte.js';
	import type { User } from '#lib/types/user.js';
	import { GearIcon, SignOutIcon } from 'phosphor-svelte';

	let { user }: { user: User } = $props();

	const auth = new AuthController();
	const settingsHref = resolve('/(authenticated)/settings');
	const initial = $derived(user.username.charAt(0).toUpperCase());
	const onSettings = $derived(page.url.pathname === settingsHref);

	let menu: HTMLElement | undefined;

	async function logout() {
		try {
			await auth.logout();
		} catch {
			ToastStore.error('Sign out failed.', 'Please try again.');
			return;
		}
		await goto(resolve('/(unauthenticated)/login'), { invalidateAll: true });
	}
</script>

<button type="button" popovertarget="account-menu" aria-label="Account menu for {user.username}">
	{initial}
</button>
<div bind:this={menu} id="account-menu" popover>
	<div>
		<div>
			<span>{user.username}</span>
			<span>{user.email}</span>
		</div>
	</div>
	<ul>
		<li>
			<a
				href={settingsHref}
				aria-current={onSettings ? 'page' : undefined}
				onclick={() => {
					menu?.hidePopover();
				}}
			>
				<GearIcon aria-hidden="true" />
				Settings
			</a>
		</li>
		<li>
			<button type="button" onclick={logout}>
				<SignOutIcon aria-hidden="true" />
				Sign out
			</button>
		</li>
	</ul>
</div>
