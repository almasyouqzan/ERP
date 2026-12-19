<script>
	import { sections, fields, organization } from '#lib/data/settings.js';

	let active = $state(sections[0]);
	let form = $state({ ...organization });
	let saved = $state(false);

	function save(event) {
		event.preventDefault();
		// Temporary: save to Supabase later
		saved = true;
	}

	const card = 'rounded-xl border border-slate-200 bg-white p-4';
</script>

<svelte:head><title>Settings | ERP Suite</title></svelte:head>

<p class="mb-4 text-xs text-slate-500">Configure your ERP workspace</p>

<div class="grid gap-4 sm:grid-cols-[220px_minmax(0,1fr)]">
	<nav class={card} aria-label="Settings menu">
		<h2 class="mb-3 text-sm font-bold">Settings menu</h2>
		{#each sections as section}
			<button
				onclick={() => (active = section)}
				class="block w-full rounded-md px-3 py-3 text-left text-xs {active === section ? 'bg-blue-50 font-bold' : 'hover:bg-slate-50'}"
			>
				{section}
			</button>
		{/each}
	</nav>

	<section class="{card} min-h-[34rem]">
		<h2 class="text-sm font-bold">{active}</h2>
		{#if active === sections[0]}
			<p class="mb-5 text-xs text-slate-500">Manage the details shown across invoices and reports</p>
			<form onsubmit={save} oninput={() => (saved = false)}>
				<div class="grid gap-x-7 gap-y-10 md:grid-cols-2">
					{#each fields as field}
						<label class="block text-[11px] font-semibold text-slate-500">
							{field.label}
							<input
								type={field.type ?? 'text'}
								value={form[field.key]}
								oninput={(e) => (form[field.key] = e.currentTarget.value)}
								class="mt-2 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-normal text-slate-800"
							/>
						</label>
					{/each}
				</div>
				<div class="mt-12 flex items-center justify-end gap-3">
					<p role="status" class="text-xs text-emerald-700">{saved ? 'Saved (demo only)' : ''}</p>
					<button class="rounded-md bg-[#f47721] px-5 py-2 text-xs font-semibold text-white">Save changes</button>
				</div>
			</form>
		{:else}
			<p class="mt-2 text-xs text-slate-500">This section hasn’t been designed yet.</p>
		{/if}
	</section>
</div>
