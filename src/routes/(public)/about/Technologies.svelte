<script lang="ts">
	import { asset } from '$app/paths';
	import {
		CaretRightIcon,
		CheckIcon,
		CloudIcon,
		DotsThreeIcon,
		FunnelSimpleIcon,
		SelectionAllIcon,
		SelectionBackgroundIcon,
		SelectionForegroundIcon
	} from 'phosphor-svelte';

	type Service = {
		name: string;
		years: string;
		logo: string;
	};

	type Technology = {
		name: string;
		years: string;
		logo: string;
		wide?: boolean;
		services?: Service[];
	};

	type Group = {
		id: string;
		label: string;
		icon: typeof CloudIcon;
		items: Technology[];
	};

	const groups: Group[] = [
		{
			id: 'cloud',
			label: 'Cloud',
			icon: CloudIcon,
			items: [
				{
					name: 'AWS',
					years: '5 yrs',
					logo: asset('logos/aws-light.svg'),
					wide: true,
					services: [
						{ name: 'EC2', years: '5 yrs', logo: asset('logos/aws-ec2.svg') },
						{ name: 'Lambda', years: '5 yrs', logo: asset('logos/aws-lambda.svg') },
						{ name: 'CloudWatch', years: '5 yrs', logo: asset('logos/aws-cloudwatch.svg') },
						{ name: 'S3', years: '3 yrs', logo: asset('logos/aws-s3.svg') },
						{ name: 'CDK', years: '2 yrs', logo: asset('logos/aws-cdk.svg') },
						{ name: 'EKS', years: '2 yrs', logo: asset('logos/aws-eks.svg') },
						{ name: 'Fargate', years: '2 yrs', logo: asset('logos/aws-fargate.svg') },
						{ name: 'API Gateway', years: '2 yrs', logo: asset('logos/aws-api-gateway.svg') },
						{ name: 'SQS', years: '2 yrs', logo: asset('logos/aws-sqs.svg') },
						{ name: 'RDS', years: '2 yrs', logo: asset('logos/aws-rds.svg') },
						{ name: 'DynamoDB', years: '2 yrs', logo: asset('logos/aws-dynamodb.svg') },
						{ name: 'IAM', years: '2 yrs', logo: asset('logos/aws-iam.svg') }
					]
				},
				{
					name: 'GCP',
					years: '3 yrs',
					logo: asset('logos/gcp.svg'),
					services: [
						{ name: 'Cloud Run', years: '3 yrs', logo: asset('logos/gcp-cloud-run.svg') },
						{ name: 'Cloud Build', years: '3 yrs', logo: asset('logos/gcp-cloud-build.svg') },
						{ name: 'Spanner', years: '3 yrs', logo: asset('logos/gcp-spanner.svg') },
						{ name: 'AlloyDB', years: '3 yrs', logo: asset('logos/gcp-alloydb.svg') },
						{ name: 'Cloud Logging', years: '3 yrs', logo: asset('logos/gcp-cloud-logging.svg') },
						{ name: 'IAM', years: '3 yrs', logo: asset('logos/gcp-iam.svg') }
					]
				}
			]
		},
		{
			id: 'frontend',
			label: 'Frontend',
			icon: SelectionForegroundIcon,
			items: [
				{
					name: 'TypeScript',
					years: '5 yrs',
					logo: asset('logos/typescript.svg')
				},
				{ name: 'JavaScript', years: '7 yrs', logo: asset('logos/javascript.svg') },
				{ name: 'Svelte', years: '3 yrs', logo: asset('logos/svelte.svg') },
				{ name: 'Tailwind CSS', years: '3 yrs', logo: asset('logos/tailwind.svg') },
				{ name: 'daisyUI', years: '2 yrs', logo: asset('logos/daisyui.svg') },
				{
					name: 'jQuery',
					years: '3 yrs',
					logo: asset('logos/jquery.svg')
				},
				{
					name: 'Bootstrap',
					years: '3 yrs',
					logo: asset('logos/bootstrap.svg')
				},
				{
					name: 'CSS',
					years: '6 yrs',
					logo: asset('logos/css.svg')
				}
			]
		},
		{
			id: 'backend',
			label: 'Backend',
			icon: SelectionBackgroundIcon,
			items: [
				{ name: 'Go', years: '3 yrs', logo: asset('logos/go.svg'), wide: true },
				{
					name: 'Python',
					years: '4 yrs',
					logo: asset('logos/python.svg')
				},
				{
					name: 'Tcl',
					years: '3 yrs',
					logo: asset('logos/tcl.svg')
				},
				{
					name: 'PostgreSQL',
					years: '7 yrs',
					logo: asset('logos/postgresql.svg')
				},
				{
					name: 'Oracle',
					years: '3 yrs',
					logo: asset('logos/oracle.svg'),
					wide: true
				},
				{ name: 'Docker', years: '7 yrs', logo: asset('logos/docker.svg') },
				{ name: 'Kubernetes', years: '5 yrs', logo: asset('logos/kubernetes.svg') }
			]
		},
		{
			id: 'other',
			label: 'Other',
			icon: DotsThreeIcon,
			items: [
				{ name: 'C', years: '2 yrs', logo: asset('logos/c.svg') },
				{
					name: 'C++',
					years: '2 yrs',
					logo: asset('logos/cpp.svg')
				},
				{
					name: 'Java',
					years: '1 yr',
					logo: asset('logos/java.svg')
				},
				{
					name: 'Racket',
					years: '1 yr',
					logo: asset('logos/racket.svg')
				},
				{ name: 'TensorFlow', years: '2 yrs', logo: asset('logos/tensorflow.svg') },
				{ name: 'Hadoop', years: '2 yrs', logo: asset('logos/hadoop.svg'), wide: true },
				{
					name: 'Spark',
					years: '2 yrs',
					logo: asset('logos/spark-light.svg'),
					wide: true
				},
				{
					name: 'OpenGL',
					years: '2 yrs',
					logo: asset('logos/opengl.svg'),
					wide: true
				}
			]
		}
	];

	const filters = [{ id: 'all', label: 'All', icon: SelectionAllIcon }, ...groups];

	let filter = $state('all');
	let expanded = $state<string>();
	let menu: HTMLElement | undefined;

	const activeFilter = $derived(
		filters.find((option) => {
			return option.id === filter;
		})
	);
	const activeLabel = $derived(activeFilter ? activeFilter.label : 'All');

	const visibleGroups = $derived(
		groups.filter((group) => {
			if (filter === 'all') {
				return true;
			}
			return group.id === filter;
		})
	);
