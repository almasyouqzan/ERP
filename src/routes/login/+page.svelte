<script>
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let remember = $state(false);

	/**
   * @param {{ preventDefault: () => void; }} event
   */
	async function handleSubmit(event) {
		event.preventDefault();
		// Temporary: replace with Supabase sign-in later
		await goto('/dashboard');
	}

	const input =
		'w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#f47721] focus:outline-2 focus:outline-[#f47721]/30';
</script>

<svelte:head>
	<title>Sign in | ERP Suite</title>
</svelte:head>

<main class="grid min-h-screen lg:grid-cols-2">
	<!-- Brand panel -->
	<section class="hidden flex-col bg-[#112b5c] px-14 py-12 text-white lg:flex">
		<div class="flex items-center gap-4">
			<svg viewBox="0 0 24 28" class="h-7 w-6 fill-none stroke-[#f47721]" stroke-width="2" aria-hidden="true">
				<path d="M12 1.5 22.5 7.7v12.6L12 26.5 1.5 20.3V7.7Z" />
			</svg>
			<span class="text-lg font-bold">ERP SUITE</span>
		</div>

		<div class="mt-28">
			<h1 class="text-3xl leading-snug font-bold">
				One workspace.<br />Every business process.
			</h1>
			<p class="mt-5 max-w-xs text-sm leading-6 text-blue-100">
				Bring finance, operations, people, and performance together in one connected platform.
			</p>
		</div>
	</section>

	<!-- Form panel -->
	<section class="flex items-center justify-center bg-[#f4f7fb] p-6">
		<div class="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-9 py-9">
			<h2 class="text-xl font-bold text-slate-800">Welcome back</h2>
			<p class="mt-2 text-xs text-slate-500">Sign in to continue to your workspace</p>

			<form class="mt-9" onsubmit={handleSubmit}>
				<label for="email" class="mb-2 block text-xs font-semibold text-slate-800">Work email</label>
				<input
					id="email"
					type="email"
					autocomplete="email"
					placeholder="name@company.com"
					required
					bind:value={email}
					class={input}
				/>

				<label for="password" class="mt-5 mb-2 block text-xs font-semibold text-slate-800">
					Password
				</label>
				<input
					id="password"
					type="password"
					autocomplete="current-password"
					placeholder="Enter your password"
					required
					bind:value={password}
					class={input}
				/>

				<div class="mt-4 flex items-center justify-between text-xs">
					<label class="flex items-center gap-1.5 text-slate-500">
						<input type="checkbox" bind:checked={remember} class="size-3 accent-[#f47721]" />
						Remember me
					</label>
					<a href="/login" class="font-semibold text-blue-600 hover:underline">Forgot password?</a>
				</div>

				<button
					type="submit"
					class="mt-7 w-full cursor-pointer rounded-md bg-[#f47721] py-2.5 text-sm font-semibold text-white hover:bg-[#dd6613] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47721]"
				>
					Sign in
				</button>
			</form>

			<p class="mt-9 mb-6 text-center text-[11px] text-slate-500">
				Need access? Contact your system administrator.
			</p>
		</div>
	</section>
</main>