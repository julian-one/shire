<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { resolve } from '$app/paths';
	import CardArt from './CardArt.svelte';
	import Comb from './Comb.svelte';
	import SectionNav from '#lib/components/SectionNav.svelte';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	// A tag starts with the logo of a language or tool, or with a line icon for a kind of data.
	type Tag = {
		label: string;
		logo?: string;
		icon?: string;
	};

	type Project = {
		art: ComponentProps<typeof CardArt>['name'];
		href: string;
		title: string;
		text: string;
		tags: Tag[];
		// Where the project sits on the comb. Without a place, it takes the next free cell.
		place?: string;
	};

	const c: Tag = { label: 'C', logo: '/technologies/c.svg' };
	const cpp: Tag = { label: 'C++', logo: '/technologies/cpp.svg' };
	const python: Tag = { label: 'Python', logo: '/technologies/python.svg' };
	const jupyter: Tag = { label: 'Jupyter notebooks', logo: '/technologies/jupyter.svg' };

	const projects: Project[] = [
		{
			art: 'life',
			href: resolve('/(public)/about/projects/life'),
			title: 'Game of Life',
			text: "Conway's Game of Life, animated on a canvas.",
			tags: [
				{ label: 'TypeScript', logo: '/technologies/typescript.svg' },
				{ label: 'npm package', logo: '/technologies/npm.svg' }
			]
		},
		{
			art: 'data-structures',
			href: resolve('/(public)/about/projects/data-structures'),
			title: 'Data structures',
			text: 'Lists, trees and tables, built by hand to see how they work.',
			tags: [c, cpp]
		},
		{
			art: 'algorithms',
			href: resolve('/(public)/about/projects/algorithms'),
			title: 'Algorithms',
			text: 'Sorting and searching, measured by the time and space they cost.',
			tags: [c, cpp],
			place: 'work--side work--side-right'
		},
		{
			art: 'neural',
			href: resolve('/(public)/about/projects/neural'),
			title: 'How machines learn',
			text: 'Neural networks, from a single neuron to a network that learns.',
			tags: [python, jupyter],
			place: 'work--below'
		},
		{
			art: 'convolution',
			href: resolve('/(public)/about/projects/convolution'),
			title: 'How machines see',
			text: 'Move a handwritten digit and watch a filter find its edges.',
			tags: [python, jupyter],
			place: 'work--third'
		},
		{
			art: 'decisions',
			href: resolve('/(public)/about/projects/decisions'),
			title: 'How machines decide',
			text: 'Choose a cutoff and count the cost of a wrong call.',
			tags: [python, jupyter],
			place: 'work--third work--third-right'
		},
		{
			art: 'mlb',
			href: resolve('/(public)/about/projects/mlb'),
			title: 'MLB Stats API',
			text: "MLB's own data, free and live, starting with the 30 major league clubs.",
			tags: [
				{ label: 'Bash', logo: '/technologies/bash.svg' },
				{
					label: 'Live data',
					icon: 'M9.5 8a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0M4.5 4.5a5 5 0 0 0 0 7M11.5 4.5a5 5 0 0 1 0 7'
				}
			],
			place: 'work--side work--side-left work--side-low'
		},
		{
			art: 'lahman',
			href: resolve('/(public)/about/projects/mlb/lahman'),
			title: 'Lahman database',
			text: 'The basics of every season, in tidy tables.',
			tags: [{ label: 'Season totals', icon: 'M11.5 3.5h-7l4 4.5-4 4.5h7' }],
			place: 'work--below'
		},
		{
			art: 'statcast',
			href: resolve('/(public)/about/projects/mlb/statcast'),
			title: 'Statcast',
			text: 'Every pitch since 2015, followed through one player.',
			tags: [
				{
					label: 'Pitch-level data',
					icon: 'M12.5 8a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0M8 1.5v3.5M8 11v3.5M1.5 8H5M11 8h3.5'
				}
			],
			place: 'work--side work--side-right work--side-low'
		},
		{
			art: 'retrosheet',
			href: resolve('/(public)/about/projects/mlb/retrosheet'),
			title: 'Retrosheet',
			text: 'Play-by-play history, for looking at game situations.',
			tags: [
				{
					label: 'Play-by-play',
					icon: 'M3 4.5h1M6.5 4.5H13M3 8h1M6.5 8H13M3 11.5h1M6.5 11.5H13'
				}
			],
			place: 'work--third'
		},
		{
			art: 'fangraphs',
			href: resolve('/(public)/about/projects/mlb/fangraphs'),
			title: 'FanGraphs',
			text: 'Sabermetric leaderboards, with the stats already calculated.',
			tags: [{ label: 'Advanced stats', icon: 'M3.5 13V9M8 13V3.5M12.5 13V7' }],
			place: 'work--third work--third-right'
		},
		{
			art: 'baseball-reference',
			href: resolve('/(public)/about/projects/mlb/baseball-reference'),
			title: 'Baseball-Reference',
			text: 'The historical record, for checking the numbers.',
			tags: [
				{
					label: 'Historical record',
					icon: 'M13.5 8a5.5 5.5 0 1 1-11 0a5.5 5.5 0 1 1 11 0M8 5v3l2 1.5'
				}
			],
			place: 'work--below'
		},
		{
			art: 'rockies-jobs',
			href: resolve('/(public)/about/projects/rockies-jobs'),
			title: 'Rockies job watch',
			text: 'Keeping an eye out for job openings with the Colorado Rockies.',
			tags: [{ label: 'Job openings', icon: 'M2.5 5.5h11v7.5h-11zM6 5.5V3h4v2.5M2.5 9h11' }],
			place: 'work--side work--side-right work--side-last'
		}
	];
