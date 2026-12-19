<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, indicators } from '#lib/data/analytics.js';
</script>

<ModulePage
	title="Analytics"
	subtitle="Explore trends, KPIs, and performance across the business"
	{stats}
	tableTitle="Performance indicators"
	{columns}
	rows={indicators}
	tones={{ 'On track': 'blue' }}
/>
