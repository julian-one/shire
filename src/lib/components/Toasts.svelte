<script lang="ts">
	import { ToastStore, ToastType } from '#lib/stores/toasts.svelte.js';
	import { tick } from 'svelte';
	import { flip } from 'svelte/animate';
	import { prefersReducedMotion } from 'svelte/motion';
	import { fly } from 'svelte/transition';
	import { CaretDownIcon, CheckCircleIcon, WarningCircleIcon, XIcon } from 'phosphor-svelte';

	const stackId = $props.id();
	const duration = $derived(prefersReducedMotion.current ? 0 : 200);
	const collapsed = $derived(!ToastStore.expanded);

	let region: HTMLElement | undefined;
	let returnTo: HTMLElement | undefined;

	async function dismiss(id: string) {
		const hadFocus = region?.contains(document.activeElement) ?? false;
		const index = ToastStore.toasts.findIndex((toast) => {
			return toast.id === id;
		});
		ToastStore.remove(id);
		if (!hadFocus) {
			ToastStore.focus(false);
			return;
		}
		await tick();
		let next = ToastStore.toasts[index];
		if (!next) {
			next = ToastStore.toasts[index - 1];
		}
		if (!next) {
			returnTo?.focus();
			returnTo = undefined;
			return;
		}
		const button = region?.querySelector(`[data-dismiss="${next.id}"]`);
		if (button instanceof HTMLElement) {
			button.focus();
			return;
		}
		ToastStore.focus(false);
	}

	function onfocusin(event: FocusEvent & { currentTarget: HTMLElement }) {
		const previous = event.relatedTarget;
		const fromOutside = previous instanceof HTMLElement && !event.currentTarget.contains(previous);
		if (fromOutside) {
			returnTo = previous;
		}
		ToastStore.focus(true);
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.key !== 'Escape') {
			return;
		}
		const target = event.target;
		const inside = target instanceof Node && region?.contains(target);
		if (!inside) {
			return;
		}
		if (ToastStore.expanded) {
			ToastStore.collapse();
			return;
		}
		const newest = ToastStore.toasts[0];
		if (newest) {
			dismiss(newest.id);
		}
	}

	function onfocusout(event: FocusEvent & { currentTarget: HTMLElement }) {
		const next = event.relatedTarget;
		if (next instanceof Node && event.currentTarget.contains(next)) {
			return;
		}
		returnTo = undefined;
		ToastStore.focus(false);
	}
</script>

<svelte:window {onkeydown} />

<svelte:document
	onvisibilitychange={() => {
		ToastStore.background(document.hidden);
	}}
/>

<section
	bind:this={region}
	aria-label="Notifications"
	onmouseenter={() => {
		ToastStore.hover(true);
	}}
	onmouseleave={() => {
		ToastStore.hover(false);
	}}
	{onfocusin}
	{onfocusout}
>
	<div id={stackId} aria-live="polite">
		{#each ToastStore.toasts as toast, index (toast.id)}
			{@const isError = toast.type === ToastType.Error}
			<div
				animate:flip={{ duration }}
				transition:fly={{ y: -16, duration }}
				role={isError ? 'alert' : undefined}
				inert={collapsed && index > 0}
			>
				{#if isError}
					<WarningCircleIcon aria-hidden="true" />
				{:else}
					<CheckCircleIcon aria-hidden="true" />
				{/if}
				<p>
					<strong>{toast.title}</strong>
					{#if toast.body}
						{toast.body}
					{/if}
				</p>
				{#if ToastStore.toasts.length > 1}
					<button
						type="button"
						aria-label="All notifications"
						aria-expanded={ToastStore.expanded}
						aria-controls={stackId}
						onclick={() => {
							ToastStore.toggle();
						}}
					>
						<CaretDownIcon aria-hidden="true" />
					</button>
				{/if}
				<button
					type="button"
					aria-label="Dismiss"
					data-dismiss={toast.id}
					onclick={() => {
						dismiss(toast.id);
					}}
				>
					<XIcon aria-hidden="true" />
				</button>
			</div>
		{/each}
	</div>
</section>
