<script>
	import FormModal from '../FormModal.svelte';
	import Field from '../Field.svelte';
	import { input, fmt } from '#lib/forms.js';
	import { accounts, nextNumbers } from '#lib/data/lookups.js';
	import { notify } from '#lib/stores/modal.svelte.js';

	let form = $state({ date: new Date().toISOString().slice(0, 10), description: '' });
	let lines = $state([
		{ account: '', debit: 0, credit: 0 },
		{ account: '', debit: 0, credit: 0 }
	]);

	let debit = $derived(lines.reduce((sum, l) => sum + l.debit, 0));
	let credit = $derived(lines.reduce((sum, l) => sum + l.credit, 0));
	let balanced = $derived(debit > 0 && Math.abs(debit - credit) < 0.005);

	// Temporary: save to Supabase later
	const save = () => notify(`${nextNumbers.journal} posted (demo only)`);
</script>

<FormModal title="Journal entry" subtitle="Debits must equal credits" submitLabel="Post entry" disabled={!balanced} onsave={save}>
	<div class="grid gap-4 sm:grid-cols-2">
		<Field label="Date"><input type="date" bind:value={form.date} required class={input} /></Field>
		<Field label="Reference"><input value={nextNumbers.journal} readonly class="{input} text-slate-500" /></Field>
	</div>
	<Field label="Description"><input bind:value={form.description} required class={input} /></Field>

	<div class="space-y-2">
		<div class="grid grid-cols-[1fr_6.5rem_6.5rem_1.5rem] gap-2 text-[11px] font-semibold text-slate-500">
			<span>Account</span><span>Debit</span><span>Credit</span><span></span>
		</div>
		{#each lines as line, i}
			<div class="grid grid-cols-[1fr_6.5rem_6.5rem_1.5rem] items-center gap-2">
				<select aria-label="Account" bind:value={line.account} required class="{input} mt-0">
					<option value="" disabled>Select account</option>
					{#each accounts as a}<option>{a}</option>{/each}
				</select>
				<input aria-label="Debit" type="number" min="0" step="0.01" bind:value={line.debit} class="{input} mt-0" />
				<input aria-label="Credit" type="number" min="0" step="0.01" bind:value={line.credit} class="{input} mt-0" />
				<button type="button" aria-label="Remove line" disabled={lines.length <= 2} onclick={() => lines.splice(i, 1)}
					class="text-slate-400 hover:text-red-600 disabled:opacity-30">✕</button>
			</div>
		{/each}
		<button type="button" onclick={() => lines.push({ account: '', debit: 0, credit: 0 })} class="text-xs font-semibold text-blue-600">
			+ Add line
		</button>
	</div>

	<div class="flex justify-between rounded-md bg-slate-50 px-3 py-2 text-xs">
		<span>Debit {fmt(debit)} · Credit {fmt(credit)}</span>
		<span class="font-semibold {balanced ? 'text-emerald-700' : 'text-red-600'}">
			{balanced ? 'Balanced' : `Difference ${fmt(Math.abs(debit - credit))}`}
		</span>
	</div>
</FormModal>
