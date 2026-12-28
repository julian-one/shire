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
	<button
		class="btn control"
		type="button"
		onclick={() => {
			life.reset();
		}}
	>
		<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
			<path
				d="M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z"
			/>
		</svg>
		Reset
	</button>
	<p class="statusline readings">
		<span>Generation {life.generation}</span>
		{#if life.population > 0}
			<span>Population {life.population}</span>
		{:else}
			<span>Everything died. It happens. Press Reset.</span>
		{/if}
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
