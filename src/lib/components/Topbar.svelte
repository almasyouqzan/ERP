<script>
	import { business } from '#lib/stores/business.svelte.js';
	import { businesses } from '#lib/data/businesses.js';

	let { title, onToggle } = $props();
</script>

<header class="flex flex-wrap items-center gap-4 border-b border-slate-200 bg-white px-5 py-3">
	<button onclick={onToggle} aria-label="Toggle sidebar" class="text-lg">☰</button>
	<h1 class="font-bold">{title}</h1>
	<p class="text-xs text-slate-500">Welcome back, Alex Morgan</p>
	<div class="ml-auto flex items-center gap-4">
		<select
			aria-label="Business"
			bind:value={business.selected}
			class="w-48 rounded-md border border-slate-200 px-3 py-1.5 text-xs text-slate-700"
		>
			<option value="all">All businesses</option>
			{#each businesses as b}<option value={b.id}>{b.name}</option>{/each}
		</select>
		<button aria-label="Search">⌕</button>
		<button aria-label="Notifications">♧</button>
		<button aria-label="Help">?</button>
		<span class="grid size-8 place-items-center rounded-full bg-blue-50 text-xs font-bold">AM</span>
	</div>
</header>
