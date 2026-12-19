<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, orders } from '#lib/data/purchasing.js';
</script>

<ModulePage
	title="Purchasing"
	subtitle="Manage suppliers, purchase requests, and purchase orders"
	{stats}
	tableTitle="Purchase orders"
	{columns}
	rows={orders}
/>
