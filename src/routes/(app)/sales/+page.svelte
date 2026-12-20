<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, forBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, orders } from '#lib/data/sales.js';
</script>

<ModulePage
	title="Sales"
	subtitle="Manage customers, quotations, orders, and invoices"
	stats={figures(stats)}
	tableTitle="Sales orders"
	{columns}
	rows={forBusiness(orders)}
/>
