<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, reports } from '#lib/data/reports.js';
</script>

<ModulePage
	title="Reports"
	subtitle="Create, schedule, and export operational and financial reports"
	{stats}
	tableTitle="Report library"
	{columns}
	rows={reports}
/>
