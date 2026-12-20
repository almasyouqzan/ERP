<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, forBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, accounts } from '#lib/data/banking.js';
</script>

<ModulePage
	title="Banking"
	subtitle="Manage bank accounts, transfers, and reconciliation"
	stats={figures(stats)}
	tableTitle="Bank accounts"
	{columns}
	rows={forBusiness(accounts)}
/>
