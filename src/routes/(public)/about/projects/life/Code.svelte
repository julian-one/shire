<script lang="ts">
	type Props = {
		// The code, one line under the other. A line that is only a comment is drawn quieter.
		code: string;
	};

	let { code }: Props = $props();

	const lines = $derived(
		code.split('\n').map((line) => {
			return `${line}\n`;
		})
	);
</script>

<div class="prose">
	<pre><code
			>{#each lines as line, index (index)}{#if line.trimStart().startsWith('//')}<span
						class="comment">{line}</span
					>{:else}{line}{/if}{/each}</code
		></pre>
</div>

<style>
	/* It may be narrower than its longest line, which then scrolls sideways. */
	.prose {
		min-width: 0;
	}
	code {
		font-family: inherit;
	}
</style>
