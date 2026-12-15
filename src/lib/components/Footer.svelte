<script lang="ts">
	import { asset } from '$app/paths';
	import { FilePdfIcon, GithubLogoIcon, LinkedinLogoIcon } from 'phosphor-svelte';
</script>

<footer class="flex min-h-16 items-center border-t border-base-300 bg-base-100 p-2">
	<nav aria-label="Footer">
		<ul class="flex items-center gap-1">
			<li class="tooltip tooltip-right" data-tip="Resume">
				<a
					class="btn btn-circle btn-ghost"
					href={asset('JulianRoberts_Resume.pdf')}
					target="_blank"
					download="JulianRoberts_Resume.pdf"
					aria-label="Resume"
				>
					<FilePdfIcon class="size-5" aria-hidden="true" />
				</a>
			</li>
			<li class="tooltip" data-tip="GitHub">
				<a
					class="btn btn-circle btn-ghost"
					href="https://github.com/julian-one"
					target="_blank"
					rel="me"
					aria-label="GitHub"
				>
					<GithubLogoIcon class="size-5" aria-hidden="true" />
				</a>
			</li>
			<li class="tooltip" data-tip="LinkedIn">
				<a
					class="btn btn-circle btn-ghost"
					href="https://www.linkedin.com/in/julian-one/"
					target="_blank"
					rel="me"
					aria-label="LinkedIn"
				>
					<LinkedinLogoIcon class="size-5" aria-hidden="true" />
				</a>
			</li>
		</ul>
	</nav>
</footer>
