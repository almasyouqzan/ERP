<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, forBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, orders } from '#lib/data/purchasing.js';
</script>

<ModulePage
	title="Purchasing"
	subtitle="Manage suppliers, purchase requests, and purchase orders"
	stats={figures(stats)}
	tableTitle="Purchase orders"
	{columns}
	rows={forBusiness(orders)}
/>
