<script>
	import RecordsTable from '#lib/components/RecordsTable.svelte';
	import { stats, columns, transactions } from '#lib/data/finance.js';
</script>

<svelte:head><title>Finance | ERP Suite</title></svelte:head>

<div class="mb-4 flex items-center justify-between">
	<p class="text-xs text-slate-500">Financial position and transaction management</p>
	<button class="rounded-md bg-[#f47721] px-5 py-2 text-xs font-semibold text-white">+ Create new</button>
</div>

<div class="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
	{#each stats as s}
		<div class="rounded-xl border border-slate-200 bg-white p-4">
			<p class="text-[11px] font-semibold text-slate-500">{s.label}</p>
			<p class="my-1 text-xl font-bold">{s.value}</p>
			<p class="text-[10px] text-emerald-700">Updated just now</p>
		</div>
	{/each}
</div>

<RecordsTable title="Recent transactions" {columns} rows={transactions} filename="transactions" />

<section class="mt-4 rounded-xl border border-slate-200 bg-white p-4">
	<h3 class="text-sm font-bold">Quick insight</h3>
	<p class="text-xs text-slate-500">
		Review exceptions and pending items regularly to keep records accurate and workflows moving.
	</p>
</section>
