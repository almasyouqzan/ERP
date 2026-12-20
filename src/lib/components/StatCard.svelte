<script>
	import { card } from '#lib/forms.js';

	// dot = coloured marker beside the label (dashboard style)
	let { label, value, note, color = '#047857', dot = false } = $props();
</script>

<div class={card}>
	<p class="flex justify-between gap-1 text-[11px] font-semibold text-slate-500">
		{label}
		{#if dot}<span style:color>●</span>{/if}
	</p>
	<p class="my-1 text-xl font-bold">{value}</p>
	<p class="text-[10px] {dot ? 'font-semibold' : ''}" style:color>{note}</p>
</div>
