<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, projects } from '#lib/data/projects.js';
</script>

<ModulePage
	title="Projects"
	subtitle="Coordinate project tasks, budgets, teams, and milestones"
	{stats}
	tableTitle="Project portfolio"
	{columns}
	rows={projects}
/>
