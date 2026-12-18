<script lang="ts">
	import { life } from '#lib/stores/life.svelte.js';
</script>

<div class="board__controls">
	<button
		class="btn btn--primary control"
		type="button"
		onclick={() => {
			life.toggle();
		}}
	>
		{#if life.running}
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
	<button
		class="btn control"
		type="button"
		disabled={life.running}
		onclick={() => {
			life.step();
		}}
	>
		<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
			<path
				d="M200,28a12,12,0,0,0-12,12v62l-113.45-71A20,20,0,0,0,44,47.88V208.12A20,20,0,0,0,74.55,225L188,154v62a12,12,0,0,0,24,0V40A12,12,0,0,0,200,28ZM68,200.73V55.27L184.3,128Z"
			/>
		</svg>
		Step
	</button>
	<p class="statusline readings">
		<span>Generation {life.generation}</span><span>Population {life.population}</span>
	</p>
</div>

<style>
	.control {
		min-width: 6rem;
	}
	.readings {
		margin-left: auto;
	}
</style>
