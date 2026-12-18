<script lang="ts">
	import { page } from '$app/state';
	import { SmileyIcon } from 'phosphor-svelte';
	import Experience from './Experience.svelte';
	import Technologies from './Technologies.svelte';
	import Projects from './Projects.svelte';
	import Contact from './Contact.svelte';

	type TabId = 'experience' | 'technologies' | 'projects' | 'contact';

	const tabs: { id: TabId; label: string }[] = [
		{ id: 'experience', label: 'Experience' },
		{ id: 'technologies', label: 'Technologies' },
		{ id: 'projects', label: 'Projects' },
		{ id: 'contact', label: 'Contact' }
	];

	const requested = page.url.searchParams.get('tab') ?? undefined;
	const requestedTab = tabs.find((tab) => {
		return tab.id === requested;
	});

	let selected = $state<TabId>(requestedTab ? requestedTab.id : 'experience');

	const onTabKey = (event: KeyboardEvent) => {
		const index = tabs.findIndex((tab) => {
			return tab.id === selected;
		});
		let next: number;
		if (event.key === 'ArrowRight') {
			next = (index + 1) % tabs.length;
		} else if (event.key === 'ArrowLeft') {
			next = (index + tabs.length - 1) % tabs.length;
		} else if (event.key === 'Home') {
			next = 0;
		} else if (event.key === 'End') {
			next = tabs.length - 1;
		} else {
			return;
		}
		event.preventDefault();
		const nextTab = tabs[next];
		if (!nextTab) {
			return;
		}
		selected = nextTab.id;
		const button = document.getElementById(`tab-${nextTab.id}`);
		if (button) {
			button.focus();
		}
	};
</script>

<svelte:head>
	<title>About · julian-one</title>
</svelte:head>

<div>
	<div>
		<p>About</p>
		<h1>
			A
			<button type="button">
				bit
				<span aria-hidden="true">
					<span>
						Pun intended
						<SmileyIcon aria-hidden="true" />
					</span>
				</span>
			</button>
			about me.
		</h1>
	</div>
	<div role="tablist" tabindex="-1" aria-label="About sections" onkeydown={onTabKey}>
		{#each tabs as tab (tab.id)}
			<button
				type="button"
				role="tab"
				id="tab-{tab.id}"
				aria-selected={selected === tab.id}
				aria-controls="panel-{tab.id}"
				tabindex={selected === tab.id ? 0 : -1}
				onclick={() => {
					selected = tab.id;
				}}
			>
				{tab.label}
			</button>
		{/each}
	</div>
	<div id="panel-{selected}" role="tabpanel" aria-labelledby="tab-{selected}">
		{#if selected === 'experience'}
			<Experience />
		{:else if selected === 'technologies'}
			<Technologies />
		{:else if selected === 'projects'}
			<Projects />
		{:else}
			<Contact />
		{/if}
	</div>
</div>
