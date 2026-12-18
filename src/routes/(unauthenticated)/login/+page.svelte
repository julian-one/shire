<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import AuthController from '#lib/controllers/auth.js';
	import { ToastStore } from '#lib/stores/toasts.svelte.js';

	const auth = new AuthController();

	let email = $state('');
	let password = $state('');
	let showPassword = $state(false);
	let rejected = $state(false);
	let submitting = $state(false);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (submitting) {
			return;
		}
		submitting = true;
		rejected = false;
		try {
			await auth.login(email, password);
			await goto(resolve('/(authenticated)/home'), { invalidateAll: true });
		} catch {
			rejected = true;
			ToastStore.error('Could not sign in.', 'Check your email and password and try again.');
		} finally {
			submitting = false;
		}
	}
</script>

<svelte:head>
	<title>Sign in · julian-one</title>
</svelte:head>

<div class="page">
	<form class="form" onsubmit={submit}>
		<h1 class="title">Sign in</h1>

		<div class="field" class:field--error={rejected}>
			<label class="field__label" for="email">Email</label>
			<input
				class="field__input"
				id="email"
				type="email"
				autocomplete="email"
				required
				aria-invalid={rejected}
				aria-describedby="email-hint"
				bind:value={email}
			/>
			<span class="field__message" id="email-hint">Enter a valid email address</span>
		</div>

		<div class="field" class:field--error={rejected}>
			<label class="field__label" for="password">Password</label>
			<div class="reveal">
				<input
					class="field__input"
					id="password"
					type={showPassword ? 'text' : 'password'}
					autocomplete="current-password"
					required
					aria-invalid={rejected}
					aria-describedby="password-hint"
					value={password}
					oninput={(event) => {
						password = event.currentTarget.value;
					}}
				/>
				<button
					class="btn"
					type="button"
					aria-pressed={showPassword}
					aria-controls="password"
					onclick={() => {
						showPassword = !showPassword;
					}}
				>
					{#if showPassword}
						<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
							<path
								d="M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z"
							/>
						</svg>
						Hide
					{:else}
						<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
							<path
								d="M251,123.13c-.37-.81-9.13-20.26-28.48-39.61C196.63,57.67,164,44,128,44S59.37,57.67,33.51,83.52C14.16,102.87,5.4,122.32,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212s68.63-13.66,94.48-39.51c19.36-19.35,28.12-38.79,28.49-39.61A12.08,12.08,0,0,0,251,123.13Zm-46.06,33C183.47,177.27,157.59,188,128,188s-55.47-10.73-76.91-31.88A130.36,130.36,0,0,1,29.52,128,130.45,130.45,0,0,1,51.09,99.89C72.54,78.73,98.41,68,128,68s55.46,10.73,76.91,31.89A130.36,130.36,0,0,1,226.48,128,130.45,130.45,0,0,1,204.91,156.12ZM128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,148Z"
							/>
						</svg>
						Show
					{/if}
				</button>
			</div>
			<span class="field__message" id="password-hint">Enter your password</span>
		</div>

		<div class="form__actions">
			<button class="btn btn--primary" type="submit" aria-busy={submitting}>
				{#if submitting}
					Signing in
				{:else}
					Sign in
				{/if}
			</button>
			<button class="btn" type="button" disabled>
				<svg class="icon" viewBox="0 0 256 256" aria-hidden="true">
					<path
						d="M227,168a12,12,0,0,0-4.21-5.09C207.25,152.22,204,133.68,204,120c0-16.17,12.68-30.6,20.25-37.76a12,12,0,0,0,0-17.43C210.89,52.17,188.81,44,168,44a76.29,76.29,0,0,0-40,11.37,75.59,75.59,0,0,0-93.58,11A78.64,78.64,0,0,0,12,123.51,131,131,0,0,0,53.43,216,43.81,43.81,0,0,0,83.6,228h87.69a43.87,43.87,0,0,0,32.05-13.85,127.63,127.63,0,0,0,18.4-25.39c1.57-2.88,3-5.71,4.14-8.41C227.47,176.67,229.12,172.87,227,168Zm-41.23,29.82A19.78,19.78,0,0,1,171.29,204H83.6a19.85,19.85,0,0,1-13.7-5.42A107.18,107.18,0,0,1,36,122.88,54.49,54.49,0,0,1,51.5,83.28,50.86,50.86,0,0,1,88,68h.72A51.5,51.5,0,0,1,120.48,79.4a12,12,0,0,0,15,0A51.41,51.41,0,0,1,168,68a67.24,67.24,0,0,1,29.88,7.4C186.26,89.66,180,105.13,180,120c0,23.33,7.47,42.89,21.25,56.19A103.3,103.3,0,0,1,185.76,197.81ZM128.75,13A43.83,43.83,0,0,1,142.17,1.51a12,12,0,0,1,11.64,21,19.84,19.84,0,0,0-6.11,5.24A12,12,0,0,1,128.75,13Z"
					/>
				</svg>
				Sign in with Apple
			</button>
		</div>
	</form>
</div>

<style>
	/* The password field with its Show button beside it. */
	.reveal {
		display: flex;
		align-items: end;
		gap: var(--space-3);
	}
</style>
