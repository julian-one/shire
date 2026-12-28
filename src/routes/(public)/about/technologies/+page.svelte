<script lang="ts">
	import { asset } from '$app/paths';
	import SectionNav from '#lib/components/SectionNav.svelte';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	type Group = 'Frontend' | 'Backend' | 'Other';

	type Technology = {
		name: string;
		group: Group;
		years: string;
		logo: string;
		// How much to brighten a dark logo. 1 leaves it as it is.
		lift: number;
	};

	type Service = {
		name: string;
		years: string;
		logo: string;
	};

	type Cloud = {
		name: string;
		years: string;
		logo: string;
		services: Service[];
	};

	const technologies: Technology[] = [
		{
			name: 'TypeScript',
			group: 'Frontend',
			years: '5 yrs',
			logo: asset('technologies/typescript.svg'),
			lift: 1.25
		},
		{
			name: 'JavaScript',
			group: 'Frontend',
			years: '7 yrs',
			logo: asset('technologies/javascript.svg'),
			lift: 1
		},
		{
			name: 'Svelte',
			group: 'Frontend',
			years: '3 yrs',
			logo: asset('technologies/svelte.svg'),
			lift: 1
		},
		{
			name: 'Tailwind CSS',
			group: 'Frontend',
			years: '3 yrs',
			logo: asset('technologies/tailwind.svg'),
			lift: 1
		},
		{
			name: 'daisyUI',
			group: 'Frontend',
			years: '2 yrs',
			logo: asset('technologies/daisyui.svg'),
			lift: 1
		},
		{
			name: 'jQuery',
			group: 'Frontend',
			years: '3 yrs',
			logo: asset('technologies/jquery.svg'),
			lift: 1.5
		},
		{
			name: 'Bootstrap',
			group: 'Frontend',
			years: '3 yrs',
			logo: asset('technologies/bootstrap.svg'),
			lift: 1.5
		},
		{
			name: 'CSS',
			group: 'Frontend',
			years: '6 yrs',
			logo: asset('technologies/css.svg'),
			lift: 1.75
		},
		{
			name: 'Go',
			group: 'Backend',
			years: '3 yrs',
			logo: asset('technologies/go.svg'),
			lift: 1
		},
		{
			name: 'Python',
			group: 'Backend',
			years: '4 yrs',
			logo: asset('technologies/python.svg'),
			lift: 1.25
		},
		{
			name: 'Tcl',
			group: 'Backend',
			years: '3 yrs',
			logo: asset('technologies/tcl.svg'),
			lift: 1.5
		},
		{
			name: 'PostgreSQL',
			group: 'Backend',
			years: '7 yrs',
			logo: asset('technologies/postgresql.svg'),
			lift: 1.25
		},
		{
			name: 'Oracle',
			group: 'Backend',
			years: '3 yrs',
			logo: asset('technologies/oracle.svg'),
			lift: 1.25
		},
		{
			name: 'Docker',
			group: 'Backend',
			years: '7 yrs',
			logo: asset('technologies/docker.svg'),
			lift: 1
		},
		{
			name: 'Kubernetes',
			group: 'Backend',
			years: '5 yrs',
			logo: asset('technologies/kubernetes.svg'),
			lift: 1
		},
		{
			name: 'C',
			group: 'Other',
			years: '2 yrs',
			logo: asset('technologies/c.svg'),
			lift: 1
		},
		{
			name: 'C++',
			group: 'Other',
			years: '2 yrs',
			logo: asset('technologies/cpp.svg'),
			lift: 1.75
		},
		{
			name: 'Java',
			group: 'Other',
			years: '1 yr',
			logo: asset('technologies/java.svg'),
			lift: 1.25
		},
		{
			name: 'Racket',
			group: 'Other',
			years: '1 yr',
			logo: asset('technologies/racket.svg'),
			lift: 1.75
		},
		{
			name: 'TensorFlow',
			group: 'Other',
			years: '2 yrs',
			logo: asset('technologies/tensorflow.svg'),
			lift: 1
		},
		{
			name: 'Hadoop',
			group: 'Other',
			years: '2 yrs',
			logo: asset('technologies/hadoop.svg'),
			lift: 1
		},
		{
			name: 'Spark',
			group: 'Other',
			years: '2 yrs',
			logo: asset('technologies/spark.svg'),
			lift: 1
		},
		{
			name: 'OpenGL',
			group: 'Other',
			years: '2 yrs',
			logo: asset('technologies/opengl.svg'),
			lift: 1.25
		}
	];

	const clouds: Cloud[] = [
		{
			name: 'AWS',
			years: '5 yrs',
			logo: asset('technologies/aws.svg'),
			services: [
				{ name: 'EC2', years: '5 yrs', logo: asset('technologies/aws/ec2.svg') },
				{ name: 'Lambda', years: '5 yrs', logo: asset('technologies/aws/lambda.svg') },
				{ name: 'CloudWatch', years: '5 yrs', logo: asset('technologies/aws/cloudwatch.svg') },
				{ name: 'S3', years: '3 yrs', logo: asset('technologies/aws/s3.svg') },
				{ name: 'CDK', years: '2 yrs', logo: asset('technologies/aws/cdk.svg') },
				{ name: 'EKS', years: '2 yrs', logo: asset('technologies/aws/eks.svg') },
				{ name: 'Fargate', years: '2 yrs', logo: asset('technologies/aws/fargate.svg') },
				{ name: 'API Gateway', years: '2 yrs', logo: asset('technologies/aws/api-gateway.svg') },
				{ name: 'SQS', years: '2 yrs', logo: asset('technologies/aws/sqs.svg') },
				{ name: 'RDS', years: '2 yrs', logo: asset('technologies/aws/rds.svg') },
				{ name: 'DynamoDB', years: '2 yrs', logo: asset('technologies/aws/dynamodb.svg') },
				{ name: 'IAM', years: '2 yrs', logo: asset('technologies/aws/iam.svg') }
			]
		},
		{
			name: 'GCP',
			years: '3 yrs',
			logo: asset('technologies/gcp.svg'),
			services: [
				{ name: 'Cloud Run', years: '3 yrs', logo: asset('technologies/gcp/cloud-run.svg') },
				{ name: 'Cloud Build', years: '3 yrs', logo: asset('technologies/gcp/cloud-build.svg') },
				{ name: 'Spanner', years: '3 yrs', logo: asset('technologies/gcp/spanner.svg') },
				{ name: 'AlloyDB', years: '3 yrs', logo: asset('technologies/gcp/alloydb.svg') },
				{
					name: 'Cloud Logging',
					years: '3 yrs',
					logo: asset('technologies/gcp/cloud-logging.svg')
				},
				{ name: 'IAM', years: '3 yrs', logo: asset('technologies/gcp/iam.svg') }
			]
		}
	];

	const groups: Group[] = ['Frontend', 'Backend', 'Other'];

	// The group that is lit. With none chosen, every cell is.
	let chosen: Group | undefined = $state();
