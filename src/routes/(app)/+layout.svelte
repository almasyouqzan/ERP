<script>
	import { page } from '$app/state';
	import Sidebar from '#lib/components/Sidebar.svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import InvoiceModal from '#lib/components/modals/InvoiceModal.svelte';
	import PurchaseOrderModal from '#lib/components/modals/PurchaseOrderModal.svelte';
	import ItemModal from '#lib/components/modals/ItemModal.svelte';
	import JournalEntryModal from '#lib/components/modals/JournalEntryModal.svelte';
	import { modal } from '#lib/stores/modal.svelte.js';

	let { children } = $props();
	let open = $state(true);

	const titles = { 'hr-payroll': 'HR & Payroll' };
	let slug = $derived(page.url.pathname.split('/')[1]);
	let title = $derived(titles[slug] ?? slug.charAt(0).toUpperCase() + slug.slice(1));
</script>

<div class="flex min-h-screen bg-[#f4f7fb] text-slate-800">
	<Sidebar {open} />
	<div class="min-w-0 flex-1">
		<Topbar {title} onToggle={() => (open = !open)} />
		<main class="p-5">{@render children()}</main>
	</div>
</div>

{#if modal.open === 'invoice'}<InvoiceModal />{/if}
{#if modal.open === 'purchaseOrder'}<PurchaseOrderModal />{/if}
{#if modal.open === 'item'}<ItemModal />{/if}
{#if modal.open === 'journal'}<JournalEntryModal />{/if}

{#if modal.toast}
	<p role="status" class="fixed right-5 bottom-5 rounded-md bg-[#112b5c] px-4 py-3 text-xs font-semibold text-white shadow-lg">
		{modal.toast}
	</p>
{/if}
