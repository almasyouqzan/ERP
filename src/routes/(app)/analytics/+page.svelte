<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, byBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, indicators } from '#lib/data/analytics.js';
</script>

<ModulePage
	title="Analytics"
	subtitle="Explore trends, KPIs, and performance across the business"
	stats={figures(stats)}
	tableTitle="Performance indicators"
	{columns}
	rows={byBusiness(indicators)}
	tones={{ 'On track': 'blue' }}
/>
