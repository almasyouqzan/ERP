<script>
	import RecordsTable from './RecordsTable.svelte';
	import StatCard from './StatCard.svelte';
	import { card } from '#lib/forms.js';

	let { title, subtitle, stats, tableTitle, columns, rows, tones } = $props();
</script>

<svelte:head><title>{title} | ERP Suite</title></svelte:head>

<div class="mb-4 flex items-center justify-between gap-3">
	<p class="text-xs text-slate-500">{subtitle}</p>
	<button class="rounded-md bg-[#f47721] px-5 py-2 text-xs font-semibold text-white">+ Create new</button>
</div>

<div class="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
	{#each stats as s}
		<StatCard label={s.label} value={s.value} note="Updated just now" />
	{/each}
</div>

<RecordsTable title={tableTitle} {columns} {rows} filename={title.toLowerCase()} {tones} />

<section class="mt-4 {card}">
	<h3 class="text-sm font-bold">Quick insight</h3>
	<p class="text-xs text-slate-500">
		Review exceptions and pending items regularly to keep records accurate and workflows moving.
	</p>
</section>
