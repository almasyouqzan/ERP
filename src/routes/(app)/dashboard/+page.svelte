<script>
	import DataTable from '#lib/components/DataTable.svelte';
	import { stats, months, revenue, expenses, activity, invoices, inventory } from '#lib/data/dashboard';

	const x = (i) => 20 + i * 51;
	const y = (v) => 150 - v * 1.3;
	const points = revenue.map((v, i) => `${x(i)},${y(v)}`).join(' ');

	let total = 0;
	const stops = expenses
		.map((e) => `${e.color} ${total}% ${(total += e.percent)}%`)
		.join(', ');

	const card = 'rounded-xl border border-slate-200 bg-white p-4';
</script>

<svelte:head><title>Dashboard | ERP Suite</title></svelte:head>

<div class="mb-4 flex items-center justify-between">
	<div>
		<h2 class="text-sm font-bold">Business overview</h2>
		<p class="text-xs text-slate-500">A real-time snapshot of your organization</p>
	</div>
	<button class="rounded-md bg-[#f47721] px-6 py-2 text-xs font-semibold text-white">+ New</button>
</div>

<div class="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
	{#each stats as s}
		<div class={card}>
			<p class="flex justify-between gap-1 text-[11px] font-semibold text-slate-500">
				{s.label} <span style:color={s.color}>●</span>
			</p>
			<p class="my-1 text-xl font-bold">{s.value}</p>
			<p class="text-[10px] font-semibold" style:color={s.color}>{s.change} vs last month</p>
		</div>
	{/each}
</div>

<div class="mt-4 grid gap-3 lg:grid-cols-2 xl:grid-cols-[1.5fr_1.2fr_1fr]">
	<section class={card}>
		<h3 class="flex justify-between text-sm font-bold">
			Revenue overview <span class="text-[11px] font-normal text-slate-500">This year</span>
		</h3>
		<svg viewBox="0 0 400 180" class="mt-3 w-full" role="img" aria-label="Revenue from January to August">
			{#each [30, 70, 110, 150] as line}
				<line x1="20" x2="385" y1={line} y2={line} stroke="#e2e8f0" />
			{/each}
			<polyline {points} fill="none" stroke="#3b74d6" stroke-width="2" />
			{#each revenue as v, i}
				<circle cx={x(i)} cy={y(v)} r="3.5" fill="#3b74d6" />
				<text x={x(i)} y="175" text-anchor="middle" font-size="10" fill="#64748b">{months[i]}</text>
			{/each}
		</svg>
	</section>

	<section class={card}>
		<h3 class="text-sm font-bold">Expense breakdown</h3>
		<div class="mt-6 flex items-center justify-center gap-5">
			<div class="grid size-32 place-items-center rounded-full" style:background="conic-gradient({stops})">
				<div class="grid size-22 place-content-center rounded-full bg-white text-center">
					<strong>$86.4k</strong>
					<span class="text-[10px] text-slate-500">Expenses</span>
				</div>
			</div>
			<ul class="space-y-3 text-[11px]">
				{#each expenses as e}
					<li><span style:color={e.color}>●</span> {e.label}</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class={card}>
		<h3 class="mb-3 text-sm font-bold">Recent activity</h3>
		<ul class="space-y-3 text-[11px]">
			{#each activity as a}
				<li class="flex items-center gap-3">
					<span class="rounded-md bg-blue-50 px-2.5 py-1" style:color={a.color}>●</span>
					<div><p>{a.text}</p><p class="text-slate-400">{a.time}</p></div>
				</li>
			{/each}
		</ul>
	</section>
</div>

<div class="mt-4 grid gap-3 xl:grid-cols-2">
	<DataTable title="Recent sales invoices" columns={['Invoice #', 'Customer', 'Date', 'Amount', 'Status']} rows={invoices} />
	<DataTable title="Inventory overview" columns={['Item code', 'Item name', 'On hand', 'Reorder', 'Status']} rows={inventory} />
</div>