</script>

<svelte:head>
	<title>Technologies · julian-one</title>
	<meta name="description" content="What I build with." />
</svelte:head>

<div class="page sections">
	<header class="page-head">
		<div>
			<h1 class="title">Technologies</h1>
			<p class="page-head__sub">What I build with.</p>
			<p class="statusline"><span>25 technologies</span><span>18 cloud services</span></p>
		</div>
	</header>

	<section class="tech">
		<h2 class="site__sr">Languages and tools</h2>
		<div class="filters" role="group" aria-label="Highlight a group">
			{#each groups as group (group)}
				<button
					class="filters__key"
					type="button"
					aria-pressed={chosen === group}
					onclick={() => {
						if (chosen === group) {
							chosen = undefined;
						} else {
							chosen = group;
						}
					}}
				>
					{group}
					<span>{technologies.filter((technology) => technology.group === group).length}</span>
				</button>
			{/each}
		</div>
		<ul class="tech__comb">
			{#each technologies as technology (technology.name)}
				<li
					class="hex"
					class:is-dim={chosen !== undefined && chosen !== technology.group}
					style:--lift={technology.lift}
				>
					<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
						<path class="hex__shape" d={hexPath} />
					</svg>
					<div class="hex__in">
						<img class="hex__logo" src={technology.logo} alt="" />
						<h3 class="hex__label">{technology.name}</h3>
						<span class="hex__note">{technology.years}</span>
					</div>
				</li>
			{/each}
		</ul>
	</section>

	<section class="tech">
		<h2 class="heading-md">Cloud</h2>
		{#each clouds as cloud (cloud.name)}
			<div class="cloud">
				<div class="hex">
					<svg class="hex__svg" viewBox={hexViewBox} aria-hidden="true">
						<path class="hex__shape" d={hexPath} />
					</svg>
					<div class="hex__in">
						<img class="hex__logo" src={cloud.logo} alt="" />
						<h3 class="hex__label">{cloud.name}</h3>
						<span class="hex__note">{cloud.years}</span>
					</div>
				</div>
				<ul class="cloud__services">
					{#each cloud.services as service (service.name)}
						<li>
							<img src={service.logo} alt="" />
							{service.name}
							<span>{service.years}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</section>

	<SectionNav current="technologies" />
</div>
