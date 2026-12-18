<script lang="ts">
	import { asset } from '$app/paths';
	import {
		ArrowsDownUpIcon,
		CaretRightIcon,
		CheckIcon,
		CodeIcon,
		CubeIcon,
		GridFourIcon,
		PulseIcon,
		TreeStructureIcon
	} from 'phosphor-svelte';

	type SortId = 'az' | 'za' | 'newest' | 'oldest';

	type Sort = {
		id: SortId;
		label: string;
		summary: string;
	};

	type Project = {
		name: string;
		year: number;
		icon: typeof CodeIcon;
		tag?: string;
		builtWith: { name: string; logo: string; wide?: boolean }[];
		github?: string;
	};

	const sorts: Sort[] = [
		{ id: 'az', label: 'A to Z', summary: 'A to Z' },
		{ id: 'za', label: 'Z to A', summary: 'Z to A' },
		{ id: 'newest', label: 'Newest to oldest', summary: 'newest to oldest' },
		{ id: 'oldest', label: 'Oldest to newest', summary: 'oldest to newest' }
	];

	const projects: Project[] = [
		{
			name: 'Proton Therapy Planning',
			year: 2017,
			icon: PulseIcon,
			tag: 'Research',
			builtWith: [
				{ name: 'C', logo: asset('logos/c.svg') },
				{ name: 'C++', logo: asset('logos/cpp.svg') }
			]
		},
		{
			name: 'Photorealistic Rendering',
			year: 2022,
			icon: CubeIcon,
			tag: 'Research',
			builtWith: [
				{
					name: 'OpenGL',
					logo: asset('logos/opengl.svg'),
					wide: true
				}
			]
		},
		{
			name: 'Shire',
			year: 2025,
			icon: CodeIcon,
			tag: 'Web',
			builtWith: [
				{ name: 'Svelte', logo: asset('logos/svelte.svg') },
				{ name: 'Go', logo: asset('logos/go.svg') }
			],
			github: 'https://github.com/julian-one/shire'
		},
		{
			name: 'Data Structures',
			year: 2026,
			icon: TreeStructureIcon,
			tag: 'Interactive',
			builtWith: []
		},
		{
			name: 'Game of Life',
			year: 2026,
			icon: GridFourIcon,
			tag: 'Interactive',
			builtWith: [{ name: 'TypeScript', logo: asset('logos/typescript.svg') }],
			github: 'https://github.com/julian-one/gol'
		}
	];

	let sort = $state<SortId>('newest');
	let menu: HTMLElement | undefined;

	const activeSort = $derived(
		sorts.find((option) => {
			return option.id === sort;
		})
	);
	const activeSummary = $derived(activeSort ? activeSort.summary : 'newest to oldest');

	const sortedProjects = $derived(
		[...projects].sort((a, b) => {
			const byName = a.name.localeCompare(b.name);
			if (sort === 'az') {
				return byName;
			}
			if (sort === 'za') {
				return -byName;
			}
			if (a.year === b.year) {
				return byName;
			}
			if (sort === 'oldest') {
				return a.year - b.year;
			}
			return b.year - a.year;
		})
	);
</script>

<div>
	<button
		type="button"
		popovertarget="project-sort"
		aria-label="Sort projects, sorted {activeSummary}"
	>
		<ArrowsDownUpIcon aria-hidden="true" />
	</button>
	<div bind:this={menu} id="project-sort" popover>
		<ul aria-label="Sort projects">
			{#each sorts as option (option.id)}
				<li>
					<button
						type="button"
						aria-pressed={sort === option.id}
						onclick={() => {
							sort = option.id;
							menu?.hidePopover();
						}}
					>
						<span>{option.label}</span>
						{#if sort === option.id}
							<CheckIcon aria-hidden="true" />
						{/if}
					</button>
				</li>
			{/each}
		</ul>
	</div>
</div>

<ul>
	{#each sortedProjects as project (project.name)}
		<li>
			<div>
				<div>
					<span>
						<project.icon aria-hidden="true" />
					</span>
					<div>
						{#if project.tag}
							<span>{project.tag}</span>
						{/if}
						{#if project.builtWith.length > 0}
							<ul aria-label="Built with">
								{#each project.builtWith as technology (technology.name)}
									<li>
										<img src={technology.logo} alt={technology.name} title={technology.name} />
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				</div>
				<h2>{project.name}</h2>
				{#if project.github}
					<div>
						<a href={project.github} target="_blank" rel="external noopener">
							View on GitHub
							<CaretRightIcon aria-hidden="true" />
						</a>
					</div>
				{/if}
			</div>
		</li>
	{/each}
</ul>
