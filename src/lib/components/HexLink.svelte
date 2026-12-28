<script lang="ts">
	import type { ResolvedPathname } from '$app/types';

	type Props = {
		href: ResolvedPathname;
		label: string;
	};

	let { href, label }: Props = $props();

	// One small hexagon cell. It is drawn twice: the outline, and the fill that fades in.
	const cell =
		'M7.5 0.95q3.2-1.9 6.4 0l4.3 2.5q3.2 1.9 3.2 5.6v4.9q0 3.7-3.2 5.6l-4.3 2.5q-3.2 1.9-6.4 0l-4.3-2.5q-3.2-1.9-3.2-5.6v-4.9q0-3.7 3.2-5.6z';
</script>

<a class="hex-link" {href}>
	<svg class="hex-link__cell" viewBox="-1.5 -1.5 24.4 26" aria-hidden="true">
		<path d={cell} />
		<path class="hex-link__fill" d={cell} />
	</svg>
	<span class="link">{label}</span>
</a>
