<script>
	import StatusBadge from './StatusBadge.svelte';

	// The last column is shown as a status badge
	let { title, columns, rows, filename = 'records', pageSize = 5, tones } = $props();

	let search = $state('');
	let current = $state(1);

	let filtered = $derived(
		rows.filter((row) => row.join(' ').toLowerCase().includes(search.trim().toLowerCase()))
	);
	let pages = $derived(Math.max(1, Math.ceil(filtered.length / pageSize)));
	let start = $derived((current - 1) * pageSize);
	let visible = $derived(filtered.slice(start, start + pageSize));

	function exportCsv() {
		const csv = [columns, ...filtered]
			.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(','))
			.join('\n');
		const link = document.createElement('a');
		link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
		link.download = `${filename}.csv`;
		link.click();
		URL.revokeObjectURL(link.href);
	}
</script>

<section class="rounded-xl border border-slate-200 bg-white p-4">
	<h3 class="text-sm font-bold">{title}</h3>

	<div class="my-4 flex flex-wrap justify-between gap-3">
		<input
			type="search"
			aria-label="Search records"
			placeholder="Search records..."
			bind:value={search}
			oninput={() => (current = 1)}
			class="w-56 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
		/>
		<button onclick={exportCsv} class="rounded-md border border-slate-200 px-5 py-2 text-xs font-semibold">
			Export
		</button>
	</div>

	<div class="overflow-x-auto">
		<table class="w-full text-left text-[11px]">
			<thead class="bg-slate-50 text-slate-500">
				<tr>{#each columns as column}<th class="p-2.5">{column}</th>{/each}</tr>
			</thead>
			<tbody>
				{#each visible as row}
					<tr class="border-b border-slate-100">
						{#each row as cell, i}
							<td class="p-2.5 whitespace-nowrap">
								{#if i === row.length - 1}<StatusBadge status={cell} {tones} />{:else}{cell}{/if}
							</td>
						{/each}
					</tr>
				{:else}
					<tr><td colspan={columns.length} class="p-6 text-center text-slate-500">No records found</td></tr>
				{/each}
			</tbody>
		</table>
	</div>

	<div class="mt-6 flex justify-between text-[11px] text-slate-500">
		<p>Showing {filtered.length ? start + 1 : 0}–{start + visible.length} of {filtered.length} records</p>
		<nav class="flex gap-2 font-semibold text-blue-600" aria-label="Pages">
			{#each { length: pages }, i}
				<button onclick={() => (current = i + 1)} class={current === i + 1 ? 'underline' : ''}>{i + 1}</button>
			{/each}
		</nav>
	</div>
</section>
