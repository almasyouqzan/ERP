<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, accounts } from '#lib/data/banking.js';
</script>

<ModulePage
	title="Banking"
	subtitle="Manage bank accounts, transfers, and reconciliation"
	{stats}
	tableTitle="Bank accounts"
	{columns}
	rows={accounts}
/>
