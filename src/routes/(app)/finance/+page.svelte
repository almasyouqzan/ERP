<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, forBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, transactions } from '#lib/data/finance.js';
</script>

<ModulePage
	title="Finance"
	subtitle="Financial position and transaction management"
	stats={figures(stats)}
	tableTitle="Recent transactions"
	{columns}
	rows={forBusiness(transactions)}
/>
