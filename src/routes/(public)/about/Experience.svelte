<script lang="ts">
	import { asset } from '$app/paths';
	import { DesktopTowerIcon, GraduationCapIcon } from 'phosphor-svelte';

	type Logo = {
		alt: string;
		light: string;
	};

	type BlurbLink = {
		label: string;
		href: string;
		after: string;
	};

	type Entry = {
		period: string;
		name: string;
		role: string;
		blurb: string;
		blurbLink?: BlurbLink;
		icon: typeof DesktopTowerIcon;
		logos: Logo[];
		current?: boolean;
		detour?: boolean;
	};

	const entries: Entry[] = [
		{
			period: '2023 – Now',
			name: 'Westhill Global',
			role: 'Senior Software Engineer, Full Stack · Remote',
			blurb:
				'Startup building a digital managed-repair platform for insurers, homeowners and contractors. I lead the team behind its internal and external products, own the platform from requirements through delivery, and have rearchitected core systems to scale better and cost less.',
			icon: DesktopTowerIcon,
			logos: [
				{
					alt: 'Westhill',
					light: asset('logos/westhill-light.svg')
				}
			],
			current: true
		},
		{
			period: '2022 – 2023',
			name: 'Dish Network',
			role: 'Senior Software Engineer, Backend · Denver',
			blurb:
				'Sole senior backend engineer on the Retail Wireless Digital Interactions team, building the services and infrastructure behind Boost Mobile’s customer apps. I inherited serverless microservices that struggled with cold starts and moved them onto containers, making them faster and more reliable.',
			icon: DesktopTowerIcon,
			logos: [
				{
					alt: 'Dish Wireless',
					light: asset('logos/dish-light.svg')
				},
				{ alt: 'Boost Mobile', light: asset('logos/boost-mobile.svg') }
			]
		},
		{
			period: '2020 – 2022',
			name: 'University of Colorado Denver',
			role: 'MS, Computer Science · Certificate in Software Engineering',
			blurb:
				'Graduate program in computer science with a certificate in software engineering, spanning software architecture, algorithms and operating systems through security, deep learning and big data. I finished with a thesis in computer graphics on photorealistic rendering, bringing models built in Blender into an OpenGL pipeline.',
			icon: GraduationCapIcon,
			logos: [
				{
					alt: 'University of Colorado Denver',
					light: asset('logos/cu-denver-light.svg')
				}
			]
		},
		{
			period: '2017 – 2020',
			name: 'UCLA David Geffen School of Medicine',
			role: 'Program Analyst II & III, Full Stack · Los Angeles',
			blurb:
				'Built web apps for medical research in HIPAA-regulated environments alongside system administrators, developers and student workers, and helped move the group from on-premise servers to the cloud.',
			icon: DesktopTowerIcon,
			logos: [
				{
					alt: 'UCLA David Geffen School of Medicine',
					light: asset('logos/ucla-light.svg')
				}
			]
		},
		{
			period: 'Summer 2016',
			name: 'Mayo Clinic',
			role: 'Medical Physics Fellow · Phoenix',
			blurb:
				'Summer fellowship in medical physics with Dr. Wei Liu, working on intensity-modulated proton therapy planning. I extended a treatment-plan optimizer from a single weighted objective to a multi-objective search that maps out a Pareto front of plans.',
			icon: DesktopTowerIcon,
			logos: [
				{
					alt: 'Mayo Clinic',
					light: asset('logos/mayo-light.svg')
				}
			],
			detour: true
		},
		{
			period: '2013 – 2017',
			name: 'Pitzer College',
			role: 'BA, Biophysics · Claremont',
			blurb:
				'Biophysics through the Keck Science Department, with coursework across the Claremont Colleges: math at Pomona, computer science and engineering at Harvey Mudd. I spent two semesters turning the Mayo research into my senior thesis.',
			icon: GraduationCapIcon,
			logos: [{ alt: 'Pitzer College', light: asset('logos/pitzer.svg') }]
		},
		{
			period: 'Class of 2013',
			name: 'Texas Military Institute',
			role: 'High school · San Antonio',
			blurb:
				'College-prep school where AP Physics and AP Computer Science gave me an early start in the two subjects that later shaped my degree and career. I was also a ',
			blurbLink: {
				label: 'first-team all-district linebacker',
				href: 'https://tminewsroom.com/2012/11/27/panthers-garner-district-football-honors/',
				after: ' in 2012.'
			},
			icon: GraduationCapIcon,
			logos: [
				{
					alt: 'Texas Military Institute crest',
					light: asset('logos/tmi-light.svg')
				}
			]
		}
	];

	const lastIndex = entries.length - 1;
</script>

<ul>
	{#each entries as entry, index (entry.name)}
		<li>
			{#if entry.detour}
				<span aria-hidden="true"></span>
				<img src={asset('timeline/fork-light.svg')} alt="" aria-hidden="true" />
				<span aria-hidden="true"></span>
				<span>
					<entry.icon aria-hidden="true" />
				</span>
				<img src={asset('timeline/merge-light.svg')} alt="" aria-hidden="true" />
			{:else}
				{#if index < lastIndex}
					<hr />
				{/if}
				<div>
					<entry.icon aria-hidden="true" />
				</div>
			{/if}
			<div>
				<p>
					{entry.period}
				</p>
				{#if entry.logos.length > 0}
					<div>
						{#each entry.logos as logo (logo.alt)}
							<img src={logo.light} alt={logo.alt} />
						{/each}
					</div>
				{/if}
				<h2>{entry.name}</h2>
				<p>{entry.role}</p>
				<p>
					{entry.blurb}{#if entry.blurbLink}<a
							href={entry.blurbLink.href}
							target="_blank"
							rel="external noopener"
						>
							{entry.blurbLink.label}
						</a>{entry.blurbLink.after}{/if}
				</p>
			</div>
			{#if !entry.detour && index < lastIndex}
				<hr />
			{/if}
		</li>
	{/each}
</ul>
