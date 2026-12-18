<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import AuthController from '#lib/controllers/auth.js';
	import { ToastStore } from '#lib/stores/toasts.svelte.js';
	import { AppleLogoIcon, EyeIcon, EyeSlashIcon } from 'phosphor-svelte';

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

<div>
	<form onsubmit={submit}>
		<fieldset>
			<legend>
				<h1>Sign in</h1>
			</legend>

			<label for="email">Email</label>
			<div>
				<div>
					<input
						id="email"
						type="email"
						autocomplete="email"
						placeholder="Email"
						required
						aria-invalid={rejected}
						aria-describedby="email-hint"
						bind:value={email}
					/>
				</div>
				<p id="email-hint">Enter a valid email address</p>
			</div>

			<label for="password">Password</label>
			<div>
				<div>
					<input
						id="password"
						type={showPassword ? 'text' : 'password'}
						autocomplete="current-password"
						placeholder="Password"
						required
						aria-invalid={rejected}
						aria-describedby="password-hint"
						value={password}
						oninput={(event) => {
							password = event.currentTarget.value;
						}}
					/>
					<button
						type="button"
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						aria-pressed={showPassword}
						aria-controls="password"
						onclick={() => {
							showPassword = !showPassword;
						}}
					>
						{#if showPassword}
							<EyeSlashIcon aria-hidden="true" />
						{:else}
							<EyeIcon aria-hidden="true" />
						{/if}
					</button>
				</div>
				<p id="password-hint">Enter your password</p>
			</div>

			<button type="submit" aria-disabled={submitting}>Sign in</button>
			<button type="button" disabled aria-disabled="true">
				<AppleLogoIcon aria-hidden="true" />
				Sign in with Apple
			</button>
		</fieldset>
	</form>
</div>
