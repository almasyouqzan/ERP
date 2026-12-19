<script>
	import FormModal from '../FormModal.svelte';
	import Field from '../Field.svelte';
	import { input } from '#lib/forms.js';
	import { categories, units, nextNumbers } from '#lib/data/lookups.js';
	import { notify } from '#lib/stores/modal.svelte.js';

	let form = $state({ name: '', category: '', unit: 'Piece', stock: 0, reorder: 0, cost: 0 });

	// Temporary: save to Supabase later
	const save = () => notify(`${form.name} added to inventory (demo only)`);
</script>

<FormModal title="Add new item" subtitle="Create an inventory item" submitLabel="Add item" onsave={save}>
	<div class="grid gap-4 sm:grid-cols-2">
		<Field label="Item code"><input value={nextNumbers.item} readonly class="{input} text-slate-500" /></Field>
		<Field label="Item name"><input bind:value={form.name} required class={input} /></Field>
		<Field label="Category">
			<select bind:value={form.category} required class={input}>
				<option value="" disabled>Select category</option>
				{#each categories as c}<option>{c}</option>{/each}
			</select>
		</Field>
		<Field label="Unit of measure">
			<select bind:value={form.unit} class={input}>{#each units as u}<option>{u}</option>{/each}</select>
		</Field>
		<Field label="Opening stock"><input type="number" min="0" bind:value={form.stock} class={input} /></Field>
		<Field label="Reorder level"><input type="number" min="0" bind:value={form.reorder} class={input} /></Field>
		<Field label="Unit cost"><input type="number" min="0" step="0.01" bind:value={form.cost} class={input} /></Field>
	</div>
</FormModal>