</script>

<svelte:head>
	<title>Projects · julian-one</title>
	<meta name="description" content="What I've made." />
</svelte:head>

<div class="page sections">
	<Comb>
		{#snippet title()}
			<h1 class="title">Projects</h1>
			<p class="page-head__sub">What I've made.</p>
		{/snippet}
		{#each projects as project (project.art)}
			<a class={['hex hex--link work', project.place]} href={project.href}>
				<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
					<defs>
						<clipPath id="work-{project.art}">
							<path d={hexPath} />
						</clipPath>
					</defs>
					<path class="hex__shape" d={hexPath} />
					<g clip-path="url(#work-{project.art})">
						<CardArt name={project.art} />
					</g>
					<path class="work__edge" d={hexPath} />
				</svg>
				<div class="work__words">
					<p class="statusline">
						{#each project.tags as tag (tag.label)}
							<span>
								{#if tag.logo}
									<img class="tag" src={tag.logo} alt="" />
								{:else if tag.icon}
									<svg class="tag tag--line" viewBox="0 0 16 16" aria-hidden="true">
										<path d={tag.icon} />
									</svg>
								{/if}{tag.label}
							</span>
						{/each}
					</p>
					<h2 class="work__title">{project.title}</h2>
					<p class="work__text">{project.text}</p>
				</div>
			</a>
		{/each}
	</Comb>

	<SectionNav current="projects" />
</div>

<style>
	/* The rows of the comb hold two cells and three cells in turn. A row of three is one cell in the
	   middle and one on each side of it. The comb is six rows tall, so a row is 15.78% of its height. */
	@media (min-width: 48.01rem) {
		.work--below {
			grid-column: 1 / -1;
			justify-self: center;
			width: 50%;
			margin-top: -14.66%;
		}
		.work--third {
			grid-column: 1;
			margin-top: -29.32%;
		}
		.work--third-right {
			grid-column: 2;
		}
		.work--side {
			position: absolute;
			top: 15.78%;
			width: 50%;
		}
		.work--side-left {
			left: -25%;
		}
		.work--side-right {
			left: 75%;
		}
		.work--side-low {
			top: 47.33%;
		}
		.work--side-last {
			top: 78.88%;
		}
	}

	/* The small logo or icon before each tag. */
	.tag {
		width: 0.875rem;
		height: 0.875rem;
		margin-right: 0.3em;
		object-fit: contain;
		vertical-align: -0.15em;
	}
	.tag--line {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.25;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
</style>
