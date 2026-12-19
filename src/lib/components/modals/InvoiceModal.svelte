<script>
	import FormModal from '../FormModal.svelte';
	import Field from '../Field.svelte';
	import LineItems from '../LineItems.svelte';
	import { input, fmt } from '#lib/forms.js';
	import { customers, nextNumbers } from '#lib/data/lookups.js';
	import { notify } from '#lib/stores/modal.svelte.js';

	let form = $state({ customer: '', date: new Date().toISOString().slice(0, 10), due: '', notes: '' });
	let items = $state([{ description: '', qty: 1, price: 0 }]);
	let total = $derived(items.reduce((sum, i) => sum + i.qty * i.price, 0));

	// Temporary: save to Supabase later
	const save = () => notify(`${nextNumbers.invoice} created (demo only)`);
</script>

<FormModal title="Create invoice" subtitle="New sales invoice" submitLabel="Create invoice" onsave={save}>
	<div class="grid gap-4 sm:grid-cols-2">
		<Field label="Customer">
			<select bind:value={form.customer} required class={input}>
				<option value="" disabled>Select customer</option>
				{#each customers as c}<option>{c}</option>{/each}
			</select>
		</Field>
		<Field label="Invoice number"><input value={nextNumbers.invoice} readonly class="{input} text-slate-500" /></Field>
		<Field label="Invoice date"><input type="date" bind:value={form.date} required class={input} /></Field>
		<Field label="Due date"><input type="date" bind:value={form.due} required class={input} /></Field>
	</div>
	<LineItems bind:items />
	<p class="text-right text-sm font-bold">Total: {fmt(total)}</p>
	<Field label="Notes"><textarea bind:value={form.notes} rows="2" class={input}></textarea></Field>
</FormModal>
