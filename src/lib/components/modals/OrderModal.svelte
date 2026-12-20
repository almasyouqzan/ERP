<script>
	import FormModal from '../FormModal.svelte';
	import Field from '../Field.svelte';
	import LineItems from '../LineItems.svelte';
	import { input, fmt, today } from '#lib/forms.js';
	import { notify } from '#lib/stores/modal.svelte.js';

	// One form for both invoices and purchase orders; labels come from orderForms in lookups.js
	let { title, subtitle, submitLabel, partyLabel, parties, numberLabel, number, dateLabel, dueLabel } = $props();

	let form = $state({ party: '', date: today(), due: '', notes: '' });
	let items = $state([{ description: '', qty: 1, price: 0 }]);
	let total = $derived(items.reduce((sum, i) => sum + i.qty * i.price, 0));

	// Temporary: save to Supabase later
	const save = () => notify(`${number} created (demo only)`);
</script>

<FormModal {title} {subtitle} {submitLabel} onsave={save}>
	<div class="grid gap-4 sm:grid-cols-2">
		<Field label={partyLabel}>
			<select bind:value={form.party} required class={input}>
				<option value="" disabled>Select {partyLabel.toLowerCase()}</option>
				{#each parties as p}<option>{p}</option>{/each}
			</select>
		</Field>
		<Field label={numberLabel}><input value={number} readonly class="{input} text-slate-500" /></Field>
		<Field label={dateLabel}><input type="date" bind:value={form.date} required class={input} /></Field>
		<Field label={dueLabel}><input type="date" bind:value={form.due} required class={input} /></Field>
	</div>
	<LineItems bind:items />
	<p class="text-right text-sm font-bold">Total: {fmt(total)}</p>
	<Field label="Notes"><textarea bind:value={form.notes} rows="2" class={input}></textarea></Field>
</FormModal>
