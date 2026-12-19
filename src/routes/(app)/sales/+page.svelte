<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, orders } from '#lib/data/sales.js';
</script>

<ModulePage
	title="Sales"
	subtitle="Manage customers, quotations, orders, and invoices"
	{stats}
	tableTitle="Sales orders"
	{columns}
	rows={orders}
/>
