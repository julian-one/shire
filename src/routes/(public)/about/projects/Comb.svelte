<script lang="ts">
	import { tick } from 'svelte';
	import type { Snippet } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { MediaQuery } from 'svelte/reactivity';
	import { hexPath, hexViewBox } from '#lib/types/hex.js';

	type Props = {
		// The page's title, which shares its row with the zoom buttons.
		title: Snippet;
		// The projects.
		children: Snippet;
	};

	// A spot on the comb, and where on the screen it stays while the comb zooms around it.
	type Anchor = {
		// Measured at full size: down from the top of the comb, and across from its middle.
		down: number;
		across: number;
		x: number;
		y: number;
	};

	let { title, children }: Props = $props();

	// The empty cells around the projects. The comb is six rows tall, so that a row is 15.78% of
	// its height.
	const quietCells = [
		{ left: '-25%', top: '-15.78%', opacity: 0.4 },
		{ left: '25%', top: '-15.78%', opacity: 0.3 },
		{ left: '75%', top: '-15.78%', opacity: 0.35 },
		{ left: '-50%', top: '0%', opacity: 0.5 },
		{ left: '100%', top: '0%', opacity: 0.5 },
		{ left: '-25%', top: '15.78%', opacity: 0.45 },
		{ left: '-50%', top: '31.55%', opacity: 0.45 },
		{ left: '100%', top: '31.55%', opacity: 0.4 },
		{ left: '-50%', top: '63.11%', opacity: 0.4 },
		{ left: '100%', top: '63.11%', opacity: 0.35 },
		{ left: '-25%', top: '78.88%', opacity: 0.3 },
		{ left: '0%', top: '94.66%', opacity: 0.35 },
		{ left: '50%', top: '94.66%', opacity: 0.4 }
	];

	// How far apart two rows are, as a share of a cell's width.
	const rowHeight = 0.866;
	// How much larger than full size the closest step is.
	const closest = 1.4;
	const zoomTime = 450;
	const zoomEasing = 'cubic-bezier(.2, .7, .2, 1)';

	// On narrower screens the projects are a plain list, which does not zoom.
	const wide = new MediaQuery('min-width: 48.01rem');

	let head: HTMLElement | undefined = $state();
	let comb: HTMLElement | undefined = $state();
	let works: HTMLElement | undefined = $state();
	let windowWidth = $state(0);
	let windowHeight = $state(0);
	let headHeight = $state(0);
	let worksWidth = $state(0);
	let worksHeight = $state(0);

	// Steps away from full size: 1 is closer, and below 0 is smaller.
	let level = $state(0);
	// How far the closest step has been moved sideways, in pixels.
	let slide = $state(0);
	let dragging = $state(false);

	// The scale of every step, smallest first: an overview, up to two steps between, full size, and
	// one step closer.
	const scales = $derived.by(() => {
		if (!wide.current || !worksWidth || !windowWidth) {
			return [1];
		}
		const cell = worksWidth / 2;
		// The middle rows are three cells wide. On a screen too narrow for them, full size is just
		// small enough to show all three.
		const full = Math.min(1, Math.max(0.5, (windowWidth - 32) / (2.95 * cell)));
		// The overview adds a ring of empty cells, one row above and one below, and fits it all under
		// the title.
		const room = windowHeight - headHeight - 72;
		const overview = Math.min(0.5, Math.max(0.42, room / (worksHeight + 2 * rowHeight * cell)));
		let smaller = 1;
		if (full - overview > 0.12) {
			smaller = 2;
		}
		if (full - overview > 0.3) {
			smaller = 3;
		}
		const list: number[] = [];
		for (let i = 0; i < smaller; i++) {
			list.push(overview + ((full - overview) * i) / smaller);
		}
		list.push(full, full * closest);
		return list;
	});

	const fullIndex = $derived(Math.max(0, scales.length - 2));

	// How the comb is drawn at the current step.
	const view = $derived.by(() => {
		const index = Math.min(scales.length - 1, Math.max(0, fullIndex + level));
		const scale = scales[index];
		const cell = worksWidth / 2;
		const small = index < fullIndex;
		// The closest step can be wider than the screen. It slides until the edge of the widest row
		// meets the edge of the screen.
		let slideLimit = 0;
		if (index > fullIndex) {
			slideLimit = Math.max(0, (3 * cell * scale - windowWidth) / 2 + 16);
		}
		const x = Math.min(slideLimit, Math.max(-slideLimit, slide));
		let y = 0;
		let height: number | undefined;
		if (small) {
			y = rowHeight * cell * scale;
			height = worksHeight * scale + 2 * y;
		} else if (scale !== 1) {
			height = worksHeight * scale;
		}
		let transform: string | undefined;
		if (scale !== 1) {
			transform = `translate(${x}px, ${y}px) scale(${scale})`;
		}
		return { index, scale, small, slideLimit, x, y, height, transform };
	});

	let animations: Animation[] = [];
	// A pinch sends many small events. They add up to one step, and then wait for the zoom to end.
	let pinched = 0;
	let pinchAgainAt = 0;

	async function zoomTo(target: number, anchor?: Anchor) {
		const index = Math.min(scales.length - 1, Math.max(0, target));
		const before = view;
		if (!head || !comb || !works || index === before.index) {
			return;
		}
		const boxBefore = comb.getBoundingClientRect();
		const middle = boxBefore.left + boxBefore.width / 2;
		let spot = anchor;
		if (!spot) {
			// Zoom around whatever is in view, near the top.
			const y = Math.min(windowHeight / 2, Math.max(boxBefore.top, 0) + windowHeight / 4);
			const down = (y - boxBefore.top - before.y) / before.scale;
			spot = {
				down: Math.min(worksHeight, Math.max(0, down)),
				across: -before.x / before.scale,
				x: middle,
				y
			};
		}

		level = index - fullIndex;
		slide = spot.x - middle - spot.across * scales[index];
		await tick();

		// The overview starts at the title. Any other step keeps the spot where it was.
		const after = view;
		let top = boxBefore.top + window.scrollY + after.y + spot.down * after.scale - spot.y;
		if (after.index === 0) {
			top = head.getBoundingClientRect().top + window.scrollY - 16;
		}
		window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });

		pinched = 0;
		pinchAgainAt = performance.now() + zoomTime;
		for (const animation of animations) {
			animation.cancel();
		}
		animations = [];
		if (prefersReducedMotion.current) {
			return;
		}
		// The page is already where it ends up. The comb starts from where it was on the screen and
		// settles, so that the move reads as one zoom.
		const boxAfter = comb.getBoundingClientRect();
		const startY = before.y + boxBefore.top - boxAfter.top;
		const timing = { duration: zoomTime, easing: zoomEasing };
		const start = `translate(${before.x}px, ${startY}px) scale(${before.scale})`;
		const end = `translate(${after.x}px, ${after.y}px) scale(${after.scale})`;
		animations.push(works.animate([{ transform: start }, { transform: end }], timing));
		if (boxAfter.height < boxBefore.height) {
			const heights = [{ height: `${boxBefore.height}px` }, { height: `${boxAfter.height}px` }];
			animations.push(comb.animate(heights, timing));
		}
	}

	// The mouse and the trackpad. In the overview a click zooms in on that spot, a pinch moves one
	// step, and the closest step moves by dragging or by a sideways scroll.
	function listen(element: HTMLElement) {
		let start = { x: 0, y: 0, slide: 0 };
		let pointer: number | undefined;
		let dragged = false;

		const click = (event: MouseEvent) => {
			if (dragged) {
				// The end of a drag, not a click on a project.
				dragged = false;
				event.preventDefault();
				event.stopPropagation();
				return;
			}
			// From the keyboard, detail is 0: Enter opens the project.
			const opensProject = !event.detail || event.ctrlKey || event.metaKey || event.shiftKey;
			if (!works || !view.small || view.index > 0 || opensProject) {
				return;
			}
			event.preventDefault();
			event.stopPropagation();
			let y = event.clientY;
			if (event.target instanceof Element) {
				const card = event.target.closest('.work');
				if (card) {
					const box = card.getBoundingClientRect();
					y = box.top + box.height / 2;
				}
			}
			const middle = element.getBoundingClientRect();
			zoomTo(fullIndex, {
				down: (y - works.getBoundingClientRect().top) / view.scale,
				across: 0,
				x: middle.left + middle.width / 2,
				y: windowHeight / 2
			});
		};

		const wheel = (event: WheelEvent) => {
			if (!works || !wide.current) {
				return;
			}
			if (!event.ctrlKey && !event.metaKey) {
				const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY);
				if (view.slideLimit > 0 && sideways) {
					event.preventDefault();
					slide = view.x - event.deltaX;
				}
				return;
			}
			event.preventDefault();
			if (performance.now() < pinchAgainAt) {
				return;
			}
			pinched += event.deltaY;
			if (Math.abs(pinched) <= 20) {
				return;
			}
			let target = view.index + 1;
			if (pinched > 0) {
				target = view.index - 1;
			}
			pinched = 0;
			const box = element.getBoundingClientRect();
			const middle = box.left + box.width / 2;
			zoomTo(target, {
				down: (event.clientY - works.getBoundingClientRect().top) / view.scale,
				across: (event.clientX - middle - view.x) / view.scale,
				x: event.clientX,
				y: event.clientY
			});
		};

		const press = (event: PointerEvent) => {
			dragged = false;
			if (event.button !== 0 || event.pointerType !== 'mouse' || view.slideLimit === 0) {
				return;
			}
			pointer = event.pointerId;
			start = { x: event.clientX, y: event.clientY, slide: view.x };
		};

		const move = (event: PointerEvent) => {
			if (event.pointerId !== pointer) {
				return;
			}
			if (!dragging) {
				const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y);
				if (distance < 5) {
					return;
				}
				dragging = true;
				dragged = true;
				element.setPointerCapture(event.pointerId);
			}
			slide = start.slide + event.clientX - start.x;
			window.scrollBy(0, start.y - event.clientY);
			start.y = event.clientY;
		};

		const release = () => {
			pointer = undefined;
			dragging = false;
		};

		// The browser would otherwise drag the link itself.
		const dragLink = (event: DragEvent) => {
			if (view.slideLimit > 0) {
				event.preventDefault();
			}
		};

		element.addEventListener('click', click, true);
		element.addEventListener('wheel', wheel, { passive: false });
		element.addEventListener('pointerdown', press);
		element.addEventListener('pointermove', move);
		element.addEventListener('pointerup', release);
		element.addEventListener('pointercancel', release);
		element.addEventListener('dragstart', dragLink);

		return () => {
			element.removeEventListener('click', click, true);
			element.removeEventListener('wheel', wheel);
			element.removeEventListener('pointerdown', press);
			element.removeEventListener('pointermove', move);
			element.removeEventListener('pointerup', release);
			element.removeEventListener('pointercancel', release);
			element.removeEventListener('dragstart', dragLink);
		};
	}
