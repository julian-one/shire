<script lang="ts">
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Projects · julian-one</title>
	<meta name="description" content="What I've made." />
</svelte:head>

<div class="page">
	<div class="blocks">
		<div>
			<h1 class="title">Projects</h1>
			<p class="heading-sm lead">What I've made.</p>
		</div>
		<ul class="projects">
			<li class="project project--featured">
				<svg class="project__cell" viewBox="-32 -37 64 64" aria-hidden="true">
					<path
						d="M-6.2 -25.4Q0.0 -29.0 6.2 -25.4L14.5 -20.6Q20.8 -17.0 20.8 -9.8L20.8 -0.2Q20.8 7.0 14.5 10.6L6.2 15.4Q0.0 19.0 -6.2 15.4L-14.5 10.6Q-20.8 7.0 -20.8 -0.2L-20.8 -9.8Q-20.8 -17.0 -14.5 -20.6Z"
					/>
				</svg>
				<div class="project__body">
					<h3 class="project__title">
						<a class="link" href={resolve('/(public)/projects/life')}>Game of Life</a>
					</h3>
					<p class="project__text">
						A board of cells that live and die by 3 rules. Filled means alive.
					</p>
					<p class="statusline">
						<span>Featured</span><span>2026</span><span>TypeScript</span><span>Canvas</span>
					</p>
				</div>
			</li>
		</ul>
	</div>
</div>

<style>
	.blocks {
		display: flex;
		flex-direction: column;
		gap: var(--space-6);
	}
	.lead {
		margin: var(--space-3) 0 0;
	}
</style>
