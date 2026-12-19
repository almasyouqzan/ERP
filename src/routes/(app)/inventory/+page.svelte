<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, items } from '#lib/data/inventory.js';
</script>

<ModulePage
	title="Inventory"
	subtitle="Track stock levels, warehouses, and item movements"
	{stats}
	tableTitle="Item master and stock levels"
	{columns}
	rows={items}
/>