</script>

<div>
	<button
		type="button"
		popovertarget="technology-filter"
		aria-label="Filter technologies, showing {activeLabel}"
	>
		<FunnelSimpleIcon aria-hidden="true" />
		{#if filter !== 'all'}
			<span aria-hidden="true"></span>
		{/if}
	</button>
	<div bind:this={menu} id="technology-filter" popover>
		<ul aria-label="Filter technologies">
			{#each filters as option (option.id)}
				<li>
					<button
						type="button"
						aria-pressed={filter === option.id}
						onclick={() => {
							filter = option.id;
							menu?.hidePopover();
						}}
					>
						<option.icon aria-hidden="true" />
						<span>{option.label}</span>
						{#if filter === option.id}
							<CheckIcon aria-hidden="true" />
						{/if}
					</button>
				</li>
			{/each}
		</ul>
	</div>
</div>

{#each visibleGroups as group (group.id)}
	<div>
		<h2>{group.label}</h2>
		<ul>
			{#each group.items as item (item.name)}
				<li>
					{#if item.services}
						<button
							type="button"
							aria-expanded={expanded === item.name}
							aria-controls="services-{item.name}"
							onclick={() => {
								if (expanded === item.name) {
									expanded = undefined;
								} else {
									expanded = item.name;
								}
							}}
						>
							<span>
								<span>
									<img src={item.logo} alt="" />
								</span>
								<span>
									<span>{item.name}</span>
									<span>{item.years}</span>
								</span>
								<CaretRightIcon aria-hidden="true" />
							</span>
						</button>
					{:else}
						<div>
							<div>
								<span>
									<img src={item.logo} alt="" />
								</span>
								<span>
									<span>{item.name}</span>
									<span>{item.years}</span>
								</span>
							</div>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
		{#each group.items as item (item.name)}
			{#if item.services && expanded === item.name}
				<div id="services-{item.name}">
					<div>
						<h3>{item.name} services</h3>
						<ul>
							{#each item.services as service (service.name)}
								<li>
									<img src={service.logo} alt="" />
									<span>{service.name}</span>
									<span>{service.years}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/if}
		{/each}
	</div>
{/each}
