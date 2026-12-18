<script lang="ts">
	import { asset } from '$app/paths';
	import { flight } from '#lib/stores/flight.svelte.js';

	// The six cells around the honey cell, in the order the flight draws them.
	const ringCells = [
		'M-20.2 -7.1Q-18.0 -8.3 -15.8 -7.1L-13.0 -5.4Q-10.8 -4.2 -10.8 -1.7L-10.8 1.7Q-10.8 4.2 -13.0 5.4L-15.8 7.1Q-18.0 8.3 -20.2 7.1L-23.0 5.4Q-25.2 4.2 -25.2 1.7L-25.2 -1.7Q-25.2 -4.2 -23.0 -5.4Z',
		'M-11.2 -22.7Q-9.0 -23.9 -6.8 -22.7L-4.0 -21.0Q-1.8 -19.7 -1.8 -17.3L-1.8 -13.9Q-1.8 -11.4 -4.0 -10.2L-6.8 -8.5Q-9.0 -7.3 -11.2 -8.5L-14.0 -10.2Q-16.2 -11.4 -16.2 -13.9L-16.2 -17.3Q-16.2 -19.7 -14.0 -21.0Z',
		'M6.8 -22.7Q9.0 -23.9 11.2 -22.7L14.0 -21.0Q16.2 -19.7 16.2 -17.3L16.2 -13.9Q16.2 -11.4 14.0 -10.2L11.2 -8.5Q9.0 -7.3 6.8 -8.5L4.0 -10.2Q1.8 -11.4 1.8 -13.9L1.8 -17.3Q1.8 -19.7 4.0 -21.0Z',
		'M15.8 -7.1Q18.0 -8.3 20.2 -7.1L23.0 -5.4Q25.2 -4.2 25.2 -1.7L25.2 1.7Q25.2 4.2 23.0 5.4L20.2 7.1Q18.0 8.3 15.8 7.1L13.0 5.4Q10.8 4.2 10.8 1.7L10.8 -1.7Q10.8 -4.2 13.0 -5.4Z',
		'M6.8 8.5Q9.0 7.3 11.2 8.5L14.0 10.2Q16.2 11.4 16.2 13.9L16.2 17.3Q16.2 19.7 14.0 21.0L11.2 22.7Q9.0 23.9 6.8 22.7L4.0 21.0Q1.8 19.7 1.8 17.3L1.8 13.9Q1.8 11.4 4.0 10.2Z',
		'M-11.2 8.5Q-9.0 7.3 -6.8 8.5L-4.0 10.2Q-1.8 11.4 -1.8 13.9L-1.8 17.3Q-1.8 19.7 -4.0 21.0L-6.8 22.7Q-9.0 23.9 -11.2 22.7L-14.0 21.0Q-16.2 19.7 -16.2 17.3L-16.2 13.9Q-16.2 11.4 -14.0 10.2Z'
	];

	// While the bee flies it is drawn on the canvas, so the drawn one steps aside.
	const beeVisibility = $derived.by(() => {
		if (flight.stage === 'flying') {
			return 'hidden';
		}
		return 'visible';
	});
</script>

<svelte:head>
	<title>julian-one</title>
	<meta name="description" content="Julian's playground and portfolio." />
</svelte:head>

