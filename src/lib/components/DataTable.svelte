<script>
	import StatusBadge from './StatusBadge.svelte';

	// The last column is shown as a status badge
	let { title, columns, rows } = $props();
</script>

<section class="rounded-xl border border-slate-200 bg-white p-4">
	<h3 class="mb-3 text-sm font-bold">{title}</h3>
	<div class="overflow-x-auto">
		<table class="w-full text-left text-[11px]">
			<thead class="bg-slate-50 text-slate-500">
				<tr>{#each columns as column}<th class="p-2.5">{column}</th>{/each}</tr>
			</thead>
			<tbody>
				{#each rows as row}
					<tr class="border-b border-slate-100">
						{#each row as cell, i}
							<td class="p-2.5 whitespace-nowrap">
								{#if i === row.length - 1}<StatusBadge status={cell} />{:else}{cell}{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>
