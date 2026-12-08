<script lang="ts">
	import { PauseIcon, PlayIcon, SkipForwardIcon } from 'phosphor-svelte';
	import { life } from '#lib/stores/life.svelte.js';
</script>

<section
	class="absolute inset-x-0 bottom-1 flex justify-center md:static md:-mt-6 md:h-0 md:items-start md:justify-end"
	aria-labelledby="life-title"
>
	<div
		class="card items-center gap-1 border-base-300 bg-base-100 p-1 card-border md:flex-row md:gap-3 md:ps-3"
	>
		<h2 id="life-title" class="text-xs text-secondary md:text-sm">Game of Life</h2>
		<div class="flex items-center gap-1">
			<button
				class="btn h-11 w-24"
				type="button"
				onclick={() => {
					life.toggle();
				}}
			>
				{#if life.running}
					<PauseIcon class="size-5" aria-hidden="true" />
					Pause
				{:else}
					<PlayIcon class="size-5" aria-hidden="true" />
					Play
				{/if}
			</button>
			<button
				class="btn btn-square size-11 btn-ghost"
				type="button"
				aria-label="Step one generation"
				disabled={life.running}
				onclick={() => {
					life.step();
				}}
			>
				<SkipForwardIcon class="size-5" aria-hidden="true" />
			</button>
			<dl class="stats rounded-none">
				<div class="stat px-2 py-0">
					<dt class="stat-title text-xs text-secondary">Generation</dt>
					<dd class="stat-value min-w-14 text-lg tabular-nums">{life.generation}</dd>
				</div>
				<div class="stat px-2 py-0">
					<dt class="stat-title text-xs text-secondary">Population</dt>
					<dd class="stat-value min-w-14 text-lg tabular-nums">{life.population}</dd>
				</div>
			</dl>
		</div>
	</div>
</section>
