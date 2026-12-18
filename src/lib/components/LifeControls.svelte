<script lang="ts">
	import { PauseIcon, PlayIcon, SkipForwardIcon } from 'phosphor-svelte';
	import { life } from '#lib/stores/life.svelte.js';
</script>

<section aria-labelledby="life-title">
	<div>
		<h2 id="life-title">Game of Life</h2>
		<div>
			<button
				type="button"
				onclick={() => {
					life.toggle();
				}}
			>
				{#if life.running}
					<PauseIcon aria-hidden="true" />
					Pause
				{:else}
					<PlayIcon aria-hidden="true" />
					Play
				{/if}
			</button>
			<button
				type="button"
				aria-label="Step one generation"
				disabled={life.running}
				onclick={() => {
					life.step();
				}}
			>
				<SkipForwardIcon aria-hidden="true" />
			</button>
			<dl>
				<div>
					<dt>Generation</dt>
					<dd>{life.generation}</dd>
				</div>
				<div>
					<dt>Population</dt>
					<dd>{life.population}</dd>
				</div>
			</dl>
		</div>
	</div>
</section>
