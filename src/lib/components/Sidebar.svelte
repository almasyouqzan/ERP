<script>
	import { page } from '$app/state';
	import { openModal } from '#lib/stores/modal.svelte.js';

	let { open = true } = $props();

	const links = [
		['Dashboard', '/dashboard'], ['Finance', '/finance'], ['Banking', '/banking'],
		['Sales', '/sales'], ['Purchasing', '/purchasing'], ['Inventory', '/inventory'],
		['Manufacturing', '/manufacturing'], ['Projects', '/projects'],
		['HR & Payroll', '/hr-payroll'], ['Reports', '/reports'],
		['Analytics', '/analytics'], ['Settings', '/settings']
	];
	const actions = [
		['Create Invoice', 'invoice'], ['New Purchase Order', 'purchaseOrder'],
		['Add New Item', 'item'], ['Journal Entry', 'journal']
	];
</script>

<aside class="w-44 shrink-0 bg-[#112b5c] p-2 text-blue-100 {open ? 'block' : 'hidden'}">
	<p class="flex items-center gap-2 px-3 py-3 font-bold text-white">
		<span class="text-xl text-[#f47721]">⬡</span> ERP SUITE
	</p>
	<nav class="space-y-1 text-xs">
		{#each links as [label, href]}
			<a {href} class="block rounded-md px-3 py-2.5 hover:bg-white/10 {page.url.pathname === href ? 'bg-white/10 font-semibold text-white' : ''}">
				{label}
			</a>
		{/each}
	</nav>
	<div class="mt-5 border-t border-white/10 px-3 pt-4 text-[11px]">
		<p class="mb-2 font-semibold text-blue-300">QUICK ACTIONS</p>
		{#each actions as [label, id]}
			<button onclick={() => openModal(id)} class="block py-1.5 hover:text-white">+ {label}</button>
		{/each}
	</div>
</aside>
