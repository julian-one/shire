<script lang="ts">
	import { ToastStore, ToastType } from '#lib/stores/toasts.svelte.js';
	import { tick } from 'svelte';

	const stackId = $props.id();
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
	class="toasts"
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
	<div class="toasts__stack" id={stackId} aria-live="polite">
		{#each ToastStore.toasts as toast, index (toast.id)}
			{@const isError = toast.type === ToastType.Error}
			<div
				class="notice toast"
				class:notice--error={isError}
				class:notice--success={!isError}
				role={isError ? 'alert' : undefined}
				hidden={collapsed && index > 0}
			>
				<p class="toast__text">
					<strong class="notice__label">
						{#if isError}
							<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
								<path
									d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"
								/>
							</svg>
						{:else}
							<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
								<path
									d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"
								/>
							</svg>
						{/if}
						{toast.title}
					</strong>
					{#if toast.body}
						{toast.body}
					{/if}
				</p>
				<div class="toast__actions">
					{#if ToastStore.toasts.length > 1}
						<button
							class="btn"
							type="button"
							aria-expanded={ToastStore.expanded}
							aria-controls={stackId}
							onclick={() => {
								ToastStore.toggle();
							}}
						>
							<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
								<path
									d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"
								/>
							</svg>
							All {ToastStore.toasts.length}
						</button>
					{/if}
					<button
						class="btn"
						type="button"
						data-dismiss={toast.id}
						onclick={() => {
							dismiss(toast.id);
						}}
					>
						Dismiss
					</button>
				</div>
			</div>
		{/each}
	</div>
</section>

<style>
	/* Notices that sit over the page, in the top right corner. They appear and go; nothing slides. */
	.toasts {
		position: fixed;
		z-index: 2;
		top: var(--space-4);
		right: var(--space-4);
		left: var(--space-4);
		display: flex;
		justify-content: flex-end;
		pointer-events: none;
	}
	.toasts__stack {
		display: grid;
		gap: var(--space-3);
		width: 100%;
		max-width: 28rem;
	}
	/* A toast lies over other content, so unlike a Notice in the page it carries the ground color. */
	.toast {
		display: grid;
		gap: var(--space-3);
		background: var(--bg);
		pointer-events: auto;
	}
	.toast[hidden] {
		display: none;
	}
	.toast__text {
		margin: 0;
	}
	.toast__actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: var(--space-3);
	}
</style>
