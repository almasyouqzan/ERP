<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, forBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, reports } from '#lib/data/reports.js';
</script>

<ModulePage
	title="Reports"
	subtitle="Create, schedule, and export operational and financial reports"
	stats={figures(stats)}
	tableTitle="Report library"
	{columns}
	rows={forBusiness(reports)}
/>
