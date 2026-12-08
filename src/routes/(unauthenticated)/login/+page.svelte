<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { isAxiosError } from 'axios';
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
			await goto(resolve('/(authenticated)/home'));
		} catch (error) {
			const status = isAxiosError(error) ? error.response?.status : undefined;
			rejected = status === 400 || status === 401;
			if (rejected) {
				ToastStore.error('Invalid email or password.', 'Check both and try again.');
			} else {
				ToastStore.error('Something went wrong.', 'Please try again in a moment.');
			}
		} finally {
			submitting = false;
		}
	}
</script>

<svelte:head>
	<title>Sign in · julian-one</title>
</svelte:head>

<div class="flex grow flex-col items-center justify-center pb-16">
	<form class="w-full max-w-120" onsubmit={submit}>
		<fieldset
			class="fieldset min-w-0 gap-2.5 rounded-box border border-base-300 bg-base-200 p-5 text-sm md:p-10"
		>
			<legend class="fieldset-legend text-3xl">
				<h1>Sign in</h1>
			</legend>

			<label class="label text-secondary" for="email">Email</label>
			<div class="min-w-0">
				<div class="peer validator input w-full input-lg">
					<input
						id="email"
						class="min-w-0 grow"
						type="email"
						autocomplete="email"
						placeholder="Email"
						required
						aria-invalid={rejected}
						aria-describedby="email-hint"
						bind:value={email}
					/>
				</div>
				<p id="email-hint" class="validator-hint hidden text-sm peer-has-user-invalid:block">
					Enter a valid email address
				</p>
			</div>

			<label class="label text-secondary" for="password">Password</label>
			<div class="min-w-0">
				<div class="peer validator input w-full pe-1 input-lg">
					<input
						id="password"
						class="min-w-0 grow"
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
						class="btn btn-circle btn-ghost"
						type="button"
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						aria-pressed={showPassword}
						aria-controls="password"
						onclick={() => {
							showPassword = !showPassword;
						}}
					>
						{#if showPassword}
							<EyeSlashIcon class="size-5" aria-hidden="true" />
						{:else}
							<EyeIcon class="size-5" aria-hidden="true" />
						{/if}
					</button>
				</div>
				<p id="password-hint" class="validator-hint hidden text-sm peer-has-user-invalid:block">
					Enter your password
				</p>
			</div>

			<button class="btn mt-5 btn-lg btn-primary" type="submit" aria-disabled={submitting}>
				Sign in
			</button>
			<button class="btn btn-lg" type="button" disabled aria-disabled="true">
				<AppleLogoIcon class="size-5 shrink-0" aria-hidden="true" />
				Sign in with Apple
			</button>
		</fieldset>
	</form>
</div>
