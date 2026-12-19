<script>
	let { label, children } = $props();
</script>

<label class="block text-[11px] font-semibold text-slate-500">
	{label}
	{@render children()}
</label>
