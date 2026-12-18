<script lang="ts">
	import { asset } from '$app/paths';
	import {
		CaretRightIcon,
		EnvelopeSimpleIcon,
		FilePdfIcon,
		GithubLogoIcon,
		LinkedinLogoIcon
	} from 'phosphor-svelte';

	type Contact = {
		name: string;
		address: string;
		href: string;
		icon: typeof EnvelopeSimpleIcon;
		rel?: string;
		download?: string;
	};

	const contacts: Contact[] = [
		{
			name: 'Email',
			address: 'hollows.excuse.6v@icloud.com',
			href: 'mailto:hollows.excuse.6v@icloud.com',
			icon: EnvelopeSimpleIcon
		},
		{
			name: 'Resume',
			address: 'One-page PDF',
			href: asset('JulianRoberts_Resume.pdf'),
			icon: FilePdfIcon,
			download: 'JulianRoberts_Resume.pdf'
		},
		{
			name: 'GitHub',
			address: 'github.com/julian-one',
			href: 'https://github.com/julian-one',
			icon: GithubLogoIcon,
			rel: 'me'
		},
		{
			name: 'LinkedIn',
			address: 'linkedin.com/in/julian-one',
			href: 'https://www.linkedin.com/in/julian-one/',
			icon: LinkedinLogoIcon,
			rel: 'me'
		}
	];
</script>

<ul>
	{#each contacts as contact, index (contact.name)}
		<li>
			<a href={contact.href} target="_blank" rel={contact.rel} download={contact.download}>
				<contact.icon aria-hidden="true" />
				<span>
					<span>{contact.name}</span>
					<span>{contact.address}</span>
				</span>
				<CaretRightIcon aria-hidden="true" />
			</a>
			{#if index < 2}
				<span aria-hidden="true"></span>
			{/if}
		</li>
	{/each}
</ul>
