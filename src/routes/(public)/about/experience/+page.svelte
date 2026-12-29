<script lang="ts">
	import { asset } from '$app/paths';
	import SectionNav from '#lib/components/SectionNav.svelte';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	type Stop = {
		kind: 'Work' | 'Education';
		title: string;
		organization: string;
		text?: string;
		details: string[];
		logo: string;
		// A logo that is taller than it is wide is drawn narrower, so that it fits its cell.
		tallLogo: boolean;
		// How much of its cell the logo fills, for one that looks too large at the usual 70%.
		logoWidth?: string;
	};

	// Newest first.
	const stops: Stop[] = [
		{
			kind: 'Work',
			title: 'Senior Software Engineer (Full Stack)',
			organization: 'Westhill Global',
			text: 'Startup building a digital platform for managed repairs.',
			details: ['Now', 'December 2023 to today', 'Remote'],
			logo: asset('experience/westhill.svg'),
			tallLogo: false
		},
		{
			kind: 'Work',
			title: 'Senior Software Engineer (Backend)',
			organization: 'Dish Network',
			text: 'Telecommunications provider building customer apps for retail wireless.',
			details: ['February 2022 to November 2023', 'Denver, CO'],
			logo: asset('experience/dish.svg'),
			tallLogo: false,
			logoWidth: '64%'
		},
		{
			kind: 'Education',
			title: 'Master of Science in Computer Science',
			organization: 'University of Colorado',
			details: ['August 2020 to May 2022', 'Denver, CO'],
			logo: asset('experience/colorado.svg'),
			tallLogo: true
		},
		{
			kind: 'Work',
			title: 'Program Analyst II & III (Full Stack)',
			organization: 'David Geffen School of Medicine at UCLA',
			text: 'Development group building software for medical researchers and clinicians.',
			details: ['August 2017 to July 2020', 'Los Angeles, CA'],
			logo: asset('experience/ucla.svg'),
			tallLogo: false
		},
		{
			kind: 'Education',
			title: 'Bachelor of Arts in Biophysics',
			organization: 'Pitzer College',
			details: ['August 2013 to May 2017', 'Claremont, CA'],
			logo: asset('experience/pitzer.svg'),
			tallLogo: false,
			logoWidth: '64%'
		}
	];

	// The dotted line that winds from stop to stop. It is drawn twice: quiet, and amber over it.
	const line =
		'M80 112 C80 214 110 224 190 224 L610 224 C690 224 720 234 720 336 C720 438 690 448 610 448 L190 448 C110 448 80 458 80 560 C80 662 110 672 190 672 L610 672 C690 672 720 682 720 784 C720 886 690 896 610 896 L190 896 C110 896 80 906 80 1008';

	// How far the amber has traveled, from 0 to 1. Without scripting the line is complete.
	let progress = $state(1);

	// Moves the amber along with the scroll position. With reduced motion, and on paper, the line
	// is complete.
	function followScroll(path: HTMLElement) {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const update = () => {
			if (reducedMotion.matches) {
				progress = 1;
				return;
			}
			const scrolledTo = window.innerHeight + window.scrollY;
			const atPageEnd = scrolledTo >= document.documentElement.scrollHeight - 4;
			if (atPageEnd) {
				progress = 1;
				return;
			}
			const box = path.getBoundingClientRect();
			const traveled = (window.innerHeight * 0.7 - box.top) / box.height;
			progress = Math.max(0, Math.min(1, traveled));
		};
		const complete = () => {
			progress = 1;
		};

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		window.addEventListener('beforeprint', complete);
		window.addEventListener('afterprint', update);
		reducedMotion.addEventListener('change', update);

		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
			window.removeEventListener('beforeprint', complete);
			window.removeEventListener('afterprint', update);
			reducedMotion.removeEventListener('change', update);
		};
	}
</script>

<svelte:head>
	<title>Experience · julian-one</title>
	<meta name="description" content="Where I've worked and studied." />
</svelte:head>

<div class="page sections">
	<header class="page-head">
		<div>
			<h1 class="title">Experience</h1>
			<p class="page-head__sub">Where I've worked and studied.</p>
		</div>
		<a
			class="btn"
			href={asset('resume.pdf')}
			download="JulianRoberts_Resume.pdf"
			aria-label="Download full resume (PDF)"
		>
			<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
				<path
					d="M228,152v56a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V152a12,12,0,0,1,24,0v52H204V152a12,12,0,0,1,24,0Zm-108.49,8.49a12,12,0,0,0,17,0l40-40a12,12,0,0,0-17-17L140,123V40a12,12,0,0,0-24,0v83L96.49,103.51a12,12,0,0,0-17,17Z"
				/>
			</svg>
			Resume
		</a>
	</header>

	<ol class="path" style:--p={progress} {@attach followScroll}>
		<li class="path__lines" aria-hidden="true">
			<svg class="path__line" viewBox="0 0 800 1120" preserveAspectRatio="none">
				<path d={line} />
			</svg>
			<svg class="path__line path__line--lit" viewBox="0 0 800 1120" preserveAspectRatio="none">
				<path d={line} />
			</svg>
		</li>
		{#each stops as stop, index (stop.organization)}
			<li class="path__stop" class:is-past={progress * stops.length >= index + 0.5}>
				<div class="hex">
					<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
						<path class="hex__shape" d={hexPath} />
					</svg>
					<span class="hex__in">
						<img
							class="path__logo"
							class:path__logo--tall={stop.tallLogo}
							style:width={stop.logoWidth}
							src={stop.logo}
							alt=""
						/>
					</span>
				</div>
				<div class="path__words">
					<p class="path__kind">{stop.kind}</p>
					<h2 class="path__title">{stop.title}</h2>
					<p class="path__org">{stop.organization}</p>
					{#if stop.text !== undefined}
						<p class="path__text">{stop.text}</p>
					{/if}
					<p class="statusline">
						{#each stop.details as detail (detail)}
							<span>{detail}</span>
						{/each}
					</p>
				</div>
			</li>
		{/each}
	</ol>

	<SectionNav current="experience" />
</div>