</script>

<svelte:window
	bind:innerWidth={windowWidth}
	bind:innerHeight={windowHeight}
	onkeydown={(event) => {
		if (event.key === 'Escape' && view.index !== fullIndex) {
			event.preventDefault();
			zoomTo(fullIndex);
		}
	}}
/>

<header class="page-head" bind:this={head} bind:clientHeight={headHeight}>
	<div>{@render title()}</div>
	<div class="tools" role="group" aria-label="Zoom">
		<button
			class="btn tool"
			type="button"
			aria-label="Zoom out"
			aria-disabled={view.index === 0}
			onclick={() => {
				zoomTo(view.index - 1);
			}}
		>
			<svg class="tool__icon" viewBox="0 0 16 16" aria-hidden="true">
				<circle cx="7" cy="7" r="4.5" />
				<path d="M10.5 10.5L14 14M5 7h4" />
			</svg>
		</button>
		<button
			class="btn tool"
			type="button"
			aria-label="Zoom in"
			aria-disabled={view.index === scales.length - 1}
			onclick={() => {
				zoomTo(view.index + 1);
			}}
		>
			<svg class="tool__icon" viewBox="0 0 16 16" aria-hidden="true">
				<circle cx="7" cy="7" r="4.5" />
				<path d="M10.5 10.5L14 14M5 7h4M7 5v4" />
			</svg>
		</button>
	</div>
