<script>
	import { input, fmt } from '#lib/forms.js';

	let { items = $bindable() } = $props();
</script>

<div class="space-y-2">
	<div class="grid grid-cols-[1fr_4rem_6rem_5.5rem_1.5rem] gap-2 text-[11px] font-semibold text-slate-500">
		<span>Description</span><span>Qty</span><span>Unit price</span><span class="text-right">Amount</span><span></span>
	</div>
	{#each items as item, i}
		<div class="grid grid-cols-[1fr_4rem_6rem_5.5rem_1.5rem] items-center gap-2">
			<input aria-label="Description" bind:value={item.description} required class="{input} mt-0" />
			<input aria-label="Quantity" type="number" min="1" bind:value={item.qty} class="{input} mt-0" />
			<input aria-label="Unit price" type="number" min="0" step="0.01" bind:value={item.price} class="{input} mt-0" />
			<span class="text-right text-xs">{fmt(item.qty * item.price)}</span>
			<button
				type="button"
				aria-label="Remove line"
				disabled={items.length === 1}
				onclick={() => items.splice(i, 1)}
				class="text-slate-400 hover:text-red-600 disabled:opacity-30">✕</button>
		</div>
	{/each}
	<button type="button" onclick={() => items.push({ description: '', qty: 1, price: 0 })} class="text-xs font-semibold text-blue-600">
		+ Add line
	</button>
</div>
