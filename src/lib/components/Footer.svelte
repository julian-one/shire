<script lang="ts">
	import { asset } from '$app/paths';
	import { FilePdfIcon, GithubLogoIcon, LinkedinLogoIcon } from 'phosphor-svelte';
</script>

<footer>
	<nav aria-label="Footer">
		<ul>
			<li data-tip="Resume">
				<a
					href={asset('JulianRoberts_Resume.pdf')}
					target="_blank"
					download="JulianRoberts_Resume.pdf"
					aria-label="Resume"
				>
					<FilePdfIcon aria-hidden="true" />
				</a>
			</li>
			<li data-tip="GitHub">
				<a href="https://github.com/julian-one" target="_blank" rel="me" aria-label="GitHub">
					<GithubLogoIcon aria-hidden="true" />
				</a>
			</li>
			<li data-tip="LinkedIn">
				<a
					href="https://www.linkedin.com/in/julian-one/"
					target="_blank"
					rel="me"
					aria-label="LinkedIn"
				>
					<LinkedinLogoIcon aria-hidden="true" />
				</a>
			</li>
		</ul>
	</nav>
</footer>
