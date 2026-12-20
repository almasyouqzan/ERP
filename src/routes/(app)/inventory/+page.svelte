<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, forBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, items } from '#lib/data/inventory.js';
</script>

<ModulePage
	title="Inventory"
	subtitle="Track stock levels, warehouses, and item movements"
	stats={figures(stats)}
	tableTitle="Item master and stock levels"
	{columns}
	rows={forBusiness(items)}
/>
