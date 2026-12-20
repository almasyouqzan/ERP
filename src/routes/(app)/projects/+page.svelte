<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { figures, forBusiness } from '#lib/stores/business.svelte.js';
	import { stats, columns, projects } from '#lib/data/projects.js';
</script>

<ModulePage
	title="Projects"
	subtitle="Coordinate project tasks, budgets, teams, and milestones"
	stats={figures(stats)}
	tableTitle="Project portfolio"
	{columns}
	rows={forBusiness(projects)}
/>
