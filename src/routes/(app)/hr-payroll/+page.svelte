<script>
	import ModulePage from '#lib/components/ModulePage.svelte';
	import { stats, columns, employees } from '#lib/data/hr-payroll.js';
</script>

<ModulePage
	title="HR & Payroll"
	subtitle="Maintain employee records, attendance, leave, and payroll"
	{stats}
	tableTitle="Employee directory"
	{columns}
	rows={employees}
/>
