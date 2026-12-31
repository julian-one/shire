<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		// Whether the figure is playing. The Pause and Play button turns it off and on.
		running: boolean;
		// Puts the figure back to its start. A figure with nothing to put back leaves it out.
		onreset?: () => void;
		// The readings on the left, each in a span.
		children: Snippet;
	};

	let { running = $bindable(), onreset, children }: Props = $props();
</script>

<div class="bar">
	<p class="statusline">{@render children()}</p>
	<span class="actions">
		{#if onreset}
			<button class="action" type="button" onclick={onreset}>
				<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
					<path
						d="M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z"
					/>
				</svg>
				Reset
			</button>
		{/if}
		<button
			class="action"
			type="button"
			onclick={() => {
				running = !running;
			}}
		>
			{#if running}
				<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
					<path
						d="M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z"
					/>
				</svg>
				Pause
			{:else}
				<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
					<path
						d="M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z"
					/>
				</svg>
				Play
			{/if}
		</button>
	</span>
</div>

<style>
	/* Under a figure that plays: its readings on the left, and quiet buttons on the right. */
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0 var(--space-4);
	}
	.statusline {
		margin: 0;
	}
	.actions {
		display: flex;
		align-items: center;
		gap: var(--space-4);
		margin-left: auto;
	}
	.action {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		min-height: 2.75rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--muted);
		font: var(--type-small);
		cursor: pointer;
	}
	.action:focus-visible {
		outline: var(--focus-width) solid var(--accent);
		border-radius: var(--radius-sm);
	}
	@media (hover: hover) {
		.action:hover {
			color: var(--accent);
		}
	}
</style>