<div class="comb-stage">
	<div class="comb-fade" aria-hidden="true"></div>
	<div class="page">
		<div class="stage">
			<h1 class="visually-hidden">julian-one</h1>
			<div class="notfound">
				<div aria-hidden="true"></div>
				<div class="notfound__picture picture">
					<div class="logo" {@attach flight.attachPicture}>
						<div
							class="comb-field"
							class:comb-field--waiting={flight.stage === 'waiting'}
							style:mask-image={flight.spotlight}
						>
							<img class="comb" src={asset('honeycomb-honey.svg')} alt="" />
						</div>
						<svg
							class="logo__drawing"
							viewBox="0 0 337.7 240.0"
							role="img"
							aria-label="A bee sipping honey from a honeycomb"
							fill="none"
						>
							<g
								transform="translate(240 120) scale(1.3333)"
								stroke="none"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								{#each ringCells as cell, index (cell)}
									<path
										fill="none"
										stroke="#f4efe4"
										stroke-width="2.88"
										visibility={flight.ring > index ? 'visible' : 'hidden'}
										d={cell}
									/>
								{/each}
								<path
									fill="#ffa51f"
									stroke="#ffa51f"
									stroke-width="1"
									d="M-2.4 -7.9Q0.0 -9.3 2.4 -7.9L5.6 -6.0Q8.0 -4.6 8.0 -1.9L8.0 1.9Q8.0 4.6 5.6 6.0L2.4 7.9Q0.0 9.3 -2.4 7.9L-5.6 6.0Q-8.0 4.6 -8.0 1.9L-8.0 -1.9Q-8.0 -4.6 -5.6 -6.0Z"
								/>
								<path
									fill="#ffa51f"
									d="M-0.80 8.43L0.80 8.43C0.80 11.76 2.67 13.76 2.67 17.76A2.67 2.67 0 0 1 -2.67 17.76C-2.67 13.76 -0.80 11.76 -0.80 8.43Z"
								/>
								<g
									visibility={beeVisibility}
									transform="translate(-39.8 -21.0) rotate(16) scale(0.4576)"
								>
									<defs>
										<clipPath id="bee-body-root">
											<path
												d="M-59 13C-50 -14 -22 -35 12 -35C37 -35 53 -19 53 1C53 22 36 36 11 36C-16 36 -42 29 -59 13Z"
											/>
										</clipPath>
									</defs>
									<g fill="none" stroke="#f4efe4" stroke-width="7">
										<path d="M28 -32C26 -46 31 -56 41 -60" />
										<path d="M39 -27C43 -40 52 -47 63 -46" />
									</g>
									<g fill="#1d1b18" stroke="#f4efe4">
										<path
											transform="translate(-11 -25) rotate(-58) scale(1.22)"
											d="M0 0C-3 -14 -13 -30 -14 -44C-15 -57 -4 -64 6 -60C16 -56 18 -42 14 -30C11 -19 5 -9 0 0Z"
											stroke-width="5.74"
										/>
										<path
											transform="translate(-1 -30) rotate(-16) scale(1.02)"
											d="M0 0C-3 -14 -13 -30 -14 -44C-15 -57 -4 -64 6 -60C16 -56 18 -42 14 -30C11 -19 5 -9 0 0Z"
											stroke-width="6.86"
										/>
									</g>
									<path
										d="M-59 13C-50 -14 -22 -35 12 -35C37 -35 53 -19 53 1C53 22 36 36 11 36C-16 36 -42 29 -59 13Z"
										fill="#ffa51f"
										stroke="#1d1b18"
										stroke-width="5"
										paint-order="stroke"
									/>
									<g clip-path="url(#bee-body-root)" fill="none" stroke="#1d1b18" stroke-width="13">
										<path d="M8 -50Q-5 0 8 50" />
										<path d="M-21 -50Q-34 0 -21 50" />
									</g>
									<circle cx="32" cy="-6" r="4.6" fill="#1d1b18" />
									<circle cx="44" cy="-1" r="4.6" fill="#1d1b18" />
								</g>
								<g
									visibility={beeVisibility}
									fill="none"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<path
										d="M-24.5 -10.5 -18.2 -10.5 -2.0 -1.2"
										stroke="#1d1b18"
										stroke-width="6.498305084745763"
									/>
									<path
										d="M-24.5 -10.5 -18.2 -10.5 -2.0 -1.2"
										stroke="#ff8fc0"
										stroke-width="3.12"
									/>
									<path
										d="M-24.5 -10.5 -18.2 -10.5 -2.0 -1.2"
										stroke="#e0569a"
										stroke-width="3.12"
										stroke-dasharray="2.14 3.70"
										stroke-linecap="butt"
									/>
								</g>
							</g>
						</svg>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
<canvas class="flight" aria-hidden="true" {@attach flight.attach}></canvas>

<style>
	/* The bee flies in on this canvas, which lies over the whole page between the Nav and the
	   Footer. */
	.flight {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
	}
	/* Until the flight starts the comb is dark, so the spotlight can bring it in. It stays lit
	   where there is no flight: with reduced motion, and with scripting off. */
	@media (prefers-reduced-motion: no-preference) and (scripting: enabled) {
		.comb-field--waiting {
			opacity: 0;
		}
	}
	.stage {
		padding-block: var(--space-8);
	}
	.picture {
		padding-top: 1.625rem;
	}
	.logo {
		position: relative;
	}
	.logo__drawing {
		position: relative;
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}
</style>
