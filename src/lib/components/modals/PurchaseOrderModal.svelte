<script>
	import FormModal from '../FormModal.svelte';
	import Field from '../Field.svelte';
	import LineItems from '../LineItems.svelte';
	import { input, fmt } from '#lib/forms.js';
	import { suppliers, nextNumbers } from '#lib/data/lookups.js';
	import { notify } from '#lib/stores/modal.svelte.js';

	let form = $state({ supplier: '', date: new Date().toISOString().slice(0, 10), expected: '', notes: '' });
	let items = $state([{ description: '', qty: 1, price: 0 }]);
	let total = $derived(items.reduce((sum, i) => sum + i.qty * i.price, 0));

	// Temporary: save to Supabase later
	const save = () => notify(`${nextNumbers.purchaseOrder} created (demo only)`);
</script>

<FormModal title="New purchase order" subtitle="Order goods from a supplier" submitLabel="Create order" onsave={save}>
	<div class="grid gap-4 sm:grid-cols-2">
		<Field label="Supplier">
			<select bind:value={form.supplier} required class={input}>
				<option value="" disabled>Select supplier</option>
				{#each suppliers as s}<option>{s}</option>{/each}
			</select>
		</Field>
		<Field label="PO number"><input value={nextNumbers.purchaseOrder} readonly class="{input} text-slate-500" /></Field>
		<Field label="Order date"><input type="date" bind:value={form.date} required class={input} /></Field>
		<Field label="Expected date"><input type="date" bind:value={form.expected} required class={input} /></Field>
	</div>
	<LineItems bind:items />
	<p class="text-right text-sm font-bold">Total: {fmt(total)}</p>
	<Field label="Notes"><textarea bind:value={form.notes} rows="2" class={input}></textarea></Field>
</FormModal>