</header>

<div
	class="zoom"
	class:is-overview={view.small && view.index === 0}
	class:is-sliding={view.slideLimit > 0}
	class:is-dragging={dragging}
	style:height={view.height === undefined ? undefined : `${view.height}px`}
	bind:this={comb}
	{@attach listen}
>
	<div
		class="works"
		style:transform={view.transform}
		bind:this={works}
		bind:clientWidth={worksWidth}
		bind:clientHeight={worksHeight}
	>
		<div class="works__back" aria-hidden="true">
			{#each quietCells as cell (`${cell.left},${cell.top}`)}
				<div
					class="hex hex--quiet works__quiet"
					class:is-ring={view.small}
					style:left={cell.left}
					style:top={cell.top}
					style:opacity={view.small ? 1 : cell.opacity}
				>
					<svg class="hex__svg" viewBox={hexViewBox}>
						<path class="hex__shape" d={hexPath} />
					</svg>
				</div>
			{/each}
		</div>
		{@render children()}
	</div>
</div>

<style>
	.tools {
		display: flex;
		gap: var(--space-2);
	}
	.tool {
		min-width: 2.75rem;
		min-height: 2.75rem;
		padding-inline: 0;
	}
	.tool__icon {
		flex: none;
		width: 1.125rem;
		height: 1.125rem;
		fill: none;
		stroke: currentColor;
		stroke-width: var(--stroke);
		stroke-linecap: round;
	}
	.works {
		transform-origin: 50% 0;
	}
	.is-overview,
	.is-overview :global(.work) {
		cursor: zoom-in;
	}
	.is-sliding,
	.is-sliding :global(.work) {
		cursor: grab;
	}
	.is-dragging,
	.is-dragging :global(.work) {
		cursor: grabbing;
	}
	.is-overview,
	.is-sliding {
		-webkit-user-select: none;
		user-select: none;
	}
	/* In the smaller steps the empty cells are a ring around the projects. */
	.is-ring .hex__shape {
		fill: color-mix(in srgb, var(--cell) 45%, transparent);
	}
	@media (prefers-reduced-motion: no-preference) {
		.works__quiet {
			transition: opacity 400ms ease-out;
		}
	}
	@media (max-width: 48rem) {
		.tools {
			display: none;
		}
	}
</style>
